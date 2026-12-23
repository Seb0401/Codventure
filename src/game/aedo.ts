// El aedo (Literatura, con Homero en Quíos, hacia 750 a. C.). Los aedos cantaban de memoria poemas largísimos, como
// la Ilíada y la Odisea. Para no perderse usaban fórmulas: cada héroe tenía su epíteto («Aquiles, el de los pies
// ligeros»), que además calzaba en el ritmo del verso. Y sabían cómo contar: la Odisea no empieza por el principio,
// sino en medio de la historia (in medias res), y lo que pasó antes lo cuenta Ulises más adelante. Tres modos:
// 'epitetos': unir cada epíteto con su personaje.
// 'orden': los episodios se muestran en el orden en que los cuenta el poema; ponerlos en el orden en que pasaron.
// 'partes': decir de cada episodio si es del planteamiento, del nudo o del desenlace del relato.
// Sirve en cualquier campo: en literatura (personajes, orden del relato, estructura), en historia (cronologías:
// el orden en que algo se cuenta no siempre es el orden en que pasó) y en cualquier texto que se lea con atención.

export type Parte = 'planteamiento' | 'nudo' | 'desenlace';
export const PARTES: Parte[] = ['planteamiento', 'nudo', 'desenlace'];
export const NOMBRE_PARTE: Record<Parte, string> = { planteamiento: 'Planteamiento', nudo: 'Nudo', desenlace: 'Desenlace' };

export interface AedoDef {
  modo: 'epitetos' | 'orden' | 'partes';
  /** 'epitetos': pares [epíteto, personaje]. */
  pares?: [string, string][];
  /** 'orden': los episodios en el orden en que pasaron. */
  episodios?: string[];
  /** 'orden': en qué orden se muestran (índices de `episodios`). Si `enPoema`, es el orden en que los cuenta el poema. */
  contado?: number[];
  enPoema?: boolean;
  /** 'partes': cada episodio con su parte del relato. */
  partes?: [string, Parte][];
  /** De qué obra se habla (se muestra arriba). */
  obra?: string;
}

/** Una mezcla fija (sin azar, para que el reto se vea igual siempre): intercala desde los extremos. */
export function mezcla<T>(xs: T[]): number[] {
  const out: number[] = [];
  let a = 0, b = xs.length - 1;
  while (a <= b) { out.push(b--); if (a <= b) out.push(a++); }
  // Que nada quede en su lugar: se rota hasta que ningún elemento coincida con su posición
  for (let k = 0; k < xs.length && out.some((x, i) => x === i); k++) out.push(out.shift()!);
  return out;
}

/** ¿El jugador ordenó bien? `elegido` es la lista de índices de `episodios` en el orden que tocó. */
export const ordenBien = (d: AedoDef, elegido: number[]) => !!d.episodios && elegido.length === d.episodios.length && elegido.every((x, i) => x === i);
/** ¿Unió bien? `union[i]` es el índice del personaje que eligió para el epíteto i. */
export const paresBien = (d: AedoDef, union: number[]) => !!d.pares && d.pares.every((_, i) => d.pares![union[i]]?.[1] === d.pares![i][1]);
/** ¿Repartió bien? `elegido[i]` es la parte que eligió para el episodio i. */
export const partesBien = (d: AedoDef, elegido: (Parte | null)[]) => !!d.partes && d.partes.every(([, p], i) => elegido[i] === p);

export function checkAedo(d: AedoDef): string[] {
  const errs: string[] = [];
  const largo = (s: string, w: string) => { if (!s.trim()) errs.push(`aedo: ${w} vacío`); else if (s.length > 60) errs.push(`aedo: «${s.slice(0, 20)}…» es muy largo (máx. 60)`); };
  if (d.modo === 'epitetos') {
    const p = d.pares ?? [];
    if (p.length < 3 || p.length > 5) errs.push('aedo: epitetos necesita de 3 a 5 pares');
    for (const [e, n] of p) { largo(e, 'epíteto'); largo(n, 'personaje'); }
    if (new Set(p.map((x) => x[0])).size !== p.length) errs.push('aedo: epítetos repetidos');
    if (new Set(p.map((x) => x[1])).size !== p.length) errs.push('aedo: personajes repetidos (cada uno tiene que tener un solo epíteto)');
    return errs;
  }
  if (d.modo === 'orden') {
    const e = d.episodios ?? [], c = d.contado ?? [];
    if (e.length < 3 || e.length > 6) errs.push('aedo: orden necesita de 3 a 6 episodios');
    e.forEach((x) => largo(x, 'episodio'));
    if (new Set(e).size !== e.length) errs.push('aedo: episodios repetidos');
    const ok = c.length === e.length && [...c].sort((a, b) => a - b).every((x, i) => x === i);
    if (!ok) errs.push('aedo: contado tiene que ser un orden de todos los episodios');
    else if (c.every((x, i) => x === i)) errs.push('aedo: contado es igual al orden real (no hay nada que ordenar)');
    return errs;
  }
  if (d.modo === 'partes') {
    const p = d.partes ?? [];
    if (p.length < 3 || p.length > 6) errs.push('aedo: partes necesita de 3 a 6 episodios');
    for (const [e, q] of p) { largo(e, 'episodio'); if (!PARTES.includes(q)) errs.push(`aedo: parte desconocida «${q}»`); }
    for (const q of PARTES) if (!p.some((x) => x[1] === q)) errs.push(`aedo: falta un episodio del ${q}`);
    return errs;
  }
  return ['aedo: modo desconocido'];
}
