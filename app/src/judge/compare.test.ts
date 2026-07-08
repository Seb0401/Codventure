import { describe, expect, it } from "vitest";
import { normalizeOutput, outputsMatch } from "./compare";

describe("comparador de outputs", () => {
  it("acepta outputs idénticos", () => {
    expect(outputsMatch("42", "42")).toBe(true);
  });

  it("ignora diferencias de salto de línea (CRLF vs LF)", () => {
    expect(outputsMatch("1\r\n2\r\n", "1\n2\n")).toBe(true);
  });

  it("ignora espacios al final de línea", () => {
    expect(outputsMatch("hola  \nmundo\t", "hola\nmundo")).toBe(true);
  });

  it("ignora líneas vacías finales", () => {
    expect(outputsMatch("42\n\n\n", "42")).toBe(true);
  });

  it("NO ignora espacios internos ni mayúsculas", () => {
    expect(outputsMatch("1  2", "1 2")).toBe(false);
    expect(outputsMatch("Si", "si")).toBe(false);
  });

  it("NO ignora líneas vacías intermedias", () => {
    expect(outputsMatch("1\n\n2", "1\n2")).toBe(false);
  });

  it("normalizeOutput es idempotente", () => {
    const raw = "a \r\nb\n\n";
    expect(normalizeOutput(normalizeOutput(raw))).toBe(normalizeOutput(raw));
  });
});
