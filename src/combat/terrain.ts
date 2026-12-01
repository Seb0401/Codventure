// Escenario destructible (docs/COMBATE.md, bloque 3). Sin dependencias de render ni de las reglas: datos y cálculos
// puros. Los objetos de la arena son estado del combate: tienen vida (en golpes, no en puntos de daño, así valen igual
// en una pelea de nivel 1 que en una de nivel 80), dan cobertura y algunos explotan, caen o dejan vidrio al romperse.
// Las marcas del suelo (grietas, zanjas, cráteres, vidrio) duran lo que dura la pelea.

export type PropKind =
  | 'roca' | 'arbol' | 'cerca' | 'carreta' | 'barril'
  | 'auto' | 'patrulla' | 'caja' | 'puesto' | 'poste' | 'vidriera' | 'tanque_gas'
  | 'pilar' | 'capsula' | 'linterna' | 'escombro' | 'muro_tierra';

export interface PropInfo {
  name: string;
  /** Golpes que aguanta: un golpe leve quita 1, uno fuerte 2, una Definitiva 4. */
  hp: number;
  /** Media: quita un 25 % de los ataques a distancia. Total: tapa los ataques a uno. */
  cover: 'media' | 'total';
  /** Explota al romperse: daña alrededor, quema y deja un cráter. */
  explodes?: boolean;
  /** Cae en línea al romperse (casillas que alcanza). */
  falls?: number;
  /** Deja vidrio en el suelo al romperse. */
  glass?: boolean;
  /** Arde (lo usa el bloque de elementos). */
  flammable?: boolean;
}

export const PROPS: Record<PropKind, PropInfo> = {
  roca: { name: 'Roca', hp: 3, cover: 'total' },
  arbol: { name: 'Árbol', hp: 2, cover: 'total', falls: 2, flammable: true },
  cerca: { name: 'Cerca', hp: 1, cover: 'media', flammable: true },
  carreta: { name: 'Carreta', hp: 2, cover: 'media', flammable: true },
  barril: { name: 'Barril', hp: 1, cover: 'media', explodes: true },
  auto: { name: 'Auto', hp: 3, cover: 'media' },
  patrulla: { name: 'Patrulla', hp: 3, cover: 'media' },
  caja: { name: 'Cajas', hp: 1, cover: 'media', flammable: true },
  puesto: { name: 'Puesto', hp: 1, cover: 'media', flammable: true },
  poste: { name: 'Poste', hp: 2, cover: 'media', falls: 2 },
  vidriera: { name: 'Vidriera', hp: 1, cover: 'total', glass: true },
  tanque_gas: { name: 'Tanque de gas', hp: 1, cover: 'media', explodes: true },
  pilar: { name: 'Pilar', hp: 3, cover: 'total', falls: 3 },
  capsula: { name: 'Cápsula', hp: 2, cover: 'media' },
  linterna: { name: 'Linterna de piedra', hp: 2, cover: 'total' },
  escombro: { name: 'Escombro', hp: 1, cover: 'media' },
  muro_tierra: { name: 'Muro de tierra', hp: 2, cover: 'total' },
};

export interface Prop { kind: PropKind; hp: number; maxHp: number }

/** Marcas del suelo: las tres primeras son terreno áspero (+1 de movimiento); el vidrio corta al empezar el turno encima. */
export type ScarKind = 'grieta' | 'zanja' | 'crater' | 'vidrio' | 'vacio';
export interface Scar { kind: ScarKind; color?: string }
export const ROUGH: ReadonlySet<ScarKind> = new Set(['grieta', 'zanja', 'crater']);

export const SCAR_NAMES: Record<ScarKind, string> = { grieta: 'Grieta', zanja: 'Zanja', crater: 'Cráter', vidrio: 'Vidrio roto', vacio: 'Vacío' };

/** Lo que le pasa al escenario (la vista lo anima en orden). */
export type TerrainFx =
  | { k: 'crack'; x: number; z: number }
  | { k: 'break'; x: number; z: number; kind: PropKind }
  | { k: 'boom'; x: number; z: number }
  | { k: 'fall'; x: number; z: number; dx: number; dz: number; len: number; kind: PropKind }
  | { k: 'scar'; x: number; z: number; scar: Scar }
  | { k: 'prop'; x: number; z: number; kind: PropKind }
  /** Un objeto lanzado (naturaleza arrojadiza) contra (tx, tz). */
  | { k: 'throw'; x: number; z: number; tx: number; tz: number; kind: PropKind };

export const newProp = (kind: PropKind): Prop => ({ kind, hp: PROPS[kind].hp, maxHp: PROPS[kind].hp });

/**
 * Casillas que cruza la línea de tiro entre dos centros (sin contar las puntas). Se mira con una caja algo más chica
 * que la casilla, así que rozar una esquina no tapa el tiro.
 */
export function sightTiles(ax: number, az: number, bx: number, bz: number): [number, number][] {
  const out: [number, number][] = [];
  const seen = new Set<string>([`${ax},${az}`, `${bx},${bz}`]);
  const n = Math.max(Math.abs(bx - ax), Math.abs(bz - az)) * 6;
  for (let i = 1; i < n; i++) {
    const t = i / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
    const tx = Math.round(x), tz = Math.round(z);
    if (Math.abs(x - tx) > 0.42 || Math.abs(z - tz) > 0.42) continue;
    const k = `${tx},${tz}`;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push([tx, tz]);
  }
  return out;
}

// ----- Elementos sobre el suelo (bloque 4) -----

/** Lo que dejan en el suelo las técnicas fuertes de cada elemento. Afecta a todos, de los dos bandos. */
export type GroundKind = 'fuego' | 'hielo' | 'charco' | 'maldito' | 'enredadera';
export interface Ground {
  kind: GroundKind;
  turns: number;
  /** Charco electrificado: rondas que le quedan con corriente. */
  shock?: number;
  /** Fuego que saltó de otro: dura menos y ya no salta por el pasto (solo a lo que arde). */
  spread?: boolean;
}

export const GROUND_INFO: Record<GroundKind, { name: string; text: string; turns: number }> = {
  fuego: { name: 'Fuego', text: 'Quema al empezar el turno encima (también a los que vuelan). Salta a lo que arde y al pasto', turns: 3 },
  hielo: { name: 'Hielo', text: 'Ralentiza al empezar el turno encima. Quien es empujado sobre él resbala una casilla más. Apaga el fuego', turns: 3 },
  charco: { name: 'Charco', text: 'Apaga el fuego y conduce la electricidad. Con corriente, electrocuta', turns: 3 },
  maldito: { name: 'Suelo maldito', text: 'Daña al empezar el turno encima. La luz lo limpia', turns: 3 },
  enredadera: { name: 'Enredaderas', text: 'Ralentizan al empezar el turno encima. Arden', turns: 3 },
};
