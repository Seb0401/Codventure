// La historia clínica (Medicina, con Hipócrates en Cos, hacia 400 a. C.). Los médicos hipocráticos anotaban, día por
// día, lo que veían en cada enfermo: así se aprende a reconocer una enfermedad y a prever lo que viene. Cuatro modos:
// 'signos': separa los datos de un caso. Síntoma es lo que el enfermo siente y cuenta; signo, lo que otro puede ver,
//   tocar u oír; entorno, dónde y cómo vive. (La separación con estos nombres es posterior a Hipócrates.)
// 'fiebre': las fiebres que vuelven cada tantos días (hoy se sabe que son de la malaria). Cotidiana: todos los días;
//   terciana: un día sí y otro no; cuartana: cada tres días. Se reconoce el tipo o se calcula qué día toca otra vez.
// 'descarte': el diagnóstico por descarte. Queda el cuadro que tiene todo lo que tiene el enfermo y nada de lo que no.
// 'prueba': ¿el remedio sirve? Se comparan los que lo tomaron con los que no. Sin grupo para comparar, no se sabe.
//   Esto no lo hacía Hipócrates: es muy posterior, y los retos lo dicen.
// Sirve en cualquier campo: hallar la falla de un programa, de una máquina o de una planta es el mismo descarte, y
// comparar con un grupo sirve para probar cualquier cambio.

export type Dato = 'sintoma' | 'signo' | 'entorno';
export type Veredicto = 'ayuda' | 'igual' | 'dana' | 'falta';

export interface ClinicaDef {
  modo: 'signos' | 'fiebre' | 'descarte' | 'prueba';
  /** De quién es el caso (se muestra arriba). */
  caso?: string;
  /** 'signos': cada dato con su clase. */
  datos?: [string, Dato][];
  /** 'fiebre': cada cuántos días vuelve (1, 2 o 3), el día del primer acceso y cuántos accesos se ven en la tabla. */
  periodo?: 1 | 2 | 3;
  inicio?: number;
  vistos?: number;
  /** 'fiebre': si falta, se pide el tipo; si está, en qué día cae el acceso número `cual`. */
  cual?: number;
  /** 'descarte': cada cuadro con lo que suele tener, y lo que tiene y no tiene el enfermo. */
  cuadros?: [string, string[]][];
  tiene?: string[];
  noTiene?: string[];
  /** 'prueba': el remedio y [cuántos sanaron, cuántos eran], con él y sin él (si falta `sin`, no hubo comparación). */
  remedio?: string;
  con?: [number, number];
  sin?: [number, number];
}

export const DATOS: Dato[] = ['sintoma', 'signo', 'entorno'];
export const NOMBRE_DATO: Record<Dato, string> = { sintoma: 'Síntoma', signo: 'Signo', entorno: 'Entorno' };
export const FIEBRES = ['Cotidiana', 'Terciana', 'Cuartana'];
export const VEREDICTOS: Veredicto[] = ['ayuda', 'igual', 'dana', 'falta'];
export const NOMBRE_VEREDICTO: Record<Veredicto, string> = { ayuda: 'Ayuda', igual: 'No cambia nada', dana: 'Hace daño', falta: 'No se puede saber' };

/** El día en que cae el acceso número n (el primero es n = 1). */
export const diaAcceso = (d: ClinicaDef, n: number) => d.inicio! + (n - 1) * d.periodo!;

/** Porcentaje de los que sanaron. */
export const sanaron = ([a, n]: [number, number]) => (a / n) * 100;

/** Los cuadros que cuadran con el enfermo. */
export const compatibles = (d: ClinicaDef): number[] => (d.cuadros ?? []).map((_, i) => i).filter((i) => {
  const s = d.cuadros![i][1];
  return (d.tiene ?? []).every((x) => s.includes(x)) && !(d.noTiene ?? []).some((x) => s.includes(x));
});

/** Todas las señales que aparecen en los cuadros, en orden. */
export const senales = (d: ClinicaDef): string[] => [...new Set((d.cuadros ?? []).flatMap((c) => c[1]))];

export function veredicto(d: ClinicaDef): Veredicto {
  if (!d.sin) return 'falta';
  const dif = sanaron(d.con!) - sanaron(d.sin);
  return dif >= 15 ? 'ayuda' : dif <= -15 ? 'dana' : 'igual';
}

