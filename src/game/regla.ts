// La regla y el compás (Matemáticas, con Euclides en Alejandría, hacia 300 a. C.). En los Elementos, Euclides parte
// de unas pocas definiciones, postulados y nociones comunes, y de ahí demuestra todo lo demás, paso a paso. Tres modos:
// 'figura': halla lo que falta en una figura. Los ángulos de un triángulo suman dos rectos, 180° (I.32); el ángulo
//   exterior vale lo que los dos interiores de enfrente (I.32); los ángulos de un lado de una recta suman 180° (I.13);
//   dos rectas que se cortan dejan ángulos opuestos iguales (I.15); una recta que corta dos paralelas forma ángulos
//   alternos iguales (I.29); en el isósceles, los ángulos de la base son iguales (I.5); y en el triángulo rectángulo,
//   el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos (I.47).
// 'mcd': el algoritmo de Euclides (VII.2). Para hallar la medida común más grande de dos números, se quita el menor
//   del mayor tantas veces como se pueda y se sigue con el resto, hasta que la división sea exacta. El jugador escribe
//   el resto de cada paso; el último divisor es el máximo común divisor.
// 'pasos': una demostración. Cada afirmación tiene su razón (un postulado, una definición, una noción común o algo ya
//   demostrado); el jugador elige la razón de cada paso.
// Sirve en cualquier campo: en matemáticas (geometría, divisibilidad), en programación (el algoritmo de Euclides es
// de los más antiguos que se siguen usando) y en cualquier argumento: cada afirmación tiene que apoyarse en algo.

export type Figura = 'triangulo' | 'exterior' | 'isosceles' | 'rectangulo' | 'llano' | 'cruce' | 'paralelas' | 'hipotenusa' | 'cateto';

export interface ReglaDef {
  modo: 'figura' | 'mcd' | 'pasos';
  /** 'figura': qué figura y sus datos (en grados o en unidades de largo):
   *  triangulo [A, B] → C · exterior [A, B] → el exterior de C · isosceles [vértice] → cada ángulo de la base ·
   *  rectangulo [A] → el otro agudo · llano [A] → el de al lado · cruce [A] → el opuesto · paralelas [A] → el alterno ·
   *  hipotenusa [cateto, cateto] → hipotenusa · cateto [hipotenusa, cateto] → el otro cateto. */
  figura?: Figura;
  datos?: number[];
  /** 'mcd': los dos números (a > b). */
  a?: number;
  b?: number;
  /** 'pasos': las afirmaciones con el índice de su razón en `razones`. */
  pasos?: [string, number][];
  razones?: string[];
  /** De qué proposición se trata (se muestra arriba), p. ej. «Elementos I.1». */
  titulo?: string;
}

/** Lo que pide cada figura, en palabras. */
export const PIDE_FIGURA: Record<Figura, string> = {
  triangulo: 'el tercer ángulo', exterior: 'el ángulo exterior', isosceles: 'un ángulo de la base', rectangulo: 'el otro ángulo agudo',
  llano: 'el ángulo de al lado', cruce: 'el ángulo opuesto', paralelas: 'el ángulo alterno', hipotenusa: 'la hipotenusa', cateto: 'el otro cateto',
};
export const esLargo = (f: Figura) => f === 'hipotenusa' || f === 'cateto';

/** La incógnita de 'figura'. */
export function incognita(d: ReglaDef): number {
  const [x, y] = d.datos ?? [];
  switch (d.figura) {
    case 'triangulo': return 180 - x - y;
    case 'exterior': return x + y;
    case 'isosceles': return (180 - x) / 2;
    case 'rectangulo': return 90 - x;
    case 'llano': return 180 - x;
    case 'cruce': case 'paralelas': return x;
    case 'hipotenusa': return Math.sqrt(x * x + y * y);
    case 'cateto': return Math.sqrt(x * x - y * y);
    default: return NaN;
  }
}

/** Los pasos del algoritmo de Euclides: [mayor, menor, resto], hasta que el resto es 0. */
export function pasosMcd(a: number, b: number): [number, number, number][] {
  const out: [number, number, number][] = [];
  while (b > 0 && out.length < 20) { out.push([a, b, a % b]); [a, b] = [b, a % b]; }
  return out;
}
export const mcd = (a: number, b: number) => { const p = pasosMcd(a, b); return p.length ? p[p.length - 1][1] : a; };

