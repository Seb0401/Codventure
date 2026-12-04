# El motor

Codventure partió del motor de NewVoid (etapa 1, combate táctico por turnos). Tras probarlo, el combate pasó a **tiempo real** (etapa 1b, ver DECISIONES). El combate por turnos queda en la historia de git (commit `756f46f`).

## Estructura

| Carpeta | Qué hay |
|---|---|
| `src/engine` | Renderizador, cámara orbital que sigue, gestos, elegir casilla u objeto bajo el puntero |
| `src/world` | Mapa ASCII → vóxel (`map.ts`, con techos que se aclaran al entrar —también planos—, antorchas, roca de cueva `K`, terrazas `1` `2` `3` y bases de construcción `Z`), **construcciones a mano** (`structures.ts`: fachada, capilla, gradería, anillo, jardinera, pupitre, pc, pizarra, banca), **contorno negro** en todo lo vóxel (`voxel.ts`, casco invertido), modelos vóxel (`models.ts`, `voxel.ts`), **monstruos de saber** (`monsters.ts`), **portales épicos** (`portal.ts`), pinturas rupestres (`cave.ts`), ambiente vivo |
| `src/action` | **Modo acción**: simulación pura (`sim.ts`), su dibujo (`view.ts`), controles de teclado/ratón/táctiles (`controls.ts`) y la aventura que lo une todo (`adventure.ts`) |
| `src/game` | Estado y guardado, guion (condiciones y acciones), motor de retos (`challenges.ts`), reloj, azar |
| `src/data` | Tipos genéricos, registro, elementos, clases y rarezas, un archivo o carpeta por campo en `fields/` (`prologo/` = «La Chispa», una escena histórica por archivo) |
| `src/ui` | DOM mínimo, **diálogo con retrato** (`portrait.ts` saca la cara del modelo vóxel), íconos y símbolos de carta (`glyph.ts`), **carteles de tutorial** (`tutorial.ts`), minijuegos (`qte.ts`), logo, título y menú, **retos** (`challenge.ts`), **Enciclopedia** |
| `src/gallery.ts` | **Galería de modelos** (`?galeria`): todos los personajes, monstruos, jefes, objetos y piezas del escenario, sacados de los datos |
| `scripts` | `validate`, `simulate`, `gen-icon` |

## Modo acción

