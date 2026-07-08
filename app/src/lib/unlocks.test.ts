import { describe, expect, it } from "vitest";
import { isModuleUnlocked, unlockedModuleIds } from "./unlocks";

const world = [
  { id: "1.1-lenguaje", prereqs: [] },
  { id: "1.2-complejidad", prereqs: [] },
  { id: "1.3-arrays", prereqs: ["1.1-lenguaje", "1.2-complejidad"] },
  { id: "1.4-ordenamiento", prereqs: ["1.3-arrays"] },
];

describe("desbloqueo de módulos", () => {
  it("los módulos sin prerequisitos empiezan desbloqueados", () => {
    expect(unlockedModuleIds(world, new Set())).toEqual([
      "1.1-lenguaje",
      "1.2-complejidad",
    ]);
  });

  it("se exige el jefe Plata de TODOS los prerequisitos", () => {
    const oneOfTwo = new Set(["1.1-lenguaje"]);
    expect(isModuleUnlocked(world[2], oneOfTwo)).toBe(false);

    const both = new Set(["1.1-lenguaje", "1.2-complejidad"]);
    expect(isModuleUnlocked(world[2], both)).toBe(true);
  });

  it("el desbloqueo es en cadena", () => {
    const defeated = new Set(["1.1-lenguaje", "1.2-complejidad", "1.3-arrays"]);
    expect(unlockedModuleIds(world, defeated)).toEqual(world.map((m) => m.id));
  });
});
