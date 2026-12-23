// La carta náutica (Historia, con Miguel Grau en Arica, 1879). Un comandante tiene que saber dónde está su buque
// aunque no vea la costa: cuánto avanza (la velocidad en nudos es millas por hora), hacia dónde va (el rumbo, en la
// rosa de los vientos, y los giros a estribor, la derecha, o a babor, la izquierda) y, juntando las dos cosas, dónde
// quedó después de varios tramos: la navegación por estima. Tres modos: 'velocidad' (millas = nudos × horas; falta uno
// de los tres), 'rumbo' (un rumbo inicial y unos giros: ¿hacia dónde apunta la proa?) y 'estima' (en una carta en
// cuadrícula, seguir los tramos y marcar dónde terminó). Sirve en cualquier campo: en física (velocidad, distancia y
// tiempo; vectores), en geografía (orientarse) y en programación (la tortuga que avanza y gira, sumar vectores).

/** Los ocho rumbos de la rosa, en el orden de las agujas del reloj. */
export const ROSA = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'] as const;
export type Rumbo = (typeof ROSA)[number];
export const NOMBRE_RUMBO: Record<Rumbo, string> = { N: 'Norte', NE: 'Noreste', E: 'Este', SE: 'Sureste', S: 'Sur', SO: 'Suroeste', O: 'Oeste', NO: 'Noroeste' };
/** Un paso en la carta para cada rumbo: x crece al este, z crece al sur. */
export const PASO: Record<Rumbo, [number, number]> = { N: [0, -1], NE: [1, -1], E: [1, 0], SE: [1, 1], S: [0, 1], SO: [-1, 1], O: [-1, 0], NO: [-1, -1] };

export interface PuertoCarta { nombre: string; x: number; z: number }

export interface NavegacionDef {
  modo: 'velocidad' | 'rumbo' | 'estima';
  /** 'velocidad': dos de los tres; `pide` dice cuál falta. */
  nudos?: number;
  horas?: number;
  millas?: number;
  pide?: 'nudos' | 'horas' | 'millas';
  /** 'rumbo': hacia dónde apunta la proa al principio y los giros, en grados (múltiplos de 45). */
  inicial?: Rumbo;
  giros?: ['estribor' | 'babor', number][];
  /** 'estima': la carta (ancho × alto casillas, cada una `escala` millas), de dónde sale y los tramos [rumbo, casillas]. */
  ancho?: number;
  alto?: number;
  escala?: number;
  inicio?: [number, number];
  tramos?: [Rumbo, number][];
  puertos?: PuertoCarta[];
  /** Casillas de tierra en la carta, como filas de '#' (tierra) y '.' (mar). */
  costa?: string[];
}

/** 'velocidad': lo que falta. */
export function respuestaVelocidad(d: NavegacionDef): number {
  if (d.pide === 'millas') return d.nudos! * d.horas!;
  if (d.pide === 'horas') return d.millas! / d.nudos!;
  return d.millas! / d.horas!;
}

/** 'rumbo': hacia dónde queda la proa. */
export function rumboFinal(d: NavegacionDef): Rumbo {
  let i = ROSA.indexOf(d.inicial!);
  for (const [lado, g] of d.giros ?? []) i = (i + (lado === 'estribor' ? 1 : -1) * (g / 45) + 80) % 8;
  return ROSA[i];
}

/** 'estima': las casillas por donde pasa, de la salida a la llegada. */
export function recorrido(d: NavegacionDef): [number, number][] {
  const out: [number, number][] = [[...d.inicio!] as [number, number]];
  let [x, z] = d.inicio!;
  for (const [r, n] of d.tramos ?? []) for (let k = 0; k < n; k++) { x += PASO[r][0]; z += PASO[r][1]; out.push([x, z]); }
  return out;
}
export const llegada = (d: NavegacionDef) => recorrido(d).at(-1)!;

/** Errores de un reto de carta náutica. */
export function checkNavegacion(d: NavegacionDef): string[] {
  const err: string[] = [];
  const int = (n: unknown, lo: number, hi: number) => Number.isInteger(n) && (n as number) >= lo && (n as number) <= hi;
  if (!['velocidad', 'rumbo', 'estima'].includes(d.modo)) return [`modo ${d.modo} no existe`];
  if (d.modo === 'velocidad') {
    const tiene = (['nudos', 'horas', 'millas'] as const).filter((k) => d[k] !== undefined);
    if (!d.pide || tiene.includes(d.pide) || tiene.length !== 2) return ['velocidad: dos de nudos, horas y millas, y pide el que falta'];
    if (d.nudos !== undefined && !int(d.nudos, 1, 30)) err.push('nudos: de 1 a 30');
    if (d.horas !== undefined && !int(d.horas, 1, 100)) err.push('horas: de 1 a 100');
    if (d.millas !== undefined && !int(d.millas, 1, 3000)) err.push('millas: de 1 a 3000');
    const r = respuestaVelocidad(d);
    if (!Number.isInteger(r) || r < 1) err.push(`velocidad: la respuesta (${r}) tiene que ser un entero positivo`);
  } else if (d.modo === 'rumbo') {
    if (!ROSA.includes(d.inicial as Rumbo)) err.push('inicial: uno de los ocho rumbos');
    if (!d.giros?.length || d.giros.length > 5) err.push('giros: de 1 a 5');
    for (const [lado, g] of d.giros ?? []) {
      if (lado !== 'estribor' && lado !== 'babor') err.push(`giro: estribor o babor, no ${lado}`);
      if (![45, 90, 135, 180].includes(g)) err.push(`giro de ${g}°: 45, 90, 135 o 180`);
    }
  } else {
    if (!int(d.ancho, 4, 14) || !int(d.alto, 4, 10)) return ['estima: carta de 4 a 14 de ancho y 4 a 10 de alto'];
    if (!int(d.escala, 1, 100)) err.push('escala: millas por casilla, de 1 a 100');
    const [x0, z0] = d.inicio ?? [-1, -1];
    if (!int(x0, 0, d.ancho! - 1) || !int(z0, 0, d.alto! - 1)) return ['inicio: dentro de la carta'];
    if (!d.tramos || d.tramos.length < 2 || d.tramos.length > 6) err.push('tramos: de 2 a 6');
    for (const [r, n] of d.tramos ?? []) { if (!ROSA.includes(r)) err.push(`rumbo ${r} no existe`); if (!int(n, 1, 10)) err.push('casillas por tramo: de 1 a 10'); }
    if (err.length) return err;
    const tierra = (x: number, z: number) => d.costa?.[z]?.[x] === '#';
    if (d.costa && (d.costa.length !== d.alto || d.costa.some((r) => r.length !== d.ancho || /[^#.]/.test(r)))) err.push('costa: alto filas de ancho casillas, con # y .');
    for (const [x, z] of recorrido(d)) {
      if (x < 0 || z < 0 || x >= d.ancho! || z >= d.alto!) { err.push(`el recorrido sale de la carta en (${x},${z})`); break; }
      if (tierra(x, z)) { err.push(`el recorrido choca con tierra en (${x},${z})`); break; }
    }
    const [xf, zf] = llegada(d);
    if (xf === x0 && zf === z0) err.push('estima: la llegada no puede ser la salida');
    for (const p of d.puertos ?? []) if (!int(p.x, 0, d.ancho! - 1) || !int(p.z, 0, d.alto! - 1)) err.push(`puerto ${p.nombre} fuera de la carta`);
  }
  return err;
}
