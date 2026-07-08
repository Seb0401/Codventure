import type { Module, ModuleId } from "@/content/types";

/**
 * Un módulo se desbloquea cuando el jefe Plata de TODOS sus prerequisitos
 * está derrotado (por progresión normal o por Duelo de Nivel — mismo flag).
 * Los módulos sin prerequisitos están desbloqueados desde el inicio.
 */
export function isModuleUnlocked(
  module: Pick<Module, "prereqs">,
  silverDefeated: ReadonlySet<ModuleId>
): boolean {
  return module.prereqs.every((id) => silverDefeated.has(id));
}

export function unlockedModuleIds(
  modules: readonly Pick<Module, "id" | "prereqs">[],
  silverDefeated: ReadonlySet<ModuleId>
): ModuleId[] {
  return modules
    .filter((m) => isModuleUnlocked(m, silverDefeated))
    .map((m) => m.id);
}
