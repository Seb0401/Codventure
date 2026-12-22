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

## Conocimiento (etapa 2, 2026-12-01)

- **Tipos de reto:** opción múltiple, verdadero/falso, ordenar pasos y «¿Qué imprime?» (este último, exclusivo de programación).
- **Lenguaje de programación de los retos:** C++ (el de Fundamentos). `validate` compila y ejecuta cada «¿Qué imprime?» con g++ si está instalado.
- **Retos en combate:** en la **Definitiva** y en las **fases de jefe** (el «examen» del jefe). Fallar tiene un **costo pequeño** (la acción sale más débil o se pierde algo), nunca el turno entero.
- **Mecánicas nuevas de esta etapa:** **Depurar al enemigo** y **Trazado en vivo** (GDD §4.7).
- **Enciclopedia:** conceptos, célebres, reliquias y lugares, y bestiario (los enemigos también enseñan: qué es un *null*, un bucle infinito…).
- **Temas iniciales:** temario típico de un primer curso (variables y tipos, operadores, condicionales, bucles, funciones, arreglos, recursión); Sebastián lo ajusta después a su curso.
- **Universidad:** sale como **ULS** (Universidad La Salle de Arequipa). Los profesores, siempre con apodo. Las primeras misiones replican la universidad (se arma en la etapa 4).

## Cambio de rumbo: acción en tiempo real (2026-12-01)

Al probar la etapa 1, el combate por turnos se sintió lento, explorar no tenía gracia y faltaba un objetivo. Se decide:

- **Combate en tiempo real** (a prueba). Si no convence, la alternativa es **cartas tipo roguelike**. El combate táctico por turnos de la etapa 1 queda en la historia de git.
- **Enemigos normales en el mismo mapa** (mapas más grandes, sin pantallas de carga). **Jefes en arenas temáticas** propias.
- **Solo se controla al protagonista.** Los compañeros dan pasivas o aparecen en ataques especiales (invocaciones).
- **Móvil primero:** joystick virtual y botones grandes; en PC, teclado y ratón.
- **Retos:** pausa para la **Definitiva**, **examen de jefe** al cambiar de fase y retos **fuera del combate** (terminales, puertas, profesores). **Fáciles al inicio**: tienen que ser divertidos, no técnicamente difíciles.
- **Trazado en vivo** se adapta: el jefe muestra el código de su ataque y las casillas se encienden en el orden en que el código las golpea. **Depurar al enemigo** queda en pausa.
- **Explorar:** misiones con marcador, secretos y coleccionables, progresión visible y mundo con vida (estudiantes, eventos).
- **Monstruos de saber:** cada monstruo es su concepto hecho criatura (el Bucle Infinito, una serpiente que se muerde la cola; el Null, un fantasma hueco; el Error de sintaxis, un pergamino mal escrito).

## Combate híbrido y prólogo (etapa 3, 2026-12-01)

- **El tiempo real se queda** (gustó al probarlo). Encima va un **híbrido**:
  - **Mano de cartas:** las habilidades salen de un mazo que el jugador arma fuera de combate con lo aprendido. En combate hay **3 cartas a la vista**; al usar una, se roba otra tras un instante. Sin pausar la acción.
  - **QTE al lanzar especiales:** clavarlo hace el golpe más fuerte; fallarlo lo deja normal. Tres tipos: **toques a ritmo** (círculos que se cierran), **secuencia de teclas** (en celular, deslizar) y **ligado al concepto** (Secuencia = pasos en orden, Bucle = el mismo toque N veces, Condicional = elegir el lado correcto). Todo tiene que jugarse cómodo en el celular.
- **Prólogo:** las cuatro escenas (caverna, Grecia, Bagdad, Lovelace). En Grecia va **Aristóteles** (la lógica → condicionales). Cada escena es un **mapa corto con misión, un personaje histórico que enseña un concepto y un jefe** (unos 10 minutos).
- **Quién lo vive:** el estudiante, **viajando en el tiempo**: cae al Archivo y la Custodia lo manda a cada época a salvar la idea antes de que se borre.
- **La amenaza:** **la Entropía**, el desorden que borra el conocimiento (sirve para cualquier campo).
- **Campus ULS:** **lo más fiel posible** (sin olvidar que no es lo único del juego). Por ahora con referencias de internet; la web oficial casi no describe el campus, así que harán falta fotos.

## Pulido tras probar el prólogo (2026-12-01)

- **Controles en PC:** el **ratón apunta**. El personaje mira al cursor, el clic izquierdo ataca (manteniendo, sigue), el clic derecho esquiva y 1-3 lanzan las cartas hacia el cursor. WASD mueve. La cámara se gira con el botón del medio o Q/Z.
- **Primera persona con el ratón capturado**, como un shooter: el ratón mueve la vista, el clic izquierdo ataca, el derecho esquiva y WASD camina según la vista. Esc suelta el ratón. En el celular se arrastra a la derecha para mirar.
- **La caverna se queda, pero rediseñada:** los colores y el diseño no convencieron, así que cambian (antorchas, pinturas en las paredes, paleta más viva).
- **Tutorial repartido entre las primeras dimensiones**, con **desbloqueo poco a poco**:
  - al inicio solo moverse, atacar y esquivar;
  - las cartas y su QTE llegan con la primera;
  - después, la mano de 3 y el mazo;
  - la Definitiva, al vencer al primer jefe.
  - Cada cosa nueva se presenta con un cartel corto.
