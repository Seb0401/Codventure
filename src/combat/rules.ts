// Reglas del combate táctico por turnos. Puras: sin render ni DOM, así las usan la vista, la IA y la simulación.
// Basadas en NewVoid, sin nada de franquicias: grilla, iniciativa por VEL, habilidades (conceptos), estados, jefes con
// fases, escenario destructible y la barra de Definitiva.
import { getAbility, getUnit, abilityById } from '../data/registry';
import type { AbilityDef, ElementId, StatusId } from '../data/types';
import { rand } from '../game/rng';
import { PROPS, ROUGH, newProp, sightTiles, type Ground, type Prop, type PropKind, type Scar, type TerrainFx } from './terrain';

export type TileEffect = 'lava' | 'heal' | null;

export interface CombatGrid {
  walkable(x: number, z: number): boolean;
  cost(x: number, z: number): number;
  effect(x: number, z: number): TileEffect;
  blocksLine(x: number, z: number): boolean;
}

export interface Status { id: StatusId; turns: number; value: number }

export interface CUnit {
  uid: number;
  defId: string;
  /** Id del miembro del grupo (si es del jugador). */
  memberId?: string;
  name: string;
  team: 'player' | 'enemy';
  x: number;
  z: number;
  hp: number;
  maxHp: number;
  atk: number;
  def: number;
  mov: number;
  spd: number;
  energy: number;
  maxEnergy: number;
  element: ElementId;
  resist: Partial<Record<ElementId, number>>;
  basic: string;
  abilities: string[];
  cooldowns: Record<string, number>;
  statuses: Status[];
  moved: boolean;
  acted: boolean;
  level: number;
  boss: boolean;
  xp: number;
  coins: number;
  drops: { item: string; chance: number }[];
  traits?: string[];
  /** Fases de jefe ya disparadas. */
  phaseIdx?: number;
  /** Barra de Definitiva (0-100): se llena peleando. */
  power?: number;
  /** Defensa del QTE contra el próximo golpe: 0 = esquivó, < 1 = bloqueo, > 1 = expuesto. */
  guard?: number;
  /** Resultado del QTE de ataque para la próxima habilidad. */
  strike?: { mult: number; crit?: boolean };
  /** Invocado por otra unidad (se va si cae quien lo trajo). */
  summoner?: number;
}

export interface Zone { x0: number; z0: number; x1: number; z1: number }

export interface CombatState {
  units: CUnit[];
  zone: Zone;
  grid: CombatGrid;
  round: number;
  /** Fila de iniciativa de la ronda (uids por VEL). Uno actúa por turno. */
  queue?: number[];
  /** Índice del turno dentro de `queue`. */
  phase: number;
  over?: 'win' | 'lose';
  /** Habilidades vistas (van a la Enciclopedia). */
  witnessed: Set<string>;
  /** Objetos de la arena que se rompen, por casilla. */
  props?: Map<string, Prop>;
  /** Marcas del suelo: grietas, cráteres, vidrio. */
  scars?: Map<string, Scar>;
  /** Elementos sobre el suelo (fuego, hielo…): reservado para campos que los usen. */
  ground?: Map<string, Ground>;
}

export type CombatEvent =
  | { type: 'move'; uid: number; path: [number, number][] }
  | { type: 'cast'; uid: number; ability: AbilityDef; tiles: [number, number][]; target: [number, number] }
  | { type: 'damage'; uid: number; amount: number; crit: boolean; mult: number }
  | { type: 'heal'; uid: number; amount: number }
  | { type: 'energy'; uid: number; amount: number }
  | { type: 'status'; uid: number; status: StatusId }
  | { type: 'death'; uid: number }
  | { type: 'stunned'; uid: number }
  | { type: 'phase'; uid: number; name: string; text: string; arena?: { sky: string; fog: string; light: string } }
  | { type: 'summon'; uid: number }
  | { type: 'dodge'; uid: number }
  | { type: 'react'; uid: number; text: string; color: string }
  | { type: 'terrain'; fx: TerrainFx[] };

