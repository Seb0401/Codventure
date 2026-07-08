/**
 * Normaliza un output para compararlo como lo haría un juez de competencia:
 * - unifica saltos de línea (CRLF/CR → LF)
 * - ignora espacios y tabs al final de cada línea
 * - ignora líneas vacías al final
 */
export function normalizeOutput(raw: string): string {
  return raw
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/, ""))
    .join("\n")
    .replace(/\n+$/, "");
}

export function outputsMatch(actual: string, expected: string): boolean {
  return normalizeOutput(actual) === normalizeOutput(expected);
}
