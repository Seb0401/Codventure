// Reloj del juego (mundo vivo). Un día dura DAY segundos de exploración (≈ 20 min reales) y tiene 4 franjas.
// Solo corre en los campos con `clock` (la ULS) y mientras se explora: se detiene en diálogos, retos, menús y peleas.
// Los datos lo usan con la condición `{ franja: 'noche' }` (quién está dónde, qué enemigos salen, eventos).
import type { Franja, MapTheme } from '../data/types';
import { game } from './state';

export const DAY = 1200;
export const FRANJAS: Franja[] = ['manana', 'mediodia', 'tarde', 'noche'];
const SLOT = DAY / FRANJAS.length;

export const FRANJA_INFO: Record<Franja, { name: string; icon: string; sky: string; fog: string; sun: string; ambient: string; mix: number }> = {
  manana: { name: 'Mañana', icon: '🌅', sky: '#ffd9a8', fog: '#ffe2c0', sun: '#fff0d8', ambient: '#8a7a6a', mix: 0.18 },
  mediodia: { name: 'Mediodía', icon: '☀️', sky: '#9fd4ff', fog: '#cfe8ff', sun: '#ffffff', ambient: '#9a9a9a', mix: 0 },
  tarde: { name: 'Tarde', icon: '🌇', sky: '#ff9a6a', fog: '#e8a080', sun: '#ffc890', ambient: '#7a5a5a', mix: 0.35 },
  noche: { name: 'Noche', icon: '🌙', sky: '#070c20', fog: '#0c1430', sun: '#33447a', ambient: '#10142c', mix: 0.88 },
};

function state() { return (game.s.clock ??= { day: 1, t: 0, done: [] }); }

export const franja = (): Franja => FRANJAS[Math.min(3, Math.floor(state().t / SLOT))];
export const clockDay = () => state().day;
/** Fracción de la franja actual que ya pasó (0..1). */
export const franjaProgress = () => (state().t % SLOT) / SLOT;

/** Avanza el reloj; devuelve true si cambió la franja. */
export function advanceClock(dt: number): boolean {
  const c = state(), before = franja();
  c.t += dt;
  if (c.t >= DAY) { c.t -= DAY; c.day++; c.done = []; }
  return franja() !== before;
}

/** Salta al comienzo de la franja siguiente (descansar). */
export function skipFranja() {
  const c = state();
  const next = (Math.floor(c.t / SLOT) + 1) * SLOT;
  if (next >= DAY) { c.t = 0; c.day++; c.done = []; } else c.t = next;
}

/** Eventos de una vez por día: true la primera vez del día (y lo marca). */
export function onceToday(id: string): boolean {
  const c = state();
  if (c.done.includes(id)) return false;
  c.done.push(id);
  return true;
}

const lerp = (a: string, b: string, k: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k);
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`;
};

/** El tema del mapa teñido según la hora. Adentro (pisos altos) se nota menos: hay luces encendidas. */
export function tintTheme(theme: MapTheme, f: Franja, indoor: boolean): MapTheme {
  const i = FRANJA_INFO[f];
  const k = i.mix * (indoor ? (f === 'noche' ? 0.7 : 0.45) : 1);
  if (k <= 0) return theme;
  return { ...theme, sky: lerp(theme.sky, i.sky, k), fog: lerp(theme.fog, i.fog, k), sun: lerp(theme.sun, i.sun, k), ambient: lerp(theme.ambient, i.ambient, k),
    fogDensity: (theme.fogDensity ?? 0.015) * (f === 'noche' && !indoor ? 1.6 : 1) };
}
