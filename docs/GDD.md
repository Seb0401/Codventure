# Codventure: diseño del juego (borrador de la etapa 0)

Es un borrador. Lo que está en [DECISIONES.md](DECISIONES.md) es firme; lo demás es propuesta y se confirma en cada etapa (ver [PREGUNTAS.md](PREGUNTAS.md)).

## 1. La idea

Un RPG táctico por turnos (grilla, como NewVoid, en estilo vóxel) en el que **el conocimiento es poder**: cada concepto que aprendes es una habilidad, cada curso es una región, cada examen es un jefe. Empieza en tu universidad y termina recorriendo la historia del saber humano.

## 2. Estructura del mundo

> **Actualizado (2026-12-01):** el juego empieza en la ULS, el primer día de clases. Desde el laboratorio, una computadora vieja abre el Archivo, y de ahí se viaja a las épocas del prólogo.


- **El Archivo** (hub): una biblioteca imposible (mezcla de Alejandría, la biblioteca de Babel y el laboratorio de la U), con un portal por **Campo**.
- **Campos** (como los universos de NewVoid), cada uno con mapa, historia, célebres, reliquias y mecánicas propias:
  1. **Programación**: la universidad. Primero el semestre de Fundamentos, luego POO y diseño. Después, otros cursos.
  2. **Ciencia**: física, química, biología (Newton, Curie, Tesla, Einstein, Darwin...).
  3. **Matemáticas**, 4. **Arte**, 5. **Historia**, 6. **Filosofía**... El orden se decide después.

## 3. Historia (propuesta)

**Prólogo, «La Chispa»** (tutorial histórico). Empieza en El Archivo: tras romper el Bucle Infinito, la Custodia revela a la Entropía y abre una luz hacia cada época. El estudiante viaja para salvar cada primera idea antes de que se borre:
1. **La caverna** (hecha, campo `prologo`): una tribu andina pintó en la roca el plan de su cacería de guanacos (como en las cuevas de Toquepala). La Entropía mezcló los pasos. La **Pintora** enseña el **plan** (el primer algoritmo) y da la carta *Plan de caza*. Hay que ordenar tres pinturas (retos de ordenar pasos), despejar la cueva de **Revoltijos** (piedras-paso apiladas 3, 1, 2) y **Polvo del olvido**, y vencer al **Revoltijo Mayor** (el guanaco de la pintura, despegado y con el cuerpo corrido de lugar) en la Cámara de las pinturas. Al final la Entropía se muestra por primera vez. Recompensa: la reliquia *Mano pintada*.
2. **Grecia** (hecha): Atenas, el Liceo. **Aristóteles** enseña caminando la regla **SI… ENTONCES…** y da la carta *Si… entonces*, que elige sola su rama: SI hay un enemigo cerca, onda de choque; SI NO, rayo a distancia (en el QTE se elige qué rama se ejecuta). La Entropía torció los razonamientos: **Falacias** (máscaras de teatro partidas que ríen y lloran) y **Contradicciones** (columnas rotas que miran a dos lados). Hay que enderezar tres argumentos grabados en piedra y vencer a la **Esfinge revuelta**, que hace enigmas sin respuesta. La Entropía vuelve a aparecer y anuncia Bagdad. Recompensa: el *Rollo del Órganon*.
3. **Bagdad** (hecha): siglo IX, la ciudad redonda junto al Tigris. En la Casa de la Sabiduría, **Al-Juarismi** (de cuyo nombre sale «algoritmo») escribe recetas para calcular con las cifras indias y el cero, y enseña **REPETIR**: la carta *for (3 veces) ¡zas!* dispara tres veces, y en el QTE hay que tocar justo las veces que dice el bucle. La Entropía les quitó la condición de salida a las cuentas: **Ábacos sin fin** (sus cuentas corren sin llegar a nada, disparan) y **Números romanos** (bloques tallados, pesados y acorazados: con ellos casi no se puede calcular). Hay que terminar tres cuentas (el zoco, la tablilla de la noria y la tabla del minarete en espiral) y vencer a la **Noria revuelta**, que gira sin parar en medio del río. La Entropía anuncia engranajes, vapor y niebla (Londres). Recompensa: el *Libro del cálculo indio*.
4. **Londres, 1843**: Ada Lovelace y la Máquina Analítica de Babbage, el primer programa. Enseña los bloques de personalización y te «envía» al presente.

**La Entropía** (decidido). El desorden que todo lo deshace: no odia, mezcla. Donde hay un orden deja ruido y donde hay una idea deja olvido; se alimenta de lo que nadie recuerda. Aspecto: una esfera oscura agrietada de violeta, con un solo ojo, rodeada de pedazos de ideas que se llevó (de todos los colores de los campos). Sus criaturas son ideas desordenadas y todas llevan **cubos de estática violeta**. En cada época corrompe la idea que está naciendo (los pasos de un plan, la lógica de un argumento, las cuentas de un bucle…), así que sirve para cualquier campo.

