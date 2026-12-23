// El papel picado (Arte, con Frida Kahlo en Coyoacán, 1938). La simetría está en todo el arte popular mexicano que
// Frida juntaba y pintaba: el papel picado que se dobla y se corta, los bordados, los cántaros, los alebrijes. Y está en
// sus cuadros, que muchas veces la ponen a ella en el centro, de frente, con todo repartido a los lados como en un
// espejo. Tres modos: completar la otra mitad de un dibujo como en un espejo ('espejo'), decir qué ejes de simetría tiene
// una figura ('ejes') y adivinar cómo queda un papel doblado y recortado cuando se abre ('doblar'). Sirve en cualquier
// campo: en matemática (reflexiones), en biología (el cuerpo de una mariposa, una flor), en química (las moléculas) y en
// programación (invertir una lista, recorrer una matriz al revés).

/** Un eje: 'v' (vertical, de arriba abajo por el medio), 'h' (horizontal), 'd1' (la diagonal \) y 'd2' (la diagonal /). */
export type Eje = 'v' | 'h' | 'd1' | 'd2';

export interface SimetriaDef {
  /**
   * 'espejo': `figura` es el dibujo entero; se ve solo la parte de un lado de los `ejes` ('v' y/o 'h') y hay que pintar
   * el resto. 'ejes': `figura` es cuadrada; hay que marcar todos sus ejes de simetría. 'doblar': `figura` es el papel
   * doblado con sus cortes ('#' es papel, '.' es lo que se cortó); se dobló por su borde derecho ('v') y/o por el de
   * abajo ('h'); hay que elegir cómo queda abierto.
   */
  modo: 'espejo' | 'ejes' | 'doblar';
  figura: string[];
  ejes?: ('v' | 'h')[];
  /** Para el texto: qué es (un papel picado, un bordado, una mariposa…). */
  que?: string;
}

export type Grid = boolean[][];

export const parse = (rows: string[]): Grid => rows.map((r) => [...r].map((c) => c === '#'));
export const show = (g: Grid): string[] => g.map((r) => r.map((c) => (c ? '#' : '.')).join(''));
const flipH = (g: Grid): Grid => g.map((r) => [...r].reverse()); // espejo con eje vertical
const flipV = (g: Grid): Grid => [...g].reverse().map((r) => [...r]); // espejo con eje horizontal
const transpose = (g: Grid): Grid => g[0].map((_, x) => g.map((r) => r[x]));
const same = (a: Grid, b: Grid) => a.length === b.length && a.every((r, z) => r.length === b[z].length && r.every((c, x) => c === b[z][x]));

/** Si la figura es igual a sí misma reflejada en ese eje. */
export function tieneEje(g: Grid, e: Eje): boolean {
  if (e === 'v') return same(g, flipH(g));
  if (e === 'h') return same(g, flipV(g));
  if (g.length !== g[0].length) return false;
  if (e === 'd1') return same(g, transpose(g));
  return same(g, flipH(flipV(transpose(g)))); // d2: la anti-transpuesta
}

export const EJES: Eje[] = ['v', 'h', 'd1', 'd2'];
export const ejesDe = (d: SimetriaDef): Eje[] => EJES.filter((e) => tieneEje(parse(d.figura), e));

/** 'espejo': las casillas que se muestran (las del lado que se ve). */
export function visible(d: SimetriaDef, x: number, z: number): boolean {
  const H = d.figura.length, W = d.figura[0].length, ej = d.ejes ?? ['v'];
  return (!ej.includes('v') || x < Math.ceil(W / 2)) && (!ej.includes('h') || z < Math.ceil(H / 2));
}

/** 'doblar': abrir el papel. Doblado por la derecha, lo de la derecha es el espejo; doblado por abajo, igual hacia abajo. */
export function abrir(piece: Grid, ejes: ('v' | 'h')[]): Grid {
  let g = piece.map((r) => [...r]);
  if (ejes.includes('v')) g = g.map((r) => [...r, ...[...r].reverse()]);
  if (ejes.includes('h')) g = [...g, ...[...g].reverse()].map((r) => [...r]);
  return g;
}

/** 'doblar': las opciones (la buena primero) y sus nombres, para mezclar. Las malas: copiar sin reflejar y girar. */
export function opcionesDoblar(d: SimetriaDef): { grid: Grid; bien: boolean; por: string }[] {
  const p = parse(d.figura), ej = d.ejes ?? ['v'];
  const copia = (g: Grid): Grid => {
    let r = g.map((row) => [...row]);
    if (ej.includes('v')) r = r.map((row) => [...row, ...row]);
    if (ej.includes('h')) r = [...r, ...r].map((row) => [...row]);
    return r;
  };
  const girada = (g: Grid): Grid => {
    let r = g.map((row) => [...row]);
    if (ej.includes('v')) r = r.map((row, z) => [...row, ...[...g[g.length - 1 - z]].reverse()]);
    if (ej.includes('h')) { const top = r; r = [...top, ...flipH(flipV(top))]; }
    return r;
  };
  const cand = [
    { grid: abrir(p, ej), bien: true, por: '' },
    { grid: copia(p), bien: false, por: 'Así se copió al lado sin reflejar: al doblar, el corte queda como en un espejo.' },
    { grid: girada(p), bien: false, por: 'Así quedó girado, como si se diera vuelta el papel: el doblez refleja, no gira.' },
  ];
  if (ej.length === 2) cand.push({ grid: [...abrir(p, ['v']), ...abrir(p, ['v'])], bien: false, por: 'Se reflejó por un doblez, pero por el otro se copió: hay que reflejar en los dos.' });
  const out: typeof cand = [];
  for (const c of cand) if (!out.some((o) => same(o.grid, c.grid))) out.push(c);
  return out;
}

/** Errores de un reto de papel picado. */
export function checkSimetria(d: SimetriaDef): string[] {
  const err: string[] = [];
  if (!['espejo', 'ejes', 'doblar'].includes(d.modo)) return [`modo ${d.modo} no existe`];
  const f = d.figura ?? [];
  if (!f.length || f.some((r) => r.length !== f[0].length)) return ['figura: filas del mismo largo'];
  if (f.some((r) => /[^#.]/.test(r))) err.push('figura: solo # y .');
  const H = f.length, W = f[0].length, g = parse(f), n = g.flat().filter(Boolean).length;
  if (n === 0 || n === H * W) err.push('figura: ni vacía ni llena');
  if (d.ejes && (d.ejes.some((e) => e !== 'v' && e !== 'h') || new Set(d.ejes).size !== d.ejes.length || !d.ejes.length)) err.push("ejes: 'v' y/o 'h'");
  if (d.modo === 'espejo') {
    if (H < 3 || W < 3 || H > 12 || W > 12) err.push('espejo: de 3x3 a 12x12');
    for (const e of d.ejes ?? ['v']) if (!tieneEje(g, e)) err.push(`espejo: la figura no es simétrica en ${e}`);
    let oculto = 0;
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) if (!visible(d, x, z) && g[z][x]) oculto++;
    if (oculto < 2) err.push('espejo: hay que pintar al menos dos casillas');
  } else if (d.modo === 'ejes') {
    if (H !== W || H < 3 || H > 9) err.push('ejes: cuadrada, de 3 a 9');
    if (d.ejes) err.push('ejes no lleva ejes');
  } else {
    if (H < 2 || W < 2 || H > 6 || W > 6) err.push('doblar: el papel doblado de 2x2 a 6x6');
    if (opcionesDoblar(d).length < 3) err.push('doblar: el corte es tan simétrico que las opciones salen iguales');
  }
  return err;
}
