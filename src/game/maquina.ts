// La máquina analítica (Computación, con Ada Lovelace en Londres, 1843). La máquina que diseñó Babbage tenía un
// Almacén (la memoria: columnas de ruedas con números, las variables V1, V2…) y un Molino (donde se hacen las cuentas).
// El programa venía en tarjetas perforadas, como las del telar de Jacquard: cada tarjeta de operación toma dos
// variables del Almacén, las opera en el Molino y guarda el resultado en otra variable (lo que había ahí se pierde).
// En la Nota G, Ada armó con esas tarjetas el cálculo de los números de Bernoulli y vio que un grupo de tarjetas se
// podía repetir: un ciclo. Tres modos:
// 'ejecutar': seguir las tarjetas una por una y decir cuánto queda en una variable.
// 'completar': falta una tarjeta; elegir cuál hace que la variable pedida termine con la `meta`.
// 'repetir': un grupo de tarjetas (`ciclo`) se repite `veces` veces; decir cuánto queda al final.
// Sirve en cualquier campo: en programación (variables, asignación, bucles, seguir un programa a mano), en
// matemáticas (orden de las operaciones, sucesiones) y en ciencia (seguir un procedimiento paso a paso).

export type Op = '+' | '-' | '×' | '÷';
/** Una tarjeta de operación: [operación, variable A, variable B, variable donde se guarda] (variables desde 1). */
export type Carta = [Op, number, number, number];

export interface MaquinaDef {
  modo: 'ejecutar' | 'completar' | 'repetir';
  /** Valores iniciales del Almacén: V1, V2… (0 = vacía). */
  vars: number[];
  cartas: Carta[];
  /** La variable cuyo valor final se pide (o en la que tiene que quedar la meta). */
  pide: number;
  /** 'repetir': las tarjetas que se repiten, [primera, última] (desde 0), y cuántas veces. */
  ciclo?: [number, number];
  veces?: number;
  /** 'completar': qué tarjeta falta (desde 0), las cuatro que se pueden poner y lo que tiene que quedar. */
  falta?: number;
  opciones?: Carta[];
  meta?: number;
}

export const textoCarta = ([op, a, b, d]: Carta) => `V${a} ${op} V${b} → V${d}`;

const aplicar = (v: number[], [op, a, b, d]: Carta): string | null => {
  const x = v[a - 1], y = v[b - 1];
  let r: number;
  if (op === '+') r = x + y; else if (op === '-') r = x - y; else if (op === '×') r = x * y;
  else { if (y === 0) return 'divide entre cero'; if (x % y !== 0) return `${x} ÷ ${y} no es exacta`; r = x / y; }
  if (Math.abs(r) > 999999) return 'el número se pasa de seis cifras';
  v[d - 1] = r;
  return null;
};

/** El orden en que se usan las tarjetas (con el ciclo repetido). */
export function secuencia(d: MaquinaDef, cartas = d.cartas): Carta[] {
  if (d.modo !== 'repetir' || !d.ciclo) return cartas;
  const [i, j] = d.ciclo, out: Carta[] = cartas.slice(0, i);
  for (let k = 0; k < (d.veces ?? 1); k++) out.push(...cartas.slice(i, j + 1));
  return out.concat(cartas.slice(j + 1));
}

/** Corre el programa: los valores del Almacén después de cada tarjeta, o el error que encontró. */
export function correr(d: MaquinaDef, cartas = d.cartas): { pasos: number[][]; error?: string } {
  const v = [...d.vars], pasos: number[][] = [];
  for (const c of secuencia(d, cartas)) {
    const e = aplicar(v, c);
    if (e) return { pasos, error: e };
    pasos.push([...v]);
  }
  return { pasos };
}

export function valorFinal(d: MaquinaDef, cartas = d.cartas): number | null {
  const r = correr(d, cartas);
  if (r.error) return null;
  return (r.pasos.at(-1) ?? d.vars)[d.pide - 1];
}

/** 'completar': el programa con la opción `k` puesta en el hueco. */
export const conOpcion = (d: MaquinaDef, k: number): Carta[] => d.cartas.map((c, i) => (i === d.falta ? d.opciones![k] : c));
export const opcionCorrecta = (d: MaquinaDef) => d.opciones!.findIndex((_, k) => valorFinal(d, conOpcion(d, k)) === d.meta);

export function checkMaquina(d: MaquinaDef): string[] {
  const e: string[] = [], n = d.vars?.length ?? 0;
  if (!['ejecutar', 'completar', 'repetir'].includes(d.modo)) return ['maquina: modo desconocido'];
  if (n < 2 || n > 6) e.push('maquina: el Almacén tiene de 2 a 6 variables');
  if (!d.vars.every((x) => Number.isInteger(x) && x >= 0)) e.push('maquina: los valores iniciales son enteros sin signo');
  if (!d.cartas?.length || d.cartas.length > 7) e.push('maquina: de 1 a 7 tarjetas');
  const okCarta = (c: Carta) => ['+', '-', '×', '÷'].includes(c[0]) && ([c[1], c[2], c[3]] as number[]).every((i) => Number.isInteger(i) && i >= 1 && i <= n);
  for (const c of d.cartas ?? []) if (!okCarta(c)) e.push(`maquina: tarjeta mal hecha ${JSON.stringify(c)}`);
  if (!Number.isInteger(d.pide) || d.pide < 1 || d.pide > n) e.push('maquina: pide tiene que ser una variable del Almacén');
  if (e.length) return e;
  if (d.modo === 'repetir') {
    if (!d.ciclo || d.ciclo[0] < 0 || d.ciclo[1] < d.ciclo[0] || d.ciclo[1] >= d.cartas.length) e.push('maquina repetir: ciclo fuera de las tarjetas');
    if (!Number.isInteger(d.veces) || d.veces! < 2 || d.veces! > 12) e.push('maquina repetir: veces de 2 a 12');
    if (e.length) return e;
  }
  if (d.modo === 'completar') {
    if (!Number.isInteger(d.falta) || d.falta! < 0 || d.falta! >= d.cartas.length) return ['maquina completar: falta fuera de las tarjetas'];
    if (d.opciones?.length !== 4) return ['maquina completar: tiene que haber cuatro opciones'];
    for (const c of d.opciones) if (!okCarta(c)) return [`maquina completar: opción mal hecha ${JSON.stringify(c)}`];
    if (new Set(d.opciones.map(textoCarta)).size !== 4) e.push('maquina completar: las opciones se repiten');
    if (!Number.isInteger(d.meta)) e.push('maquina completar: falta la meta');
    const buenas = d.opciones.filter((_, k) => valorFinal(d, conOpcion(d, k)) === d.meta).length;
    if (buenas !== 1) e.push(`maquina completar: ${buenas} opciones llegan a la meta (tiene que ser una)`);
    return e;
  }
  const r = correr(d);
  if (r.error) return [`maquina: ${r.error}`];
  const fin = valorFinal(d)!;
  if (fin < 0) e.push(`maquina: el resultado (${fin}) no puede ser negativo`);
  return e;
}