**Trama principal.** La Entropía corrompe el conocimiento: borra descubrimientos, invierte teorías y convierte ideas en monstruos (la paradoja, el *null*, el bucle infinito, el dogma). Empieza en tu universidad y se extiende por la historia.

**Vida universitaria.** Cada semestre es un capítulo: cursos (regiones) con su profesor (maestro y jefe del examen final), compañeros (reclutables, rivales, equipo de proyecto), prácticas, exámenes parciales y finales. Los campos culturales se abren como «electivos» cuando la amenaza llega a ellos.

## 4. Mecánicas

### 4.1 Habilidades = conceptos
Cada concepto tiene un efecto que lo «explica» jugando:

| Concepto | Habilidad (propuesta) |
|---|---|
| Secuencia | combo de pasos en orden; si se rompe el orden, falla |
| Variable | guarda un valor (daño, escudo) y lo usa después |
| Condicional | efecto distinto según una condición (`si HP < 50 %…`) |
| Bucle | repite un golpe N veces; el `while` repite mientras se cumpla algo |
| Bucle infinito | estado negativo de los enemigos (se quedan atrapados) |
| Función | guarda un combo y lo «llama» luego por menos energía |
| Recursión | golpe que se repite a la mitad de potencia hasta llegar al caso base |
| Arreglo | ataque en línea sobre casillas contiguas |
| Clase / objeto | invocar una «instancia» (aliado) desde un molde |
| Herencia | una subclase recibe las habilidades de la clase padre y añade una |
| Polimorfismo | la misma habilidad hace cosas distintas según quién la use |
| Encapsulamiento | escudo: lo de adentro no se puede tocar desde afuera |
| Patrones de diseño | técnicas avanzadas (Singleton, Observer, Strategy...) |

**Escalabilidad:** el modelo es genérico, `Concepto → efecto en combate`. Ciencia: inercia, palanca, reacción química, evolución. Arte: perspectiva, claroscuro, ritmo. Historia: alianza, revolución, imprenta. Lo que no tenga sentido fuera de programación se queda como mecánica exclusiva de ese campo.

### 4.2 Retos de teoría
- Preguntas cortas (opción múltiple, ordenar pasos, completar código o fórmula, verdadero/falso, «¿qué imprime?»).
- **En combate:** algunas acciones (críticos, ultimates, contraataques) piden responder bien. Acertar potencia, fallar no castiga fuerte.
- **Exámenes = jefes:** el jefe tiene fases y cada fase se debilita con preguntas del curso.
- **Fuera de combate:** desbloquean puertas, diálogos, rarezas y la «Enciclopedia».
- **Escala a cualquier campo:** es la mecánica universal. Cada campo aporta su banco de preguntas.

### 4.3 Programar al personaje (bloques)
Pequeños **bloques de personalización** al estilo de los *gambits*: `SI [condición] ENTONCES [acción]`, con ranuras limitadas que se ganan. Ejemplo: `SI aliado.hp < 30 % ENTONCES curar`. Sirven para la IA de los reclutas, para automatizar turnos y para personalizar la habilidad «Función». En otros campos se reinterpretan (ciencia: «experimento» = hipótesis → resultado; arte: «composición»).

### 4.4 Clases y rarezas
- **Clases** (doble sentido: clase de RPG y clase de POO): Programador, Científico, Artista, Historiador, Filósofo, Ingeniero... con **herencia** (Programador → Backend / Frontend / Datos / IA).
- **Rarezas:** común → poco común → raro → épico → legendario → «histórico» (objetos únicos del pasado).

### 4.5 Objetos y lugares históricos
- **Reliquias** (3 puestas a la vez, cada una con un efecto que recuerda su historia; salen de cofres, ecos y tiendas): la Máquina Analítica, el ábaco, la manzana de Newton, la bobina de Tesla, la piedra Rosetta, la Enigma, el primer *bug* (la polilla de Grace Hopper), la imprenta de Gutenberg, la pizarra de Einstein...
- **Lugares**: la biblioteca de Alejandría, la Academia de Platón, la Casa de la Sabiduría de Bagdad, Bletchley Park, el laboratorio de Tesla en Colorado Springs, el CERN, el taller de Da Vinci...
- **Célebres**: maestros (enseñan técnicas), reclutables y jefes corrompidos (la Entropía los convierte en su versión oscura). Cada uno tiene área (tipo con ventajas en ciclo), rol de combate y rareza por impacto histórico. Se reclutan venciendo su eco en la Sala de los Ecos o con fichas de invocación, y uno te acompaña en combate. Las figuras dañinas (Hitler, Stalin) son solo antagonistas: su eco es una lección.

### 4.6 Profesores y compañeros
Personajes **con apodo** inspirados en ellos. Profesores: maestros y jefes de su curso. Compañeros: reclutables, rivales, equipo de proyecto, con vínculos.

