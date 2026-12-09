// El seked (Historia, con Hemiunu en Giza, hacia 2560 a. C.). Los constructores egipcios no medían ángulos: medían
// la pendiente de una pirámide con el seked, cuántos palmos se adelanta la cara por cada codo que sube. Un codo real
// son 7 palmos. Si la base mide B codos y el alto A codos, la cara avanza B/2 codos mientras sube A, así que
// seked = (B/2 × 7) ÷ A palmos. La Gran Pirámide tiene 440 codos de base, 280 de alto y un seked de 5 palmos y medio.
// El papiro Rhind (hacia 1550 a. C.) trae problemas así, para los escribas. El jugador calcula el seked, el alto o la
// base. Es una razón entre dos medidas, como la pendiente de una rampa o de un techo: sirve en matemáticas, física,
// dibujo técnico o geografía.

export interface SekedDef {
  /** Qué hay que hallar: 'seked' (con base y alto), 'alto' (con base y seked) o 'base' (con alto y seked). */
  modo: 'seked' | 'alto' | 'base';
  /** Lado de la base, en codos (par: la mitad es entera). */
  base: number;
  /** Alto, en codos. */
  alto: number;
  /** Qué se construye (para el dibujo): «la pirámide del rey», «la pirámide de una reina»… */
  que?: string;
}

/** Palmos en un codo real. */
export const PALMOS = 7;

/** El seked de una pirámide, en palmos. */
export const sekedDe = (d: SekedDef) => ((d.base / 2) * PALMOS) / d.alto;

/** La respuesta que se busca. */
export function answerOf(d: SekedDef): number {
  return d.modo === 'seked' ? sekedDe(d) : d.modo === 'alto' ? d.alto : d.base;
}

/** De a cuánto sube o baja la respuesta del jugador, y entre qué valores. */
export function rango(d: SekedDef): { paso: number; min: number; max: number; unidad: string } {
  if (d.modo === 'seked') return { paso: 0.5, min: 0.5, max: 14, unidad: 'palmos' };
  if (d.modo === 'alto') return { paso: 1, min: 1, max: 999, unidad: 'codos' };
  return { paso: 2, min: 2, max: 998, unidad: 'codos' };
}

/** Un número de palmos con su media escrita como fracción (5,5 → «5 ½»). */
export const palmosTxt = (x: number) => (Number.isInteger(x) ? String(x) : `${Math.floor(x)} ½`);

/** Errores de un reto de seked. */
export function checkSeked(d: SekedDef): string[] {
  const err: string[] = [];
  if (!['seked', 'alto', 'base'].includes(d.modo)) err.push(`modo ${d.modo} no existe`);
  if (!Number.isInteger(d.base) || d.base % 2 || d.base < 4 || d.base > 998) err.push('base: un número par de 4 a 998 codos');
  if (!Number.isInteger(d.alto) || d.alto < 2 || d.alto > 999) err.push('alto: un número entero de 2 a 999 codos');
  const s = sekedDe(d);
  if (!Number.isInteger(s * 2)) err.push(`el seked da ${s.toFixed(3)}: tiene que ser entero o con media`);
  if (s < 1 || s > 14) err.push(`seked de ${s} palmos fuera de 1..14`);
  return err;
}
