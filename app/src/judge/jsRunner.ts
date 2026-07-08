import type { RunOutcome, RunRequest } from "./types";

/** Límite de salida: protege contra bucles de print desbocados. */
export const OUTPUT_LIMIT_CHARS = 1_000_000;

/**
 * Ejecuta código JavaScript del jugador con el contrato de E/S del juego:
 *
 *   - `readline()` → siguiente línea del input (undefined al agotarse)
 *   - `input`      → el input completo como string
 *   - `print(...)` / `console.log(...)` → escribir una línea al output
 *
 * La ejecución es síncrona. El aislamiento duro (sin DOM) y el TLE los
 * aporta el Web Worker que la envuelve; aquí además se ensombrecen las
 * APIs de red/worker para que el código del jugador no las alcance.
 */
export function runJS({ code, input }: RunRequest): RunOutcome {
  const lines = input.split(/\r\n?|\n/);
  let lineIndex = 0;

  const out: string[] = [];
  let outChars = 0;

  const pushLine = (args: unknown[]) => {
    const line = args
      .map((a) => (typeof a === "object" && a !== null ? JSON.stringify(a) : String(a)))
      .join(" ");
    outChars += line.length + 1;
    if (outChars > OUTPUT_LIMIT_CHARS) {
      throw new Error(
        `Límite de salida excedido (${OUTPUT_LIMIT_CHARS.toLocaleString()} caracteres)`
      );
    }
    out.push(line);
  };

  const readline = () => (lineIndex < lines.length ? lines[lineIndex++] : undefined);
  const print = (...args: unknown[]) => pushLine(args);
  const sandboxConsole = { log: print, info: print, warn: print, error: print };

  const started = performance.now();
  try {
    // Los nombres extra ensombrecen APIs peligrosas dentro del scope del jugador.
    const fn = new Function(
      "readline",
      "print",
      "input",
      "console",
      "fetch",
      "XMLHttpRequest",
      "WebSocket",
      "importScripts",
      "postMessage",
      "self",
      "globalThis",
      `"use strict";\n${code}`
    );
    fn(readline, print, input, sandboxConsole);
    return { stdout: out.join("\n"), timeMs: performance.now() - started };
  } catch (err) {
    return {
      stdout: out.join("\n"),
      timeMs: performance.now() - started,
      error: err instanceof Error ? `${err.name}: ${err.message}` : String(err),
    };
  }
}
