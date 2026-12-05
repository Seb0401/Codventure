// La aventura en tiempo real: explorar y pelear en el mismo mapa. Une la simulación (action/sim.ts), su dibujo
// (action/view.ts), los controles, la HUD, las misiones, los PNJ, los cofres, las salidas y los retos.
// Las habilidades son cartas: la mano de 3 va en los botones y las cartas especiales lanzan su QTE (ui/qte.ts).
import { getModo } from '../data/modos';
import * as THREE from 'three';
import type { Engine } from '../engine/engine';
import { GameMap } from '../world/map';
import { animateCharacter, buildBeacon, buildCharacter, buildChest, buildPortal, buildSign } from '../world/models';
import { FIELDS, getAbility, getField, getItem, getMap, getUnit } from '../data/registry';
import type { Action, EntityDef, MapDef, MinigameKind, QteKind, QuestDef } from '../data/types';
import { BOND_PERKS, game, xpToNext } from '../game/state';
import { check, pickTalk, run, type ScriptHost } from '../game/script';
import { pickChallenges, levelCap } from '../game/challenges';
import { askChallenge, challengeRound, codeBlock } from '../ui/challenge';
import { runQte } from '../ui/qte';
import { glyph } from '../ui/glyph';
import { portrait } from '../ui/portrait';
import { teach, LESSONS } from '../ui/tutorial';
import { FORMS, formOf } from '../data/forms';
import { animatePortal, buildEpicPortal, buildMirror, buildStairMark } from '../world/portal';
import { careerById } from '../data/carreras';
import { openSummon } from '../ui/celebres';
import { openShop } from '../ui/shop';
import { playMinigame } from '../ui/minijuegos';
import { FRANJA_INFO, advanceClock, clockDay, franja, franjaProgress, onceToday, skipFranja, tintTheme } from '../game/clock';
import { celebById, ecoUnitId } from '../data/celebres';
import { areaById } from '../data/celebres/areas';
import { FLOOR_H } from '../world/structures';
import { buildPainting } from '../world/cave';
import { showDialogue, dialogOpen } from '../ui/dialog';
import { h, mount, toast } from '../ui/dom';
import { icon } from '../ui/icons';
import { audio } from '../audio/audio';
import { rand } from '../game/rng';
import { Sim, type Body } from './sim';
import { ActionView } from './view';
import { Controls } from './controls';

interface EntView { def: EntityDef; obj: THREE.Object3D }
interface Wanderer { obj: THREE.Group; x: number; z: number; tx: number; tz: number; lines: string[]; talk: number; wait: number }

/** Lo que la aventura pide a main.ts. */
export interface AdventureHost {
  menu(): void;
  encyclopedia(): void;
}

const INTERACT_R = 1.5;

export class Adventure {
  map!: GameMap;
  /** En un piso alto: el mapa de abajo (se ve, no se juega), bajado los pisos que haga falta. */
  under: GameMap | null = null;
  private lead = { x: 0, z: 0 };
  private lastPos = { x: 0, z: 0 };
  sim!: Sim;
  private def!: MapDef;
  private view!: ActionView;
  private controls: Controls;
  private root = new THREE.Group();
  private ents: EntView[] = [];
  private wanderers: Wanderer[] = [];
  /** Entidad enemiga a la que pertenece cada cuerpo (para onWin del jefe). */
  private spawnOf = new Map<number, Extract<EntityDef, { kind: 'enemy' }>>();
  private hud = h('div', { class: 'passthrough adv-hud' });
  private els = {
    hp: h('div'), hpTxt: h('span'), en: h('div'), xp: h('div'), lvl: h('span'), name: h('b'),
    quests: h('div', { class: 'quest-box' }), boss: h('div', { class: 'boss-bar' }), place: h('div', { class: 'place-name' }),
    arrow: h('div', { class: 'quest-arrow' }, '➤'), trace: h('div', { class: 'trace-panel' }), coins: h('span'),
    combo: h('div', { class: 'combo' }), cross: h('div', { class: 'crosshair' }), face: h('img', { class: 'hud-face', alt: '' }),
  };
  /** Golpes seguidos sin dejar pasar más de 2 s. */
  private combo = { n: 0, t: 0 };
  /** Primera persona. */
  private fp = false;
  private marker: THREE.Object3D | null = null;
  private busy = false;
  private placeId: string | null = null;
  private lockedMsg = 0;
  private dispose: (() => void)[] = [];
  private bossIntro = false;
  private regenT = 0;
  /** Casillas que ocupan PNJ, carteles y cofres (la simulación no deja pasar). */
  private solid = new Set<string>();
  private clockEl = h('div', { class: 'hud-clock' });
  private clockShown = '';
  /** Hay un QTE en pantalla (el mundo va en cámara lenta y no se lee el movimiento). */
  private qteOn = false;
  /** Cinemática en curso (la cámara la maneja la presentación del jefe). */
  private cine = false;
  private deckVer = -1;
  private handKey = '';
  /** Cartas que ya conocía (para meter las nuevas al mazo). */
  private knownCards: string[] = [];

  constructor(private engine: Engine, private host: AdventureHost) {
    this.controls = new Controls(engine);
    mount(this.hud);
    const top = h('div', { class: 'hud-me panel' }, this.els.face,
      h('div', { class: 'hud-info' },
        h('div', { class: 'hud-name' }, this.els.name, h('span', { class: 'muted' }, ' Nv.'), this.els.lvl),
        h('div', { class: 'hud-bar hp' }, icon('hp', { size: 13 }), h('div', { class: 'bar hp' }, this.els.hp), h('span', { class: 'hud-hp' }, this.els.hpTxt)),
        h('div', { class: 'hud-bar en' }, icon('energia', { size: 13 }), h('div', { class: 'bar en' }, this.els.en)),
        h('div', { class: 'bar xp thin' }, this.els.xp)));
    const right = h('div', { class: 'hud-right' },
      h('div', { class: 'row' },
        h('span', { class: 'coins' }, icon('cristal', { size: 14 }), this.els.coins),
        h('button', { class: 'btn hud-btn', onclick: () => this.toggleCamera(), title: 'Cambiar cámara: primera persona (V)' }, icon('camara')),
        h('button', { class: 'btn hud-btn', onclick: () => this.host.encyclopedia(), title: 'Enciclopedia (C)' }, icon('grimorio')),
        h('button', { class: 'btn hud-btn', onclick: () => this.host.menu(), title: 'Menú (Tab)' }, icon('menu'))),
      this.clockEl, this.els.quests);
    this.hud.append(top, right, this.els.boss, this.els.place, this.els.arrow, this.els.trace, this.els.combo, this.els.cross);
    try { this.fp = localStorage.getItem('codventure.camara') === 'fp'; } catch { /* sin almacenamiento */ }
    const onKey = (e: KeyboardEvent) => {
      if (this.busy || dialogOpen) return;
      const k = e.key.toLowerCase();
      if (k === 'tab' || k === 'm') { e.preventDefault(); this.host.menu(); }
      if (k === 'c') this.host.encyclopedia();
      if (k === 'v') this.toggleCamera();
    };
    window.addEventListener('keydown', onKey);
    // Cambió el célebre que te acompaña (menú o invocación): se cambia en el mapa sin recargar
    const onComp = () => this.refreshCompanion();
    window.addEventListener('codventure:companion', onComp);
    this.dispose.push(() => window.removeEventListener('codventure:companion', onComp));
    this.dispose.push(() => window.removeEventListener('keydown', onKey), this.engine.add((dt, t) => this.update(dt, t)));
  }

  private refreshCompanion() {
    if (!this.sim) return;
    const old = this.sim.ally();
    if (old) this.sim.bodies.splice(this.sim.bodies.indexOf(old), 1);
    const comp = game.s.companion, p = this.sim.player;
    if (comp && game.hasCeleb(comp)) this.sim.addAlly(`c_${comp}`, p.x + 0.7, p.z + 0.7, game.celebStats(comp), game.member('yo')!.level);
    // El aura del célebre, las reliquias y las mejoras cambian tus stats
    const st = game.stats(game.member('yo')!);
    p.maxHp = st.hp; p.hp = Math.min(p.hp, p.maxHp); p.atk = st.atk; p.def = st.def; p.maxEnergy = st.energy;
    this.applyPerks(false);
  }

