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

## Etapa 1b: Prototipo de acción ✅ (2026-12-01)
- [x] Movimiento libre del protagonista (teclado, ratón y joystick táctil) y cámara que sigue
- [x] Combate en tiempo real en el mapa: ataque en combo, esquiva, habilidades con recarga, Definitiva
- [x] Enemigos con IA en tiempo real: persiguen, anuncian el golpe, atacan a distancia; botín y EXP
- [x] Monstruos de saber con modelos nuevos (Error de sintaxis, Null, Bucle Infinito)
- [x] Jefe en arena temática, con fases, examen y Trazado en vivo
- [x] Mapa más grande con misiones y marcador, secretos y estudiantes que pasean
- [x] Controles y HUD pensados para el celular

## Etapa 2: Modelo del conocimiento ✅ (2026-12-01)
- [x] Datos genéricos: `Campo`, `Concepto` (→ habilidad), `Reto` (pregunta), `Célebre`, `Reliquia`, `Lugar`, `Clase`, `Rareza`
- [x] Motor de retos (tipos de pregunta, banco por campo, dificultad) y su UI
- [x] Retos dentro del combate (crítico, ultimate, fases de jefe)
- [x] La Enciclopedia (registro de conceptos, célebres, reliquias y lugares)

## Etapa 3: Prólogo «La Chispa»
- [x] Combate híbrido: mazo armado fuera de combate, mano de 3 cartas que se recarga
- [x] QTE al lanzar especiales (ritmo, secuencia, ligado al concepto), cómodos en celular
- [x] La Entropía: su aspecto, sus monstruos y cómo corrompe cada época
- [x] La caverna (el plan): la Pintora, tres pinturas para ordenar, Revoltijos y Polvo del olvido, jefe Revoltijo Mayor
- [x] Grecia con Aristóteles (condicional): el Liceo, tres argumentos para enderezar, Falacias y Contradicciones, jefa Esfinge revuelta
- [x] Bagdad con Al-Juarismi (bucle): la Casa de la Sabiduría, tres cuentas sin fin, Ábacos sin fin y Números romanos, jefa Noria revuelta
- [ ] Lovelace (bloques): mapa corto, misión, maestra y jefe
- [ ] Tutorial integrado en las primeras épocas

## Etapa 3b: La ULS primero (primer día) y modelos
- [x] Galería de modelos (`?galeria`): personajes, monstruos, jefes, objetos y escenario
- [x] Galería con formas y fases de cada personaje, miniaturas, filtros y teclado; célebres rediseñados con peinados y ropa de época
- [x] Simulación con semilla fija (`npm run simulate -- 60 <semilla>`): mismo código, mismo resultado
- [x] Estilo vóxel con contorno negro (personajes, monstruos, objetos y props)
- [ ] Rediseñar los modelos que se marquen al revisar la galería (hechos: Bug de sintaxis como escarabajo, guanaco del Revoltijo Mayor, cabeza del Bucle Infinito; objetos en la mano de profes y compañeros)
- [x] Elegir carrera al empezar (carreras = razas; solo Software con contenido)
- [x] Malla de Software como datos, con el ataque firma de cada curso de carrera
- [x] Primer día en la ULS: ingreso y fachada, plaza en terrazas y capilla, patio con graderías y anillo, aula y laboratorio
- [x] Compañeros inventados (Prompt y su IA, Mancuerna, Pixel, Excel) y profesores de primer ciclo con apodo provisional
- [x] El laboratorio abre el Archivo: el prólogo histórico empieza desde la ULS
- [x] Campus fiel al terreno (Av. Alfonso Ugarte 517) y a los renders: pabellón principal con lamas y logo, atrio de aletas, oficinas, patio con café, anillo, espejo de agua y gradería curva, plaza en terrazas entre el muro de enredaderas y el pabellón de aulas, capilla con pórtico y campanario
- [x] Edificios con pisos: escaleras entre pisos, corte de los pisos de arriba (como maqueta), aula en el 2.º piso, laboratorio en el 3.º y biblioteca con balcón al patio
- [x] Jugabilidad: entrar a puertas de una casilla sin engancharse, búfer de golpe y esquiva, cámara que se adelanta al caminar
- [ ] Revisar el campus con fotos reales (cuando lleguen) y ajustar proporciones