- **Un solo bucle:** explorar y pelear pasan en el mismo mapa. Los enemigos rondan cerca de su grupo, te persiguen al verte (6 casillas) y se rinden si te alejas mucho. Los comunes vuelven al regresar a la zona; los jefes no.
- **Jugador:** golpe básico en combo de tres (el tercero empuja), esquiva con invulnerabilidad breve, hasta 3 habilidades con recarga y energía, y la **Definitiva** (barra que se llena peleando; pausa y pide un reto: acertarlo la hace devastadora, fallarlo la deja a medias).
- **Habilidades como cartas (combate híbrido):** el jugador arma un **mazo** en el menú (4-10 cartas, hasta 3 copias; si no, se arma solo). En pelea ve una **mano de 3**; al jugar una, ese hueco roba la siguiente tras un instante (más rápido si la carta es barata). Las cartas gastan energía; ya no hay recargas por habilidad. La forma de la habilidad decide cómo se juega: golpes seguidos (Secuencia), proyectil (Chispa), proyectil que estalla (área), onda alrededor (Empujón), rayo en línea, curación.
- **Cartas condicionales** (`branch` en la habilidad): SI hay un enemigo a cierta distancia sale una habilidad, SI NO otra. Sirve para cualquier campo (por ejemplo, en ciencia: SI hay agua, ENTONCES…).
- **QTE al lanzar especiales** (`ui/qte.ts`, cartas con ✦): el mundo pasa a cámara lenta y aparece un desafío corto; el puntaje (0-1) multiplica la carta hasta ×1,6, y fallarlo la deja normal. Tipos: **ritmo** (círculos que se cierran), **secuencia** (flechas en orden: teclas, deslizar o tocar) y **concepto**, que imita la idea de la carta: *orden* (pasos 1-2-3 en distintas direcciones), *repetir* (tocar exactamente las veces que corre el bucle; pasarse también falla) y *elegir* (qué rama ejecuta un `if`). El de concepto se elige por el concepto de la carta, así que sirve para cualquier campo.
- **Enemigos:** **anuncian cada golpe** con una marca roja en el suelo que se llena; los de distancia avisan la línea del disparo. Los comunes se interrumpen si les pegas fuerte.
- **Jefes:** arena temática propia. Al cambiar de fase quedan con escudo y piden un **examen** (se repite hasta acertar; cada fallo cuesta vida, y a la tercera el escudo cae igual). **Trazado en vivo:** el jefe muestra el código C++ de su ataque y las casillas se encienden en el orden en que el código las golpea; al terminar, explotan todas.
- **Controles:** en PC **el ratón apunta** (el personaje mira al cursor); clic izquierdo ataca y mantenido sigue, clic derecho o Espacio esquiva, 1-3 juegan las cartas hacia el cursor, F la Definitiva, E habla, Q/Z o el botón del medio giran la cámara. **V alterna la primera persona**: el ratón queda capturado y mueve la vista (Esc lo suelta).
- **Ritmo de aprendizaje:** al inicio solo golpe y esquiva; las cartas llegan de a una (la mano crece de 1 a 3 huecos), el mazo se abre con 3 cartas distintas y la Definitiva al romper el primer jefe. Cada cosa nueva se presenta con un cartel (`tut:*`).
- **Minijuegos de las cartas:** ritmo, flechas, concepto (orden, repetir, elegir), cargar y soltar, memoria, blancos al vuelo y trazar una figura.
- **Jefes:** presentación de cine con su nombre, aura, destello al cambiar de fase y barra con marcas de fase.
- **Lectura del combate:** cada carta muestra el símbolo de cómo pega (proyectil, onda, rayo, ráfaga, estallido, curación, rama); los enemigos que preparan un golpe llevan un «¡!» con el símbolo de su ataque; los golpes en línea dejan un rayo, los proyectiles una estela, y un contador cuenta los golpes seguidos (combo). Celular con joystick (aparece donde apoyas el pulgar) y botones grandes; el botón de hablar aparece solo cerca de algo.
- **Viajes:** una salida puede llevar a otro campo (`field` en la salida): así El Archivo abre las luces hacia cada época del prólogo. Una misión puede apuntar a objetivos de otro campo.
- **Mundo:** misiones con indicador (baliza dorada y flecha en el borde), estudiantes que pasean y comentan, estantes y cofres secretos, nombres de lugares, vida que se recupera fuera de pelea, desmayo sin castigo (vuelves a la entrada).

## Conocimiento

