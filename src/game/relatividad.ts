// Relatividad de los minijuegos de Ciencia. Relojes y trenes (con Einstein): un tren pasa por el andén a una fracción
// de la velocidad de la luz. Visto desde el andén, el reloj del tren va más lento: por cada tic del andén, el del tren
// da menos (el factor de Lorentz, γ). El jugador dice cuánto marca el reloj que falta. La libreta trae los factores de
// algunas velocidades, para que alcance con multiplicar o dividir. Exclusivo de Ciencia (física).

export interface RelojDef {
  /** Velocidad del tren, como fracción de la de la luz (0,6 = 60 %). */
  v: number;
  /** Segundos que marca el reloj que se conoce. */
  t: number;
  /** Qué reloj hay que adivinar: el del tren (va más lento) o el del andén (va más rápido). */
  ask: 'tren' | 'anden';
}

/** Factor de Lorentz: cuántos tics del andén caben en un tic del tren. */
export const gamma = (v: number) => 1 / Math.sqrt(1 - v * v);

/** Lo que marca el reloj que se pregunta (sin redondear). */
export const answerOf = (d: RelojDef) => (d.ask === 'tren' ? d.t / gamma(d.v) : d.t * gamma(d.v));

/** Velocidades de la libreta de Einstein: «a esta velocidad, el reloj del tren da tantos tics por cada 10 del andén». */
export const LIBRETA: { v: number; text: string }[] = [
  { v: 0.1, text: '10 % de la luz: casi 10 de cada 10 (no se nota)' },
  { v: 0.6, text: '60 %: 8 de cada 10' },
  { v: 0.8, text: '80 %: 6 de cada 10' },
  { v: 0.866, text: '87 %: 5 de cada 10 (la mitad)' },
  { v: 0.98, text: '98 %: 2 de cada 10' },
];

export const pct = (v: number) => `${Math.round(v * 100)} %`;

/** Errores de un reto de relojes: velocidad posible, respuesta entera y una velocidad de la libreta. */
export function checkReloj(d: RelojDef): string[] {
  const err: string[] = [];
  if (!(d.v > 0 && d.v < 1)) err.push('la velocidad tiene que ser mayor que 0 y menor que la de la luz');
  if (!Number.isInteger(d.t) || d.t < 1 || d.t > 60) err.push('el tiempo conocido tiene que ser un entero de 1 a 60');
  if (!LIBRETA.some((l) => l.v === d.v)) err.push(`la velocidad ${d.v} no está en la libreta`);
  const a = answerOf(d);
  if (Math.abs(a - Math.round(a)) > 0.06) err.push(`la respuesta (${a.toFixed(2)}) no es un número entero`);
  if (Math.round(a) === d.t && d.v > 0.2) err.push('la respuesta es igual al tiempo conocido');
  return err;
}
