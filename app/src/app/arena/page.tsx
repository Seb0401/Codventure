import Link from "next/link";
import { demoMissions } from "@/content/demo";

export const metadata = { title: "Arena de Entrenamiento — Codventure" };

export default function ArenaPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10">
      <h1 className="mb-1 text-3xl font-bold">🏟️ Arena de Entrenamiento</h1>
      <p className="mb-8 text-foreground/65">
        Misiones de prueba mientras se forja el mundo. Aquí conoces al juez: envía tu
        código y recibe un veredicto real contra casos visibles y ocultos.
      </p>

      <div className="space-y-3">
        {demoMissions.map((m) => (
          <Link
            key={m.id}
            href={`/arena/${m.id}`}
            className="block rounded-lg border border-panel-border bg-panel p-4 transition hover:border-gold/50"
          >
            <div className="flex items-center gap-3">
              <span className="font-semibold">{m.title}</span>
              <span className="text-gold text-sm">{"⭐".repeat(m.stars)}</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