- **El ataque de cada profesor es el ataque firma de su curso** (malla de Software en `data/fields/programacion/malla.ts`): «Hola, Mundo» (Introducción a la Programación), «Todo es 0 y 1» (Introducción a la Computación), «Segmentation Fault» (Lenguaje de Programación I), «Push y Pop» (Estructura de Datos), «DROP TABLE» (Base de Datos I), «Deploy en viernes» (Construcción de Software)… Al aprobar el curso, el protagonista puede aprenderlo.
- **Profesores provisionales** (hasta tener los apodos reales): el **Profe Punto y Coma** (Introducción a la Programación, «¿Y el punto y coma?») y **la Profe Binaria** (Introducción a la Computación, todo lo explica en ceros y unos).
- **Compañeros inventados:** **Prompt** (le pregunta todo a su IA mascota, Claude, y aprende que hay que entender lo que se copia; primer amigo), **Mancuerna** (entrena entre clases y piensa en series y repeticiones, como bucles; rival amistoso), **Pixel** (quiere hacer videojuegos, dibuja a todos y sabe dónde están los secretos) y **Excel** (lo ordena todo en tablas y entrega primero; se declara tu rival).

### 4.6b Carreras y especialización
- **Carrera = raza.** Se elige al empezar: Ingeniería de Software, Industrial, Empresarial, Arquitectura, Derecho, Administración y Negocios Internacionales, Psicología, Relaciones Internacionales. Cada una da un rasgo de base (por ejemplo, Software: «Depurador nato», +1 de ataque y +1 de concentración). Por ahora solo Software tiene contenido.
- **Especialización = clase.** Las clases de 4.4 (Backend, Frontend, Datos, IA…) son la especialización dentro de la carrera; se eligen en la etapa 5.

### 4.7 Mecánicas nuevas (propuestas, se eligen en la etapa 2 o 6)
Se conservan los QTE de NewVoid. Ideas para sumar, todas pensadas para cualquier campo:
- **Depurar al enemigo:** algunos enemigos traen un «error» visible en su ficha (un bloque de pseudocódigo, una fórmula o una fecha equivocada); encontrarlo y corregirlo los aturde o los vuelve aliados por un turno.
- **Trazado en vivo:** el jefe ejecuta su patrón como un programa paso a paso; si predices qué casilla golpea («¿qué imprime?» en la grilla), puedes esquivar o contraatacar.
- **Combo de conceptos:** encadenar habilidades en un orden con sentido (variable → bucle → función; hipótesis → experimento → conclusión) da un bonus de sinergia.
- **Apuntes:** al acertar retos se escriben fichas que luego se gastan como cartas de apoyo en combate (repaso espaciado disfrazado: las fichas falladas vuelven antes).
- **Duelo de ideas:** algunos rivales se vencen en un debate por turnos de argumento y contraargumento, en lugar de pelear.
- **Terreno conceptual:** casillas que cambian las reglas mientras estás encima (en el «bucle» una acción se repite; en la «pila» solo atacas al último que llegó).

## 5. Sistemas de NewVoid que se reutilizan (a revisar)
Combate en grilla y terreno, exploración, reclutamiento y vínculos, maestros, tiendas, grimorio (aquí la Enciclopedia), escaleras de jefes, mundo vivo, minijuegos, guardado. Lo que es de franquicias (formas, Stands, etc.) se elimina al copiar el motor.

## Profundidad del combate (pulido, 2026-12-01)

- **Formas de ataque** (sirven en todos los campos): golpe, ráfaga, proyectil, estallido, onda y rayo. Cada carta muestra su forma con un símbolo chico.
- **Guardias:** algunos enemigos (tipo *acorazado*) tienen guardia. Solo la desgastan ciertas formas (por ejemplo, el Revoltijo cae con onda o rayo y la Contradicción con onda o proyectil); las demás formas hacen un cuarto del daño. Rota, el enemigo queda aturdido y **expuesto** (+50 % de daño) unos segundos y después se rearma. La Definitiva rompe cualquier guardia.
- **Tipos de enemigo:** común, acorazado, tirador, veloz, invocador y jefe. Salen en el bestiario con un consejo.
- **Clases del jugador (diseño, se implementan en la etapa 5 con la herencia):** cada clase de `data/classes.ts` cambia tres cosas. Ninguna está atada a la programación:
  - una **pasiva** (por ejemplo, más robo de cartas o minijuegos más fáciles);
  - **afinidad** con dos formas de ataque (+20 % de daño);
  - el **mazo inicial** de esa rama.

  Ideas por clase:

  | Clase | Afinidad | Pasiva |
  |---|---|---|
  | Estudiante | ninguna | equilibrada |
  | Programador | rayo y ráfaga | — |
  | Científico | estallido y proyectil | — |
  | Artista | onda | los minijuegos de trazar puntúan más |
  | Historiador | proyectil | la memoria da tiempo extra |
  | Filósofo | ninguna | las cartas condicionales eligen la mejor rama |
