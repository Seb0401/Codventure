# Codventure

**Un RPG táctico para aprender cualquier campo del saber.** Empieza en la universidad, con la programación, y se abre a la ciencia, el arte, la historia y la filosofía. Los conceptos son tus habilidades, los exámenes son jefes, y los grandes nombres de la historia (Ada Lovelace, Turing, Tesla, Einstein...) son tus maestros y aliados.

> Estado: 🚧 **Etapa 3 en curso: el prólogo**. Ya está el combate en tiempo real con cartas y QTE, el Vestíbulo de El Archivo con misiones y la Arena del Bucle. Ver [docs/PLAN.md](docs/PLAN.md).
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

Motor de NewVoid adaptado: TypeScript + Three.js + Vite, modelos vóxel procedurales, combate de acción en tiempo real con mano de cartas y QTE, contenido como datos (`src/data`). Un jugador y guardado local; online con cuentas más adelante.

```bash
npm install
npm run dev        # jugar en http://localhost:5173
npm run build      # typecheck + build
npm run validate   # revisa el contenido de src/data
npm run simulate   # balance: cada pelea 200 veces con la IA
```

Controles (PC): WASD o flechas para moverte; J o clic para atacar; Espacio o Shift para esquivar; 1-3 para jugar las cartas de la mano; F para la Definitiva; E para hablar o abrir; V para alternar la primera persona (ahí ← → o arrastrar giran la vista); Tab o M para el menú (ahí se arma el mazo); C para la Enciclopedia. En el celular: joystick donde apoyes el pulgar izquierdo y botones grandes a la derecha. En los QTE: Espacio/toque a ritmo, flechas o deslizar.

## Publicar en Vercel

El juego es una página estática (Vite): `vercel.json` ya tiene todo.

1. En [vercel.com/new](https://vercel.com/new), importa este repositorio de GitHub (hay que darle a Vercel acceso al repositorio).
2. No cambies nada: Vercel detecta Vite, instala con `npm ci`, compila con `npm run build` y publica la carpeta `dist`.
3. Cada push a `main` publica una versión nueva; cada rama o PR tiene su vista previa.

- Necesita Node 20.19 o más nuevo (está en `engines`).
- La galería está en `/?galeria`. En la versión publicada, las aprobaciones de la vitrina se guardan solo en el navegador: `docs/aprobaciones.json` se escribe únicamente con `npm run dev` en tu PC.
