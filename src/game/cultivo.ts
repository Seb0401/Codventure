// El cultivo (Ciencia, con Pasteur en París, 1885). Un microbio no crece como un niño: se parte en dos. Cada mitad
// crece y vuelve a partirse, y así cada tanto (en un caldo tibio, algunas bacterias se duplican cada veinte minutos).
// Por eso uno se vuelve dos, cuatro, ocho… y en pocas horas, millones: es crecer duplicando. El jugador dice cuántos
// habrá después de un rato, cuándo llegan a un número o cuántos había antes. Sirve en cualquier campo donde algo se
// duplica: las bacterias, el interés compuesto, la población, los datos (cada bit más duplica lo que se puede contar).

/** Lo más grande que se pide (para que el número se pueda escribir). */
export const MAX = 10_000_000;
/** Lo más que se duplica en un reto. */
export const MAX_DUPLICACIONES = 20;

export interface CultivoDef {
  /**
   * 'cuantos': hay `inicio` microbios; ¿cuántos habrá a los `t` minutos? 'cuando': hay `inicio`; ¿a los cuántos
   * minutos llegan a `n`? 'antes': ahora hay `inicio`; ¿cuántos había hace `t` minutos?
   */
  modo: 'cuantos' | 'cuando' | 'antes';
  /** Los microbios que hay al empezar (o ahora, en 'antes'). */
  inicio: number;
  /** Cada cuántos minutos se duplican. */
  cada: number;
  /** 'cuantos' y 'antes': los minutos que pasan (o que pasaron). */
  t?: number;
  /** 'cuando': a cuántos hay que llegar. */
  n?: number;
  /** Qué se cultiva (microbios, levaduras, bacterias de la leche…), para el texto. */
  que?: string;
}

/** Cuántas veces se duplican en el reto. */
export const duplicaciones = (d: CultivoDef) => (d.modo === 'cuando' ? Math.round(Math.log2((d.n ?? 1) / d.inicio)) : Math.round((d.t ?? 0) / d.cada));

/** La respuesta: microbios ('cuantos', 'antes') o minutos ('cuando'). */
export function answerOf(d: CultivoDef): number {
  const k = duplicaciones(d);
  return d.modo === 'cuantos' ? d.inicio * 2 ** k : d.modo === 'antes' ? d.inicio / 2 ** k : k * d.cada;
}

/** La cadena de la cuenta, del principio al final: [minutos, microbios] en cada paso. */
export function cadena(d: CultivoDef): [number, number][] {
  const k = duplicaciones(d), start = d.modo === 'antes' ? d.inicio / 2 ** k : d.inicio;
  return Array.from({ length: k + 1 }, (_, i) => [i * d.cada, start * 2 ** i] as [number, number]);
}

/** Errores de un reto de cultivo. */
export function checkCultivo(d: CultivoDef): string[] {
  const err: string[] = [];
  const int = (n: unknown, lo: number, hi: number) => Number.isInteger(n) && (n as number) >= lo && (n as number) <= hi;
  if (!['cuantos', 'cuando', 'antes'].includes(d.modo)) return [`modo ${d.modo} no existe`];
  if (!int(d.inicio, 1, MAX)) err.push(`inicio fuera de 1..${MAX}`);
  if (!int(d.cada, 1, 240)) err.push('cada: de 1 a 240 minutos');
  if (d.modo === 'cuando') {
    if (d.t !== undefined) err.push('cuando no lleva t');
    const q = (d.n ?? 0) / d.inicio, k = Math.log2(q);
    if (!int(d.n, 2, MAX)) err.push(`n fuera de 2..${MAX}`);
    else if (!Number.isInteger(k) || k < 1 || k > MAX_DUPLICACIONES) err.push(`n tiene que ser inicio × 2, × 4, × 8… (hasta ${MAX_DUPLICACIONES} veces)`);
  } else {
    if (d.n !== undefined) err.push(`${d.modo} no lleva n`);
    const k = (d.t ?? 0) / d.cada;
    if (!int(d.t, 1, 24 * 60)) err.push('t: de 1 a 1440 minutos');
    else if (!Number.isInteger(k) || k < 1 || k > MAX_DUPLICACIONES) err.push(`t tiene que ser un múltiplo de cada (hasta ${MAX_DUPLICACIONES} veces)`);
    else if (d.modo === 'cuantos' && answerOf(d) > MAX) err.push(`pasan de ${MAX}`);
    else if (d.modo === 'antes' && !Number.isInteger(answerOf(d))) err.push('antes: inicio no se divide justo');
  }
  return err;
}
