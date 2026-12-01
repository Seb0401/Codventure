// Escenario propio de cada pelea: en vez de pelear sobre el mundo abierto (con casas, NPCs y cofres que no
// deberían estar), se arma una arena chica con el suelo del lugar donde empezó la pelea, obstáculos acordes
// (árboles y rocas en el campo, rocas en el desierto, muros en la ciudad) y un borde que la cierra.
// El tamaño depende de la pelea: duelos más chicos, jefes y grupos grandes más amplios.
// Los obstáculos de adentro no van en el mapa: son objetos sueltos que se rompen (combat/terrain.ts).
import type { MapDef } from '../data/types';
import type { PropKind } from '../combat/terrain';
import type { GameMap } from './map';

/** Suelos que se copian tal cual del lugar de origen. */
const FLOORS = new Set(['.', ',', 's', 'r', 'f', 'p', 'g', 'c', 'b', 'w', 'l', 'h']);
const URBAN = new Set(['f', 'p', 'r', 'g']);

export interface ArenaPlan {
  def: MapDef;
  /** Radio de la zona de combate (la arena mide 2·r+1 por lado, más el borde). */
  r: number;
  center: [number, number];
  start: [number, number];
  /** Objetos de la arena (cobertura, barriles, pilares…), en coordenadas de la arena. */
  props: { x: number; z: number; kind: PropKind }[];
}

/** Qué objetos hay según el lugar: cobertura común y lo que explota. */
function propSet(main: string): { cover: PropKind[]; boom: PropKind | null } {
  if (URBAN.has(main)) return { cover: ['caja', 'pilar', 'vidriera', 'puesto', 'poste'], boom: 'tanque_gas' };
  if (main === 's') return { cover: ['roca', 'pilar', 'roca'], boom: 'barril' };
  return { cover: ['arbol', 'roca', 'cerca', 'carreta', 'arbol'], boom: 'barril' };
}

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

/**
 * Arma la arena a partir del mapa de origen. `center` es donde estaba el enemigo y `start` el escuadrón
 * (en coordenadas del mapa de origen); `size` es 'duelo', 'normal' o 'grande'.
 */
export function planArena(src: GameMap, center: [number, number], start: [number, number], size: 'duelo' | 'normal' | 'grande'): ArenaPlan {
  const r = size === 'duelo' ? 4 : size === 'grande' ? 6 : 5;
  const n = 2 * r + 3;                      // zona + borde de una casilla a cada lado
  const mid = r + 1;
  const sx = Math.round((center[0] + start[0]) / 2), sz = Math.round((center[1] + start[1]) / 2);
  const rand = rng(sx * 7919 + sz * 104729 + n);

  // Suelo: el del lugar de origen alrededor del punto medio; lo que no es suelo se cambia por el suelo dominante
  const counts = new Map<string, number>();
  const sample: string[][] = [];
  for (let z = 0; z < n; z++) {
    const row: string[] = [];
    for (let x = 0; x < n; x++) {
      const c = src.ch(sx + x - mid, sz + z - mid);
      const f = c === '~' ? 'w' : FLOORS.has(c) ? c : '';
      if (f && f !== 'w' && f !== 'l') counts.set(f, (counts.get(f) ?? 0) + 1);
      row.push(f);
    }
    sample.push(row);
  }
  const main = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? '.';
  const grid = sample.map((row) => row.map((c) => c || main));
  // Demasiada agua o lava parte la arena: se deja como mucho un tercio
  const wet = grid.flat().filter((c) => c === 'w' || c === 'l').length;
  if (wet > n * n * 0.33) for (const row of grid) for (let x = 0; x < n; x++) if ((row[x] === 'w' || row[x] === 'l') && rand() < 0.6) row[x] = main;

  // Borde según el lugar (no se rompe)
  const urban = URBAN.has(main);
  const sandy = main === 's';
  const border = urban ? '#' : sandy ? 'm' : 'T';
  for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) {
    if (x === 0 || z === 0 || x === n - 1 || z === n - 1) grid[z][x] = rand() < 0.75 ? border : (urban ? '#' : 'm');
  }
  // Objetos: unas pocas casillas sueltas, lejos de las filas donde arrancan los bandos y del centro.
  // Hay al menos un barril o tanque de gas (salvo en los duelos), y la arena queda en espejo para los dos bandos.
  const want = size === 'duelo' ? 3 : size === 'grande' ? 8 : 6;
  const set = propSet(main);
  const props: ArenaPlan['props'] = [];
  const taken = (x: number, z: number) => props.some((p) => Math.abs(p.x - x) <= 1 && Math.abs(p.z - z) <= 1);
  const pick = () => (set.boom && size !== 'duelo' && !props.some((p) => p.kind === set.boom) ? set.boom : set.cover[Math.floor(rand() * set.cover.length)]);
  let placed = 0, tries = 0;
  while (placed < want && tries++ < 200) {
    const x = 1 + Math.floor(rand() * (n - 2)), z = 1 + Math.floor(rand() * (n - 2));
    if (Math.abs(z - mid) <= 0 && Math.abs(x - mid) <= 1) continue;          // el centro, libre
    if (z <= 2 || z >= n - 3) continue;                                      // filas de salida, libres
    if (grid[z][x] !== main || taken(x, z)) continue;          // sin objetos pegados: no se cierran pasillos
    const kind = pick();
    props.push({ x, z, kind });
    // Espejo: el mismo objeto del otro lado
    const mx = n - 1 - x, mz = n - 1 - z;
    if (grid[mz][mx] === main && !taken(mx, mz)) props.push({ x: mx, z: mz, kind });
    placed += 2;
  }

  // Enemigos arriba, escuadrón abajo
  const def: MapDef = {
    id: 'arena_combate', name: 'Arena', theme: src.def.theme, places: [], entities: [],
    spawn: [mid, n - 3], rows: grid.map((row) => row.join('')),
  };
  return { def, r, center: [mid, 2], start: [mid, n - 3], props };
}