export const key = (x: number, z: number) => `${x},${z}`;
export const manhattan = (ax: number, az: number, bx: number, bz: number) => Math.abs(ax - bx) + Math.abs(az - bz);
const DIRS: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export function inZone(s: CombatState, x: number, z: number) {
  return x >= s.zone.x0 && x <= s.zone.x1 && z >= s.zone.z0 && z <= s.zone.z1;
}
export const alive = (s: CombatState) => s.units.filter((u) => u.hp > 0);
export function unitAt(s: CombatState, x: number, z: number) {
  return s.units.find((u) => u.hp > 0 && u.x === x && u.z === z);
}
export const propAt = (s: CombatState, x: number, z: number) => s.props?.get(key(x, z));
/** Se puede pisar: el suelo lo permite y no hay un objeto entero encima. */
export const passable = (s: CombatState, x: number, z: number) => s.grid.walkable(x, z) && !s.props?.has(key(x, z));
/** Costo de entrar a la casilla: el suelo roto suma 1. */
export function stepCost(s: CombatState, x: number, z: number) {
  const sc = s.scars?.get(key(x, z));
  return s.grid.cost(x, z) + (sc && ROUGH.has(sc.kind) ? 1 : 0);
}
export const foes = (s: CombatState, u: CUnit) => alive(s).filter((o) => o.team !== u.team);
export const friends = (s: CombatState, u: CUnit) => alive(s).filter((o) => o.team === u.team);
export const hostile = (u: CUnit, t: CUnit) => t.team !== u.team;

// ----- Stats efectivos -----

const statusSum = (u: CUnit, ids: StatusId[]) => u.statuses.filter((st) => ids.includes(st.id)).reduce((a, st) => a + st.value, 0);
export const hasStatus = (u: CUnit, id: StatusId) => u.statuses.some((st) => st.id === id);
export const hasTrait = (u: CUnit, t: string) => !!u.traits?.includes(t);
export const effAtk = (u: CUnit) => u.atk + statusSum(u, ['potenciado']);
export const effDef = (u: CUnit) => Math.max(0, u.def + statusSum(u, ['protegido']) - statusSum(u, ['corroido']));
export const effMov = (u: CUnit) => Math.max(1, u.mov - (hasStatus(u, 'ralentizado') ? 2 : 0));

// ----- Movimiento -----

export interface Reach { cost: number; prev: string | null; x: number; z: number }
type ReachMap = Map<string, Reach> & { all?: Map<string, Reach> };

/** Casillas a las que puede llegar (Dijkstra). Se atraviesa a los aliados, pero no se termina encima. */
export function reachable(s: CombatState, u: CUnit): ReachMap {
  const out: ReachMap = new Map();
  if (u.moved) { out.set(key(u.x, u.z), { cost: 0, prev: null, x: u.x, z: u.z }); return out; }
  const max = effMov(u);
  const start: Reach = { cost: 0, prev: null, x: u.x, z: u.z };
  const open: Reach[] = [start];
  const all = new Map<string, Reach>([[key(u.x, u.z), start]]);
  while (open.length) {
    open.sort((a, b) => a.cost - b.cost);
    const cur = open.shift()!;
    for (const [dx, dz] of DIRS) {
      const nx = cur.x + dx, nz = cur.z + dz;
      if (!inZone(s, nx, nz) || !passable(s, nx, nz)) continue;
      const occ = unitAt(s, nx, nz);
      if (occ && occ.team !== u.team) continue;
      const c = cur.cost + stepCost(s, nx, nz);
      if (c > max) continue;
      const k = key(nx, nz);
      if ((all.get(k)?.cost ?? Infinity) <= c) continue;
      const r = { cost: c, prev: key(cur.x, cur.z), x: nx, z: nz };
      all.set(k, r);
      open.push(r);
    }
  }
  for (const [k, r] of all) { const occ = unitAt(s, r.x, r.z); if (!occ || occ === u) out.set(k, r); }
  out.all = all;
  return out;
}

export function pathTo(reach: ReachMap, x: number, z: number): [number, number][] {
  const all = reach.all ?? reach;
  const path: [number, number][] = [];
  let cur = all.get(key(x, z));
  while (cur) { path.unshift([cur.x, cur.z]); cur = cur.prev ? all.get(cur.prev) : undefined; }
  return path;
}

export function moveUnit(s: CombatState, u: CUnit, x: number, z: number, reach = reachable(s, u)): CombatEvent[] {
  if (!reach.has(key(x, z))) return [];
  const path = pathTo(reach, x, z);
  u.x = x; u.z = z; u.moved = true;
  return [{ type: 'move', uid: u.uid, path }];
}

// ----- Habilidades -----

export interface Usable { ability: AbilityDef; ok: boolean; reason?: string }

