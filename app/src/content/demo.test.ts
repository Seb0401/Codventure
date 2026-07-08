import { describe, expect, it } from "vitest";
import { judge } from "@/judge/judgeService";
import { runJS } from "@/judge/jsRunner";
import type { Runner } from "@/judge/types";
import { demoMissions } from "./demo";

const inProcessRunner: Runner = async ({ code, input }) => runJS({ code, input });

/**
 * Regla del proyecto (CLAUDE.md): toda solución de referencia se valida
 * contra sus casos antes de darse por buena. Este test lo institucionaliza:
 * si una refSolution no da AC en todos sus casos, el contenido está roto.
 */
describe("contenido de la arena", () => {
  for (const mission of demoMissions) {
    it(`la solución de referencia de "${mission.title}" da AC`, async () => {
      const ref = mission.refSolution.js;
      expect(ref, "falta refSolution.js").toBeDefined();
      const result = await judge(ref!, mission.tests, { runner: inProcessRunner });
      expect(result.verdict).toBe("AC");
    });

    it(`"${mission.title}" tiene 4 pistas y al menos un caso oculto`, () => {
      expect(mission.hints).toHaveLength(4);
      expect(mission.tests.some((t) => t.hidden)).toBe(true);
      expect(mission.tests.some((t) => !t.hidden)).toBe(true);
    });
  }
});