  /** Efectos de reliquias, mejoras y vínculo en la simulación. `zone`: al entrar a una zona (se rearma el escudo). */
  private applyPerks(zone: boolean) {
    const perks = game.perks(), comp = game.s.companion, lv = comp ? game.bondLevel(comp) : 0;
    this.sim.perks = perks;
    if (zone) this.sim.shield = Math.round(perks.shield ?? 0);
    this.sim.syncOn = !!comp && game.hasCeleb(comp) && lv >= 3;
    if (!this.sim.syncOn) this.sim.sync = 0;
    this.sim.allyBack = lv >= 4 ? 5 : 8;
    const area = comp ? celebById.get(comp)?.area : undefined;
    this.controls.syncBtn.style.setProperty('--sc', area ? areaById.get(area)!.color : '#8fd0ff');
  }

  /** Ataque combinado con el célebre (Sintonía llena, vínculo 3+). */
  private combined() {
    const comp = game.s.companion;
    if (!comp) return;
    const c = celebById.get(comp)!, sp = getUnit(ecoUnitId(comp)).special;
    const color = areaById.get(c.area)!.color, lv = game.bondLevel(comp);
    if (!this.sim.combined(lv >= 5 ? 1.5 : 1.2, sp?.name ?? 'Sintonía', `${c.name} y ${game.s.name}, a la vez`, color)) return;
    audio.play('power');
    this.engine.rig.shake(0.5);
  }

  /** Usa el consumible del atajo (o el primero que cure si no hay elegido). */
  private quickUse() {
    const id = this.quickItem();
    if (!id) { toast('No llevas nada para usar.'); return; }
    const it = getItem(id), p = this.sim.player;
    if (it.heal && p.hp >= p.maxHp && !it.energy) { toast('Ya tienes la vida llena.'); return; }
    game.take(id);
    if (it.heal) { const v = it.heal === 'full' ? p.maxHp : it.heal; p.hp = Math.min(p.maxHp, p.hp + v); this.view.popup(p.x, p.z, `+${Math.round(v)}`, 'small', '#7ee08a'); }
    if (it.energy) p.energy = Math.min(p.maxEnergy, p.energy + (it.energy === 'full' ? p.maxEnergy : it.energy));
    audio.play('good');
    toast(it.name, { label: 'Usas' });
  }
  private quickItem(): string | undefined {
    const q = game.s.quick;
    if (q && game.count(q) > 0) return q;
    return Object.keys(game.s.inventory).find((id) => getItem(id).kind === 'consumible' && game.count(id) > 0);
  }

  /** Pausa (menús, diálogos, retos). */
  setBusy(on: boolean) { this.busy = on; if (this.sim) this.sim.paused = on; this.controls.enabled = !on; if (on) this.controls.releaseMouse(); }

  // ----- Zonas -----

  load(field: string, zone: string, at?: [number, number]) {
    this.unloadZone();
    this.def = getMap(field, zone);
    game.s.field = field;
    game.s.zone = zone;
    game.setFlag(`zona:${zone}`);
    const pos: [number, number] = at ?? [...this.def.spawn];
    game.s.pos = pos;
    this.map = new GameMap(this.def);
    this.applyLight();
    this.engine.scene.add(this.map.group, this.root);
    if (this.def.below) {
      this.under = new GameMap(getMap(field, this.def.below.map));
      this.under.group.position.y = -this.def.below.level * FLOOR_H;
      this.engine.scene.add(this.under.group);
    }
    this.fadeIn();
    this.buildEntities();
    // La simulación no deja pasar por PNJ, carteles ni cofres (se recalcula cuando aparecen o se van)
    this.sim = new Sim({ walkable: (x, z) => this.map.walkable(x, z) && !this.solid.has(`${x},${z}`) });
    const me = game.member('yo')!;
    const st = game.stats(me);
    const p = this.sim.addPlayer('yo', pos[0], pos[1], { hp: Math.max(1, me.hp), maxHp: st.hp, atk: st.atk, def: st.def, spd: st.spd, energy: me.energy, maxEnergy: st.energy, level: me.level }, game.deck());
    this.deckVer = game.deckVersion;
    this.handKey = '';
    this.knownCards = game.cards();
    p.face = Math.PI;
    this.sim.playerArea = careerById.get(game.s.career ?? '')?.area;
    this.applyPerks(true);
    // El célebre que te acompaña
    const comp = game.s.companion;
    if (comp && game.hasCeleb(comp)) {
      const cs = game.celebStats(comp);
      this.sim.addAlly(`c_${comp}`, pos[0] + 0.7, pos[1] + 0.7, cs, me.level);
    }
    this.spawnEnemies();
    this.view = new ActionView(this.engine, this.map, (b) => (b.team === 'player' && !b.ally ? game.model('yo') : getUnit(b.defId).model));
    this.engine.scene.add(this.view.root);
    mount(this.view.ui);
    this.applyCamera();
    this.els.face.src = portrait(`yo:${JSON.stringify(game.s.look)}`, game.model('yo'));
    this.spawnWanderers();
    this.engine.rig.focus(pos[0], pos[1], true);
    this.placeId = null;
    this.bossIntro = false;
    this.refreshSkills();
    audio.music(this.def.music ?? 'archivo');
    this.renderClock();
    game.save();
    if (this.def.onEnter?.length) setTimeout(() => void this.enterEvents(), 700);
  }

  // ----- Mundo vivo: reloj, luz y eventos -----

  private hasClock() { return !!getField(game.s.field).clock; }

  /** La luz de la zona según la hora (solo en campos con reloj). */
  private applyLight() {
    this.engine.applyTheme(this.hasClock() ? tintTheme(this.def.theme, franja(), !!this.def.below) : this.def.theme);
  }

  private renderClock() {
    this.clockEl.hidden = !this.hasClock();
    if (!this.hasClock()) return;
    const f = franja(), key = `${clockDay()}:${f}:${Math.floor(franjaProgress() * 20)}`;
    if (key === this.clockShown) return;
    this.clockShown = key;
    const i = FRANJA_INFO[f];
    this.clockEl.replaceChildren(h('span', { class: 'hud-clock-ico' }, i.icon), h('b', null, i.name), h('span', { class: 'muted' }, ` · Día ${clockDay()}`),
      h('div', { class: 'hud-clock-bar' }, h('i', { style: { width: `${franjaProgress() * 100}%` } })));
    this.clockEl.dataset.franja = f;
  }

  /** Cambió la franja: luz, quién está, enemigos de la hora y aviso. */
  private onFranja() {
    const f = franja();
    this.applyLight();
    this.refreshEntities();
    // Enemigos: los que ya no tocan se esfuman (si no están peleando); los que tocan ahora, aparecen
    for (const [bid, e] of [...this.spawnOf]) {
      const b = this.sim.bodies.find((x) => x.id === bid);
      if (b && !b.dead && !b.aggro && !check(e.if)) { this.sim.vanish(bid); this.spawnOf.delete(bid); }
    }
    this.spawnEnemies(true);
    // De noche el campus se vacía
    if (f === 'noche') { for (const w of this.wanderers) this.root.remove(w.obj); this.wanderers = []; }
    else if (!this.wanderers.length) this.spawnWanderers();
    toast(f === 'noche' ? 'El campus se queda en silencio. Algo se mueve entre las sombras…' : `Día ${clockDay()}`, { label: `${FRANJA_INFO[f].icon} ${FRANJA_INFO[f].name}`, color: f === 'noche' ? '#8aa0ff' : '#ffd27a' });
    this.renderClock();
    this.checkQuests();
    game.save();
  }

