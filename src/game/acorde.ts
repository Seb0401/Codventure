// El acorde (Arte, con Mozart en Praga, 1787). En el teclado, de una tecla a la siguiente (blanca o negra) hay un
// semitono, y doce semitonos hacen una octava: la nota vuelve a llamarse igual, pero más aguda. La distancia entre
// dos notas es un intervalo, y se nombra por dos cosas: cuántas letras abarca (de Do a Mi: Do, Re, Mi, una tercera) y
// cuántos semitonos mide (de Do a Mi hay cuatro: tercera mayor; de Re a Fa, tres: tercera menor). Un acorde de tres
// notas apiladas de tercera en tercera es una tríada: mayor si abajo va la tercera mayor (4 + 3 semitonos), menor si
// va la menor (3 + 4), disminuida con dos menores (3 + 3) y aumentada con dos mayores (4 + 4). El jugador nombra un
// intervalo, arma una tríada tocando las teclas o reconoce de qué tipo es. Sirve en cualquier campo donde se cuentan
// distancias que dan la vuelta (la aritmética del reloj: doce semitonos, como doce horas), y en física: la octava es
// una cuerda que vibra el doble de rápido, y la quinta, una que vibra 3 veces por cada 2.

export type TipoTriada = 'mayor' | 'menor' | 'disminuido' | 'aumentado';

export interface AcordeDef {
  /**
   * 'intervalo': dos notas; ¿qué intervalo forman? 'construir': tocar las tres notas de la tríada de `raiz` y `tipo`.
   * 'reconocer': tres notas apiladas en terceras; ¿qué tipo de tríada es?
   */
  modo: 'intervalo' | 'construir' | 'reconocer';
  /** Las notas, de la más grave a la más aguda: «Do», «Fa#», «Sib»… ('intervalo': dos; 'reconocer': tres). */
  notas?: string[];
  raiz?: string;
  tipo?: TipoTriada;
  /** De dónde salen las notas (una obra), si salen de alguna. */
  obra?: string;
}

export const LETRAS = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'] as const;
const BASE = [0, 2, 4, 5, 7, 9, 11];
const NUMERO = ['', 'unísono', 'segunda', 'tercera', 'cuarta', 'quinta', 'sexta', 'séptima', 'octava'];

/** Los intervalos que se nombran en el juego, por semitonos (del 1 al 12). */
export const INTERVALOS: Record<number, string> = {
  1: 'segunda menor', 2: 'segunda mayor', 3: 'tercera menor', 4: 'tercera mayor', 5: 'cuarta justa', 6: 'tritono',
  7: 'quinta justa', 8: 'sexta menor', 9: 'sexta mayor', 10: 'séptima menor', 11: 'séptima mayor', 12: 'octava',
};

/** Los semitonos de cada tríada: de la raíz a la tercera y de la tercera a la quinta. */
export const PASOS: Record<TipoTriada, [number, number]> = { mayor: [4, 3], menor: [3, 4], disminuido: [3, 3], aumentado: [4, 4] };
export const TIPOS: TipoTriada[] = ['mayor', 'menor', 'disminuido', 'aumentado'];