- **Profundidad:** **escudos y debilidades** (hay guardias que solo rompe cierto tipo de ataque), **tipos de enemigo** y **clases de jugador** que pesen en etapas futuras. Todo pensado para cualquier campo, no solo programación.
- **Nombres de los ataques:** **chistes del campo** (por ejemplo «¿Y si…?», «Ctrl+Z», «if (cerca) ¡pum!»). Cada carta tiene un toque propio.
- **Minijuegos de ataque nuevos:** trazar una figura, cargar y soltar, memoria (Simón dice) y blancos al vuelo, sumados a los de ritmo, flechas y concepto.
- **Diálogos con retrato** sacado del mismo modelo vóxel (sirve para todos los personajes), una fuente más atractiva y más íconos.
- **Portales y jefes más épicos:** presentación de jefe con cámara y cartel, y portales con remolino y luz.
- **Techos:** las construcciones tienen techo. En tercera persona se vuelve transparente cuando el jugador está adentro; en primera persona da igual.

## La ULS primero, modelos y galería (2026-12-01)

- **El juego empieza en la ULS**, no en el Archivo. El primer día de clases sirve de presentación del campus, los compañeros y los profesores. Desde el laboratorio (una computadora vieja que no debería estar ahí) se abre el Archivo, y de ahí se viaja a las épocas del prólogo. Lo aprendido allá vuelve a servir en clase.
- **Lugares del primer día:** ingreso y plaza (fachada de sillar con lamas, columnas en V, terrazas hacia la capilla), patio con graderías (césped, gradería de madera, espejo de agua, escultura del anillo) y aula + laboratorio.
- **Personajes de la universidad:** profesores y compañeros, siempre con apodos.
  - **Profesores:** por ahora no hay apodos reales. Su **ataque principal sale del curso que dictan**, tomado de la malla de Ingeniería de Software (`data/fields/programacion/malla.ts`), y se priorizan los cursos de carrera.
  - **Compañeros:** inventados por ahora, con personalidades llamativas (uno anda con una IA de mascota, otro hace ejercicio todo el tiempo…), y cada uno con su ataque.
- **Carreras = razas; especialización = clase.** Al empezar se elige carrera (solo Software tiene contenido por ahora; las demás aparecen como «próximamente»). La carrera da rasgos de base. La especialización es la clase del GDD y se elige más adelante (etapa 5).
- **Estilo de los modelos: vóxel con contorno** negro, estilo caricatura, para que personajes, monstruos y jefes se reconozcan de lejos.
- **Galería de modelos dentro del juego** (`?galeria`): todos los personajes, monstruos, jefes y objetos, para girarlos, acercarlos y verlos animados. Se actualiza sola con cada modelo nuevo.

## Campus fiel y edificios con pisos (2026-12-03)

- **Base del campus:** el terreno real de Av. Alfonso Ugarte 517 (OpenStreetMap: cuadrilátero de ~120 × 90 m con la avenida al frente) y los renders del campus nuevo, hasta que lleguen fotos. Escala: una casilla ≈ 2 m de planta; un piso ≈ 2,5 casillas de alto.
- **Distribución:** al frente, sobre la avenida, el pabellón principal (caja de lamas con el logo, columnas en V), el atrio de ingreso (aletas, doble altura) y las oficinas; adentro, el patio (césped, café, anillo negro, espejo de agua, gradería curva de madera con ping pong); al fondo, la plaza en terrazas entre el muro de enredaderas y el pabellón de aulas, que sube a la capilla.
- **Edificios altos con pisos que se recorren.** Cada piso alto es un mapa aparte (`below`) que deja ver el campus debajo. Desde arriba, un edificio se corta a la altura de tu piso cuando entras o cuando te tapa, como una maqueta. Las clases están arriba: aula en el 2.º piso, laboratorio en el 3.º, biblioteca en el 2.º del principal.

## Célebres: tipos, rarezas y reclutamiento (2026-12-03)

- **Papel:** maestros (enseñan su concepto), jefes corrompidos (su eco en la Sala de los Ecos) y reclutables.
- **Figuras dañinas (Hitler, Stalin…):** solo antagonistas históricos. Nunca se reclutan ni se juegan, no llevan símbolos de sus regímenes y su eco es una lección sobre el daño que causaron.
- **Tipo = área + rol.** Siete áreas en ciclo (Ciencia → Poder → Arte → Tecnología → Exploración → Filosofía → Matemáticas → Ciencia): cada una hace ×1,5 a la siguiente y ×0,75 a la anterior. La carrera del protagonista también tiene área (Software = Tecnología). Rol: atacante, tirador, defensor o apoyo.
- **Rareza por impacto histórico:** Raro, Épico, Legendario y Mito. Sube el poder de base; los repetidos dan estrellas (+6 % cada una, hasta 5).
- **Reclutar:** venciendo su eco corrompido o con invocación de fichas. Las fichas se ganan jugando; nunca dinero real.
- **En combate:** un célebre te acompaña y pelea solo según su rol; da un aura de stats al protagonista.
- **Aprobación de modelos:** la vitrina de la galería guarda Aprobado / Cambiar (con nota) en `docs/aprobaciones.json`.

## Ataques especiales y fases de los jefes (2026-12-03)