/** Las opciones de los modos que se responden eligiendo una, y cuál es la buena. */
export function opcionesClinica(d: ClinicaDef): { textos: string[]; buena: number } | null {
  if (d.modo === 'fiebre' && !d.cual) return { textos: FIEBRES, buena: d.periodo! - 1 };
  if (d.modo === 'descarte') return { textos: d.cuadros!.map((c) => c[0]), buena: compatibles(d)[0] };
  if (d.modo === 'prueba') return { textos: VEREDICTOS.map((v) => NOMBRE_VEREDICTO[v]), buena: VEREDICTOS.indexOf(veredicto(d)) };
  return null;
}

const entero = (n: unknown): n is number => typeof n === 'number' && Number.isInteger(n);

export function checkClinica(d: ClinicaDef): string[] {
  const e: string[] = [];
  const largo = (s: string, max: number) => { if (!s.trim()) e.push('clinica: texto vacío'); else if (s.length > max) e.push(`clinica: «${s.slice(0, 20)}…» es muy largo (máx. ${max})`); };
  if (d.caso) largo(d.caso, 50);
  if (d.modo === 'signos') {
    const x = d.datos ?? [];
    if (x.length < 3 || x.length > 6) e.push('clinica signos: de 3 a 6 datos');
    x.forEach(([t, k]) => { largo(t, 60); if (!DATOS.includes(k)) e.push(`clinica signos: clase «${k}» desconocida`); });
    if (new Set(x.map((y) => y[1])).size < 2) e.push('clinica signos: usa al menos dos clases');
    return e;
  }
  if (d.modo === 'fiebre') {
    if (![1, 2, 3].includes(d.periodo ?? 0) || !entero(d.inicio) || d.inicio < 1 || !entero(d.vistos)) return ['clinica fiebre: faltan periodo (1 a 3), inicio o vistos'];
    if (d.vistos < 2 || d.vistos > 5) e.push('clinica fiebre: se ven de 2 a 5 accesos');
    if (diaAcceso(d, d.vistos) > 14) e.push('clinica fiebre: la tabla llega hasta el día 14');
    if (d.cual !== undefined && (!entero(d.cual) || d.cual <= d.vistos)) e.push('clinica fiebre: el acceso que se pide tiene que ser posterior a los que se ven');
    if (d.cual && diaAcceso(d, d.cual) > 99) e.push('clinica fiebre: el día tiene que tener 2 cifras o menos');
    return e;
  }
  if (d.modo === 'descarte') {
    const c = d.cuadros ?? [], s = senales(d);
    if (c.length < 3 || c.length > 4) e.push('clinica descarte: de 3 a 4 cuadros');
    if (s.length > 8) e.push('clinica descarte: hasta 8 señales');
    c.forEach(([n]) => largo(n, 24));
    s.forEach((x) => largo(x, 34));
    if (!d.tiene?.length) e.push('clinica descarte: di qué tiene el enfermo');
    for (const x of [...(d.tiene ?? []), ...(d.noTiene ?? [])]) if (!s.includes(x)) e.push(`clinica descarte: «${x}» no está en ningún cuadro`);
    if ((d.tiene ?? []).some((x) => d.noTiene?.includes(x))) e.push('clinica descarte: una señal no puede estar y no estar');
    if (compatibles(d).length !== 1) e.push(`clinica descarte: tiene que quedar un solo cuadro (quedan ${compatibles(d).length})`);
    return e;
  }
  if (d.modo === 'prueba') {
    if (!d.remedio) e.push('clinica prueba: falta el remedio'); else largo(d.remedio, 40);
    if (!d.con) return [...e, 'clinica prueba: falta «con»'];
    for (const g of [d.con, d.sin]) if (g && (!g.every(entero) || g[0] < 0 || g[0] > g[1] || g[1] < 60 || g[1] > 999)) e.push('clinica prueba: grupos de 60 a 999, y no pueden sanar más de los que hay');
    // Que la diferencia se vea clara o no exista: nada de casos dudosos
    if (d.sin) { const dif = Math.abs(sanaron(d.con) - sanaron(d.sin)); if (dif > 3 && dif < 15) e.push(`clinica prueba: la diferencia (${dif.toFixed(1)} puntos) es dudosa; que sea de 3 o menos, o de 15 o más`); }
    return e;
  }
  return ['clinica: modo desconocido'];
}