  /** Eventos al entrar a la zona (examen sorpresa…). */
  private async enterEvents() {
    if (this.busy || dialogOpen || !this.sim) return;
    const zone = this.def.id;
    for (const ev of this.def.onEnter ?? []) {
      if (!check(ev.if) || (ev.chance !== undefined && Math.random() >= ev.chance)) continue;
      if (ev.daily && !onceToday(`${zone}:${ev.id}`)) continue;
      this.setBusy(true);
      try {
        if (ev.lines?.length) await showDialogue(ev.lines);
        await run(ev.actions, this.scriptHost());
        this.refreshSkills();
        this.refreshEntities();
        this.checkQuests();
        game.save();
      } finally { this.setBusy(false); }
      break;
    }
  }

  private unloadZone() {
    if (this.map) { this.engine.scene.remove(this.map.group); this.map.dispose(); }
    if (this.under) { this.engine.scene.remove(this.under.group); this.under.dispose(); this.under = null; }
    this.view?.dispose();
    this.engine.scene.remove(this.root);
    this.root.clear();
    this.ents = [];
    this.wanderers = [];
    this.spawnOf.clear();
    this.marker = null;
  }

  destroy() {
    // La cámara vuelve a la vista de siempre (el título no es en primera persona)
    this.engine.rig.fp = false;
    this.engine.resize();
    this.saveMember();
    this.unloadZone();
    for (const d of this.dispose) d();
    this.controls.destroy();
    this.hud.remove();
  }

  /** `onlyNew`: solo los grupos que todavía no están (al cambiar la hora). */
  private spawnEnemies(onlyNew = false) {
    const live = new Set([...this.spawnOf].filter(([bid]) => this.sim.bodies.some((b) => b.id === bid && !b.dead)).map(([, e]) => e.id));
    for (const e of this.def.entities) {
      if (e.kind !== 'enemy' || !check(e.if)) continue;
      if (onlyNew && live.has(e.id)) continue;
      // Al cambiar la hora no aparecen encima del jugador (aparecerán la próxima vez que llegue)
      if (onlyNew && Math.hypot(e.x - this.sim.player.x, e.z - this.sim.player.z) < 8) continue;
      if (e.boss && game.flag(`vencido:${e.id}`)) continue;
      const spread = e.spread ?? 1;
      e.group.forEach((id, i) => {
        let x = e.x, z = e.z;
        // Busca un lugar caminable alrededor del centro del grupo
        for (let k = 0; k < 12 && i > 0; k++) {
          const tx = e.x + (rand() - 0.5) * spread * 2, tz = e.z + (rand() - 0.5) * spread * 2;
          if (this.map.walkable(Math.round(tx), Math.round(tz))) { x = tx; z = tz; break; }
        }
        const b = this.sim.addEnemy(id, x, z, e.level);
        this.spawnOf.set(b.id, e);
      });
    }
  }

  private buildEntities() {
    this.map.blocked.clear();
    this.solid.clear();
    for (const def of this.def.entities) {
      if (def.kind === 'enemy') continue;
      if ('if' in def && !check(def.if)) continue;
      if (def.kind === 'chest' && game.flag(`cofre:${def.id}`)) continue;
      let obj: THREE.Object3D;
      switch (def.kind) {
        case 'npc': obj = buildCharacter(getUnit(def.unit).model); obj.rotation.y = def.facing ?? 0; break;
        case 'chest': obj = buildChest(); if (def.hidden) obj.scale.setScalar(0.6); break;
        case 'sign': obj = def.model === 'espejo' ? buildMirror(def.celebre ? getUnit(def.celebre).model : undefined, def.z > this.map.height / 2, !!def.celebre && game.hasCeleb(def.celebre.slice(2))) : def.model === 'oculto' ? new THREE.Group() : def.model === 'pintura' ? buildPainting(Number(def.id.slice(-1)) || 0, game.flag(def.id)) : buildSign(def.model ?? 'sign'); break;
        case 'exit': {
          if (def.look === 'escalera') { obj = buildStairMark(); break; }
          // Portal épico: del color del campo al que lleva (o violeta si lleva a una arena de jefe)
          const to = getMap(def.field ?? game.s.field, def.zone);
          const color = def.color ?? (to.music === 'combate' ? '#c23cff' : def.field ? getField(def.field).color : '#ffd23d');
          obj = buildEpicPortal(color, !check(def.lockedUnless), this.def.theme.props?.rock ?? '#8a7a68');
          break;
        }
        case 'portal': obj = buildPortal(def.color, !check(def.sealedUnless)); break;
      }
      obj.position.set(def.x, this.map.heightAt(def.x, def.z), def.z);
      this.root.add(obj);
      this.ents.push({ def, obj });
      if (def.kind === 'npc' || def.kind === 'sign' || def.kind === 'chest') this.solid.add(`${def.x},${def.z}`);
    }
  }

  private refreshEntities() {
    for (const e of this.ents) this.root.remove(e.obj);
    this.ents = [];
    this.buildEntities();
  }

  private spawnWanderers() {
    if (this.hasClock() && franja() === 'noche') return;
    for (const w of this.def.wanderers ?? []) {
      const obj = buildCharacter(getUnit(w.unit).model);
      let x = this.def.spawn[0], z = this.def.spawn[1];
      for (let k = 0; k < 30; k++) {
        const tx = 3 + Math.floor(rand() * (this.map.width - 6)), tz = 3 + Math.floor(rand() * (this.map.height - 6));
        if (this.map.walkable(tx, tz)) { x = tx; z = tz; break; }
      }
      obj.position.set(x, this.map.heightAt(x, z), z);
      this.root.add(obj);
      this.wanderers.push({ obj, x, z, tx: x, tz: z, lines: w.lines, talk: 0, wait: rand() * 3 });
    }
  }

  // ----- Bucle -----

