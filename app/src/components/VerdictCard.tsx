import type { JudgeResult, Verdict } from "@/judge/types";

const VERDICT_STYLE: Record<Verdict, { label: string; flavor: string; classes: string }> = {
  AC: {
    label: "AC — ¡Victoria!",
    flavor: "Todos los casos cayeron ante tu acero.",
    classes: "border-forest bg-forest/15 text-green-300",
  },
  WA: {
    label: "WA — Respuesta incorrecta",
    flavor: "Tu hechizo falló contra un caso.",
    classes: "border-ember bg-ember/15 text-red-300",
  },
  TLE: {
    label: "TLE — Tiempo excedido",
    flavor: "Cronos devoró tu solución antes de que terminara.",
    classes: "border-gold bg-gold/10 text-gold-bright",
  },
  RE: {
    label: "RE — Error en ejecución",
    flavor: "Tu hechizo explotó a mitad del conjuro.",
    classes: "border-arcane bg-arcane/15 text-purple-300",
  },
};

function CaseDetail({ result }: { result: JudgeResult }) {
  if (result.firstFailed === null) return null;
  const failed = result.cases[result.firstFailed];

  if (failed.hidden) {
    return (
      <p className="mt-3 text-sm text-foreground/70">
        Falló el <strong>caso oculto #{failed.index + 1}</strong>. Los casos ocultos no
        revelan su contenido: razona qué situación límite podría romper tu solución.
      </p>
    );
  }

  return (
    <div className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
      <div>
        <p className="mb-1 text-foreground/60">Entrada</p>
        <pre className="max-h-40 overflow-auto rounded bg-black/40 border border-panel-border p-2 font-mono text-xs">
          {failed.input}
        </pre>
      </div>
      <div>
        <p className="mb-1 text-foreground/60">Esperado</p>
        <pre className="max-h-40 overflow-auto rounded bg-black/40 border border-panel-border p-2 font-mono text-xs">
          {failed.expected}
        </pre>
      </div>
      <div>
        <p className="mb-1 text-foreground/60">Tu salida</p>
        <pre className="max-h-40 overflow-auto rounded bg-black/40 border border-panel-border p-2 font-mono text-xs">
          {failed.error ?? (failed.stdout || "(vacía)")}
        </pre>
      </div>
    </div>
  );
}

export function VerdictCard({
  result,
  totalCases,
  xpAwarded,
}: {
  result: JudgeResult;
  totalCases: number;
  xpAwarded: number | null;
}) {
  const style = VERDICT_STYLE[result.verdict];

  return (
    <div className={`rounded-lg border p-4 ${style.classes}`}>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-lg font-bold">{style.label}</span>
        <span className="text-sm opacity-80">{style.flavor}</span>
        {result.verdict === "AC" && xpAwarded !== null && (
          <span className="ml-auto font-mono font-bold">
            {xpAwarded > 0 ? `+${xpAwarded} XP` : "sin XP (ya completada)"}
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {result.cases.map((c) => (
          <span
            key={c.index}
            title={`Caso ${c.index + 1}${c.hidden ? " (oculto)" : ""}: ${c.verdict} · ${Math.round(c.timeMs)} ms`}
            className={`inline-flex h-7 min-w-7 items-center justify-center rounded border px-1.5 font-mono text-xs ${
              c.verdict === "AC"
                ? "border-forest/60 bg-forest/20 text-green-300"
                : "border-ember/60 bg-ember/20 text-red-300"
            }`}
          >
            {c.verdict === "AC" ? "✓" : c.verdict} {c.hidden ? "🔒" : c.index + 1}
          </span>
        ))}
        {result.firstFailed !== null && result.cases.length < totalCases && (
          <span className="text-xs text-foreground/50">
            (+{totalCases - result.cases.length} casos sin ejecutar)
          </span>
        )}
        <span className="ml-auto font-mono text-xs opacity-70">
          máx {Math.round(result.maxTimeMs)} ms
        </span>
      </div>

      <CaseDetail result={result} />
    </div>
  );
}
