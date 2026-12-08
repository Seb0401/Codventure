// El fresco (Arte, con Miguel Ángel en Roma, 1508). En el fresco verdadero se pinta sobre el yeso fresco (el
// intonaco): los colores, disueltos en agua, quedan atrapados en la cal cuando se seca y se vuelven parte del muro.
// Por eso cada mañana se pone solo el yeso que se alcanza a pintar antes de que se seque: una jornada (giornata). Lo
// que tiene detalle (una cara, una mano) lleva más horas que un pedazo de cielo. El jugador reparte una franja del
// fresco en jornadas sin pasarse de las horas que aguanta el yeso, o dice cuántas jornadas hacen falta como mínimo.
// Sirve para cualquier campo donde haya que planificar trabajo con un límite (proyectos, programación, química).

export interface FrescoDef {
  /** 'cortes': marcar dónde termina cada jornada; 'minimo': decir cuántas jornadas hacen falta como mínimo. */
  modo: 'cortes' | 'minimo';
  /** Las partes de la franja, en orden: qué es y cuántas horas lleva pintarla. */
  partes: [string, number][];
  /** Cuántas horas aguanta el yeso fresco antes de secarse. */
  seca: number;
}

/** Colores de cada cosa que se pinta (para el dibujo). */
export const PARTE_COLOR: Record<string, string> = {
  cielo: '#8ab8e0', nube: '#eef0f4', cara: '#e8b890', mano: '#dca880', cuerpo: '#d8a070', pelo: '#8a5a3a',
  manto: '#c84a3a', tela: '#3a6ab8', tierra: '#8aa050', arquitectura: '#d8ccb0',
};

/** Las jornadas mínimas, llenando cada día todo lo que se pueda (así se logra el mínimo). Devuelve los cortes. */
export function jornadas(d: FrescoDef): number[][] {
  const out: number[][] = [];
  let cur: number[] = [], sum = 0;
  d.partes.forEach(([, h], i) => {
    if (sum + h > d.seca && cur.length) { out.push(cur); cur = []; sum = 0; }
    cur.push(i); sum += h;
  });
  if (cur.length) out.push(cur);
  return out;
}
export const minimoDe = (d: FrescoDef) => jornadas(d).length;

/** Las horas de cada jornada si se corta después de las partes marcadas en `cortes` (índices). */
export function horasPorDia(d: FrescoDef, cortes: Set<number>): number[] {
  const out: number[] = [];
  let sum = 0;
  d.partes.forEach(([, h], i) => { sum += h; if (cortes.has(i) || i === d.partes.length - 1) { out.push(sum); sum = 0; } });
  return out;
}

/** Errores de un reto de fresco. */
export function checkFresco(d: FrescoDef): string[] {
  const err: string[] = [];
  if (d.modo !== 'cortes' && d.modo !== 'minimo') err.push(`modo ${d.modo} no existe`);
  if (!Number.isInteger(d.seca) || d.seca < 4 || d.seca > 10) err.push('seca fuera de 4..10 horas');
  if (d.partes.length < 3 || d.partes.length > 9) err.push('hacen falta de 3 a 9 partes');
  for (const [k, h] of d.partes) {
    if (!PARTE_COLOR[k]) err.push(`parte «${k}» sin color`);
    if (!Number.isInteger(h) || h < 1 || h > d.seca) err.push(`parte «${k}» con ${h} horas (de 1 a ${d.seca})`);
  }
  if (d.partes.reduce((a, [, h]) => a + h, 0) <= d.seca) err.push('cabe en una sola jornada');
  return err;
}
