// El corte (Ciencia, con Tello en Chavín de Huántar, 1919). Un arqueólogo cava un pozo con las paredes bien rectas y
// mira el costado: la tierra está en capas, como las hojas de un libro cerrado. La de abajo se depositó primero, así
// que es la más antigua (la ley de superposición). Si alguien cavó un hoyo (una tumba, un pozo de basura) a través de
// varias capas, el hoyo es más nuevo que todas las que corta. Con eso se ordenan las capas por edad; si algunas
// tienen fecha (un carbón, una moneda), las demás quedan entre esas fechas; y si se sabe cuánta tierra se junta por
// siglo, la profundidad dice cuánto tiempo pasó. Sirve en cualquier campo donde las cosas se apilan en orden: las rocas
// y los fósiles, el hielo de los glaciares, los anillos de los árboles, una pila de papeles o el historial de un
// programa (cada cambio queda encima del anterior).

export interface Capa {
  /** El nombre de la capa («Tierra de cultivo», «Piso de piedra»…). */
  nombre: string;
  /** El color de la tierra en el dibujo. */
  color?: string;
  /** Lo que se encontró en ella, para el texto. */
  hallazgo?: string;
  /** Su fecha (año; negativo = antes de Cristo), si se sabe. */
  fecha?: number;
}

export interface PozoDef {
  /** El nombre del hoyo («Una tumba», «Un pozo de basura»…). */
  nombre: string;
  /** La capa desde la que se cavó (la que era la superficie entonces): el pozo la corta y la tapan las de encima. */
  desde: number;
  /** La última capa que corta. */
  hasta: number;
  hallazgo?: string;
}

export interface CorteDef {
  /**
   * 'ordenar': de la más antigua a la más nueva (con un pozo, quizá). 'fechar': ¿entre qué fechas está la capa
   * `objetivo`? 'ritmo': la tierra se junta a `ritmo` cm por siglo; ¿hace cuántos años quedó algo a `prof` cm, o a
   * cuántos cm queda algo de hace `anios` años?
   */
  modo: 'ordenar' | 'fechar' | 'ritmo';
  /** Las capas, de arriba (0, la superficie) hacia abajo. */
  capas?: Capa[];
  /** 'ordenar': un hoyo que atraviesa capas. */
  pozo?: PozoDef;
  /** 'fechar': la capa que se fecha. */
  objetivo?: number;
  /** 'ritmo': centímetros por siglo. */
  ritmo?: number;
  /** 'ritmo': la profundidad en centímetros (se pregunta por los años). */
  prof?: number;
  /** 'ritmo': los años que pasaron (se pregunta por la profundidad). */
  anios?: number;
  /** 'ritmo': qué es lo enterrado, para el texto. */
  que?: string;
}

/** Un año para leer: «900 a. C.», «1919». */
export const fmtAnio = (y: number) => (y < 0 ? `${-y} a. C.` : y < 1000 ? `${y} d. C.` : String(y));

/** 'ordenar': la respuesta, de la más antigua a la más nueva; las capas por su número y el pozo como `capas.length`. */
export function secuencia(d: CorteDef): number[] {
  const n = d.capas?.length ?? 0, out: number[] = [];
  for (let i = n - 1; i >= 0; i--) {
    out.push(i);
    if (d.pozo && i === d.pozo.desde) out.push(n);
  }
  return out;
}

/** 'fechar': las opciones (de la más antigua a la más nueva) y cuál es la buena. */
export function opcionesFecha(d: CorteDef): { opciones: string[]; bien: number } {
  const capas = d.capas ?? [];
  const fechas = capas.map((c, i) => ({ i, f: c.fecha })).filter((x) => x.f !== undefined).reverse() as { i: number; f: number }[];
  const opciones = [`Antes de ${fmtAnio(fechas[0].f)}`];
  for (let k = 0; k + 1 < fechas.length; k++) opciones.push(`Entre ${fmtAnio(fechas[k].f)} y ${fmtAnio(fechas[k + 1].f)}`);
  opciones.push(`Después de ${fmtAnio(fechas[fechas.length - 1].f)}`);
  // Las fechas que están más abajo que el objetivo son más antiguas: tantas como opciones se salta
  const bien = fechas.filter((x) => x.i > (d.objetivo ?? 0)).length;
  return { opciones, bien };
}

