// El compás (Arte, con Beethoven en Viena, 1808). La música se escribe con figuras que duran distinto: la redonda
// dura cuatro tiempos, la blanca dos, la negra uno y la corchea medio (el puntillo le suma la mitad de lo que dura).
// El compás reparte la música en grupos iguales de tiempos: en 4/4 caben cuatro negras en cada compás, en 3/4 tres
// (como en un vals) y en 2/4 dos (como en una marcha), y una barra vertical cierra cada grupo. El jugador pone las
// barras donde se llena cada compás, elige la figura que le falta al último o cuenta cuántos compases ocupa una
// melodía. Sirve en cualquier campo donde se suman partes hasta llenar un entero: las fracciones (una corchea es
// 1/8 de redonda), el tiempo de una agenda, los bytes de un paquete.

/** Las figuras: notas y silencios (los silencios duran igual que su nota, pero no suenan). */
export type Figura = 'r' | 'b.' | 'b' | 'n.' | 'n' | 'c' | 'sb' | 'sn' | 'sc';

/** Lo que dura cada figura, contado en corcheas (medio tiempo), para que todo sea entero. */
export const VALOR: Record<Figura, number> = { r: 8, 'b.': 6, b: 4, 'n.': 3, n: 2, c: 1, sb: 4, sn: 2, sc: 1 };

export const NOMBRE: Record<Figura, string> = {
  r: 'redonda', 'b.': 'blanca con puntillo', b: 'blanca', 'n.': 'negra con puntillo', n: 'negra', c: 'corchea',
  sb: 'silencio de blanca', sn: 'silencio de negra', sc: 'silencio de corchea',
};

/** Las notas que se pueden elegir para completar un compás. */
export const NOTAS: Figura[] = ['r', 'b.', 'b', 'n.', 'n', 'c'];

export const esSilencio = (f: Figura) => f.startsWith('s');

export interface CompasDef {
  /**
   * 'barras': poner las barras donde se llena cada compás. 'falta': al último compás le falta una figura; ¿cuál?
   * 'cuantos': ¿cuántos compases ocupa la melodía?
   */
  modo: 'barras' | 'falta' | 'cuantos';
  /** Tiempos (de negra) por compás: 2 (2/4), 3 (3/4) o 4 (4/4). */
  compas: 2 | 3 | 4;
  notas: Figura[];
  /** La altura de cada nota en el pentagrama (0 = primera línea, abajo; 8 = quinta línea). Sin esto, se inventa. */
  alturas?: number[];
}

/** Corcheas que caben en un compás. */
export const largo = (d: CompasDef) => d.compas * 2;
export const total = (d: CompasDef) => d.notas.reduce((a, f) => a + VALOR[f], 0);

/** Dónde van las barras: los índices de las figuras después de las cuales se cierra un compás (sin la del final).
 *  null si alguna figura queda partida entre dos compases. */
export function barrasDe(d: CompasDef): number[] | null {
  const L = largo(d), out: number[] = [];
  let s = 0;
  for (const [i, f] of d.notas.entries()) {
    const antes = s;
    s += VALOR[f];
    if (Math.floor(antes / L) !== Math.floor((s - 1) / L)) return null;
    if (s % L === 0 && i < d.notas.length - 1) out.push(i);
  }
  return out;
}

/** Corcheas que suma cada compás, según dónde se pusieron las barras. */
export function sumas(d: CompasDef, barras: Set<number>): number[] {
  const out: number[] = [];
  let s = 0;
  d.notas.forEach((f, i) => { s += VALOR[f]; if (barras.has(i) || i === d.notas.length - 1) { out.push(s); s = 0; } });
  return out;
}

/** Lo que le falta al último compás, en corcheas ('falta'). */
export const falta = (d: CompasDef) => largo(d) - (total(d) % largo(d));

/** La figura que completa el último compás ('falta'). */
export const figuraQueFalta = (d: CompasDef) => NOTAS.find((f) => VALOR[f] === falta(d));

/** Cuántos compases ocupa ('cuantos'). */
export const cuantos = (d: CompasDef) => total(d) / largo(d);

/** Corcheas dichas en tiempos: 4 → «2», 3 → «1 y medio», 1 → «medio». */
export function tiempos(n: number): string {
  const e = Math.floor(n / 2);
  return n % 2 ? (e ? `${e} y medio` : 'medio') : String(e);
}

/** La cuenta en voz alta de cada figura (1, y, 2, y…): dónde empieza dentro de su compás. */
export function cuenta(d: CompasDef): string[] {
  const L = largo(d);
  let s = 0;
  return d.notas.map((f) => { const p = s % L; s += VALOR[f]; return p % 2 ? 'y' : String(p / 2 + 1); });
}

/** Alturas por defecto: una melodía que sube y baja. */
export const alturaDe = (d: CompasDef, i: number) => d.alturas?.[i] ?? [4, 5, 6, 5, 4, 3, 2, 3, 4, 6, 7, 6][i % 12];

/** Errores de un reto de compás. */
export function checkCompas(d: CompasDef): string[] {
  const err: string[] = [];
  if (!['barras', 'falta', 'cuantos'].includes(d.modo)) return [`modo ${d.modo} no existe`];
  if (![2, 3, 4].includes(d.compas)) err.push('compas: 2, 3 o 4');
  if (!Array.isArray(d.notas) || d.notas.length < 2 || d.notas.length > 16) return [...err, 'notas: de 2 a 16'];
  const bad = d.notas.filter((f) => !(f in VALOR));
  if (bad.length) return [...err, `figuras que no existen: ${bad.join(', ')}`];
  if (d.alturas && (d.alturas.length !== d.notas.length || d.alturas.some((a) => !Number.isInteger(a) || a < 0 || a > 8))) err.push('alturas: una por nota, de 0 a 8');
  if (esSilencio(d.notas[0]) && esSilencio(d.notas[d.notas.length - 1]) && d.notas.every(esSilencio)) err.push('no puede ser todo silencio');
  if (barrasDe(d) === null) err.push('una figura queda partida entre dos compases');
  const L = largo(d), T = total(d);
  if (d.modo === 'falta') {
    const f = falta(d);
    if (T % L === 0) err.push('falta: el último compás ya está lleno');
    else if (!figuraQueFalta(d)) err.push(`falta: lo que falta (${f} corcheas) no es una sola figura`);
    if (Math.ceil(T / L) > 5) err.push('falta: hasta 5 compases');
  } else {
    if (T % L !== 0) err.push(`${d.modo}: el último compás no se llena (${T} corcheas en compases de ${L})`);
    else if (T / L < 2 || T / L > 6) err.push(`${d.modo}: de 2 a 6 compases`);
  }
  return err;
}
