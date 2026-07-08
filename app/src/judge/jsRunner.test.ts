import { describe, expect, it } from "vitest";
import { runJS } from "./jsRunner";

describe("runtime JavaScript del juez", () => {
  it("ejecuta un programa con readline y print", () => {
    const result = runJS({
      code: `
        const n = Number(readline());
        let sum = 0;
        for (let i = 0; i < n; i++) sum += Number(readline());
        print(sum);
      `,
      input: "3\n10\n20\n12",
    });
    expect(result.error).toBeUndefined();
    expect(result.stdout).toBe("42");
    expect(result.timeMs).toBeGreaterThanOrEqual(0);
  });

  it("console.log también escribe al output", () => {
    const result = runJS({ code: `console.log("a", 1); console.log("b");`, input: "" });
    expect(result.stdout).toBe("a 1\nb");
  });

  it("expone el input completo como string", () => {
    const result = runJS({ code: `print(input.length);`, input: "abc\ndef" });
    expect(result.stdout).toBe("7");
  });

  it("readline devuelve undefined al agotar el input", () => {
    const result = runJS({
      code: `readline(); print(String(readline()));`,
      input: "única línea",
    });
    expect(result.stdout).toBe("undefined");
  });

  it("una excepción produce error (RE) conservando el output previo", () => {
    const result = runJS({
      code: `print("antes"); throw new Error("boom");`,
      input: "",
    });
    expect(result.stdout).toBe("antes");
    expect(result.error).toContain("boom");
  });

  it("los errores de sintaxis se reportan como error", () => {
    const result = runJS({ code: `esto no es js válido {{{`, input: "" });
    expect(result.error).toBeDefined();
  });

  it("corta la ejecución si el output excede el límite", () => {
    const result = runJS({
      code: `while (true) print("x".repeat(1000));`,
      input: "",
    });
    expect(result.error).toContain("Límite de salida");
  });

  it("las APIs de red están fuera del alcance del jugador", () => {
    const result = runJS({ code: `print(typeof fetch);`, input: "" });
    expect(result.stdout).toBe("undefined");
  });

  it("imprime objetos como JSON legible", () => {
    const result = runJS({ code: `print([1,2,3]); print({a:1});`, input: "" });
    expect(result.stdout).toBe('[1,2,3]\n{"a":1}');
  });
});