## Etapa 3c: Célebres (tipos, rarezas, reclutar) y vitrina
- [x] Vitrina de modelos con aprobación (galería → Vitrina; se guarda en `docs/aprobaciones.json` con `npm run dev`)
- [x] Tipos de célebre: área con ventajas en ciclo (7 áreas) y rol de combate (atacante, tirador, defensor, apoyo)
- [x] Rareza por impacto histórico (Raro, Épico, Legendario, Mito) y estrellas por repetidos
- [x] Primer grupo: 28 célebres reclutables y 2 antagonistas históricos (Hitler, Stalin), con modelo, habilidades y frases
- [x] Sala de los Ecos (Archivo): un espejo por célebre, duelo contra su eco corrompido para liberarlo
- [x] Invocación con fichas (se ganan jugando: jefes, misiones, ecos)
- [x] Un célebre te acompaña y pelea según su rol; da un aura de stats
- [x] Ataque especial característico y propio de cada jefe (lenguaje de especiales: lluvia, anillos, rayos que giran, embestidas, clones, tiempo lento, atracción, figuras en el suelo, armadura, secuaces)
- [x] Fases que cambian a los grandes (Legendarios, Mitos, antagonistas y jefes del prólogo): transformación, armadura y arena peligrosa
- [x] Segundo grupo: 27 célebres de computación moderna, ciencia y arte clásicos, y Perú y Latinoamérica
- [ ] Revisar en la vitrina y rediseñar lo que se marque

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
- [x] Reliquias con efectos (3 puestas a la vez), tiendas (cafetería de la ULS y el Librero del Archivo), mejoras permanentes por niveles, consumibles en plena pelea (G)
- [x] Vínculos con los célebres (5 niveles, charlas, ataque combinado «Sintonía» con R)
- [x] Mundo vivo: reloj del juego (4 franjas, un día ≈ 20 min de exploración), luz según la hora, compañeros que cambian de lugar (almuerzo en la cafetería), noche rara (bugs, la Sombra de estática, la computadora vieja, Don Linterna) y examen sorpresa; descansar en la gradería o con el vigilante
- [ ] Más eventos del mundo vivo: feria en el patio, almuerzo con retos de sobremesa
- [x] Minijuegos: duelo de preguntas (contra Excel), reparar u ordenar (Profe Punto y Coma), pesca de bugs (Pixel); en las peleas, como fase del jefe (Bucle Infinito) o paso de especial. Temas de Fundamentos ampliados (cin/cout, do-while, referencia, matrices, string, búsqueda, ordenamiento, punteros, new/delete, struct, archivos)
- [ ] Escaleras de jefes: desafíos por área (una escalera por área de célebres; vencerla da una reliquia o un célebre de esa área)
- [ ] Vínculos con compañeros de la ULS (cuando lleguen los apodos)
- [ ] Balance con `simulate` (reliquias y mejoras incluidas)

