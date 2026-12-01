# Decisiones tomadas

Tomadas con Sebastián el 2026-11-30. No se vuelven a discutir salvo que él lo pida.

## Proyecto

- **Nombre y repo:** Codventure, en el repo `Seb0401/Codventure`. El proyecto anterior (RPG de algoritmos en Next.js) queda en la rama `legacy-dsa` / tag `v0-legacy-dsa`; sus documentos de diseño, que nunca se subieron, están en `_legacy/` (solo local, ignorado por git). Son proyectos distintos, pero sus ideas se pueden reutilizar (juez en el navegador, árbol de habilidades, Forja, jefes con vidas).
- **Propósito:** proyecto personal para la universidad. Sin fecha de entrega.
- **Código:** se parte del motor de NewVoid (copiado, no compartido), sin el contenido de franquicias.
- **Estilo visual:** vóxel procedural (el estilo vóxel de NewVoid, sin el respaldo low-poly). *(Cambiado el 2026-12-01; antes era low-poly.)*
- **Commits:** Claude hace commit y push al cerrar cada etapa, sin agregarse como coautor.
- **Jugadores:** un solo jugador. El co-op local y el online P2P (PeerJS) de NewVoid no se portan; el online con cuentas queda pendiente para más adelante.

## Enfoque

- **Aprender de cualquier campo.** La programación es el primer mundo, pero el diseño tiene que servir para ciencia, arte, historia, filosofía, etc. Cada mecánica se diseña pensando en si se adapta a otros campos o se queda solo en programación.
- **Habilidades = conceptos** (bucle, condicional, recursión, clase, herencia...).
- **Retos de teoría** (preguntas) que dan ventajas, desbloquean cosas y deciden los exámenes/jefes.
- **Programar al personaje con bloques pequeños de personalización** (no escribir código completo).
- **Clases, rarezas, objetos y lugares** de eventos históricos o importantes.
- **Personajes célebres** de todos los campos (Tesla, Einstein, Lovelace...).

## Universidad

- **Profesores y compañeros: con apodos**, inspirados en ellos, sin nombres reales.
- **Cursos del primer mundo:** Fundamentos de programación y POO/diseño.
- **Introducción histórica** antes de la universidad: algo como un cavernícola, un filósofo importante para la ciencia, Ada Lovelace.
- **Historia:** mezcla de vida universitaria (semestres, cursos, exámenes) y una amenaza que se extiende por la historia del conocimiento.

## Motor (etapa 1, 2026-12-01)

- **Migración:** se porta solo lo esencial de NewVoid (motor 3D, grilla, combate, terreno, exploración, modelos vóxel, UI base, audio, guardado) sobre una capa de datos nueva y genérica. Los sistemas extra (tiendas, vínculos, minijuegos, mundo vivo...) se traen en la etapa 6.
- **Hub:** se llama **El Archivo**.
- **Paleta y UI:** UI base neutra (pergamino y tinta) y cada campo con su propio acento (programación: terminal; ciencia: pizarra; etc.).
- **QTE:** se conservan los QTE del combate (lo físico: esquivar, bloquear, cargar) junto a los retos de teoría (lo especial). Además se buscan **mecánicas nuevas, divertidas e innovadoras** (ver GDD §4.7).