- **Conceptos** por tema, con explicación y ejemplo; **retos** de opción múltiple, verdadero/falso, ordenar pasos y «¿Qué imprime?» (C++). El motor de retos elige según el nivel (fáciles al inicio) y repasa lo que fallaste o no viste.
- **Tecnologías** (`src/data/tecnologias/espiritus.ts` y `src/data/fields/<tecnología>`): el espíritu es un `TechSpec` (un célebre con `tech` y `creator`); el campo lleva `lang` (lenguaje del código de sus retos y conceptos: resaltado y comprobación) y `tech` (acertar sus retos sube la maestría del espíritu). Para sumar una: su espíritu en `TECHS`, su campo en `registry.ts` y una salida desde el laboratorio. `npm run validate:py` ejecuta con python cada «¿Qué imprime?» y cada «reparar» arreglado de los campos en Python. El modo de prueba acepta `&campo=python&prueba=isla`.
- **Cursos de la malla** (`data/fields/programacion/cursos.ts`): cada curso es un objeto `Curso` (profe, aula, nivel, ataque firma, requisito, clase, retos, examen y práctica) y `cursoEntities` arma el NPC y el jefe del examen (flags `curso_K`, `examen_K` y `aprobado_K`). Los pisos altos usan la estructura `tabique` para dibujar las paredes interiores (las casillas `k` solo bloquean).
- **Minijuego de estructuras** (`tipo: 'estructura'`, retos `kind: 'estructura'` con `ds: { type, start?, ops }`): pila, cola, bicola o cola de prioridad; las operaciones son «push X» y «pop» (en la bicola, push_front, push_back, pop_front y pop_back). La lógica vive en `game/estructuras.ts` (sin interfaz) y el validador revisa que nunca se saque de una estructura vacía.
- **Minijuego del autómata** (`tipo: 'automata'`, retos `kind: 'automata'` con `dfa: { states, start, accept, trans, words, hueco? }`): el validador recorre cada palabra para comprobar lo anotado, exige que sea determinista y que el hueco (si hay) tenga una sola respuesta. Sirve fuera de la computación: un semáforo o un ciclo son máquinas de estados.
- **Minijuego del planificador** (`tipo: 'planificador'`, retos `kind: 'planificador'` con `cpu: { algo, quantum?, procs }`): `game/modelos.ts` corre FIFO, SJF (sin expropiar) y round robin (los que llegan mientras otro corre entran a la cola antes que el que vuelve). El jugador elige solo cuando esperan dos o más; el validador exige al menos dos de esas decisiones.
- **Minijuego entidad-relación** (`tipo: 'er'`, retos `kind: 'er'` con `er: { entities, rels }`): el primer atributo de cada entidad es su llave primaria y «(FK)» marca las foráneas; cada relación «a verbo b» tiene su cardinalidad (1:1, 1:N, N:1, N:M) y un porqué.
- **Minijuego armar la clase** (`tipo: 'clase'`, retos `kind: 'clase'`): `uml` (nombre, madre, interface, atributos y métodos), `code` (la clase completa) y `blanks` (líneas que se eligen, con sus trampas) más `why` por hueco. En los retos de Java, las líneas sueltas van en main, las clases afuera y los static en la clase principal: así los arma `validate:java`.
- **Minijuego de vista previa** (`tipo: 'vista'`, retos `kind: 'vista'`): `page` (html y css con una marca `/*?*/` o `<!--?-->`), `options`/`answer` (la meta) y `start`. Se dibuja en un shadow root y se compara elemento por elemento (etiqueta, texto, atributos y estilos calculados), así que vale cualquier forma equivalente. Un campo con varios lenguajes pone `lang` en cada concepto y `techByLang` en el campo (qué espíritu sube con cada lenguaje). `npm run validate:js` ejecuta con node los retos de JavaScript.
- **Minijuego de la terminal** (`tipo: 'terminal'`, retos `kind: 'terminal'`): cada reto trae `tasks` (objetivo, comandos aceptados con `*` como comodín, salida, equivalente de Windows y carpeta nueva) y `cwd`. La comparación vive en `src/game/terminal.ts` (sin DOM). Prueba suelta: `?minijuego=terminal&campo=git&demo`.
- **Mundo vivo** (`src/game/clock.ts`): campos con `clock: true`. Condición `{ franja: 'noche' }` (o lista) para PNJ, enemigos y charlas; acción `{ descansar: true }`; eventos al entrar a una zona con `onEnter` (`if`, `chance`, `daily`, `lines`, `actions`). Al cambiar la franja se repinta la luz, aparecen o se van PNJ y enemigos (los de otra hora se esfuman si no están peleando). Para probar: `?prueba=campus&hora=noche&flags=clase_1,pc_vieja&en=20,36` (partida temporal que no se guarda; `&t=` fija los segundos del día).
- **Minijuegos** (`src/ui/minijuegos.ts`): duelo, reparar y pesca. Retos propios: `reparar` (`code`, `bug` = línea mala, `options` = arreglos) y `pesca` (`code` = líneas sueltas, `bugs`, `why`). Se lanzan con la acción `{ minijuego: { tipo, rival, skill, concepts }, onWin, onLose }`, con `minijuego: 'reparar'` en una fase de jefe o con el paso de especial `{ kind: 'minijuego', tipo }`. Para probarlos sueltos: `?minijuego=duelo&rival=excel` (`&corto` versión de pelea).
- **Enciclopedia:** conceptos (con tus aciertos), célebres, reliquias y lugares, y bestiario (cada monstruo explica su concepto).

## Pruebas

