// Electricidad de los minijuegos de Ciencia. Cerrar el circuito (con Tesla): una cuadrícula con una pila, cables y
// focos. Se giran las piezas de cable hasta que la corriente llegue a los focos que tienen que prender (y no a los que
// tienen que quedar apagados). La corriente se calcula de verdad: dos focos en serie brillan a la mitad, en paralelo
// brillan completos, y si el cable une los dos polos de la pila sin pasar por un foco, es un cortocircuito.
// Exclusivo de Ciencia (física); el resto de campos no lo usa.

/** Piezas: vacío, cable recto, codo, T, cruz, pila y foco. */
export type Piece = '.' | 'I' | 'L' | 'T' | 'X' | 'B' | 'F';

export interface CircuitoDef {
  /**
   * La cuadrícula, una fila por texto y las celdas separadas por espacios. Cada celda es la pieza y su giro (0 a 3,
   * en cuartos de vuelta): «I0», «L2»… En mayúscula se puede girar; en minúscula está fija («i1», «l0»). La pila
   * («B») y los focos («F») siempre están fijos. «.» es vacío.
   */
  grid: string[];
  /** Qué focos tienen que quedar prendidos, en orden de lectura (de arriba abajo y de izquierda a derecha). */
  on: boolean[];
}

export interface Cell { p: Piece; rot: number; turn: boolean }

/** Lados: 0 norte, 1 este, 2 sur, 3 oeste. */
const DX = [0, 1, 0, -1], DZ = [-1, 0, 1, 0];

/** Lados abiertos de cada pieza sin girar. La pila: + al este y − al oeste. El foco: norte y sur. */
const BASE: Record<Piece, number[]> = { '.': [], I: [0, 2], L: [0, 1], T: [0, 1, 2], X: [0, 1, 2, 3], B: [1, 3], F: [0, 2] };

export function parseGrid(d: CircuitoDef): Cell[][] {
  return d.grid.map((row) => row.trim().split(/\s+/).map((t) => {
    const ch = t[0], P = ch.toUpperCase() as Piece;
    if (!(P in BASE)) throw new Error(`pieza desconocida «${t}»`);
    const rot = Number(t[1] ?? 0);
    if (P !== '.' && !(rot >= 0 && rot <= 3)) throw new Error(`giro inválido «${t}»`);
    return { p: P, rot: P === '.' ? 0 : rot, turn: ch === ch.toUpperCase() && ['I', 'L', 'T'].includes(P) };
  }));
}

/** Lados abiertos de una celda, ya girada. */
export const sides = (c: Cell) => BASE[c.p].map((s) => (s + c.rot) % 4);

export interface Result {
  /** Corriente por cada foco (0 apagado, 1 brillo completo), en orden de lectura. */
  lamps: { x: number; z: number; current: number }[];
  /** Los dos polos de la pila quedaron unidos por cable: nada prende. */
  short: boolean;
  /** Celdas con cable por donde pasa corriente (para dibujarla). */
  live: Set<string>;
}

