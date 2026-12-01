// Vista del combate: dibuja la arena y las unidades, toma las órdenes del jugador (clic o teclado), juega los QTE y
// anima los eventos que devuelven las reglas (combat/rules.ts). Un solo jugador: el grupo activo contra la IA.
import * as THREE from 'three';
import { isTouch, type Engine } from '../engine/engine';
import type { GameMap } from '../world/map';
import { animateCharacter, buildCharacter, mat } from '../world/models';
import { getAbility, getItem, getUnit, getField } from '../data/registry';
import type { AbilityDef, DialogueLine, ModelSpec } from '../data/types';
import { elementInfo, STATUS_INFO } from '../data/elements';
import { audio } from '../audio/audio';
import { game, type MemberState } from '../game/state';
import { h, mount, bar } from '../ui/dom';
import { icon } from '../ui/icons';
import { showDialogue } from '../ui/dialog';
import {
  activeUnit, affectedTiles, alive, concentrate, counterAttack, coverOf, effAtk, effDef, effMov, endPhase, expectedDamage, hostile, key,
  makeEnemy, moveUnit, propAt, reachable, setupTerrain, startPhase, targetTiles, ultimateFor, unitAt, upcoming, usableAbilities, useAbility,
  useItem, useUltimate, buildQueue, passable,
  type CombatEvent, type CombatState, type CUnit, type Reach,
} from './rules';
import { PROPS, SCAR_NAMES, type PropKind } from './terrain';
import { TerrainView } from './terrain3d';
import { planFor } from './ai';
import { rand } from '../game/rng';
import { combatPace, cyclePace, dur, fast, inCombat, sleep } from '../game/clock';
import { QTE_MODE_NAME, cycleQteMode, qteAim, qteBlock, qteCharge, qteCombo, qteDodge, qteMode, qteStrike, qteUltimate } from './qte';

const KIND_LABEL: Record<AbilityDef['kind'], string> = { attack: 'Ataque', heal: 'Curación', buff: 'Apoyo' };
const SHAPE_LABEL: Record<AbilityDef['shape'], string> = { single: 'un blanco', line: 'línea', area: 'área', around: 'alrededor', self: 'propio', ally: 'aliado' };

export interface CombatSetup {
  group: string[];
  level: number;
  boss?: boolean;
  intro?: DialogueLine[];
  /** Campo donde se pelea (nombre de la energía, colores). */
  field: string;
  /** Dónde arrancan los enemigos y el grupo (coordenadas de la arena). */
  center: [number, number];
  start: [number, number];
  /** Radio de la zona de combate. */
  zoneR: number;
  /** Objetos de la arena que se rompen (world/arena.ts). */
  props?: { x: number; z: number; kind: PropKind }[];
}

export interface CombatResult {
  result: 'win' | 'lose';
  xp: number;
  coins: number;
  drops: string[];
  levelUps: { id: string; level: number }[];
}

interface UnitView {
  u: CUnit;
  obj: THREE.Group;
  hpEl: HTMLElement;
  hpFill: HTMLElement;
  enFill: HTMLElement | null;
  shownHp: number;
  dying: number;
}

/** Acción del jugador en su turno. */
type Act =
  | { k: 'move'; x: number; z: number }
  | { k: 'cast'; id: string; x: number; z: number }
  | { k: 'item'; item: string; t: number }
  | { k: 'conc' }
  | { k: 'undo'; x: number; z: number }
  | { k: 'end' };

type Mode =
  | { k: 'idle' }
  | { k: 'unit'; reach: Map<string, Reach> }
  | { k: 'target'; ability: AbilityDef; tiles: [number, number][] }
  | { k: 'item'; item: string; targets: CUnit[] }
  | { k: 'busy' };

const qteOn = () => qteMode() !== 'auto' && !fast() && !(globalThis as { __autoplay?: boolean }).__autoplay;

export class CombatView {
  s!: CombatState;
  private views = new Map<number, UnitView>();
  private root = new THREE.Group();
  private hl: THREE.InstancedMesh;
  private hl2: THREE.InstancedMesh;
  private ui = h('div', { class: 'passthrough combat-ui', style: { position: 'fixed', inset: '0' } });
  private panels = { banner: h('div'), card: h('div'), actions: h('div'), order: h('div'), tip: h('div') };
  private sel: CUnit | null = null;
  private mode: Mode = { k: 'idle' };
  private lastMove: { x: number; z: number } | null = null;
  private actResolve: ((a: Act) => void) | null = null;
  private dispose: (() => void)[] = [];
  private terrain: TerrainView | null = null;
  private marker: THREE.Mesh | null = null;
  private finished = false;
  private resolve!: (r: CombatResult) => void;

