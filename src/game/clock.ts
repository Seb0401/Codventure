// Tiempos del juego: el ritmo del combate (×1 o ×2) y esperas que respetan ese ritmo.

/** Sin esperas (las pruebas automáticas lo activan para correr rápido). */
let instant = false;
export const fast = () => instant;
export function setInstant(on: boolean) { instant = on; }

const PACE_KEY = 'codventure.pace';
let pace = 1;
let savedPace: 1 | 2 = (() => { try { return localStorage.getItem(PACE_KEY) === '2' ? 2 : 1; } catch { return 1; } })();
export const combatPace = () => savedPace;
export function cyclePace(): 1 | 2 {
  savedPace = savedPace === 1 ? 2 : 1;
  try { localStorage.setItem(PACE_KEY, String(savedPace)); } catch { /* sin almacenamiento */ }
  if (pace !== 1) pace = savedPace;
  return savedPace;
}
/** La pelea empieza (usa el ritmo elegido) o termina (vuelve a ×1). */
export function inCombat(on: boolean) { pace = on ? savedPace : 1; }

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, fast() ? 0 : ms / pace));

/** Duración de una animación. */
export const dur = (ms: number) => (fast() ? 1 : ms / pace);
