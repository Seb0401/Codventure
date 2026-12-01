// Azar del juego con semilla. En línea todos los dispositivos usan la misma semilla y así simulan
// la misma partida. Regla: lo que cambia el estado del juego usa rand(); lo visual, Math.random.

let state = (Math.random() * 2 ** 32) >>> 0;

/** Mulberry32: rápido y suficiente para un juego. */
export function rand(): number {
  state = (state + 0x6d2b79f5) >>> 0;
  let t = state;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export function seedRng(seed: number) { state = seed >>> 0; }

/** Entero en [0, n). */
export const randInt = (n: number) => Math.floor(rand() * n);
export const pick = <T>(list: readonly T[]): T => list[randInt(list.length)];