  private update(dt: number, t: number) {
    if (!this.sim) return;
    this.map.update(t);
    if (this.sim.player) {
      const p = this.sim.player, cam = this.engine.camera.position;
      this.map.updateRoofs(p.x, p.z, !this.fp, dt);
      this.map.cutaway(p.x, p.z, 0, cam, !this.fp);
      if (this.under) {
        // El mapa de abajo está bajado: la cámara y el jugador, en sus coordenadas, están más arriba
        const lv = this.def.below!.level, up = lv * FLOOR_H;
        this.under.update(t);
        this.under.cutaway(p.x, p.z, lv, cam.clone().setY(cam.y + up), !this.fp, up);
      }
    }
    const c = this.controls.read();
    if (game.deckVersion !== this.deckVer) { this.deckVer = game.deckVersion; this.sim.setDeck(game.deck()); }
    if (this.qteOn && !this.busy && !dialogOpen) {
      // Durante el QTE el mundo sigue, lento (la simulación aplica la cámara lenta)
      this.sim.paused = false;
      this.sim.step(Math.min(dt, 0.05), { mx: 0, mz: 0 });
    } else if (!this.busy && !dialogOpen) {
      // El reloj corre mientras se explora (no en peleas, diálogos, retos ni menús)
      if (this.hasClock() && !this.sim.inCombat() && !document.querySelector('.modal')) {
        if (advanceClock(dt)) this.onFranja();
        else this.renderClock();
      }
      if (c.interact) void this.interact();
      if (c.ult && this.sim.ult >= 100 && game.flag('u_definitiva')) void this.ultimate();
      if (c.sync && this.sim.sync >= 100) this.combined();
      if (c.quick) this.quickUse();
      // Girar la cámara: Q/Z (y en primera persona ← →); el ratón capturado mueve la vista
      const rig = this.engine.rig;
      if (c.turn) rig.yawGoal += c.turn * dt * 2.6;
      if (this.fp && (c.look[0] || c.look[1])) {
        rig.yawGoal -= c.look[0] * 0.0028;
        rig.yaw = rig.yawGoal;
        rig.fpPitch = Math.max(-0.9, Math.min(0.5, rig.fpPitch - c.look[1] * 0.0024));
      }
      const [mx, mz] = this.controls.toWorld(c.sx, c.sy);
      // Apuntar: en primera persona, hacia donde mira la cámara; en tercera con ratón, al cursor; si no, solo
      const p0 = this.sim.player;
      const { fwd } = rig.screenDirs();
      const look = this.fp ? Math.atan2(fwd.x, fwd.y) : c.cursor ? Math.atan2(c.cursor[0] - p0.x, c.cursor[1] - p0.z) : undefined;
      const aim = look ?? (c.aim ? Math.atan2(c.aim[0] - p0.x, c.aim[1] - p0.z) : undefined);
      this.sim.paused = false;
      this.sim.step(Math.min(dt, 0.05), { mx, mz, aim, attack: c.attack, dash: c.dash, skill: c.skill, look });
    }
    for (const ev of this.sim.drain()) this.onEvent(ev);
    this.view.sync(this.sim, dt, t);
    const p = this.sim.player;
    // La cámara se adelanta un poco hacia donde caminas (ves lo que viene, no lo que dejaste)
    if (dt > 0) {
      const vx = (p.x - this.lastPos.x) / dt, vz = (p.z - this.lastPos.z) / dt, k = 1 - Math.exp(-dt * 3);
      const lim = (v: number) => Math.max(-1.4, Math.min(1.4, v * 0.32));
      this.lead.x += ((this.fp || this.sim.inCombat() ? 0 : lim(vx)) - this.lead.x) * k;
      this.lead.z += ((this.fp || this.sim.inCombat() ? 0 : lim(vz)) - this.lead.z) * k;
      if (Math.hypot(vx, vz) > 20) { this.lead.x = 0; this.lead.z = 0; }
      this.lastPos.x = p.x; this.lastPos.z = p.z;
    }
    if (!this.cine) this.engine.rig.focus(p.x + this.lead.x, p.z + this.lead.z, false, this.fp ? this.map.heightAt(Math.round(p.x), Math.round(p.z)) : 0);
    // Combo: se apaga si pasan 2 s sin pegar
    if (this.combo.n && (this.combo.t -= dt) <= 0) { this.combo.n = 0; this.els.combo.classList.remove('on'); }
    game.s.pos = [Math.round(p.x), Math.round(p.z)];
    // Fuera de pelea la vida vuelve sola (el mundo es amable)
    this.regenT += dt;
    if (this.regenT > 1 && !this.sim.inCombat() && !p.dead) { this.regenT = 0; p.hp = Math.min(p.maxHp, p.hp + Math.ceil(p.maxHp * 0.03)); }
    if (p.dead && !this.busy) void this.faint();
    this.checkExits();
    this.animateWorld(dt, t);
    this.updateHud(t);
  }

  private animateWorld(dt: number, t: number) {
    const p = this.sim.player;
    for (const e of this.ents) {
      if (e.def.kind === 'npc') animateCharacter(e.obj, t, 0, e.def.x);
      if (e.def.kind === 'chest' && e.def.hidden) {
        // Los secretos casi no se ven hasta acercarse
        const near = Math.hypot(p.x - e.def.x, p.z - e.def.z) < 3;
        e.obj.scale.setScalar(THREE.MathUtils.lerp(e.obj.scale.x, near ? 1 : 0.35, dt * 4));
      }
      const spin = e.obj.getObjectByName('spin');
      if (spin) spin.rotation.y = t;
      if (e.def.kind === 'exit') animatePortal(e.obj, t);
    }
    // Estudiantes que pasean y hablan si pasas cerca
    for (const w of this.wanderers) {
      w.wait -= dt;
      w.talk -= dt;
      const d = Math.hypot(w.tx - w.x, w.tz - w.z);
      if (d < 0.1 && w.wait <= 0) {
        for (let k = 0; k < 10; k++) {
          const tx = w.x + Math.round((rand() - 0.5) * 8), tz = w.z + Math.round((rand() - 0.5) * 8);
          if (this.map.walkable(tx, tz)) { w.tx = tx; w.tz = tz; break; }
        }
        w.wait = 2 + rand() * 4;
      }
      let walking = 0;
      if (d >= 0.1) {
        const step = Math.min(d, dt * 1.3);
        const nx = w.x + ((w.tx - w.x) / d) * step, nz = w.z + ((w.tz - w.z) / d) * step;
        if (this.map.walkable(Math.round(nx), Math.round(nz))) { w.x = nx; w.z = nz; walking = 1; } else { w.tx = w.x; w.tz = w.z; }
        w.obj.rotation.y = Math.atan2(w.tx - w.x, w.tz - w.z);
      }
      w.obj.position.set(w.x, this.map.heightAt(Math.round(w.x), Math.round(w.z)), w.z);
      animateCharacter(w.obj, t, walking, w.x);
      if (w.talk <= 0 && Math.hypot(p.x - w.x, p.z - w.z) < 2.5 && !this.sim.inCombat()) {
        w.talk = 9;
        this.bubble(w.obj, w.lines[Math.floor(rand() * w.lines.length)]);
      }
    }
  }

  private bubble(obj: THREE.Object3D, text: string) {
    const el = h('div', { class: 'bubble' }, text);
    this.view.ui.append(el);
    const t0 = performance.now();
    const tick = () => {
      if (!el.isConnected) return;
      const pos = this.engine.toScreen(obj.position.clone().add(new THREE.Vector3(0, 1.8, 0)));
      el.style.left = `${pos.x}px`;
      el.style.top = `${pos.y}px`;
      if (performance.now() - t0 < 3500) requestAnimationFrame(tick); else el.remove();
    };
    tick();
  }

  // ----- Eventos de la simulación -----

  private onEvent(ev: ReturnType<Sim['drain']>[number]) {
    this.view.play(ev, this.sim);
    if (ev.type === 'death') {
      const b = this.sim.bodies.find((x) => x.id === ev.id);
      if (!b || b.team !== 'enemy') return;
      game.s.kills[b.defId] = (game.s.kills[b.defId] ?? 0) + 1;
      // Pelear juntos sube el vínculo con el célebre que te acompaña
      const al = this.sim.ally(), comp = game.s.companion;
      if (al && !al.dead && comp && !b.decoy) this.bondUp(comp, b.boss ? 12 : 1);
      game.discover(`bestia:${b.defId}`);
      audio.play('hit');
      const ent = this.spawnOf.get(b.id);
      if (b.boss && ent) void this.bossDown(ent);
    } else if (ev.type === 'damage') {
      const b = this.sim.bodies.find((x) => x.id === ev.id);
      if (b?.team === 'enemy') { game.discover(`bestia:${b.defId}`); this.bumpCombo(); }
      if (b?.team === 'player') { this.combo.n = 0; this.els.combo.classList.remove('on'); }
      audio.play('hit');
    } else if (ev.type === 'pickup') {
      if (ev.kind === 'xp') this.gainXp(Math.round(ev.value * (1 + (this.sim.perks.xp ?? 0))));
      else if (ev.kind === 'coin') { game.s.coins += Math.round(ev.value * (1 + (this.sim.perks.coins ?? 0))); audio.play('coin'); }
      else if (ev.item) { game.give(ev.item); toast(getItem(ev.item).name, { label: 'Obtienes' }); }
    } else if (ev.type === 'syncReady') {
      const p = this.sim.player;
      this.view.popup(p.x, p.z, '¡Sintonía lista! (R)', 'small', '#ff9ad0');
      audio.play('event');
    } else if (ev.type === 'phase') {
      void this.bossPhase(ev.id, ev.name, ev.text, ev.arena);
    } else if (ev.type === 'exam') {
      void this.exam(ev.id);
    } else if (ev.type === 'minigame') {
      void this.bossMinigame(ev.id, ev.tipo, ev.concepts);
    } else if (ev.type === 'trace') {
      this.els.trace.replaceChildren(h('div', { class: 'label' }, `Trazado en vivo · ${ev.def.name}`), codeBlock(ev.def.code),
        h('div', { class: 'small muted' }, 'x, y = la casilla del jefe. y crece hacia abajo de la arena.'));
      this.els.trace.classList.add('on');
    } else if (ev.type === 'traceStep') {
      // Resalta la línea que golpea (la primera línea con golpear)
      const lines = this.els.trace.querySelectorAll('.cl');
      lines.forEach((l, i) => l.classList.toggle('active', /golpear/.test(l.textContent ?? '') && i >= 0));
    } else if (ev.type === 'cast') {
      if (ev.id === this.sim.player.id) audio.play('card');
    } else if (ev.type === 'qte') {
      void this.qte(ev.ability, ev.kind);
    } else if (ev.type === 'qteResult') {
      const p = this.sim.player;
      const mult = 1 + 0.6 * ev.score;
      if (ev.score >= 0.5) this.view.popup(p.x, p.z, `${getAbility(ev.ability).name} ×${mult.toFixed(1)}`, 'small', ev.score >= 0.95 ? '#ffd23d' : '#9fe8b0');
      if (ev.score >= 0.95) { this.engine.rig.shake(0.25); this.view.ring(p.x, p.z, '#ffd23d', 1.6); }
    }
  }