- **Cada jefe tiene un ataque especial propio**, con nombre, grito y patrón propios, anunciado en grande. Se arma con un lenguaje de piezas (`SpecialStep`): lluvia desde el cielo, anillos de proyectiles, rayos que giran, embestidas, clones, tiempo lento, atracción, figuras de casillas que explotan, armadura temporal, secuaces y curación.
- **Fases completas solo para los grandes** (Legendarios, Mitos, antagonistas y jefes del prólogo y del Archivo): transformación (cambia el modelo), armadura (solo la rompen ciertas formas) y arena peligrosa (zonas que caen o se electrifican). Los demás tienen su especial y una fase simple.
- Los especiales se ven enormes pero pegan algo menos (×0,62) y los rayos que giran tocan como mucho una vez por segundo: se esquivan.

## Profundidad: reliquias, tiendas, mejoras y vínculos (2026-12-03)

- **Orden:** primero reliquias y equipo, tienda y mejoras, y vínculos. Después minijuegos (duelo de preguntas, ordenar o reparar, pesca de bugs) y mundo vivo con horario y eventos. Las escaleras de jefes quedan para más adelante.
- **Reliquias:** equipables con límite de **3 a la vez**, permanentes. Cada una es un objeto real con su historia y un efecto que la recuerda (la manzana de Newton cae al esquivar, la bobina de Tesla da descargas a quien te pega). Salen de cofres, de los ecos de los célebres (la primera vez) y de tiendas.
- **Tiendas y mejoras:** se paga con las monedas del juego (nunca dinero real). Mejoras permanentes por niveles (vida, ataque, defensa, concentración, crítico, botín, célebre, Sintonía).
- **Vínculos:** con el célebre que te acompaña sube peleando juntos (más con jefes) y conversando (una charla cada 6 min de juego). Cinco niveles: stats, aura más fuerte, ataque combinado (Sintonía, tecla R) y más.
- **Cursos del primer año en el campus:** Fundamentos de programación y Cálculo. POO (etapa 5) en **Java**. Los apodos reales de profes y compañeros los pasa Sebastián.

## Minijuegos (2026-12-03)
- **Tres minijuegos**, todos del banco de retos del campo (sirven en cualquier campo): **duelo de preguntas** contra un rival con corazones, tiempo y rapidez propia; **reparar** (tocar la línea con el error y elegir el arreglo, mezclado con ordenar pasos); **pesca de bugs** (pasan líneas flotando, se atrapan las que tienen error).
- **Dónde:** en retos de compañeros y profes (acción `minijuego`) y **en las peleas**: una fase de jefe puede pedir un minijuego en vez de examen, y un especial puede tener el paso `minijuego`. Ganar aturde al jefe y le rompe la armadura; perder cuesta un golpe.
- **Temas de Fundamentos ya vistos en clase:** básico (variables, tipos, cin/cout, operadores, if/else, switch), bucles y funciones (for, while, do-while, por valor y referencia, recursión), arreglos y cadenas (matrices, string, búsqueda, burbuja y selección), punteros y structs (new/delete, struct, archivos).
- **Mundo vivo:** reloj del juego (un día ≈ 20 minutos reales).

## Tecnologías (2026-12-03)
- **Se dominan como un célebre:** cada tecnología tiene un espíritu que se libera venciendo al jefe de su zona, te acompaña y sube de nivel. Su vínculo se llama **maestría** (Novato, Aprendiz, Competente, Avanzado, Experto, Maestro) y sube peleando juntos, conversando y acertando sus retos. No salen en la invocación ni en la Sala de los Ecos.
- **Una zona por tecnología:** cada una es un campo chico propio (Isla Python…), con su lenguaje para el código de los retos. Se entra por las computadoras del laboratorio de la ULS.
- **Orden:** Python, Git y terminal, Web (HTML, CSS y JavaScript) y Java. Después, más cursos jugables de la malla.
- **Cursos de la malla:** primero los de carrera de los ciclos 2 y 3 (Lenguaje de Programación I y II, Introducción a la Ingeniería de Software, Fundamentos de Diseño, Matemática Discreta, Informática). Formato corto: **clase y examen** (la clase es lección y retos; el examen final es pelear contra el profe, y al aprobar se aprende su ataque firma). El examen se da cuando el jugador quiere (se lo pide al profe); si pierde, puede volver a darlo. Los cursos de humanidades quedan fuera por ahora. Profes con apodos provisionales, con chiste del curso, hasta que lleguen los reales.
- **Ciclo 4 (siguiente):** Estructura de Datos, Análisis y Diseño de Algoritmos y Teoría de la Computación, en un **6.º piso** del pabellón de aulas (mismo formato de tres aulas). Dos minijuegos nuevos: **estructuras** (pilas, colas y otras: llegan operaciones y se predice o arma el estado) y **autómata** (una máquina de estados lee una cadena: ¿la acepta?, o completar sus flechas). Apodos provisionales con chiste del curso.
- **Ciclo 5:** Sistemas Operativos, Base de Datos I, Compiladores, Métodos de Software y Requisitos, en los pisos 7.º y 8.º. Minijuegos: planificador de procesos (Sistemas Operativos) y diagrama entidad-relación (Base de Datos I).
- **Ciencias:** los ocho cursos de ciencias de la malla, en el 3.er y 4.º piso del pabellón principal (cuatro aulas por piso, abiertas al balcón del patio); el pabellón de aulas ya estaba lleno. Minijuegos sencillos: el duelo y «Las capas» para clasificar (cónicas, series, grupos, tipos de variable…), sin minijuegos nuevos.
- **Ciclo 7 (pendiente):** Inteligencia Artificial con el minijuego «entrenar la neurona» (ajustar pesos y umbral de un perceptrón) y Computación Distribuida y Paralela con «condición de carrera» (intercalar dos hilos y ver si el contador queda mal, o poner el candado donde falta).
- **Ciclo 6:** Redes, Base de Datos II, Evaluación de Procesos y Arquitectura de Software, en los pisos 8.º y 9.º. Minijuegos: «Las capas» (Redes y Arquitectura) y «La consulta» SQL (Base de Datos II), que ejecuta la consulta en vez de comparar texto.
- **Escaleras de jefes:** desafíos por área (cuando toque).
- **Java:** la zona es el Café de Java (isla cafetera; las mesas son clases, los pedidos objetos y la cocina la JVM). Temas: lo básico, clases y objetos, herencia y polimorfismo (colecciones y excepciones, después). Los retos se comprueban con el JDK. Minijuego propio: armar la clase desde un diagrama UML (sirve para POO en cualquier lenguaje).
- **Web:** una ciudad que se construye como una página, con tres barrios (HTML, CSS y JavaScript) y tres espíritus hermanos que se liberan en ese orden. Se enseñan HTML, CSS y JavaScript básico (el DOM queda para después). Minijuego propio: vista previa en vivo.
- **Git y terminal:** la zona es un árbol cuyas ramas son ramas de Git. Se enseñan lo básico, ramas y merge, remoto (GitHub, pull requests) y deshacer. La terminal es Bash, con el equivalente de Windows (CMD o PowerShell) al lado. Minijuego propio: la terminal, donde se escriben los comandos (sirve después para Python, SQL…).

