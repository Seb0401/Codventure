// Astronomía de los minijuegos de Ciencia. Las lunas de Júpiter (con Galileo): en enero de 1610, Galileo vio por su
// telescopio tres o cuatro puntitos en línea junto a Júpiter, que cada noche cambiaban de lado. Concluyó que eran
// lunas que giraban alrededor de Júpiter: no todo gira alrededor de la Tierra. Como las vemos de canto, cada luna
// parece ir y venir sobre una línea. El jugador mira las noches anotadas y predice dónde estará una luna la noche
// siguiente: el camino se repite cada vuelta. Exclusivo de Ciencia (astronomía).

/** Las cuatro lunas que descubrió Galileo, de la más cercana a la más lejana. Las vueltas están redondeadas a noches
 *  (de verdad: 1,8 · 3,6 · 7,2 · 16,7 días), y mantienen la regla: la más lejana tarda más. */
export const MOONS = [
  { name: 'Ío', r: 1, period: 2, color: '#ffd23d' },
  { name: 'Europa', r: 2, period: 4, color: '#8ad8ff' },
  { name: 'Ganímedes', r: 3, period: 8, color: '#ff8a5a' },
  { name: 'Calisto', r: 5, period: 16, color: '#c8a0ff' },
] as const;

/** Distancia máxima a Júpiter, en casillas del ocular (a cada lado). */
export const SLOTS = 5;

export interface LunasDef {
  /** Dónde arranca cada luna en su vuelta (fracción de vuelta, de 0 a 1), en el orden de MOONS. */
  phases: [number, number, number, number];
  /** Noches anotadas que se muestran (de 1 a 8). */
  nights: number;
  /** Qué luna hay que predecir para la noche siguiente (índice de MOONS). */
  ask: number;
}

/** Posición de una luna vista de canto: casillas a la derecha (+) o a la izquierda (−) de Júpiter; 0 = delante o detrás. */
export function moonAt(d: LunasDef, moon: number, night: number): number {
  const m = MOONS[moon];
  return Math.round(m.r * Math.sin(2 * Math.PI * (night / m.period + d.phases[moon])));
}

/** La respuesta: dónde estará la luna pedida la noche siguiente a las anotadas. */
export const answerOf = (d: LunasDef) => moonAt(d, d.ask, d.nights + 1);

/** Errores de un reto de lunas: se puede deducir mirando las noches anotadas, y no es trivial. */
export function checkLunas(d: LunasDef): string[] {
  const err: string[] = [];
  if (d.phases.length !== 4 || d.phases.some((p) => !(p >= 0 && p < 1))) err.push('hacen falta 4 fases entre 0 y 1');
  if (!Number.isInteger(d.nights) || d.nights < 1 || d.nights > 8) err.push('las noches anotadas van de 1 a 8');
  const m = MOONS[d.ask];
  if (!m) { err.push(`no hay luna ${d.ask}`); return err; }
  if (m.period > d.nights) err.push(`${m.name} tarda ${m.period} noches: hay que mostrar al menos esas para que se vea que se repite`);
  const seen = Array.from({ length: d.nights }, (_, i) => moonAt(d, d.ask, i + 1));
  if (new Set(seen).size < 2) err.push(`${m.name} no se mueve en las noches anotadas`);
  if (seen.length && answerOf(d) === seen[seen.length - 1]) err.push('la respuesta es igual a la última noche (muy fácil)');
  return err;
}
