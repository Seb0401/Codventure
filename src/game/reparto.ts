// El reparto (Arte, con Shakespeare en Londres, 1599). Una compañía de teatro isabelina tenía unos doce o quince
// actores, y una obra, treinta personajes o más. Por eso cada actor hacía varios papeles (doblaba): el que moría en el
// tercer acto volvía en el quinto con otra barba. Solo hay una regla: un actor no puede hacer dos papeles que están
// juntos en una misma escena. El jugador dice qué papel puede doblar un actor, cuántos actores hacen falta como mínimo
// o reparte los papeles entre los actores sin choques. Sirve en cualquier campo donde se reparten cosas que no pueden
// coincidir: los exámenes en horarios, las aulas, las frecuencias de radio (es colorear un grafo).

export interface RepartoDef {
  /**
   * 'doblar': ¿qué otro papel puede hacer el actor de `doble`? (hay uno solo). 'minimo': ¿cuántos actores hacen falta,
   * como mínimo? 'repartir': repartir los papeles entre el mínimo de actores sin que choquen.
   */
  modo: 'doblar' | 'minimo' | 'repartir';
  /** La obra (para el texto). */
  obra: string;
  /** Los personajes que están en cada escena, en orden. */
  escenas: string[][];
  /** 'doblar': el papel del actor que busca un segundo papel. */
  doble?: string;
}

/** Los papeles, en el orden en que aparecen. */
export function papeles(d: RepartoDef): string[] {
  const out: string[] = [];
  for (const e of d.escenas) for (const p of e) if (!out.includes(p)) out.push(p);
  return out;
}

/** ¿Están juntos en alguna escena? Entonces no los puede hacer el mismo actor. */
export const choque = (d: RepartoDef, a: string, b: string) => d.escenas.some((e) => e.includes(a) && e.includes(b));

/** Los papeles que puede doblar el actor de `x`. */
export const compatibles = (d: RepartoDef, x: string) => papeles(d).filter((p) => p !== x && !choque(d, p, x));

/** Un reparto con k actores (actor de cada papel, desde 0), o null si no se puede. */
export function repartoCon(d: RepartoDef, k: number): number[] | null {
  const ps = papeles(d), out: number[] = [];
  const go = (i: number): boolean => {
    if (i === ps.length) return true;
    for (let a = 0; a < k; a++) {
      if (ps.slice(0, i).some((q, j) => out[j] === a && choque(d, q, ps[i]))) continue;
      out[i] = a;
      if (go(i + 1)) return true;
    }
    return false;
  };
  return go(0) ? out : null;
}

/** Los actores que hacen falta como mínimo. */
export function minimo(d: RepartoDef): number {
  for (let k = 1; ; k++) if (repartoCon(d, k)) return k;
}

/** La primera escena donde un mismo actor tendría que estar dos veces (con los dos papeles), o null si no hay. */
export function primerChoque(d: RepartoDef, actor: number[]): { escena: number; a: string; b: string } | null {
  const ps = papeles(d);
  for (const [i, e] of d.escenas.entries()) for (const a of e) for (const b of e) {
    if (a < b && actor[ps.indexOf(a)] === actor[ps.indexOf(b)]) return { escena: i, a, b };
  }
  return null;
}

/** Errores de un reto de reparto. */
export function checkReparto(d: RepartoDef): string[] {
  const err: string[] = [];
  if (!['doblar', 'minimo', 'repartir'].includes(d.modo)) return [`modo ${d.modo} no existe`];
  if (!d.obra) err.push('falta la obra');
  if (!Array.isArray(d.escenas) || d.escenas.length < 3 || d.escenas.length > 8) return [...err, 'escenas: de 3 a 8'];
  for (const [i, e] of d.escenas.entries()) {
    if (e.length < 1 || e.length > 6) err.push(`escena ${i + 1}: de 1 a 6 personajes`);
    if (new Set(e).size !== e.length) err.push(`escena ${i + 1}: personaje repetido`);
  }
  const ps = papeles(d), k = minimo(d);
  if (ps.length < 3 || ps.length > 10) err.push('papeles: de 3 a 10');
  if (k >= ps.length) err.push('nadie puede doblar: hace falta un actor por papel');
  if (d.modo === 'doblar') {
    if (!d.doble || !ps.includes(d.doble)) err.push('doblar: doble tiene que ser uno de los papeles');
    else if (compatibles(d, d.doble).length !== 1) err.push(`doblar: ${d.doble} puede doblar ${compatibles(d, d.doble).length} papeles (tiene que ser uno solo)`);
  } else if (d.doble) err.push(`${d.modo} no lleva doble`);
  if (d.modo === 'repartir' && k > 5) err.push('repartir: hasta 5 actores');
  return err;
}
