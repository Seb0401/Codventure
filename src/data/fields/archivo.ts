// El Archivo: el hub con los portales a cada campo. En el prototipo de acción es la zona de prueba: la Custodia,
// estudiantes, errores y nulos que rondan, estantes y cofres secretos, misiones y el jefe Bucle Infinito en su arena.
import type { FieldDef, ItemDef, MapDef, UnitDef, AbilityDef } from '../types';
import { CELEB_ABILITIES, CELEB_CODEX, CELEB_MAPS, CELEB_QUESTS, CELEB_UNITS } from '../celebres';
import { CELEB_RELICS } from '../celebres/reliquias';

const abilities: AbilityDef[] = [
  { id: 'error_sintaxis', name: 'Error de sintaxis', field: 'archivo', description: 'Un garabato que no compila: confunde.', element: 'caos', kind: 'attack', shape: 'single', range: 1, power: 4, cost: 1, cooldown: 2, fx: 'slash', status: [{ id: 'confundido', turns: 1, chance: 0.35 }] },
  { id: 'puntero_nulo', name: 'Puntero nulo', field: 'archivo', description: 'Apunta a la nada… y a veces acierta.', element: 'caos', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#a8a8c8' },
  { id: 'vuelta_eterna', name: 'Vuelta eterna', field: 'archivo', description: 'Gira sobre sí mismo una y otra vez, golpeando todo alrededor.', element: 'caos', kind: 'attack', shape: 'around', range: 0, area: 1, power: 4, hits: 2, cost: 2, cooldown: 2, fx: 'aura', color: '#c23cff' },
  { id: 'iteracion', name: 'Iteración', field: 'archivo', description: 'Repite el mismo golpe: aturde si se acumula.', element: 'caos', kind: 'attack', shape: 'line', range: 3, power: 5, cost: 2, cooldown: 1, fx: 'beam', color: '#c23cff', status: [{ id: 'aturdido', turns: 1, chance: 0.3 }] },
];

const items: ItemDef[] = [
  { id: 'cafe', name: 'Café', field: 'archivo', kind: 'consumible', description: 'Recupera 4 de Concentración.', energy: 4, color: '#8a5a32', price: 12 },
  { id: 'galleta', name: 'Galleta de la cafetería', field: 'archivo', kind: 'consumible', description: 'Recupera 20 de vida.', heal: 20, color: '#e8c070', price: 8 },
  { id: 'tinta', name: 'Tinta de la memoria', field: 'archivo', kind: 'consumible', description: 'Un frasco de tinta que brilla. Recupera toda la vida.', heal: 'full', color: '#5a3a8a', price: 60 },
  ...CELEB_RELICS,
];

const units: UnitDef[] = [
  {
    id: 'custodia', name: 'La Custodia', title: 'Guardiana del Archivo', field: 'archivo',
    model: { skin: '#c89070', body: '#5a3a6a', legs: '#2a1a2a', accent: '#e8c070', hair: { style: 'bun', color: '#d8d8e0' }, top: 'robe', accessories: ['glasses'], mouth: 'smile', eyeShape: 'narrow' },
    stats: { hp: 34, atk: 6, def: 5, mov: 3, spd: 5, energy: 8 },
    growth: { hp: 4, atk: 1, def: 1, spd: 0.2 },
    element: 'ingenio', basic: 'golpe', abilities: ['apunte', 'subrayado'],
    bio: 'Cuida el Archivo desde antes de que existiera la escritura. Dice que no es tan vieja.',
  },
  {
    id: 'librero', name: 'El Librero', title: 'Vende lo que el Archivo repite', field: 'archivo',
    model: { skin: '#a8785a', body: '#4a5a3a', legs: '#2a2a1a', accent: '#e8c070', hair: { style: 'messy', color: '#c8c8c8' }, top: 'robe', accessories: ['glasses', 'beard'], mouth: 'smile', eyeShape: 'narrow', gear: { main: { shape: 'book', color: '#8a3a2a' } } },
    stats: { hp: 30, atk: 4, def: 4, mov: 3, spd: 4, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Guarda las copias que sobran: cuando una idea se repite mucho en la historia, a él le llega un ejemplar. Las cambia por monedas.',
  },
  {
    id: 'bug_sintaxis', name: 'Bug de sintaxis', title: 'Error común', field: 'archivo',
    model: { shape: 'monster', monster: 'bicho', skin: '#f0e2bc', body: '#f0e2bc', accent: '#8a5a32' },
    stats: { hp: 18, atk: 6, def: 2, mov: 3, spd: 5, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.5 },
    element: 'caos', resist: { logica: 1.5, caos: 0.5 }, abilities: ['error_sintaxis'], kind: 'comun',
    xp: 12, coins: 4, drops: [{ item: 'galleta', chance: 0.3 }],
    bio: 'Le falta un punto y coma. O le sobra. Nadie lo sabe.',
    lesson: 'Un error de sintaxis es escribir algo que el compilador no entiende: un punto y coma que falta, un paréntesis o unas comillas sin cerrar. El programa ni siquiera llega a ejecutarse.',
    debug: [
      { code: ['int main() {', '  int x = 5', '  cout << x;', '}'], bad: 1, fix: '  int x = 5;', explain: 'Falta el punto y coma al final de la declaración.' },
      { code: ['int main() {', '  int edad = 18;', '  if (edad >= 18 {', '    cout << "mayor";', '  }', '}'], bad: 2, fix: '  if (edad >= 18) {', explain: 'Falta cerrar el paréntesis de la condición.' },
      { code: ['int main() {', '  string nombre = "Ada;', '  cout << nombre;', '}'], bad: 1, fix: '  string nombre = "Ada";', explain: 'La cadena de texto no se cerró: falta la comilla final.' },
    ],
  },
  {
    id: 'null_drone', name: 'Null', title: 'Referencia perdida', field: 'archivo',
    model: { shape: 'monster', monster: 'fantasma_null', skin: '#d8d8ec', body: '#d8d8ec', eyes: '#ff3b4e' },
    stats: { hp: 14, atk: 7, def: 1, mov: 4, spd: 8, energy: 4 },
    growth: { hp: 2, atk: 1.2 },
    element: 'caos', resist: { logica: 1.5, fisico: 0.8 }, abilities: ['puntero_nulo'], kind: 'tirador',
    xp: 14, coins: 5, drops: [{ item: 'cafe', chance: 0.3 }],
    bio: 'Señala a algo que ya no está. Si te señala a ti, corre.',
    lesson: 'Un puntero nulo (nullptr) no apunta a nada. Intentar leer lo que «hay» ahí hace que el programa se caiga. Pasa lo mismo al leer fuera de un arreglo: la memoria de al lado no es tuya.',
    debug: [
      { code: ['int main() {', '  int* p = nullptr;', '  cout << *p;', '}'], bad: 2, fix: '  if (p != nullptr) cout << *p;', explain: 'Se lee *p sin revisar que p apunte a algo: con nullptr el programa se cae.' },
      { code: ['int main() {', '  int v[3] = {1, 2, 3};', '  for (int i = 0; i <= 3; i++)', '    cout << v[i];', '}'], bad: 2, fix: '  for (int i = 0; i < 3; i++)', explain: 'Con <= se lee v[3], que no existe: el arreglo va de 0 a 2.' },
    ],
  },
  {
    id: 'bucle_infinito', name: 'Bucle Infinito', title: 'El que nunca termina', field: 'archivo',
    model: { shape: 'monster', monster: 'ouroboros', skin: '#4a1a6a', body: '#6a2a9a', accent: '#c23cff', eyes: '#ffe680', scale: 1.2 },
    stats: { hp: 72, atk: 8, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { logica: 1.4, caos: 0.4 }, abilities: ['vuelta_eterna', 'iteracion'],
    special: { name: 'for (;;)', shout: 'Otra vez. Y otra vez. Y otra vez…', color: '#c23cff', every: 10, steps: [
      { kind: 'ring', count: 8, power: 4, waves: 4, gap: 0.5, spin: 0.39 }, { kind: 'zones', at: 1.6, pattern: 'anillos', power: 5 } ] },
    boss: true, xp: 80, coins: 40, kind: 'jefe',
    phases: [
      { atHp: 0.5, name: 'while (true)', text: 'El bucle se reinicia y llama a sus errores. ¡Arregla su código para detenerlo!', summon: ['bug_sintaxis', 'bug_sintaxis'], minijuego: 'reparar',
        arena: { sky: '#1a0a2a', fog: '#2a0a3a', light: '#c89aff' }, haste: 1.2, model: { aura: '#c23cff' },
        hazard: { name: 'Iteraciones sueltas', every: 4, count: 3, power: 5, color: '#c23cff' }  },
    ],
    bio: 'Le falta la condición de salida. Lleva dando vueltas desde el primer programa.',
    lesson: 'Un bucle infinito repite sin fin porque su condición nunca se vuelve falsa. Siempre revisa que algo dentro del bucle acerque la salida (un i++ que falta, un i-- donde iba i++).',
    exam: ['bucle_for', 'bucle_while', 'bucle_infinito'],
    debug: [
      { code: ['int main() {', '  int i = 0;', '  while (i < 5) {', '    cout << i;', '    i--;', '  }', '}'], bad: 4, fix: '    i++;', explain: 'i baja en vez de subir: nunca llega a 5 y el bucle no termina.' },
    ],
    traces: [
      { id: 'barrido', name: 'Barrido for', concept: 'bucle_for', power: 9,
        code: ['for (int i = -1; i <= 1; i++)', '  golpear(x + i, y + 2);'], tiles: [[-1, 2], [0, 2], [1, 2]] },
      { id: 'cruz', name: 'Cruz', concept: 'bucle_for', power: 9,
        code: ['for (int i = 1; i <= 2; i++) {', '  golpear(x + i, y);', '  golpear(x - i, y);', '}'], tiles: [[1, 0], [-1, 0], [2, 0], [-2, 0]] },
      { id: 'saltos', name: 'Saltos impares', concept: 'condicional', power: 10,
        code: ['for (int i = 1; i <= 3; i++)', '  if (i % 2 == 1) golpear(x, y + i);'], tiles: [[0, 1], [0, 3]] },
      { id: 'diagonal', name: 'Diagonal que se duplica', concept: 'bucle_while', power: 10,
        code: ['int d = 1;', 'while (d <= 4) {', '  golpear(x + d, y + d);', '  d = d * 2;', '}'], tiles: [[1, 1], [2, 2], [4, 4]] },
    ],
  },
  {
    id: 'estudiante_a', name: 'Estudiante de primer ciclo', title: 'Va tarde a clase', field: 'archivo',
    model: { skin: '#d8a07a', body: '#c83a4a', legs: '#2a2a38', hair: { style: 'ponytail', color: '#3a2216' }, top: 'jacket', accessories: ['backpack'], mouth: 'smile' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'ingenio', abilities: [], bio: 'Siempre con un café en la mano.',
  },
  {
    id: 'estudiante_b', name: 'Estudiante de sistemas', title: 'Duerme poco', field: 'archivo',
    model: { skin: '#b07a52', body: '#3a8a5a', legs: '#3a3a4a', hair: { style: 'messy', color: '#1a1410' }, top: 'shirt', accessories: ['glasses', 'backpack'], eyeShape: 'tired' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'logica', abilities: [], bio: 'Programa de noche y repasa de día.',
  },
  {
    id: 'estudiante_c', name: 'Estudiante de arte', title: 'Dibuja en los márgenes', field: 'archivo',
    model: { skin: '#e8c09a', body: '#e8a83a', legs: '#4a3a6a', hair: { style: 'bob', color: '#8a2a5a' }, top: 'shirt', accessories: ['earrings'], mouth: 'grin' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'ingenio', abilities: [], bio: 'Llena los apuntes de dibujos.',
  },
];

// Vestíbulo del Archivo: un mapa grande con zonas (atrio, lago, patio de los errores, jardín de los nulos, bosque y las
// ruinas con la Puerta del Bucle). Los enemigos rondan por el mapa y se pelea ahí mismo.
const vestibulo: MapDef = {
  id: 'vestibulo', name: 'Vestíbulo del Archivo', music: 'archivo',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TT.TTT.,,T...TTTTT..T.TT...TTT,.,TTT.TTTT.T.TT',
    'TTT,....,,.p.,,..,.,.s~~~~~~s............,,.TT',
    'TTT........p....,...s~~~~~~~~s.,,,..,.....,TTT',
    'TT.........p,.......~~~~~~~~~s......,......TTT',
    'TT......###f###,,.,.~~~~~~~~~s......,......TTT',
    'TTT.,...#fffff#...,.s~~~~~~~~s,.,......,..,,TT',
    'TT...,.,#fffff#,.....s~~~~~~s.,,,s..ss......TT',
    'TT......#fffff#pppp,...........mssssss.ss..TTT',
    'TT...,,.#fffff#,..ppppp.,.....ssss.ss..sss.,TT',
    'TTT....,#fffff#...p...p..,....sss..sss.s..,.TT',
    'TTT.....#fffff#...p...p......,..sssssss.s...TT',
    'TT,,.......p.,.,..pppppppppppppssss.ss...s,TTT',
    'TTT.....,,.p......,...p.,...,,ss..ssss..ms..TT',
    'TT.......,.p..........p..........m.ss...s..TTT',
    'TTT,....,,.pppppppppppppppppppppppppsss.....TT',
    'TTT..,.....p..........p..,...,,......,,.....TT',
    'TTT,.......p,.........p,....,.,..........,.TTT',
    'TTT...,T...p..,,...,,.p.............,......,TT',
    'TTTT..T...,p...T...,..p..,.......T..T...,..,TT',
    'TTT.......,p.....,.,,.p..,.,.T.,...,....T...TT',
    'TTT..,.ppppp....,.,...p.,.......,.........T,TT',
    'TT...T.p,,....,..,,.,.p.....,..,,.....,T..TTTT',
    'TTT...,p,.T,.....,..,.pppppppppppppp~~......TT',
    'TT.,...p...T...T............,.,,,.~~~~~...,.TT',
    'TT,.###p###.....,,....,......T..,T~~~~~T.,.TTT',
    'TTT.#fffff#.....,.,........,.,.....~~~......TT',
    'TT,.#fffff#...,,...,....,.,.....T.,..,.T....TT',
    'TTT.#fffff#.T.....,............TT..T,.,...,.TT',
    'TT..#fffff#..,..,...........T.,.............TT',
    'TT.TT.T.,..TTTT...T.,..T,..,TT..T,.T.,TTT..TTT',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [11, 14],
  theme: {
    sky: '#d8c8a8', fog: '#d8c8a8', fogDensity: 0.012, ambient: '#6a5a48', sun: '#fff2d8',
    tiles: { '.': '#8aa860', ',': '#9ab868', p: '#c8b08a', f: '#b8a888', '#': '#8a7a68', s: '#e8d8a8' },
    props: { tree: '#4a8a4a', trunk: '#6a4a2a', rock: '#9a8a78', building: '#d8c8a8', roof: '#8a3a2a' },
  },
  roofs: [{ x0: 8, z0: 6, x1: 14, z1: 12, color: '#a8553a', height: 1.45 }],
  places: [
    { id: 'atrio', name: 'Atrio de la Custodia', text: 'Aquí empezó todo.', x: 11, z: 9, r: 3 },
    { id: 'lago', name: 'Lago de la memoria', text: 'Dicen que refleja lo que olvidaste.', x: 24, z: 6, r: 5 },
    { id: 'patio', name: 'Patio de los errores', text: 'Hojas mal escritas se arrastran por la arena.', x: 35, z: 12, r: 6 },
    { id: 'jardin', name: 'Jardín de los nulos', text: 'Algo hueco flota entre los árboles.', x: 34, z: 25, r: 6 },
    { id: 'ruinas', name: 'Ruinas del Bucle', text: 'Una puerta de piedra que no deja de girar.', x: 7, z: 28, r: 3 },
  ],
  wanderers: [
    { unit: 'estudiante_a', lines: ['¡Voy tarde a Fundamentos!', '¿Viste el patio? Está lleno de errores.', 'El café de la terminal es gratis si apruebas.'] },
    { unit: 'estudiante_b', lines: ['Me faltó un punto y coma y el programa no compiló…', 'Los nulos no tienen nada adentro. Literal.', 'Si el bucle no avanza, nunca termina.'] },
    { unit: 'estudiante_c', lines: ['Hay estantes escondidos en las esquinas del Archivo.', 'Dibujé a la Custodia. No le digas.', 'Las ruinas del suroeste dan miedo.'] },
  ],
  entities: [
    { kind: 'npc', id: 'npc_librero', x: 16, z: 12, unit: 'librero', facing: Math.PI, if: { flag: 'custodia_hablo' },
      talks: [{ lines: [{ who: 'librero', text: '¿Buscas algo? Tengo copias de casi todo lo que se escribió dos veces.' }], actions: [{ tienda: 'tienda_archivo' }] }] },
    { kind: 'exit', id: 'puerta_ecos', x: 11, z: 3, zone: 'sala_ecos', to: [17, 9], label: 'La Sala de los Ecos', if: { flag: 'custodia_hablo' } },
    {
      kind: 'npc', id: 'npc_custodia', x: 11, z: 9, unit: 'custodia',
      talks: [
        { if: { notFlag: 'custodia_hablo' }, lines: [
          { who: 'custodia', text: 'Llegaste por la luz de tu computadora. Bienvenido al Archivo, donde se guarda todo lo que la humanidad ha aprendido.' },
          { who: 'custodia', text: 'O se guardaba. Algo está corrompiendo las ideas: errores que caminan, nulos que flotan, bucles que no terminan.' },
          { who: 'yo', text: '¿Y yo qué puedo hacer?' },
          { who: 'custodia', text: 'Aprender. Lo que aprendes, lo puedes usar: cada idea que entiendes se vuelve una carta. Toma la primera, la Secuencia. Pasos en orden, uno tras otro. Aquí lo llaman «Paso a Paso a Paso».' },
          { who: 'custodia', text: 'Empieza por el patio del este. Y cuando quieras practicar, la terminal de aquí al lado te espera.' },
        ], actions: [{ learn: 'secuencia' }, { flag: 'custodia_hablo' }, { flag: 'u_cartas' }] },
        { if: { all: [{ flag: 'escena_bagdad' }, { notFlag: 'custodia_ciencia' }] }, lines: [
          { who: 'custodia', text: 'El plan, la condición y la repetición, a salvo. Las primeras ideas ya se sostienen solas.' },
          { who: 'custodia', text: 'Pero la Entropía cambió de presa: ahora va por las leyes de la naturaleza. Si se tuercen, nada de lo que se mide tiene sentido.' },
          { who: 'custodia', text: 'Inglaterra, 1666: un joven llamado Isaac Newton mira caer una manzana… y las manzanas ya no caen. París, 1898: Marie Curie busca lo que brilla en una roca… y los átomos se desarman. Galápagos, 1835: Charles Darwin mira pinzones… y ninguno tiene el pico que le sirve. Colorado, 1899: Nikola Tesla hace rayos en la pradera… y las chispas se le escapan. Berna, 1905: Albert Einstein piensa en la luz… y los relojes ya no se ponen de acuerdo. Padua, 1609: Galileo Galilei apunta su telescopio al cielo… y las lunas se le escapan. Áncash, 1913: Santiago Antúnez de Mayolo mide el río Santa… y el río se desboca. Y París otra vez, en 1885: Louis Pasteur tiene una vacuna para un niño mordido por un perro rabioso… y los microbios se duplican sin parar. Y Chavín de Huántar, en 1919: Julio C. Tello encuentra un templo de hace tres mil años… y la tierra se revuelve, y ya nadie sabe qué es antiguo y qué es nuevo.' },
          { who: 'custodia', text: 'Y no solo eso: también apaga los colores. En Arlés, 1888, Vincent van Gogh pinta girasoles… y sus pinceles se rebelan. Para eso abrí dos luces en la glorieta al este del atrio, las primeras del ala del Arte: la amarilla, a Arlés, y la color sanguina, a Florencia, en 1503, donde Leonardo da Vinci ve cómo sus dibujos se quedan chatos y sin sombra. Hay una tercera, blanca como el mármol, a Roma, en 1508, donde Miguel Ángel pinta una bóveda… y el yeso se le seca antes de tiempo. Y una cuarta, color bronce como las trompas, a Viena, en 1808, donde Beethoven, que se está quedando sordo, estrena su Quinta sinfonía… y ningún compás cierra. Y una quinta, lila, a Londres, en 1599, donde Shakespeare abre un teatro nuevo, el Globo… y nadie sabe quién hace cada papel. Y una sexta, dorada, a Madrid, en 1605, donde sale de la imprenta el Quijote de Cervantes… y los molinos se vuelven gigantes. Y una séptima, plateada, a Praga, en 1787, donde Mozart va a estrenar Don Giovanni… y ningún acorde suena afinado. Y una octava, rosa mexicano, a Coyoacán, en 1938, donde Frida Kahlo se pinta a sí misma… y en su espejo solo queda el dolor.' },
          { who: 'custodia', text: 'Y va por la memoria de los pueblos. En el Cusco, hacia 1450, Pachacútec ordena el Tahuantinsuyo con caminos, piedras y cuerdas de nudos… y los nudos se enredan. En la misma glorieta abrí una luz carmesí: la primera del ala de la Historia. Y otra turquesa, a Giza, hacia 2560 a. C., donde Hemiunu levanta la Gran Pirámide… y ninguna medida cuadra. Y una azul, a Maguncia, hacia 1450, donde Gutenberg hace libros sin pluma… y todo le sale en espejo. Y una anaranjada como el fuego del Faro, a Alejandría, en 48 a. C., donde Cleopatra vuelve a su palacio… y la ciudad perdió la cuenta de los días. Y una verde jade, a Tenochtitlan, hacia 1450, donde Nezahualcóyotl levanta un dique en medio del lago… y el agua salada se mete en la ciudad. Y una roja oscura, a Tinta, en 1780, donde Túpac Amaru, cacique y arriero, prepara su recua… y su sombra ya solo cree en el fuego. Y una azul acero, a Arica, en 1879, donde Miguel Grau, el Caballero de los Mares, prepara el Huáscar… y su sombra tiró la nobleza por la borda.' },
          { who: 'custodia', text: 'Y va por las máquinas que calculan, antes de que existan. En Londres, en 1843, Ada Lovelace escribe el primer programa para una máquina de engranajes que nadie construyó… y su sombra quedó atrapada en un ciclo que no termina. Para eso abrí una luz índigo en el rincón del noroeste, junto al estante de Lovelace: la primera del ala de la Computación.' },
          { who: 'custodia', text: 'Y va por los cantos más viejos. En Quíos, hacia el 750 a. C., Homero, el aedo ciego, canta de memoria la guerra de Troya… y su sombra quiere que nadie vuelva a cantar. Para eso abrí una luz color vino en el rincón del noreste: la primera del ala de la Literatura.' },
          { who: 'custodia', text: 'Y va por las verdades que se demuestran. En Alejandría, hacia el 300 a. C., Euclides escribe los Elementos, donde cada figura se apoya en la anterior… y su sombra quiere que nada se pueda demostrar. Para eso abrí una luz verde malaquita en el lado este del vestíbulo, arriba del estanque: la primera del ala de las Matemáticas.' },
          { who: 'custodia', text: 'Y va por el cuidado de los enfermos. En la isla de Cos, hacia el 400 a. C., Hipócrates enseña a la sombra de un plátano que las enfermedades tienen causas naturales… y su sombra quiere que nadie cuide a nadie. Para eso abrí una luz color coral en el lado oeste del vestíbulo, bajando por el camino: la primera del ala de la Medicina.' },
          { who: 'custodia', text: 'Y va por las preguntas. En Atenas, hacia el 420 a. C., Sócrates pregunta en la plaza hasta que nadie sabe lo que creía saber… y su sombra dice que ya lo sabe todo y que nadie pregunte. Para eso abrí una luz verde oliva en el jardín entre los dos caminos, al sur del atrio: la primera del ala de la Filosofía.' },
          { who: 'custodia', text: 'Abrí once luces en el atrio: la azul a Woolsthorpe, la verde a París, la ámbar a las Galápagos, la blanca, que chispea, a Colorado, la violeta a Berna, la dorada a Padua, la celeste al Cañón del Pato, la verde clara a Brünn, la rosada otra vez a París, pero en 1885, la ocre a Chavín de Huántar y la color marfil a Alejandría, hacia el año 400. Ve en el orden que quieras.' },
        ], actions: [{ flag: 'custodia_ciencia' }, { heal: true }, { toast: 'Se abrieron once luces de Ciencia, ocho de Arte, siete de Historia, una de Computación, una de Literatura, una de Matemáticas, una de Medicina y una de Filosofía' }] },
        { if: { all: [{ flag: 'custodia_ciencia' }, { not: { all: [{ flag: 'newton_libre' }, { flag: 'curie_libre' }, { flag: 'darwin_libre' }, { flag: 'tesla_libre' }, { flag: 'einstein_libre' }, { flag: 'galileo_libre' }, { flag: 'antunez_libre' }, { flag: 'mendel_libre' }, { flag: 'pasteur_libre' }, { flag: 'tello_libre' }, { flag: 'vangogh_libre' }, { flag: 'davinci_libre' }, { flag: 'miguelangel_libre' }, { flag: 'beethoven_libre' }, { flag: 'shakespeare_libre' }, { flag: 'cervantes_libre' }, { flag: 'mozart_libre' }, { flag: 'pachacutec_libre' }, { flag: 'hemiunu_libre' }, { flag: 'gutenberg_libre' }, { flag: 'cleopatra_libre' }, { flag: 'nezahualcoyotl_libre' }, { flag: 'tupacamaru_libre' }, { flag: 'frida_libre' }, { flag: 'grau_libre' }, { flag: 'hipatia_libre' }, { flag: 'lovelace_libre' }, { flag: 'homero_libre' }, { flag: 'euclides_libre' }, { flag: 'hipocrates_libre' }, { flag: 'socrates_libre' }] } }] }, lines: [{ who: 'custodia', text: 'La luz azul del atrio lleva a Woolsthorpe, en 1666, con Newton; la verde, a París, en 1898, con Curie; la ámbar, a las Galápagos, en 1835, con Darwin; la blanca, a Colorado, en 1899, con Tesla; la violeta, a Berna, en 1905, con Einstein; la dorada, a Padua, en 1609, con Galileo; la celeste, al Cañón del Pato, en 1913, con Antúnez de Mayolo; la verde clara, a Brünn, en 1865, con Mendel; la rosada, a París otra vez, en 1885, con Pasteur; la ocre, a Chavín de Huántar, en 1919, con Tello; y la color marfil, a Alejandría, hacia el año 400, con Hipatia. Y en la glorieta al este del atrio, la amarilla lleva a Arlés, en 1888, con Van Gogh, y la color sanguina a Florencia, en 1503, con Leonardo; la blanca, a Roma, en 1508, con Miguel Ángel, la color bronce, a Viena, en 1808, con Beethoven, la lila, a Londres, en 1599, con Shakespeare, la dorada, a Madrid, en 1605, con Cervantes, la plateada, a Praga, en 1787, con Mozart, y la rosa mexicano, a Coyoacán, en 1938, con Frida Kahlo. En la misma glorieta, la carmesí lleva al Cusco, hacia 1450, con Pachacútec, la turquesa a Giza, hacia 2560 a. C., con Hemiunu, la azul a Maguncia, hacia 1450, con Gutenberg, la anaranjada a Alejandría, en 48 a. C., con Cleopatra, la verde jade a Tenochtitlan, hacia 1450, con Nezahualcóyotl, la roja oscura a Tinta, en 1780, con Túpac Amaru, y la azul acero a Arica, en 1879, con Miguel Grau. Y en el rincón del noroeste, la luz índigo de la Computación lleva a Londres, en 1843, con Ada Lovelace. Y en el rincón del noreste, la luz color vino de la Literatura lleva a Quíos, hacia el 750 a. C., con Homero. Y en el lado este, arriba del estanque, la luz verde malaquita de las Matemáticas lleva a Alejandría, hacia el 300 a. C., con Euclides. Y en el lado oeste, bajando por el camino, la luz color coral de la Medicina lleva a la isla de Cos, hacia el 400 a. C., con Hipócrates. Y en el jardín entre los dos caminos, al sur del atrio, la luz verde oliva de la Filosofía lleva a Atenas, hacia el 420 a. C., con Sócrates. Ve en el orden que quieras.' }], actions: [{ heal: true }] },
        { if: { flag: 'escena_bagdad' }, lines: [
          { who: 'custodia', text: 'El plan, la condición y la repetición, a salvo. Con eso ya se puede escribir una receta que cualquiera siga… o una máquina.' },
          { who: 'custodia', text: 'La Entropía habló de engranajes, vapor y niebla. Eso es Londres, en 1843, pero otra puerta, no la índigo. Esa luz todavía no se abre.' },
        ], actions: [{ heal: true }] },
        { if: { all: [{ flag: 'escena_grecia' }, { notFlag: 'custodia_bagdad' }] }, lines: [
          { who: 'custodia', text: 'El plan y la condición, a salvo. Ya tienes con qué pensar.' },
          { who: 'custodia', text: 'Pero la Entropía habló de cuentas que se repiten sin fin. Eso es Bagdad, en el siglo IX: en la Casa de la Sabiduría, Al-Juarismi escribe cómo calcular paso a paso.' },
          { who: 'custodia', text: 'Si sus recetas no saben cuándo parar, ninguna terminará nunca. Abrí otra luz en el atrio, al norte. Ve.' },
        ], actions: [{ flag: 'custodia_bagdad' }, { heal: true }, { toast: 'Se abrió una luz hacia Bagdad' }] },
        { if: { all: [{ flag: 'custodia_bagdad' }, { notFlag: 'escena_bagdad' }] }, lines: [{ who: 'custodia', text: 'La luz hacia Bagdad sigue abierta, al norte del atrio. Al-Juarismi te espera en la Casa de la Sabiduría.' }], actions: [{ heal: true }] },
        { if: { all: [{ flag: 'escena_caverna' }, { notFlag: 'custodia_grecia' }] }, lines: [
          { who: 'custodia', text: 'Pusiste en orden la primera idea. Siento el Archivo más firme bajo los pies.' },
          { who: 'custodia', text: 'Pero la Entropía no descansa: ahora tuerce la segunda. En Atenas, Aristóteles intenta escribir las reglas para pensar bien, y sus argumentos ya no se sostienen.' },
          { who: 'custodia', text: 'Abrí otra luz aquí en el atrio, del otro lado. Ve a Grecia.' },
        ], actions: [{ flag: 'custodia_grecia' }, { heal: true }, { toast: 'Se abrió una luz hacia Grecia' }] },
        { if: { flag: 'custodia_grecia' }, lines: [{ who: 'custodia', text: 'La luz hacia Grecia sigue abierta, en el atrio. Aristóteles te espera en el Liceo.' }], actions: [{ heal: true }] },
        { if: { all: [{ flag: 'bucle_roto' }, { notFlag: 'custodia_entropia' }] }, lines: [
          { who: 'custodia', text: 'Rompiste el Bucle. Pero no nació aquí: alguien lo dejó suelto.' },
          { who: 'custodia', text: 'Se llama la Entropía. No es un error ni un monstruo: es el desorden mismo. Donde hay una idea, deja olvido.' },
          { who: 'custodia', text: 'Ahora va hacia atrás en el tiempo, a las primeras ideas, cuando todavía eran frágiles. Si borra la primera, todas las demás se caen.' },
          { who: 'yo', text: '¿Cuál es la primera?' },
          { who: 'custodia', text: 'Un plan: pasos en orden. Una tribu lo pintó en una cueva hace miles de años. Abrí una luz aquí en el atrio. Crúzala.' },
        ], actions: [{ flag: 'custodia_entropia' }, { codex: 'bestia:entropia' }, { toast: 'Se abrió una luz hacia la caverna' }] },
        { if: { flag: 'custodia_entropia' }, lines: [{ who: 'custodia', text: 'La luz hacia la caverna sigue abierta, en el atrio. La Pintora necesita ayuda.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'custodia', text: 'Si te pierdes, mira la misión arriba: la flecha dorada te guía. Ven cuando quieras que te cure.' }], actions: [{ heal: true }, { toast: 'La Custodia te cura' }] },
      ],
    },
    {
      kind: 'sign', id: 'cartel_controles', x: 12, z: 15, model: 'sign',
      talks: [{ lines: [{ who: 'narrador', text: 'PC: WASD para moverte, J o clic para atacar, Espacio para esquivar, 1-3 para jugar las cartas de tu mano, F Definitiva, E para hablar, V para cambiar a primera persona. Celular: joystick a la izquierda y botones a la derecha. Las cartas con ✦ lanzan un QTE: clávalo y pegan más. El mazo se arma en el menú.' }] }],
    },
    {
      kind: 'sign', id: 'terminal_practica', x: 16, z: 8, model: 'terminal',
      talks: [
        { if: { notFlag: 'practica_1' }, lines: [{ who: 'narrador', text: 'Una terminal vieja parpadea: «Ejercicios de práctica. Responde 3 y aprueba con 2».' }],
          actions: [{ reto: { topics: ['algoritmos', 'variables', 'operadores', 'condicionales'], count: 3, pass: 2, title: 'Práctica' },
            onPass: [{ flag: 'practica_1' }, { learn: 'chispa' }, { give: 'cafe', qty: 2 }, { coins: 15 }, { toast: '¡Práctica aprobada! Nueva carta: ¿Y si…?' }] }] },
        { lines: [{ who: 'narrador', text: 'La terminal ofrece otra ronda de práctica.' }],
          actions: [{ reto: { count: 3, pass: 2, title: 'Práctica libre' }, onPass: [{ coins: 5 }] }] },
      ],
    },
    { kind: 'chest', id: 'cofre_lago', x: 26, z: 20, items: [{ id: 'galleta', qty: 2 }, { id: 'cafe' }], coins: 10 },
    { kind: 'chest', id: 'cofre_polilla', x: 18, z: 30, items: [{ id: 'polilla' }], coins: 20, hidden: true, flag: 'secreto_polilla' },
    { kind: 'chest', id: 'cofre_abaco', x: 42, z: 3, items: [{ id: 'abaco' }], hidden: true, flag: 'secreto_abaco' },
    {
      kind: 'sign', id: 'estante_lovelace', x: 3, z: 4, model: 'altar',
      talks: [{ lines: [{ who: 'narrador', text: 'Un estante con cartas antiguas y un cuaderno lleno de fórmulas: «Notas del traductor, por A. A. L., 1843».' }],
        actions: [{ codex: 'celebre:lovelace' }, { codex: 'celebre:babbage' }, { give: 'nota_g' }, { flag: 'estante_1' }], once: 'estante_lovelace' },
        { lines: [{ who: 'narrador', text: 'El estante de Lovelace y Babbage. Ya tomaste la Nota G.' }] }],
    },
    {
      kind: 'sign', id: 'estante_turing', x: 41, z: 30, model: 'altar',
      talks: [{ lines: [{ who: 'narrador', text: 'Un cuaderno con una máquina dibujada: una cinta infinita, un cabezal y una tabla de reglas. Firma: A. M. Turing.' }],
        actions: [{ codex: 'celebre:turing' }, { codex: 'lugar:bletchley' }, { flag: 'estante_2' }], once: 'estante_turing' },
        { lines: [{ who: 'narrador', text: 'El cuaderno de Turing. ¿Puede una máquina pensar?' }] }],
    },
    {
      kind: 'sign', id: 'estante_bagdad', x: 19, z: 3, model: 'altar',
      talks: [{ lines: [{ who: 'narrador', text: 'Un tratado en árabe: «Libro de la suma y la resta según el cálculo indio». Huele a tinta de Bagdad.' }],
        actions: [{ codex: 'celebre:aljuarismi' }, { codex: 'lugar:casa_sabiduria' }, { codex: 'concepto:algoritmo' }, { flag: 'estante_3' }], once: 'estante_bagdad' },
        { lines: [{ who: 'narrador', text: 'El tratado de Al-Juarismi. La palabra «algoritmo» viene de su nombre.' }] }],
    },
    { kind: 'enemy', id: 'bugs_camino', x: 27, z: 16, group: ['bug_sintaxis', 'bug_sintaxis'], level: 1, spread: 2 },
    { kind: 'enemy', id: 'bugs_patio', x: 35, z: 12, group: ['bug_sintaxis', 'bug_sintaxis', 'bug_sintaxis', 'bug_sintaxis'], level: 1, spread: 3 },
    { kind: 'enemy', id: 'nulls_jardin', x: 31, z: 25, group: ['null_drone', 'null_drone', 'bug_sintaxis'], level: 2, spread: 3 },
    { kind: 'enemy', id: 'nulls_fondo', x: 37, z: 30, group: ['null_drone', 'null_drone', 'bug_sintaxis'], level: 2, spread: 3 },
    {
      kind: 'exit', id: 'portal_caverna', x: 13, z: 11, field: 'prologo', zone: 'caverna', to: [5, 22], label: 'Luz hacia la caverna',
      if: { flag: 'custodia_entropia' },
    },
    {
      kind: 'exit', id: 'portal_bagdad', x: 13, z: 7, field: 'prologo', zone: 'bagdad', to: [4, 30], label: 'Luz hacia Bagdad',
      if: { flag: 'custodia_bagdad' },
    },
    {
      kind: 'exit', id: 'portal_grecia', x: 9, z: 11, field: 'prologo', zone: 'liceo', to: [5, 25], label: 'Luz hacia Grecia',
      if: { flag: 'custodia_grecia' },
    },
    {
      kind: 'exit', id: 'portal_curie', x: 9, z: 9, field: 'ciencia', zone: 'paris', to: [3, 16], label: 'Luz hacia París, 1898', color: '#5ad88a',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_tesla', x: 11, z: 11, field: 'ciencia', zone: 'colorado', to: [3, 19], label: 'Luz hacia Colorado Springs, 1899', color: '#bfe8ff',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_einstein', x: 9, z: 12, field: 'ciencia', zone: 'berna', to: [2, 15], label: 'Luz hacia Berna, 1905', color: '#b89aff',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_galileo', x: 13, z: 12, field: 'ciencia', zone: 'padua', to: [2, 11], label: 'Luz hacia Padua, 1609', color: '#ffe680',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_vangogh', x: 20, z: 11, field: 'arte', zone: 'arles', to: [7, 27], label: 'Luz hacia Arlés, 1888', color: '#ffd23d',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_pasteur', x: 10, z: 12, field: 'ciencia', zone: 'paris_1885', to: [2, 18], label: 'Luz hacia París, 1885', color: '#ff9ac8',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_tello', x: 11, z: 12, field: 'ciencia', zone: 'chavin', to: [2, 6], label: 'Luz hacia Chavín de Huántar, 1919', color: '#d89a5a',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_mendel', x: 12, z: 10, field: 'ciencia', zone: 'brunn', to: [2, 27], label: 'Luz hacia Brünn, 1865', color: '#b8f07a',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_leonardo', x: 20, z: 12, field: 'arte', zone: 'florencia', to: [2, 19], label: 'Luz hacia Florencia, 1503', color: '#d8845a',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_miguelangel', x: 22, z: 12, field: 'arte', zone: 'roma', to: [41, 12], label: 'Luz hacia Roma, 1508', color: '#f0ece4',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_beethoven', x: 23, z: 12, field: 'arte', zone: 'viena', to: [2, 13], label: 'Luz hacia Viena, 1808', color: '#c8863a',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_shakespeare', x: 19, z: 12, field: 'arte', zone: 'londres', to: [2, 16], label: 'Luz hacia Londres, 1599', color: '#b07aff',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_cervantes', x: 24, z: 12, field: 'arte', zone: 'madrid', to: [2, 10], label: 'Luz hacia Madrid, 1605', color: '#d8a840',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_frida', x: 26, z: 12, field: 'arte', zone: 'coyoacan', to: [2, 14], label: 'Luz hacia Coyoacán, 1938', color: '#e8307a',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_mozart', x: 24, z: 11, field: 'arte', zone: 'praga', to: [2, 14], label: 'Luz hacia Praga, 1787', color: '#c8d0e0',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_hemiunu', x: 21, z: 12, field: 'historia', zone: 'giza', to: [2, 15], label: 'Luz hacia Giza, hacia 2560 a. C.', color: '#3ab0a0',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_gutenberg', x: 21, z: 11, field: 'historia', zone: 'maguncia', to: [2, 15], label: 'Luz hacia Maguncia, hacia 1450', color: '#3a6ae8',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_cleopatra', x: 23, z: 11, field: 'historia', zone: 'alejandria', to: [2, 15], label: 'Luz hacia Alejandría, 48 a. C.', color: '#ff9a40',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_hipatia', x: 11, z: 8, field: 'ciencia', zone: 'alejandria_400', to: [42, 13], label: 'Luz hacia Alejandría, hacia el año 400', color: '#f0e6c8',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_lovelace', x: 5, z: 4, field: 'computacion', zone: 'londres_1843', to: [42, 14], label: 'Luz hacia Londres, 1843', color: '#5a5ad8',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_homero', x: 39, z: 5, field: 'literatura', zone: 'quios', to: [42, 15], label: 'Luz hacia Quíos, hacia 750 a. C.', color: '#9a3a6a',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_euclides', x: 40, z: 19, field: 'matematicas', zone: 'alejandria_300', to: [42, 15], label: 'Luz hacia Alejandría, hacia 300 a. C.', color: '#2a8a6a',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_socrates', x: 17, z: 19, field: 'filosofia', zone: 'atenas_420', to: [41, 14], label: 'Luz hacia Atenas, hacia 420 a. C.', color: '#b8c850',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_hipocrates', x: 5, z: 18, field: 'medicina', zone: 'cos_400', to: [41, 14], label: 'Luz hacia Cos, hacia 400 a. C.', color: '#ff8a70',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_grau', x: 27, z: 12, field: 'historia', zone: 'arica', to: [41, 10], label: 'Luz hacia Arica, 1879', color: '#5a8ab8',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_tupacamaru', x: 25, z: 12, field: 'historia', zone: 'tinta', to: [2, 13], label: 'Luz hacia Tinta, 1780', color: '#8a2a2a',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_nezahualcoyotl', x: 19, z: 11, field: 'historia', zone: 'tenochtitlan', to: [2, 15], label: 'Luz hacia Tenochtitlan, hacia 1450', color: '#3ac8a0',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_pachacutec', x: 22, z: 11, field: 'historia', zone: 'cusco', to: [2, 15], label: 'Luz hacia el Cusco, hacia 1450', color: '#c8302a',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_antunez', x: 11, z: 7, field: 'ciencia', zone: 'canon_pato', to: [2, 25], label: 'Luz hacia el Cañón del Pato, 1913', color: '#5ec8ff',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_darwin', x: 13, z: 9, field: 'ciencia', zone: 'galapagos', to: [9, 22], label: 'Luz hacia las Galápagos, 1835', color: '#e8b84a',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'portal_ciencia', x: 9, z: 7, field: 'ciencia', zone: 'woolsthorpe', to: [3, 25], label: 'Luz hacia Woolsthorpe, 1666',
      if: { flag: 'custodia_ciencia' },
    },
    {
      kind: 'exit', id: 'puerta_bucle', x: 7, z: 28, zone: 'arena_bucle', to: [10, 17], label: 'Puerta del Bucle',
      lockedUnless: { kills: 'null_drone', min: 3 }, locked: 'La puerta gira sin parar. La Custodia dijo que primero limpiaras el jardín de los nulos.',
    },
  ],
};

// Arena del Bucle: una plataforma redonda flotando en el vacío, con un anillo de piedra oscura. Temática del jefe.
const arenaBucle: MapDef = {
  id: 'arena_bucle', name: 'Arena del Bucle', music: 'combate',
  rows: [
    'xxxxxxxxxxxxxxxxxxxxx',
    'xxxxxxxxxxxxxxxxxxxxx',
    'xxxxxxxfffffffxxxxxxx',
    'xxxxxxffgggggffxxxxxx',
    'xxxxffgggfffgggffxxxx',
    'xxxxfggfffffffggfxxxx',
    'xxxfggfffffffffggfxxx',
    'xxffgfffffffffffgffxx',
    'xxfggfffffffffffggfxx',
    'xxfgfffffffffffffgfxx',
    'xxfgfffffffffffffgfxx',
    'xxfgfffffffffffffgfxx',
    'xxfggfffffffffffggfxx',
    'xxffgfffffffffffgffxx',
    'xxxfggfffffffffggfxxx',
    'xxxxfggfffffffggfxxxx',
    'xxxxffgggfffgggffxxxx',
    'xxxxxxffgggggffxxxxxx',
    'xxxxxxxfffffffxxxxxxx',
    'xxxxxxxxxxxxxxxxxxxxx',
    'xxxxxxxxxxxxxxxxxxxxx',
  ],
  spawn: [10, 17],
  theme: {
    sky: '#1a0a2a', fog: '#2a0a3a', fogDensity: 0.02, ambient: '#3a2a5a', sun: '#c89aff',
    tiles: { f: '#4a3a5a', g: '#2a1a3a' },
  },
  places: [{ id: 'centro', name: 'Arena del Bucle', text: 'Aquí todo vuelve a empezar.', x: 10, z: 10, r: 9 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_bucle', x: 10, z: 6, group: ['bucle_infinito'], level: 3, boss: true,
      intro: [
        { who: 'bucle_infinito', text: 'Otra vez. Y otra vez. Y otra vez…' },
        { who: 'custodia', text: '(Su voz llega de lejos) ¡Un bucle sin condición de salida! Mira el código de sus ataques: te dice dónde va a golpear.' },
      ],
      onWin: [{ flag: 'bucle_roto' }, { flag: 'u_definitiva' }, { toast: '¡Rompiste el Bucle Infinito!' }],
    },
    { kind: 'exit', id: 'salida_arena', x: 10, z: 18, zone: 'vestibulo', to: [7, 25], label: 'Volver al Archivo', lockedUnless: { flag: 'bucle_roto' }, locked: 'La salida está sellada mientras el Bucle siga girando.' },
  ],
};

export const ARCHIVO: FieldDef = {
  id: 'archivo', name: 'El Archivo', subtitle: 'Donde se guarda todo lo aprendido', color: '#b8893a',
  ui: { accent: '#b8893a', accent2: '#e8d8b0', font: 'Cinzel Decorative' },
  energyName: 'Concentración', coinName: 'Monedas',
  units: [...units, ...CELEB_UNITS], abilities: [...abilities, ...CELEB_ABILITIES], items, maps: [vestibulo, arenaBucle, ...CELEB_MAPS],
  celebrities: CELEB_CODEX,
  shops: [{
    id: 'tienda_archivo', name: 'Copias del Archivo', keeper: 'librero', greet: 'Todo lo que ves fue de alguien. Ahora puede ser tuyo, por unas monedas.',
    stock: [{ item: 'galleta' }, { item: 'cafe' }, { item: 'tinta' }, { item: 'brujula_amundsen' }, { item: 'pinzon_darwin' }, { item: 'lampara_edison' },
      { item: 'quipu', if: { flag: 'escena_caverna' } }],
    upgrades: ['m_vida', 'm_fuerza', 'm_defensa', 'm_concentracion', 'm_critico', 'm_botin', 'm_equipo', 'm_sintonia'],
  }],
  quests: [
    ...CELEB_QUESTS,
    {
      id: 'archivo_corrupto', name: 'El Archivo corrompido', main: true, startIf: { flag: 'zona:vestibulo' },
      steps: [
        { text: 'Habla con la Custodia en el atrio', done: { flag: 'custodia_hablo' }, target: 'npc_custodia' },
        { text: 'Limpia el patio: vence a 5 errores de sintaxis', done: { kills: 'bug_sintaxis', min: 5 }, target: 'bugs_patio' },
        { text: 'Practica en la terminal del atrio', done: { flag: 'practica_1' }, target: 'terminal_practica' },
        { text: 'Vence a 3 nulos en el jardín', done: { kills: 'null_drone', min: 3 }, target: 'nulls_jardin' },
        { text: 'Entra por la Puerta del Bucle', done: { flag: 'zona:arena_bucle' }, target: 'puerta_bucle' },
        { text: 'Rompe el Bucle Infinito', done: { flag: 'bucle_roto' }, target: 'jefe_bucle', zone: 'arena_bucle' },
      ],
      reward: [{ coins: 50 }, { toast: 'Misión cumplida: El Archivo corrompido' }],
    },
    {
      id: 'lecturas', name: 'Lecturas perdidas', startIf: { flag: 'custodia_hablo' },
      steps: [{ text: 'Encuentra los 3 estantes escondidos del Archivo', done: { flagsCount: ['estante_1', 'estante_2', 'estante_3'], min: 3 } }],
      reward: [{ give: 'galleta', qty: 3 }, { coins: 30 }],
    },
    {
      id: 'secretos', name: 'Lo que nadie ve', startIf: { flag: 'custodia_hablo' },
      steps: [{ text: 'Encuentra los 2 cofres secretos', done: { flagsCount: ['secreto_polilla', 'secreto_abaco'], min: 2 } }],
      reward: [{ coins: 40 }],
    },
  ],
};
