// Dibujo del modo acción: lee el estado de la simulación (action/sim.ts) cada cuadro y lo refleja en la escena.
// Los avisos de golpe enemigo se ven en el suelo y se llenan hasta que pegan; así se sabe cuándo esquivar.
import * as THREE from 'three';
import type { Engine } from '../engine/engine';
import type { GameMap } from '../world/map';
import { animateCharacter, buildCharacter, mat } from '../world/models';
import { getAbility, getUnit } from '../data/registry';
import { glyph } from '../ui/glyph';
import { icon } from '../ui/icons';
import { FORMS } from '../data/forms';
import type { InvocacionVisual, ModelSpec } from '../data/types';
import { h } from '../ui/dom';
import type { Body, Sim, SimEvent, Strike } from './sim';
import { buildInvocacion } from '../world/invocaciones';

interface BodyView { obj: THREE.Group; bar?: HTMLElement; fill?: HTMLElement; warn?: HTMLElement; warnFor?: string; guard?: HTMLElement; guardKey?: string; dying: number; last: THREE.Vector3; walk: number }

const RED = '#ff3b4e';
/** Cuánto se acerca cada invocación desde el jefe hacia el jugador (0 = sobre el jefe). */
const INVOKE_TOWARD: Partial<Record<InvocacionVisual, number>> = { sol: 0.6, torre_tesla: 0.4, arbol_vida: 0.45, ornitoptero: 0.5, maquina_analitica: 0.35, luna: 0.4, nube_radio: 0.3,
  novena: 0.3, noche_estrellada: 0.45, condor: 0.45, polilla: 0.45, red_web: 0.45, reloj_juicio: 0.5, medallas: 0.45, cohete: 0.4, microscopio: 0.3,
  bombilla: 0.45, smartphone: 0.4, celular: 0.4, diagrama_feynman: 0.45, triangulo: 0.45, quipu: 0.45, derviche: 0.45, mandala: 0.45, letra_c: 0.4, plus_plus: 0.35, maquina_escribir: 0.3, pinguino: 0.35, maquina_diferencias: 0.35, faro: 0.3,
  motor_paulet: 0.45, foto51: 0.4, turbina: 0.3, titiras: 0.35, salto_frecuencia: 0.3 };

export class ActionView {
  root = new THREE.Group();
  private bodies = new Map<number, BodyView>();
  private strikes = new Map<number, THREE.Object3D>();
  private shots = new Map<number, THREE.Mesh>();
  private loot = new Map<number, THREE.Mesh>();
  private traceGroup = new THREE.Group();
  private fx: { obj: THREE.Object3D; t: number; life: number; tick: (k: number) => void }[] = [];
  ui = h('div', { class: 'passthrough action-ui' });
  /** Primera persona: el protagonista no se dibuja (la cámara está en sus ojos). */
  hidePlayer = false;
  private trailT = 0;

  /** Aspecto cambiado por una transformación de fase. */
  private over = new Map<number, ModelSpec>();
  private baseModel: (b: Body) => ModelSpec;
  private modelOf = (b: Body): ModelSpec => this.over.get(b.id) ?? this.baseModel(b);

  constructor(private engine: Engine, private map: GameMap, modelOf: (b: Body) => ModelSpec) {
    this.baseModel = modelOf;
    this.root.add(this.traceGroup);
  }

  private y(x: number, z: number) { return this.map.heightAt(Math.round(x), Math.round(z)); }

  // ----- Cuerpos -----