export function usableAbilities(u: CUnit): Usable[] {
  const check = (a: AbilityDef): Usable => {
    if (u.acted) return { ability: a, ok: false, reason: 'Ya actuó' };
    if ((u.cooldowns[a.id] ?? 0) > 0) return { ability: a, ok: false, reason: `Enfriamiento ${u.cooldowns[a.id]}` };
    if (u.energy < a.cost) return { ability: a, ok: false, reason: 'Sin energía' };
    return { ability: a, ok: true };
  };
  return [u.basic, ...u.abilities].map((id) => check(getAbility(id)));
}

/** Casillas que se pueden elegir como objetivo. */
export function targetTiles(s: CombatState, u: CUnit, a: AbilityDef): [number, number][] {
  if (a.shape === 'self' || a.shape === 'around') return [[u.x, u.z]];
  if (a.shape === 'line') return DIRS.map(([dx, dz]) => [u.x + dx, u.z + dz] as [number, number]).filter(([x, z]) => inZone(s, x, z));
  const out: [number, number][] = [];
  for (let x = u.x - a.range; x <= u.x + a.range; x++) for (let z = u.z - a.range; z <= u.z + a.range; z++) {
    const d = manhattan(x, z, u.x, u.z);
    if (d > a.range || !inZone(s, x, z)) continue;
    if (a.shape === 'area') { out.push([x, z]); continue; }
    const t = unitAt(s, x, z);
    if (a.shape === 'ally' || a.kind === 'heal') { if (t && t.team === u.team) out.push([x, z]); continue; }
    if (d < 1 || !((t && hostile(u, t)) || (a.kind === 'attack' && propAt(s, x, z)))) continue;
    if (d >= 2 && sightBlocked(s, u.x, u.z, x, z)) continue;
    out.push([x, z]);
  }
  return out;
}

/** ¿Un objeto de cobertura total (o una pared) tapa el tiro entre las dos casillas? */
export function sightBlocked(s: CombatState, ax: number, az: number, bx: number, bz: number) {
  for (const [x, z] of sightTiles(ax, az, bx, bz)) {
    if (s.grid.blocksLine(x, z)) return true;
    const p = propAt(s, x, z);
    if (p && PROPS[p.kind].cover === 'total') return true;
  }
  return false;
}

/** Objeto que cubre a `t` de un tiro a distancia de `u`: pegado al blanco y del lado del que viene el tiro. */
export function coverOf(s: CombatState, u: CUnit, t: CUnit, a: AbilityDef): [number, number] | null {
  if (a.shape !== 'single' || manhattan(u.x, u.z, t.x, t.z) < 2 || !s.props?.size) return null;
  const d = manhattan(u.x, u.z, t.x, t.z);
  for (const [dx, dz] of DIRS) {
    const x = t.x + dx, z = t.z + dz;
    if (propAt(s, x, z) && manhattan(u.x, u.z, x, z) < d) return [x, z];
  }
  return null;
}

/** Casillas afectadas al lanzar sobre un objetivo. */
export function affectedTiles(s: CombatState, u: CUnit, a: AbilityDef, tx: number, tz: number): [number, number][] {
  if (a.shape === 'line') {
    const dx = Math.sign(tx - u.x), dz = Math.sign(tz - u.z);
    const out: [number, number][] = [];
    for (let i = 1; i <= a.range; i++) {
      const x = u.x + dx * i, z = u.z + dz * i;
      if (!inZone(s, x, z) || s.grid.blocksLine(x, z)) break;
      out.push([x, z]);
    }
    return out;
  }
  if (a.shape === 'area' || a.shape === 'around') {
    const r = a.area ?? 1;
    const cx = a.shape === 'around' ? u.x : tx, cz = a.shape === 'around' ? u.z : tz;
    const out: [number, number][] = [];
    for (let x = cx - r; x <= cx + r; x++) for (let z = cz - r; z <= cz + r; z++) {
      if (manhattan(x, z, cx, cz) > r || !inZone(s, x, z)) continue;
      if (a.shape === 'around' && x === u.x && z === u.z) continue;
      out.push([x, z]);
    }
    return out;
  }
  return [[tx, tz]];
}

// ----- Daño -----

export function damageRoll(u: CUnit, t: CUnit, a: AbilityDef, rng = rand) {
  const mult = t.resist[a.element] ?? 1;
  const crit = rng() < (a.critChance ?? 0.05);
  const variance = 0.9 + rng() * 0.2;
  const raw = (effAtk(u) + a.power) * mult * (30 / (30 + effDef(t))) * variance * (crit ? a.critMult ?? 1.5 : 1);
  return { amount: Math.max(1, Math.round(raw)), crit, mult };
}

