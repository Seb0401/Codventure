import { notFound } from "next/navigation";
import Link from "next/link";
import { ProblemView } from "@/components/ProblemView";
import { demoMissions, getDemoMission } from "@/content/demo";

export function generateStaticParams() {
  return demoMissions.map((m) => ({ missionId: m.id }));
}

export default async function ArenaMissionPage({
  params,
}: {
  params: Promise<{ missionId: string }>;
}) {
  const { missionId } = await params;
  const mission = getDemoMission(missionId);
  if (!mission) notFound();

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <Link href="/arena" className="mb-4 inline-block text-sm text-foreground/50 hover:text-gold">
        ← Volver a la Arena
      </Link>
      <ProblemView mission={mission} moduleId="arena" tier="bronze" />
    </main>
  );
}