- `npm run validate`: ids, referencias, mapas (entidades caminables y alcanzables), guion, misiones, retos y conceptos. Con `npm run validate:cpp` (y g++ instalado) además **compila y ejecuta** cada «¿Qué imprime?», cada trazado de jefe, cada código de Depurar corregido y cada reto de reparar ya arreglado. Los resultados se guardan en caché (`node_modules/.cache/codventure-cpp.json`): solo se compila lo nuevo o lo cambiado. Para compilar, crea ejecutables temporales (`codv-*/a.exe`, sin ventana) que borra al terminar; algunos antivirus los marcan como sospechosos, por eso no corre en la validación normal.
- `npm run simulate [veces] [semilla]`: un bot juega cada grupo de enemigos como novato (esquiva poco) y como hábil, y mide victorias, duración y golpes recibidos. 150 peleas por caso por defecto, con una semilla por grupo (sale de su nombre): agregar contenido no mueve los resultados de los demás.
- En el navegador, `globalThis.codventure` da acceso al estado (`game`, `engine`, `adventure`).

## Modelos y construcciones

- **Contorno:** `Vox.mesh` suma a cada modelo un casco invertido negro (las esquinas compartidas se inflan juntas, así el borde queda cerrado). Va en personajes, monstruos, objetos y props del mapa; el suelo no lo lleva. La galería lo puede apagar para comparar.
- **Construcciones:** `MapDef.structures` pone piezas hechas a mano sobre casillas `Z` (no se caminan). Cada una ocupa `x,z,w,d` y puede girar con `rot`. Para un lugar nuevo de cualquier campo basta sumar un constructor en `world/structures.ts`. Un cartel con `model: 'oculto'` se lee desde al lado de una construcción (la computadora vieja del laboratorio).
- **Edificios en bloques:** los edificios grandes se arman con cajas (`world/blocks.ts`) en pasos de 1/8 de casilla, con contorno, vidrio semitransparente y letras/estrella en bloques; los muebles siguen en cubitos. Un constructor puede devolver `levels` (uno por piso más el techo): el mapa los guarda y `GameMap.cutaway` muestra solo hasta el piso del jugador si está adentro o si el edificio lo tapa desde la cámara.
- **Pisos altos:** un `MapDef` con `below: { map, level }` es solo el piso (casillas `o` caminables sin suelo dibujado y `k` muros invisibles) y mide lo mismo que el mapa de abajo, que se ve bajado `level × FLOOR_H`. Las escaleras son salidas con `look: 'escalera'` (marca de luz en el piso, fundido al cambiar). La escalera dibujada sube en zigzag (`stairs` del edificio). La flecha de misión busca por las salidas el camino hasta la zona del objetivo.
- **Muebles sólidos y bases altas:** `StructureDef.solid` tapa sus casillas aunque el piso se camine (mesas, pupitres); `y` fija la altura de la base y el suelo bajo ella (la capilla en lo alto de las terrazas). Las terrazas `1 2 3` y la madera `e E D` son pisos caminables a distintas alturas. `theme.tidy` deja el césped limpio.
- **Galería:** `?galeria` en la dirección del juego. Pestañas por tipo, buscador, girar, caminar, contorno, comparar lado a lado (tamaños y siluetas), fondo oscuro y «copiar diseño» (el `ModelSpec` en JSON) para pedir cambios exactos.
- **Carreras:** `data/carreras.ts` (raza del protagonista: rasgo con bonus de stats que suma `game.stats`). La malla de Software está en `data/fields/programacion/malla.ts`, con el ataque firma de cada curso de carrera.

## Célebres

- **Datos:** `data/celebres/roster.ts` (un `CelebSpec` por célebre: modelo, área, rol, rareza, habilidades, frases, aura) y `areas.ts` (áreas, roles, rarezas, precio de invocación). `index.ts` genera la unidad `c_<id>`, el eco `eco_<id>` (jefe), su arena `eco_<id>` y la Sala de los Ecos con un espejo por célebre; todo vive en el campo del Archivo.
- **Combate:** `Sim.addAlly` agrega al compañero (equipo jugador, IA por rol: sigue, cura, potencia, dispara o va al frente; si cae, vuelve a los 8 s). Los enemigos atacan al más cercano, o al defensor si está cerca. `areaMult` aplica la ventaja de área en `damage`.
- **Guardado:** `fichas`, `celebres` (estrellas por repetido) y `companion`. Acciones de guion `{ celebre }`, `{ fichas }`, `{ invocar: true }`.
- **Vitrina:** botón Vitrina en la galería; fotos con `snapshot()` (ui/portrait.ts); aprobaciones vía `/__aprobaciones` (plugin de `vite.config.ts`, solo en desarrollo).

