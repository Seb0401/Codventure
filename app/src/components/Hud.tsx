"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { rankProgress } from "@/lib/xp";
import { usePlayerStore } from "@/state/player";

/** Barra superior con la identidad del jugador: rango, XP y avance al siguiente rango. */
export function Hud() {
  const xp = usePlayerStore((s) => s.xp);
  // La partida vive en localStorage: hasta montar, se renderiza el estado inicial
  // para que el HTML del servidor y el del cliente coincidan.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { current, next, progress } = rankProgress(mounted ? xp : 0);

  return (
    <header className="sticky top-0 z-10 border-b border-panel-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2.5">
        <Link href="/" className="font-bold tracking-tight shrink-0">
          ⚔️ Cod<span className="text-gold-bright">venture</span>
        </Link>
        <div className="ml-auto flex items-center gap-3 text-sm">
          <span title={`Rango: ${current.name}`}>
            {current.emoji} <span className="hidden sm:inline">{current.name}</span>
          </span>
          <div
            className="h-2 w-28 overflow-hidden rounded-full bg-panel border border-panel-border"
            title={next ? `${next.minXp - (mounted ? xp : 0)} XP para ${next.name}` : "Rango máximo"}
          >
            <div
              className="h-full bg-gold transition-[width] duration-500"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
          <span className="font-mono text-gold-bright">{mounted ? xp : 0} XP</span>
        </div>
      </div>
    </header>
  );
}
