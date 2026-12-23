// La recua (Historia, con Túpac Amaru II en Tinta, 1780). José Gabriel Condorcanqui era cacique y arriero: tenía
// cientos de mulas que cargaban mercadería por el Camino Real, del Cusco a Potosí y a Lima. Un arriero tiene que
// saber tres cosas: cuántas mulas necesita para una carga (si sobra un poco, hace falta una mula más), cuántas
// jornadas tarda en llegar (las mulas caminan unas pocas leguas por día, y descansan) y por dónde ir (el camino más
// corto entre dos pueblos, sumando los tramos). Sirve en cualquier campo donde se reparte, se viaja o se busca una
// ruta: dividir redondeando hacia arriba (cuántos buses para un paseo), la velocidad y el tiempo, y el camino más
// corto en un grafo (los mapas del celular, los paquetes de internet).

export interface NodoRuta {
  id: string;
  nombre: string;
  /** El lugar en el dibujo, de 0 a 100. */
  x: number;
  y: number;
}

export interface RecuaDef {
  /**
   * 'carga': hay `total` arrobas y cada mula carga `porMula`; ¿cuántas mulas hacen falta? 'jornadas': son `leguas`
   * y la recua camina `porDia` leguas por día (y descansa un día cada `descanso` días de camino, si se dice); ¿cuántos
   * días tarda? 'ruta': el camino más corto de `desde` a `hasta` por los `tramos`.
   */
  modo: 'carga' | 'jornadas' | 'ruta';
  total?: number;
  porMula?: number;
  /** 'carga': qué se lleva, para el texto. */
  que?: string;
  leguas?: number;
  porDia?: number;
  descanso?: number;
  nodos?: NodoRuta[];
  /** Los tramos: [desde, hasta, leguas], en los dos sentidos. */
  tramos?: [string, string, number][];
  desde?: string;
  hasta?: string;
}

/** 'carga': cuántas mulas (si sobra, una más). */
export const mulas = (d: RecuaDef) => Math.ceil(d.total! / d.porMula!);

/** 'jornadas': los días de camino y, con los descansos, los días en total. */
export function dias(d: RecuaDef): { camino: number; total: number } {
  const camino = Math.ceil(d.leguas! / d.porDia!);
  return { camino, total: camino + (d.descanso ? Math.floor((camino - 1) / d.descanso) : 0) };
}

/** Los vecinos de un pueblo, con las leguas de cada tramo. */
export function vecinos(d: RecuaDef, id: string): [string, number][] {
  return (d.tramos ?? []).flatMap(([a, b, l]) => (a === id ? [[b, l]] : b === id ? [[a, l]] : [])) as [string, number][];
}

/** 'ruta': lo más corto de `desde` a `hasta` (Dijkstra) y un camino que lo logra. */
export function masCorto(d: RecuaDef): { leguas: number; camino: string[] } {
  const dist = new Map<string, number>([[d.desde!, 0]]), prev = new Map<string, string>(), hecho = new Set<string>();
  for (;;) {
    let u: string | null = null;
    for (const [k, v] of dist) if (!hecho.has(k) && (u === null || v < dist.get(u)!)) u = k;
    if (u === null) break;
    hecho.add(u);
    for (const [w, l] of vecinos(d, u)) if (!dist.has(w) || dist.get(u)! + l < dist.get(w)!) { dist.set(w, dist.get(u)! + l); prev.set(w, u); }
  }
  const camino = [d.hasta!];
  while (camino[0] !== d.desde && prev.has(camino[0])) camino.unshift(prev.get(camino[0])!);
  return { leguas: dist.get(d.hasta!) ?? Infinity, camino };
}

/** Las leguas de un camino (o null si dos pueblos seguidos no tienen tramo). */
export function largo(d: RecuaDef, camino: string[]): number | null {
  let s = 0;
  for (let i = 1; i < camino.length; i++) {
    const t = vecinos(d, camino[i - 1]).find(([w]) => w === camino[i]);
    if (!t) return null;
    s += t[1];
  }
  return s;
}

/** La respuesta de los modos con número: mulas o días. */
export const respuestaRecua = (d: RecuaDef) => (d.modo === 'carga' ? mulas(d) : d.modo === 'jornadas' ? dias(d).total : masCorto(d).leguas);

/** Errores de un reto de recua. */
export function checkRecua(d: RecuaDef): string[] {
  const err: string[] = [];
  const int = (n: unknown, lo: number, hi: number) => Number.isInteger(n) && (n as number) >= lo && (n as number) <= hi;
  if (!['carga', 'jornadas', 'ruta'].includes(d.modo)) return [`modo ${d.modo} no existe`];
  const sobra = (ks: (keyof RecuaDef)[]) => ks.filter((k) => d[k] !== undefined);
  if (d.modo === 'carga') {
    if (sobra(['leguas', 'porDia', 'descanso', 'nodos', 'tramos', 'desde', 'hasta']).length) err.push('carga solo lleva total, porMula y que');
    if (!int(d.total, 1, 100000)) err.push('total: de 1 a 100000 arrobas');
    if (!int(d.porMula, 1, 20)) err.push('porMula: de 1 a 20 arrobas');
    else if (int(d.total, 1, 100000) && mulas(d) > 1000) err.push('más de 1000 mulas');
  } else if (d.modo === 'jornadas') {
    if (sobra(['total', 'porMula', 'nodos', 'tramos', 'desde', 'hasta']).length) err.push('jornadas solo lleva leguas, porDia y descanso');
    if (!int(d.leguas, 1, 1000)) err.push('leguas: de 1 a 1000');
    if (!int(d.porDia, 1, 15)) err.push('porDia: de 1 a 15 leguas');
    if (d.descanso !== undefined && !int(d.descanso, 1, 30)) err.push('descanso: cada 1 a 30 días');
    if (!err.length && dias(d).total > 200) err.push('más de 200 días');
  } else {
    if (sobra(['total', 'porMula', 'leguas', 'porDia', 'descanso']).length) err.push('ruta solo lleva nodos, tramos, desde y hasta');
    const nodos = d.nodos ?? [], ids = new Set(nodos.map((n) => n.id));
    if (nodos.length < 4 || nodos.length > 10) err.push('de 4 a 10 pueblos');
    if (ids.size !== nodos.length) err.push('dos pueblos con el mismo id');
    if (nodos.some((n) => !int(n.x, 0, 100) || !int(n.y, 0, 100))) err.push('x e y de 0 a 100');
    for (const [a, b, l] of d.tramos ?? []) {
      if (!ids.has(a) || !ids.has(b) || a === b) err.push(`tramo ${a}-${b} con un pueblo que no está`);
      if (!int(l, 1, 200)) err.push(`tramo ${a}-${b}: de 1 a 200 leguas`);
    }
    if (!ids.has(d.desde ?? '') || !ids.has(d.hasta ?? '') || d.desde === d.hasta) err.push('desde y hasta: dos pueblos distintos');
    else if (!Number.isFinite(masCorto(d).leguas)) err.push('no hay camino de desde a hasta');
    else {
      // Que el camino más corto no sea el obvio: el directo (si hay) tiene que ser más largo, o hay que pasar por al menos dos tramos
      const c = masCorto(d);
      if (c.camino.length < 3) err.push('el camino más corto tiene que tener al menos dos tramos');
    }
  }
  return err;
}