## Reliquias, tiendas, mejoras y vínculos

- **Efectos:** `RelicPerks` (crítico, robo de vida, espinas, onda al esquivar, vida al vencer, daño a jefes, daño con poca vida, concentración, Definitiva, monedas, EXP, escudo por zona, rompe-guardias, fuerza del célebre, Sintonía). Los llevan las reliquias (`ItemDef.perks`) y las mejoras (`UpgradeDef`). `game.perks()` los suma; la aventura los pasa a `Sim.perks` al entrar a una zona o cambiar algo (evento `codventure:companion`).
- **Datos:** reliquias de célebres en `data/celebres/reliquias.ts` (`RELIC_OF`: su eco la suelta), mejoras en `data/mejoras.ts` (campo común), tiendas en cada campo (`FieldDef.shops`); acción de guion `{ tienda: id }` abre `ui/shop.ts`.
- **Guardado:** `relics` (puestas), `upgrades`, `bonds`, `bondTalk`, `quick` (consumible del atajo G).
- **Vínculos:** `BOND_LEVELS` en `game/state.ts`. Nivel 1 y 4 suben stats del célebre, 2 y 5 su aura, 3 abre la Sintonía (`Sim.sync`, se llena con los golpes de los dos; `Sim.combined` lanza dos ondas con el nombre del especial de su eco), 4 lo hace volver antes. Charlas en `data/celebres/vinculos.ts`; si faltan, cuenta su vida con la biografía.
- `validate` revisa efectos, precios, tiendas, mejoras, reliquias de ecos y charlas (una por nivel).

## Ataques especiales y fases

- `UnitDef.special` (`SpecialDef`: nombre, grito, color, cada cuántos segundos y piezas `SpecialStep`). La simulación (`startSpecial` / `runStep`) los arma con golpes avisados ('tiles', 'line'), proyectiles y cuerpos copia (`decoy`). Evento `special` → anuncio en grande (vista).
- `BossPhase` suma `model` (transformación: evento `transform`, la vista rearma el modelo), `guard` (armadura), `hazard` (`HazardDef`: zonas que caen cerca del jugador cada tanto), `special` (cambia el especial) y `haste`.
- Los especiales de los ecos están en `data/celebres/specials.ts` (primer grupo) o en el propio `CelebSpec` (`roster2.ts`). `validate` revisa piezas, secuaces y el orden de las fases.

## Peinados, barbas y ropa de época (célebres)
- `hairVox` (world/voxel.ts) suma peinados reales: `wild` (Einstein), `periwig` (Newton), `queue` (Mozart), `horseshoe` y `bardo` (calvo arriba), `receding` (entradas), `slick`, `middlepart`, `ringlets` (Lovelace), `updo` (Curie), `crownbraids` (Frida), `braids` (Bartolina), `pageboy` (incas), `wavy`, `waves` (años 40), `cropcurl`, `forward` (Napoleón), `melon` (Cleopatra) y `flowing` (Leonardo).
- Accesorios nuevos: barbas `full_beard`, `long_beard`, `goatee`, `sideburns` y `stubble` (del color del pelo), `unibrow`, sombreros `beret`, `bowler` y `diadem`, cuellos `cravat` y `bowtie`, `medal`; `sash` es un campo propio (banda cruzada).
- `TopStyle` de época (`epocaTorso`/`epocaArm`): `coat`, `uniform`, `dress` (la falda toma el color de `legs`), `toga`, `tunic` (unku con tocapus), `hanfu`, `dhoti`, `labcoat`, `doublet` (con calzas abullonadas), `turtleneck`, `vest` y `parka`.
- Galería: cada personaje lista sus **formas** (normal, eco corrompido y cada fase con modelo, sumadas como en la pelea), con «Todas juntas»; miniaturas, filtros de área y rareza, «Con fases», ◀ ▶ y teclado (←/→, 1-9, F, Espacio, /). Enlaces directos: `?galeria&id=newton&forma=3`, `&formas`, `&vitrina=celebres`, `&quieto`.
