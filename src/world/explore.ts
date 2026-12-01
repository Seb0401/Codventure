// Exploración: el grupo camina por el mapa de una zona. Clic (o toque) en una casilla para ir; WASD o flechas para
// moverse de a una; Espacio o Enter para interactuar con lo que hay al frente. Los PNJ hablan, los cofres se abren,
// las salidas cambian de zona y los enemigos empiezan una pelea al tocarlos.
import * as THREE from 'three';
import type { Engine } from '../engine/engine';
import { GameMap } from './map';
import { animateCharacter, buildBeacon, buildCharacter, buildChest, buildExit, buildMarker, buildPortal, buildSign } from './models';
import { getMap, getUnit } from '../data/registry';
import type { EntityDef, MapDef } from '../data/types';
import { game } from '../game/state';
import { check, pickTalk, run, type ScriptHost } from '../game/script';
import { showDialogue, dialogOpen } from '../ui/dialog';
import { h, mount, toast } from '../ui/dom';
import { audio } from '../audio/audio';

interface EntView { def: EntityDef; obj: THREE.Object3D; marker?: THREE.Object3D }

/** Lo que la exploración pide a quien la maneja (main.ts). */
export interface ExploreHost extends ScriptHost {
  /** Empieza una pelea contra la entidad enemiga. */
  fight(e: Extract<EntityDef, { kind: 'enemy' }>): Promise<'win' | 'lose'>;
  /** El jugador abre el menú (Tab o el botón). */
  menu(): void;
}

const STEP_MS = 150;
const DIRS: Record<string, [number, number]> = {
  arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1], arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0],
};

export class Explore {
  map!: GameMap;
  private def!: MapDef;
  private root = new THREE.Group();
  private leader!: THREE.Group;
  private followers: THREE.Group[] = [];
  /** Posiciones anteriores del líder (los demás lo siguen pisando sus pasos). */
  private trail: [number, number][] = [];
  private ents: EntView[] = [];
  private path: [number, number][] = [];
  private stepT = 0;
  private from = new THREE.Vector3();
  private to = new THREE.Vector3();
  private facing: [number, number] = [0, 1];
  private busy = false;
  private place: string | null = null;
  private hud = h('div', { class: 'passthrough explore-hud' });
  private placeEl = h('div', { class: 'place-name' });
  private beacon: THREE.Object3D | null = null;
  private dispose: (() => void)[] = [];

  constructor(private engine: Engine, private host: ExploreHost) {}

  get pos(): [number, number] { return game.s.pos; }

  /** Carga una zona y pone al grupo en `at` (o en su punto de entrada). */
  load(field: string, zone: string, at?: [number, number]) {
    this.unload();
    this.def = getMap(field, zone);
    game.s.field = field;
    game.s.zone = zone;
    game.s.pos = at ?? [...this.def.spawn];
    this.map = new GameMap(this.def);
    this.engine.applyTheme(this.def.theme);
    this.engine.scene.add(this.map.group, this.root);
    this.leader = buildCharacter(game.model('yo'));
    this.root.add(this.leader);
    this.followers = game.s.active.filter((id) => id !== 'yo').map((id) => { const o = buildCharacter(game.model(id)); this.root.add(o); return o; });
    const [x, z] = this.pos;
    this.trail = Array.from({ length: 8 }, () => [x, z] as [number, number]);
    this.leader.position.set(x, this.map.heightAt(x, z), z);
    for (const f of this.followers) f.position.copy(this.leader.position);
    this.buildEntities();
    this.engine.rig.focus(x, z, true);
    this.place = null;
    mount(this.hud);
    this.hud.replaceChildren(this.placeEl, h('button', { class: 'btn menu-btn', onclick: () => this.host.menu() }, 'Menú'));
    const offTap = this.engine.onTap((cx, cy, b) => { if (b === 0) this.onTap(cx, cy); });
    const onKey = (e: KeyboardEvent) => this.onKey(e);
    window.addEventListener('keydown', onKey);
    this.dispose.push(offTap, () => window.removeEventListener('keydown', onKey), this.engine.add((dt, t) => this.update(dt, t)));
    audio.music('archivo');
    this.updatePlace(true);
  }

