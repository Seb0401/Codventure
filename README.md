# Codventure

**Un RPG táctico para aprender cualquier campo del saber.** Empieza en la universidad, con la programación, y se abre a la ciencia, el arte, la historia y la filosofía. Los conceptos son tus habilidades, los exámenes son jefes, y los grandes nombres de la historia (Ada Lovelace, Turing, Tesla, Einstein...) son tus maestros y aliados.

> Estado: 🚧 **Etapa 0, fundación**. Hay plan y diseño, todavía no hay código. Ver [docs/PLAN.md](docs/PLAN.md).
>
> El Codventure anterior (RPG web de estructuras de datos y algoritmos con juez en el navegador) está en la rama `legacy-dsa` y el tag `v0-legacy-dsa`. Sus ideas se reutilizan cuando sirvan.

## Documentación

| Archivo | Contenido |
|---|---|
| [docs/PLAN.md](docs/PLAN.md) | Plan de trabajo por etapas (con checkboxes) |
| [docs/GDD.md](docs/GDD.md) | Diseño del juego: mundo, historia, mecánicas |
| [docs/DECISIONES.md](docs/DECISIONES.md) | Decisiones ya tomadas (no se re-discuten) |
| [docs/PREGUNTAS.md](docs/PREGUNTAS.md) | Preguntas abiertas, por etapa |

## Stack (previsto)

Mismo motor que NewVoid: TypeScript + Three.js + Vite, modelos low-poly procedurales, combate táctico por turnos en grilla, contenido como datos (`src/data`). Primero un jugador y guardado local; online con cuentas más adelante.