/** Daño esperado (sin azar) para la IA y las previsualizaciones. */
export function expectedDamage(u: CUnit, t: CUnit, a: AbilityDef) {
  const mult = t.resist[a.element] ?? 1;
  return Math.max(1, Math.round((effAtk(u) + a.power) * mult * (30 / (30 + effDef(t))))) * (a.hits ?? 1);
}

function applyStatus(t: CUnit, id: StatusId, turns: number, value = 0) {
  const ex = t.statuses.find((st) => st.id === id);
  if (ex) { ex.turns = Math.max(ex.turns, turns); ex.value = Math.max(ex.value, value); } else t.statuses.push({ id, turns, value });
}

function hurt(s: CombatState, t: CUnit, amount: number, ev: CombatEvent[], crit = false, mult = 1, by?: CUnit) {
  if (t.guard !== undefined && by) {
    // QTE de defensa: 0 = esquivó, < 1 = bloqueo, > 1 = se equivocó
    if (t.guard === 0) { t.guard = undefined; ev.push({ type: 'dodge', uid: t.uid }); return; }
    amount = Math.max(1, Math.round(amount * t.guard));
    ev.push({ type: 'react', uid: t.uid, text: t.guard > 1 ? '¡Expuesto!' : t.guard <= 0.35 ? '¡Bloqueo perfecto!' : '¡Bloqueo!', color: t.guard > 1 ? '#ff7a3d' : '#5ec8ff' });
    t.guard = undefined;
  }
  t.hp = Math.max(0, t.hp - amount);
  ev.push({ type: 'damage', uid: t.uid, amount, crit, mult });
  // La Definitiva se llena golpeando y recibiendo golpes
  if (by && by.team === 'player') by.power = Math.min(100, (by.power ?? 0) + Math.min(25, (amount / t.maxHp) * 120));
  if (t.team === 'player') t.power = Math.min(100, (t.power ?? 0) + Math.min(20, (amount / t.maxHp) * 80));
  if (t.hp <= 0) {
    t.statuses = [];
    ev.push({ type: 'death', uid: t.uid });
    // Sin quien los invocó, sus secuaces se van
    for (const m of s.units) if (m.hp > 0 && m.summoner === t.uid) { m.hp = 0; ev.push({ type: 'react', uid: m.uid, text: 'Se desvanece', color: '#c23cff' }, { type: 'death', uid: m.uid }); }
  } else checkPhases(s, t, ev);
  checkOver(s);
}

// ----- Jefes -----

/** Enemigo listo para pelear (también lo usan las invocaciones de los jefes). */
export function makeEnemy(id: string, uid: number, x: number, z: number, level: number): CUnit {
  const d = getUnit(id);
  const g = d.growth ?? {};
  const k = level - 1;
  const hp = Math.round(d.stats.hp + (g.hp ?? d.stats.hp * 0.1) * k);
  return {
    uid, defId: id, name: d.name, team: 'enemy', x, z,
    hp, maxHp: hp, atk: Math.round(d.stats.atk + (g.atk ?? 1) * k), def: Math.round(d.stats.def + (g.def ?? 0.5) * k), mov: d.stats.mov, spd: Math.round(d.stats.spd + (g.spd ?? 0) * k),
    energy: Math.ceil(d.stats.energy / 2), maxEnergy: d.stats.energy, element: d.element, resist: d.resist ?? {},
    basic: d.basic ?? 'golpe', abilities: [...d.abilities, ...(d.learns ?? []).filter((l) => level >= l.level).map((l) => l.ability)],
    cooldowns: {}, statuses: [], moved: false, acted: false, level, boss: !!d.boss,
    xp: Math.round((d.xp ?? Math.max(10, Math.round(d.stats.hp / 2))) * (1 + k * 0.25)),
    coins: Math.round((d.coins ?? Math.max(3, Math.round(d.stats.hp / 6))) * (1 + k * 0.2)),
    drops: d.drops ?? [], traits: d.traits,
  };
}

/** Casilla libre más cercana a (x, z) dentro de la zona. */
function freeNear(s: CombatState, x: number, z: number): [number, number] | null {
  for (let r = 1; r <= 4; r++) for (let dx = -r; dx <= r; dx++) for (let dz = -r; dz <= r; dz++) {
    if (Math.abs(dx) + Math.abs(dz) !== r) continue;
    const nx = x + dx, nz = z + dz;
    if (inZone(s, nx, nz) && passable(s, nx, nz) && !unitAt(s, nx, nz)) return [nx, nz];
  }
  return null;
}