/** 'ritmo': la respuesta (años, o centímetros si el reto da los años). */
export const respuestaRitmo = (d: CorteDef) => (d.prof !== undefined ? (d.prof / d.ritmo!) * 100 : (d.anios! * d.ritmo!) / 100);

/** ¿Es buena la respuesta de 'ordenar'? */
export const ordenBien = (d: CorteDef, orden: number[]) => {
  const s = secuencia(d);
  return orden.length === s.length && orden.every((x, i) => x === s[i]);
};

/** Errores de un reto de corte. */
export function checkCorte(d: CorteDef): string[] {
  const err: string[] = [];
  const int = (n: unknown, lo: number, hi: number) => Number.isInteger(n) && (n as number) >= lo && (n as number) <= hi;
  if (!['ordenar', 'fechar', 'ritmo'].includes(d.modo)) return [`modo ${d.modo} no existe`];
  if (d.modo === 'ritmo') {
    if (d.capas || d.pozo || d.objetivo !== undefined) err.push('ritmo no lleva capas, pozo ni objetivo');
    if (!int(d.ritmo, 1, 200)) err.push('ritmo: de 1 a 200 cm por siglo');
    if ((d.prof === undefined) === (d.anios === undefined)) err.push('ritmo lleva prof o anios (uno solo)');
    else if (d.prof !== undefined && !int(d.prof, 1, 2000)) err.push('prof: de 1 a 2000 cm');
    else if (d.anios !== undefined && !int(d.anios, 1, 20000)) err.push('anios: de 1 a 20000');
    else if (!err.length && !Number.isInteger(respuestaRitmo(d))) err.push('la cuenta no da un número entero');
    else if (d.prof !== undefined && respuestaRitmo(d) > 20000) err.push('más de 20000 años');
    return err;
  }
  const capas = d.capas ?? [];
  if (capas.length < 3 || capas.length > 7) err.push('de 3 a 7 capas');
  if (capas.some((c) => !c.nombre)) err.push('una capa sin nombre');
  if (new Set(capas.map((c) => c.nombre)).size !== capas.length) err.push('dos capas con el mismo nombre');
  // Las fechas tienen que crecer hacia arriba: abajo, lo más antiguo
  const fs = capas.map((c) => c.fecha).filter((f) => f !== undefined) as number[];
  for (let k = 1; k < fs.length; k++) if (fs[k] >= fs[k - 1]) err.push('las fechas tienen que ser más antiguas hacia abajo');
  if (fs.some((f) => !int(f, -10000, 2100))) err.push('fecha fuera de -10000..2100');
  if (d.modo === 'ordenar') {
    if (d.objetivo !== undefined || d.ritmo !== undefined) err.push('ordenar no lleva objetivo ni ritmo');
    const p = d.pozo;
    if (p && (!p.nombre || !int(p.desde, 0, capas.length - 1) || !int(p.hasta, p.desde, capas.length - 1))) err.push('pozo: desde ≤ hasta, dentro de las capas');
    if (p && p.hasta === p.desde) err.push('el pozo tiene que cortar al menos dos capas');
  } else {
    if (d.pozo || d.ritmo !== undefined) err.push('fechar no lleva pozo ni ritmo');
    if (fs.length < 2) err.push('fechar necesita al menos dos capas con fecha');
    if (!int(d.objetivo, 0, capas.length - 1)) err.push('objetivo fuera de las capas');
    else if (capas[d.objetivo!].fecha !== undefined) err.push('la capa objetivo no puede tener fecha');
  }
  return err;
}
