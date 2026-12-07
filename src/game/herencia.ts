// El cuadro de los cruces (Ciencia, con Mendel en Brünn, 1865). Cada planta lleva dos «factores» (hoy, alelos) para
// cada rasgo, uno de cada padre. Uno puede tapar al otro: el dominante (mayúscula) se ve aunque haya uno solo; el
// recesivo (minúscula) solo se ve si vienen los dos. Al cruzar, cada padre le pasa al hijo uno de sus dos factores, al
// azar: el cuadro de 2 × 2 (el de Punnett, que lo dibujó en 1905) muestra las cuatro combinaciones, igual de
// probables. El jugador llena el cuadro, cuenta cuántos hijos muestran el rasgo o adivina a los padres por sus hijos.
// Sirve para cualquier campo con combinaciones al azar (genética, probabilidad).

/** Los rasgos de los guisantes de Mendel (eligió siete; aquí van cuatro). */
export const RASGOS = {
  color: { name: 'el color de la semilla', letra: 'A', dom: { name: 'amarilla', hex: '#f0d020' }, rec: { name: 'verde', hex: '#5aa040' } },
  forma: { name: 'la forma de la semilla', letra: 'L', dom: { name: 'lisa', hex: '#e8d890' }, rec: { name: 'rugosa', hex: '#c8b068' } },
  flor: { name: 'el color de la flor', letra: 'P', dom: { name: 'púrpura', hex: '#9a3ab8' }, rec: { name: 'blanca', hex: '#f4f0f8' } },
  tallo: { name: 'el alto de la planta', letra: 'T', dom: { name: 'alta', hex: '#4a9a3a' }, rec: { name: 'enana', hex: '#8ab85a' } },
} as const;
export type RasgoId = keyof typeof RASGOS;

/** Genotipo: cuántos factores dominantes lleva (0 = aa, 1 = Aa, 2 = AA). */
export type Geno = 0 | 1 | 2;
export const GENOS: Geno[] = [2, 1, 0];

export const genoTxt = (g: Geno, rasgo: RasgoId) => { const L = RASGOS[rasgo].letra; return g === 2 ? `${L}${L}` : g === 1 ? `${L}${L.toLowerCase()}` : `${L.toLowerCase()}${L.toLowerCase()}`; };
/** Lo que se ve: con un solo dominante ya basta. */
export const muestra = (g: Geno, rasgo: RasgoId) => g > 0 ? RASGOS[rasgo].dom : RASGOS[rasgo].rec;
/** Los dos factores que puede pasar: true = dominante. */
export const gametos = (g: Geno): [boolean, boolean] => [g >= 1, g === 2];

/** El cuadro de 2 × 2: fila = factor del primer padre, columna = del segundo. */
export function cuadro(a: Geno, b: Geno): Geno[][] {
  return gametos(a).map((x) => gametos(b).map((y) => (Number(x) + Number(y)) as Geno));
}
/** De cuatro hijos, cuántos muestran el rasgo dominante. */
export const domDe4 = (a: Geno, b: Geno) => cuadro(a, b).flat().filter((g) => g > 0).length;

export interface HerenciaDef {
  /**
   * 'cuadro': llenar las cuatro casillas del cuadro de los padres dados; 'cuantas': de `total` hijos, cuántos se
   * ven con el rasgo dominante; 'padres': elegir dos padres que den hijos en la proporción `hijos`.
   */
  modo: 'cuadro' | 'cuantas' | 'padres';
  rasgo: RasgoId;
  padres?: [Geno, Geno];
  total?: number;
  /** Proporción de hijos ('padres'): cuántos se ven dominantes y cuántos recesivos. */
  hijos?: { dom: number; rec: number };
}

/** Respuesta de 'cuantas'. */
export const cuantasDom = (d: HerenciaDef) => (d.total ?? 4) * domDe4(d.padres![0], d.padres![1]) / 4;

/** ¿Estos padres dan la proporción pedida? */
export function padresSirven(d: HerenciaDef, a: Geno, b: Geno) {
  const h = d.hijos!;
  return domDe4(a, b) * (h.dom + h.rec) === 4 * h.dom;
}

/** Errores de un reto de herencia. */
export function checkHerencia(d: HerenciaDef): string[] {
  const err: string[] = [];
  if (!(d.rasgo in RASGOS)) err.push(`rasgo ${d.rasgo} no existe`);
  const okG = (g: number) => g === 0 || g === 1 || g === 2;
  if (d.modo === 'cuadro' || d.modo === 'cuantas') {
    if (!d.padres || !d.padres.every(okG)) err.push('faltan los padres (0, 1 o 2)');
    if (d.modo === 'cuantas') {
      const t = d.total ?? 0;
      if (t < 4 || t % 4) err.push('total tiene que ser múltiplo de 4');
    }
  } else if (d.modo === 'padres') {
    const h = d.hijos;
    if (!h || h.dom < 0 || h.rec < 0 || h.dom + h.rec <= 0) err.push('faltan los hijos');
    else if (!GENOS.some((a) => GENOS.some((b) => padresSirven(d, a, b)))) err.push('ningún par de padres da esa proporción');
  } else err.push(`modo ${d.modo} no existe`);
  return err;
}