/** Si el jefe bajó del umbral de su próxima fase, cambia (una fase por golpe). */
function checkPhases(s: CombatState, t: CUnit, ev: CombatEvent[]) {
  if (t.team !== 'enemy') return;
  const idx = t.phaseIdx ?? 0;
  const ph = getUnit(t.defId).phases?.[idx];
  if (!ph || t.hp > t.maxHp * ph.atHp) return;
  t.phaseIdx = idx + 1;
  ev.push({ type: 'phase', uid: t.uid, name: ph.name, text: ph.text, arena: ph.arena });
  if (ph.heal) {
    const amount = Math.min(t.maxHp - t.hp, Math.round(t.maxHp * ph.heal));
    if (amount) { t.hp += amount; ev.push({ type: 'heal', uid: t.uid, amount }); }
  }
  for (const st of ph.status ?? []) { applyStatus(t, st.id, st.turns, st.value); ev.push({ type: 'status', uid: t.uid, status: st.id }); }
  if (ph.abilities) t.abilities = [...new Set([...t.abilities, ...ph.abilities])];
  // Invoca como mucho un secuaz por rival en pie
  for (const id of (ph.summon ?? []).slice(0, Math.max(1, foes(s, t).length))) {
    const at = freeNear(s, t.x, t.z);
    if (!at) break;
    const uid = Math.max(...s.units.map((u) => u.uid)) + 1;
    const m = makeEnemy(id, uid, at[0], at[1], Math.max(1, t.level - 1));
    m.acted = m.moved = true;
    m.summoner = t.uid;
    m.xp = Math.round(m.xp / 2); m.coins = 0; m.drops = [];
    s.units.push(m);
    ev.push({ type: 'summon', uid });
  }
}

// ----- Usar una habilidad -----

export function useAbility(s: CombatState, u: CUnit, abilityId: string, tx: number, tz: number, rng = rand): CombatEvent[] {
  const a = getAbility(abilityId);
  const free = abilityId.startsWith('ult:');
  if (!free && !usableAbilities(u).find((x) => x.ability.id === abilityId)?.ok) return [];
  const ev: CombatEvent[] = [];
  const tiles = affectedTiles(s, u, a, tx, tz);
  if (!free) {
    u.energy -= a.cost;
    if (a.cooldown > 0) u.cooldowns[a.id] = a.cooldown + 1;
  }
  u.acted = true;
  u.moved = true;
  s.witnessed.add(a.id);
  ev.push({ type: 'cast', uid: u.uid, ability: a, tiles, target: [tx, tz] });
  // Confundido: a veces el golpe se va a otro lado
  if (a.kind === 'attack' && hasStatus(u, 'confundido') && rng() < 0.5) {
    ev.push({ type: 'react', uid: u.uid, text: '¡Se confunde!', color: '#c23cff' });
    u.strike = undefined;
    return ev;
  }
  const targets = tiles.map(([x, z]) => unitAt(s, x, z)).filter((t): t is CUnit => !!t);

  if (a.kind === 'attack') {
    for (const t of targets) {
      if (!hostile(u, t)) continue;
      let rm = 1;
      // Cobertura: el objeto que lo tapa se lleva parte del tiro
      const cov = coverOf(s, u, t, a);
      if (cov) {
        rm *= 0.75;
        ev.push({ type: 'react', uid: t.uid, text: 'Cubierto −25 %', color: '#9ab' });
        damageProp(s, cov[0], cov[1], 1, u, ev);
      }
      // Flanqueo: un aliado del atacante del otro lado del blanco
      const flank = s.units.some((o) => o !== u && o.hp > 0 && o.team === u.team && o.x === 2 * t.x - u.x && o.z === 2 * t.z - u.z);
      if (flank) ev.push({ type: 'react', uid: t.uid, text: 'Flanqueo +20 %', color: '#ffd23d' });
      let dealt = 0;
      for (let hn = 0; hn < (a.hits ?? 1) && t.hp > 0; hn++) {
        const r = damageRoll(u, t, a, rng);
        const st = u.strike;
        const crit = r.crit || !!st?.crit;
        const amount = Math.max(1, Math.round(r.amount * rm * (flank ? 1.2 : 1) * (st?.mult ?? 1) * (st?.crit && !r.crit ? a.critMult ?? 1.5 : 1)));
        dealt += amount;
        hurt(s, t, amount, ev, crit, r.mult, u);
      }
      if (t.hp > 0 && dealt > 0) for (const st of a.status ?? []) {
        if ((st.target ?? 'target') !== 'target') continue;
        if (rng() < (st.chance ?? 1)) { applyStatus(t, st.id, st.turns, st.value); ev.push({ type: 'status', uid: t.uid, status: st.id }); }
      }
    }
    strikeTerrain(s, u, a, tiles, ev);
  } else if (a.kind === 'heal') {
    const list = a.shape === 'self' ? [u] : targets.filter((t) => t.team === u.team);
    for (const t of list) {
      const amount = Math.min(t.maxHp - t.hp, Math.round(a.power + effAtk(u) * 0.5));
      t.hp += amount;
      ev.push({ type: 'heal', uid: t.uid, amount });
    }
  }
  // Estados de apoyo: sobre el blanco aliado (buff) o sobre uno mismo
  if (a.kind !== 'attack') for (const t of a.shape === 'self' ? [u] : targets.filter((x) => x.team === u.team)) for (const st of a.status ?? []) {
    if (st.target === 'self') continue;
    applyStatus(t, st.id, st.turns, st.value);
    ev.push({ type: 'status', uid: t.uid, status: st.id });
  }
  for (const st of a.status ?? []) {
    if (st.target !== 'self') continue;
    applyStatus(u, st.id, st.turns, st.value);
    ev.push({ type: 'status', uid: u.uid, status: st.id });
  }
  u.strike = undefined;
  return ev;
}

