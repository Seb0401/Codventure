// Eventos de reacción rápida (QTE) del combate. Solo DOM: cada uno devuelve una promesa con el resultado.
//  - Golpe: un cursor recorre una barra; pulsar dentro de la franja dorada da un golpe perfecto (crítico).
//  - Combo: una fila de flechas para técnicas de varios golpes; cada acierto suma daño.
//  - Esquiva: el enemigo amaga y aparece una flecha; pulsarla rápido esquiva el golpe.
//  - Bloqueo: un aro que se cierra (el de siempre).
//  - Definitiva: cargar (soltar en la franja), apuntar (parar la mira en el centro) y liberar (machacar).
// Modo en el panel de combate: Normal, Fácil (ventanas más anchas y lentas) o Automático (sin QTE, resultado medio).
import { isTouch } from '../engine/engine';
import { h, mount } from '../ui/dom';

export type QteMode = 'normal' | 'facil' | 'auto';
export type Grade = 'perfecto' | 'bien' | 'fallo';

const MODES: QteMode[] = ['normal', 'facil', 'auto'];
export const QTE_MODE_NAME: Record<QteMode, string> = { normal: 'Normal', facil: 'Fácil', auto: 'Automático' };
let mode: QteMode = (() => {
  try { const m = localStorage.getItem('codventure.qte') as QteMode | null; return m && MODES.includes(m) ? m : 'normal'; } catch { return 'normal'; }
})();
export const qteMode = () => mode;
export function cycleQteMode(): QteMode {
  mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
  try { localStorage.setItem('codventure.qte', mode); } catch { /* sin almacenamiento */ }
  return mode;
}
/** Ancho extra de las ventanas y lentitud en modo fácil. */
const easy = () => (mode === 'facil' ? 1.6 : 1);

type Dir = 'up' | 'down' | 'left' | 'right';
const DIRS: Dir[] = ['up', 'down', 'left', 'right'];
const ARROW: Record<Dir, string> = { up: '↑', down: '↓', left: '←', right: '→' };
const KEY_DIR: Record<string, Dir> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right' };

/** Escucha teclado y toques mientras dura el QTE, por encima de los controles del combate. */
function listen(onKey: (e: KeyboardEvent) => void, onTap?: (e: PointerEvent) => void) {
  const k = (e: KeyboardEvent) => { if (e.repeat && e.key === ' ') return; e.preventDefault(); e.stopPropagation(); onKey(e); };
  const t = (e: PointerEvent) => {
    // Los botones del QTE (flechas táctiles) se manejan solos
    if ((e.target as HTMLElement).closest?.('.qte-pad')) return;
    e.preventDefault(); e.stopPropagation(); onTap?.(e);
  };
  window.addEventListener('keydown', k, true);
  window.addEventListener('pointerdown', t, true);
  return () => { window.removeEventListener('keydown', k, true); window.removeEventListener('pointerdown', t, true); };
}

const hint = (desk: string, touch: string) => h('small', { class: 'qte-hint' }, isTouch() ? touch : desk);

/** Flechas táctiles (también sirven con el ratón). */
function pad(onDir: (d: Dir) => void) {
  return h('div', { class: 'qte-pad' }, ...DIRS.map((d) => h('button', { class: `qte-pad-b ${d}`, onpointerdown: (e: Event) => { e.preventDefault(); e.stopPropagation(); onDir(d); } }, ARROW[d])));
}

function finishEl(el: HTMLElement, cls: string, ms = 420) {
  el.classList.add('end', cls);
  setTimeout(() => el.remove(), ms);
}

