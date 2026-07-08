import Link from "next/link";

const features = [
  {
    icon: "🔨",
    title: "Forja tus armas",
    text: "Nada de cajas negras: implementas cada estructura de datos desde cero y la guardas en tu Grimorio personal.",
  },
  {
    icon: "👹",
    title: "Derrota jefes",
    text: "Cada módulo termina en un combate con 3 vidas y cronómetro. Tu código contra casos ocultos, como en un contest real.",
  },
  {
    icon: "⚡",
    title: "Juez en tu navegador",
    text: "Tu código se ejecuta y se juzga localmente, sin cuentas ni servidores. Veredictos AC, WA, TLE y RE al instante.",
  },
  {
    icon: "🌳",
    title: "10 actos, ~40 habilidades",
    text: "De arrays y pilas hasta grafos, programación dinámica, segment trees, flujo máximo y geometría computacional.",
  },
];

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
      <p className="text-sm tracking-[0.35em] uppercase text-gold mb-4">
        ⚔️ El RPG de los algoritmos
      </p>
      <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6">
        Cod<span className="text-gold-bright">venture</span>
      </h1>
      <p className="max-w-2xl text-lg text-foreground/75 mb-12">
        Domina las estructuras de datos y los algoritmos de la programación
        competitiva jugando: forja tus propias implementaciones, supera
        misiones, derrota jefes y asciende de{" "}
        <span className="text-foreground">🪵 Novato</span> a{" "}
        <span className="text-gold-bright">👑 Leyenda del Gremio</span>.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 max-w-3xl w-full mb-12">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-lg border border-panel-border bg-panel p-5 text-left"
          >
            <h2 className="font-semibold mb-1">
              <span className="mr-2">{f.icon}</span>
              {f.title}
            </h2>
            <p className="text-sm text-foreground/65">{f.text}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-2">
        <Link
          href="/arena"
          className="inline-block rounded-md border border-gold/50 bg-gold/15 px-8 py-3 font-semibold text-gold transition hover:bg-gold/25"
        >
          🏟️ Entrar a la Arena de Entrenamiento
        </Link>
        <p className="text-xs text-foreground/45">
          🚧 El mapa del mundo está en construcción — la Arena ya tiene juez real.
        </p>
      </div>
    </main>
  );
}
