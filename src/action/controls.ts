// Controles del modo acción. Todo termina en un `Intent` por cuadro (action/sim.ts).
// PC: el RATÓN APUNTA (el personaje mira al cursor): clic izquierdo ataca (mantener sigue), clic derecho esquiva,
// 1-3 lanzan las cartas hacia el cursor, WASD mueve, F Definitiva, E interactúa, Q/Z giran la cámara (o el botón del
// medio), V primera persona. En primera persona el ratón queda capturado (como un shooter) y mueve la vista; Esc lo suelta.
// Celular: joystick donde apoyas el pulgar izquierdo, botones grandes a la derecha y arrastrar para girar.
import { isTouch, type Engine } from '../engine/engine';
import { h, mount } from '../ui/dom';
import { icon } from '../ui/icons';
import { dialogOpen } from '../ui/dialog';

export interface ControlState {
  /** Movimiento en coordenadas de pantalla (x derecha, y arriba), largo 0..1. */
  sx: number;
  sy: number;
  attack: boolean;
  dash: boolean;
  skill?: number;
  ult: boolean;
  /** Ataque combinado con el célebre (R). */
  sync: boolean;
  /** Usar el consumible del atajo (G). */
  quick: boolean;
  interact: boolean;
  /** Punto del suelo al que apunta el ratón (PC). */
  aim?: [number, number];
  /** Girar la cámara (izquierda = +1, derecha = -1). */
  turn: number;
  /** Punto del suelo bajo el cursor (PC, tercera persona): hacia ahí mira y apunta el personaje. */
  cursor?: [number, number];
  /** Movimiento del ratón capturado (primera persona), en píxeles. */
  look: [number, number];
}

const KEYS_MOVE: Record<string, [number, number]> = {
  w: [0, 1], arrowup: [0, 1], s: [0, -1], arrowdown: [0, -1], a: [-1, 0], arrowleft: [-1, 0], d: [1, 0], arrowright: [1, 0],
};

export class Controls {
  private held = new Set<string>();
  private queued: Partial<ControlState> = {};
  private stick = { id: -1, ox: 0, oy: 0, x: 0, y: 0 };
  private attackHeld = false;
  el = h('div', { class: 'passthrough touch-ui' });
  private stickEl = h('div', { class: 'stick' }, h('div', { class: 'stick-knob' }));
  private dispose: (() => void)[] = [];
  /** Botones de habilidad (la HUD les pone nombre, color y recarga). */
  skillBtns: HTMLButtonElement[] = [];
  ultBtn!: HTMLButtonElement;
  syncBtn!: HTMLButtonElement;
  quickBtn!: HTMLButtonElement;
  /** La próxima carta del mazo. */
  nextEl = h('div', { class: 't-next' });
  interactBtn!: HTMLButtonElement;
  enabled = true;
  /** Primera persona (cambia qué hacen las flechas ← →). */
  fp = false;
  private mouse = { x: -1, y: -1, in: false };
  private lookAcc: [number, number] = [0, 0];
  private canvas: HTMLElement;