## Mundo vivo (2026-12-03)
- **Cuatro franjas** de unos 5 minutos: mañana, mediodía, tarde y noche. La luz cambia con la hora (adentro se nota menos).
- **El reloj corre al explorar:** se detiene en diálogos, retos, menús y peleas. Descansar (gradería, el vigilante) salta a la franja siguiente.
- **Clases libres:** las clases no tienen hora; el horario solo mueve a la gente (al mediodía almuerzan en la cafetería; de noche el campus se vacía). Nadie que la historia necesite desaparece antes de cumplir su parte.
- **Primeros eventos:** **noche rara** (bugs en el patio, la Sombra de estática que sale de la computadora vieja, la pantalla que se prende sola, Don Linterna el vigilante) y **examen sorpresa** al entrar al aula en horario de clase (como mucho uno por día).
- Solo los campos con `clock` tienen reloj (la ULS). El Archivo y el prólogo no tienen hora.

## Aspecto de los célebres (2026-12-03)
- Cada célebre se parece a sus retratos reales: peinado, barba y ropa de su época (levita, uniforme, toga, unku, hanfu, dhoti, jubón…). Lo reconocible va en silueta y color, no en detalle fino.
- La galería abre en Célebres y muestra todas las formas de cada uno (normal, eco y fases), porque por ahora los jefes importantes son los célebres.
- Los ecos siguen siendo el mismo modelo con ojos y aura de la Entropía: lo importante es reconocer al célebre.
- Todo Legendario y Mito tiene al menos una fase con transformación propia que cuenta algo de su vida (Napoleón coronado con laureles y manto, Van Gogh con girasoles y la Noche estrellada en la ropa, Shakespeare como el rey Lear, Curie y Pasteur con bata de laboratorio, Mozart como Papageno…).
- Los históricos del prólogo también llevan ropa y peinado de su época (Al-Juarismi con turbante, Aristóteles con toga, la tribu con unku y trenzas).

