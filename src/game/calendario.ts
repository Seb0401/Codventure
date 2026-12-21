// El calendario (Historia, con Cleopatra en Alejandría, 48 a. C.). El año civil egipcio tenía 365 días: doce meses de
// 30 y cinco días «de más» al final. Pero el sol tarda unos 365 días y un cuarto en volver al mismo punto, así que el
// calendario se atrasaba un cuarto de día por año, un día cada 4 años, y las fiestas se iban corriendo de estación:
// la salida de Sirio, que anunciaba la crecida del Nilo, volvía a caer el 1 de Thot recién después de 1460 años. En
// 238 a. C. Ptolomeo III mandó sumar un día cada 4 años (el decreto de Canopo), pero no se cumplió. En 46 a. C., Julio
// César, con el astrónomo Sosígenes de Alejandría, hizo el año de 365 días con un día bisiesto cada 4: el calendario
// juliano. El jugador calcula cuánto se atrasó el calendario, en cuántos años se atrasa tanto, o cuántos días tienen
// varios años con bisiesto. Son ciclos y restos: sirve en matemáticas, astronomía, programación o música.

export interface CalendarioDef {
  /**
   * 'deriva': con `n` años, ¿cuántos días se atrasó el año de 365? 'anos': con `n` días de atraso, ¿cuántos años
   * pasaron? 'dias': ¿cuántos días tienen `n` años del calendario juliano, con su bisiesto cada 4?
   */
  modo: 'deriva' | 'anos' | 'dias';
  /** El dato: años (en 'deriva' y 'dias', múltiplo de 4) o días de atraso (en 'anos'). */
  n: number;
  /** De qué se habla (para el dibujo): «desde la fundación de Alejandría», «la fiesta de Opet»… */
  que?: string;
}

/** Días del año civil egipcio y del año juliano en promedio (365 y un cuarto). */
export const DIAS_EGIPCIO = 365;

/** Cada cuántos años se atrasa un día entero. */
export const CADA = 4;

/** La respuesta que se busca. */
export function answerOf(d: CalendarioDef): number {
  if (d.modo === 'deriva') return d.n / CADA;
  if (d.modo === 'anos') return d.n * CADA;
  return d.n * DIAS_EGIPCIO + d.n / CADA;
}

/** Días de atraso que se dibujan en la rueda (lo que el reto muestra o lo que el jugador tiene que hallar). */
export function atrasoDe(d: CalendarioDef): number {
  if (d.modo === 'deriva') return d.n / CADA;
  if (d.modo === 'anos') return d.n;
  return 0;
}

/** La unidad de la respuesta. */
export const unidadDe = (d: CalendarioDef) => (d.modo === 'anos' ? 'años' : 'días');

/** Errores de un reto de calendario. */
export function checkCalendario(d: CalendarioDef): string[] {
  const err: string[] = [];
  if (!['deriva', 'anos', 'dias'].includes(d.modo)) err.push(`modo ${d.modo} no existe`);
  if (!Number.isInteger(d.n) || d.n < 1) err.push('n: un número entero positivo');
  if (d.modo === 'deriva' && (d.n % CADA || d.n > 1460)) err.push(`deriva: los años (${d.n}) van de 4 en 4, hasta 1460`);
  if (d.modo === 'anos' && d.n > 365) err.push(`anos: el atraso (${d.n}) va de 1 a 365 días`);
  if (d.modo === 'dias' && (d.n % CADA || d.n > 40)) err.push(`dias: los años (${d.n}) van de 4 en 4, hasta 40`);
  return err;
}
