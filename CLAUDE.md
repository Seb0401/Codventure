# Codventure: instrucciones para Claude

RPG táctico por turnos para aprender cualquier campo del saber, empezando por programación en la universidad de Sebastián. Basado en el motor de NewVoid (`../NewVoid`).

## Al iniciar una sesión
1. Lee `docs/PLAN.md`: la etapa activa es la primera con checkboxes sin marcar.
2. Revisa `docs/PREGUNTAS.md`: si la etapa activa tiene preguntas sin responder, hazlas antes de construir.
3. `docs/DECISIONES.md` es firme: no lo re-discutas. `docs/GDD.md` es el diseño.

## Reglas
- Contenido como datos (`src/data`), nunca escrito dentro de la lógica.
- Profesores y compañeros solo con **apodos**, nunca nombres reales.
- Cada mecánica nueva se piensa para cualquier campo (programación, ciencia, arte, historia...); si no escala, se marca como exclusiva de su campo.
- Al cerrar una etapa: build, validate y simulate limpios, marcar checkboxes y actualizar docs.
- Commits: Claude hace commit y push al cerrar cada etapa, **sin agregarse como coautor** (nada de `Co-Authored-By` ni firmas de Claude en commits o PRs).
- `_legacy/` guarda el diseño del Codventure anterior (solo local). Se puede consultar para reutilizar ideas.
