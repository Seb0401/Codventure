# El motor (etapa 1)

Se portó lo esencial de NewVoid y se reescribió lo que estaba atado a franquicias. Todo el contenido vive en `src/data`; la lógica no conoce ningún campo por su nombre.

## Estructura

| Carpeta | Qué hay | Origen |
|---|---|---|
| `src/engine` | Renderizador, cámara orbital, gestos, elegir casilla u objeto bajo el puntero | NewVoid (+ `pickObject`) |
| `src/world` | Mapa ASCII → vóxel (`map.ts`), modelos vóxel, ambiente vivo, arena de combate, exploración | NewVoid recortado; `explore.ts` nuevo |
| `src/combat` | Reglas puras (`rules.ts`), IA, QTE, escenario destructible y su vista, vista del combate | `rules`, `ai`, `view` reescritos; `qte`, `terrain*` de NewVoid |
| `src/game` | Estado y guardado, guion (condiciones y acciones), reloj, azar | Nuevo (reloj y azar de NewVoid) |
| `src/data` | Tipos genéricos, registro, elementos y estados, un archivo por campo en `fields/` | Nuevo |
| `src/ui` | DOM mínimo, diálogo, íconos, logo, título y menú | NewVoid (dom, íconos, diálogo) + nuevo |
| `scripts` | `validate`, `simulate`, `gen-icon` | Nuevo |

## Modelo de datos (genérico)

- **`FieldDef`** (campo): unidades, habilidades, objetos, mapas, nombre de la energía y de la moneda, y su **acento de UI** (`ui.accent`, `ui.accent2`, `ui.font`). `main.ts` lo aplica a las variables CSS al entrar.
- **`AbilityDef`**: un concepto puesto en juego. Tiene `concept` (para la Enciclopedia de la etapa 2) y `qte` (`golpe`, `combo`, `carga`, `punteria`).
- **`UnitDef`**: personajes, enemigos y jefes con `phases` (umbral de vida, invocaciones, cambio de escenario).
- **Elementos**: cuatro tipos abstractos que sirven para cualquier campo: Físico, Lógica, Ingenio y Caos.
- **Mapas**: filas ASCII con PNJ, cofres, enemigos, carteles, salidas y portales. El guion usa condiciones (`flag`, `hasItem`, `recruited`…) y acciones (`give`, `recruit`, `combat`, `zone`…).

## Combate

Iniciativa por VEL (aliados y enemigos mezclados), moverse y actuar, deshacer el movimiento, concentrar energía, objetos, cobertura y flanqueo, escenario que se rompe (barriles que explotan, árboles que caen, vidrio), estados, fases de jefe con invocaciones y la Definitiva (barra que se llena peleando). Cada pelea se juega en una **arena propia** armada con el suelo del lugar.

**QTE** (Normal, Fácil o Automático): al atacar, golpe a tiempo, combo de flechas, carga o puntería según la habilidad; al defenderse, esquiva (cuerpo a cuerpo) o bloqueo, y un bloqueo perfecto contraataca. La Definitiva tiene su QTE en tres pasos.

## Qué no se trajo de NewVoid

- Todo lo de franquicias: universos, formas, fusiones, Stands, roles de enemigo, técnicas con escala y naturaleza, eras, cartas, mascotas, monturas, forja, mazmorras, casino, granja.
- **Red y co-op** (PeerJS, varios jugadores): Codventure es de un jugador.
- **Low-poly**: solo vóxel (el voxelizador usa los modelos low-poly por dentro, pero no hay interruptor).
- QTE de franquicia (pose, sellos, encantamiento, choque de ondas).

Se traen en la **etapa 6**, adaptados: tiendas, vínculos, mundo vivo, minijuegos y escaleras de jefes.

## Pruebas

- `npm run validate`: ids únicos, referencias que existen, símbolos de mapa conocidos, entidades sobre casillas caminables y alcanzables desde la entrada, guion coherente.
- `npm run simulate [veces]`: cada pelea de los mapas con la IA en los dos bandos y sin QTE. Las comunes tienen que ganarse el 85-100 % de las veces; los jefes, el 55-95 %.
- En el navegador, `globalThis.__autoplay = true` hace que la IA juegue por el jugador; `globalThis.codventure` da acceso al estado.
