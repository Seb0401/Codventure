// El tributo (Historia, con Nezahualcóyotl en Tenochtitlan, hacia 1450). Los mexicas contaban de veinte en veinte
// (los dedos de las manos y de los pies). En las listas de tributo que pintaban los tlacuilos en papel de amate, cada
// número se escribía con cuatro signos que se repiten: el punto (o un dedo) vale 1; la bandera (pantli), 20; la pluma
// o cabellera (tzontli), 400 = 20 × 20; y la bolsa de copal (xiquipilli), 8000 = 20 × 20 × 20. Así, 2 banderas y 5
// puntos son 45 mantas. El jugador lee una cuenta pintada, paga un número con la menor cantidad de signos (20 puntos se
// cambian por una bandera, 20 banderas por una pluma) o junta el tributo de varios pueblos. Es contar en otra base:
// sirve en matemáticas, en historia y en programación (binario, hexadecimal).

/** Los signos, del más grande al más chico. */
export const GLIFOS = [
  { id: 'bolsa', name: 'bolsa', nahuatl: 'xiquipilli', v: 8000 },
  { id: 'pluma', name: 'pluma', nahuatl: 'tzontli', v: 400 },
  { id: 'bandera', name: 'bandera', nahuatl: 'pantli', v: 20 },
  { id: 'punto', name: 'punto', nahuatl: 'ce', v: 1 },
] as const;

/** Lo más que se pide: dos bolsas y media (no hace falta más para aprender a cambiar). */
export const MAX = 20000;

export interface TributoDef {
  /**
   * 'leer': se ve una cuenta pintada con signos y se dice el número; 'pagar': se pinta el número `n` con la menor
   * cantidad de signos (ninguno se repite 20 veces); 'juntar': `pueblos` pueblos entregan cada uno `cada`, y se pinta
   * el total.
   */
  modo: 'leer' | 'pagar' | 'juntar';
  /** 'leer' y 'pagar': el número. */
  n?: number;
  /** 'juntar': lo que entrega cada pueblo. */
  cada?: number;
  /** 'juntar': cuántos pueblos (de 2 a 20). */
  pueblos?: number;
  /** Qué se entrega (mantas, cargas de maíz, plumas de quetzal…), para el dibujo y el texto. */
  que?: string;
}

/** El número que hay que lograr. */
export const answerOf = (d: TributoDef) => (d.modo === 'juntar' ? (d.cada ?? 0) * (d.pueblos ?? 0) : d.n ?? 0);

/** Cuántos signos de cada clase (bolsas, plumas, banderas, puntos) escriben un número con la menor cantidad posible. */
export const glifos = (n: number): number[] => [Math.floor(n / 8000), Math.floor(n / 400) % 20, Math.floor(n / 20) % 20, n % 20];

/** El número que valen unos signos. */
export const valor = (k: number[]) => k.reduce((a, c, i) => a + c * GLIFOS[i].v, 0);

/** Errores de un reto de tributo. */
export function checkTributo(d: TributoDef): string[] {
  const err: string[] = [];
  const ok = (n: unknown, max = MAX) => Number.isInteger(n) && (n as number) >= 1 && (n as number) <= max;
  if (d.modo === 'leer' || d.modo === 'pagar') {
    if (!ok(d.n)) err.push(`número fuera de 1..${MAX}`);
    if (d.cada !== undefined || d.pueblos !== undefined) err.push(`${d.modo} no lleva cada ni pueblos`);
  } else if (d.modo === 'juntar') {
    if (!ok(d.cada)) err.push(`cada fuera de 1..${MAX}`);
    if (!ok(d.pueblos, 20) || (d.pueblos as number) < 2) err.push('pueblos: de 2 a 20');
    if (answerOf(d) > MAX) err.push(`el total pasa de ${MAX}`);
    if (d.n !== undefined) err.push('juntar no lleva n');
  } else err.push(`modo ${d.modo} no existe`);
  return err;
}
