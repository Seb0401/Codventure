import { describe, expect, it } from "vitest";
import type { TestCase } from "@/content/types";
import { judge } from "./judgeService";
import { runJS } from "./jsRunner";
import type { Runner } from "./types";

/**
 * Runner en-proceso para tests (en Node no hay Web Workers).
 * Ejecuta con el runtime real; el marcador __TLE__ simula un bucle infinito
 * que en el navegador terminaría con worker.terminate().
 */
const testRunner: Runner = async ({ code, input, timeLimitMs }) => {
  if (code.includes("__TLE__")) {
    return { stdout: "", timeMs: timeLimitMs, timedOut: true };
  }
  return runJS({ code, input });
};

const sumTests: TestCase[] = [
  { input: "1 2", expected: "3" },
  { input: "10 -4", expected: "6" },
  { input: "1000000000 1000000000", expected: "2000000000", hidden: true },
];

const sumCode = `
  const [a, b] = readline().split(" ").map(Number);
  print(a + b);
`;

describe("judge", () => {
  it("AC cuando todos los casos pasan", async () => {
    const result = await judge(sumCode, sumTests, { runner: testRunner });
    expect(result.verdict).toBe("AC");
    expect(result.firstFailed).toBeNull();
    expect(result.cases).toHaveLength(3);
    expect(result.cases.every((c) => c.verdict === "AC")).toBe(true);
  });

  it("WA se detiene en el primer caso fallado", async () => {
    const wrong = `print(42);`; // solo acierta si a+b=42
    const result = await judge(wrong, sumTests, { runner: testRunner });
    expect(result.verdict).toBe("WA");
    expect(result.firstFailed).toBe(0);
    expect(result.cases).toHaveLength(1); // no siguió ejecutando
  });

  it("los casos visibles muestran detalle; los ocultos no", async () => {
    const failsOnHidden = `
      const [a, b] = readline().split(" ").map(Number);
      print(a + b > 1e9 ? -1 : a + b);
    `;
    const result = await judge(failsOnHidden, sumTests, { runner: testRunner });
    expect(result.verdict).toBe("WA");
    expect(result.firstFailed).toBe(2);

    const visible = result.cases[0];
    expect(visible.input).toBe("1 2");
    expect(visible.stdout).toBe("3");

    const hidden = result.cases[2];
    expect(hidden.hidden).toBe(true);
    expect(hidden.input).toBeUndefined();
    expect(hidden.expected).toBeUndefined();
    expect(hidden.stdout).toBeUndefined();
  });

  it("RE cuando el código lanza una excepción", async () => {
    const result = await judge(`null.foo;`, sumTests, { runner: testRunner });
    expect(result.verdict).toBe("RE");
    expect(result.firstFailed).toBe(0);
    expect(result.cases[0].error).toBeDefined();
  });

  it("TLE cuando el worker excede el límite", async () => {
    const result = await judge(`// __TLE__ bucle infinito`, sumTests, {
      runner: testRunner,
      timeLimitMs: 100,
    });
    expect(result.verdict).toBe("TLE");
    expect(result.cases[0].timeMs).toBe(100);
  });

  it("reporta el tiempo máximo entre casos", async () => {
    const result = await judge(sumCode, sumTests, { runner: testRunner });
    expect(result.maxTimeMs).toBeGreaterThanOrEqual(0);
  });
});
