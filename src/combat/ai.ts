// IA del combate: voraz. Prueba cada casilla alcanzable × cada habilidad × cada objetivo y se queda con la mejor.
// Barata para arenas chicas y suficiente para que los enemigos se sientan con intención. También juega por el
// jugador en las pruebas automáticas (scripts/simulate.ts).
import {
  affectedTiles, alive, coverOf, expectedDamage, foes, hostile, key, manhattan, propAt, reachable, targetTiles, unitAt, usableAbilities,
  type CombatState, type CUnit,
} from './rules';
import type { AbilityDef } from '../data/types';
import { PROPS } from './terrain';

export interface Plan {
  move: [number, number] | null;
  ability?: string;
  target?: [number, number];
  concentrate?: boolean;
}

/** ¿Hay un objeto pegado a (x, z) del lado del rival más cercano? */
function covered(s: CombatState, u: CUnit, x: number, z: number) {
  const f = foes(s, u).sort((a, b) => manhattan(a.x, a.z, x, z) - manhattan(b.x, b.z, x, z))[0];
  return !!f && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dz]) => {
    const p = propAt(s, x + dx, z + dz);
    return !!p && !PROPS[p.kind].explodes && manhattan(f.x, f.z, x + dx, z + dz) < manhattan(f.x, f.z, x, z);
  });
}

/** Riesgo de pararse en (x, z): al lado de algo que explota, o sobre vidrio. */
function terrainRisk(s: CombatState, x: number, z: number): number {
  let r = s.scars?.get(key(x, z))?.kind === 'vidrio' ? 6 : 0;
  for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const p = propAt(s, x + dx, z + dz); if (p && PROPS[p.kind].explodes) r += 6; }
  return r;
}

/** Lo que vale reventar lo que explota cerca de los rivales. */
function terrainScore(s: CombatState, u: CUnit, tiles: [number, number][]): number {
  let sc = 0;
  for (const [x, z] of tiles) {
    const p = propAt(s, x, z);
    if (!p || !PROPS[p.kind].explodes || p.hp > 2) continue;
    for (const o of alive(s)) {
      if (manhattan(o.x, o.z, x, z) > 1) continue;
      const dmg = Math.min(o.hp, Math.round(o.maxHp * (o.boss ? 0.08 : 0.2)));
      sc += (hostile(u, o) ? 1 : -1.5) * (dmg + (dmg >= o.hp ? 30 : 0));
    }
  }
  return sc;
}

function scoreAbility(s: CombatState, u: CUnit, a: AbilityDef, tx: number, tz: number): number | null {
  const tiles = affectedTiles(s, u, a, tx, tz);
  if (a.kind === 'attack') {
    let score = 0, hit = 0;
    for (const [x, z] of tiles) {
      const t = unitAt(s, x, z);
      if (!t) continue;
      const dmg = Math.min(t.hp, Math.round(expectedDamage(u, t, a) * (coverOf(s, u, t, a) ? 0.75 : 1)));
      if (hostile(u, t)) { score += dmg + (dmg >= t.hp ? 30 : 0); hit++; } else if (t !== u) score -= dmg * 1.5;
    }
    const boom = terrainScore(s, u, tiles);
    if (!hit && boom <= 0) return null;
    return score + boom + a.cost * 0.5;
  }
  if (a.kind === 'heal') {
    const t = a.shape === 'self' ? u : unitAt(s, tx, tz);
    if (!t) return null;
    const missing = t.maxHp - t.hp;
    return missing < t.maxHp * 0.35 ? null : missing * 0.8;
  }
  // Apoyo: vale si el aliado no lo tiene y hay pelea cerca
  const t = a.shape === 'self' ? u : unitAt(s, tx, tz);
  if (!t || t.statuses.some((st) => a.status?.some((x) => x.id === st.id))) return null;
  return foes(s, t).some((f) => manhattan(f.x, f.z, t.x, t.z) <= 3) ? 14 : null;
}

export function planFor(s: CombatState, u: CUnit): Plan {
  const reach = reachable(s, u);
  const usable = usableAbilities(u).filter((x) => x.ok);
  const origin = { x: u.x, z: u.z };
  let best: Plan & { score: number } = { move: null, score: -Infinity };
  for (const r of reach.values()) {
    u.x = r.x; u.z = r.z;
    for (const { ability: a } of usable) for (const [tx, tz] of targetTiles(s, u, a)) {
      let score = scoreAbility(s, u, a, tx, tz);
      if (score === null) continue;
      score -= r.cost * 0.1 + terrainRisk(s, r.x, r.z);
      if (a.range >= 2 && s.props?.size && covered(s, u, r.x, r.z)) score += 4;
      if (score > best.score) best = { move: [r.x, r.z], ability: a.id, target: [tx, tz], score };
    }
  }
  u.x = origin.x; u.z = origin.z;
  if (best.score > 0) return best;
  return approach(s, u, reach, u.energy < u.maxEnergy);
}

/** Nada al alcance: acercarse al rival más débil y cercano (los de distancia, hasta unas 3 casillas). */
function approach(s: CombatState, u: CUnit, reach: ReturnType<typeof reachable>, concentrate: boolean): Plan {
  const targets = foes(s, u);
  if (!targets.length) return { move: null };
  const ranged = usableAbilities(u).some(({ ability: a }) => a.kind === 'attack' && a.range >= 3);
  const want = ranged ? 3 : 0;
  let bestTile: [number, number] = [u.x, u.z];
  let bestD = Infinity;
  for (const r of reach.values()) {
    const d = Math.min(...targets.map((t) => Math.abs(manhattan(t.x, t.z, r.x, r.z) - want) + t.hp / 200)) + terrainRisk(s, r.x, r.z) * 0.3;
    if (d < bestD) { bestD = d; bestTile = [r.x, r.z]; }
  }
  return { move: key(bestTile[0], bestTile[1]) === key(u.x, u.z) ? null : bestTile, concentrate };
}