/** Contraataque tras un bloqueo perfecto. */
export function counterAttack(s: CombatState, t: CUnit, attacker: CUnit): CombatEvent[] {
  const ev: CombatEvent[] = [];
  if (t.hp <= 0 || attacker.hp <= 0) return ev;
  ev.push({ type: 'react', uid: t.uid, text: '¡Contraataque!', color: '#5ec8ff' });
  hurt(s, attacker, Math.max(1, Math.round(effAtk(t) * 0.6 * (30 / (30 + effDef(attacker))))), ev, false, 1, t);
  return ev;
}

/** La Definitiva: la habilidad de ataque más fuerte del personaje, potenciada. */
export function ultimateFor(u: CUnit): AbilityDef | null {
  const list = [u.basic, ...u.abilities].map((id) => abilityById.get(id)).filter((a): a is AbilityDef => !!a && a.kind === 'attack');
  if (!list.length) return null;
  const a = list.reduce((b, x) => (x.power * (x.hits ?? 1) > b.power * (b.hits ?? 1) ? x : b));
  const id = `ult:${a.id}`;
  let ult = abilityById.get(id);
  if (!ult) {
    ult = { ...a, id, name: `${a.name} · Definitiva`, power: Math.round(a.power * 2.4 + 12), cost: 0, cooldown: 0, range: Math.max(1, a.range) + 1, critChance: 0.3,
      area: a.shape === 'area' || a.shape === 'around' ? (a.area ?? 1) + 1 : a.area, description: `Definitiva: ${a.description}` };
    abilityById.set(id, ult);
  }
  return ult;
}

export function useUltimate(s: CombatState, u: CUnit, tx: number, tz: number): CombatEvent[] {
  const ult = ultimateFor(u);
  if (!ult || (u.power ?? 0) < 100 || u.acted) return [];
  const ev = useAbility(s, u, ult.id, tx, tz);
  u.power = 0;
  return ev;
}

/** Acción universal: concentrarse (recupera energía). */
export function concentrate(u: CUnit): CombatEvent[] {
  if (u.acted) return [];
  const amount = Math.min(u.maxEnergy - u.energy, 3);
  u.energy += amount;
  u.acted = true;
  u.moved = true;
  return [{ type: 'energy', uid: u.uid, amount }];
}

/** Objeto del inventario en combate (curar o recuperar energía a un aliado). */
export function useItem(u: CUnit, t: CUnit, it: { heal?: number | 'full'; energy?: number | 'full' }): CombatEvent[] {
  const ev: CombatEvent[] = [];
  if (it.heal) { const amount = Math.min(t.maxHp - t.hp, it.heal === 'full' ? t.maxHp : it.heal); t.hp += amount; ev.push({ type: 'heal', uid: t.uid, amount }); }
  if (it.energy) { const amount = Math.min(t.maxEnergy - t.energy, it.energy === 'full' ? t.maxEnergy : it.energy); t.energy += amount; ev.push({ type: 'energy', uid: t.uid, amount }); }
  u.acted = true;
  u.moved = true;
  return ev;
}