  constructor(private engine: Engine, private map: GameMap, private setup: CombatSetup) {
    const m = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.45, depthWrite: false });
    this.hl = new THREE.InstancedMesh(new THREE.BoxGeometry(0.92, 0.04, 0.92), m, 400);
    const m2 = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.6, depthWrite: false });
    this.hl2 = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 0.06, 0.7), m2, 200);
    for (const mesh of [this.hl, this.hl2]) {
      mesh.count = 0;
      mesh.frustumCulled = false;
      mesh.setColorAt(0, new THREE.Color('#ffffff'));
    }
    this.hl.renderOrder = 3;
    this.hl2.renderOrder = 4;
    this.root.add(this.hl, this.hl2);
  }

  run(): Promise<CombatResult> {
    return new Promise((resolve) => { this.resolve = resolve; void this.begin(); });
  }

  // ----- Preparación -----

  private buildState() {
    const r = this.setup.zoneR;
    const [cx, cz] = this.setup.center;
    const mid = Math.round((cz + this.setup.start[1]) / 2);
    this.s = {
      units: [], zone: { x0: cx - r, x1: cx + r, z0: mid - r, z1: mid + r }, grid: this.map, round: 1, phase: 0, witnessed: new Set(),
    };
    setupTerrain(this.s, this.setup.props ?? []);
    const taken = new Set<string>();
    let uid = 1;
    // El grupo abajo (cerca de `start`), los enemigos arriba (cerca de `center`)
    for (const [i, m] of game.activeMembers().entries()) {
      if (m.hp <= 0) continue;
      const at = this.freeTile(this.setup.start, taken);
      if (at) this.s.units.push(this.memberUnit(m, uid++, at, i));
    }
    for (const id of this.setup.group) {
      const at = this.freeTile(this.setup.center, taken);
      if (at) this.s.units.push(makeEnemy(id, uid++, at[0], at[1], this.setup.level));
    }
    buildQueue(this.s);
  }

  private freeTile(from: [number, number], taken: Set<string>): [number, number] | null {
    const seen = new Set<string>([key(...from)]);
    const q: [number, number][] = [from];
    while (q.length) {
      const [x, z] = q.shift()!;
      const zn = this.s.zone;
      const inside = x >= zn.x0 && x <= zn.x1 && z >= zn.z0 && z <= zn.z1;
      if (inside && passable(this.s, x, z) && !taken.has(key(x, z))) { taken.add(key(x, z)); return [x, z]; }
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nk = key(x + dx, z + dz);
        if (seen.has(nk) || Math.abs(x + dx - from[0]) + Math.abs(z + dz - from[1]) > 8) continue;
        seen.add(nk);
        q.push([x + dx, z + dz]);
      }
    }
    return null;
  }

  private memberUnit(m: MemberState, uid: number, [x, z]: [number, number], order: number): CUnit {
    const d = getUnit(m.id);
    const st = game.stats(m);
    return {
      uid, defId: m.id, memberId: m.id, name: game.nameOf(m.id), team: 'player', x, z,
      hp: Math.min(m.hp, st.hp), maxHp: st.hp, atk: st.atk, def: st.def, mov: st.mov, spd: st.spd + (order === 0 ? 0.1 : 0),
      energy: Math.min(m.energy, st.energy), maxEnergy: st.energy, element: d.element, resist: d.resist ?? {},
      basic: d.basic ?? 'golpe', abilities: game.abilities(m), cooldowns: {}, statuses: [], moved: false, acted: false,
      level: m.level, boss: false, xp: 0, coins: 0, drops: [], traits: d.traits,
    };
  }

  private async begin() {
    this.buildState();
    (globalThis as unknown as { combat?: CombatView }).combat = this;
    this.engine.scene.add(this.root);
    mount(this.ui);
    this.ui.append(this.panels.banner, this.panels.order, this.panels.card, this.panels.actions, this.panels.tip);
    this.drawZone();
    this.terrain = new TerrainView(this.map, this.s, {
      debris: (x, z, c, n) => this.debris(x, z, c, n), burst: (x, z, c, k) => this.burst(x, z, c, k),
      shake: (n) => this.engine.rig.shake(n), flash: (c, o) => this.flash(c, o),
    });
    this.terrain.build();
    this.root.add(this.terrain.group);
    for (const u of this.s.units) this.addView(u);
    const el = this.engine.renderer.domElement;
    const onMove = (e: PointerEvent) => this.onPointerMove(e);
    const offTap = this.engine.onTap((x, y, button) => void this.onTap(x, y, button));
    const onKey = (e: KeyboardEvent) => this.onKey(e);
    el.addEventListener('pointermove', onMove);
    window.addEventListener('keydown', onKey);
    this.dispose.push(
      () => el.removeEventListener('pointermove', onMove), () => { offTap(); }, () => window.removeEventListener('keydown', onKey),
      this.engine.add((dt, t) => this.update(dt, t)), () => this.terrain?.dispose(), () => inCombat(false),
    );
    const zn = this.s.zone;
    this.engine.rig.focus((zn.x0 + zn.x1) / 2, (zn.z0 + zn.z1) / 2, true);
    this.mode = { k: 'busy' };
    inCombat(true);
    audio.music('combate');
    if (!fast()) await this.versus();
    if (this.setup.intro?.length && !fast()) await showDialogue(this.setup.intro);
    await this.play(startPhase(this.s));
    await this.loop();
  }

  /** Cortina de inicio: el grupo contra los enemigos. */
  private async versus() {
    const side = (team: 'player' | 'enemy') => {
      const names = new Map<string, number>();
      for (const u of this.s.units) if (u.team === team) names.set(u.name, (names.get(u.name) ?? 0) + 1);
      return h('div', { class: `vs-side ${team}` }, ...[...names].map(([n, c]) => h('div', { class: 'vs-name' }, c > 1 ? `${n} ×${c}` : n)));
    };
    const el = mount(h('div', { class: `versus ${this.setup.boss ? 'boss' : ''}` }, side('player'), h('div', { class: 'vs-mark' }, this.setup.boss ? 'JEFE' : 'VS'), side('enemy')));
    audio.play('power');
    await sleep(1400);
    el.classList.add('out');
    setTimeout(() => el.remove(), 400);
  }

  private uy(x: number, z: number) { return this.map.heightAt(x, z); }

  private specFor(u: CUnit): ModelSpec { return u.memberId ? game.model(u.memberId) : getUnit(u.defId).model; }

  private addView(u: CUnit) {
    const obj = buildCharacter(this.specFor(u));
    obj.position.set(u.x, this.uy(u.x, u.z), u.z);
    obj.rotation.y = u.team === 'player' ? Math.PI : 0;
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.34, 0.44, 6), mat(u.team === 'player' ? '#5ec8ff' : '#ff4d5e', { emissive: 0.8 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.04 / obj.scale.y;
    ring.scale.setScalar(1 / obj.scale.x);
    ring.name = 'ring';
    obj.add(ring);
    this.root.add(obj);
    const hpBar = bar(u.hp, u.maxHp);
    const enBar = u.team === 'player' ? bar(u.energy, u.maxEnergy, 'en') : null;
    const pwBar = u.team === 'player' ? bar(u.power ?? 0, 100, 'pw') : null;
    const hpEl = h('div', { class: `uhp ${u.team}` }, h('div', { class: 'lvl' }, u.boss ? `★ ${u.level}` : `${u.level}`), hpBar, enBar, pwBar);
    this.ui.append(hpEl);
    this.views.set(u.uid, { u, obj, hpEl, hpFill: hpBar.firstElementChild as HTMLElement, enFill: (enBar?.firstElementChild as HTMLElement) ?? null, shownHp: u.hp, dying: 0 });
  }

  /** Borde de la zona de combate. */
  private drawZone() {
    const zn = this.s.zone;
    const w = zn.x1 - zn.x0 + 1, d = zn.z1 - zn.z0 + 1;
    const geo = new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0.02, d));
    const line = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35 }));
    line.position.set((zn.x0 + zn.x1) / 2, 0.06, (zn.z0 + zn.z1) / 2);
    this.root.add(line);
  }

  // ----- Bucle de turnos -----

  private async loop() {
    let guard = 0;
    while (!this.s.over && guard++ < 2000) {
      const u = activeUnit(this.s);
      this.renderOrder();
      if (u && !u.acted) {
        if (u.team === 'player' && !(globalThis as { __autoplay?: boolean }).__autoplay) await this.playerTurn(u);
        else await this.aiTurn(u);
      }
      if (this.s.over) break;
      this.sel = null;
      this.mode = { k: 'busy' };
      this.renderActions();
      await this.play(endPhase(this.s));
    }
    await this.finish();
  }

  /** Turno del jugador: mueve (y puede deshacer), actúa o pasa. */
  private async playerTurn(u: CUnit) {
    this.lastMove = null;
    while (!this.s.over && !u.acted && u.hp > 0) {
      const a = await new Promise<Act>((res) => {
        this.actResolve = res;
        this.select(u);
      });
      this.actResolve = null;
      this.mode = { k: 'busy' };
      this.clearHl();
      if (a.k === 'end') { u.acted = true; break; }
      if (a.k === 'move') {
        this.lastMove = { x: u.x, z: u.z };
        await this.play(moveUnit(this.s, u, a.x, a.z, reachable(this.s, u)));
      } else if (a.k === 'undo') {
        u.x = a.x; u.z = a.z; u.moved = false;
        this.views.get(u.uid)!.obj.position.set(u.x, this.uy(u.x, u.z), u.z);
        this.lastMove = null;
      } else if (a.k === 'cast') {
        this.lastMove = null;
        await this.cast(u, a.id, a.x, a.z);
      } else if (a.k === 'item') {
        this.lastMove = null;
        const it = getItem(a.item);
        game.take(a.item);
        await this.play(useItem(u, this.s.units.find((x) => x.uid === a.t)!, it));
      } else if (a.k === 'conc') {
        this.lastMove = null;
        await this.play(concentrate(u));
      }
    }
    this.sel = null;
    this.renderCard(null);
  }

  /** Turno de la IA (enemigos, o el jugador en las pruebas automáticas). */
  private async aiTurn(u: CUnit) {
    this.mode = { k: 'busy' };
    this.renderActions();
    this.engine.rig.focus(u.x, u.z);
    this.renderCard(u);
    await sleep(260);
    const plan = planFor(this.s, u);
    if (plan.move) await this.play(moveUnit(this.s, u, plan.move[0], plan.move[1]));
    if (plan.ability && plan.target) {
      const a = getAbility(plan.ability);
      const tiles = affectedTiles(this.s, u, a, plan.target[0], plan.target[1]);
      this.showTiles(tiles, '#ff7a3d', true);
      await sleep(280);
      this.clearHl();
      // Defensa: si el golpe va a un personaje del jugador, se puede esquivar (cuerpo a cuerpo) o bloquear
      const victim = u.team === 'enemy' && a.kind === 'attack' ? tiles.map(([x, z]) => unitAt(this.s, x, z)).find((t) => t && t.team === 'player') : undefined;
      let perfect = false;
      if (victim && qteOn()) {
        if (a.range <= 1 && a.shape === 'single') {
          const r = await qteDodge(this.screenOf(victim), a.color ?? elementInfo(a.element).color);
          victim.guard = r === 'perfecto' ? 0 : r === 'bien' ? 0.5 : 1.15;
          perfect = r === 'perfecto';
        } else {
          const r = await qteBlock(this.screenOf(victim));
          if (r !== 'nada') victim.guard = r === 'perfecto' ? 0.3 : 0.6;
          perfect = r === 'perfecto';
        }
      }
      if (u.team === 'player') await this.cast(u, plan.ability, plan.target[0], plan.target[1]);
      else await this.play(useAbility(this.s, u, plan.ability, plan.target[0], plan.target[1]));
      if (victim) { victim.guard = undefined; if (perfect && !this.s.over) await this.play(counterAttack(this.s, victim, u)); }
    } else if (plan.concentrate) await this.play(concentrate(u));
    u.acted = true;
    await sleep(120);
  }

  // ----- Entrada -----

  private submit(a: Act) {
    const r = this.actResolve;
    if (!r) return;
    this.actResolve = null;
    r(a);
  }

  private myTurn() { return !!this.actResolve && this.mode.k !== 'busy'; }

  private select(u: CUnit) {
    this.sel = u;
    this.engine.rig.focus(u.x, u.z);
    if (u.team === 'player' && u === activeUnit(this.s) && !u.acted && !u.moved) {
      const reach = reachable(this.s, u);
      this.mode = { k: 'unit', reach };
      this.showReach(reach);
    } else {
      this.mode = { k: 'idle' };
      this.clearHl();
    }
    this.renderCard(u);
    this.renderActions();
  }

  private onPointerMove(e: PointerEvent) {
    const t = this.engine.pickTile(e.clientX, e.clientY);
    const tip = this.panels.tip;
    const u = t ? unitAt(this.s, t[0], t[1]) : undefined;
    const showTip = (content: HTMLElement) => {
      tip.className = 'tooltip panel';
      tip.style.left = `${e.clientX}px`;
      tip.style.top = `${e.clientY}px`;
      tip.replaceChildren(content);
    };
    if (u && u !== this.sel) showTip(this.unitSummary(u));
    else if (t && !u && (propAt(this.s, t[0], t[1]) || this.s.scars?.get(key(t[0], t[1])))) showTip(this.terrainSummary(t[0], t[1]));
    else tip.className = '';
    if (!t || this.mode.k !== 'target' || !this.sel) return;
    const m = this.mode;
    if (m.tiles.some(([x, z]) => x === t[0] && z === t[1])) {
      const tiles = affectedTiles(this.s, this.sel, m.ability, t[0], t[1]);
      this.showTiles(tiles, '#ffb347', true);
      this.previewHits(m.ability, tiles);
    } else { this.hl2.count = 0; this.previewHits(null, []); }
  }

  private terrainSummary(x: number, z: number): HTMLElement {
    const p = propAt(this.s, x, z);
    if (p) {
      const info = PROPS[p.kind];
      const extra = [info.explodes ? 'Explota al romperse' : '', info.falls ? `Cae en línea (${info.falls})` : '', info.glass ? 'Deja vidrio' : ''].filter(Boolean).join(' · ');
      return h('div', null, h('b', null, info.name),
        h('div', null, `${'■'.repeat(Math.max(0, p.hp))}${'□'.repeat(Math.max(0, p.maxHp - p.hp))}  Aguanta ${p.hp} golpe${p.hp === 1 ? '' : 's'}`),
        h('div', { class: 'small' }, info.cover === 'total' ? 'Cobertura total: tapa los ataques a distancia' : 'Media cobertura: −25 % a distancia'),
        extra ? h('div', { class: 'small' }, extra) : '');
    }
    const sc = this.s.scars?.get(key(x, z));
    return h('div', null, sc ? h('b', null, SCAR_NAMES[sc.kind]) : '',
      sc ? h('div', { class: 'small' }, sc.kind === 'vidrio' ? 'Corta un 5 % de la vida al empezar el turno encima' : 'Terreno roto: +1 de movimiento') : '');
  }

  /** Vista previa sobre las barras de vida: cuánto daño (o cura) recibe cada uno y si queda K.O. */
  private previewHits(a: AbilityDef | null, tiles: [number, number][]) {
    for (const v of this.views.values()) v.hpEl.querySelector('.uhp-prev')?.remove();
    if (!a || !this.sel) return;
    const src = this.sel;
    for (const [x, z] of tiles) {
      const t = unitAt(this.s, x, z);
      const v = t && this.views.get(t.uid);
      if (!t || !v) continue;
      if (a.kind === 'attack' && hostile(src, t)) {
        const d = Math.round(expectedDamage(src, t, a) * (coverOf(this.s, src, t, a) ? 0.75 : 1));
        const ko = d >= t.hp;
        v.hpEl.append(h('div', { class: `uhp-prev ${ko ? 'ko' : ''}` }, `${ko ? 'K.O. ' : ''}−${d}`));
      } else if (a.kind === 'heal' && t.team === src.team) {
        v.hpEl.append(h('div', { class: 'uhp-prev heal' }, `+${Math.min(t.maxHp - t.hp, Math.round(a.power + effAtk(src) * 0.5))}`));
      }
    }
  }

  private async onTap(cx: number, cy: number, button: number) {
    if (button === 2) { this.cancel(); return; }
    if (button !== 0 || !this.myTurn()) return;
    // Clic sobre el cuerpo de una unidad: su casilla (el suelo de atrás no cuenta)
    const live = [...this.views.values()].filter((v) => v.u.hp > 0);
    const hitObj = this.engine.pickObject(cx, cy, live.map((v) => v.obj));
    const hit = hitObj ? live.find((v) => v.obj === hitObj) : undefined;
    const t: [number, number] | null = hit ? [hit.u.x, hit.u.z] : this.engine.pickTile(cx, cy);
    if (!t) return;
    const [x, z] = t;
    const m = this.mode;
    if (m.k === 'target' && this.sel) {
      if (m.tiles.some(([a, b]) => a === x && b === z)) this.submit({ k: 'cast', id: m.ability.id, x, z }); else this.cancel();
      return;
    }
    if (m.k === 'item' && this.sel) {
      const target = m.targets.find((u) => u.x === x && u.z === z);
      if (target) this.submit({ k: 'item', item: m.item, t: target.uid }); else this.cancel();
      return;
    }
    const clicked = unitAt(this.s, x, z);
    if (m.k === 'unit' && this.sel && !clicked && m.reach.has(key(x, z))) { this.submit({ k: 'move', x, z }); return; }
    if (clicked) { this.renderCard(clicked); this.engine.rig.focus(clicked.x, clicked.z); }
  }

  private onKey(e: KeyboardEvent) {
    const k = e.key.toLowerCase();
    if (k === 'q') this.engine.rig.rotate(-1);
    if (k === 'e') this.engine.rig.rotate(1);
    if (!this.myTurn()) return;
    if (k === 'escape') this.cancel();
    if (k === 'enter') this.submit({ k: 'end' });
    if (k === 'c' && this.sel && !this.sel.acted) this.submit({ k: 'conc' });
    const n = Number(e.key);
    if (n >= 1 && n <= 9) (this.panels.actions.querySelectorAll<HTMLButtonElement>('.hand-row .tcard')[n - 1])?.click();
  }

  private cancel() {
    if (!this.sel || !this.myTurn()) return;
    this.hl2.count = 0;
    this.select(this.sel);
  }

  private startTargeting(a: AbilityDef) {
    if (!this.sel) return;
    if (a.shape === 'self' || a.shape === 'around') { this.submit({ k: 'cast', id: a.id, x: this.sel.x, z: this.sel.z }); return; }
    const tiles = targetTiles(this.s, this.sel, a);
    if (!tiles.length) return;
    this.mode = { k: 'target', ability: a, tiles };
    this.showTiles(tiles, a.kind === 'attack' ? '#ff5d6c' : '#6fdc8c');
    this.hl2.count = 0;
    this.renderActions(a);
  }

  private startItem(u: CUnit, item: string) {
    const targets = alive(this.s).filter((t) => t.team === u.team && Math.abs(t.x - u.x) + Math.abs(t.z - u.z) <= 1);
    if (!targets.length) return;
    this.mode = { k: 'item', item, targets };
    this.showTiles(targets.map((t) => [t.x, t.z]), '#6fdc8c');
    const it = getItem(item);
    this.panels.actions.replaceChildren(
      h('div', { class: 'hand-desc' }, it.description),
      h('div', { class: 'hand-row aiming' }, h('div', { class: 'aim-tip' }, h('b', null, `${it.name}: ¿a quién?`), h('span', null, isTouch() ? 'Toca a un aliado al lado (o a ti).' : 'Haz clic en un aliado al lado (o en ti).'))),
      h('div', { class: 'hand-dock' }, h('button', { class: 'dock-b', onclick: () => this.cancel() }, icon('cerrar'), h('span', null, 'Cancelar'), h('span', { class: 'kbd' }, 'Esc'))),
    );
  }

  // ----- Lanzar (con QTE) -----

  private async cast(u: CUnit, id: string, x: number, z: number) {
    this.mode = { k: 'busy' };
    this.clearHl();
    const a = getAbility(id);
    const color = a.color ?? elementInfo(a.element).color;
    if (id.startsWith('ult:')) {
      if (!fast()) await this.ultimateCinematic(u, a);
      if (qteOn()) {
        const mult = await qteUltimate(a.name.replace(' · Definitiva', ''), color);
        u.strike = { mult, crit: mult >= 1.4 };
        if (mult >= 1.4) this.flash('#ffd23d', 0.4);
      }
      await this.play(useUltimate(this.s, u, x, z));
      return;
    }
    // QTE de ataque según el tipo de la habilidad
    const hit = a.kind === 'attack' && affectedTiles(this.s, u, a, x, z).some(([tx, tz]) => { const t = unitAt(this.s, tx, tz); return !!t && hostile(u, t); });
    if (hit && qteOn()) {
      const kind = a.qte ?? ((a.hits ?? 1) >= 3 ? 'combo' : 'golpe');
      const v = this.views.get(u.uid)!;
      if (kind === 'combo') {
        const r = await qteCombo(this.screenOf(u), Math.min(6, (a.hits ?? 3) + 1), color, a.name);
        u.strike = { mult: 0.7 + 0.6 * (r.hits / r.n), crit: r.clean };
        this.popup(v, r.clean ? '¡Combo perfecto!' : `Combo ${r.hits}/${r.n}`, 'react', r.clean ? '#ffd23d' : '#fff');
      } else if (kind === 'carga') {
        const r = await qteCharge(a.name, color);
        u.strike = { mult: 0.75 + r * 0.55, crit: r >= 1 };
        if (r >= 1) this.engine.rig.shake(0.35);
      } else if (kind === 'punteria') {
        const r = await qteAim(a.name, color);
        u.strike = { mult: 0.7 + r * 0.5, crit: r >= 1 };
        this.popup(v, r >= 1 ? '¡En el blanco!' : r >= 0.7 ? 'Buen tiro' : 'Tiro desviado', 'react', r >= 1 ? '#ffd23d' : '#fff');
      } else {
        const g = await qteStrike(this.screenOf(u), color, a.name);
        u.strike = g === 'perfecto' ? { mult: 1.15, crit: true } : g === 'bien' ? { mult: 1 } : { mult: 0.75 };
        this.popup(v, g === 'perfecto' ? '¡Golpe perfecto!' : g === 'bien' ? 'Buen golpe' : 'Golpe flojo', 'react', g === 'perfecto' ? '#ffd23d' : g === 'bien' ? '#fff' : '#9ab');
      }
    }
    await this.play(useAbility(this.s, u, id, x, z));
  }

  // ----- Animación de eventos -----

  private async play(events: CombatEvent[]) {
    let hitColor = '#ffffff';
    for (const ev of events) {
      switch (ev.type) {
        case 'move': await this.animMove(ev.uid, ev.path); break;
        case 'cast': hitColor = ev.ability.color ?? elementInfo(ev.ability.element).color; await this.animCast(ev.uid, ev.ability, ev.tiles, ev.target); break;
        case 'damage': {
          const v = this.views.get(ev.uid)!;
          const big = ev.crit || ev.amount >= v.u.maxHp * 0.2;
          v.shownHp = Math.max(0, v.shownHp - ev.amount);
          this.popup(v, `${ev.amount}`, `${ev.crit ? 'crit' : ''} ${big ? 'big' : ''}`, ev.mult > 1 ? '#ffb347' : ev.mult < 1 ? '#9ab' : ev.crit ? '#ffd23d' : '#fff');
          if (ev.crit) { this.popup(v, '¡Crítico!', 'small', '#ffd23d', 0.9); this.flash('#ffffff', 0.35); }
          if (ev.mult > 1) this.popup(v, 'Débil', 'small', '#ffb347', 0.5);
          if (ev.mult < 1) this.popup(v, 'Resiste', 'small', '#9ab', 0.5);
          this.debris(v.u.x, v.u.z, hitColor, big ? 16 : 7);
          if (big) this.shockwave(v.u.x, v.u.z, hitColor, ev.amount >= v.u.maxHp * 0.4 ? 2.2 : 1.4);
          this.engine.rig.shake(ev.crit ? 0.4 : big ? 0.22 : 0.07);
          v.obj.userData.hit = 0.3;
          v.obj.userData.pop = big ? 0.3 : 0.15;
          audio.play('hit');
          await sleep(ev.crit ? 300 : big ? 200 : 140);
          break;
        }
        case 'heal': { const v = this.views.get(ev.uid)!; v.shownHp = Math.min(v.u.maxHp, v.shownHp + ev.amount); this.popup(v, `+${ev.amount}`, 'heal'); await sleep(140); break; }
        case 'energy': { const v = this.views.get(ev.uid)!; this.popup(v, `+${ev.amount} ${this.energyName()}`, 'small', '#5ec8ff'); this.burst(v.u.x, v.u.z, '#5ec8ff', 0.6); await sleep(300); break; }
        case 'status': { const v = this.views.get(ev.uid)!; const si = STATUS_INFO[ev.status]; this.popup(v, si.name, 'small', si.color, 0.6); await sleep(90); break; }
        case 'stunned': { const v = this.views.get(ev.uid)!; this.popup(v, 'Aturdido', 'small', '#f5f542', 0.6); await sleep(250); break; }
        case 'death': {
          const v = this.views.get(ev.uid)!;
          v.dying = 1; v.hpEl.remove();
          this.debris(v.u.x, v.u.z, this.specFor(v.u).body, 22);
          this.engine.rig.shake(0.3);
          const lastFoe = v.u.team === 'enemy' && !this.s.units.some((x) => x !== v.u && x.team === 'enemy' && x.hp > 0);
          if ((v.u.boss || lastFoe) && !fast()) await this.knockout(v); else await sleep(200);
          break;
        }
        case 'dodge': { const v = this.views.get(ev.uid)!; this.popup(v, '¡Esquiva!', 'small', '#c9c4ff'); v.obj.userData.hit = 0.15; await sleep(220); break; }
        case 'terrain': await this.terrain?.play(ev.fx); break;
        case 'summon': {
          const u = this.s.units.find((x) => x.uid === ev.uid)!;
          this.addView(u);
          this.burst(u.x, u.z, '#ff4d5e', 0.8);
          await sleep(320);
          break;
        }
        case 'phase': await this.bossPhase(ev.uid, ev.name, ev.text, ev.arena); break;
        case 'react': {
          const v = this.views.get(ev.uid);
          if (v) this.popup(v, ev.text, 'react', ev.color, 0.8);
          await sleep(260);
          break;
        }
      }
      this.renderOrder();
      if (this.sel) this.renderCard(this.sel);
    }
  }

  private async bossPhase(uid: number, name: string, text: string, arena?: { sky: string; fog: string; light: string }) {
    const v = this.views.get(uid);
    if (v) { this.engine.rig.focus(v.u.x, v.u.z); this.burst(v.u.x, v.u.z, '#ffd23d', 1.2); }
    if (arena) {
      this.engine.scene.background = new THREE.Color(arena.sky);
      this.engine.scene.fog = new THREE.FogExp2(arena.fog, 0.03);
      this.engine.hemi.color.set(arena.light);
      this.engine.sun.color.set(arena.light);
    }
    audio.play('power');
    if (fast()) return;
    const el = mount(h('div', { class: 'boss-phase' }, h('small', null, v ? v.u.name : 'Jefe'), h('b', null, name), h('p', null, text)));
    await sleep(2300);
    el.classList.add('out');
    setTimeout(() => el.remove(), 400);
  }

  private energyName() { return getField(this.setup.field).energyName; }

  private async animMove(uid: number, path: [number, number][]) {
    const v = this.views.get(uid)!;
    v.obj.userData.walking = 1;
    for (let i = 1; i < path.length; i++) {
      const [x, z] = path[i];
      const from = v.obj.position.clone();
      const to = new THREE.Vector3(x, this.uy(x, z), z);
      v.obj.rotation.y = Math.atan2(x - from.x, z - from.z);
      const ms = dur(110 * this.map.cost(x, z));
      const t0 = performance.now();
      await new Promise<void>((res) => {
        const step = () => {
          const k = Math.min(1, (performance.now() - t0) / ms);
          v.obj.position.lerpVectors(from, to, k);
          if (k < 1) requestAnimationFrame(step); else res();
        };
        step();
      });
    }
    v.obj.userData.walking = 0;
  }

  private async animCast(uid: number, a: AbilityDef, tiles: [number, number][], target: [number, number]) {
    const v = this.views.get(uid)!;
    const color = a.color ?? elementInfo(a.element).color;
    const from = new THREE.Vector3(v.u.x, this.uy(v.u.x, v.u.z) + 0.6, v.u.z);
    if (!(target[0] === v.u.x && target[1] === v.u.z)) v.obj.rotation.y = Math.atan2(target[0] - v.u.x, target[1] - v.u.z);
    this.nameplate(v, a.name, color);
    v.obj.userData.lunge = 0.25;
    await sleep(160);
    const tgt = new THREE.Vector3(target[0], this.uy(target[0], target[1]) + 0.5, target[1]);
    switch (a.fx) {
      case 'beam': {
        const last = tiles[tiles.length - 1] ?? target;
        await this.beam(from, new THREE.Vector3(last[0], from.y, last[1]), color);
        break;
      }
      case 'bolt':
        await this.projectile(from, tgt, color, 0.09);
        for (const [x, z] of tiles) this.burst(x, z, color, 0.5);
        break;
      case 'blast':
        if (a.shape !== 'around') await this.projectile(from, tgt, color, 0.16);
        for (const [x, z] of tiles) this.burst(x, z, color, 0.7);
        await sleep(150);
        break;
      case 'heal': case 'aura':
        this.burst(v.u.x, v.u.z, color, a.shape === 'around' ? 2.2 : 0.9);
        for (const [x, z] of tiles) this.burst(x, z, color, 0.5);
        await sleep(260);
        break;
      default:
        for (const [x, z] of tiles) this.slash(x, z, color);
        await sleep(160);
    }
  }

  private beam(from: THREE.Vector3, to: THREE.Vector3, color: string) {
    const len = from.distanceTo(to) + 0.5;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, len, 6, 1, true).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 }));
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, len, 5, 1, true).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    const g = new THREE.Group();
    g.add(m, core);
    g.position.copy(from).lerp(to, 0.5);
    g.rotation.y = Math.atan2(-(to.z - from.z), to.x - from.x);
    this.root.add(g);
    return this.fade(g, 420, (k) => { g.scale.set(1, 1 - k * 0.8, 1 - k * 0.8); });
  }

  private projectile(from: THREE.Vector3, to: THREE.Vector3, color: string, r: number) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(r * 1.6, r * 1.6, r * 1.6), new THREE.MeshBasicMaterial({ color }));
    this.root.add(m);
    const ms = dur(80 + from.distanceTo(to) * 45);
    const t0 = performance.now();
    return new Promise<void>((res) => {
      const step = () => {
        const k = Math.min(1, (performance.now() - t0) / ms);
        m.position.lerpVectors(from, to, k);
        m.position.y += Math.sin(k * Math.PI) * 0.4;
        m.rotation.x += 0.3; m.rotation.y += 0.2;
        if (k < 1) requestAnimationFrame(step); else { this.root.remove(m); m.geometry.dispose(); res(); }
      };
      step();
    });
  }

  private shockwave(x: number, z: number, color: string, size: number) {
    if (fast()) return;
    const m = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.42, 24), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, this.uy(x, z) + 0.08, z);
    this.root.add(m);
    void this.fade(m, 420, (k) => m.scale.setScalar(1 + k * size * 2.2));
  }

  private burst(x: number, z: number, color: string, size: number) {
    if (fast()) return;
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.6, depthWrite: false }));
    m.position.set(x, this.uy(x, z) + 0.5, z);
    m.rotation.set(0.6, 0.8, 0);
    this.root.add(m);
    void this.fade(m, 450, (k) => { m.scale.setScalar(0.3 + k * size * 1.4); m.rotation.y += 0.05; });
  }

  private slash(x: number, z: number, color: string) {
    const m = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.05, 3, 10, Math.PI), new THREE.MeshBasicMaterial({ color, transparent: true }));
    m.position.set(x, this.uy(x, z) + 0.55, z);
    m.rotation.set(0.3, Math.random() * 3, 0.8);
    this.root.add(m);
    void this.fade(m, 260, (k) => { m.rotation.z += 0.2; m.scale.setScalar(1 + k * 0.4); });
  }

  private debris(x: number, z: number, color: string, n: number) {
    if (fast()) return;
    const geo = new THREE.BoxGeometry(0.07, 0.07, 0.07);
    const mats = [new THREE.MeshBasicMaterial({ color }), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).offsetHSL(0, 0, 0.2) })];
    const y0 = this.uy(x, z) + 0.6;
    const parts = Array.from({ length: n }, (_, i) => {
      const m = new THREE.Mesh(geo, mats[i % 2]);
      m.position.set(x, y0, z);
      this.root.add(m);
      const a = Math.random() * Math.PI * 2, sp = 1.2 + Math.random() * 2.2;
      return { m, vx: Math.cos(a) * sp, vy: 2 + Math.random() * 3, vz: Math.sin(a) * sp, r: Math.random() * 10 };
    });
    const t0 = performance.now();
    let last = t0;
    const step = () => {
      const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = (now - t0) / 700;
      for (const p of parts) {
        p.vy -= 12 * dt;
        p.m.position.x += p.vx * dt; p.m.position.y = Math.max(y0 - 0.55, p.m.position.y + p.vy * dt); p.m.position.z += p.vz * dt;
        p.m.rotation.x += p.r * dt; p.m.rotation.y += p.r * dt;
        p.m.scale.setScalar(Math.max(0.01, 1 - k * k));
      }
      if (k < 1) requestAnimationFrame(step);
      else { for (const p of parts) this.root.remove(p.m); geo.dispose(); }
    };
    step();
  }

  private flash(color: string, opacity: number) {
    if (fast()) return;
    const el = mount(h('div', { class: 'cine-flash', style: { background: color, opacity: String(opacity) } }));
    setTimeout(() => el.remove(), 400);
  }

  private async knockout(v: UnitView) {
    const rig = this.engine.rig;
    const dist = rig.distGoal;
    rig.focus(v.u.x, v.u.z);
    rig.distGoal = Math.max(6, dist - 5);
    const bars = mount(h('div', { class: 'cine-bars on' }, h('div', { class: 'cine-top' }), h('div', { class: 'cine-bottom' })));
    const ko = mount(h('div', { class: 'ko-banner' }, v.u.boss ? `¡${v.u.name} cae!` : 'K.O.'));
    audio.play('power');
    await sleep(1100);
    ko.remove(); bars.remove();
    rig.distGoal = dist;
  }

  /** Definitiva: franjas, cámara encima del personaje, cartel con su nombre y un destello. */
  private async ultimateCinematic(u: CUnit, a: AbilityDef) {
    const rig = this.engine.rig;
    const dist = rig.distGoal;
    const color = a.color ?? elementInfo(a.element).color;
    rig.focus(u.x, u.z);
    rig.distGoal = 6;
    const bars = mount(h('div', { class: 'cine-bars on' }, h('div', { class: 'cine-top' }), h('div', { class: 'cine-bottom' })));
    const banner = mount(h('div', { class: 'ult-banner', style: { '--c': color } }, h('small', null, u.name), h('b', null, a.name.replace(' · Definitiva', '')), h('span', null, 'DEFINITIVA')));
    this.burst(u.x, u.z, color, 2.4);
    this.views.get(u.uid)!.obj.userData.pop = 0.4;
    audio.play('power');
    await sleep(1300);
    this.flash(color, 0.55);
    banner.remove(); bars.remove();
    rig.distGoal = dist;
  }

  private fade(obj: THREE.Object3D, ms: number, fn: (k: number) => void) {
    ms = dur(ms);
    const t0 = performance.now();
    return new Promise<void>((res) => {
      const step = () => {
        const k = Math.min(1, (performance.now() - t0) / ms);
        fn(k);
        obj.traverse((o) => {
          const mm = (o as THREE.Mesh).material as THREE.MeshBasicMaterial | undefined;
          if (mm && 'opacity' in mm) { mm.transparent = true; mm.opacity = Math.min(mm.opacity, 1 - k * k); }
        });
        if (k < 1) requestAnimationFrame(step);
        else { this.root.remove(obj); obj.traverse((o) => (o as THREE.Mesh).geometry?.dispose()); res(); }
      };
      step();
    });
  }

  private screenOf(u: CUnit) {
    const v = this.views.get(u.uid)!;
    return this.engine.toScreen(v.obj.position.clone().add(new THREE.Vector3(0, 1, 0)));
  }

  private popup(v: UnitView, text: string, cls = '', color?: string, delayFrac = 0) {
    if (fast()) return;
    const p = this.engine.toScreen(v.obj.position.clone().add(new THREE.Vector3(0, 1.3, 0)));
    const el = h('div', { class: `dmg ${cls}`, style: { left: `${p.x + (Math.random() - 0.5) * 30}px`, top: `${p.y - delayFrac * 24}px`, color: color ?? '' } }, text);
    this.ui.append(el);
    setTimeout(() => el.remove(), 1150);
  }

  private nameplate(v: UnitView, text: string, color: string) {
    if (fast()) return;
    const p = this.engine.toScreen(v.obj.position.clone().add(new THREE.Vector3(0, 1.9, 0)));
    const el = h('div', { class: 'dmg small nameplate', style: { left: `${p.x}px`, top: `${p.y}px`, color } }, text);
    this.ui.append(el);
    setTimeout(() => el.remove(), 1150);
  }

  // ----- Resaltados -----

  private showReach(reach: Map<string, Reach>) {
    this.showTiles([...reach.values()].map((r) => [r.x, r.z] as [number, number]), '#5ec8ff');
    this.hl2.count = 0;
  }

  private showTiles(tiles: [number, number][], color: string, overlay = false) {
    const mesh = overlay ? this.hl2 : this.hl;
    const m4 = new THREE.Matrix4();
    const c = new THREE.Color(color);
    const n = Math.min(tiles.length, overlay ? 200 : 400);
    for (let i = 0; i < n; i++) {
      const [x, z] = tiles[i];
      m4.makeTranslation(x, this.uy(x, z) + (overlay ? 0.06 : 0.03), z);
      mesh.setMatrixAt(i, m4);
      mesh.setColorAt(i, c);
    }
    mesh.count = n;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  private clearHl() { this.hl.count = 0; this.hl2.count = 0; this.previewHits(null, []); }

  // ----- Paneles -----

  private renderOrder() {
    const list = upcoming(this.s).slice(0, 10);
    const items: HTMLElement[] = [];
    list.forEach(({ u, next }, i) => {
      if (next && (i === 0 || !list[i - 1].next)) items.push(h('div', { class: 'o-sep' }, `Ronda ${this.s.round + 1}`));
      items.push(h('div', { class: `o ${i === 0 ? 'now' : ''} ${next ? 'later' : ''} ${u.team}` },
        h('span', { class: 'o-name' }, u.name), h('span', { class: 'muted' }, `${u.hp}/${u.maxHp}`)));
    });
    this.panels.order.className = 'order initiative';
    this.panels.order.replaceChildren(...items);
    const cur = activeUnit(this.s);
    this.panels.banner.className = 'banner panel';
    this.panels.banner.replaceChildren(h('small', null, `Ronda ${this.s.round}`), cur ? (cur.team === 'player' ? `Turno de ${cur.name}` : `Enemigo · ${cur.name}`) : '');
  }

  private unitSummary(u: CUnit) {
    const weak = Object.entries(u.resist).filter(([, v]) => (v ?? 1) > 1).map(([k]) => elementInfo(k).name);
    const res = Object.entries(u.resist).filter(([, v]) => (v ?? 1) < 1).map(([k]) => elementInfo(k).name);
    return h('div', null,
      h('div', { class: 'title' }, `${u.name} · Nv.${u.level}`),
      h('div', { class: 'muted' }, u.memberId === 'yo' ? getUnit('yo').title : getUnit(u.defId).title),
      h('div', null, `PV ${u.hp}/${u.maxHp} · ATQ ${effAtk(u)} · DEF ${effDef(u)} · MOV ${effMov(u)}`),
      weak.length ? h('div', { style: { color: '#ffb347' } }, `Débil: ${weak.join(', ')}`) : null,
      res.length ? h('div', { style: { color: '#9ab' } }, `Resiste: ${res.join(', ')}`) : null,
    );
  }

  private renderCard(u: CUnit | null) {
    const c = this.panels.card;
    if (!u) { c.className = ''; c.replaceChildren(); return; }
    c.className = `unit-card panel ${u.team}`;
    c.replaceChildren(
      h('div', { class: 'nm' }, u.name, h('span', { class: 'muted' }, ` Nv.${u.level}`)),
      h('div', { class: 'sub' }, u.memberId === 'yo' ? getUnit('yo').title : getUnit(u.defId).title),
      h('div', { class: 'nums' }, h('span', null, `PV ${u.hp}/${u.maxHp}`), h('span', null, `${this.energyName()} ${u.energy}/${u.maxEnergy}`)),
      bar(u.hp, u.maxHp),
      bar(u.energy, u.maxEnergy, 'en'),
      h('div', { class: 'stats-row' }, ...([['ATQ', effAtk(u)], ['DEF', effDef(u)], ['MOV', effMov(u)], ['VEL', Math.floor(u.spd)]] as const).map(([k, v]) => h('span', null, h('b', null, String(v)), k))),
      u.statuses.length ? h('div', { class: 'statuses' }, ...u.statuses.map((st) => {
        const si = STATUS_INFO[st.id];
        return h('span', { class: 'st', style: { color: si.color } }, `${si.name} ${st.turns}`);
      })) : '',
    );
  }

  /** Una habilidad como carta: costo, poder, ícono del elemento, tipo, nombre y alcance. */
  private cardEl(a: AbilityDef, o: { ok: boolean; reason?: string; n: number; ult?: boolean; onClick: () => void }) {
    const col = o.ult ? '#ffd23d' : a.color ?? elementInfo(a.element).color;
    const area = a.shape === 'self' ? 'propio' : a.shape === 'around' ? `alrededor ${a.area ?? 1}` : `${SHAPE_LABEL[a.shape]} · ${a.range}`;
    return h('button', {
      class: `tcard ${o.ult ? 'ult' : ''} k-${a.kind}`, disabled: !o.ok, style: { '--cc': col }, title: o.reason ?? a.description, onclick: o.onClick,
      onmouseenter: () => { const d = this.panels.actions.querySelector('.hand-desc'); if (d) d.textContent = a.description; },
    },
    h('span', { class: 'tc-cost', title: this.energyName() }, o.ult ? '★' : String(a.cost)),
    a.power ? h('span', { class: 'tc-pow' }, String(a.power), a.hits && a.hits > 1 ? h('small', null, `×${a.hits}`) : null) : null,
    h('span', { class: 'tc-art' }, icon(a.kind === 'heal' ? 'hp' : a.element, { size: 30, color: '#fff' })),
    h('span', { class: 'tc-kind' }, o.ult ? 'Definitiva' : KIND_LABEL[a.kind]),
    h('span', { class: 'tc-name' }, a.name.replace(' · Definitiva', '')),
    h('span', { class: 'tc-foot' }, h('span', null, area), a.cooldown ? h('span', null, `↻${a.cooldown}`) : null),
    o.ok ? null : h('span', { class: 'tc-lock' }, o.reason ?? ''),
    o.n <= 9 ? h('span', { class: 'tc-key' }, String(o.n)) : null);
  }

  private renderActions(targeting?: AbilityDef) {
    const p = this.panels.actions;
    const u = this.sel && this.myTurn() && this.sel === activeUnit(this.s) ? this.sel : null;
    if (!u) { p.className = ''; p.replaceChildren(); return; }
    p.className = 'hand';
    const dockBtn = (ico: string, text: string, onclick: () => void, o: { disabled?: boolean; kbd?: string; cls?: string; sub?: string } = {}) =>
      h('button', { class: `dock-b ${o.cls ?? ''}`, disabled: o.disabled, onclick }, icon(ico), h('span', null, text, o.sub ? h('small', null, o.sub) : null), o.kbd ? h('span', { class: 'kbd' }, o.kbd) : null);
    const opts = h('div', { class: 'row' },
      h('button', { class: 'dock-q', title: 'Eventos rápidos: Normal, Fácil (ventanas más anchas) o Automático (sin QTE)', onclick: () => { cycleQteMode(); this.renderActions(targeting); } }, `QTE: ${QTE_MODE_NAME[qteMode()]}`),
      h('button', { class: 'dock-q', title: 'Ritmo del combate', onclick: () => { cyclePace(); this.renderActions(targeting); } }, `Ritmo ×${combatPace()}`));
    if (targeting) {
      p.replaceChildren(
        h('div', { class: 'hand-desc' }, targeting.description),
        h('div', { class: 'hand-row aiming' }, this.cardEl(targeting, { ok: true, n: 99, ult: targeting.id.startsWith('ult:'), onClick: () => {} }),
          h('div', { class: 'aim-tip' }, h('b', null, 'Elige el objetivo'), h('span', null, isTouch() ? 'Toca una casilla marcada.' : 'Haz clic en una casilla marcada.'))),
        h('div', { class: 'hand-dock' }, dockBtn('cerrar', 'Cancelar', () => this.cancel(), { kbd: 'Esc' })),
      );
      return;
    }
    const row = h('div', { class: 'hand-row' });
    let n = 1;
    const ult = (u.power ?? 0) >= 100 ? ultimateFor(u) : null;
    if (ult) row.append(this.cardEl(ult, { ok: !u.acted, n: n++, ult: true, onClick: () => this.startTargeting(ult) }));
    for (const { ability: a, ok, reason } of usableAbilities(u)) row.append(this.cardEl(a, { ok, reason, n: n++, onClick: () => this.startTargeting(a) }));
    const items = Object.keys(game.s.inventory).filter((id) => { const it = getItem(id); return it.kind === 'consumible' && (it.heal || it.energy); });
    for (const id of items) {
      const it = getItem(id);
      row.append(h('button', { class: 'tcard item', disabled: u.acted, style: { '--cc': it.color ?? '#6fdc8c' }, title: it.description, onclick: () => this.startItem(u, id) },
        h('span', { class: 'tc-cost' }, `×${game.count(id)}`),
        h('span', { class: 'tc-art' }, icon('consumible', { size: 30, color: '#fff' })),
        h('span', { class: 'tc-kind' }, 'Objeto'),
        h('span', { class: 'tc-name' }, it.name),
        n <= 9 ? h('span', { class: 'tc-key' }, String(n++)) : null));
    }
    const ultPct = Math.min(100, Math.round(u.power ?? 0));
    const lm = this.lastMove;
    p.replaceChildren(
      h('div', { class: 'hand-tabs' }, h('span', { class: `ult-meter ${ultPct >= 100 ? 'full' : ''}`, title: 'Barra de Definitiva: se llena golpeando y recibiendo golpes' },
        h('span', { style: { width: `${ultPct}%` } }), ultPct >= 100 ? '¡Definitiva lista!' : `Definitiva ${ultPct}%`)),
      h('div', { class: 'hand-desc' }, u.moved ? 'Elige una carta (1-9) para actuar, o pasa el turno.' : isTouch() ? 'Toca una casilla azul para moverte. Elige una carta para actuar.' : 'Clic en una casilla azul para moverte. Elige una carta (1-9) para actuar.'),
      row,
      h('div', { class: 'hand-dock' },
        dockBtn('concentrar', 'Concentrar', () => this.submit({ k: 'conc' }), { disabled: u.energy >= u.maxEnergy || u.acted, kbd: 'C', sub: `+3 ${this.energyName()}` }),
        lm ? dockBtn('deshacer', 'Deshacer', () => this.submit({ k: 'undo', x: lm.x, z: lm.z })) : null,
        dockBtn('fin', 'Pasar turno', () => this.submit({ k: 'end' }), { kbd: 'Enter', cls: 'primary' }),
        opts),
    );
  }

  // ----- Bucle visual -----

  private updateMarker(t: number) {
    if (!this.marker) {
      this.marker = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.4, 4), new THREE.MeshBasicMaterial({ color: '#ffffff', depthTest: false, transparent: true }));
      this.marker.rotation.x = Math.PI;
      this.marker.renderOrder = 10;
      this.root.add(this.marker);
    }
    const u = this.s.over ? undefined : activeUnit(this.s);
    const v = u && this.views.get(u.uid);
    this.marker.visible = !!v && v.obj.visible;
    if (!v || !u) return;
    this.marker.position.set(v.obj.position.x, v.obj.position.y + 1.5 * v.obj.scale.y + 0.4 + Math.sin(t * 4) * 0.08, v.obj.position.z);
    this.marker.rotation.y = t * 2;
    (this.marker.material as THREE.MeshBasicMaterial).color.set(u.team === 'player' ? '#5ec8ff' : '#ff5d6c');
  }

  private update(dt: number, t: number) {
    this.map.update(t);
    this.terrain?.update(t);
    this.updateMarker(t);
    for (const v of this.views.values()) {
      const { obj } = v;
      if (v.dying > 0) {
        v.dying = Math.max(0, v.dying - dt * 1.5);
        obj.position.y -= dt * 0.6;
        obj.rotation.z += dt * 2;
        obj.scale.setScalar(Math.max(0.01, v.dying));
        if (v.dying === 0) obj.visible = false;
        continue;
      }
      if (v.u.hp <= 0) continue;
      animateCharacter(obj, t, obj.userData.walking ?? 0, v.u.uid * 0.37);
      const parts = obj.userData.parts;
      if (parts) {
        if (obj.userData.lunge > 0) { obj.userData.lunge = Math.max(0, obj.userData.lunge - dt); parts.body.position.z = Math.sin((obj.userData.lunge / 0.25) * Math.PI) * 0.25; } else parts.body.position.z = 0;
        if (obj.userData.hit > 0) { obj.userData.hit = Math.max(0, obj.userData.hit - dt); parts.body.position.x = Math.sin(t * 80) * 0.06 * (obj.userData.hit / 0.3); } else parts.body.position.x = 0;
        if (obj.userData.pop > 0) { obj.userData.pop = Math.max(0, obj.userData.pop - dt); const q = obj.userData.pop; parts.body.scale.set(1 + q * 0.5, 1 - q * 0.6, 1 + q * 0.5); } else parts.body.scale.lerp(new THREE.Vector3(1, 1, 1), Math.min(1, dt * 10));
      }
      const ring = obj.getObjectByName('ring');
      if (ring) ring.scale.setScalar((1 / obj.scale.x) * (this.sel === v.u ? 1.15 + Math.sin(t * 6) * 0.08 : 1));
      const p = this.engine.toScreen(obj.position.clone().add(new THREE.Vector3(0, 1.45 * obj.scale.y, 0)));
      v.hpEl.style.left = `${p.x}px`;
      v.hpEl.style.top = `${p.y}px`;
      v.hpEl.style.display = p.visible ? 'block' : 'none';
      v.hpFill.style.width = `${(v.shownHp / v.u.maxHp) * 100}%`;
      if (v.enFill) v.enFill.style.width = `${(v.u.energy / Math.max(1, v.u.maxEnergy)) * 100}%`;
      const pw = v.hpEl.querySelector<HTMLElement>('.bar.pw');
      if (pw) { (pw.firstElementChild as HTMLElement).style.width = `${v.u.power ?? 0}%`; pw.classList.toggle('full', (v.u.power ?? 0) >= 100); }
    }
  }

  // ----- Final -----

  private async finish() {
    if (this.finished) return;
    this.finished = true;
    this.mode = { k: 'busy' };
    this.clearHl();
    this.renderActions();
    const win = this.s.over === 'win';
    for (const a of this.s.witnessed) if (!a.startsWith('ult:')) game.see(a);
    // Los miembros guardan la vida y la energía con que terminan (los caídos se levantan con 1 al ganar)
    const result: CombatResult = { result: win ? 'win' : 'lose', xp: 0, coins: 0, drops: [], levelUps: [] };
    for (const u of this.s.units) {
      if (!u.memberId) continue;
      const m = game.member(u.memberId)!;
      m.hp = win ? Math.max(1, u.hp) : u.hp;
      m.energy = u.energy;
    }
    if (win) {
      const foes = this.s.units.filter((u) => u.team === 'enemy');
      result.xp = foes.reduce((a, u) => a + u.xp, 0);
      result.coins = foes.reduce((a, u) => a + u.coins, 0);
      for (const u of foes) for (const d of u.drops) if (rand() < d.chance) result.drops.push(d.item);
      game.s.coins += result.coins;
      for (const id of result.drops) game.give(id);
      for (const m of game.activeMembers()) {
        const ups = game.giveXp(m, result.xp);
        if (ups) result.levelUps.push({ id: m.id, level: m.level });
      }
    }
    if (!fast()) await this.resultScreen(result);
    this.teardown();
    this.resolve(result);
  }

  private resultScreen(r: CombatResult): Promise<void> {
    return new Promise((res) => {
      const done = () => { el.remove(); window.removeEventListener('keydown', onKey); res(); };
      const onKey = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') done(); };
      const el = mount(h('div', { class: `result-screen ${r.result}` }, h('div', { class: 'panel result-box' },
        h('h2', null, r.result === 'win' ? '¡Victoria!' : 'Derrota'),
        r.result === 'win' ? h('div', { class: 'result-rows' },
          h('div', null, h('b', null, `+${r.xp}`), ' EXP para cada miembro'),
          h('div', null, h('b', null, `+${r.coins}`), ` ${getField(this.setup.field).coinName}`),
          ...r.drops.map((id) => h('div', null, 'Obtienes ', h('b', null, getItem(id).name))),
          ...r.levelUps.map((l) => h('div', { class: 'lvlup' }, `${game.nameOf(l.id)} sube al nivel ${l.level}`)),
        ) : h('p', { class: 'muted' }, 'El grupo se retira al Archivo para recuperarse.'),
        h('button', { class: 'btn primary', onclick: done }, 'Continuar'))));
      window.addEventListener('keydown', onKey);
      setTimeout(() => (el.querySelector('button') as HTMLButtonElement | null)?.focus(), 50);
    });
  }

  private teardown() {
    for (const d of this.dispose) d();
    this.engine.scene.remove(this.root);
    this.ui.remove();
    this.root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.geometry?.dispose(); });
    delete (globalThis as unknown as { combat?: CombatView }).combat;
  }
}
