/**
 * Modelo de datos del contenido del juego (ver docs/ARCHITECTURE.md).
 * Todo el contenido (actos, módulos, misiones, jefes) es data-driven:
 * estos tipos son el contrato entre el contenido y el motor del juego.
 */

export type ActId = string; // "act1"
export type ModuleId = string; // "1.3-arrays"
export type TierName = "bronze" | "silver" | "gold";
export type Language = "js" | "py" | "cpp";

export interface TestCase {
  input: string;
  expected: string;
  /** Los casos ocultos no muestran su input/expected al jugador, solo el veredicto. */
  hidden?: boolean;
}

export interface QuizQuestion {
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation?: string;
}

interface StepBase {
  /** Único dentro del módulo, estable (se persiste en la partida). */
  id: string;
  title: string;
}

/** Pasos 1,2,4,5,6 de la secuencia: motivación, intuición, análisis, comparación, casos límite. */
export interface Lesson extends StepBase {
  kind: "lesson";
  markdown: string;
  quiz?: QuizQuestion[];
}

/** Paso 3, la Forja: implementar la estructura desde cero contra una interfaz dada. */
export interface ForgeTask extends StepBase {
  kind: "forge";
  statement: string;
  /** Nombre de la estructura que entra al Grimorio al completarse (p. ej. "Vector dinámico"). */
  forgeName: string;
  starterCode: Partial<Record<Language, string>>;
  tests: TestCase[];
}

/** Paso 7: problema progresivo juzgado con casos visibles y ocultos. */
export interface Mission extends StepBase {
  kind: "mission";
  stars: 1 | 2 | 3;
  statement: string;
  tests: TestCase[];
  /** Pistas escalonadas: Susurro, Consejo, Estrategia, Pergamino. */
  hints: [string, string, string, string];
  refSolution: Partial<Record<Language, string>>;
  starterCode?: Partial<Record<Language, string>>;
  /** Misión de contrato: se juega en modo entrevista (35 min, explicar antes de codear). */
  contract?: { company: string };
  optional?: boolean;
}

/** Paso 8: el jefe del tier. 3 vidas, cronómetro, sin pista Pergamino. */
export interface BossFight extends StepBase {
  kind: "boss";
  bossName: string;
  lore: string;
  statement: string;
  tests: TestCase[];
  /** Solo Susurro, Consejo y Estrategia: contra jefes no hay Pergamino. */
  hints: [string, string, string];
  refSolution: Partial<Record<Language, string>>;
  timeLimitMin: number;
}

export type Step = Lesson | ForgeTask | Mission | BossFight;

export interface Tier {
  steps: Step[];
}

export interface Module {
  id: ModuleId;
  actId: ActId;
  title: string;
  lore: string;
  /** Módulos cuyo jefe Plata debe estar derrotado para desbloquear este. */
  prereqs: ModuleId[];
  tiers: Record<TierName, Tier>;
}

export interface Act {
  id: ActId;
  title: string;
  lore: string;
  moduleIds: ModuleId[];
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  xp: number;
  secret?: boolean;
}
