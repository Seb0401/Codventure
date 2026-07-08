import type { TierName } from "@/content/types";

/** Valores de XP definidos en el GDD (docs/GAME_RULES.md §7). */
export const LESSON_XP = 30;
export const CONTRACT_XP = 40;
export const MISSION_XP: Record<1 | 2 | 3, number> = { 1: 10, 2: 25, 3: 50 };
export const BOSS_XP: Record<TierName, number> = {
  bronze: 100,
  silver: 150,
  gold: 250,
};

export const FIRST_TRY_MULTIPLIER = 1.5;
export const HINT_PENALTY = 0.2;
export const MIN_HINT_MULTIPLIER = 0.4;
/** "Sin un rasguño": derrotar a un jefe sin perder vidas. */
export const FLAWLESS_MULTIPLIER = 1.5;

export interface Rank {
  id: string;
  name: string;
  emoji: string;
  minXp: number;
}

/** Rangos de Gremio, de menor a mayor (GDD §1). */
export const RANKS: readonly Rank[] = [
  { id: "novato", name: "Novato", emoji: "🪵", minXp: 0 },
  { id: "aprendiz", name: "Aprendiz", emoji: "🥉", minXp: 500 },
  { id: "escudero", name: "Escudero", emoji: "🥈", minXp: 1500 },
  { id: "caballero", name: "Caballero", emoji: "🛡️", minXp: 3000 },
  { id: "veterano", name: "Veterano", emoji: "⚔️", minXp: 5500 },
  { id: "archimago", name: "Archimago", emoji: "🔮", minXp: 9000 },
  { id: "cazadragones", name: "Cazadragones", emoji: "🐉", minXp: 14000 },
  { id: "leyenda", name: "Leyenda del Gremio", emoji: "👑", minXp: 20000 },
];

export function rankForXp(xp: number): Rank {
  let current = RANKS[0];
  for (const rank of RANKS) {
    if (xp >= rank.minXp) current = rank;
  }
  return current;
}

export interface RankProgress {
  current: Rank;
  /** undefined si ya es el rango máximo. */
  next?: Rank;
  /** XP que falta para el siguiente rango (0 si es el máximo). */
  remaining: number;
  /** Avance hacia el siguiente rango en [0, 1] (1 si es el máximo). */
  progress: number;
}

export function rankProgress(xp: number): RankProgress {
  const current = rankForXp(xp);
  const next = RANKS[RANKS.indexOf(current) + 1];
  if (!next) return { current, remaining: 0, progress: 1 };
  const span = next.minXp - current.minXp;
  return {
    current,
    next,
    remaining: next.minXp - xp,
    progress: (xp - current.minXp) / span,
  };
}

export interface XpModifiers {
  /** Pistas usadas en el problema (cada una −20 %, piso ×0.4). */
  hintsUsed: number;
  /** AC en el primer envío y sin pistas → ×1.5. */
  firstTryAC: boolean;
}

function applyModifiers(base: number, mods: XpModifiers): number {
  let multiplier = 1;
  if (mods.firstTryAC && mods.hintsUsed === 0) multiplier *= FIRST_TRY_MULTIPLIER;
  multiplier *= Math.max(MIN_HINT_MULTIPLIER, 1 - HINT_PENALTY * mods.hintsUsed);
  return Math.round(base * multiplier);
}

export function missionXp(
  stars: 1 | 2 | 3,
  mods: XpModifiers,
  isContract = false
): number {
  return applyModifiers(isContract ? CONTRACT_XP : MISSION_XP[stars], mods);
}

export function bossXp(
  tier: TierName,
  opts: { livesLost: number; hintsUsed: number }
): number {
  let multiplier = Math.max(
    MIN_HINT_MULTIPLIER,
    1 - HINT_PENALTY * opts.hintsUsed
  );
  if (opts.livesLost === 0) multiplier *= FLAWLESS_MULTIPLIER;
  return Math.round(BOSS_XP[tier] * multiplier);
}