/** Golpe: un cursor va y vuelve por la barra una vez; la franja dorada es el golpe perfecto. */
export function qteStrike(at: { x: number; y: number }, color: string, label: string): Promise<Grade> {
  if (mode === 'auto') return Promise.resolve('bien');
  return new Promise((res) => {
    const w = 0.12 * easy(), sweet = 0.3 + Math.random() * 0.45;
    const total = 1100 * easy(), t0 = performance.now();
    const cursor = h('div', { class: 'qs-cursor' });
    const zone = h('div', { class: 'qs-zone', style: { left: `${(sweet - w / 2) * 100}%`, width: `${w * 100}%` } });
    const good = h('div', { class: 'qs-good', style: { left: `${(sweet - w * 1.8) * 100}%`, width: `${w * 3.6 * 100}%` } });
    const el = mount(h('div', { class: 'qte-strike', style: { left: `${at.x}px`, top: `${at.y}px`, '--c': color } },
      h('b', null, label), h('div', { class: 'qs-bar' }, good, zone, cursor), hint('Espacio en la franja dorada', 'toca en la franja dorada')));
    let done = false;
    const pos = () => { const k = Math.min(2, (performance.now() - t0) / total * 2); return k <= 1 ? k : 2 - k; };
    const finish = (g: Grade) => { if (done) return; done = true; off(); finishEl(el, g); res(g); };
    const judge = () => { const p = pos(), d = Math.abs(p - sweet); finish(d <= w / 2 ? 'perfecto' : d <= w * 1.8 ? 'bien' : 'fallo'); };
    const off = listen((e) => { if (e.key === ' ' || e.key === 'Enter') judge(); }, judge);
    const step = () => {
      if (done) return;
      cursor.style.left = `${pos() * 100}%`;
      if (performance.now() - t0 >= total) finish('fallo'); else requestAnimationFrame(step);
    };
    step();
  });
}

/** Combo de flechas: hay que marcarlas en orden antes de que se acabe el tiempo. Devuelve cuántas acertó. */
export function qteCombo(at: { x: number; y: number }, n: number, color: string, label: string): Promise<{ hits: number; n: number; clean: boolean }> {
  if (mode === 'auto') return Promise.resolve({ hits: Math.ceil(n * 0.6), n, clean: false });
  return new Promise((res) => {
    const seq = Array.from({ length: n }, () => DIRS[Math.floor(Math.random() * 4)]);
    const total = (700 + n * 420) * easy(), t0 = performance.now();
    const cells = seq.map((d) => h('span', { class: 'qc-a' }, ARROW[d]));
    const timer = h('div', { class: 'qc-timer' });
    let i = 0, miss = 0, done = false;
    const el = mount(h('div', { class: 'qte-combo', style: { left: `${at.x}px`, top: `${at.y}px`, '--c': color } },
      h('b', null, label), h('div', { class: 'qc-row' }, ...cells), h('div', { class: 'qc-time' }, timer),
      isTouch() ? null : hint('flechas o WASD', ''), pad((d) => press(d))));
    cells[0].classList.add('cur');
    const finish = () => { if (done) return; done = true; off(); finishEl(el, i - miss >= n ? 'perfecto' : i - miss > 0 ? 'bien' : 'fallo', 500); res({ hits: Math.max(0, i - miss), n, clean: miss === 0 && i >= n }); };
    const press = (d: Dir) => {
      if (done) return;
      const c = cells[i];
      if (d === seq[i]) c.classList.add('ok'); else { c.classList.add('bad'); miss++; }
      c.classList.remove('cur');
      i++;
      if (i >= n) finish(); else cells[i].classList.add('cur');
    };
    const off = listen((e) => { const d = KEY_DIR[e.key]; if (d) press(d); });
    const step = () => {
      if (done) return;
      const k = (performance.now() - t0) / total;
      timer.style.width = `${Math.max(0, 1 - k) * 100}%`;
      if (k >= 1) finish(); else requestAnimationFrame(step);
    };
    step();
  });
}

/** Esquiva: el enemigo amaga y aparece una flecha; pulsarla a tiempo esquiva. */
export function qteDodge(at: { x: number; y: number }, color: string): Promise<Grade> {
  if (mode === 'auto') return Promise.resolve('bien');
  return new Promise((res) => {
    const dir = DIRS[Math.floor(Math.random() * 4)];
    const arrow = h('div', { class: 'qd-arrow' }, '!');
    let done = false, shown = 0;
    const el = mount(h('div', { class: 'qte-dodge', style: { left: `${at.x}px`, top: `${at.y}px`, '--c': color } },
      arrow, h('b', null, '¡Esquiva!'), isTouch() ? null : hint('la flecha que aparece', ''), pad((d) => press(d))));
    const finish = (g: Grade) => { if (done) return; done = true; off(); finishEl(el, g); res(g); };
    const press = (d: Dir) => {
      if (done) return;
      if (!shown) { finish('fallo'); return; }   // apretar antes de tiempo
      const dt = performance.now() - shown;
      finish(d !== dir ? 'fallo' : dt <= 520 * easy() ? 'perfecto' : 'bien');
    };
    const off = listen((e) => { const d = KEY_DIR[e.key]; if (d) press(d); });
    // Amago: una pausa al azar antes de mostrar la flecha
    setTimeout(() => {
      if (done) return;
      shown = performance.now();
      arrow.textContent = ARROW[dir];
      el.classList.add('go');
      setTimeout(() => finish('fallo'), 1050 * easy());
    }, 380 + Math.random() * 520);
  });
}