  unload() {
    for (const d of this.dispose) d();
    this.dispose = [];
    if (this.map) { this.engine.scene.remove(this.map.group); this.map.dispose(); }
    this.engine.scene.remove(this.root);
    this.root.clear();
    this.ents = [];
    this.path = [];
    this.hud.remove();
  }

  /** Esconde la exploración mientras se pelea (la pelea usa su propia arena). */
  hide() { this.map.group.visible = false; this.root.visible = false; this.hud.style.display = 'none'; this.busy = true; }
  show() {
    this.map.group.visible = true; this.root.visible = true; this.hud.style.display = '';
    this.engine.applyTheme(this.def.theme);
    this.engine.rig.focus(this.pos[0], this.pos[1], true);
    this.refreshEntities();
    this.busy = false;
    audio.music('archivo');
  }

  // ----- Entidades -----

  private buildEntities() {
    this.map.blocked.clear();
    for (const def of this.def.entities) {
      if ('if' in def && !check(def.if)) continue;
      if (def.kind === 'chest' && game.flag(`cofre:${def.id}`)) continue;
      if (def.kind === 'enemy' && game.flag(`vencido:${def.id}`)) continue;
      let obj: THREE.Object3D;
      let marker: THREE.Object3D | undefined;
      switch (def.kind) {
        case 'npc': obj = buildCharacter(getUnit(def.unit).model); marker = buildMarker('#ffd23d', 'talk'); obj.rotation.y = def.facing ?? 0; break;
        case 'enemy': {
          const lead = getUnit(def.group[0]);
          obj = buildCharacter(lead.model);
          marker = buildMarker(def.boss ? '#ff3b3b' : '#ff7a3d', def.boss ? 'boss' : 'enemy');
          break;
        }
        case 'chest': obj = buildChest(); break;
        case 'sign': obj = buildSign(def.model ?? 'sign'); break;
        case 'exit': obj = buildExit('#ffd23d', !check(def.lockedUnless)); break;
        case 'portal': obj = buildPortal(def.color, !check(def.sealedUnless)); break;
      }
      obj.position.set(def.x, this.map.heightAt(def.x, def.z), def.z);
      if (marker) { marker.position.set(def.x, this.map.heightAt(def.x, def.z) + 1.7, def.z); this.root.add(marker); }
      this.root.add(obj);
      this.ents.push({ def, obj, marker });
      if (def.kind !== 'exit' && def.kind !== 'portal') this.map.blocked.add(`${def.x},${def.z}`);
    }
  }

  private refreshEntities() {
    for (const e of this.ents) { this.root.remove(e.obj); if (e.marker) this.root.remove(e.marker); }
    this.ents = [];
    this.buildEntities();
  }

  private entAt(x: number, z: number) { return this.ents.find((e) => e.def.x === x && e.def.z === z); }

  // ----- Entrada -----

  private onTap(cx: number, cy: number) {
    if (this.busy || dialogOpen) return;
    // Primero lo que se ve bajo el puntero (un personaje alto tapa casillas de atrás); si no, la casilla del suelo
    const hitObj = this.engine.pickObject(cx, cy, this.ents.map((e) => e.obj));
    const picked = hitObj ? this.ents.find((e) => e.obj === hitObj) : undefined;
    const t: [number, number] | null = picked ? [picked.def.x, picked.def.z] : this.engine.pickTile(cx, cy);
    if (!t) return;
    const [x, z] = t;
    const ent = this.entAt(x, z);
    // Ir hasta la entidad (al lado si bloquea) y usarla al llegar
    const path = this.map.findPath(this.pos[0], this.pos[1], x, z, !!ent);
    if (!path) return;
    if (ent && this.map.blocked.has(`${x},${z}`)) path.pop();
    this.path = path.slice(1);
    this.pendingUse = ent ?? null;
    if (!this.path.length && ent) void this.use(ent);
    this.showBeacon(x, z);
  }

  private pendingUse: EntView | null = null;

