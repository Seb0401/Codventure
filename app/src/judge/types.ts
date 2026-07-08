/** Contrato del juez en el navegador (ver docs/ARCHITECTURE.md). */

export type Verdict = "AC" | "WA" | "TLE" | "RE";

/** Petición de una ejecución individual (un caso de prueba). */
export interface RunRequest {
  code: string;
  input: string;
}

/** Resultado crudo de una ejecución (lo que devuelve el runtime/worker). */
export interface RunOutcome {
  stdout: string;
  timeMs: number;
  /** Mensaje de error si el código lanzó una excepción (→ RE). */
  error?: string;
  /** true si el worker fue terminado por exceder el tiempo (→ TLE). */
  timedOut?: boolean;
}

export interface CaseResult {
  index: number;
  verdict: Verdict;
  timeMs: number;
  /** Solo se rellenan para casos visibles (los ocultos no filtran información). */
  stdout?: string;
  expected?: string;
  input?: string;
  error?: string;
  hidden: boolean;
}

export interface JudgeResult {
  verdict: Verdict;
  /** Resultados por caso, en orden; se detiene en el primer fallo. */
  cases: CaseResult[];
  /** Índice del primer caso fallado, o null si todo fue AC. */
  firstFailed: number | null;
  maxTimeMs: number;
}

/**
 * Un runner ejecuta el código contra un input con límite de tiempo.
 * La implementación real usa un Web Worker; los tests inyectan una en-proceso.
 */
export type Runner = (
  req: RunRequest & { timeLimitMs: number }
) => Promise<RunOutcome>;
