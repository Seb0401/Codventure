import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Language, ModuleId, TierName } from "@/content/types";
import { bossXp, missionXp } from "@/lib/xp";

export const SAVE_KEY = "codventure-save";
export const SAVE_VERSION = 1;

export interface MissionRecord {
  ac: boolean;
  /** Envíos fallidos antes del primer AC. */
  failedAttempts: number;
  hintsUsed: number;
  xpAwarded: number;
}

export interface TierProgress {
  /** Ids de pasos tipo lesson/forge completados. */
  completedSteps: string[];
  missions: Record<string, MissionRecord>;
  /** Estructuras forjadas en este tier (entran al Grimorio). */
  forged: string[];
  lessonXpAwarded: boolean;
  bossDefeated: boolean;
  /** Vidas perdidas en la victoria (null si aún no derrotado). */
  bossLivesLost: number | null;
}

export type ModuleProgress = Partial<Record<TierName, TierProgress>>;

export interface PlayerData {
  xp: number;
  progress: Record<ModuleId, ModuleProgress>;
  /** id de logro → fecha ISO en que se obtuvo. */
  achievements: Record<string, string>;
  settings: { lang: Language };
}

export interface PlayerActions {
  /** Marca un paso lesson/forge como completado (idempotente). */
  completeStep(moduleId: ModuleId, tier: TierName, stepId: string): void;
  /** Registra una estructura forjada (Grimorio). */
  recordForge(moduleId: ModuleId, tier: TierName, forgeName: string): void;
  /** Otorga la XP de lección del tier una única vez (al completar pasos 1–6). */
  awardLessonXp(moduleId: ModuleId, tier: TierName, amount: number): number;
  /** Registra un envío fallido (WA/TLE/RE) de una misión. */
  recordMissionFail(moduleId: ModuleId, tier: TierName, stepId: string): void;
  /** Registra el uso de una pista en una misión. */
  recordHint(moduleId: ModuleId, tier: TierName, stepId: string): void;
  /**
   * Registra el AC de una misión y otorga XP (solo el primer AC da XP).
   * Devuelve la XP otorgada.
   */
  recordMissionAC(
    moduleId: ModuleId,
    tier: TierName,
    stepId: string,
    stars: 1 | 2 | 3,
    isContract?: boolean
  ): number;
  /** Registra la derrota de un jefe y otorga XP. Devuelve la XP otorgada. */
  recordBossDefeat(
    moduleId: ModuleId,
    tier: TierName,
    opts: { livesLost: number; hintsUsed: number }
  ): number;
  /** Otorga un logro con su XP (una única vez). Devuelve true si era nuevo. */
  unlockAchievement(id: string, xp: number): boolean;
  setLanguage(lang: Language): void;
  /** Serializa la partida a JSON portable. */
  exportSave(): string;
  /** Restaura una partida exportada. Devuelve false si el JSON no es válido. */
  importSave(json: string): boolean;
  resetSave(): void;
}

export type PlayerStore = PlayerData & PlayerActions;

const initialData: PlayerData = {
  xp: 0,
  progress: {},
  achievements: {},
  settings: { lang: "js" },
};

function emptyTier(): TierProgress {
  return {
    completedSteps: [],
    missions: {},
    forged: [],
    lessonXpAwarded: false,
    bossDefeated: false,
    bossLivesLost: null,
  };
}

/** Devuelve una copia del progreso con el tier garantizado, y el tier mutable. */
function withTier(
  progress: Record<ModuleId, ModuleProgress>,
  moduleId: ModuleId,
  tier: TierName
): { progress: Record<ModuleId, ModuleProgress>; tierProgress: TierProgress } {
  const moduleProgress = { ...(progress[moduleId] ?? {}) };
  const tierProgress: TierProgress = structuredClone(
    moduleProgress[tier] ?? emptyTier()
  );
  moduleProgress[tier] = tierProgress;
  return { progress: { ...progress, [moduleId]: moduleProgress }, tierProgress };
}

function missionRecord(tierProgress: TierProgress, stepId: string): MissionRecord {
  return (tierProgress.missions[stepId] ??= {
    ac: false,
    failedAttempts: 0,
    hintsUsed: 0,
    xpAwarded: 0,
  });
}

function isValidSave(data: unknown): data is PlayerData {
  if (typeof data !== "object" || data === null) return false;
  const d = data as Record<string, unknown>;
  return (
    typeof d.xp === "number" &&
    d.xp >= 0 &&
    typeof d.progress === "object" &&
    d.progress !== null &&
    typeof d.achievements === "object" &&
    d.achievements !== null &&
    typeof d.settings === "object" &&
    d.settings !== null
  );
}