  /** Suma vínculo y avisa si subió de nivel. */
  private bondUp(id: string, n: number) {
    const lv = game.addBond(id, n);
    if (lv === null) return;
    const name = getUnit(`c_${id}`).name;
    toast(`${name}: ${BOND_PERKS[lv]}`, { label: `Vínculo nivel ${lv}`, color: '#ff9ad0' });
    audio.play('good');
    this.refreshCompanion();
  }

  private gainXp(n: number) {
    const m = game.member('yo')!;
    const before = game.abilities(m);
    const ups = game.giveXp(m, n);
    if (!ups) return;
    const st = game.stats(m);
    const p = this.sim.player;
    Object.assign(p, { maxHp: st.hp, hp: st.hp, atk: st.atk, def: st.def, maxEnergy: st.energy, energy: st.energy, level: m.level });
    audio.play('win');
    this.view.ring(p.x, p.z, '#ffd23d', 2);
    toast(`¡Nivel ${m.level}! Más vida, ataque y defensa`, { label: 'Subes de nivel', color: '#ffd23d' });
    for (const id of game.abilities(m)) if (!before.includes(id)) toast(`${getAbility(id).name}: ${getAbility(id).description}`, { label: 'Nueva habilidad', color: '#5ec8ff', ms: 5000 });
    this.refreshSkills();
  }

  /** Muestra un cartel de tutorial (una sola vez) con el juego en pausa. */
  async lesson(id: keyof typeof LESSONS) {
    if (game.flag(`tut:${id}`)) return;
    const was = this.busy;
    this.setBusy(true);
    await teach(id);
    if (!was) this.setBusy(false);
  }

  /** Revisa qué se desbloqueó y lo presenta (cartas, mazo, Definitiva). */
  private checkUnlocks() {
    if (this.busy || dialogOpen) return;
    const distinct = new Set(game.cards()).size;
    if (distinct >= 3 && !game.flag('u_mazo')) { game.setFlag('u_mazo'); void this.lesson('mazo'); return; }
    if (game.flag('u_cartas') && distinct && !game.flag('tut:cartas')) { void this.lesson('cartas'); return; }
    if (game.flag('u_definitiva') && !game.flag('tut:definitiva')) { void this.lesson('definitiva'); return; }
    if (this.sim.enemies().some((e) => e.act?.kind === 'windup') && !game.flag('tut:avisos')) { void this.lesson('avisos'); return; }
    if (this.sim.enemies().some((e) => e.guardMax && e.aggro) && !game.flag('tut:escudo')) { void this.lesson('escudo'); return; }
  }

  /** Cuenta golpes seguidos (si te pegan, se corta). */
  private bumpCombo() {
    this.combo.n++;
    this.combo.t = 2;
    if (this.combo.n < 3) return;
    const n = this.combo.n;
    this.els.combo.className = `combo on ${n >= 20 ? 'gold' : n >= 10 ? 'hot' : ''}`;
    this.els.combo.replaceChildren(h('b', null, String(n)), h('small', null, n >= 20 ? '¡IMPARABLE!' : n >= 10 ? '¡COMBO!' : 'golpes'));
    void this.els.combo.offsetWidth;
    this.els.combo.classList.add('bump');
  }

  /** Alterna la cámara entre la vista desde arriba y la primera persona. */
  toggleCamera() {
    this.fp = !this.fp;
    try { localStorage.setItem('codventure.camara', this.fp ? 'fp' : 'iso'); } catch { /* sin almacenamiento */ }
    this.applyCamera();
    toast(this.fp ? 'Primera persona: haz clic para capturar el ratón (Esc lo suelta)' : 'Vista desde arriba', { label: 'Cámara' });
    if (!this.fp) this.controls.releaseMouse();
  }

  private applyCamera() {
    const rig = this.engine.rig;
    rig.fp = this.fp;
    this.controls.fp = this.fp;
    if (this.view) this.view.hidePlayer = this.fp;
    this.els.cross.classList.toggle('on', this.fp);
    this.engine.resize();
    // Al entrar, la cámara mira hacia donde mira el protagonista
    if (this.fp && this.sim?.player) { const f = this.sim.player.face; rig.yaw = rig.yawGoal = Math.atan2(-Math.sin(f), -Math.cos(f)); rig.fpPitch = -0.12; }
    if (this.fp && this.sim) void this.lesson('camara');
  }

  /** Cartas nuevas (aprendidas o por nivel) entran al mazo; la HUD se redibuja. */
  private refreshSkills() {
    const own = game.cards();
    const fresh = own.filter((id) => !this.knownCards.includes(id));
    this.knownCards = own;
    for (const id of fresh) {
      game.addToDeck(id);
      toast(`${getAbility(id).name} entra a tu mazo. Ajústalo en el menú (Mazo).`, { label: 'Nueva carta', color: '#5ec8ff' });
    }
    this.handKey = '';
  }

  /** QTE de una carta especial: el mundo sigue en cámara lenta hasta resolverlo. */
  private async qte(id: string, kind: QteKind) {
    // La primera vez, el cartel que explica los minijuegos (con el juego en pausa)
    if (!game.flag('tut:qte')) await this.lesson('qte');
    this.qteOn = true;
    this.controls.enabled = false;
    this.controls.releaseMouse();
    const score = await runQte(getAbility(id), kind);
    this.sim.resolveQte(score);
    this.qteOn = false;
    if (!this.busy) this.controls.enabled = true;
  }

  /** Dibuja las cartas de la mano en los botones (nombre, costo, si tiene QTE, tecla). */
  private renderHand() {
    this.controls.skillBtns.forEach((b, i) => {
      const id = this.sim.hand[i];
      // Solo los huecos que existen (la mano crece con las cartas aprendidas)
      b.style.display = i < this.sim.hand.length ? '' : 'none';
      b.classList.toggle('empty', !id);
      if (!id) { b.replaceChildren(h('span', { class: 'tb-key' }, String(i + 1)), h('span', { class: 'tb-name muted' }, 'robando…')); return; }
      const a = getAbility(id);
      b.style.setProperty('--cc', a.color ?? '#5ec8ff');
      b.replaceChildren(h('span', { class: 'tb-key' }, String(i + 1)), h('span', { class: 'tb-cost' }, '◆'.repeat(a.cost)),
        h('span', { class: 'tb-glyph' }, glyph(a, 22)), h('span', { class: 'tb-name' }, a.name),
        h('span', { class: 'tb-form', title: `Forma: ${a.branch ? 'onda o proyectil' : FORMS[formOf(a)].name}` }, ...(a.branch ? [icon('onda', { size: 11 }), icon('proyectil', { size: 11 })] : [icon(FORMS[formOf(a)].icon, { size: 11 })])), ...(a.qte ? [h('span', { class: 'tb-qte', title: 'Lanza un QTE' }, '✦')] : []));
      b.classList.remove('drawn'); void b.offsetWidth; b.classList.add('drawn');
    });
    const next = this.sim.nextCard();
    this.controls.nextEl.replaceChildren(h('small', null, 'Sigue'), ...(next ? [glyph(getAbility(next), 14)] : []), h('b', null, next ? getAbility(next).name : '—'));
    if (next) this.controls.nextEl.style.setProperty('--cc', getAbility(next).color ?? '#5ec8ff');
  }