  private onKey(e: KeyboardEvent) {
    if (this.busy || dialogOpen) return;
    const k = e.key.toLowerCase();
    if (k === 'q') this.engine.rig.rotate(-1);
    if (k === 'e') this.engine.rig.rotate(1);
    if (k === 'tab' || k === 'm') { e.preventDefault(); this.host.menu(); return; }
    if (k === ' ' || k === 'enter') {
      e.preventDefault();
      const [x, z] = this.pos;
      const ent = this.entAt(x + this.facing[0], z + this.facing[1]) ?? this.entAt(x, z);
      if (ent) void this.use(ent);
      return;
    }
    const d = DIRS[k];
    if (!d || this.path.length) return;
    e.preventDefault();
    // Las flechas siguen a la cámara: «arriba» es hacia donde mira
    const { fwd, right } = this.engine.rig.screenDirs();
    const v = new THREE.Vector2(right.x * d[0] - fwd.x * d[1], right.y * d[0] - fwd.y * d[1]);
    const dir: [number, number] = Math.abs(v.x) > Math.abs(v.y) ? [Math.sign(v.x), 0] : [0, Math.sign(v.y)];
    this.facing = dir;
    const nx = this.pos[0] + dir[0], nz = this.pos[1] + dir[1];
    const ent = this.entAt(nx, nz);
    if (ent && this.map.blocked.has(`${nx},${nz}`)) { void this.use(ent); return; }
    if (this.map.walkable(nx, nz) && !this.map.blocked.has(`${nx},${nz}`)) { this.path = [[nx, nz]]; this.pendingUse = ent ?? null; }
  }

  private showBeacon(x: number, z: number) {
    if (this.beacon) this.root.remove(this.beacon);
    this.beacon = buildBeacon();
    this.beacon.position.set(x, this.map.heightAt(x, z), z);
    this.root.add(this.beacon);
  }

  // ----- Usar entidades -----

  private async use(e: EntView) {
    if (this.busy) return;
    this.busy = true;
    this.path = [];
    this.pendingUse = null;
    try {
      const d = e.def;
      this.leader.rotation.y = Math.atan2(d.x - this.pos[0], d.z - this.pos[1]);
      if (d.kind === 'npc' || d.kind === 'sign') {
        if (d.kind === 'npc') e.obj.rotation.y = Math.atan2(this.pos[0] - d.x, this.pos[1] - d.z);
        const talk = pickTalk(d.talks);
        if (talk) {
          const pick = await showDialogue(talk.lines, talk.choices?.map((c) => c.text));
          if (talk.once) game.setFlag(talk.once);
          const choice = pick !== null ? talk.choices?.[pick] : undefined;
          if (choice?.lines?.length) await showDialogue(choice.lines);
          await run([...(talk.actions ?? []), ...(choice?.actions ?? [])], this.host);
          this.refreshEntities();
          this.rebuildParty();
        }
      } else if (d.kind === 'chest') {
        audio.play('coin');
        game.setFlag(`cofre:${d.id}`);
        if (d.coins) { game.s.coins += d.coins; toast(`+${d.coins} monedas`, { label: 'Cofre' }); }
        await run((d.items ?? []).map((it) => ({ give: it.id, qty: it.qty })), this.host);
        this.refreshEntities();
      } else if (d.kind === 'enemy') {
        const r = await this.host.fight(d);
        if (r === 'win') { game.setFlag(`vencido:${d.id}`); await run(d.onWin, this.host); }
        this.refreshEntities();
      } else if (d.kind === 'exit') {
        if (!check(d.lockedUnless)) toast(d.locked ?? 'Está cerrado.');
        else { await this.host.zone(d.zone, d.to); return; }
      } else if (d.kind === 'portal') {
        if (!check(d.sealedUnless)) toast(d.sealed ?? 'El portal está sellado.');
        else toast(`${d.label}: todavía no se abre (etapa 1).`);
      }
      game.save();
    } finally {
      this.busy = false;
    }
  }

