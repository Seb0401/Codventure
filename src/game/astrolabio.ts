// El astrolabio (Ciencia, con Hipatia en Alejandría, hacia el año 400). Los astrónomos de Alejandría medían el cielo
// con ángulos y con ellos sabían cosas de la Tierra. Tres modos:
// 'altura': la altura de un astro sobre el horizonte dice la latitud. Con la estrella polar, la latitud es su altura;
//   con el sol al mediodía, latitud = 90 − altura + declinación (0 en los equinoccios, +24 en el solsticio de junio y
//   −24 en el de diciembre, redondeado). Falta la altura o la latitud.
// 'tierra': la medida de Eratóstenes. Si entre dos ciudades, una al norte de la otra, el sol del mediodía cambia
//   `grados`, la distancia entre ellas es esa parte de la vuelta entera: vuelta = distancia × 360 ÷ grados. Falta uno.
// 'conica': las secciones de un cono, que estudió Apolonio y comentó Hipatia. Un plano corta un cono cuyas paredes
//   suben con `pendiente` grados; según cuánto se incline el plano sale un círculo (plano horizontal), una elipse
//   (menos inclinado que la pared), una parábola (igual de inclinado) o una hipérbola (más inclinado).
// Sirve en cualquier campo: en geografía (latitud), en física (rayos paralelos, proporciones), en matemáticas
// (ángulos, regla de tres, cónicas) y en programación (clasificar por casos con if).

export type Conica = 'circulo' | 'elipse' | 'parabola' | 'hiperbola';
export const CONICAS: Conica[] = ['circulo', 'elipse', 'parabola', 'hiperbola'];
export const NOMBRE_CONICA: Record<Conica, string> = { circulo: 'Círculo', elipse: 'Elipse', parabola: 'Parábola', hiperbola: 'Hipérbola' };

export interface AstrolabioDef {
  modo: 'altura' | 'tierra' | 'conica';
  /** 'altura': el astro, y la altura o la latitud (falta la de `pide`). Con el sol, la declinación del día. */
  astro?: 'polar' | 'sol';
  altura?: number;
  latitud?: number;
  declinacion?: number;
  /** 'tierra': dos de los tres; `pide` dice cuál falta. */
  grados?: number;
  distancia?: number;
  vuelta?: number;
  /** Unidad de la distancia ('estadios' por defecto). */
  unidad?: string;
  /** Nombres de las dos ciudades (la del sur primero). */
  ciudades?: [string, string];
  pide?: 'altura' | 'latitud' | 'grados' | 'distancia' | 'vuelta';
  /** 'conica': inclinación del plano y de la pared del cono, en grados desde el horizonte. */
  inclinacion?: number;
  pendiente?: number;
}

/** La latitud a partir de la altura, o al revés. */
export const latitudDe = (d: AstrolabioDef, altura: number) => (d.astro === 'polar' ? altura : 90 - altura + (d.declinacion ?? 0));
export const alturaDe = (d: AstrolabioDef, latitud: number) => (d.astro === 'polar' ? latitud : 90 - latitud + (d.declinacion ?? 0));

/** La respuesta numérica de 'altura' o 'tierra'. */
export function respuestaAstrolabio(d: AstrolabioDef): number {
  if (d.modo === 'altura') return d.pide === 'altura' ? alturaDe(d, d.latitud!) : latitudDe(d, d.altura!);
  if (d.pide === 'vuelta') return (d.distancia! * 360) / d.grados!;
  if (d.pide === 'distancia') return (d.vuelta! * d.grados!) / 360;
  return (d.distancia! * 360) / d.vuelta!;
}

/** Qué curva sale al cortar el cono. */
export function conicaDe(d: AstrolabioDef): Conica {
  const a = d.inclinacion!, p = d.pendiente!;
  return a === 0 ? 'circulo' : a < p ? 'elipse' : a === p ? 'parabola' : 'hiperbola';
}

const entero = (n: unknown) => typeof n === 'number' && Number.isInteger(n);

export function checkAstrolabio(d: AstrolabioDef): string[] {
  const e: string[] = [];
  if (d.modo === 'altura') {
    if (d.astro !== 'polar' && d.astro !== 'sol') return ['astrolabio altura: astro tiene que ser polar o sol'];
    if (d.pide !== 'altura' && d.pide !== 'latitud') return ['astrolabio altura: pide tiene que ser altura o latitud'];
    const dato = d.pide === 'altura' ? d.latitud : d.altura;
    if (!entero(dato)) return [`astrolabio altura: falta ${d.pide === 'altura' ? 'latitud' : 'altura'} (entera)`];
    if (d.astro === 'sol' && !entero(d.declinacion ?? 0)) e.push('astrolabio altura: la declinación tiene que ser entera');
    if (d.astro === 'sol' && Math.abs(d.declinacion ?? 0) > 24) e.push('astrolabio altura: la declinación va de −24 a 24');
    const alt = d.pide === 'altura' ? respuestaAstrolabio(d) : d.altura!, lat = d.pide === 'latitud' ? respuestaAstrolabio(d) : d.latitud!;
    if (alt <= 0 || alt > 90) e.push(`astrolabio altura: la altura (${alt}) tiene que quedar entre 1 y 90`);
    if (lat < 0 || lat > 89) e.push(`astrolabio altura: la latitud (${lat}) tiene que quedar entre 0 y 89 (hemisferio norte)`);
    return e;
  }
  if (d.modo === 'tierra') {
    const p = d.pide;
    if (p !== 'grados' && p !== 'distancia' && p !== 'vuelta') return ['astrolabio tierra: pide tiene que ser grados, distancia o vuelta'];
    const dados = (['grados', 'distancia', 'vuelta'] as const).filter((k) => k !== p);
    for (const k of dados) if (!entero(d[k]) || d[k]! <= 0) e.push(`astrolabio tierra: falta ${k} (entero y positivo)`);
    if (e.length) return e;
    if (d[p] !== undefined) e.push(`astrolabio tierra: ${p} es lo que se pide, no se da`);
    const r = respuestaAstrolabio(d);
    if (!Number.isInteger(r) || r <= 0) e.push(`astrolabio tierra: la respuesta (${r}) tiene que ser un entero positivo`);
    const g = p === 'grados' ? r : d.grados!;
    if (g >= 180) e.push('astrolabio tierra: los grados tienen que ser menos de 180');
    return e;
  }
  if (d.modo === 'conica') {
    if (!entero(d.inclinacion) || d.inclinacion! < 0 || d.inclinacion! > 90) e.push('astrolabio conica: inclinación entera de 0 a 90');
    if (!entero(d.pendiente) || d.pendiente! < 30 || d.pendiente! > 75) e.push('astrolabio conica: pendiente entera de 30 a 75');
    return e;
  }
  return ['astrolabio: modo desconocido'];
}
