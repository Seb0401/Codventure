// La rueda de colores (Arte, con Van Gogh en Arlés, 1888). La rueda de los pintores tiene doce colores: tres
// primarios (amarillo, rojo y azul), tres secundarios que salen de mezclar dos primarios (naranja, violeta y verde) y
// seis intermedios. Dos colores vecinos en la rueda se mezclan en el del medio; dos colores opuestos
// (complementarios) se apagan en un gris pardo si se mezclan, pero puestos uno al lado del otro se hacen brillar.
// Van Gogh lo usaba a propósito: azul con naranja, rojo con verde, amarillo con violeta. El jugador mezcla pinturas
// para lograr el color que pide el cuadro o elige el complementario. Sirve para cualquier campo de arte o diseño.

/** La rueda de los pintores (rojo-amarillo-azul), en orden: cada uno está entre los dos que lo forman. */
export const WHEEL = [
  { name: 'amarillo', hex: '#ffd800' },
  { name: 'amarillo anaranjado', hex: '#ffb400' },
  { name: 'naranja', hex: '#ff8a00' },
  { name: 'rojo anaranjado', hex: '#ff5a1a' },
  { name: 'rojo', hex: '#e8202a' },
  { name: 'rojo violeta', hex: '#b8206a' },
  { name: 'violeta', hex: '#7a2a9a' },
  { name: 'azul violeta', hex: '#4a3aa8' },
  { name: 'azul', hex: '#2a5ad8' },
  { name: 'azul verdoso', hex: '#1a9aa8' },
  { name: 'verde', hex: '#2aa84a' },
  { name: 'amarillo verdoso', hex: '#a8d020' },
] as const;

export const N = WHEEL.length;
export const PRIMARIOS = [0, 4, 8];
/** Lo que sale de mezclar dos complementarios: un gris pardo, apagado. */
export const PARDO = '#7a6a5a';

const arc = (a: number, b: number) => { const d = Math.abs(a - b) % N; return Math.min(d, N - d); };

/** El complementario: el opuesto en la rueda. */
export const complemento = (i: number) => (i + N / 2) % N;

/**
 * Mezcla dos pinturas de la rueda: si están a 2 o 4 pasos, sale el color del medio (por el lado corto); si son la
 * misma, queda igual. Si son opuestas, se apagan ('pardo'); si quedan a un paso impar, el medio cae entre dos
 * colores y queda sucio ('sucio').
 */
export function mezcla(a: number, b: number): number | 'pardo' | 'sucio' {
  const d = arc(a, b);
  if (d === 0) return a;
  if (d === N / 2) return 'pardo';
  if (d % 2) return 'sucio';
  // Avanza desde a hacia b por el lado corto, la mitad del camino
  const dir = ((b - a + N) % N) <= N / 2 ? 1 : -1;
  return (a + dir * d / 2 + N) % N;
}

export interface ColorDef {
  /** 'mezcla': elegir dos pinturas de la paleta que den el color; 'complemento': elegir en la rueda el opuesto. */
  modo: 'mezcla' | 'complemento';
  /** Índice en WHEEL del color que pide el cuadro (en 'complemento', el color al que se le busca pareja). */
  target: number;
  /** Pinturas que hay en la paleta ('mezcla'). */
  paleta?: number[];
}

/** Las parejas de la paleta que dan el color pedido. */
export function parejas(d: ColorDef): [number, number][] {
  const p = d.paleta ?? [];
  const out: [number, number][] = [];
  for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) if (mezcla(p[i], p[j]) === d.target) out.push([p[i], p[j]]);
  return out;
}

/** Errores de un reto de color: tiene respuesta y no se resuelve sin mezclar. */
export function checkColor(d: ColorDef): string[] {
  const err: string[] = [];
  if (!Number.isInteger(d.target) || d.target < 0 || d.target >= N) err.push(`color ${d.target} fuera de la rueda`);
  if (d.modo === 'mezcla') {
    const p = d.paleta ?? [];
    if (p.length < 3) err.push('la paleta necesita al menos 3 pinturas');
    if (p.some((c) => !Number.isInteger(c) || c < 0 || c >= N) || new Set(p).size !== p.length) err.push('paleta con colores repetidos o fuera de la rueda');
    if (p.includes(d.target)) err.push('el color pedido ya está en la paleta (muy fácil)');
    if (!parejas(d).length) err.push(`ninguna pareja de la paleta da ${WHEEL[d.target]?.name}`);
  } else if (d.paleta) err.push('el complemento no usa paleta');
  return err;
}
