// El quipu (Historia, con Pachacútec en el Cusco, 1450). Los incas no usaban escritura de letras: llevaban la
// cuenta de las cosechas, las llamas, los tributos y la gente con quipus, cuerdas de colores con nudos. Cada cuerda
// colgante guarda un número en base diez: arriba, cerca de la cuerda principal, los millares; más abajo, las
// centenas y las decenas, con nudos simples; y al final las unidades, con un nudo largo de tantas vueltas como el
// número (el 1 es un nudo en ocho). Un espacio sin nudos es un cero. Una cuerda de arriba podía guardar la suma de
// las demás. El jugador lee una cuerda, anuda un número o anuda la cuerda que suma. Sirve para cualquier campo donde
// se cuente o se enseñe el valor posicional (matemáticas, historia, programación).

/** Las posiciones, de arriba (cerca de la cuerda principal) hacia abajo. */
export const POSICIONES = ['millares', 'centenas', 'decenas', 'unidades'] as const;
export const MAX = 9999;

export interface QuipuDef {
  /**
   * 'leer': se ve una cuerda anudada y se dice qué número guarda; 'anudar': se anuda la cuerda con el número dado;
   * 'sumar': se leen las cuerdas colgantes y se anuda la cuerda de arriba con la suma de todas.
   */
  modo: 'leer' | 'anudar' | 'sumar';
  /** 'leer' y 'anudar': el número. */
  n?: number;
  /** 'sumar': los números de las cuerdas colgantes (de 2 a 4). */
  cuerdas?: number[];
  /** Qué se cuenta (llamas, costales de maíz…), para el dibujo y el texto. */
  que?: string;
}

/** El número que hay que lograr. */
export const answerOf = (d: QuipuDef) => d.modo === 'sumar' ? (d.cuerdas ?? []).reduce((a, b) => a + b, 0) : d.n ?? 0;

/** Los nudos de cada posición (de millares a unidades) para un número. */
export const nudos = (n: number): number[] => [Math.floor(n / 1000) % 10, Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10];
/** El número que guardan unos nudos. */
export const valor = (k: number[]) => k[0] * 1000 + k[1] * 100 + k[2] * 10 + k[3];
/** Cuántas posiciones mostrar: tres, o cuatro si algún número llega a los millares. */
export const posicionesDe = (d: QuipuDef) => Math.max(answerOf(d), ...(d.cuerdas ?? []), d.n ?? 0) >= 1000 ? 4 : 3;

/** Errores de un reto de quipu. */
export function checkQuipu(d: QuipuDef): string[] {
  const err: string[] = [];
  const ok = (n: unknown) => Number.isInteger(n) && (n as number) >= 1 && (n as number) <= MAX;
  if (d.modo === 'leer' || d.modo === 'anudar') {
    if (!ok(d.n)) err.push(`número fuera de 1..${MAX}`);
    if (d.cuerdas) err.push(`${d.modo} no lleva cuerdas`);
  } else if (d.modo === 'sumar') {
    const c = d.cuerdas ?? [];
    if (c.length < 2 || c.length > 4) err.push('hacen falta de 2 a 4 cuerdas');
    if (c.some((n) => !ok(n))) err.push(`una cuerda fuera de 1..${MAX}`);
    if (answerOf(d) > MAX) err.push(`la suma pasa de ${MAX}`);
    if (d.n !== undefined) err.push('sumar no lleva n');
  } else err.push(`modo ${d.modo} no existe`);
  return err;
}