  /** El grupo cambió (alguien se unió): se rearman los que siguen al líder. */
  private rebuildParty() {
    const want = game.s.active.filter((id) => id !== 'yo');
    if (want.length === this.followers.length) return;
    for (const f of this.followers) this.root.remove(f);
    this.followers = want.map((id) => { const o = buildCharacter(game.model(id)); o.position.copy(this.leader.position); this.root.add(o); return o; });
  }

  // ----- Movimiento -----

  private update(dt: number, t: number) {
    this.map.update(t);
    if (!this.root.visible) return;
    const walking = this.path.length > 0 || this.stepT > 0;
    if (this.stepT > 0) {
      this.stepT = Math.max(0, this.stepT - dt * 1000);
      const k = 1 - this.stepT / STEP_MS;
      this.leader.position.lerpVectors(this.from, this.to, k);
      if (this.stepT === 0) this.arrive();
    } else if (this.path.length && !this.busy && !dialogOpen) {
      const [nx, nz] = this.path.shift()!;
      // Pisar un enemigo o una salida: se usa en lugar de entrar
      const ent = this.entAt(nx, nz);
      if (ent && (ent.def.kind === 'enemy' || this.map.blocked.has(`${nx},${nz}`))) { this.path = []; void this.use(ent); }
      else {
        this.facing = [nx - this.pos[0], nz - this.pos[1]];
        this.trail.unshift([...this.pos]);
        this.trail.length = 8;
        this.from.copy(this.leader.position);
        this.to.set(nx, this.map.heightAt(nx, nz), nz);
        this.leader.rotation.y = Math.atan2(nx - this.pos[0], nz - this.pos[1]);
        game.s.pos = [nx, nz];
        this.stepT = STEP_MS;
        this.engine.rig.focus(nx, nz);
      }
    }
    animateCharacter(this.leader, t, walking ? 1 : 0);
    // Los que siguen pisan los pasos del líder
    this.followers.forEach((f, i) => {
      const [tx, tz] = this.trail[Math.min(this.trail.length - 1, i * 2 + 1)];
      const target = new THREE.Vector3(tx, this.map.heightAt(tx, tz), tz);
      const d = f.position.distanceTo(target);
      if (d > 0.01) { f.rotation.y = Math.atan2(target.x - f.position.x, target.z - f.position.z); f.position.lerp(target, Math.min(1, dt * 7)); }
      animateCharacter(f, t, d > 0.05 ? 1 : 0, i + 1);
    });
    for (const e of this.ents) {
      if (e.marker) { e.marker.position.y = this.map.heightAt(e.def.x, e.def.z) + 1.7 + Math.sin(t * 3 + e.def.x) * 0.08; e.marker.rotation.y = t * 1.5; }
      if (e.def.kind === 'npc' || e.def.kind === 'enemy') animateCharacter(e.obj, t, 0, e.def.x * 0.7);
      const spin = e.obj.getObjectByName('spin');
      if (spin) spin.rotation.y = t;
    }
    if (this.beacon) { this.beacon.rotation.y = t * 3; if (!walking) { this.root.remove(this.beacon); this.beacon = null; } }
  }

  private arrive() {
    const [x, z] = this.pos;
    this.updatePlace();
    // Llegó junto a la entidad que había tocado
    const pend = this.pendingUse;
    if (pend && !this.path.length) {
      this.pendingUse = null;
      if (Math.abs(pend.def.x - x) + Math.abs(pend.def.z - z) <= 1) void this.use(pend);
      return;
    }
    // Salida o portal bajo los pies
    const here = this.entAt(x, z);
    if (here && (here.def.kind === 'exit' || here.def.kind === 'portal') && !this.path.length) void this.use(here);
  }

  private updatePlace(force = false) {
    const [x, z] = this.pos;
    const p = this.def.places.find((pl) => Math.hypot(pl.x - x, pl.z - z) <= pl.r);
    const id = p?.id ?? null;
    if (id === this.place && !force) return;
    this.place = id;
    this.placeEl.replaceChildren(h('b', null, p?.name ?? this.def.name), ...(p ? [h('small', null, p.text)] : []));
    this.placeEl.classList.remove('show');
    void this.placeEl.offsetWidth;
    this.placeEl.classList.add('show');
  }
}
