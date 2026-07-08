import type { TestCase } from "@/content/types";
import { outputsMatch } from "./compare";
import type {
  CaseResult,
  JudgeResult,
  RunOutcome,
  Runner,
  Verdict,
} from "./types";

export const DEFAULT_TIME_LIMIT_MS = 2000;
/** Margen sobre el límite antes de terminar el worker (arranque, mensajería). */
const TERMINATE_GRACE_MS = 150;

/**
 * Runner real: un Web Worker nuevo por ejecución, terminado al resolver.
 * Crear un worker por caso cuesta ~1 ms y garantiza estado limpio entre casos
 * y que un TLE no contamine al siguiente.
 */
export const workerRunner: Runner = ({ code, input, timeLimitMs }) =>
  new Promise<RunOutcome>((resolve) => {
    const worker = new Worker(new URL("./judge.worker.ts", import.meta.url));

    const finish = (outcome: RunOutcome) => {
      clearTimeout(timer);
      worker.terminate();
      resolve(outcome);
    };

    const timer = setTimeout(
      () => finish({ stdout: "", timeMs: timeLimitMs, timedOut: true }),
      timeLimitMs + TERMINATE_GRACE_MS
    );

    worker.onmessage = (event: MessageEvent<RunOutcome>) => finish(event.data);
    worker.onerror = (event) =>
      finish({ stdout: "", timeMs: 0, error: event.message || "Error en el worker" });

    worker.postMessage({ code, input });
  });

function caseVerdict(outcome: RunOutcome, expected: string, timeLimitMs: number): Verdict {
  if (outcome.timedOut || outcome.timeMs > timeLimitMs) return "TLE";
  if (outcome.error) return "RE";
  return outputsMatch(outcome.stdout, expected) ? "AC" : "WA";
}

/**
 * Juzga un envío contra sus casos en orden, deteniéndose en el primer fallo
 * (como un juez de contest). Los casos ocultos no revelan input/output.
 */
export async function judge(
  code: string,
  tests: readonly TestCase[],
  opts: { timeLimitMs?: number; runner?: Runner } = {}
): Promise<JudgeResult> {
  const timeLimitMs = opts.timeLimitMs ?? DEFAULT_TIME_LIMIT_MS;
  const runner = opts.runner ?? workerRunner;

  const cases: CaseResult[] = [];
  let maxTimeMs = 0;

  for (let i = 0; i < tests.length; i++) {
    const test = tests[i];
    const outcome = await runner({ code, input: test.input, timeLimitMs });
    const verdict = caseVerdict(outcome, test.expected, timeLimitMs);
    maxTimeMs = Math.max(maxTimeMs, outcome.timeMs);

    const hidden = test.hidden ?? false;
    const result: CaseResult = { index: i, verdict, timeMs: outcome.timeMs, hidden };
    if (!hidden) {
      result.input = test.input;
      result.expected = test.expected;
      result.stdout = outcome.stdout;
      result.error = outcome.error;
    }
    cases.push(result);

    if (verdict !== "AC") {
      return { verdict, cases, firstFailed: i, maxTimeMs };
    }
  }

  return { verdict: "AC", cases, firstFailed: null, maxTimeMs };
}