/** Calcula la corriente: une los cables en nodos y resuelve las tensiones (cada foco es una resistencia igual). */
export function solve(grid: Cell[][]): Result {
  const H = grid.length, W = Math.max(...grid.map((r) => r.length));
  const id = (x: number, z: number, s: number) => (z * W + x) * 4 + s;
  const parent = new Map<number, number>();
  const find = (a: number): number => { let p = parent.get(a) ?? a; if (p !== a) { p = find(p); parent.set(a, p); } return p; };
  const union = (a: number, b: number) => { const ra = find(a), rb = find(b); if (ra !== rb) parent.set(ra, rb); };
  const at = (x: number, z: number) => grid[z]?.[x];
  let P = -1, N = -1;
  const lampEdges: { x: number; z: number; a: number; b: number }[] = [];
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    const c = at(x, z);
    if (!c || c.p === '.') continue;
    const open = sides(c);
    if (['I', 'L', 'T', 'X'].includes(c.p)) for (const s of open.slice(1)) union(id(x, z, open[0]), id(x, z, s));
    if (c.p === 'B') { P = id(x, z, (1 + c.rot) % 4); N = id(x, z, (3 + c.rot) % 4); }
    if (c.p === 'F') lampEdges.push({ x, z, a: id(x, z, open[0]), b: id(x, z, open[1]) });
    // Con el vecino: se unen si los dos lados que se tocan están abiertos
    for (const s of open) {
      const n = at(x + DX[s], z + DZ[s]);
      if (n && n.p !== '.' && sides(n).includes((s + 2) % 4)) union(id(x, z, s), id(x + DX[s], z + DZ[s], (s + 2) % 4));
    }
  }
  const live = new Set<string>();
  const lamps = lampEdges.map((l) => ({ x: l.x, z: l.z, current: 0 }));
  if (P < 0) return { lamps, short: false, live };
  const p = find(P), n = find(N);
  const short = p === n;
  if (!short) {
    // Tensiones: + vale 1 y − vale 0; cada nodo libre queda en el promedio de sus vecinos (Gauss-Seidel)
    const edges = lampEdges.map((l) => [find(l.a), find(l.b)] as const).filter(([a, b]) => a !== b);
    const V = new Map<number, number>([[p, 1], [n, 0]]);
    const nb = new Map<number, number[]>();
    for (const [a, b] of edges) { nb.set(a, [...(nb.get(a) ?? []), b]); nb.set(b, [...(nb.get(b) ?? []), a]); }
    for (const k of nb.keys()) if (!V.has(k)) V.set(k, 0.5);
    for (let it = 0; it < 600; it++) for (const [k, list] of nb) if (k !== p && k !== n) V.set(k, list.reduce((s, m) => s + V.get(m)!, 0) / list.length);
    lampEdges.forEach((l, i) => {
      const a = find(l.a), b = find(l.b);
      const cur = a === b ? 0 : Math.abs(V.get(a)! - V.get(b)!);
      lamps[i].current = cur < 0.02 ? 0 : Math.min(1, cur);
    });
  }
  // Cables con corriente: los que tocan un foco prendido, o todos los del corto
  const hot = new Set<number>();
  if (short) hot.add(p);
  lampEdges.forEach((l, i) => { if (lamps[i].current > 0) { hot.add(find(l.a)); hot.add(find(l.b)); } });
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
    const c = at(x, z);
    if (c && ['I', 'L', 'T', 'X'].includes(c.p) && hot.has(find(id(x, z, sides(c)[0])))) live.add(`${x},${z}`);
  }
  return { lamps, short, live };
}

/** ¿Quedó como se pedía? Sin corto, y cada foco prendido o apagado según `on`. */
export function solved(d: CircuitoDef, grid: Cell[][]): boolean {
  const r = solve(grid);
  return !r.short && r.lamps.length === d.on.length && r.lamps.every((l, i) => (l.current > 0) === d.on[i]);
}

/** Cuántas formas de girar las piezas dejan el circuito resuelto (prueba todas). */
export function countSolutions(d: CircuitoDef): number {
  const grid = parseGrid(d);
  const free = grid.flatMap((row) => row.filter((c) => c.turn));
  let count = 0;
  const rec = (k: number) => {
    if (k === free.length) { if (solved(d, grid)) count++; return; }
    const keep = free[k].rot;
    // El recto y el codo tienen simetrías: igual se prueban los 4 giros (es poco)
    for (let r = 0; r < 4; r++) { free[k].rot = r; rec(k + 1); }
    free[k].rot = keep;
  };
  rec(0);
  return count;
}

/** Errores de un reto de circuito: se entiende, tiene pila y focos, no viene resuelto y tiene solución. */
export function checkCircuito(d: CircuitoDef): string[] {
  let grid: Cell[][];
  try { grid = parseGrid(d); } catch (e) { return [(e as Error).message]; }
  const err: string[] = [];
  const all = grid.flat();
  if (all.filter((c) => c.p === 'B').length !== 1) err.push('tiene que haber una sola pila');
  const lamps = all.filter((c) => c.p === 'F').length;
  if (!lamps) err.push('sin focos');
  if (lamps !== d.on.length) err.push(`hay ${lamps} focos y ${d.on.length} valores en «on»`);
  if (!d.on.some(Boolean)) err.push('algún foco tiene que prender');
  const free = all.filter((c) => c.turn).length;
  if (!free) err.push('no hay piezas para girar');
  if (free > 8) err.push('a lo más 8 piezas para girar');
  if (err.length) return err;
  if (solved(d, grid)) err.push('ya viene resuelto');
  if (!countSolutions(d)) err.push('no tiene solución');
  return err;
}

/** Los giros mínimos (de a cuarto de vuelta, en sentido horario) para resolverlo desde como viene. */
export function minTurns(d: CircuitoDef): number {
  const grid = parseGrid(d);
  const free = grid.flatMap((row) => row.filter((c) => c.turn));
  const start = free.map((c) => c.rot);
  let best = Infinity;
  const rec = (k: number, cost: number) => {
    if (cost >= best) return;
    if (k === free.length) { if (solved(d, grid)) best = cost; return; }
    for (let t = 0; t < 4; t++) { free[k].rot = (start[k] + t) % 4; rec(k + 1, cost + t); }
    free[k].rot = start[k];
  };
  rec(0, 0);
  return best;
}