/** Los tres ángulos (en grados) del triángulo que se dibuja para la figura: [izquierda, derecha, arriba]. */
export function angulosDibujo(d: ReglaDef): [number, number, number] {
  const [x, y] = d.datos ?? [];
  if (d.figura === 'triangulo') return [x, y, 180 - x - y];
  // En el exterior, los dos ángulos dados son el de la izquierda y el de arriba; el exterior está a la derecha
  if (d.figura === 'exterior') return [x, 180 - x - y, y];
  if (d.figura === 'isosceles') return [(180 - x) / 2, (180 - x) / 2, x];
  if (d.figura === 'rectangulo') return [x, 90, 90 - x];
  // Catetos: el de abajo y el de la derecha. En 'cateto' se dan la hipotenusa y el de abajo.
  if (d.figura === 'hipotenusa') { const a = (Math.atan(y / x) * 180) / Math.PI; return [a, 90, 90 - a]; }
  if (d.figura === 'cateto') { const a = (Math.acos(y / x) * 180) / Math.PI; return [a, 90, 90 - a]; }
  return [60, 60, 60];
}

const entero = (n: unknown) => typeof n === 'number' && Number.isInteger(n);

export function checkRegla(d: ReglaDef): string[] {
  const e: string[] = [];
  const largo = (s: string, w: string, max: number) => { if (!s.trim()) e.push(`regla: ${w} vacío`); else if (s.length > max) e.push(`regla: «${s.slice(0, 20)}…» es muy largo (máx. ${max})`); };
  if (d.modo === 'figura') {
    const f = d.figura, x = d.datos ?? [];
    if (!f || !(f in PIDE_FIGURA)) return ['regla figura: figura desconocida'];
    const n = f === 'triangulo' || f === 'exterior' || esLargo(f) ? 2 : 1;
    if (x.length !== n || !x.every((v) => entero(v) && v > 0)) return [`regla figura: ${f} necesita ${n} dato${n > 1 ? 's' : ''} enteros y positivos`];
    const r = incognita(d);
    if (!Number.isInteger(r) || r <= 0) e.push(`regla figura: la respuesta (${r}) tiene que ser un entero positivo`);
    if (!esLargo(f)) {
      if (f === 'triangulo' || f === 'exterior') { if (x[0] + x[1] >= 180) e.push('regla figura: dos ángulos de un triángulo suman menos de 180'); }
      else if (f === 'rectangulo' && x[0] >= 90) e.push('regla figura: un ángulo agudo es menor de 90');
      else if (x[0] >= 180) e.push('regla figura: el ángulo tiene que ser menor de 180');
      // Que el triángulo se pueda dibujar sin quedar aplastado
      if (f !== 'llano' && f !== 'cruce' && f !== 'paralelas' && angulosDibujo(d).some((a) => a < 15)) e.push('regla figura: un ángulo queda de menos de 15° y el dibujo sale aplastado');
    } else if (f === 'cateto' && x[1] >= x[0]) e.push('regla figura: la hipotenusa es el lado más largo');
    if (r > 999) e.push('regla figura: la respuesta tiene que tener 3 cifras o menos');
    return e;
  }
  if (d.modo === 'mcd') {
    if (!entero(d.a) || !entero(d.b) || d.b! <= 0 || d.a! <= d.b!) return ['regla mcd: a y b enteros, con a > b > 0'];
    if (d.a! > 999) e.push('regla mcd: a tiene que tener 3 cifras o menos');
    const p = pasosMcd(d.a!, d.b!);
    if (p.length < 2 || p.length > 5) e.push(`regla mcd: el algoritmo tiene que tener de 2 a 5 pasos (tiene ${p.length})`);
    return e;
  }
  if (d.modo === 'pasos') {
    const p = d.pasos ?? [], r = d.razones ?? [];
    if (p.length < 3 || p.length > 6) e.push('regla pasos: de 3 a 6 pasos');
    if (r.length < 2 || r.length > 5) e.push('regla pasos: de 2 a 5 razones');
    for (const [a, k] of p) { largo(a, 'paso', 70); if (!entero(k) || k < 0 || k >= r.length) e.push(`regla pasos: razón ${k} fuera de la lista`); }
    r.forEach((x) => largo(x, 'razón', 60));
    if (new Set(r).size !== r.length) e.push('regla pasos: razones repetidas');
    if (new Set(p.map((x) => x[1])).size < 2) e.push('regla pasos: usa al menos dos razones distintas');
    return e;
  }
  return ['regla: modo desconocido'];
}