  private viewOf(b: Body): BodyView {
    let v = this.bodies.get(b.id);
    if (v) return v;
    const obj = buildCharacter(this.modelOf(b));
    obj.position.set(b.x, this.y(b.x, b.z), b.z);
    this.root.add(obj);
    v = { obj, dying: 0, last: obj.position.clone(), walk: 0 };
    if (b.boss) {
      // Aura del jefe: anillo que gira en el suelo y motas que suben
      const c = this.modelOf(b).accent ?? '#c23cff';
      const aura = new THREE.Group();
      aura.name = 'aura';
      const add = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.3, 6, 1), add);
      ring.rotation.x = -Math.PI / 2;
      const ring2 = new THREE.Mesh(new THREE.RingGeometry(1.45, 1.52, 40), add.clone());
      ring2.rotation.x = -Math.PI / 2;
      const disc = new THREE.Mesh(new THREE.CircleGeometry(1.1, 32), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.12, depthWrite: false, blending: THREE.AdditiveBlending }));
      disc.rotation.x = -Math.PI / 2;
      aura.add(ring, ring2, disc);
      aura.position.y = 0.05;
      obj.add(aura);
    }
    if ((b.team === 'enemy' && !b.boss) || b.ally) {
      const fill = h('div');
      if (b.guardMax) v.guard = h('div', { class: 'eguard' });
      v.bar = h('div', { class: `ebar ${b.ally ? 'ally' : ''}` }, ...(v.guard ? [v.guard] : []), h('div', { class: 'ebar-row' }, h('div', { class: 'lvl' }, b.ally ? '★' : String(b.level)), h('div', { class: 'ebar-track' }, fill)));
      v.fill = fill;
      this.ui.append(v.bar);
    }
    this.bodies.set(b.id, v);
    return v;
  }

  sync(sim: Sim, dt: number, t: number) {
    const live = new Set<number>();
    for (const b of sim.bodies) {
      live.add(b.id);
      const v = this.viewOf(b);
      const { obj } = v;
      if (b.dead) {
        v.dying = Math.min(1, v.dying + dt * 2);
        obj.scale.setScalar(Math.max(0.01, (1 - v.dying) * (this.modelOf(b).scale ?? 1)));
        obj.rotation.z = v.dying * 1.2;
        if (v.bar) v.bar.style.display = 'none';
        if (v.warn) v.warn.style.display = 'none';
        continue;
      }
      if (v.dying) { v.dying = 0; obj.rotation.z = 0; }
      const target = new THREE.Vector3(b.x, this.y(b.x, b.z), b.z);
      const moved = target.distanceTo(v.last) / Math.max(dt, 0.001);
      v.last.copy(target);
      v.walk += (Math.min(1, moved / 2.5) - v.walk) * Math.min(1, dt * 10);
      obj.position.lerp(target, Math.min(1, dt * 20));
      // Gira suave hacia donde mira
      const cur = obj.rotation.y, want = b.face;
      obj.rotation.y = cur + Math.atan2(Math.sin(want - cur), Math.cos(want - cur)) * Math.min(1, dt * 14);
      animateCharacter(obj, t, v.walk, b.id * 0.37);
      const parts = obj.userData.parts;
      // Golpe recibido: se aplasta y parpadea
      const base = this.modelOf(b).scale ?? 1;
      const pop = b.flash > 0 ? 1 + b.flash * 1.2 : 1;
      obj.scale.set(base * pop, base * (2 - pop), base * pop);
      obj.visible = !(b.team === 'player' && ((this.hidePlayer && !b.ally) || (b.inv > 0.05 && !sim.paused && Math.floor(t * 30) % 2 === 0)));
      // Preparando un golpe: tiembla
      if (parts) parts.body.position.x = b.act?.kind === 'windup' ? Math.sin(t * 60) * 0.04 : 0;
      const aura = obj.getObjectByName('aura');
      if (aura) { aura.rotation.y = -obj.rotation.y + t * 0.8; aura.scale.setScalar(1 + Math.sin(t * 4) * 0.04 + (b.inv > 100 ? 0.25 : 0)); }
      const spin = obj.getObjectByName('spin');
      if (spin) {
        if (this.modelOf(b).monster === 'ouroboros' || this.modelOf(b).monster === 'noria' || this.modelOf(b).monster === 'gigante_molino') spin.rotation.z += dt * (b.act ? 6 : 1.6);
        else { spin.rotation.y += dt * 2; spin.position.y += Math.sin(t * 3 + b.id) * 0.002; }
      }
      // Barra de vida de los enemigos comunes (solo si ya los golpeaste)
      if (v.bar && v.fill) {
        const p = this.engine.toScreen(obj.position.clone().add(new THREE.Vector3(0, 1.5 * base, 0)));
        const show = p.visible && (b.hp < b.maxHp || b.aggro || !!b.guardMax || (!!b.ally && sim.inCombat()));
        // Guardia: escudo con los símbolos de lo que la rompe y sus puntos
        if (v.guard) {
          const key = `${b.guard}|${(b.exposed ?? 0) > 0}`;
          if (key !== v.guardKey) {
            v.guardKey = key;
            const up = (b.guard ?? 0) > 0;
            v.guard.className = `eguard ${up ? '' : 'broken'}`;
            v.guard.replaceChildren(icon('def', { size: 13 }), ...(up ? (b.guardBy ?? []).map((f) => icon(FORMS[f].icon, { size: 13 })) : [h('b', null, '¡Expuesto!')]),
              ...(up ? [h('span', { class: 'pips' }, '●'.repeat(b.guard ?? 0) + '○'.repeat((b.guardMax ?? 0) - (b.guard ?? 0)))] : []));
          }
        }
        v.bar.style.display = show ? 'flex' : 'none';
        if (show) { v.bar.style.left = `${p.x}px`; v.bar.style.top = `${p.y}px`; v.fill.style.width = `${(b.hp / b.maxHp) * 100}%`; }
      }
    }
    for (const [id, v] of this.bodies) if (!live.has(id)) { this.root.remove(v.obj); v.bar?.remove(); v.warn?.remove(); this.bodies.delete(id); }
    this.syncWarnings(sim);
    this.syncStrikes(sim, t);
    this.syncShots(sim, t);
    this.syncLoot(sim, t);
    this.syncTrace(sim, t);
    for (const f of [...this.fx]) {
      f.t += dt;
      const k = Math.min(1, f.t / f.life);
      f.tick(k);
      if (k >= 1) { this.root.remove(f.obj); this.fx.splice(this.fx.indexOf(f), 1); }
    }
  }

  // ----- Avisos de golpe -----

  private strikeMesh(s: Strike): THREE.Object3D {
    const g = new THREE.Group();
    const color = s.color === '#ffffff' ? RED : s.color;
    const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
    const fillM = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide });
    let geo: THREE.BufferGeometry;
    if (s.shape === 'circle') geo = new THREE.CircleGeometry(s.r, 32);
    else if (s.shape === 'arc') geo = new THREE.CircleGeometry(s.r, 24, Math.PI / 2 - (s.arc ?? 2) / 2, s.arc ?? 2);
    else if (s.shape === 'line') geo = new THREE.PlaneGeometry(s.r * 2, s.len ?? 1).translate(0, (s.len ?? 1) / 2, 0);
    else geo = new THREE.PlaneGeometry(0.9, 0.9);
    const out = new THREE.Mesh(geo, m);
    const fill = new THREE.Mesh(geo, fillM);
    fill.name = 'fill';
    for (const x of [out, fill]) { x.rotation.x = -Math.PI / 2; x.renderOrder = 5; }
    g.add(out, fill);
    return g;
  }

  private syncStrikes(sim: Sim, t: number) {
    const live = new Set<number>();
    for (const s of sim.strikes) {
      if (s.quiet || s.t <= 0 || s.total <= 0) continue;
      live.add(s.id);
      let o = this.strikes.get(s.id);
      if (!o) { o = this.strikeMesh(s); this.strikes.set(s.id, o); this.root.add(o); }
      const owner = sim.bodies.find((b) => b.id === s.owner);
      const x = owner && s.shape !== 'tiles' ? owner.x : s.x, z = owner && s.shape !== 'tiles' ? owner.z : s.z;
      o.position.set(x, this.y(x, z) + 0.06, z);
      // El ángulo del juego mide desde +z; el plano mira hacia +y local, que tras rotar queda en -z
      o.rotation.y = (s.dir ?? 0) + Math.PI;
      const k = 1 - s.t / s.total;
      const fill = o.getObjectByName('fill')!;
      fill.scale.setScalar(Math.max(0.02, k));
      ((fill as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.35 + Math.sin(t * 20) * 0.1 * k;
    }
    for (const [id, o] of this.strikes) if (!live.has(id)) { this.root.remove(o); this.strikes.delete(id); }
  }

  /** «¡!» sobre el enemigo que prepara un golpe, con el símbolo del ataque (proyectil, onda, rayo…). */
  private syncWarnings(sim: Sim) {
    for (const b of sim.bodies) {
      if (b.team !== 'enemy' || b.dead) continue;
      const v = this.bodies.get(b.id);
      if (!v) continue;
      const id = b.act?.kind === 'windup' ? b.act.ability : b.act?.kind === 'trace' ? 'trace' : undefined;
      if (!id) { if (v.warn) v.warn.style.display = 'none'; continue; }
      if (!v.warn) { v.warn = h('div', { class: 'warn' }); this.ui.append(v.warn); }
      if (v.warnFor !== id) {
        v.warnFor = id;
        const a = id === 'trace' ? null : getAbility(id);
        v.warn.style.setProperty('--c', a?.color ?? '#c23cff');
        v.warn.replaceChildren(h('b', null, '!'), ...(a ? [glyph(a, 16)] : []));
      }
      const base = this.modelOf(b).scale ?? 1;
      const p = this.engine.toScreen(v.obj.position.clone().add(new THREE.Vector3(0, (b.boss ? 2.6 : 1.9) * base, 0)));
      v.warn.style.display = p.visible ? 'flex' : 'none';
      v.warn.style.left = `${p.x}px`;
      v.warn.style.top = `${p.y}px`;
    }
  }

  private syncShots(sim: Sim, t: number) {
    const live = new Set<number>();
    // Estela: cubitos que se apagan detrás de cada proyectil
    this.trailT += 1;
    const trail = this.trailT % 2 === 0;
    for (const p of sim.projectiles) {
      if (trail) {
        const c = new THREE.Mesh(new THREE.BoxGeometry(p.r * 0.9, p.r * 0.9, p.r * 0.9), new THREE.MeshBasicMaterial({ color: p.color, transparent: true, depthWrite: false }));
        c.position.set(p.x, this.y(p.x, p.z) + 0.6, p.z);
        this.addFx(c, 0.3, (k) => { c.scale.setScalar(1 - k); (c.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - k); });
      }
      live.add(p.id);
      let m = this.shots.get(p.id);
      if (!m) {
        m = new THREE.Mesh(new THREE.BoxGeometry(p.r * 1.6, p.r * 1.6, p.r * 1.6), mat(p.color, { emissive: 1 }));
        this.shots.set(p.id, m);
        this.root.add(m);
      }
      m.position.set(p.x, this.y(p.x, p.z) + 0.6, p.z);
      m.rotation.set(t * 8, t * 6, 0);
    }
    for (const [id, m] of this.shots) if (!live.has(id)) { this.root.remove(m); m.geometry.dispose(); this.shots.delete(id); }
  }

  private syncLoot(sim: Sim, t: number) {
    const live = new Set<number>();
    for (const k of sim.pickups) {
      live.add(k.id);
      let m = this.loot.get(k.id);
      if (!m) {
        const c = k.kind === 'xp' ? '#5ec8ff' : k.kind === 'coin' ? '#ffd23d' : '#ffffff';
        m = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), mat(c, { emissive: 1 }));
        this.loot.set(k.id, m);
        this.root.add(m);
      }
      m.position.set(k.x, this.y(k.x, k.z) + 0.35 + Math.sin(t * 6 + k.id) * 0.08, k.z);
      m.rotation.y = t * 4;
    }
    for (const [id, m] of this.loot) if (!live.has(id)) { this.root.remove(m); m.geometry.dispose(); this.loot.delete(id); }
  }

  private syncTrace(sim: Sim, t: number) {
    const tr = sim.trace;
    const want = tr?.marked.length ?? 0;
    while (this.traceGroup.children.length > want) this.traceGroup.remove(this.traceGroup.children[this.traceGroup.children.length - 1]);
    if (!tr) return;
    for (let i = this.traceGroup.children.length; i < want; i++) {
      const [x, z] = tr.marked[i];
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.9), new THREE.MeshBasicMaterial({ color: '#c23cff', transparent: true, opacity: 0.6, depthWrite: false }));
      m.position.set(x, this.y(x, z) + 0.06, z);
      this.traceGroup.add(m);
      this.ring(x, z, '#c23cff', 0.7);
    }
    for (const c of this.traceGroup.children) ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.45 + Math.sin(t * 14) * 0.2;
  }

  // ----- Efectos -----

  private addFx(obj: THREE.Object3D, life: number, tick: (k: number) => void) { this.root.add(obj); this.fx.push({ obj, t: 0, life, tick }); }

  ring(x: number, z: number, color: string, size: number) {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.42, 24), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, this.y(x, z) + 0.08, z);
    this.addFx(m, 0.4, (k) => { m.scale.setScalar(1 + k * size * 2.4); (m.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - k); });
  }

  /** Rayo: una franja brillante a lo largo del golpe que se apaga rápido. */
  beam(x: number, z: number, dir: number, len: number, w: number, color: string) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w * 1.2, 0.25, len).translate(0, 0, len / 2), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false }));
    m.position.set(x, this.y(x, z) + 0.5, z);
    m.rotation.y = dir;
    const core = new THREE.Mesh(new THREE.BoxGeometry(w * 0.35, 0.3, len).translate(0, 0, len / 2), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false }));
    m.add(core);
    this.addFx(m, 0.28, (k) => {
      (m.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - k);
      (core.material as THREE.MeshBasicMaterial).opacity = 1 - k;
      m.scale.set(1 + k * 0.6, 1 - k * 0.5, 1);
    });
    for (let i = 1; i <= 3; i++) this.debris(x + Math.sin(dir) * len * (i / 3), z + Math.cos(dir) * len * (i / 3), color, 2);
  }

  slash(x: number, z: number, dir: number, color: string, big: boolean) {
    const m = new THREE.Mesh(new THREE.TorusGeometry(big ? 1.1 : 0.9, 0.06, 3, 14, Math.PI * 0.7), new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false }));
    m.position.set(x, this.y(x, z) + 0.55, z);
    m.rotation.set(Math.PI / 2, 0, -dir + Math.PI / 2 - Math.PI * 0.35);
    this.addFx(m, 0.2, (k) => { (m.material as THREE.MeshBasicMaterial).opacity = 1 - k; m.scale.setScalar(1 + k * 0.3); });
  }

  debris(x: number, z: number, color: string, n: number) {
    const geo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
    const y0 = this.y(x, z) + 0.6;
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true }));
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 2.5;
      const vx = Math.cos(a) * sp, vz = Math.sin(a) * sp, vy = 2 + Math.random() * 3;
      m.position.set(x, y0, z);
      this.addFx(m, 0.6, (k) => {
        const tt = k * 0.6;
        m.position.set(x + vx * tt, Math.max(y0 - 0.5, y0 + vy * tt - 6 * tt * tt), z + vz * tt);
        m.rotation.x += 0.2;
        (m.material as THREE.MeshBasicMaterial).opacity = 1 - k * k;
      });
    }
  }

  popup(x: number, z: number, text: string, cls = '', color?: string) {
    const p = this.engine.toScreen(new THREE.Vector3(x, this.y(x, z) + 1.4, z));
    if (!p.visible) return;
    const el = h('div', { class: `dmg ${cls}`, style: { left: `${p.x + (Math.random() - 0.5) * 24}px`, top: `${p.y}px`, color: color ?? '' } }, text);
    this.ui.append(el);
    setTimeout(() => el.remove(), 1000);
  }

  /** Efectos de los eventos de la simulación. */
  play(ev: SimEvent, sim: Sim) {
    const body = (id: number) => sim.bodies.find((b) => b.id === id);
    switch (ev.type) {
      case 'special': {
        // Anuncio en grande del ataque especial
        const el = h('div', { class: `special-banner ${ev.invocation ? 'invocation' : ''}`, style: { '--sc': ev.color } },
          ev.invocation ? h('small', null, 'Invocación') : null, h('b', null, ev.name), h('span', null, ev.shout));
        this.ui.append(el);
        setTimeout(() => el.remove(), 2400);
        this.engine.rig.shake(0.35);
        const b = body(ev.id);
        if (b) this.ring(b.x, b.z, ev.color, 2.4);
        break;
      }
      case 'invoke': {
        // Invocación: la cosa enorme sobre la arena, la pantalla se oscurece en los bordes y la cámara se aleja
        const inv = buildInvocacion(ev.visual, ev.color);
        // Las altas se acercan un poco hacia el jugador (si no, quedan al fondo y la cámara las corta)
        const f = INVOKE_TOWARD[ev.visual] ?? 0, pl = sim.player;
        const ix = ev.x + (pl.x - ev.x) * f, iz = ev.z + (pl.z - ev.z) * f;
        inv.obj.position.set(ix, this.y(ix, iz), iz);
        this.root.add(inv.obj);
        let t = 0;
        this.fx.push({ obj: inv.obj, t: 0, life: ev.duration, tick: (k) => { t = k * ev.duration; inv.tick(k, t); } });
        const veil = h('div', { class: 'invoke-veil', style: { '--sc': ev.color, animationDuration: `${ev.duration}s` } });
        this.ui.append(veil);
        setTimeout(() => veil.remove(), ev.duration * 1000);
        const rig = this.engine.rig, before = rig.distGoal;
        rig.distGoal = Math.min(26, before + 6);
        setTimeout(() => { if (rig.distGoal === Math.min(26, before + 6)) rig.distGoal = before; }, ev.duration * 1000);
        rig.shake(0.6);
        break;
      }
      case 'transform': {
        // Transformación: se rearma el modelo con lo nuevo, en el mismo lugar
        const b = body(ev.id), v = b && this.bodies.get(b.id);
        if (!b || !v) break;
        this.over.set(b.id, { ...this.modelOf(b), ...ev.model });
        const old = v.obj, obj = buildCharacter(this.over.get(b.id)!);
        obj.position.copy(old.position); obj.rotation.copy(old.rotation);
        const aura = old.getObjectByName('aura');
        if (aura) obj.add(aura);
        this.root.remove(old); this.root.add(obj);
        v.obj = obj;
        this.ring(b.x, b.z, '#ffffff', 2.8);
        this.engine.rig.shake(0.5);
        break;
      }
      case 'damage': {
        const b = body(ev.id);
        if (!b) return;
        const mine = b.team === 'player';
        this.popup(b.x, b.z, String(ev.amount), `${ev.crit ? 'crit' : ''} ${mine ? 'hurt' : ''}`, mine ? '#ff7a7a' : ev.mult > 1 ? '#ffb347' : ev.crit ? '#ffd23d' : '#fff');
        if (ev.mult > 1 && !mine) this.popup(b.x, b.z, 'Débil', 'small', '#ffb347');
        this.debris(b.x, b.z, mine ? '#ff5d6c' : getUnit(b.defId).model.body, ev.crit ? 12 : 5);
        this.engine.rig.shake(mine ? 0.22 : ev.crit ? 0.18 : 0.05);
        break;
      }
      case 'heal': { const b = body(ev.id); if (b) this.popup(b.x, b.z, `+${ev.amount}`, 'heal'); break; }
      case 'dodge': { const b = body(ev.id); if (b) this.popup(b.x, b.z, '¡Esquiva!', 'small', '#c9c4ff'); break; }
      case 'death': { const b = body(ev.id); if (b) { this.debris(b.x, b.z, getUnit(b.defId).model.body, b.boss ? 40 : 18); this.ring(b.x, b.z, '#ffffff', b.boss ? 2.5 : 1); } break; }
      case 'swing': { const b = body(ev.id); if (b) this.slash(b.x, b.z, ev.dir, ev.color, ev.step === 2); break; }
      case 'boom': this.ring(ev.x, ev.z, ev.color, ev.r); this.debris(ev.x, ev.z, ev.color, 8); break;
      case 'beam': this.beam(ev.x, ev.z, ev.dir, ev.len, ev.w, ev.color); break;
      case 'guard': {
        const b = body(ev.id);
        if (!b) break;
        this.ring(b.x, b.z, '#8fd0ff', ev.broke ? 1.8 : 0.6);
        this.debris(b.x, b.z, '#8fd0ff', ev.broke ? 24 : 6);
        if (ev.broke) this.engine.rig.shake(0.3);
        break;
      }
      case 'status': { const b = body(ev.id); if (b) this.popup(b.x, b.z, ev.text, 'small', ev.color); break; }
      case 'cast': {
        const b = body(ev.id);
        if (!b) break;
        this.popup(b.x, b.z, ev.name, `small nameplate ${b.team === 'player' ? 'mine' : ''}`, ev.color);
        if (b.team === 'player') this.ring(b.x, b.z, ev.color, 0.8);
        break;
      }
      default: break;
    }
  }

  dispose() {
    this.engine.scene.remove(this.root);
    this.ui.remove();
    for (const v of this.bodies.values()) { v.bar?.remove(); v.warn?.remove(); }
  }
}
