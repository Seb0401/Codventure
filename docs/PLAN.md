# Plan de trabajo por etapas

Cada etapa termina con el juego compilando, las pruebas pasando y un commit. Antes de cada etapa se responden sus preguntas de [PREGUNTAS.md](PREGUNTAS.md).

## Etapa 0: Fundación ✅ (2026-11-30)
- [x] Guardar el Codventure anterior (rama `legacy-dsa`, tag `v0-legacy-dsa`, documentos en `_legacy/`)
- [x] Decisiones, diseño inicial, plan y preguntas

## Etapa 1: Motor ✅ (2026-12-01)
- [x] Copiar el motor de NewVoid (Vite + TS + Three.js): escenas, grilla, combate, terreno, exploración, UI, audio, guardado
- [x] Quitar todo el contenido de franquicias y los sistemas exclusivos (formas, Stands, eras, etc.)
- [x] Renombrar, nueva paleta y UI propia, logo provisional
- [x] Un mapa de prueba con un combate funcionando
- [x] Scripts `validate` y `simulate` adaptados

Detalle en [MOTOR.md](MOTOR.md).

## Etapa 1b: Prototipo de acción
- [ ] Movimiento libre del protagonista (teclado, ratón y joystick táctil) y cámara que sigue
- [ ] Combate en tiempo real en el mapa: ataque en combo, esquiva, habilidades con recarga, Definitiva
- [ ] Enemigos con IA en tiempo real: persiguen, anuncian el golpe, atacan a distancia; botín y EXP
- [ ] Monstruos de saber con modelos nuevos (Error de sintaxis, Null, Bucle Infinito)
- [ ] Jefe en arena temática, con fases, examen y Trazado en vivo
- [ ] Mapa más grande con misiones y marcador, secretos y estudiantes que pasean
- [ ] Controles y HUD pensados para el celular

## Etapa 2: Modelo del conocimiento
- [ ] Datos genéricos: `Campo`, `Concepto` (→ habilidad), `Reto` (pregunta), `Célebre`, `Reliquia`, `Lugar`, `Clase`, `Rareza`
- [ ] Motor de retos (tipos de pregunta, banco por campo, dificultad) y su UI
- [ ] Retos dentro del combate (crítico, ultimate, fases de jefe)
- [ ] La Enciclopedia (registro de conceptos, célebres, reliquias y lugares)

## Etapa 3: Prólogo «La Chispa»
- [ ] La caverna (secuencia), Grecia (condicional), Bagdad (bucle), Lovelace (bloques)
- [ ] Tutorial integrado y llegada a la universidad

## Etapa 4: Universidad, semestre 1 (Fundamentos de programación)
- [ ] Mapa del campus (con apodos para el lugar si hace falta)
- [ ] Profesores (maestros y jefes) y compañeros (reclutables, rivales) con apodos
- [ ] Habilidades de fundamentos (variables, condicionales, bucles, funciones, recursión, arreglos)
- [ ] Parciales y examen final como jefes; primeros indicios de la amenaza

## Etapa 5: Universidad, semestre 2 (POO y diseño)
- [ ] Clases y herencia como sistema de clases del personaje
- [ ] Bloques de personalización (`SI… ENTONCES…`)
- [ ] Polimorfismo, encapsulamiento y patrones de diseño como técnicas
- [ ] Cierre del arco universitario y apertura del Archivo

## Etapa 6: Sistemas generales
- [ ] Rarezas, reliquias, tiendas, mejoras
- [ ] Vínculos, mundo vivo, minijuegos, escaleras de jefes
- [ ] Balance con `simulate`

## Etapa 7: Primer campo cultural, Ciencia
- [ ] Decidir qué mecánicas se adaptan y cuáles se eliminan
- [ ] Célebres (Newton, Curie, Tesla, Einstein, Darwin...), lugares, reliquias, banco de retos, jefes corrompidos

## Etapa 8 en adelante: más campos
- [ ] Matemáticas, Arte, Historia, Filosofía (el orden se decide antes)
- [ ] Más cursos de la universidad (estructuras de datos, BD, redes...), con ideas del Codventure anterior

## Pendiente (sin etapa)
- [ ] Online con cuentas (¿Supabase compartido con otros proyectos?) y publicación