  /** Guarda en la partida la vida y la energía con que va el protagonista. */
  saveMember() {
    if (!this.sim?.player) return;
    const m = game.member('yo');
    if (!m) return;
    m.hp = Math.max(1, Math.round(this.sim.player.hp));
    m.energy = Math.round(this.sim.player.energy);
  }

  // ----- Jefe -----

  private async bossPhase(id: number, name: string, text: string, arena?: { sky: string; fog: string; light: string }) {
    const b = this.sim.bodies.find((x) => x.id === id);
    if (arena) {
      this.engine.scene.background = new THREE.Color(arena.sky);
      this.engine.scene.fog = new THREE.FogExp2(arena.fog, 0.03);
      this.engine.hemi.color.set(arena.light);
    }
    audio.play('power');
    // Destello y onda expansiva
    const flash = mount(h('div', { class: 'screen-flash' }));
    setTimeout(() => flash.remove(), 600);
    if (b) { this.view.ring(b.x, b.z, '#c23cff', 4.5); this.view.ring(b.x, b.z, '#ffffff', 2.5); }
    this.engine.rig.shake(0.6);
    const el = mount(h('div', { class: 'boss-phase' }, h('small', null, b?.name ?? 'Jefe'), h('b', null, name), h('p', null, text)));
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 400); }, 2000);
  }

  /** El jefe reta a un minijuego corto en plena pelea (paso de especial). */
  private async bossMinigame(id: number, tipo: MinigameKind, concepts?: string[]) {
    const b = this.sim.bodies.find((x) => x.id === id);
    if (!b) return;
    this.setBusy(true);
    await new Promise((r) => setTimeout(r, 500));
    const u = getUnit(b.defId);
    const ok = await playMinigame({ tipo, rival: b.defId, skill: 0.55, concepts: concepts ?? u.exam }, { short: true, title: `${u.name} te reta`, color: '#c23cff' });
    this.sim.minigameResult(id, ok);
    for (const ev of this.sim.drain()) this.onEvent(ev);
    this.setBusy(false);
  }

  /** Examen del jefe: invulnerable hasta acertar. Cada fallo cuesta un poco de vida. */
  private async exam(id: number) {
    const b = this.sim.bodies.find((x) => x.id === id);
    if (!b) return;
    this.setBusy(true);
    await new Promise((r) => setTimeout(r, 900));
    // La fase pide un minijuego en vez de una pregunta: ganarlo rompe el escudo; perderlo cuesta un golpe
    const ph = getUnit(b.defId).phases?.[(b.phaseIdx ?? 1) - 1];
    if (ph?.minijuego) {
      const u = getUnit(b.defId);
      const ok = await playMinigame({ tipo: ph.minijuego, rival: b.defId, skill: 0.55, concepts: u.exam }, { short: true, title: `${u.name}: ${ph.name}`, color: '#c23cff' });
      if (!ok) { this.sim.examResult(id, false); for (const ev of this.sim.drain()) this.onEvent(ev); }
      this.sim.examResult(id, true);
      for (const ev of this.sim.drain()) this.onEvent(ev);
      this.setBusy(false);
      return;
    }
    if (!game.flag('tut:examen')) await teach('examen');
    const concepts = getUnit(b.defId).exam;
    const seen: string[] = [];
    for (let tries = 0; tries < 3; tries++) {
      const [c] = pickChallenges({ concepts, maxLevel: Math.min(2, levelCap()) as 1 | 2, exclude: seen }, 1);
      if (!c) break;
      seen.push(c.id);
      const ok = await askChallenge(c, { title: `Examen de ${b.name}`, color: '#c23cff', stakes: 'Acierta para romper su escudo. Si fallas, te golpea y pregunta otra vez.' });
      this.sim.examResult(id, ok);
      for (const ev of this.sim.drain()) this.onEvent(ev);
      if (ok) { this.setBusy(false); return; }
    }
    // Tres fallos: el escudo cae igual (nadie se queda atascado)
    this.sim.examResult(id, true);
    this.setBusy(false);
  }

  private async bossDown(ent: Extract<EntityDef, { kind: 'enemy' }>) {
    game.setFlag(`vencido:${ent.id}`);
    this.els.trace.classList.remove('on');
    const ko = mount(h('div', { class: 'ko-banner' }, '¡Derrotado!'));
    audio.play('win');
    await new Promise((r) => setTimeout(r, 1600));
    ko.remove();
    this.setBusy(true);
    // Vencer a un jefe da fichas de invocación (los ecos ya dan las suyas)
    const extra = (ent.onWin ?? []).some((a) => 'fichas' in a) ? [] : [{ fichas: 2 }];
    await run([...(ent.onWin ?? []), ...extra], this.scriptHost());
    this.setBusy(false);
    this.engine.applyTheme(this.def.theme);
    this.refreshEntities();
    this.checkQuests();
  }

  // ----- Definitiva (pausa y reto) -----

  private async ultimate() {
    this.setBusy(true);
    const [c] = pickChallenges({}, 1);
    const ok = c ? await askChallenge(c, { title: 'Definitiva', color: '#ffd23d', stakes: 'Acierta y sale con todo. Si fallas, sale más débil.' }) : true;
    this.setBusy(false);
    this.sim.ultimate(ok ? 1.6 : 0.7);
    const el = mount(h('div', { class: 'ult-banner', style: { '--c': '#ffd23d' } }, h('small', null, game.s.name), h('b', null, ok ? '¡DEFINITIVA!' : 'Definitiva'), h('span', null, ok ? 'CORRECTO' : 'A MEDIAS')));
    this.engine.rig.shake(0.6);
    setTimeout(() => el.remove(), 900);
  }

  private async faint() {
    this.setBusy(true);
    const el = mount(h('div', { class: 'result-screen lose' }, h('div', { class: 'panel result-box' },
      h('h2', null, 'Te desmayaste'), h('p', { class: 'muted' }, 'Despiertas en la entrada de la zona, con todas tus fuerzas.'),
      h('button', { class: 'btn primary big' }, 'Seguir'))));
    await new Promise<void>((r) => el.querySelector('button')!.addEventListener('click', () => r()));
    el.remove();
    game.healAll();
    this.setBusy(false);
    this.load(game.s.field, game.s.zone);
  }

  // ----- Interacción -----

  private nearest(): EntView | null {
    const p = this.sim.player;
    let best: EntView | null = null, bd = INTERACT_R;
    for (const e of this.ents) {
      if (e.def.kind === 'exit' || e.def.kind === 'portal') continue;
      const d = Math.hypot(p.x - e.def.x, p.z - e.def.z);
      if (d < bd) { bd = d; best = e; }
    }
    return best;
  }

  /** Salidas y portales: se usan al pisarlos. */
  private checkExits() {
    if (this.busy) return;
    const p = this.sim.player;
    for (const e of this.ents) {
      if ((e.def.kind !== 'exit' && e.def.kind !== 'portal') || Math.hypot(p.x - e.def.x, p.z - e.def.z) > 0.6) continue;
      if (e.def.kind === 'exit') {
        if (!check(e.def.lockedUnless)) { if (performance.now() - this.lockedMsg > 4000) { this.lockedMsg = performance.now(); toast(e.def.locked ?? 'Está cerrado.'); } return; }
        this.saveMember();
        this.load(e.def.field ?? game.s.field, e.def.zone, e.def.to);
        return;
      }
      if (performance.now() - this.lockedMsg > 4000) { this.lockedMsg = performance.now(); toast(`${e.def.label}: todavía no se abre.`); }
    }
  }

  scriptHost(): ScriptHost {
    return {
      combat: async () => 'win',
      zone: async (id, at) => { this.saveMember(); this.load(game.s.field, id, at); },
      invocar: async () => { await openSummon(); },
      tienda: async (id) => { await openShop(id); this.refreshCompanion(); },
      minijuego: async (m) => playMinigame(m),
      descansar: async () => {
        await this.fadeOutIn(() => { skipFranja(); const st = game.stats(game.member('yo')!); this.sim.player.hp = st.hp; this.sim.player.energy = st.energy; });
        this.onFranja();
      },
      retos: async (r) => {
        const list = pickChallenges({ concepts: r.concepts, topics: r.topics }, r.count ?? 3);
        const res = await challengeRound(list, r.title ?? 'Retos', r.pass ?? Math.ceil(list.length / 2));
        return res.passed;
      },
    };
  }

  private async interact() {
    const e = this.nearest();
    if (!e) return;
    this.setBusy(true);
    try {
      const d = e.def;
      const p = this.sim.player;
      p.face = Math.atan2(d.x - p.x, d.z - p.z);
      if (d.kind === 'npc' || d.kind === 'sign') {
        if (d.kind === 'npc') e.obj.rotation.y = Math.atan2(p.x - d.x, p.z - d.z);
        const talk = pickTalk(d.talks);
        if (talk) {
          const pick = await showDialogue(talk.lines, talk.choices?.map((c) => c.text));
          if (talk.once) game.setFlag(talk.once);
          const choice = pick !== null ? talk.choices?.[pick] : undefined;
          if (choice?.lines?.length) await showDialogue(choice.lines);
          const acts: Action[] = [...(talk.actions ?? []), ...(choice?.actions ?? [])];
          await run(acts, this.scriptHost());
          if (acts.some((a) => 'heal' in a)) { const st = game.stats(game.member('yo')!); p.hp = st.hp; p.energy = st.energy; }
          this.refreshSkills();
          this.refreshEntities();
        }
      } else if (d.kind === 'chest') {
        audio.play('coin');
        game.setFlag(`cofre:${d.id}`);
        if (d.flag) game.setFlag(d.flag);
        if (d.coins) { game.s.coins += d.coins; toast(`+${d.coins} ${getField(game.s.field).coinName}`, { label: d.hidden ? '¡Secreto!' : 'Cofre' }); }
        await run((d.items ?? []).map((it) => ({ give: it.id, qty: it.qty })), this.scriptHost());
        this.refreshEntities();
      }
      this.checkQuests();
      game.save();
    } finally {
      this.setBusy(false);
    }
  }

  // ----- Misiones -----

  /** Las misiones del modo de la partida (las del otro modo no existen aquí). */
  private allQuests(): QuestDef[] { const m = getModo(game.modo); return FIELDS.filter((f) => m.fields.includes(f.id)).flatMap((f) => f.quests ?? []); }

  /** Avanza las misiones cuyos pasos se cumplieron y entrega premios. */
  private checkQuests() {
    for (const q of this.allQuests()) {
      const cur = game.s.quests[q.id];
      if (cur === undefined && !check(q.startIf)) continue;
      if (cur !== undefined && cur >= q.steps.length) continue;
      let i = cur ?? 0;
      if (cur === undefined) { game.s.quests[q.id] = 0; if (!q.main) toast(q.name, { label: 'Nueva misión', color: '#e8c070' }); }
      while (i < q.steps.length && check(q.steps[i].done)) i++;
      if (i !== (cur ?? 0)) {
        game.s.quests[q.id] = i;
        audio.play('good');
        if (i >= q.steps.length) void run([...(q.reward ?? []), ...((q.reward ?? []).some((a) => 'fichas' in a) ? [] : [{ fichas: 1 }])], this.scriptHost());
        else toast(q.steps[i].text, { label: q.name, color: '#e8c070' });
      }
    }
  }

  private progress(c: QuestDef['steps'][number]['done']): string {
    if ('kills' in c) return ` (${Math.min(c.min, game.s.kills[c.kills] ?? 0)}/${c.min})`;
    if ('flagsCount' in c) return ` (${c.flagsCount.filter((f) => game.flag(f)).length}/${c.min})`;
    return '';
  }

  // ----- HUD -----

  private hudT = 0;
  private updateHud(t: number) {
    const p = this.sim.player;
    const m = game.member('yo')!;
    this.els.name.textContent = game.s.name;
    this.els.lvl.textContent = String(m.level);
    this.els.hp.style.width = `${(p.hp / p.maxHp) * 100}%`;
    this.els.hpTxt.textContent = `${Math.ceil(p.hp)}/${p.maxHp}`;
    this.els.en.style.width = `${(p.energy / p.maxEnergy) * 100}%`;
    this.els.xp.style.width = `${(m.xp / xpToNext(m.level)) * 100}%`;
    this.els.coins.textContent = String(game.s.coins);
    // Mano de cartas: se redibuja al cambiar; los huecos vacíos muestran cuánto falta para robar
    const key = `${this.sim.hand.join('|')}>${this.sim.drawPile[0] ?? ''}`;
    if (key !== this.handKey) { this.handKey = key; this.renderHand(); }
    this.controls.skillBtns.forEach((b, i) => {
      const id = this.sim.hand[i];
      b.style.setProperty('--fill', id ? '100%' : `${(1 - Math.max(0, this.sim.refill[i]) / this.sim.refillMax[i]) * 100}%`);
      b.classList.toggle('off', !!id && !this.sim.canPlay(i));
    });
    this.controls.ultBtn.style.setProperty('--fill', `${this.sim.ult}%`);
    this.controls.ultBtn.classList.toggle('ready', this.sim.ult >= 100);
    this.controls.syncBtn.style.setProperty('--fill', `${this.sim.sync}%`);
    this.controls.syncBtn.classList.toggle('ready', this.sim.sync >= 100);
    this.controls.syncBtn.style.display = this.sim.syncOn ? '' : 'none';
    const qi = this.quickItem();
    const qkey = qi ? `${qi}:${game.count(qi)}` : '';
    if (this.controls.quickBtn.dataset.k !== qkey) {
      this.controls.quickBtn.dataset.k = qkey;
      this.controls.quickBtn.title = qi ? `${getItem(qi).name} (G)` : '';
      this.controls.quickBtn.replaceChildren(...(qi ? [h('span', { style: { color: getItem(qi).color ?? '#fff' } }, '✚'), h('small', null, String(game.count(qi)))] : []));
    }
    this.controls.quickBtn.style.display = qi ? '' : 'none';
    const near = this.nearest();
    this.controls.interactBtn.classList.toggle('on', !!near && !this.busy);
    if (near) this.controls.interactBtn.textContent = near.def.kind === 'chest' ? 'Abrir' : near.def.kind === 'sign' ? 'Leer' : 'Hablar';
    // Jefe
    // El jefe se presenta (y sale su barra) cuando te acercas o te ataca, no apenas entras a la zona
    const me = this.sim.player;
    const boss = this.sim.enemies().find((b) => b.boss && (this.bossIntro || b.hp < b.maxHp || Math.hypot(b.x - me.x, b.z - me.z) < 11));
    if (boss) {
      if (!this.bossIntro) void this.introBoss(boss);
      this.els.boss.classList.add('on');
      const bd = getUnit(boss.defId);
      const phases = bd.phases ?? [];
      this.els.boss.replaceChildren(
        h('div', { class: 'boss-head' }, icon('calavera', { size: 16 }), h('b', null, boss.name), h('small', null, bd.title), boss.inv > 100 ? h('span', { class: 'boss-shield' }, icon('def', { size: 12 }), 'ESCUDO') : null),
        h('div', { class: 'bar boss' }, h('div', { style: { width: `${(boss.hp / boss.maxHp) * 100}%` } }), ...phases.map((ph) => h('i', { class: 'boss-mark', style: { left: `${ph.atHp * 100}%` } }))));
    } else this.els.boss.classList.remove('on');
    if (!this.sim.trace) this.els.trace.classList.remove('on');
    // Lugar
    const pl = this.def.places.find((x) => Math.hypot(x.x - p.x, x.z - p.z) <= x.r);
    if ((pl?.id ?? null) !== this.placeId) {
      this.placeId = pl?.id ?? null;
      this.els.place.replaceChildren(h('b', null, pl?.name ?? this.def.name), ...(pl ? [h('small', null, pl.text)] : []));
      this.els.place.classList.remove('show');
      void this.els.place.offsetWidth;
      this.els.place.classList.add('show');
    }
    // Misiones (cada medio segundo)
    if (t - this.hudT > 0.5) { this.hudT = t; this.checkQuests(); this.renderQuests(); this.checkUnlocks(); }
    // Solo se ve lo desbloqueado
    this.controls.ultBtn.style.display = game.flag('u_definitiva') ? '' : 'none';
    this.controls.nextEl.style.display = this.sim.hand.length ? '' : 'none';
    this.updateMarker(t);
  }

  private async introBoss(boss: Body) {
    this.bossIntro = true;
    const ent = this.spawnOf.get(boss.id);
    this.setBusy(true);
    await this.bossCinematic(boss);
    if (ent?.intro?.length) await showDialogue(ent.intro);
    this.setBusy(false);
  }

  /** Presentación del jefe: franjas de cine, la cámara se acerca y sale su nombre en grande. */
  private async bossCinematic(boss: Body) {
    const rig = this.engine.rig;
    const d = getUnit(boss.defId);
    const color = d.model.accent ?? '#c23cff';
    const keep = { dist: rig.distGoal, pitch: rig.pitch, fp: rig.fp };
    this.cine = true;
    rig.fp = false;
    this.view.hidePlayer = false;
    this.engine.resize();
    rig.focus(boss.x, boss.z);
    rig.distGoal = 6.5;
    rig.pitch = 0.55;
    this.els.place.classList.remove('show');
    const bars = mount(h('div', { class: 'cine' }, h('div', { class: 'cine-top' }), h('div', { class: 'cine-bot' })));
    await new Promise((r) => setTimeout(r, 650));
    audio.play('power');
    rig.shake(0.5);
    this.view.ring(boss.x, boss.z, color, 3.5);
    const card = mount(h('div', { class: 'boss-card', style: { '--c': color } }, h('small', null, 'Jefe'), h('b', null, d.name), h('span', null, d.title)));
    await new Promise((r) => setTimeout(r, 2200));
    card.classList.add('out');
    bars.classList.add('out');
    rig.distGoal = keep.dist;
    rig.pitch = keep.pitch;
    rig.fp = keep.fp;
    this.view.hidePlayer = keep.fp;
    this.engine.resize();
    this.cine = false;
    setTimeout(() => { card.remove(); bars.remove(); }, 400);
  }

  /** La salida de esta zona que lleva (por el camino más corto, dentro del campo) hasta `zone`. */
  private exitToward(zone: string): { x: number; z: number } | null {
    const field = game.s.field;
    const exitsOf = (z: string) => {
      try { return getMap(field, z).entities.filter((e): e is Extract<EntityDef, { kind: 'exit' }> => e.kind === 'exit' && !e.field && check(e.if)); } catch { return []; }
    };
    const first = new Map<string, { x: number; z: number }>();
    const queue: string[] = [];
    for (const e of exitsOf(game.s.zone)) if (!first.has(e.zone)) { first.set(e.zone, { x: e.x, z: e.z }); queue.push(e.zone); }
    while (queue.length) {
      const z = queue.shift()!;
      if (z === zone) return first.get(z)!;
      for (const e of exitsOf(z)) if (!first.has(e.zone) && e.zone !== game.s.zone) { first.set(e.zone, first.get(z)!); queue.push(e.zone); }
    }
    return null;
  }

  /** Al cambiar de zona, la pantalla se aclara desde negro (las escaleras no se sienten como un corte). */
  private fadeIn() {
    const el = h('div', { class: 'zone-fade' });
    document.body.append(el);
    requestAnimationFrame(() => el.classList.add('out'));
    setTimeout(() => el.remove(), 600);
  }

  /** Descansar: la pantalla se oscurece, pasa el tiempo y vuelve a aclararse. */
  private async fadeOutIn(mid: () => void) {
    const el = h('div', { class: 'zone-fade rest' }, h('span', null, 'Descansando…'));
    document.body.append(el);
    await new Promise((r) => setTimeout(r, 900));
    mid();
    el.classList.add('out');
    setTimeout(() => el.remove(), 700);
  }

  private currentTarget(): { x: number; z: number } | null {
    const main = this.allQuests().filter((q) => game.s.quests[q.id] !== undefined && game.s.quests[q.id] < q.steps.length).sort((a, b) => Number(!!b.main) - Number(!!a.main))[0];
    if (!main) return null;
    const step = main.steps[game.s.quests[main.id]];
    if (!step?.target) return null;
    if (step.zone && step.zone !== game.s.zone) {
      const exit = this.exitToward(step.zone);
      return exit ? { x: exit.x, z: exit.z } : null;
    }
    const ent = this.def.entities.find((e) => e.id === step.target);
    if (!ent) return null;
    if (ent.kind === 'enemy') {
      // Apunta al enemigo vivo más cercano de ese grupo
      const p = this.sim.player;
      const alive = [...this.spawnOf].filter(([id, e]) => e.id === ent.id && this.sim.bodies.some((b) => b.id === id && !b.dead)).map(([id]) => this.sim.bodies.find((b) => b.id === id)!);
      const b = alive.sort((a, c) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(c.x - p.x, c.z - p.z))[0];
      return b ? { x: b.x, z: b.z } : { x: ent.x, z: ent.z };
    }
    return { x: ent.x, z: ent.z };
  }

  private updateMarker(t: number) {
    const tg = this.currentTarget();
    if (!tg) { if (this.marker) this.marker.visible = false; this.els.arrow.style.display = 'none'; return; }
    if (!this.marker) { this.marker = buildBeacon('#ffd23d'); this.root.add(this.marker); }
    this.marker.visible = true;
    this.marker.position.set(tg.x, this.map.heightAt(Math.round(tg.x), Math.round(tg.z)) + 1.9 + Math.sin(t * 3) * 0.1, tg.z);
    this.marker.rotation.y = t * 2;
    // Flecha en el borde de la pantalla si el objetivo no se ve
    const s = this.engine.toScreen(new THREE.Vector3(tg.x, 0.5, tg.z));
    const W = window.innerWidth, H = window.innerHeight;
    const off = !s.visible || s.x < 40 || s.x > W - 40 || s.y < 80 || s.y > H - 40;
    this.els.arrow.style.display = off ? 'block' : 'none';
    if (off) {
      const pp = this.engine.toScreen(new THREE.Vector3(this.sim.player.x, 0.5, this.sim.player.z));
      const a = Math.atan2((s.visible ? s.y : H - s.y) - pp.y, (s.visible ? s.x : W - s.x) - pp.x);
      const r = Math.min(W, H) * 0.42;
      this.els.arrow.style.left = `${W / 2 + Math.cos(a) * r}px`;
      this.els.arrow.style.top = `${H / 2 + Math.sin(a) * r}px`;
      this.els.arrow.style.transform = `translate(-50%, -50%) rotate(${a}rad)`;
    }
  }

  private renderQuests() {
    const active = this.allQuests().filter((q) => game.s.quests[q.id] !== undefined && game.s.quests[q.id] < q.steps.length)
      .sort((a, b) => Number(!!b.main) - Number(!!a.main)).slice(0, 3);
    this.els.quests.replaceChildren(...active.map((q) => {
      const st = q.steps[game.s.quests[q.id]];
      return h('div', { class: `quest ${q.main ? 'main' : ''}` }, h('small', null, q.name), h('div', null, st.text, this.progress(st.done)));
    }));
  }
}