## Etapa 6b: Tecnologías y cursos de la malla
- [x] Sistema: cada tecnología es un campo chico con su zona, conceptos, retos (en su lenguaje), enemigos y jefe; su espíritu se recluta y sube como un célebre (pestaña «Tecnologías»; el vínculo es su **maestría**, de Novato a Maestro, y sube también acertando sus retos). Resaltado de código por lenguaje y `npm run validate:py`
- [x] Python: la Isla Python (Pip, la terminal, las ruinas del Zen, IndentationError, NoneType, KeyError y la Pitón 2.7), 12 conceptos y 41 retos; se entra por una computadora del laboratorio (después de la clase de la Profe Binaria)
- [x] Git y terminal: el Árbol de las Ramas (main, login y arreglo; Commitín, Remota, la consola, Archivo sin seguimiento, HEAD desacoplado, Commit «asdf» y el Conflicto de Merge con fase de terminal), 11 conceptos (terminal, básico, ramas y merge, remoto y GitHub, deshacer) y 36 retos, con el equivalente de Windows. Minijuego nuevo: **la terminal** (misiones que se cumplen escribiendo comandos; pista a los 2 errores, solución al 3.º)
- [x] Web: la Ciudad de las Etiquetas (barrios HTML, CSS y JavaScript; Maqueta; jefes El Div Infinito, El !important y El Callback Infinito, que se liberan en orden), tres espíritus hermanos (HTML, CSS y JavaScript, cada uno con su maestría), 15 conceptos y 55 retos. Minijuego nuevo: **vista previa** (escribes o eliges el HTML o CSS que falta y la página cambia en vivo; se gana si se ve igual a la meta, comparando estilos calculados). `npm run validate:js`. Los jefes ahora esperan en su arena y se presentan al acercarte
- [x] Java (el de Lenguaje de Programación II): el Café de Java (Granito el barista, Doña Herencia, el menú en UML, NullPointerException, ArrayIndexOutOfBounds, ClassCastException y la Clase Dios en la cocina-JVM), 13 conceptos (lo básico, clases y objetos, herencia y polimorfismo) y 51 retos. Minijuego nuevo: **armar la clase** (del diagrama UML al código, hueco por hueco). `npm run validate:java` ejecuta los programas y compila las clases con `java Main.java` (sin .class ni .exe)
- [x] Cursos de carrera de los ciclos 2 y 3, en los pisos 4.º y 5.º del pabellón de aulas: Informática (Profe Reinicio), Lenguaje de Programación I (Profe Puntero), Introducción a la Ingeniería de Software (Profe Cascada), Lenguaje de Programación II (Profe Instancia), Fundamentos de Diseño de Software (Profe Diagrama) y Matemática Discreta (Profe Tautología). Cada uno: clase con retos y examen final contra el profe (con su fase de minijuego); al aprobar se aprende su ataque firma. 24 conceptos nuevos y 68 retos. Misión «Segundo y tercer ciclo»
- [x] Ciclo 4 en el 6.º piso: Estructura de Datos (Profe Pila), Análisis y Diseño de Algoritmos (Profe Big O) y Teoría de la Computación (Profe Cinta), 18 conceptos y 49 retos. Minijuegos nuevos: **estructuras** (llegan operaciones; en cada «sacar» tocas el que sale: pila, cola, bicola y cola de prioridad) y **autómata** (¿acepta o rechaza la palabra?, con el recorrido animado; o completar la flecha que falta). Misión «Cuarto ciclo»
- [x] Ciclo 5 en los pisos 7.º y 8.º: Sistemas Operativos (Profe Kernel), Base de Datos I (Profe Llave), Compiladores (Profe Token), Métodos de Software (Profe Sprint) y Requisitos y métodos formales (Profe Contrato), 30 conceptos y 58 retos. Minijuegos nuevos: **planificador** (FIFO, SJF y round robin: eliges qué proceso entra a la CPU y se arma el Gantt) y **entidad-relación** (eliges la cardinalidad de cada relación). Compiladores usa el autómata como analizador léxico. Misión «Quinto ciclo»
- [x] Ciclo 6 en los pisos 8.º y 9.º: Redes y Comunicaciones (Profe Ping), Base de Datos II (Profe Join), Evaluación de Procesos de Software (Profe Madurez) y Arquitectura de Software (Profe Monolito), 24 conceptos y 44 retos. Minijuegos nuevos: **la consulta** (completas una consulta SQL que se ejecuta de verdad sobre las tablas; vale cualquiera que dé el resultado buscado) y **las capas** (llegan piezas y cada una va a su capa: TCP/IP, tres capas, MVC, cliente-servidor). Misión «Sexto ciclo»
- [x] Los ocho cursos de ciencias en el 3.er y 4.º piso del pabellón principal (el «tercer piso en remodelación» de la biblioteca): Álgebra y Geometría (Profe Hipotenusa), Cálculo I (Profe Límite), Álgebra Lineal (Profe Matriz), Cálculo II (Profe Integral), Ecuaciones Diferenciales (Profe Diferencial), Álgebra Abstracta (Profe Grupo), Métodos Numéricos (Profe Redondeo) y Estadística y Probabilidades (Profe Campana). 41 conceptos y 77 retos; minijuegos de siempre (duelo y las capas, que sirve para clasificar). Misión «Las ciencias de la carrera»
- [ ] Más cursos de la malla: ciclos 7 en adelante

