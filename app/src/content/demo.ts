import type { Mission } from "./types";

/**
 * Misiones de la Arena de Entrenamiento: contenido de demostración que
 * ejercita todo el pipeline (enunciado → editor → juez → XP) mientras
 * llega el contenido real del Acto I (milestone 1.6).
 */

/** Generador determinista (LCG) para el caso grande sin engordar el bundle. */
function bigTorchCase(n: number, seed: number): { input: string; expected: string } {
  let state = seed >>> 0;
  const next = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state;
  };
  const heights: number[] = new Array(n);
  for (let i = 0; i < n; i++) heights[i] = (next() % 1_000_000_000) + 1;

  let cost = 0;
  let prev = heights[0];
  for (let i = 1; i < n; i++) {
    if (heights[i] < prev) cost += prev - heights[i];
    else prev = heights[i];
  }
  return { input: `${n}\n${heights.join(" ")}`, expected: String(cost) };
}

const big = bigTorchCase(100_000, 20260708);

export const demoMissions: Mission[] = [
  {
    id: "arena-ofrenda-gemelos",
    kind: "mission",
    title: "La Ofrenda de los Gemelos",
    stars: 1,
    statement: `
Los guardianes gemelos del puente exigen una ofrenda: la **suma exacta** de las
monedas que lleva cada viajero. Ni una más, ni una menos.

Dados dos enteros \`a\` y \`b\`, imprime su suma.

### Entrada
Una línea con dos enteros \`a\` y \`b\` (\`−10⁹ ≤ a, b ≤ 10⁹\`), separados por un espacio.

### Salida
Un entero: \`a + b\`.

### Ejemplo
| Entrada | Salida |
|---|---|
| \`1 2\` | \`3\` |

> 💡 Esta es tu primera misión: sirve para conocer el contrato del juez.
> Lee con \`readline()\` y escribe con \`print()\`.
`,
    tests: [
      { input: "1 2", expected: "3" },
      { input: "-5 8", expected: "3" },
      { input: "999999999 1", expected: "1000000000", hidden: true },
      { input: "-1000000000 -1000000000", expected: "-2000000000", hidden: true },
    ],
    hints: [
      "¿Qué te devuelve readline()? ¿Es un número… o un texto?",
      "Necesitas separar la línea en dos partes y convertir cada una a número.",
      "Usa readline().split(\" \").map(Number) para obtener [a, b], y print(a + b) para responder.",
      'const [a, b] = readline().split(" ").map(Number);\nprint(a + b);',
    ],
    refSolution: {
      js: `const [a, b] = readline().split(" ").map(Number);\nprint(a + b);`,
    },
    starterCode: {
      js: `// Lee la entrada con readline() y escribe la respuesta con print()\nconst linea = readline();\n\n`,
    },
  },
  {
    id: "arena-antorchas",
    kind: "mission",
    title: "Las Antorchas del Desfiladero",
    stars: 2,
    statement: `
Un desfiladero tiene \`n\` antorchas en fila, la \`i\`-ésima con altura \`aᵢ\`.
El Guardián exige que las alturas queden en orden **no decreciente** (cada
antorcha al menos tan alta como la anterior). Solo puedes **aumentar** alturas,
y cada unidad de aumento cuesta 1 moneda.

¿Cuál es el costo mínimo total?

### Entrada
- Línea 1: un entero \`n\` (\`1 ≤ n ≤ 10⁵\`).
- Línea 2: \`n\` enteros \`aᵢ\` (\`1 ≤ aᵢ ≤ 10⁹\`) separados por espacios.

### Salida
Un entero: el costo mínimo.

### Ejemplo
| Entrada | Salida |
|---|---|
| \`5\`<br>\`3 2 5 1 7\` | \`5\` |

*Subes la segunda antorcha de 2→3 y la cuarta de 1→5: 1 + 4 = 5 monedas.*

> ⚠️ Con \`n = 10⁵\`, una solución que compare todas las parejas (O(n²)) será
> devorada por el cronómetro.
`,
    tests: [
      { input: "5\n3 2 5 1 7", expected: "5" },
      { input: "3\n1 1 1", expected: "0" },
      { input: "1\n999999999", expected: "0", hidden: true },
      { input: "4\n10 1 1 1", expected: "27", hidden: true },
      { ...big, hidden: true },
    ],
    hints: [
      "Cuando decides cuánto subir una antorcha, ¿qué es lo único que te importa de todas las anteriores?",
      "Recorre de izquierda a derecha manteniendo la altura del 'muro' más alto visto hasta ahora.",
      "Lleva prev = altura efectiva anterior. Si a[i] < prev, pagas prev − a[i] y la antorcha queda en prev; si no, prev pasa a ser a[i]. Una sola pasada, O(n).",
      'const n = Number(readline());\nconst a = readline().split(" ").map(Number);\nlet costo = 0, prev = a[0];\nfor (let i = 1; i < n; i++) {\n  if (a[i] < prev) costo += prev - a[i];\n  else prev = a[i];\n}\nprint(costo);',
    ],
    refSolution: {
      js: `const n = Number(readline());\nconst a = readline().split(" ").map(Number);\nlet costo = 0, prev = a[0];\nfor (let i = 1; i < n; i++) {\n  if (a[i] < prev) costo += prev - a[i];\n  else prev = a[i];\n}\nprint(costo);`,
    },
    starterCode: {
      js: `const n = Number(readline());\nconst alturas = readline().split(" ").map(Number);\n\n`,
    },
  },
];

export function getDemoMission(id: string): Mission | undefined {
  return demoMissions.find((m) => m.id === id);
}