// ----- Turnos -----

export function buildQueue(s: CombatState) {
  s.queue = alive(s).sort((a, b) => b.spd - a.spd || (a.team === b.team ? 0 : a.team === 'player' ? -1 : 1) || a.uid - b.uid).map((u) => u.uid);
  s.phase = 0;
}
/** La unidad a la que le toca. */
export function activeUnit(s: CombatState): CUnit | undefined {
  if (!s.queue) buildQueue(s);
  const id = s.queue![s.phase];
  const u = s.units.find((x) => x.uid === id);
  return u && u.hp > 0 ? u : undefined;
}
/** Los que vienen (barra de iniciativa): resto de la ronda y la siguiente. */
export function upcoming(s: CombatState): { u: CUnit; next: boolean }[] {
  if (!s.queue) buildQueue(s);
  const now = s.queue!.slice(s.phase).map((id) => s.units.find((x) => x.uid === id)).filter((u): u is CUnit => !!u && u.hp > 0).map((u) => ({ u, next: false }));
  const next = alive(s).sort((a, b) => b.spd - a.spd || (a.team === b.team ? 0 : a.team === 'player' ? -1 : 1) || a.uid - b.uid).map((u) => ({ u, next: true }));
  return [...now, ...next];
}

/** Empieza el turno de la unidad activa: enfriamientos, energía, estados y casillas especiales. */
export function startPhase(s: CombatState): CombatEvent[] {
  const ev: CombatEvent[] = [];
  const u = activeUnit(s);
  if (!u) return ev;
  u.moved = false;
  u.acted = false;
  for (const k of Object.keys(u.cooldowns)) u.cooldowns[k] = Math.max(0, u.cooldowns[k] - 1);
  if (u.energy < u.maxEnergy) u.energy += 1;
  if (s.scars?.get(key(u.x, u.z))?.kind === 'vidrio') {
    ev.push({ type: 'react', uid: u.uid, text: 'Vidrio', color: '#bfe8ff' });
    hurt(s, u, Math.max(1, Math.round(u.maxHp * 0.05)), ev);
  }
  const eff = s.grid.effect(u.x, u.z);
  if (eff === 'lava' && u.hp > 0) hurt(s, u, Math.max(1, Math.round(u.maxHp * 0.08)), ev);
  if (eff === 'heal' && u.hp > 0) {
    const amount = Math.min(u.maxHp - u.hp, Math.round(u.maxHp * 0.12));
    if (amount) { u.hp += amount; ev.push({ type: 'heal', uid: u.uid, amount }); }
  }
  for (const st of u.statuses) {
    if (u.hp <= 0) break;
    if (st.id === 'quemado') hurt(s, u, Math.max(1, Math.round(u.maxHp * 0.06)), ev);
    if (st.id === 'regenerando') {
      const amount = Math.min(u.maxHp - u.hp, st.value || Math.round(u.maxHp * 0.08));
      if (amount) { u.hp += amount; ev.push({ type: 'heal', uid: u.uid, amount }); }
    }
  }
  if (u.hp > 0 && hasStatus(u, 'aturdido')) { u.moved = true; u.acted = true; ev.push({ type: 'stunned', uid: u.uid }); }
  // Las duraciones se descuentan al inicio del turno del afectado
  u.statuses = u.statuses.map((st) => ({ ...st, turns: st.turns - 1 })).filter((st) => st.turns > 0);
  return ev;
}

/** Pasa al siguiente de la fila (y a otra ronda al terminarla). */
export function endPhase(s: CombatState): CombatEvent[] {
  if (s.over) return [];
  if (!s.queue) buildQueue(s);
  s.phase++;
  let guard = 0;
  while (!activeUnit(s) && guard++ < 500) {
    if (s.phase >= s.queue!.length) { s.round++; buildQueue(s); } else s.phase++;
  }
  return startPhase(s);
}

export function checkOver(s: CombatState) {
  if (s.over) return;
  if (!alive(s).some((u) => u.team === 'enemy')) s.over = 'win';
  else if (!alive(s).some((u) => u.team === 'player')) s.over = 'lose';
}