/** El jefe Plata derrotado (o Duelo de Nivel) es lo que desbloquea módulos dependientes. */
export function silverDefeatedSet(
  progress: Record<ModuleId, ModuleProgress>
): Set<ModuleId> {
  const set = new Set<ModuleId>();
  for (const [moduleId, moduleProgress] of Object.entries(progress)) {
    if (moduleProgress.silver?.bossDefeated) set.add(moduleId);
  }
  return set;
}

// En el entorno de test (Node) no existe localStorage: la persistencia se vuelve no-op.
const noopStorage: Storage = {
  length: 0,
  clear: () => {},
  getItem: () => null,
  key: () => null,
  removeItem: () => {},
  setItem: () => {},
};

export const usePlayerStore = create<PlayerStore>()(
  persist(
    (set, get) => ({
      ...initialData,

      completeStep(moduleId, tier, stepId) {
        set((state) => {
          const { progress, tierProgress } = withTier(state.progress, moduleId, tier);
          if (!tierProgress.completedSteps.includes(stepId)) {
            tierProgress.completedSteps.push(stepId);
          }
          return { progress };
        });
      },

      recordForge(moduleId, tier, forgeName) {
        set((state) => {
          const { progress, tierProgress } = withTier(state.progress, moduleId, tier);
          if (!tierProgress.forged.includes(forgeName)) {
            tierProgress.forged.push(forgeName);
          }
          return { progress };
        });
      },

      awardLessonXp(moduleId, tier, amount) {
        let awarded = 0;
        set((state) => {
          const { progress, tierProgress } = withTier(state.progress, moduleId, tier);
          if (tierProgress.lessonXpAwarded) return state;
          tierProgress.lessonXpAwarded = true;
          awarded = amount;
          return { progress, xp: state.xp + amount };
        });
        return awarded;
      },

      recordMissionFail(moduleId, tier, stepId) {
        set((state) => {
          const { progress, tierProgress } = withTier(state.progress, moduleId, tier);
          const record = missionRecord(tierProgress, stepId);
          if (!record.ac) record.failedAttempts += 1;
          return { progress };
        });
      },

      recordHint(moduleId, tier, stepId) {
        set((state) => {
          const { progress, tierProgress } = withTier(state.progress, moduleId, tier);
          const record = missionRecord(tierProgress, stepId);
          if (!record.ac) record.hintsUsed += 1;
          return { progress };
        });
      },

      recordMissionAC(moduleId, tier, stepId, stars, isContract = false) {
        let awarded = 0;
        set((state) => {
          const { progress, tierProgress } = withTier(state.progress, moduleId, tier);
          const record = missionRecord(tierProgress, stepId);
          if (record.ac) return { progress }; // repetir una misión no re-otorga XP
          record.ac = true;
          awarded = missionXp(
            stars,
            {
              hintsUsed: record.hintsUsed,
              firstTryAC: record.failedAttempts === 0,
            },
            isContract
          );
          record.xpAwarded = awarded;
          return { progress, xp: state.xp + awarded };
        });
        return awarded;
      },

      recordBossDefeat(moduleId, tier, opts) {
        let awarded = 0;
        set((state) => {
          const { progress, tierProgress } = withTier(state.progress, moduleId, tier);
          if (tierProgress.bossDefeated) return { progress };
          tierProgress.bossDefeated = true;
          tierProgress.bossLivesLost = opts.livesLost;
          awarded = bossXp(tier, opts);
          return { progress, xp: state.xp + awarded };
        });
        return awarded;
      },

      unlockAchievement(id, xp) {
        let isNew = false;
        set((state) => {
          if (state.achievements[id]) return state;
          isNew = true;
          return {
            achievements: { ...state.achievements, [id]: new Date().toISOString() },
            xp: state.xp + xp,
          };
        });
        return isNew;
      },

      setLanguage(lang) {
        set((state) => ({ settings: { ...state.settings, lang } }));
      },

      exportSave() {
        const { xp, progress, achievements, settings } = get();
        return JSON.stringify(
          { version: SAVE_VERSION, xp, progress, achievements, settings },
          null,
          2
        );
      },

      importSave(json) {
        try {
          const parsed: unknown = JSON.parse(json);
          if (!isValidSave(parsed)) return false;
          const { xp, progress, achievements, settings } = parsed;
          set({ xp, progress, achievements, settings });
          return true;
        } catch {
          return false;
        }
      },

      resetSave() {
        set(structuredClone(initialData));
      },
    }),
    {
      name: `${SAVE_KEY}-v${SAVE_VERSION}`,
      version: SAVE_VERSION,
      storage: createJSONStorage(() =>
        typeof window === "undefined" ? noopStorage : window.localStorage
      ),
      partialize: (state) => ({
        xp: state.xp,
        progress: state.progress,
        achievements: state.achievements,
        settings: state.settings,
      }),
    }
  )
);
