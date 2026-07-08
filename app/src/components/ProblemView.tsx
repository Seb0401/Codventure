"use client";

import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { Mission, ModuleId, TierName } from "@/content/types";
import { judge } from "@/judge/judgeService";
import type { JudgeResult } from "@/judge/types";
import { usePlayerStore } from "@/state/player";
import { HintPanel } from "./HintPanel";
import { Statement } from "./Statement";
import { VerdictCard } from "./VerdictCard";

const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), {
  ssr: false,
  loading: () => (
    <div className="h-72 animate-pulse rounded-md border border-panel-border bg-panel" />
  ),
});

const draftKey = (missionId: string) => `codventure-draft-${missionId}`;

export function ProblemView({
  mission,
  moduleId,
  tier,
}: {
  mission: Mission;
  moduleId: ModuleId;
  tier: TierName;
}) {
  const record = usePlayerStore(
    (s) => s.progress[moduleId]?.[tier]?.missions[mission.id]
  );
  const { recordMissionAC, recordMissionFail, recordHint } = usePlayerStore.getState();

  const [mounted, setMounted] = useState(false);
  const [code, setCode] = useState(mission.starterCode?.js ?? "");
  const [judging, setJudging] = useState(false);
  const [result, setResult] = useState<JudgeResult | null>(null);
  const [xpAwarded, setXpAwarded] = useState<number | null>(null);

  // El borrador del jugador sobrevive recargas (localStorage, solo cliente).
  useEffect(() => {
    setMounted(true);
    const draft = localStorage.getItem(draftKey(mission.id));
    if (draft) setCode(draft);
  }, [mission.id]);

  useEffect(() => {
    if (mounted) localStorage.setItem(draftKey(mission.id), code);
  }, [code, mission.id, mounted]);

  const completed = mounted && (record?.ac ?? false);
  const hintsUsed = mounted ? (record?.hintsUsed ?? 0) : 0;

  async function submit() {
    setJudging(true);
    setResult(null);
    setXpAwarded(null);
    try {
      const judgeResult = await judge(code, mission.tests);
      setResult(judgeResult);
      if (judgeResult.verdict === "AC") {
        setXpAwarded(
          recordMissionAC(moduleId, tier, mission.id, mission.stars, !!mission.contract)
        );
      } else {
        recordMissionFail(moduleId, tier, mission.id);
      }
    } finally {
      setJudging(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold">{mission.title}</h1>
          <span className="text-gold" title={`Dificultad: ${mission.stars} estrellas`}>
            {"⭐".repeat(mission.stars)}
          </span>
          {completed && (
            <span className="rounded border border-forest/60 bg-forest/15 px-2 py-0.5 text-xs font-semibold text-green-300">
              ✅ Completada
            </span>
          )}
        </div>
        <Statement markdown={mission.statement} />
      </section>

      <section className="flex flex-col gap-3">
        <div className="overflow-hidden rounded-md border border-panel-border text-sm">
          <CodeMirror
            value={code}
            onChange={setCode}
            theme={oneDark}
            extensions={[javascript()]}
            height="340px"
            basicSetup={{ lineNumbers: true, foldGutter: false }}
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={submit}
            disabled={judging || !mounted}
            className="rounded-md border border-gold/50 bg-gold/15 px-6 py-2 font-semibold text-gold transition hover:bg-gold/25 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {judging ? "⚖️ Juzgando..." : "⚔️ Enviar al juez"}
          </button>
          <span className="text-xs text-foreground/50">
            {mission.tests.length} casos ({mission.tests.filter((t) => t.hidden).length} ocultos)
            · límite 2 s
          </span>
        </div>

        {result && (
          <VerdictCard
            result={result}
            totalCases={mission.tests.length}
            xpAwarded={xpAwarded}
          />
        )}

        <HintPanel
          hints={mission.hints}
          revealedCount={hintsUsed}
          onReveal={() => recordHint(moduleId, tier, mission.id)}
          disabled={completed}
        />
      </section>
    </div>
  );
}