// ----- Escenario destructible (combat/terrain.ts) -----

/** Los ataques golpean los objetos de las casillas que alcanzan: los fuertes rompen más. */
function strikeTerrain(s: CombatState, u: CUnit, a: AbilityDef, tiles: [number, number][], ev: CombatEvent[]) {
  if (!s.props?.size) return;
  const pts = a.id.startsWith('ult:') ? 4 : a.power * (a.hits ?? 1) >= 12 ? 2 : 1;
  for (const [x, z] of tiles) if (propAt(s, x, z)) damageProp(s, x, z, pts, u, ev);
}

/** Le quita golpes a un objeto. Si se rompe: explota, cae o deja vidrio. `by` da la dirección de la caída. */
export function damageProp(s: CombatState, x: number, z: number, pts: number, by: { x: number; z: number } | null, ev: CombatEvent[]) {
  const p = propAt(s, x, z);
  if (!p) return;
  p.hp -= pts;
  if (p.hp > 0) { ev.push({ type: 'terrain', fx: [{ k: 'crack', x, z }] }); return; }
  s.props!.delete(key(x, z));
  const info = PROPS[p.kind];
  const fx: TerrainFx[] = [];
  if (info.explodes) {
    fx.push({ k: 'boom', x, z });
    const sc: Scar = { kind: 'crater' };
    (s.scars ??= new Map()).set(key(x, z), sc);
    fx.push({ k: 'scar', x, z, scar: sc });
    ev.push({ type: 'terrain', fx });
    // Daña a todos los de alrededor (de los dos bandos) y rompe los objetos vecinos: hay reacción en cadena
    for (const o of alive(s)) {
      if (manhattan(o.x, o.z, x, z) > 1) continue;
      hurt(s, o, Math.max(1, Math.round(o.maxHp * (o.boss ? 0.08 : 0.2))), ev, true, 1);
      if (o.hp > 0) { applyStatus(o, 'quemado', 2, 0); ev.push({ type: 'status', uid: o.uid, status: 'quemado' }); }
    }
    for (const [dx, dz] of DIRS) damageProp(s, x + dx, z + dz, 2, { x, z }, ev);
    return;
  }
  if (info.falls) {
    // Cae lejos de quien lo rompió, sobre lo que haya en la línea
    let dx = Math.sign(x - (by?.x ?? x)), dz = Math.sign(z - (by?.z ?? z - 1));
    if (dx && dz) { if (rand() < 0.5) dx = 0; else dz = 0; }
    if (!dx && !dz) dz = 1;
    let len = 0;
    for (let i = 1; i <= info.falls; i++) { if (!inZone(s, x + dx * i, z + dz * i) || !s.grid.walkable(x + dx * i, z + dz * i)) break; len = i; }
    fx.push({ k: 'fall', x, z, dx, dz, len, kind: p.kind });
    ev.push({ type: 'terrain', fx });
    for (let i = 1; i <= len; i++) {
      const fx2 = x + dx * i, fz = z + dz * i;
      const o = unitAt(s, fx2, fz);
      if (o) { ev.push({ type: 'react', uid: o.uid, text: `¡Le cae ${info.name.toLowerCase()}!`, color: '#ff9a3d' }); hurt(s, o, Math.max(1, Math.round(o.maxHp * (o.boss ? 0.05 : 0.12))), ev); }
      damageProp(s, fx2, fz, 2, { x, z }, ev);
    }
    const ex = x + dx * len, ez = z + dz * len;
    if (len && passable(s, ex, ez) && !unitAt(s, ex, ez)) {
      (s.props ??= new Map()).set(key(ex, ez), newProp('escombro'));
      ev.push({ type: 'terrain', fx: [{ k: 'prop', x: ex, z: ez, kind: 'escombro' }] });
    }
    return;
  }
  fx.push({ k: 'break', x, z, kind: p.kind });
  if (info.glass) {
    const sc: Scar = { kind: 'vidrio' };
    (s.scars ??= new Map()).set(key(x, z), sc);
    fx.push({ k: 'scar', x, z, scar: sc });
  }
  ev.push({ type: 'terrain', fx });
}

/** Arma el estado del escenario a partir de los objetos de la arena (world/arena.ts). */
export function setupTerrain(s: CombatState, props: { x: number; z: number; kind: PropKind }[]) {
  s.props = new Map(props.map((p) => [key(p.x, p.z), newProp(p.kind)]));
  s.scars = new Map();
}