/** Bloqueo: un aro que se cierra; justo al final es perfecto. */
export function qteBlock(at: { x: number; y: number }): Promise<'perfecto' | 'bien' | 'nada'> {
  if (mode === 'auto') return Promise.resolve('bien');
  return new Promise((res) => {
    const total = 900 * easy(), t0 = performance.now();
    const ring = h('div', { class: 'qte-ring' });
    const el = mount(h('div', { class: 'qte', style: { left: `${at.x}px`, top: `${at.y}px` } }, ring, h('b', null, '¡Defiéndete!'), h('small', null, isTouch() ? 'toca' : 'Espacio')));
    let done = false;
    const finish = (r: 'perfecto' | 'bien' | 'nada') => { if (done) return; done = true; off(); el.classList.add(r); setTimeout(() => el.remove(), 350); res(r); };
    const judge = () => { const k = (performance.now() - t0) / total; finish(k > 1 - 0.28 * easy() && k <= 1.04 ? 'perfecto' : k > 0.25 ? 'bien' : 'nada'); };
    const off = listen((e) => { if (e.key === ' ') judge(); }, judge);
    const step = () => { if (done) return; const k = (performance.now() - t0) / total; ring.style.transform = `translate(-50%, -50%) scale(${Math.max(0.35, 2.2 - k * 1.85)})`; if (k >= 1.12) finish('nada'); else requestAnimationFrame(step); };
    step();
  });
}


type Stage = (title: string, body: HTMLElement, tip: string) => void;

/** Cargar: mantener Espacio (o el dedo) y soltar con la barra en la franja dorada. Devuelve 0..1. */
function chargeStep(stage: Stage, title: string): Promise<number> {
  return new Promise<number>((res) => {
    const fill = h('div', { class: 'qu-fill' });
    const band = h('div', { class: 'qu-band' });
    stage(title, h('div', { class: 'qu-meter' }, band, fill), isTouch() ? 'mantén el dedo y suelta en la franja' : 'mantén ESPACIO y suelta en la franja');
    let held = 0, done = false;
    const lo = 0.72 - 0.06 * (easy() - 1), hi = 0.9 + 0.04 * (easy() - 1);
    band.style.bottom = `${lo * 100}%`; band.style.height = `${(hi - lo) * 100}%`;
    let level = 0;
    const end = () => { if (done) return; done = true; offK(); res(level >= lo && level <= hi ? 1 : level > hi ? 0.5 : level / lo * 0.6); };
    const down = (e: KeyboardEvent) => { if (e.key === ' ' && !e.repeat) { e.preventDefault(); e.stopPropagation(); if (!held) held = performance.now(); } };
    const up = (e: KeyboardEvent) => { if (e.key === ' ') { e.preventDefault(); e.stopPropagation(); if (held) end(); } };
    const pd = (e: PointerEvent) => { e.preventDefault(); e.stopPropagation(); if (!held) held = performance.now(); };
    const pu = (e: PointerEvent) => { e.preventDefault(); e.stopPropagation(); if (held) end(); };
    window.addEventListener('keydown', down, true); window.addEventListener('keyup', up, true);
    window.addEventListener('pointerdown', pd, true); window.addEventListener('pointerup', pu, true);
    const offK = () => { window.removeEventListener('keydown', down, true); window.removeEventListener('keyup', up, true); window.removeEventListener('pointerdown', pd, true); window.removeEventListener('pointerup', pu, true); };
    const t0 = performance.now();
    const step = () => {
      if (done) return;
      if (held) level = Math.min(1.05, (performance.now() - held) / (1300 * easy()));
      fill.style.height = `${Math.min(100, level * 100)}%`;
      fill.classList.toggle('in', level >= lo && level <= hi);
      if (level >= 1.05 || performance.now() - t0 > 6000) end(); else requestAnimationFrame(step);
    };
    step();
  });
}

