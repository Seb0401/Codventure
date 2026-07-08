"use client";

import { useState } from "react";

const HINT_NAMES = ["Susurro", "Consejo", "Estrategia", "Pergamino"] as const;
const HINT_ICONS = ["🌬️", "🗣️", "🗺️", "📜"] as const;

/**
 * Pistas escalonadas. Revelar una pista cuesta 20 % de la XP de la misión
 * (piso ×0.4) y se registra en la partida; `revealedCount` viene del store
 * para que las pistas ya pagadas sigan visibles al volver.
 */
export function HintPanel({
  hints,
  revealedCount,
  onReveal,
  disabled,
}: {
  hints: readonly string[];
  revealedCount: number;
  onReveal: () => void;
  disabled: boolean;
}) {
  const [confirming, setConfirming] = useState(false);
  const revealed = Math.min(revealedCount, hints.length);
  const nextIndex = revealed < hints.length ? revealed : null;

  return (
    <details className="rounded-lg border border-panel-border bg-panel">
      <summary className="cursor-pointer select-none px-4 py-2.5 text-sm font-semibold text-foreground/80">
        💡 Pistas {revealed > 0 && `(${revealed}/${hints.length} usadas)`}
      </summary>
      <div className="space-y-3 border-t border-panel-border px-4 py-3">
        {hints.slice(0, revealed).map((hint, i) => (
          <div key={i} className="text-sm">
            <p className="mb-1 font-semibold text-gold">
              {HINT_ICONS[i]} Pista {i + 1} — {HINT_NAMES[i]}
            </p>
            <p className="whitespace-pre-wrap text-foreground/80">{hint}</p>
          </div>
        ))}

        {nextIndex !== null && !disabled && (
          <div className="pt-1">
            {confirming ? (
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="text-foreground/70">
                  Revelar «{HINT_NAMES[nextIndex]}» reducirá la XP de esta misión un 20 %.
                </span>
                <button
                  onClick={() => {
                    onReveal();
                    setConfirming(false);
                  }}
                  className="rounded border border-gold/50 bg-gold/15 px-3 py-1 font-semibold text-gold hover:bg-gold/25"
                >
                  Revelar
                </button>
                <button
                  onClick={() => setConfirming(false)}
                  className="rounded border border-panel-border px-3 py-1 text-foreground/70 hover:bg-white/5"
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirming(true)}
                className="rounded border border-panel-border px-3 py-1.5 text-sm text-foreground/70 hover:border-gold/40 hover:text-gold"
              >
                {HINT_ICONS[nextIndex]} Pedir pista {nextIndex + 1} — {HINT_NAMES[nextIndex]} (−20 % XP)
              </button>
            )}
          </div>
        )}

        {disabled && revealed === 0 && (
          <p className="text-sm text-foreground/50">Misión completada sin pistas. 🏆</p>
        )}
      </div>
    </details>
  );
}