  constructor(private engine: Engine) {
    const down = (e: KeyboardEvent) => {
      // Con un diálogo abierto, Espacio/Enter son para el diálogo (no esquivan ni hablan)
      if (!this.enabled || dialogOpen || (e.target as HTMLElement)?.tagName === 'INPUT') return;
      const k = e.key.toLowerCase();
      if (KEYS_MOVE[k] || k === 'q' || k === 'z') { this.held.add(k); if (KEYS_MOVE[k]) e.preventDefault(); }
      if (e.repeat) return;
      if (k === 'j') this.queued.attack = true;
      if (k === ' ' || k === 'shift') { this.queued.dash = true; e.preventDefault(); }
      if (k === '1' || k === 'k') this.queued.skill = 0;
      if (k === '2' || k === 'l') this.queued.skill = 1;
      if (k === '3' || k === 'i') this.queued.skill = 2;
      if (k === 'f') this.queued.ult = true;
      if (k === 'r') this.queued.sync = true;
      if (k === 'g') this.queued.quick = true;
      if (k === 'e' || k === 'enter') this.queued.interact = true;
    };
    const up = (e: KeyboardEvent) => this.held.delete(e.key.toLowerCase());
    const blur = () => this.held.clear();
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', blur);
    // Ratón sobre el mundo: apunta siempre; izquierdo ataca (mantener sigue), derecho esquiva
    this.canvas = engine.renderer.domElement;
    engine.mouseAim = true;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      this.mouse = { x: e.clientX, y: e.clientY, in: true };
      if (document.pointerLockElement === this.canvas) { this.lookAcc[0] += e.movementX; this.lookAcc[1] += e.movementY; }
    };
    const press = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !this.enabled) return;
      // En primera persona, el primer clic captura el ratón (sin atacar)
      if (this.fp && document.pointerLockElement !== this.canvas) { void this.canvas.requestPointerLock?.(); return; }
      if (e.button === 0) { this.queued.attack = true; this.attackHeld = true; }
      if (e.button === 2) this.queued.dash = true;
    };
    const release = (e: PointerEvent) => { if (e.button === 0) this.attackHeld = false; };
    const leave = () => { this.mouse.in = false; };
    this.canvas.addEventListener('pointermove', move);
    this.canvas.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', release);
    this.canvas.addEventListener('pointerleave', leave);
    this.dispose.push(() => window.removeEventListener('keydown', down), () => window.removeEventListener('keyup', up), () => window.removeEventListener('blur', blur),
      () => this.canvas.removeEventListener('pointermove', move), () => this.canvas.removeEventListener('pointerdown', press),
      () => window.removeEventListener('pointerup', release), () => this.canvas.removeEventListener('pointerleave', leave),
      () => { engine.mouseAim = false; this.releaseMouse(); });
    this.buildTouch();
  }

  private buildTouch() {
    // Zona del joystick: la mitad izquierda de abajo. El joystick aparece donde apoyas el dedo.
    const zone = h('div', { class: 'stick-zone' });
    zone.addEventListener('pointerdown', (e) => {
      if (this.stick.id !== -1) return;
      this.stick = { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: 0, y: 0 };
      zone.setPointerCapture(e.pointerId);
      this.stickEl.style.left = `${e.clientX}px`;
      this.stickEl.style.top = `${e.clientY}px`;
      this.stickEl.classList.add('on');
      e.preventDefault();
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.stick.id) return;
      const R = 56;
      let dx = e.clientX - this.stick.ox, dy = e.clientY - this.stick.oy;
      const d = Math.hypot(dx, dy);
      if (d > R) { dx = (dx / d) * R; dy = (dy / d) * R; }
      this.stick.x = dx / R; this.stick.y = -dy / R;
      (this.stickEl.firstElementChild as HTMLElement).style.transform = `translate(${dx}px, ${dy}px)`;
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId !== this.stick.id) return;
      this.stick = { id: -1, ox: 0, oy: 0, x: 0, y: 0 };
      this.stickEl.classList.remove('on');
      (this.stickEl.firstElementChild as HTMLElement).style.transform = '';
    };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
    const btn = (cls: string, content: (Node | string)[], on: () => void, hold?: (v: boolean) => void) => {
      const b = h('button', { class: `tbtn ${cls}` }, ...content) as HTMLButtonElement;
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); if (this.enabled) { on(); hold?.(true); } });
      b.addEventListener('pointerup', () => hold?.(false));
      b.addEventListener('pointerleave', () => hold?.(false));
      b.addEventListener('contextmenu', (e) => e.preventDefault());
      return b;
    };
    const attack = btn('t-attack', [icon('atk', { size: 30 })], () => { this.queued.attack = true; }, (v) => { this.attackHeld = v; });
    const dash = btn('t-dash', [icon('mov', { size: 24 })], () => { this.queued.dash = true; });
    this.skillBtns = [0, 1, 2].map((i) => btn(`t-skill s${i}`, [], () => { this.queued.skill = i; }));
    this.ultBtn = btn('t-ult', ['★'], () => { this.queued.ult = true; });
    this.syncBtn = btn('t-sync', ['✦'], () => { this.queued.sync = true; });
    this.quickBtn = btn('t-quick', ['+'], () => { this.queued.quick = true; });
    this.interactBtn = btn('t-interact', ['Hablar'], () => { this.queued.interact = true; });
    this.el.append(zone, this.stickEl, h('div', { class: 'tbtns' }, attack, dash, ...this.skillBtns, this.nextEl, this.ultBtn, this.syncBtn, this.quickBtn), this.interactBtn);
    this.el.classList.toggle('touch', isTouch());
    mount(this.el);
  }

  /** Suelta el ratón capturado (menús, diálogos, retos). */
  releaseMouse() { if (document.pointerLockElement === this.canvas) document.exitPointerLock(); }
  get mouseLocked() { return document.pointerLockElement === this.canvas; }

  /** Lee y vacía lo pedido en este cuadro. */
  read(): ControlState {
    let sx = this.stick.x, sy = this.stick.y;
    const turnKeys = this.fp ? ['arrowleft', 'arrowright'] : [];
    for (const k of this.held) { const m = KEYS_MOVE[k]; if (m && !turnKeys.includes(k)) { sx += m[0]; sy += m[1]; } }
    const len = Math.hypot(sx, sy);
    if (len > 1) { sx /= len; sy /= len; }
    const q = this.queued;
    this.queued = {};
    const turn = (this.fp ? (this.held.has('arrowleft') ? 1 : 0) - (this.held.has('arrowright') ? 1 : 0) : 0) + (this.held.has('q') ? 1 : 0) - (this.held.has('z') ? 1 : 0);
    const look = this.lookAcc;
    this.lookAcc = [0, 0];
    const cursor = !this.fp && this.mouse.in && !isTouch() ? this.engine.pickGround(this.mouse.x, this.mouse.y) ?? undefined : undefined;
    return { sx, sy, attack: !!q.attack || (this.attackHeld && this.enabled), dash: !!q.dash, skill: q.skill, ult: !!q.ult, sync: !!q.sync, quick: !!q.quick, interact: !!q.interact, aim: q.aim, turn, cursor, look };
  }

  /** Pasa el movimiento de pantalla al suelo según hacia dónde mira la cámara. */
  toWorld(sx: number, sy: number): [number, number] {
    const { fwd, right } = this.engine.rig.screenDirs();
    return [right.x * sx + fwd.x * sy, right.y * sx + fwd.y * sy];
  }

  destroy() {
    for (const d of this.dispose) d();
    this.el.remove();
  }
}
