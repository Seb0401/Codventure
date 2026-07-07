# ⚔️ Codventure

**Un RPG web para dominar estructuras de datos y algoritmos.** Cada técnica de programación competitiva es una habilidad que forjas desde cero; cada módulo termina con un jefe; todo tu código corre y se juzga directamente en tu navegador.

> Estado: 🚧 en desarrollo — Fase 1 (MVP). Ver [COMMIT_PLAN.md](COMMIT_PLAN.md).

## El juego

- 🌳 **10 Actos, ~40 módulos**: de arrays a flujo máximo, geometría computacional y algoritmos probabilísticos ([árbol de habilidades](docs/SKILL_TREE.md)).
- 🥉🥈🥇 **Tres tiers por módulo** (Bronce/Plata/Oro): sirve igual a principiantes que a competidores con experiencia, que pueden saltarse tiers derrotando al jefe directamente (*Duelo de Nivel*).
- 🔨 **Forja antes que Tienda**: implementas cada estructura desde cero antes de ganarte el derecho a usar la versión de librería. Tus implementaciones pulidas forman tu **Grimorio**.
- 👹 **Jefes con 3 vidas y cronómetro**, XP, rangos de gremio, logros (algunos secretos) y repaso espaciado para que nada se oxide.
- ⚡ **Juez en el navegador**: tu código se compila/ejecuta client-side (Web Workers + WASM) contra casos visibles y ocultos, con veredictos reales (AC/WA/TLE/RE). Sin cuentas, sin servidores: tu progreso vive en tu navegador y puedes exportarlo.

## Documentación

| Archivo | Contenido |
|---|---|
| [docs/GAME_RULES.md](docs/GAME_RULES.md) | GDD: mecánicas de juego |
| [docs/SKILL_TREE.md](docs/SKILL_TREE.md) | GDD: mapa de contenido |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Stack y arquitectura técnica |
| [COMMIT_PLAN.md](COMMIT_PLAN.md) | Roadmap por milestones |

## Desarrollo

```bash
cd app
npm install
npm run dev
```

Hecho con Next.js + TypeScript. El código del jugador se ejecuta aislado en Web Workers (JS), Pyodide (Python) y clang-wasm (C++, experimental).