## Etapa 7: Primer campo cultural, Ciencia
- [x] Dividir el juego en dos modos (Universidad e Historia), pensando en separarlos en dos juegos más adelante
- [x] Decidir qué mecánicas se adaptan y cuáles se eliminan (DECISIONES: «Ciencia, primer campo cultural»)
- [x] Campo `ciencia` con su portal en el Archivo (luz azul del atrio, se abre tras Bagdad)
- [x] Newton, 1666: Woolsthorpe (casa de piedra, granero, huerto), tres experimentos, minijuego de trayectoria, eco de Newton que se transforma en la Gran Manzana (5 conceptos, 23 retos, 7 de trayectoria)
- [x] Curie, 1898: la calle Lhomond, el patio y el cobertizo de París, tres pruebas, minijuego de balancear la ecuación, eco de Curie que se transforma en un átomo inestable (5 conceptos, 30 retos, 11 de ecuación)
- [x] Darwin, 1835: tres islas de las Galápagos (San Cristóbal, Floreana y Santiago) unidas por bancos de arena, FitzRoy y el Beagle anclado, tres observaciones, minijuego del pico justo, eco de Darwin que se transforma en un pinzón quimera en el cráter (5 conceptos, 22 retos, 6 del pico)
- [x] Célebres del mundo entero (13 nuevos), cuatro áreas nuevas (Medicina, Deporte, Economía, Fe: ciclo de once) e inventos sin autor como célebres anónimos (el fuego, la rueda, la escritura, la agricultura)
- [x] Tesla, 1899: el pueblo de Colorado Springs (casas de tablas con fachada falsa), la pradera y el laboratorio con su torre y su mástil, tres pruebas, minijuego de cerrar el circuito, eco de Tesla que se transforma en la bobina viviente (5 conceptos, 23 retos, 7 de circuito)
- [x] Einstein, 1905: el casco antiguo de Berna (la Kramgasse con arcadas, la Torre del Reloj, la estación con su tren y la oficina de patentes), Besso y Mileva Marić, tres pruebas, minijuego de relojes y trenes, eco de Einstein que se transforma en la locomotora de luz (5 conceptos, 22 retos, 8 de relojes)
- [x] París con edificios de época: piedra crema, balcones de hierro y techos de pizarra con buhardillas (43 edificios)
- [x] Invocaciones: en su última fase, el eco llama a lo que su célebre descubrió o creó, enorme sobre la arena (diez: el agujero negro de Einstein, el Sol de Galileo, la Luna que cae de Newton, el brillo del radio de Curie, la torre de Wardenclyffe de Tesla, el árbol de la vida de Darwin, la máquina voladora de Leonardo, la máquina analítica de Lovelace, la Bombe de Turing y la primera hoguera)
- [x] Galileo, 1609: Padua (la calle del Bo con pórticos, el canal, la universidad con su torre y la casa de Galileo con su huerto y su altana), Mazzoleni y Cremonini, tres pruebas, minijuego de las lunas de Júpiter, eco de Galileo que se transforma en Júpiter vivo e invoca al Sol (5 conceptos, 21 retos, 8 de lunas)
- [x] Invocaciones para todos los Legendarios (27 más): la flauta mágica de Mozart, la Novena, el Globo de Shakespeare, la noche estrellada, los sólidos de Platón, el Arco de Triunfo, los andenes de Pachacútec, la rueca de Gandhi, el Huáscar de Grau, el cóndor de Túpac Amaru II, la espada de Bolívar, el primer bug de Hopper, la red de Berners-Lee, el Apolo 11 de Hamilton, el reloj del fin de Oppenheimer, la imprenta, la rueda, el zigurat, la cosecha, los microbios de Pasteur, el Canon de Ibn Sina, el oro de Mansa Musa, la flota de Zheng He, las medallas de Owens, el balón de Pelé; sobrias para Hitler (las sombras de la guerra) y Stalin (el invierno del miedo)
- [x] Invocaciones de los Épicos (30): la bombilla de Edison, la máquina diferencial, el pingüino de Torvalds, el teléfono táctil de Jobs, la computadora de Gates, la C de Ritchie, el C++ de Stroustrup, el primer celular, el astrolabio de Hipatia, el diagrama de Feynman, el punto azul de Sagan, el triángulo de Pitágoras, el colibrí de Nazca, el infinito de Ramanujan, el bosque de Maathai, la corona de flores de Frida, la guitarra de Chabuca, los molinos de Cervantes, los heraldos negros de Vallejo, el quipu de Garcilaso, la máquina de escribir de Vargas Llosa, el Faro de Alejandría, el Illimani de Bartolina Sisa, las preguntas de Sócrates, las tablillas de Confucio, el acueducto de Nezahualcóyotl, el avión de Earhart, el Polo Sur, el derviche de Rumi y la visión de Hildegarda
- [x] Invocaciones de los Raros (7): el motor de Paulet, el Cañón del Pato de Antúnez de Mayolo, la Fotografía 51 de Rosalind Franklin, el salto de frecuencia de Hedy Lamarr, los guisantes de Mendel, las cabezas clavas de Tello y las titiras de Carrión. Ya tienen invocación todos los ecos de Legendarios, Épicos y Raros (74)
- [x] Pulido: validate entiende cuándo dos cosas en la misma casilla nunca aparecen juntas (el profe y su examen final), y quedó sin avisos; los 111 mapas cargan sin errores de consola; sin los avisos de Three.js (Timer en vez de Clock, sombras PCF) ni el del import de minijuegos
- [x] Antúnez de Mayolo, 1913: el Cañón del Pato (el estrecho con la catarata y la bocatoma, el pueblo de Huallanca, el campamento con su teodolito, dos puentes colgantes y las chacras con su acequia), el arriero y la comunera, tres pruebas (el caudal, la caída y la turbina), minijuego Agua y energía, eco de Antúnez que se transforma en el huaico vivo e invoca la central del Cañón del Pato (5 conceptos, 22 retos, 8 de agua)
- [x] Mendel, 1865: Brünn (la basílica gótica y el convento de Santo Tomás, el huerto de guisantes con sus varas y bolsitas, los frutales con las colmenas, el Mercado de la Col y la Escuela Real), el abad Napp, la verdulera y un alumno, tres pruebas (el polen, las semillas y la cuenta), minijuego El cuadro de los cruces, eco de Mendel en el salón de la Escuela Real que se transforma en la enredadera e invoca los guisantes (5 conceptos, 24 retos, 10 de cruces). Se corrigió el grito de su invocación: tres amarillas por cada verde
- [x] Pasteur, 1885: París otra vez, la montaña de Santa Genoveva (el jardín del Luxemburgo con su estanque, el Panteón con su cúpula, la rue d'Ulm, la cuesta del mercado de la rue Mouffetard y la Escuela Normal Superior con su patio, las jaulas y el pabellón del laboratorio), Marie Pasteur, Émile Roux, Joseph Meister, una lechera y un alumno de la Normal, tres pruebas (el cuello de cisne, la leche y la vacuna), minijuego El cultivo, eco de Pasteur en su laboratorio que se transforma en el bacilo gigante e invoca los microbios (5 conceptos, 30 retos, 13 de cultivo). Su luz, rosada, está en el atrio
- [x] Tello, 1919: Chavín de Huántar (el pueblo con su iglesia y su plaza, el río Huachecsa con dos puentes de lajas, el templo antiguo en U con sus cabezas clavas y la plaza circular, el Castillo con la Portada de las Falcónidas, la plaza mayor hundida, el campamento de Tello con el obelisco y el corte de la excavación, las chacras y el Mosna), un estudiante de San Marcos, un arriero, una tejedora y un niño del pueblo, tres pruebas (el templo, las piedras talladas y la raíz), minijuego El corte, eco de Tello en la galería del Lanzón que se transforma en el Lanzón e invoca las cabezas clavas (6 conceptos, 39 retos, 17 de corte). Tello suma su reliquia, la cabeza clava, y sus vínculos. Su luz, ocre, está en el atrio de la Ciencia
- [ ] Más épocas y célebres de Ciencia, reliquias y banco de retos

## Etapa 8 en adelante: más campos
- [x] Arte, primera época: Van Gogh en Arlés, 1888 (la Casa Amarilla, la terraza del café de noche, las calles, el muelle del Ródano, los trigales con girasoles y cipreses, el puente de Langlois), Roulin, Gauguin y Marie Ginoux, tres pruebas (la paleta, la noche y la pincelada), minijuego La rueda de colores, eco de Van Gogh que se transforma en el cielo en remolino e invoca la noche estrellada (5 conceptos, 23 retos, 10 de color). Se abre junto con Ciencia, por una luz amarilla en la glorieta al este del atrio
- [x] Arte, segunda época: Leonardo en Florencia, 1503 (el Duomo con la cúpula de Brunelleschi y el baptisterio, el taller, la Plaza de la Señoría con el Palazzo Vecchio, el Arno con el Ponte Vecchio y la otra orilla con cipreses), Lisa Gherardini, Salaì y un carnicero del puente, tres pruebas (las proporciones, el sfumato y el cuaderno), minijuego La perspectiva, eco de Leonardo en el Salón de los Quinientos que se transforma en la máquina voladora e invoca su vuelo (5 conceptos, 25 retos, 10 de perspectiva). Su luz, color sanguina, está en la glorieta del Arte
- [x] Arte, tercera época: Miguel Ángel en Roma, 1508 (la Capilla Sixtina, San Pedro en obra con el obelisco, la plaza con los bloques de Carrara, el palacio del Papa, el Borgo, el Castillo de Sant'Angelo y el Tíber), Julio II, Rafael, un cantero de Carrara y el muchacho de los colores, tres pruebas (el mármol, el dibujo y la bóveda), minijuego El fresco, eco de Miguel Ángel en la Capilla Sixtina que se transforma en el Gigante de mármol e invoca la creación (5 conceptos, 25 retos, 10 de fresco). Su luz, blanca como el mármol, está en la glorieta del Arte
- [x] Arte, cuarta época: Beethoven en Viena, 1808, en invierno (la ciudad vieja con el Graben, la columna de la peste, la casa de la condesa Erdődy y la catedral de San Esteban con su techo en zigzag; la muralla con la puerta de Carintia; el glacis nevado con el puesto de castañas y un café; el Theater an der Wien junto al río Wien y los barrios del otro lado), Ferdinand Ries, la condesa Erdődy, un copista, una castañera y un músico de la orquesta, tres pruebas (las figuras, la orquesta y la Quinta), minijuego El compás, eco de Beethoven en la sala del teatro que se transforma en el Pianoforte e invoca la Novena (5 conceptos, 30 retos, 15 de compás). Beethoven suma su reliquia, la trompetilla, y sus vínculos. Su luz, color bronce, está en la glorieta del Arte
- [x] Arte, quinta época: Shakespeare en Londres, 1599 (la City con la vieja San Pablo sin aguja y sus calles de casas de entramado; el Támesis con botes y el Puente de Londres con casas encima; Bankside con el Globo, el Rose, una posada, la iglesia de San Salvador y Southwark), Richard Burbage, un aprendiz que hace los papeles de mujer, el apuntador, un barquero y una avellanera, tres pruebas (el teatro, las obras y las palabras), minijuego El reparto, eco de Shakespeare dentro del Globo que se transforma en la O de madera e invoca el Globo (5 conceptos, 30 retos, 13 de reparto). Shakespeare suma su reliquia, la pluma, y sus vínculos. Su luz, lila, está en la glorieta del Arte
- [x] Arte, sexta época: Cervantes en Madrid, enero de 1605 (el Alcázar sobre el Manzanares; la calle Mayor hasta la Puerta del Sol con su fuente y la iglesia del Buen Suceso; la plaza del Arrabal con el mercado; la calle de Atocha con la imprenta de Juan de la Cuesta; el corral del Príncipe y el camino de Toledo), Juan de la Cuesta, Francisco de Robles, una cómica, un aguador, tres pruebas (el libro, el teatro y el autor), minijuego El verso, eco de Cervantes en los campos de La Mancha que se transforma en el gigante de los molinos e invoca los molinos (5 conceptos, 32 retos, 16 de verso). Cervantes suma su reliquia, el yelmo de Mambrino, y sus vínculos. Su luz, dorada, está en la glorieta del Arte
- [x] Arte, séptima época: Mozart en Praga, 28 de octubre de 1787, la víspera del estreno de Don Giovanni (el Castillo con San Vito a medio hacer, Malá Strana con San Nicolás, el Puente de Piedra con sus estatuas y sus dos torres, la Plaza de la Ciudad Vieja con Týn y el reloj astronómico, el Mercado del Carbón con la posada de los Tres Leones de Oro, el Mercado de la Fruta con el Teatro Nostitz y las viñas de Smíchov), Constanze, Domenico Guardasoni, Josepha Dušek, Luigi Bassi y un arpista, tres pruebas (la ópera, la música de la ciudad y el compositor), minijuego El acorde, eco de Mozart en el jardín de la Bertramka que se transforma en el Comendador de piedra e invoca La flauta mágica (5 conceptos, 35 retos, 17 de acorde). Mozart suma sus vínculos. Su luz, plateada, está en la glorieta del Arte
- [x] Arte, octava época: Frida Kahlo en Coyoacán, octubre de 1938, antes de su primera exposición en Nueva York (las calles empedradas de Londres y Allende, la Casa Azul con su patio y el estudio, casonas de colores, el jardín con el kiosco, la parroquia de San Juan Bautista y el mercado con sus puestos y nopales). Guillermo Kahlo, Cristina Kahlo, Diego Rivera, una frutera y un cartonero; tres pruebas (el autorretrato, el arte popular y los murales) y la carta Espejo. Minijuego nuevo, El papel picado: completar la otra mitad de un dibujo en espejo (eje vertical, horizontal o los dos), marcar los ejes de simetría de una figura (incluidas las diagonales y figuras sin ejes) y elegir cómo queda un papel doblado y recortado al abrirlo. El eco, en el jardín de la Casa Azul, se transforma en el espejo del dosel e invoca la corona de flores. Monstruos: Judas de cartón, Calavera de azúcar y el Espejo del dosel. Reliquia: el collar de jade. Luz rosa mexicano en la glorieta, en (26,12)
- [ ] Más épocas de Arte
- [x] Historia, primera época: Pachacútec en el Cusco, hacia 1450 (Sacsayhuamán en construcción, la plaza de Huacaypata con su ushnu, las kanchas de piedra con techos de paja, los ríos Saphy y Tullumayu, el Coricancha con su franja de oro y su muro curvo, los andenes y el Qhapaq Ñan con sus colcas), Mama Anahuarque, un quipucamayoc, un chasqui y una campesina, tres pruebas (los andenes, la piedra y los caminos), minijuego El quipu, eco de Pachacútec en la explanada de Sacsayhuamán que se transforma en el puma de piedra e invoca los andenes (5 conceptos, 25 retos, 10 de quipu). Se abre junto con Ciencia y Arte, por una luz carmesí en la glorieta del Arte
- [x] Historia, segunda época: Hemiunu en Giza, hacia 2560 a. C. (la Gran Pirámide en obra con su rampa, el templo y la calzada, las pirámides de las reinas, las mastabas, la cantera, el Muro del Cuervo, el pueblo de los constructores con su panadería, el puerto y el Nilo con sus barcas), Merer, una panadera y un jefe de cuadrilla, tres pruebas (la cantera, el río y las estrellas), minijuego El seked, eco de Hemiunu en la cima de la pirámide que se transforma en el piramidión de oro e invoca la Gran Pirámide (5 conceptos, 27 retos, 12 de seked). Su luz, turquesa como la loza egipcia, está en la glorieta del Arte
- [x] Historia, tercera época: Gutenberg en Maguncia, hacia 1450 (el Dom de arenisca roja, la plaza del mercado con su pozo, las casas de entramado, el taller del Hof zum Humbrecht con su fragua, el convento de los copistas, las viñas con el lagar, la muralla y el Rin con sus barcos y sus molinos flotantes), Johann Fust, Peter Schöffer, un monje copista y una vinatera, tres pruebas (la fundición, el lagar y los copistas), minijuego La caja de tipos, eco de Gutenberg en su taller que se transforma en la prensa viva e invoca la imprenta (5 conceptos, 28 retos, 13 de tipos). Su luz, azul como las iniciales pintadas a mano, está en la glorieta del Arte
- [x] Historia, cuarta época: Cleopatra en Alejandría, 48 a. C. (el Faro en la isla de Faros y el Heptastadio, el Gran Puerto con las naves de César, el palacio del cabo Lochias con sus esfinges, el Museo con la Biblioteca, la vía Canópica con sus columnas, el Serapeo y el lago Mareotis con sus papiros), Julio César, Sosígenes, Apolodoro el siciliano y una papirera, tres pruebas (el Faro, la Biblioteca y las tres escrituras), minijuego El calendario, eco de Cleopatra en la sala del trono que se transforma en el Ureo e invoca el Faro (5 conceptos, 28 retos, 13 de calendario). Su luz, anaranjada como el fuego del Faro, está en la glorieta del Arte
- [x] Historia, quinta época: Nezahualcóyotl en Tenochtitlan, hacia 1450 (la isla en el lago con sus calzadas, el recinto sagrado con el Templo Mayor, el coatepantli y el juego de pelota, las casas de Moctezuma, el tianguis, el canal con canoas, las chinampas con sus ahuejotes y, al este, el albarradón), Moctezuma Ilhuicamina, un tlacuilo, una chinampera y un pochteca, tres pruebas (las chinampas, el Templo Mayor y el albarradón), minijuego El tributo, eco de Nezahualcóyotl en la compuerta del albarradón que se transforma en la serpiente del lago e invoca el acueducto (5 conceptos, 29 retos, 14 de tributo). Su luz, verde jade, está en la glorieta del Arte
- [x] Historia, sexta época: Túpac Amaru II en Tinta, 1780, un mes antes de la rebelión (el pueblo con la iglesia, la casona del corregidor con su balcón de cajón, la plaza con su fuente y la feria; el Camino Real del Cusco a Potosí; el obraje con sus telares, el tambo, el corral de pirca con la recua y mulas cargadas, las chacras y el Vilcanota con un puente de lajas). Micaela Bastidas, su hijo Fernando, un mitayo que volvió de Potosí, una tejedora del obraje y un arriero; tres pruebas (la mita, el reparto y el cacique) y la carta La recua. Minijuego nuevo, La recua: cuántas mulas (dividir redondeando hacia arriba), cuántas jornadas (con descansos) y el camino más corto en un grafo de pueblos. El eco, en el abra de La Raya, se transforma en el Cerro Rico de Potosí e invoca el vuelo del cóndor. Monstruos: Fardo del reparto, Vara del corregidor y Cerro Rico. Reliquia: el estribo de plata. Luz roja oscura en la glorieta, en (25,12)
- [ ] Más épocas de Historia
- [ ] Matemáticas, Filosofía (el orden se decide antes)
- [ ] Más cursos de la universidad (estructuras de datos, BD, redes...), con ideas del Codventure anterior

## Pendiente (sin etapa)
- [ ] Online con cuentas (¿Supabase compartido con otros proyectos?) y publicación