/** Apuntar: la mira oscila; hay que pararla en el centro. Devuelve 0,4..1. */
function aimStep(stage: Stage, title: string): Promise<number> {
  return new Promise<number>((res) => {
    const dot = h('div', { class: 'qu-dot' });
    stage(title, h('div', { class: 'qu-aim' }, h('div', { class: 'qu-center' }), dot), isTouch() ? 'toca con la mira en el centro' : 'ESPACIO con la mira en el centro');
    let done = false;
    const t0 = performance.now();
    const off = listen((e) => { if (e.key === ' ' || e.key === 'Enter') judge(); }, () => judge());
    const at = () => { const t = (performance.now() - t0) / (1000 * easy()); return { x: Math.sin(t * 2.3) * 0.9, y: Math.sin(t * 3.1 + 1) * 0.6 }; };
    const judge = () => { if (done) return; done = true; off(); const p = at(); const d = Math.hypot(p.x, p.y); res(d < 0.18 ? 1 : d < 0.45 ? 0.75 : 0.45); };
    const step = () => {
      if (done) return;
      const p = at();
      dot.style.transform = `translate(calc(-50% + ${p.x * 70}px), calc(-50% + ${p.y * 70}px))`;
      if (performance.now() - t0 > 5000 * easy()) { done = true; off(); res(0.4); } else requestAnimationFrame(step);
    };
    step();
  });
}

/** Panel chico para un paso suelto (golpe pesado o disparo). */
async function single(name: string, color: string, fn: (stage: Stage) => Promise<number>): Promise<number> {
  const el = mount(h('div', { class: 'qte-ult small', style: { '--c': color } }));
  const stage: Stage = (title, body, tip) => el.replaceChildren(h('div', { class: 'qu-step' }, title), h('b', { class: 'qu-name' }, name), body, h('small', { class: 'qte-hint' }, tip));
  const r = await fn(stage);
  el.replaceChildren(h('b', { class: 'qu-result' }, r >= 1 ? '¡Perfecto!' : r >= 0.7 ? 'Bien' : 'Flojo'));
  el.classList.add('end');
  setTimeout(() => el.remove(), 500);
  return r;
}

/** Golpe pesado (martillos, hachas, mandobles): cargar y soltar a tiempo. Devuelve 0..1. */
export function qteCharge(name: string, color: string): Promise<number> {
  if (mode === 'auto') return Promise.resolve(0.75);
  return single(name, color, (st) => chargeStep(st, 'GOLPE PESADO'));
}

/** Disparo (armas de fuego, arcos): parar la mira en el centro. Devuelve 0,4..1. */
export function qteAim(name: string, color: string): Promise<number> {
  if (mode === 'auto') return Promise.resolve(0.75);
  return single(name, color, (st) => aimStep(st, 'APUNTA'));
}

/** Definitiva en tres pasos. Devuelve el multiplicador de daño (0,8 a 1,5). */
export async function qteUltimate(name: string, color: string): Promise<number> {
  if (mode === 'auto') return 1.1;
  const el = mount(h('div', { class: 'qte-ult', style: { '--c': color } }));
  const stage: Stage = (title, body, tip) => el.replaceChildren(h('div', { class: 'qu-step' }, title), h('b', { class: 'qu-name' }, name), body, h('small', { class: 'qte-hint' }, tip));
  const charge = await chargeStep(stage, '1 · CARGA');
  el.classList.add(charge >= 1 ? 'ok' : 'meh');
  const aim = await aimStep(stage, '2 · APUNTA');
  // 3) Liberar: machacar
  const power = await new Promise<number>((res) => {
    const fill = h('div', { class: 'qu-fill wide' });
    stage('3 · ¡LIBÉRALA!', h('div', { class: 'qu-meter wide' }, fill), isTouch() ? '¡toca sin parar!' : '¡machaca ESPACIO!');
    let n = 0, done = false;
    const need = 12 / easy();
    const off = listen((e) => { if (e.key === ' ' || e.key === 'Enter') { n++; fill.style.width = `${Math.min(100, n / need * 100)}%`; } }, () => { n++; fill.style.width = `${Math.min(100, n / need * 100)}%`; });
    setTimeout(() => { if (done) return; done = true; off(); res(Math.min(1, n / need)); }, 1700);
  });
  const score = charge * 0.35 + aim * 0.3 + power * 0.35;
  el.replaceChildren(h('b', { class: 'qu-result' }, score >= 0.9 ? '¡PERFECTA!' : score >= 0.6 ? '¡Bien!' : 'A medias'));
  el.classList.add('end');
  setTimeout(() => el.remove(), 650);
  return Math.round((0.8 + score * 0.7) * 100) / 100;
}
