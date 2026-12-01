# Codventure

**Un RPG táctico para aprender cualquier campo del saber.** Empieza en la universidad, con la programación, y se abre a la ciencia, el arte, la historia y la filosofía. Los conceptos son tus habilidades, los exámenes son jefes, y los grandes nombres de la historia (Ada Lovelace, Turing, Tesla, Einstein...) son tus maestros y aliados.

> Estado: 🚧 **Etapa 1 terminada: el motor**. Se puede jugar el mapa de prueba de El Archivo (exploración, una pelea y un jefe con fases). Ver [docs/PLAN.md](docs/PLAN.md).
>
> El Codventure anterior (RPG web de estructuras de datos y algoritmos con juez en el navegador) está en la rama `legacy-dsa` y el tag `v0-legacy-dsa`. Sus ideas se reutilizan cuando sirvan.

## Documentación

| Archivo | Contenido |
|---|---|
| [docs/PLAN.md](docs/PLAN.md) | Plan de trabajo por etapas (con checkboxes) |
| [docs/GDD.md](docs/GDD.md) | Diseño del juego: mundo, historia, mecánicas |
| [docs/DECISIONES.md](docs/DECISIONES.md) | Decisiones ya tomadas (no se re-discuten) |
| [docs/PREGUNTAS.md](docs/PREGUNTAS.md) | Preguntas abiertas, por etapa |
| [docs/MOTOR.md](docs/MOTOR.md) | Cómo está armado el motor y qué se trajo de NewVoid |

## Stack

Motor de NewVoid adaptado: TypeScript + Three.js + Vite, modelos vóxel procedurales, combate táctico por turnos en grilla, contenido como datos (`src/data`). Un jugador y guardado local; online con cuentas más adelante.

```bash
npm install
npm run dev        # jugar en http://localhost:5173
npm run build      # typecheck + build
npm run validate   # revisa el contenido de src/data
npm run simulate   # balance: cada pelea 200 veces con la IA
```

Controles: clic o toque para moverte e interactuar; WASD/flechas para caminar; Espacio/Enter para hablar; Q/E o arrastrar para girar la cámara; Tab para el menú. En combate: 1-9 elige carta, C concentra, Enter pasa el turno, Esc cancela.