/** Lee una nota: su letra (0 = Do … 6 = Si) y su clase de altura (0 = Do … 11 = Si). */
export function nota(n: string): { letra: number; pc: number } | null {
  const m = /^(Do|Re|Mi|Fa|Sol|La|Si)(#|b)?$/.exec(n);
  if (!m) return null;
  const letra = (LETRAS as readonly string[]).indexOf(m[1]);
  return { letra, pc: (BASE[letra] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12) % 12 };
}

/** Cómo se escribe una nota en pantalla: con ♯ y ♭. */
export const bonita = (n: string) => n.replace('#', '♯').replace(/b$/, '♭');

/** Lugar de cada nota en el teclado (0 = el primer Do), cada una por encima de la anterior. */
export function posiciones(notas: string[]): number[] {
  const out: number[] = [];
  for (const n of notas) {
    const pc = nota(n)!.pc;
    if (!out.length) out.push(pc);
    else { const prev = out[out.length - 1]; out.push(prev + (((pc - prev) % 12 + 12) % 12 || 12)); }
  }
  return out;
}

/** La frecuencia de una tecla: el Do central y un semitono más arriba por tecla. */
export const hz = (pos: number) => 261.63 * 2 ** (pos / 12);

/** Las teclas negras (por su lugar dentro de la octava). */
export const negra = (pos: number) => [1, 3, 6, 8, 10].includes(((pos % 12) + 12) % 12);

/** El intervalo entre dos notas: semitonos, cuántas letras abarca y su nombre. */
export function intervalo(a: string, b: string) {
  const na = nota(a)!, nb = nota(b)!;
  const [pa, pb] = posiciones([a, b]);
  const semis = pb - pa;
  let num = ((nb.letra - na.letra + 7) % 7) + 1;
  if (num === 1 && semis === 12) num = 8;
  return { semis, numero: num, nombre: INTERVALOS[semis] ?? '', letras: NUMERO[num] };
}

/** ¿El nombre del intervalo cuadra con las letras? (de Do a Re♯ hay 3 semitonos, pero es una segunda, no una tercera). */
function bienEscrito(semis: number, num: number) {
  const ok: Record<number, number[]> = { 2: [1, 2], 3: [3, 4], 4: [5, 6], 5: [6, 7], 6: [8, 9], 7: [10, 11], 8: [12] };
  return (ok[num] ?? []).includes(semis);
}

/** Las tres notas escritas de una tríada (raíz, tercera y quinta), o null si haría falta un doble sostenido o bemol. */
export function triada(raiz: string, tipo: TipoTriada): string[] | null {
  const r = nota(raiz);
  if (!r) return null;
  const [a, b] = PASOS[tipo];
  const out = [raiz];
  for (const [k, s] of [[2, a], [4, a + b]] as const) {
    const L = (r.letra + k) % 7, want = (r.pc + s) % 12;
    let d = (want - BASE[L] + 12) % 12;
    if (d > 6) d -= 12;
    if (Math.abs(d) > 1) return null;
    out.push(LETRAS[L] + (d === 1 ? '#' : d === -1 ? 'b' : ''));
  }
  return out;
}

/** El tipo de una tríada escrita en terceras, o null si no es ninguna de las cuatro. */
export function tipoDe(notas: string[]): TipoTriada | null {
  if (notas.length !== 3) return null;
  const p = posiciones(notas);
  const s: [number, number] = [p[1] - p[0], p[2] - p[1]];
  return TIPOS.find((t) => PASOS[t][0] === s[0] && PASOS[t][1] === s[1]) ?? null;
}

/** Las teclas que hay que tocar para la tríada, desde la raíz (dentro de las dos octavas del teclado). */
export function teclasTriada(raiz: string, tipo: TipoTriada): number[] {
  const r = nota(raiz)!.pc, [a, b] = PASOS[tipo];
  return [r, r + a, r + a + b];
}

/** ¿Las teclas tocadas forman la tríada? Vale en cualquier octava: cuenta qué notas suenan, no dónde. */
export function esTriada(teclas: number[], raiz: string, tipo: TipoTriada) {
  const want = new Set(teclasTriada(raiz, tipo).map((p) => p % 12));
  const got = new Set(teclas.map((p) => ((p % 12) + 12) % 12));
  return teclas.length === 3 && got.size === 3 && [...want].every((p) => got.has(p));
}

/** Cuatro nombres para elegir en 'intervalo': el correcto y los que miden uno o dos semitonos más o menos. */
export function opcionesIntervalo(semis: number): string[] {
  const near = [semis, semis - 1, semis + 1, semis - 2, semis + 2, semis + 3, semis - 3].filter((s) => s >= 1 && s <= 12);
  return near.slice(0, 4).sort((a, b) => a - b).map((s) => INTERVALOS[s]);
}

/** Errores del reto (los usa validate). */
export function checkAcorde(d: AcordeDef): string[] {
  const e: string[] = [];
  const ns = d.notas ?? [];
  for (const n of [...ns, ...(d.raiz ? [d.raiz] : [])]) if (!nota(n)) e.push(`nota desconocida: «${n}»`);
  if (e.length) return e;
  if (d.modo === 'intervalo') {
    if (ns.length !== 2) return ['intervalo: dos notas'];
    const iv = intervalo(ns[0], ns[1]);
    if (!iv.nombre) e.push('intervalo: de 1 a 12 semitonos');
    else if (!bienEscrito(iv.semis, iv.numero)) e.push(`intervalo: ${ns.join('-')} mide ${iv.semis} semitonos pero es una ${iv.letras}; escríbelo con otras letras`);
    if (posiciones(ns)[1] > 24) e.push('intervalo: no cabe en el teclado');
  } else if (d.modo === 'construir') {
    if (!d.raiz || !d.tipo) return ['construir: falta raiz o tipo'];
    if (ns.length) e.push('construir: sin notas (las toca el jugador)');
    if (!triada(d.raiz, d.tipo)) e.push(`construir: ${d.raiz} ${d.tipo} necesita dobles alteraciones`);
  } else {
    if (ns.length !== 3) return ['reconocer: tres notas'];
    const L = ns.map((n) => nota(n)!.letra);
    if ((L[1] - L[0] + 7) % 7 !== 2 || (L[2] - L[1] + 7) % 7 !== 2) e.push('reconocer: las notas tienen que ir de tercera en tercera');
    const t = tipoDe(ns);
    if (!t) e.push(`reconocer: ${ns.join('-')} no es ninguna de las cuatro tríadas`);
    else if (d.tipo && d.tipo !== t) e.push(`reconocer: ${ns.join('-')} es ${t}, no ${d.tipo}`);
    if (posiciones(ns)[2] > 24) e.push('reconocer: no cabe en el teclado');
  }
  return e;
}

/** Cómo se nombra el acorde: «Re menor», «Si disminuido». */
export const nombreTriada = (raiz: string, tipo: TipoTriada) => `${bonita(raiz)} ${tipo}`;