## Ciencia, primer campo cultural (etapa 7, 2026-12-04)
- **Va después de programación** y se llega por un **portal nuevo en el Archivo**, que se abre al terminar el prólogo.
- **Rigor: escolar con chispa.** Lo de secundaria contado bonito (inercia, átomos, células), con algunos retos más difíciles en los jefes. Fácil al inicio.
- **Primeras épocas:** **Newton, 1666** (Woolsthorpe, el año de la peste: gravedad, inercia, la luz y el prisma), **Curie, 1898** (el cobertizo-laboratorio de París: átomos, elementos y radiactividad) y **Darwin, 1835** (las Galápagos: especies, adaptación y selección natural). Cada una es un mapa con misión, el célebre que enseña y un jefe, como el prólogo.
- **Un minijuego propio por personaje** (depende del área y del célebre): **trayectoria** con Newton (fuerza y ángulo para que la manzana caiga donde debe), **balancear la ecuación** con Curie (coeficientes hasta que cuadren los átomos, que se ven como bolitas) y **el pico justo** con Darwin (cambia la comida de la isla y eliges qué pinzones sobreviven; la población cambia generación tras generación), **cerrar el circuito** con Tesla, **relojes y trenes** con Einstein y **las lunas de Júpiter** con Galileo.
- **Jefe de cada época:** el **eco del célebre**, que en su fase se **transforma en el monstruo o la mascota de su concepto** (por ejemplo, una manzana que cae hacia arriba, un átomo inestable, un pinzón quimera). Al vencerlo, el célebre queda libre.
- **Ciclo 7 de la carrera (después):** en un **pabellón de laboratorios aparte** (IA, Móviles, Distribuida y los demás).
- **Pruebas desde el título** mientras dure la etapa de pruebas: galería, minijuegos, ir a cualquier mapa y pelear contra cualquier jefe.
- **Las épocas se juegan en cualquier orden** (2026-12-05): la Custodia abre todas las luces de Ciencia a la vez después de Bagdad. Todas tienen el mismo rango (enemigos de nivel 3-4 y el jefe en el 5).
- **Curie, 1898:** el mapa es la calle Lhomond (faroles de gas), el patio de la Escuela de Física y Química y el cobertizo; la pelea con el jefe es dentro del cobertizo. Se entra por una luz verde del Archivo.
- **Darwin, 1835:** tres islas chicas (San Cristóbal, Floreana y Santiago) unidas por bancos de arena, para que se vea que cada isla tiene lo suyo. Aparecen el capitán FitzRoy y el Beagle anclado en la bahía. Se entra por una luz ámbar del Archivo.
- **Tesla, 1899** (2026-12-05): Colorado Springs, con el pueblo, la pradera y el laboratorio (torre de vigas, mástil y bola de cobre; adentro, la bobina gigante). Aparece su mecánico Kolman Czito. Minijuego propio: **cerrar el circuito** (girar cables para que prendan los focos justos, con serie, paralelo y cortocircuito). El eco se transforma en la bobina viviente. Se entra por una luz blanca que chispea, en el centro del atrio.
- **Einstein, 1905** (2026-12-05): Berna, el casco antiguo dentro de la curva del Aare: la Kramgasse con arcadas, la Torre del Reloj (Zytglogge), la estación con un tren y la Oficina de Patentes, donde está el jefe. Aparecen Michele Besso y Mileva Marić (física, con su propio crédito). Minijuego propio: **relojes y trenes** (dilatación del tiempo con la libreta de factores, sin fórmulas). El eco se transforma en la locomotora de luz. Se entra por una luz violeta. La carta del jugador es «E = mc²» (`carta_emc2`, aparte de la habilidad del célebre).
- **Invocaciones** (2026-12-05): el juego tiene que sentirse épico. En su última fase, el eco llama a lo que su célebre descubrió o creó: Einstein, un agujero negro que te atrae; Galileo, el Sol; Newton, la Luna que cae; Curie, el brillo del radio; Tesla, la torre de Wardenclyffe; Darwin, el árbol de la vida; Leonardo, la máquina voladora; Lovelace, la máquina analítica; Turing, la Bombe; y la primera hoguera, la del fuego. **Solo las usan los ecos**, contra el jugador (los compañeros usan sus habilidades de siempre). Se empezó con diez icónicos y en la segunda tanda se completaron todos los Legendarios (37). Los antagonistas también tienen una, **sobria**: la de Hitler son las sombras y la ceniza de la guerra, la de Stalin los muros grises y la nieve de los campos; sin gritos de gloria ni símbolos de sus regímenes. La de Oppenheimer es el Reloj del Juicio Final, una advertencia, no un arma. En la tercera tanda se sumaron los Épicos (30), que pegan un poco menos. Sin logos de marcas: Jobs, Gates y Torvalds traen lo que hicieron (un teléfono táctil, una computadora de escritorio, un pingüino), no la marca. En la cuarta tanda, los Raros (7); la de Carrión muestra la jeringa con que se inoculó para estudiar la verruga y las titiras que la transmiten, con respeto, sin mostrar su muerte.
- **Galileo, 1609** (2026-12-05): Padua, con la calle del Bo y sus pórticos, el canal, el Palazzo del Bo con su torre y la casa de Galileo en el Borgo dei Vignali, con su huerto y su altana (la terraza de madera del techo), donde está el jefe, de noche. Aparecen Marcantonio Mazzoleni (su artesano) y Cesare Cremonini, el colega que no quiso mirar por el telescopio (sin burlarse de él). Minijuego propio: **las lunas de Júpiter** (predecir dónde estará una luna mirando las noches anotadas). El eco se transforma en Júpiter vivo e invoca al Sol. La condena de 1633 se cuenta con cuidado, junto con la rectificación de 1992. Se entra por una luz dorada.
- **Antúnez de Mayolo, 1913** (2026-12-06): el Cañón del Pato, en Áncash: el estrecho del río Santa entre la Cordillera Blanca y la Negra, con una catarata del deshielo y la bocatoma; el pueblo de Huallanca (adobe y teja) y el campamento del ingeniero, unidos por un puente colgante; las chacras con su acequia al sur. Los vecinos son genéricos (un arriero y una comunera), porque no hay registro de quién lo acompañó. Minijuego propio: **Agua y energía** (potencia ≈ 10 × caudal × caída; elegir la caída, el caudal o los dos, dejando en el río el agua de las chacras). El eco se transforma en el huaico vivo e invoca la central. El tema de fondo es que el agua es de todos (caudal ecológico, los glaciares que se achican); se menciona su propuesta del neutrón de 1924. Se entra por una luz celeste.
- **Mendel, 1865** (2026-12-07): Brünn (hoy Brno), en Moravia: la abadía de Santo Tomás con su basílica de ladrillo, el huerto de guisantes, los frutales, el Mercado de la Col y la Escuela Real, donde leyó su trabajo ante la Sociedad de Historia Natural y nadie lo entendió. Aparece el abad Cyril Napp, que le dio el huerto. Minijuego propio: **el cuadro de los cruces** (llenar el cuadro de 2 × 2, contar cuántos hijos muestran el rasgo dominante y adivinar los padres por la proporción de los hijos), con cuatro rasgos del guisante. El eco quiere que los rasgos se mezclen como pintura y se pierdan; se transforma en la enredadera e invoca los guisantes. Licencia: el huerto se ve florecido aunque la charla fue en febrero y marzo.
- **Pasteur, 1885** (2026-12-22): París otra vez, trece años antes que Curie y a dos cuadras de su calle: el jardín del Luxemburgo, el Panteón (el mapa lo pone mirando al sur, hacia la rue d'Ulm; el de verdad mira al oeste, a la rue Soufflot), la cuesta de la rue Mouffetard y la Escuela Normal Superior, con el laboratorio en un pabellón del patio. Es julio, cuando llega Joseph Meister: el niño, Marie Pasteur y Émile Roux aparecen con su nombre (son personas históricas); la lechera y el alumno son genéricos. Se dice claro que Pasteur era químico y no médico (las inyecciones las puso el doctor Grancher) y que nunca vio el virus de la rabia. La rabia se nombra como lo que era, una enfermedad mortal, sin mostrar animales sufriendo: en las jaulas solo se asoma un conejo. Minijuego propio: **el cultivo** (crecer duplicando: cuántos habrá, cuándo llegan, cuántos había), que sirve para cualquier cosa que se duplica (población, interés compuesto, bits). Los gérmenes del mapa son de la Entropía: los microbios de verdad no se ven a simple vista, y un reto lo dice.

## Arte (2026-12-06)
- **Segundo campo cultural del modo Historia**, con la misma forma que Ciencia: épocas con su célebre, mapa, retos, minijuego propio y el eco como jefe que se transforma en su obra hecha monstruo.
- **Se abre desde el principio**, junto con las luces de Ciencia (al hablar con la Custodia después del prólogo), por una luz amarilla en la glorieta al este del atrio.
- **Primera época: Van Gogh en Arlés, otoño de 1888.** La Casa Amarilla de la plaza Lamartine, la terraza del café de la Plaza del Foro, el muelle del Ródano (la arena del jefe, de noche, con faroles de gas), los trigales con girasoles y cipreses, y el puente de Langlois. Aparecen Joseph Roulin (el cartero), Paul Gauguin y Marie Ginoux. Minijuego propio: **la rueda de colores** (mezclar dos pinturas vecinas para lograr un color, y elegir el complementario, el opuesto en la rueda de 12 colores rojo-amarillo-azul). El eco se transforma en el cielo en remolino e invoca la noche estrellada.
- **Su salud mental se cuenta con cuidado:** sin detalles de la crisis de diciembre de 1888. Se dice que sufrió, que pidió ayuda y dejó que lo cuidaran, que Theo lo sostuvo y que siguió pintando; el mensaje es que pedir ayuda es de valientes.
- **Segunda época: Leonardo en Florencia, 1503** (2026-12-07). El año en que empieza la Mona Lisa y la Batalla de Anghiari. El Duomo con la cúpula de Brunelleschi (la fachada se ve lisa: en 1503 estaba sin terminar), el baptisterio donde Brunelleschi descubrió la perspectiva, el Palazzo Vecchio, el Ponte Vecchio con tiendas de carniceros (los orfebres llegaron en 1593) y el taller. Aparecen Lisa Gherardini y Salaì. Es el célebre `davinci` que ya existía; su eco quiere el mundo chato y sin sombras, y todo a medias. Minijuego propio: **la perspectiva** (marcar el punto de fuga donde se juntan las líneas, dar el alto justo a una figura lejana según su distancia al horizonte y elegir hacia dónde cae la sombra).
- **Tercera época: Miguel Ángel en Roma, 1508** (2026-12-08). El año en que empieza la bóveda de la Sixtina. La Sixtina por fuera es una caja de ladrillo con almenas; San Pedro está en obra (Bramante tiró la basílica vieja en 1506) con el obelisco todavía a su costado; en la plaza esperan los bloques de Carrara para la tumba de Julio II; el Borgo, el Castillo de Sant'Angelo y el Tíber con su puente. Aparecen Julio II, Rafael (que empieza las salas del Papa ese año), un cantero de Carrara y el muchacho que muele los colores. Pintó de pie, no acostado (lo dice su propio soneto con el dibujito al margen); el andamio salía de los muros. Minijuego propio: **el fresco** (repartir una franja en jornadas sin pasarse de las horas que aguanta el yeso, con las menos jornadas posibles, o decir cuántas hacen falta). Enseña a agrupar en orden con un límite (empaquetado voraz): sirve igual para cortar líneas de texto o cargar camiones. El eco quiere todo preso en la piedra (putti que se escapan de la bóveda, prisioneros a medio tallar); se transforma en el Gigante de mármol e invoca la creación (dos manos que casi se tocan). Célebre nuevo: `miguelangel` (legendario, defensor).

## Historia (2026-12-07)
- **Tercer campo cultural del modo Historia**, con la misma forma que Ciencia y Arte. Se abre junto con ellos, al hablar con la Custodia después del prólogo, por una luz carmesí (el rojo de la cochinilla de los tejidos andinos) en la glorieta al este del atrio.
- **Primera época: Pachacútec en el Cusco, hacia 1450.** Sacsayhuamán todavía en obra (tres murallas en zigzag, piedras sueltas y una rampa de tierra), la plaza de Huacaypata con arena del mar y el ushnu, kanchas de piedra con puertas trapezoidales y techos de ichu, los ríos Saphy y Tullumayu encauzados, el Coricancha con su franja de oro, su muro curvo y el disco de Inti, andenes en las laderas y el Qhapaq Ñan con colcas y un puesto de chasquis. Es el célebre `pachacutec` que ya existía. Aparecen Mama Anahuarque (la Coya) y vecinos genéricos (un quipucamayoc, un chasqui, una campesina), como en el Cañón del Pato.
- **Minijuego propio: el quipu** (leer el número de una cuerda, anudar un número y anudar la cuerda que suma). Enseña el valor posicional en base diez: sirve igual para Matemáticas.
- **La historia se cuenta entera:** el Tahuantinsuyo creció con alianzas y con guerras, y hubo traslados de pueblos (mitimaes); la mita era trabajo por turnos para el Estado, que a cambio guardaba comida. La conquista española (1532) se menciona como lo que vino después, sin escenas. Ni gloria ni desprecio.
- El eco quiere que el mundo dé vueltas sin parar (pachacuti al revés): quipus enredados, piedras que se sueltan de los muros. Se transforma en el puma de piedra (el Cusco tenía forma de puma, con Sacsayhuamán por cabeza) e invoca los andenes. Monstruos: Quipu enredado y Piedra de doce ángulos.
- **Segunda época: Hemiunu en Giza, hacia 2560 a. C.** (2026-12-08). El final del reinado de Keops, con la Gran Pirámide pasada la mitad: revestimiento blanco de Tura abajo, núcleo arriba y una rampa pegada a la cara sur (se muestra una de las teorías, sin afirmar cuál fue). Al este, el templo con pilares de granito y piso de basalto, la calzada, el templo del valle y el puerto; tres pirámides de reinas; al oeste, las mastabas (la de Hemiunu, más grande); al sur, la cantera, el Muro del Cuervo y el pueblo de los constructores (Heit el-Ghurab). **La Esfinge no aparece**: la hizo, probablemente, Kefrén, después. **Los constructores no eran esclavos**: cuadrillas con nombre, pagadas con pan, cerveza y carne, curadas y enterradas con honores; se dice así. Aparecen Merer (el inspector del diario de Wadi al-Jarf), una panadera y un jefe de cuadrilla de los «Amigos de Keops». Minijuego propio: **el seked** (la pendiente egipcia: palmos que avanza la cara por cada codo que sube, con 7 palmos por codo; hallar el seked, el alto o la base). Enseña razones y pendientes: sirve igual para Matemáticas, Física o dibujo técnico. El eco quiere una obra que nunca cuadre; se transforma en el piramidión de oro e invoca la Gran Pirámide, que crece hilada por hilada. La arena es la cima de la obra, con las gradas bajando alrededor. Célebre nuevo: `hemiunu` (legendario, matemáticas, defensor).
- **Tercera época: Gutenberg en Maguncia, hacia 1450** (2026-12-17). Gutenberg ya monta el taller del Hof zum Humbrecht con el dinero de Johann Fust; la Biblia de 42 líneas saldrá hacia 1455. La ciudad del arzobispo: el Dom de arenisca roja (con las puertas de bronce de Willigis), la plaza del mercado, casas de entramado, un convento con su scriptorium, las viñas con su lagar (de ahí salió la idea de la prensa), la muralla y el Rin con barcos y molinos flotantes. Aparecen Fust (prestamista; en 1455 le ganará el juicio y se quedará con buena parte del taller), Peter Schöffer (el ayudante que dibuja las letras), un monje copista y una vinatera. **Gutenberg no fue el primero en imprimir con tipos móviles** (Bi Sheng en China hacia 1040, el Jikji en Corea en 1377) y se dice así: lo suyo fue juntarlo todo, rápido y barato. **Tampoco se hizo rico.** Minijuego propio: **la caja de tipos** (la cara de cada letra está al revés: la forma se compone de derecha a izquierda y la b se confunde con la d, la p con la q; componer la forma o leer la que dejó el cajista). Enseña simetría de espejo: sirve igual para geometría, dibujo o química. El eco quiere que los libros vuelvan a ser de unos pocos: dio vuelta la cara de las letras para que todo salga en espejo. Se transforma en la prensa viva e invoca la imprenta (la invocación que ya tenía su célebre). La arena es el taller, con la caja de tipos, dos prensas y pliegos secándose. El célebre `gutenberg` ya existía (roster3): se le suman su reliquia (el punzón) y sus vínculos.
- **Cuarta época: Cleopatra en Alejandría, 48 a. C.** (2026-12-20). Cleopatra, con 21 años y echada del trono por su hermano Ptolomeo XIII, entra al palacio donde está Julio César dentro de un saco de ropa de cama que carga Apolodoro el siciliano (así lo cuenta Plutarco; **lo de la alfombra se dice que es invento posterior**). La ciudad griega y egipcia: el Faro y el Heptastadio, el Gran Puerto, el palacio del cabo Lochias, el Museo con la Biblioteca, la vía Canópica, el Serapeo y el lago Mareotis con sus papiros. Aparecen César (encerrado en el barrio real, quema las naves del puerto), Sosígenes (el astrónomo del Museo que en 46 a. C. ayudará a hacer el calendario juliano), Apolodoro y una papirera. **El incendio de 48 a. C. quemó barcos, depósitos y muchos libros, pero la Biblioteca fue decayendo durante siglos**, y se dice así. La muerte por áspid se cuenta como tradición, sin certeza. Minijuego propio: **El calendario** (el año egipcio de 365 días se atrasa un día cada 4 años; hallar el atraso, los años o los días de varios años julianos), que sirve para ciclos y restos en cualquier campo. El eco quiere que el tiempo no avance para que Egipto no pase nunca a Roma: revolvió el calendario. Se transforma en el Ureo (la cobra real de la corona) e invoca el Faro. Monstruos: Rollo en llamas y Cocodrilo del canal. Cleopatra, que ya estaba en el roster con su invocación, suma su reliquia (la moneda con su retrato) y sus vínculos.
- **Quinta época: Nezahualcóyotl en Tenochtitlan, hacia 1450** (2026-12-21). Se eligió Nezahualcóyotl (ya estaba en el roster con su invocación del acueducto) y no Moctezuma II ni Ahuízotl, así que la época es **hacia 1450 y no 1500**: tras la inundación de 1449, Moctezuma Ilhuicamina le pide ayuda y él dirige el albarradón, el dique de unos 16 km que separa el agua salada del lago de Texcoco de la dulce que rodea Tenochtitlan. Mapa: la isla con sus calzadas, el recinto sagrado con el Templo Mayor (templos de Tláloc y Huitzilopochtli), el coatepantli y el juego de pelota, las casas de Moctezuma, el tianguis, el canal con canoas, las chinampas y el albarradón. Aparecen Moctezuma Ilhuicamina, un tlacuilo, una chinampera y un pochteca. **No se muestran sacrificios**: se habla de los templos y de sus dioses. Las fechas mexicas varían según las fuentes y se dice «hacia». Minijuego propio: **El tributo** (contar en base 20 con los signos de las listas de tributo: punto 1, bandera 20, pluma 400, bolsa 8000; leer, pagar con la menor cantidad de signos o juntar el tributo de varios pueblos), que sirve para cualquier base (binario, hexadecimal). El eco entiende al revés su verso «no para siempre en la tierra»: si nada dura, que nada valga, y abre la compuerta para que el agua salada se lleve la ciudad. Se transforma en la serpiente del lago (una cabeza de piedra del Templo Mayor con cuerpo de agua) e invoca el acueducto. Monstruos: Costra de salitre y Ahuízotl (el animal del agua de las historias del lago). Nezahualcóyotl suma su reliquia (el huéhuetl) y sus vínculos.

- **París con edificios de época** (2026-12-05): las manzanas de la calle Lhomond son edificios estilo Haussmann (piedra, balcones de hierro, mansarda de pizarra), como las casas del Oeste en Colorado.
- **La radiación se menciona con cuidado:** en 1898 no se sabía que era peligrosa. Curie cuenta, sin dramatizar, que su salud lo pagó y que sus cuadernos todavía brillan, y lo deja como lección de seguridad (tiempo, distancia y blindaje).

## Dos modos: Universidad e Historia (2026-12-04)
- El juego se divide en dos modos que se eligen en el título: **Universidad** (la ULS, los cursos de programación y las tecnologías) e **Historia** (el Archivo, el prólogo y las épocas de los campos culturales, empezando por Ciencia). Por ahora es un solo juego, pero todo se arma para poder separarlo en dos más adelante.
- Cada modo tiene su propia partida guardada; no se comparte nada (ni cartas, ni nivel, ni célebres). La Universidad conserva la llave de guardado de siempre.
- Cada campo pertenece a un solo modo (`data/modos.ts`); `comun` va en los dos. Ninguna salida cruza de un modo al otro y las misiones de un modo no aparecen en el otro (validate lo revisa).
- El prólogo (la caverna, Grecia, Bagdad) es de Historia. La partida de Historia empieza en el Archivo: la luz de tu computadora te trae.
- Universidad: la computadora vieja del laboratorio ya no abre el Archivo; es la terminal de invocación de la universidad, solo con célebres de la computación y las matemáticas (Turing, Lovelace, Hopper, Hamilton, Pitágoras, Hipatia…). Las fichas de los exámenes sirven ahí. Épico se abre con el primer examen final; legendario, con LP1.
- Universidad: la Definitiva se gana al aprobar el primer examen final (antes salía de romper el Bucle del Archivo).
- Historia: la Sala de los Ecos invoca a todos los célebres, como antes.

## Célebres del mundo, áreas nuevas e inventos (2026-12-05)
- **Más global:** célebres de todo el mundo (África, Asia, Medio Oriente, Mesoamérica), no solo de Europa, EE. UU. y Perú. Esta tanda: Ibn Sina, Carrión, Rumi, Hildegarda de Bingen, Jesse Owens, Pelé, Mansa Musa, Zheng He, Nezahualcóyotl, Ramanujan, Wangari Maathai, Gutenberg y Martin Cooper.
- **Cuatro áreas nuevas:** Medicina, Deporte, Economía y comercio, y Fe y espiritualidad. El ciclo queda de once: Ciencia → Medicina → Deporte → Poder → Arte → Tecnología → Exploración → Economía → Filosofía → Fe → Matemáticas → Ciencia. Deporte pega físico, como Poder. Pasteur pasa a Medicina; las carreras de empresa y negocios, a Economía.
- **Fe con respeto:** figuras religiosas históricas y humanas (místicos, poetas, abadesas), nunca fundadores ni figuras sagradas de una religión. Su eco no se burla de la fe.
- **Inventos y descubrimientos:** los que tienen autor son célebres normales (el celular con Martin Cooper, la imprenta con Gutenberg). Los que no tienen autor (el fuego, la rueda, la escritura, la agricultura) son **célebres anónimos**: alguien de su época, con un modelo acorde y un nombre que no lo delata («La que guardó la llama», «Quien hizo girar el barro», «El que contó con cuñas», «La que esperó la cosecha»). Se invocan y se recluta su eco como cualquier célebre.
- La terminal de la Universidad suma a Martin Cooper y a Ramanujan.

