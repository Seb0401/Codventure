// La ULS, primer día de clases: el juego empieza aquí. El campus sigue los renders del campus nuevo y el terreno
// real (ver el comentario del mapa más abajo). Los edificios tienen pisos: el aula está en el 2.º piso del pabellón
// de aulas, el laboratorio en el 3.º y la biblioteca en el 2.º del pabellón principal (en el 3.º y el 4.º están las
// aulas de ciencias, en cursos.ts).
// Profesores y compañeros con APODOS PROVISIONALES (inventados): se cambian cuando lleguen los reales.
// El ataque de cada profesor es el ataque firma de su curso (malla.ts). En el laboratorio hay una computadora vieja que
// no debería estar ahí: abre la luz hacia el Archivo, y desde ahí empieza el viaje por la historia.
import type { AbilityDef, MapDef, QuestDef, ShopDef, UnitDef } from '../../types';

const abilities: AbilityDef[] = [
  // Ataques firma de los cursos de primer ciclo (malla.ts)
  { id: 'hola_mundo', name: 'Hola, Mundo', icon: 'teclas', field: 'programacion', description: 'El primer programa de todos, lanzado con orgullo: un proyectil que viaja lejos. Escribe las teclas en orden en el QTE.', element: 'logica', kind: 'attack', shape: 'single', range: 4.5, power: 6, cost: 2, cooldown: 1, fx: 'bolt', qte: 'secuencia', color: '#3ec88a' },
  { id: 'todo_0_1', name: 'Todo es 0 y 1', icon: 'triple', field: 'programacion', description: 'Ráfaga de bits: golpe en los unos, silencio en los ceros. Tres golpes al compás.', element: 'logica', kind: 'attack', shape: 'single', range: 1, power: 3, hits: 3, cost: 2, cooldown: 1, fx: 'slash', qte: 'ritmo', color: '#5ec8ff' },
  // Compañeros (se podrán reclutar más adelante)
  { id: 'pregunta_ia', name: 'Pregúntale a Claude', icon: 'interrogacion', field: 'programacion', description: 'Su IA mascota dispara la respuesta. Casi siempre acierta; afina tú los blancos.', element: 'ingenio', kind: 'attack', shape: 'single', range: 5, power: 5, cost: 2, cooldown: 1, fx: 'bolt', qte: 'blancos', color: '#d97757' },
  { id: 'una_mas', name: '¡Una más!', icon: 'triple', field: 'programacion', description: 'Una serie de golpes contados como repeticiones: for (rep = 0; rep < 4; rep++).', element: 'fisico', kind: 'attack', shape: 'single', range: 1, power: 2, hits: 4, cost: 1, cooldown: 1, fx: 'slash', qte: 'ritmo', color: '#e8323c' },
  { id: 'sprite_8bits', name: 'Sprite de 8 bits', icon: 'estallido', field: 'programacion', description: 'Dibuja un monstruito pixelado que explota en un área chica.', element: 'ingenio', kind: 'attack', shape: 'area', range: 3, area: 1, power: 6, cost: 3, cooldown: 2, fx: 'blast', qte: 'trazar', qteFigura: 'zigzag', color: '#b07aff' },
  { id: 'copiar_pegar', name: 'Ctrl+C, Ctrl+V', icon: 'teclas', field: 'programacion', description: 'Copia el golpe y lo pega dos veces. Recuerda qué copiaste en el QTE.', element: 'logica', kind: 'attack', shape: 'single', range: 4, power: 4, hits: 2, cost: 2, cooldown: 1, fx: 'bolt', qte: 'memoria', color: '#2a8a4a' },
];

const student = { stats: { hp: 26, atk: 5, def: 3, mov: 3, spd: 6, energy: 5 }, element: 'ingenio' as const };

const units: UnitDef[] = [
  // ----- Cafetería -----
  {
    id: 'senora_cafe', name: 'La Señora del Café', title: 'Cafetería de la ULS', field: 'programacion',
    model: { skin: '#b07a52', body: '#f4f0e8', legs: '#3a3a44', accent: '#c83a4a', hair: { style: 'bun', color: '#1a1410' }, top: 'shirt', accessories: ['headscarf'], mouth: 'smile', eyeShape: 'narrow', gear: { main: { shape: 'mug', color: '#f4f0e8' } } },
    stats: { hp: 40, atk: 4, def: 4, mov: 3, spd: 4, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Se sabe el pedido de medio campus. Fía a los de primer ciclo en semana de parciales, pero solo una vez.',
  },
  // ----- Profesores (apodos provisionales) -----
  {
    id: 'profe_pyc', name: 'Profe Punto y Coma', title: 'Introducción a la Programación', field: 'programacion',
    model: { skin: '#d8a882', body: '#5a5a68', legs: '#3a3a44', accent: '#3ec88a', hair: { style: 'sidepart', color: '#8a8a88' }, top: 'suit', accessories: ['glasses', 'mustache'], mouth: 'serious', brow: 'raised', eyeShape: 'narrow', gear: { main: { shape: 'marker', color: '#3ec88a' }, off: { shape: 'book', color: '#2a6a4a' } } },
    stats: { hp: 60, atk: 9, def: 5, mov: 3, spd: 6, energy: 8 }, element: 'logica', abilities: ['hola_mundo'],
    bio: 'Amable pero implacable con los detalles. Revisa cada programa buscando el punto y coma que falta. Su frase: «¿Y el punto y coma?».',
  },
  {
    id: 'profe_binaria', name: 'La Profe Binaria', title: 'Introducción a la Computación', field: 'programacion',
    model: { skin: '#c89070', body: '#2a8a8a', legs: '#2a3a4a', accent: '#5ec8ff', hair: { style: 'bun', color: '#2a1a12' }, top: 'jacket', accessories: ['glasses', 'earrings'], mouth: 'smile', lashes: true, gear: { main: { shape: 'laptop', color: '#5ec8ff' }, off: { shape: 'mug', color: '#f4f0e8' } } },
    stats: { hp: 55, atk: 8, def: 5, mov: 3, spd: 7, energy: 8 }, element: 'logica', abilities: ['todo_0_1'],
    bio: 'Explica todo con ceros y unos, hasta el menú de la cafetería. Dice que una computadora no sabe nada: solo prende y apaga muy rápido.',
  },
  // ----- Compañeros (inventados por ahora) -----
  {
    id: 'prompt', name: 'Prompt', title: 'Le pregunta todo a su IA', field: 'programacion',
    model: { skin: '#c89070', body: '#3a3a4a', legs: '#2a2a38', accent: '#d97757', hair: { style: 'messy', color: '#1a120c' }, top: 'jacket', accessories: ['glasses', 'backpack'], accessoryColor: '#d97757', mouth: 'grin', gear: { main: { shape: 'laptop', color: '#d97757' } } },
    ...student, abilities: ['pregunta_ia'],
    bio: 'Anda con una IA de mascota que flota a su lado y le explica todo. Sabe mucho… aunque a veces no entiende lo que copia. Será tu primer amigo.',
  },
  {
    id: 'claude_mascota', name: 'Claude', title: 'La IA mascota de Prompt', field: 'programacion',
    model: { shape: 'blob', skin: '#d97757', body: '#d97757', eyes: '#fff4e8', scale: 0.65 },
    stats: { hp: 10, atk: 3, def: 2, mov: 4, spd: 8, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Una IA del tamaño de un gato que flota detrás de Prompt. Responde todo con muchas ganas. Si le preguntas, te dirá que revises lo que te responde.',
  },
  {
    id: 'mancuerna', name: 'Mancuerna', title: 'Cuenta todo en repeticiones', field: 'programacion',
    model: { skin: '#b07850', body: '#e8323c', legs: '#2a2a38', accent: '#ffffff', hair: { style: 'buzz', color: '#1a1a1a' }, top: 'shirt', build: 'broad', accessories: ['headband'], accessoryColor: '#ffffff', mouth: 'grin', brow: 'thick', gear: { main: { shape: 'dumbbell', color: '#3a3a42' } } },
    ...student, stats: { hp: 34, atk: 7, def: 4, mov: 3, spd: 6, energy: 4 }, element: 'fisico', abilities: ['una_mas'],
    bio: 'Hace ejercicio entre clase y clase. Piensa en bucles sin darse cuenta: «diez repeticiones, descanso, otra serie». Rival amistoso.',
  },
  {
    id: 'pixel', name: 'Pixel', title: 'Dibuja en los márgenes', field: 'programacion',
    model: { skin: '#e8b48a', body: '#ffd23d', legs: '#3a3a58', accent: '#b07aff', hair: { style: 'bob', color: '#8a3ad8' }, top: 'jacket', accessories: ['earrings'], mouth: 'smile', lashes: true, eyeShape: 'big', gear: { main: { shape: 'tablet', color: '#b07aff' } } },
    ...student, abilities: ['sprite_8bits'],
    bio: 'Entró a Software para hacer videojuegos. Llena los cuadernos de monstruitos pixelados y sabe dónde está todo lo escondido del campus.',
  },
  {
    id: 'excel', name: 'Excel', title: 'Entrega todo primero', field: 'programacion',
    model: { skin: '#d8a07a', body: '#217346', legs: '#2a2a38', accent: '#ffffff', hair: { style: 'sidepart', color: '#2a1a12' }, top: 'suit', accessories: ['glasses'], mouth: 'smirk', brow: 'raised', gear: { main: { shape: 'clipboard', color: '#217346' } } },
    ...student, abilities: ['copiar_pegar'],
    bio: 'Ordena su vida en tablas y siempre entrega antes que nadie. Te declaró su rival en cuanto te vio. No es mala persona: solo muy competitiva.',
  },
  // Mancuerna en modo «serie»: el calentamiento del patio (enseña a esquivar)
  {
    id: 'vigilante', name: 'Don Linterna', title: 'Vigilante de noche', field: 'programacion',
    model: { skin: '#a8754e', body: '#2a3450', legs: '#1e2436', accent: '#ffd23d', hair: { style: 'buzz', color: '#5a5a5a' }, top: 'jacket', build: 'broad', accessories: ['cap', 'mustache'], accessoryColor: '#2a3450', mouth: 'smile', gear: { main: { shape: 'bulb', color: '#ffe680' } } },
    stats: { hp: 40, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: ['una_mas'], kind: 'veloz',
    bio: 'Cuida el campus de noche desde hace veinte años. Dice que ya nada lo asusta. Dice.',
  },
  {
    id: 'sombra_estatica', name: 'Sombra de estática', title: 'Se escapó de la computadora vieja', field: 'programacion',
    model: { shape: 'monster', monster: 'fantasma_null', skin: '#2a1a40', body: '#3a2058', eyes: '#c23cff', aura: '#c23cff', scale: 1.15 },
    stats: { hp: 30, atk: 8, def: 2, mov: 4, spd: 7, energy: 6 },
    growth: { hp: 4, atk: 1.2, def: 0.4 },
    element: 'caos', resist: { logica: 1.4, caos: 0.5 }, abilities: ['puntero_nulo'], kind: 'tirador',
    xp: 26, coins: 10, drops: [{ item: 'cafe', chance: 0.4 }],
    bio: 'De noche, la computadora vieja del tercer piso parpadea y algo sale por la pantalla. Parece un eco, pero sin nadie adentro.',
    lesson: 'Un error que no se arregla no desaparece: espera. Los bugs que se dejan «para mañana» salen de noche.',
  },
  {
    id: 'mancuerna_serie', name: 'Mancuerna (en serie)', title: 'Calentamiento', field: 'programacion',
    model: { skin: '#b07850', body: '#e8323c', legs: '#2a2a38', accent: '#ffffff', hair: { style: 'buzz', color: '#1a1a1a' }, top: 'shirt', build: 'broad', accessories: ['headband'], accessoryColor: '#ffffff', mouth: 'grin', brow: 'angry', gear: { main: { shape: 'dumbbell', color: '#3a3a42' } } },
    stats: { hp: 40, atk: 4, def: 2, mov: 4, spd: 6, energy: 4 }, element: 'fisico', abilities: ['una_mas'], kind: 'veloz',
    xp: 14, coins: 5,
    bio: 'Mancuerna, en plena serie de calentamiento. No pega fuerte, pero no para.',
    lesson: 'Un bucle repite lo mismo varias veces. Las series de Mancuerna también: mira cuántas van y esquiva cuando avisa.',
  },
];

// ----- Campus (Av. Alfonso Ugarte 517) -----
// El terreno real es un cuadrilátero de ~120 × 90 m con la avenida al frente (OpenStreetMap). La distribución sigue
// los renders del campus nuevo: al frente, el pabellón principal (caja de lamas con el logo, columnas en V) y el
// atrio de ingreso de aletas; adentro, el patio con el césped, el café, el anillo, el espejo de agua y la gradería
// curva de madera; al fondo, la plaza en terrazas entre el muro de enredaderas y el pabellón de aulas, que sube a la
// capilla con su campanario. Escala: una casilla ≈ 2 m de planta; un piso ≈ 2,5 casillas de alto.
// Los pisos altos son mapas aparte (`below`): solo el piso, y debajo se ve el campus entero.

const ROWS = [
  'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  'T...........Z33333333333333333333333333333.....................T',
  'T......T....Z3333333ZZZZZZZZZZZZZZ33333333.....................T',
  'T..T........Z3333333ZZZZZZZZZZZZZZ33333333ZZZZZZZZZZZZZZZZZZZ..T',
  'T...........Z3333333ZZZZZZZZZZZZZZ33333333ZfffffffffffffffffZ..T',
  'T...........Z3333333ZZZZZZZZZZZ33333333333ZfffffffffffffffffZ.TT',
  'T....T....T.Z3333333ZZZZZZZZZZZ33333333333ZfffffffffffffZZZfZ..T',
  'T...........Z3333333ZZZZZZZZZZZ33333333333ZfffffffffffffZZZfZ..T',
  'T...........Z3333333ZZZZZZZZZZZ33333333333ZfffffffffffffZZZfZ..T',
  'T.T.........Z3333333Z33Z333Z33Z33333333333ZfffffffffffffZZZfZ..T',
  'T...........Z33333333333333333333333333333ZfffffffffffffffffZ..T',
  'T.....T.....Z33333333333333333333333333333ZfffffffffffffffffZ..T',
  'T...........Z33ZZZZZZZZZZZ33ZZZZZZZZZZZ333ZfffffffffffffffffZT.T',
  'T...........Z22222222222222222222222222222ZfffffffffffffffffZ..T',
  'T...........Z22222222222222222222222222222ZfffffffffffffffffZ..T',
  'T........T..Z22222222222222222222222222222ZfffffffffffffffffZ..T',
  'T...........Z22222222222222222222222222222ZfffffffffffffffffZ..T',
  'T...........Z22ZZZZZZZZZZZ22ZZZZZZZZZZZ222ZfffffffffffffffffZ..T',
  'T..T........Z11111111111111111111111111111ZfffffffffffffffffZ..T',
  'T...........Z11111111111111111111111111111ZfffffffffffffffffZ.TT',
  'T...........Z11111111111111111111111111111ZfffffffffffffffffZ..T',
  'T.......T...Z11111111111111111111111111111ZfffffffffffffffffZ..T',
  'T...........Z11ZZZZZZZZZZZ11ZZZZZZZZZZZ111ZZZZZZZZffZZZZZZZZZ..T',
  'T...........ZppppppppppppppppppppppppppppppppppppppppppppppppppT',
  'T.T.........ZppppppppppppppppppppppppppppppppppppppppppppppppppT',
  'T...........ZppppppppppppppppppppppppppppppppppppppppppppppppppT',
  'T...........ZppppppppppppppppppppppppppppppppppppppppppppppppppT',
  'T..................T...........................................T',
  'T..T................................T..........................T',
  'T..............................................................T',
  'T..............................................................T',
  'T.................................T............................T',
  'T.T....................................................e.......T',
  'T...................................................eeeeeee....T',
  'TpppppppppppppppppppppppppppppppppppppppppppppppppeeeEEEEEeeeppT',
  'TppppppppppppppppppppppppppppppppppppppppppppppppeeEEEDDDEEEeepT',
  'TpppppppppppppppZppppppppppppppppppppppppppppppppeEEDDDDDDDEEepT',
  'Tppppppppppppppppppppp~~~~~~~~~~ppppppppppppppppeeEDDDDDDDDDEepT',
  'Tppppppppppppppppppppp~~~~~~~~~~ppppppppppppppppeEEDDDDDDDDDEEpT',
  'TpppppppppppppppppppppppppppppppppppppppppppppppeEDDDDDDDDDDDEpT',
  'TppppppppppppppppppppppppppppppppppppppppppppppeeEDDDDDDDDDDDEpT',
  'T..ZZZZZZZZZffZZZZZZZZZZZZZZffZZZZZZZZZpZZZZZfffZZZZZp.........T',
  'T..ZffffffffffffffffffffffffffffffffffZpZfffffffffffZpZZZZZZZZ.T',
  'T..ZffffffffffffffffffffffffffffffffffZpZfffffffffffZpZZZZZZZZ.T',
  'T..ZffffffffffffffffffffffffffffffZZZfZpZfffffffffffZpZZZZZZZZ.T',
  'T..ZffffffffffffffffffffffffffffffZZZfZpZfffffffffffZpZZZZZZZZ.T',
  'T..ZffffffffffffffffffffffffffffffZZZfZpZfffffffffffZpZZZZZZZZ.T',
  'T..ZffffffffffffffffffffffffffffffZZZfZpZfffffffffffZpZZZZZZZZ.T',
  'T..ZffffffffffffffffffffffffffffffffffZpZfffffffffffZpZZZZZZZZ.T',
  'T..ZffffffffffffffffffffffffffffffffffZpZfffffffffffZpZZZZZZZZ.T',
  'T..ZZZZZZZZZZZZZZZZZffZZZZZZZZZZZZZZZZZpZfffffffffffZpZZZZZZZZ.T',
  'TpppppppppppppppppppppppppppppppppppppppZZZZZfffZZZZZppppppppppT',
  'TpppppppZZZZZZZZZZZZpppZZZppppZZZppppppppppppppppppppppppppppppT',
  'TppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppT',
  'TrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrT',
  'TrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrT',
  'TrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrT',
  'TppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppppT',
  'T....H..H..H.....H..H..H.....H..H..H.....H..H..H.....H..H..H...T',
  'T..............................................................T',
  'TT...T...T...T...T...T...T...T...T...T...T...T...T...T...T...T.T',
  'T..T...T...T...T...T...T...T...T...T...T...T...T...T...T...T...T',
  'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
];

const theme = {
  sky: '#a8d4f0', fog: '#d4e8f4', fogDensity: 0.006, ambient: '#a8a090', sun: '#fff6e4', tidy: true,
  tiles: { '.': '#7cbf5a', ',': '#8ccc66', p: '#e8dcc0', f: '#e4ddd0', '#': '#f0ece4', r: '#4a4a52', '~': '#2a3a46', Z: '#d6c8a8', '1': '#e2d6bc', '2': '#e6dcc4', '3': '#eae0ca', e: '#b8784a', E: '#a86c40', D: '#b8784a' },
  props: { tree: '#4f9a44', trunk: '#6a4a2a', rock: '#c8bca0', building: '#efe6d2', roof: '#c86a3a' },
};

const jardineras = [[15, 12, 11], [28, 12, 11], [15, 17, 11], [28, 17, 11], [15, 22, 11], [28, 22, 11]];
const cafe = [[4, 35], [7, 35], [10, 35], [4, 38], [7, 38], [10, 38]];

const campus: MapDef = {
  id: 'campus', name: 'ULS: campus', rows: ROWS,
  spawn: [46, 53],
  theme,
  structures: [
    { kind: 'principal', x: 3, z: 41, w: 36, d: 10, h: 4, stairs: [31, 3, 3, 4], doors: [[9, 0], [10, 0], [25, 0], [26, 0], [17, 9], [18, 9], [18, 1], [22, 1], [26, 1], [30, 1]] },
    { kind: 'atrio', x: 40, z: 41, w: 13, d: 11, doors: [[5, 0], [6, 0], [7, 0], [5, 10], [6, 10], [7, 10]] },
    { kind: 'admin', x: 54, z: 42, w: 8, d: 9 },
    { kind: 'aulas', x: 42, z: 3, w: 19, d: 20, h: 9, stairs: [14, 3, 3, 4], doors: [[8, 19], [9, 19], [1, 5], [1, 14]] },
    { kind: 'capilla', x: 20, z: 2, w: 14, d: 8, y: 1.05 },
    { kind: 'muro', x: 12, z: 1, d: 26, h: 4.5 },
    { kind: 'letrero', x: 8, z: 52, w: 12 },
    { kind: 'jardinera', x: 23, z: 52, w: 3 }, { kind: 'jardinera', x: 30, z: 52, w: 3 },
    ...jardineras.map(([x, z, w]) => ({ kind: 'jardinera', x, z, w, y: z === 12 ? 0.7 : z === 17 ? 0.35 : 0.07, h: 0.7 })),
    ...[[17, 14], [32, 14], [17, 19], [32, 19], [20, 24], [31, 24]].map(([x, z]) => ({ kind: 'banca', x, z, w: 2, solid: true })),
    { kind: 'anillo', x: 16, z: 36 },
    ...cafe.map(([x, z]) => ({ kind: 'mesa_cafe', x, z, solid: true })),
    { kind: 'pingpong', x: 55, z: 36, w: 2, solid: true },
    // Planta baja del pabellón principal: la cafetería
    { kind: 'mostrador', x: 5, z: 43, w: 3, solid: true },
    ...[[11, 44], [15, 44], [11, 47], [15, 47]].map(([x, z]) => ({ kind: 'mesa_cafe', x, z, solid: true })),
    // Planta baja de aulas: sala de estudio
    ...[[45, 13], [45, 17], [50, 13], [50, 17]].map(([x, z]) => ({ kind: 'mesa', x, z, w: 2, solid: true })),
  ],
  places: [
    { id: 'ingreso', name: 'Ingreso de la ULS', text: 'Av. Alfonso Ugarte. Primer día de clases.', x: 46, z: 53, r: 3 },
    { id: 'atrio', name: 'El atrio', text: 'Doble altura, aletas de sillar y el cielo en el techo.', x: 46, z: 46, r: 4 },
    { id: 'patio', name: 'Patio del anillo', text: 'Césped, el café y el espejo de agua.', x: 18, z: 34, r: 7 },
    { id: 'graderia', name: 'La gradería', text: 'Madera tibia al sol. Alguien juega ping pong.', x: 54, z: 35, r: 5 },
    { id: 'plaza', name: 'Plaza de las terrazas', text: 'Sube en escalones hasta la capilla.', x: 27, z: 18, r: 7 },
    { id: 'capilla', name: 'La capilla', text: 'Vigas de madera y el campanario oscuro.', x: 25, z: 10, r: 3 },
    { id: 'cafeteria', name: 'Cafetería', text: 'Huele a café y a pan con chicharrón.', x: 9, z: 45, r: 5 },
    { id: 'aulas', name: 'Pabellón de aulas', text: 'Sala de estudio. La escalera sube a las aulas.', x: 50, z: 15, r: 6 },
    { id: 'jardin', name: 'Jardín del muro', text: 'Detrás del muro de enredaderas, el campus se calla.', x: 6, z: 14, r: 5 },
  ],
  wanderers: [
    { unit: 'estudiante_a', lines: ['¿Ya viste tu horario? Yo me perdí dos veces.', 'La cafetería está en el pabellón principal. El pan con chicharrón se acaba temprano.', '¡Voy tarde a Comunicación!'] },
    { unit: 'estudiante_b', lines: ['En el laboratorio del tercer piso hay una compu viejísima. Nadie sabe de quién es.', 'El Profe Punto y Coma revisa hasta los comentarios.', 'Desde la gradería se ve todo el patio.'] },
    { unit: 'estudiante_c', lines: ['Pixel dibujó a todos los profes. Están igualitos.', 'La capilla queda arriba de las terrazas.', 'Dicen que el anillo del patio brilla de noche.'] },
    { unit: 'estudiante_a', lines: ['¿Ping pong? El que pierde invita la gaseosa.', 'Las aulas están en el segundo piso del pabellón de atrás.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_excel', x: 46, z: 47, unit: 'excel', facing: 0, if: { any: [{ notFlag: 'excel_hablo' }, { franja: 'manana' }] },
      talks: [
        { if: { notFlag: 'excel_hablo' }, lines: [
          { who: 'excel', text: '¿Primer ciclo de Software? Yo también. Ya tengo el horario en una tabla, con colores.' },
          { who: 'excel', text: 'Primera clase: Introducción a la Programación, segundo piso del pabellón de aulas, al fondo pasando el patio. Yo voy a llegar primero. Y voy a sacar la nota más alta.' },
          { who: 'yo', text: '…¿Es una competencia?' },
          { who: 'excel', text: 'Ahora sí. Desde este momento eres mi rival. Encantada.' },
        ], actions: [{ flag: 'excel_hablo' }] },
        { lines: [{ who: 'excel', text: 'No te distraigas. El pabellón de aulas está al fondo, a la derecha de la plaza. La escalera está adentro.' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_prompt', x: 27, z: 24, unit: 'prompt', facing: 0, if: { any: [{ notFlag: 'prompt_hablo' }, { franja: ['manana', 'tarde'] }] },
      talks: [
        { if: { notFlag: 'prompt_hablo' }, lines: [
          { who: 'prompt', text: '¡Hola! ¿También eres nuevo? Yo soy Prompt. Bueno, así me dicen. Y este es Claude.' },
          { who: 'claude_mascota', text: '¡Hola! Encantado. ¿Quieres que te resuma el sílabo completo en tres puntos?' },
          { who: 'prompt', text: 'Le pregunto todo. Aunque el profe dice que si no entiendo lo que me responde, no sirve de nada…' },
          { who: 'yo', text: 'Suena a que el profe tiene razón.' },
          { who: 'prompt', text: 'Ya sé, ya sé. Oye, ¿vamos juntos al laboratorio después? Dicen que hay una compu rarísima en el tercer piso.' },
        ], actions: [{ flag: 'prompt_hablo' }] },
        { lines: [{ who: 'prompt', text: 'Claude dice que Mancuerna está en el césped del patio. Te va a querer hacer calentar, ya verás.' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_claude', x: 28, z: 24, unit: 'claude_mascota', facing: 0, if: { any: [{ notFlag: 'prompt_hablo' }, { franja: ['manana', 'tarde'] }] },
      talks: [
        { lines: [
          { who: 'claude_mascota', text: '¿Quieres saber qué es la recursión? Para entender la recursión, primero hay que entender la recursión.' },
          { who: 'claude_mascota', text: '(Bip.) Era un chiste. Pero revisa siempre lo que te respondo. Yo también me equivoco.' },
        ] },
      ],
    },
    {
      kind: 'npc', id: 'npc_mancuerna', x: 9, z: 30, unit: 'mancuerna', facing: Math.PI / 2, if: { all: [{ notFlag: 'sparring' }, { franja: ['manana', 'mediodia', 'tarde'] }] },
      talks: [
        { lines: [
          { who: 'mancuerna', text: '¡Ocho! ¡Nueve! ¡Diez! …Descanso. ¿Nuevo? Yo soy Mancuerna. Programar es como entrenar: repeticiones.' },
          { who: 'mancuerna', text: 'Un bucle es una serie: haces lo mismo N veces y paras. Si no paras, te lesionas. O se cuelga el programa.' },
          { who: 'mancuerna', text: '¿Calentamos? Te lanzo una serie. Fíjate cuando aviso el golpe y esquiva. ¡Vamos!' },
        ], actions: [{ flag: 'sparring' }, { toast: 'Calentamiento: vence a Mancuerna (esquiva cuando avise)' }] },
      ],
    },
    {
      kind: 'enemy', id: 'sparring_mancuerna', x: 11, z: 30, group: ['mancuerna_serie'], level: 1,
      if: { all: [{ flag: 'sparring' }, { notFlag: 'sparring_ok' }] },
      onWin: [{ flag: 'sparring_ok' }, { toast: '¡Buen calentamiento!' }],
    },
    {
      kind: 'npc', id: 'npc_mancuerna_2', x: 8, z: 30, unit: 'mancuerna', facing: Math.PI / 2, if: { all: [{ flag: 'sparring_ok' }, { franja: ['manana', 'mediodia', 'tarde'] }] },
      talks: [
        { if: { notFlag: 'mancuerna_final' }, lines: [
          { who: 'mancuerna', text: '¡Uf! Buena serie. Tienes reflejos. La próxima vez, cuento hasta veinte.' },
          { who: 'mancuerna', text: 'Toma, un plátano. Potasio. Para el cerebro y para los músculos.' },
        ], actions: [{ give: 'galleta', qty: 2 }, { flag: 'mancuerna_final' }] },
        { lines: [{ who: 'mancuerna', text: '¡Una más! Siempre una más.' }], actions: [{ heal: true }] },
      ],
    },
    { kind: 'chest', id: 'cofre_capilla', x: 14, z: 3, items: [{ id: 'galleta', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_capilla' },
    { kind: 'sign', id: 'cartel_uls', x: 13, z: 53, model: 'oculto',
      talks: [{ lines: [{ who: 'narrador', text: '«Universidad La Salle», en letras de bronce sobre el sillar. Debajo, un horario pegado con cinta: Introducción a la Programación, 8:00, pabellón de aulas, segundo piso.' }] }] },
    { kind: 'sign', id: 'puerta_capilla', x: 25, z: 9, model: 'oculto',
      talks: [{ lines: [{ who: 'narrador', text: 'La puerta de madera de la capilla está entreabierta. Adentro huele a cera y a madera. Por un momento, el campus entero está en silencio.' }], actions: [{ heal: true }] }] },
    // ----- Mundo vivo: al mediodía todos almuerzan en la cafetería -----
    { kind: 'npc', id: 'npc_excel_cafe', x: 13, z: 44, unit: 'excel', facing: -Math.PI / 2, if: { all: [{ flag: 'excel_hablo' }, { franja: 'mediodia' }] },
      talks: [{ lines: [
        { who: 'excel', text: 'Almuerzo en doce minutos exactos. Lo tengo en la tabla: columna «comer», fila «rápido».' },
        { who: 'excel', text: 'Ya repasé lo de la tarde. ¿Tú? …Pregunta retórica.' },
      ] }] },
    { kind: 'npc', id: 'npc_prompt_cafe', x: 12, z: 46, unit: 'prompt', facing: Math.PI, if: { all: [{ flag: 'prompt_hablo' }, { franja: 'mediodia' }] },
      talks: [{ lines: [
        { who: 'prompt', text: 'Le pregunté a Claude qué almorzar. Me dijo que eso lo decido yo. ¿Para qué sirve, entonces?' },
        { who: 'prompt', text: '…Bueno, pan con chicharrón. Esa sí la sabía.' },
      ] }] },
    // ----- La noche: el campus se vacía y algo sale de la computadora vieja -----
    { kind: 'npc', id: 'npc_vigilante', x: 47, z: 50, unit: 'vigilante', facing: Math.PI, if: { franja: 'noche' },
      talks: [
        { if: { notFlag: 'vigilante_hablo' }, once: 'vigilante_hablo', lines: [
          { who: 'vigilante', text: '¿Todavía aquí? Las clases terminaron hace rato, joven. Yo soy el vigilante. Me dicen Don Linterna.' },
          { who: 'vigilante', text: 'Veinte años cuidando el campus. Nada me asusta. Pero de noche, por el patio y la capilla, andan unas cosas…' },
          { who: 'vigilante', text: 'Bichos. Como errores de computadora, pero con patas. Y una sombra morada que baja del tercer piso.' },
          { who: 'vigilante', text: 'Si te cansas, siéntate en la gradería. O vente aquí a la caseta, que hay café.' },
        ] },
        { lines: [{ who: 'vigilante', text: '¿Un cafecito? Descansa un rato, que ya va a amanecer.' }],
          choices: [{ text: 'Descansar hasta la mañana', actions: [{ heal: true }, { descansar: true }] }, { text: 'Seguir explorando' }] },
      ] },
    { kind: 'sign', id: 'banca_graderia', x: 52, z: 34, model: 'oculto',
      talks: [{ lines: [{ who: 'narrador', text: 'La madera de la gradería todavía guarda el calor del sol. Desde aquí se ve todo el patio.' }],
        choices: [{ text: 'Descansar un rato', actions: [{ heal: true }, { descansar: true }] }, { text: 'Seguir' }] }] },
    { kind: 'enemy', id: 'noche_bugs_patio', x: 18, z: 33, group: ['bug_sintaxis', 'bug_sintaxis', 'bug_sintaxis'], level: 2, spread: 2, if: { all: [{ flag: 'clase_1' }, { franja: 'noche' }] } },
    { kind: 'enemy', id: 'noche_nulls_plaza', x: 27, z: 27, group: ['null_drone', 'bug_sintaxis'], level: 2, spread: 2, if: { all: [{ flag: 'clase_1' }, { franja: 'noche' }] } },
    { kind: 'enemy', id: 'noche_sombra', x: 25, z: 13, group: ['sombra_estatica'], level: 3, if: { all: [{ flag: 'pc_vieja' }, { franja: 'noche' }] } },
    { kind: 'npc', id: 'npc_senora_cafe', x: 8, z: 43, unit: 'senora_cafe', facing: 0,
      talks: [
        { if: { notFlag: 'cafe_conocida' }, once: 'cafe_conocida', lines: [
          { who: 'senora_cafe', text: '¡Primer ciclo! Se te nota en la cara de perdido. Aquí se paga con créditos, los que ganas resolviendo cosas.' },
          { who: 'senora_cafe', text: 'Y si quieres rendir más, también vendo «mejoras»: dormir bien, practicar, paciencia… Lo que ningún profe te vende.' },
        ], actions: [{ tienda: 'cafeteria' }] },
        { lines: [{ who: 'senora_cafe', text: '¿Lo de siempre, joven?' }], actions: [{ tienda: 'cafeteria' }] },
      ] },
    { kind: 'sign', id: 'menu_cafeteria', x: 6, z: 44, model: 'oculto',
      talks: [{ lines: [{ who: 'narrador', text: 'MENÚ: café pasado, pan con chicharrón, queso helado (solo viernes). Abajo, a mano: «0 y 1 no son un precio».' }] }] },
    { kind: 'exit', id: 'subir_principal', x: 34, z: 48, zone: 'principal_p2', to: [35, 43], label: 'Subir a la biblioteca', look: 'escalera' },
    { kind: 'exit', id: 'subir_aulas', x: 56, z: 10, zone: 'aulas_p2', to: [57, 4], label: 'Subir al 2.º piso', look: 'escalera' },
  ],
};

/** Un piso alto: copia del tema y el campus debajo. */
export const upper = (id: string, name: string, level: number, rows: string[], spawn: [number, number]): Omit<MapDef, 'entities' | 'places' | 'structures'> => ({
  id, name, rows, spawn, theme, below: { map: 'campus', level },
});

const aulasP2: MapDef = {
  ...upper('aulas_p2', 'ULS: aulas, 2.º piso', 1, [
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxkkkkkkkkkkkkkkkkkkkxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooookkkokxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxkkooooooooooookkkokxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxooooooooooooookkkokxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooookkkokxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxkkooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxkkooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxooooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxkkooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxkkkkkkkkkkkkkkkkkkkxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
], [57, 4]),
  structures: [
    { kind: 'pizarra', x: 45, z: 4, w: 5, solid: true },
    ...[45, 47, 49, 51].flatMap((x) => [8, 10, 12].map((z) => ({ kind: 'pupitre', x, z, solid: true }))),
    ...[[54, 16], [54, 19]].map(([x, z]) => ({ kind: 'banca', x, z, w: 2, solid: true })),
  ],
  places: [
    { id: 'aula', name: 'Aula 201', text: 'Huele a plumón nuevo.', x: 48, z: 8, r: 5 },
    { id: 'balcon_aulas', name: 'Balcón', text: 'Abajo, la plaza y la capilla.', x: 42, z: 12, r: 2 },
  ],
  wanderers: [{ unit: 'estudiante_b', lines: ['¿Esta es el aula 201? ¿O la 102 al revés?', 'Desde el balcón se ve la capilla.'] }],
  onEnter: [{
    // Examen sorpresa: a veces, al entrar en horario de clase (una vez por día como mucho)
    id: 'examen_sorpresa', chance: 0.35, daily: true, if: { all: [{ flag: 'clase_1' }, { franja: ['manana', 'tarde'] }] },
    lines: [
      { who: 'profe_pyc', text: 'Justo a tiempo. Guarden todo: examen sorpresa. Tres preguntas, sin Claude y sin mirar al costado.' },
      { who: 'excel', text: '(Lo sabía. Lo tenía en la tabla.)' },
    ],
    actions: [{ reto: { count: 3, pass: 2, title: 'Examen sorpresa' },
      onPass: [{ coins: 20 }, { fichas: 1 }, { toast: 'Examen sorpresa aprobado: +20 créditos y 1 ficha' }],
      onFail: [{ toast: '«Repase y la próxima sale mejor. Las sorpresas vuelven.»' }] }],
  }],
  entities: [
    {
      kind: 'npc', id: 'npc_profe_pyc', x: 47, z: 6, unit: 'profe_pyc', facing: 0, if: { any: [{ notFlag: 'clase_1' }, { franja: ['manana', 'mediodia', 'tarde'] }] },
      talks: [
        { if: { notFlag: 'clase_1' }, lines: [
          { who: 'profe_pyc', text: 'Bienvenidos a Introducción a la Programación. Primera regla: la computadora hace exactamente lo que le dicen. Ni más, ni menos.' },
          { who: 'profe_pyc', text: 'Un programa es un algoritmo: pasos claros, en orden. Si cambian el orden, cambia el resultado. Y si falta un punto y coma…' },
          { who: 'excel', text: '¡No compila!' },
          { who: 'profe_pyc', text: 'Exacto. A ver usted, el de atrás: tres preguntas rápidas.' },
        ], actions: [{ reto: { concepts: ['algoritmo', 'secuencia'], count: 3, pass: 2, title: 'Primera clase: algoritmos' },
          onPass: [{ learn: 'hola_mundo' }, { flag: 'clase_1' }, { flag: 'u_cartas' }, { codex: 'concepto:algoritmo' }, { toast: 'Nueva carta: Hola, Mundo (escribe las teclas en orden)' }],
          onFail: [{ toast: 'El profe te mira por encima de los lentes. Vuelve a intentarlo.' }] }] },
        { lines: [
          { who: 'profe_pyc', text: 'Todo programa empieza con un «Hola, Mundo». Úselo bien. ¿Y el punto y coma?' },
          { who: 'profe_pyc', text: 'Le dejé código con errores en la pizarra. Arréglelo y le cuento como participación.' },
        ], actions: [{ heal: true }, { minijuego: { tipo: 'reparar', rival: 'profe_pyc', title: 'La pizarra con errores' },
          onWin: [{ coins: 15 }, { toast: 'Participación: +15 monedas' }],
          onLose: [{ toast: '«Revise línea por línea. La computadora no adivina.»' }] }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_excel_aula', x: 53, z: 8, unit: 'excel', facing: Math.PI, if: { all: [{ flag: 'excel_hablo' }, { franja: ['manana', 'tarde'] }] },
      talks: [
        { if: { notFlag: 'clase_1' }, lines: [{ who: 'excel', text: 'Llegué primero. Obviamente. Siéntate, que el profe ya va a empezar.' }] },
        { if: { notFlag: 'excel_duelo' }, lines: [
          { who: 'excel', text: 'Tres de tres. ¿Y tú? …No me digas. Igual voy ganando.' },
          { who: 'excel', text: '¿Un duelo? Preguntas rápidas. El que responde primero y bien, gana. Tres corazones cada uno.' },
        ], actions: [{ minijuego: { tipo: 'duelo', rival: 'excel', skill: 0.55, title: 'Duelo contra Excel' },
          onWin: [{ flag: 'excel_duelo' }, { coins: 25 }, { toast: 'Le ganaste a Excel: +25 monedas' }],
          onLose: [{ toast: 'Excel anota tu nombre en su tabla. Columna: «Rivales vencidos».' }] }] },
        { lines: [
          { who: 'excel', text: 'Me ganaste una vez. Una. Ya actualicé la tabla. ¿Revancha?' },
        ], actions: [{ minijuego: { tipo: 'duelo', rival: 'excel', skill: 0.7, title: 'Revancha contra Excel' },
          onWin: [{ coins: 10 }, { toast: 'Ganaste la revancha: +10 monedas' }],
          onLose: [{ toast: '«Uno a uno. Esto no se queda así.»' }] }] },
      ],
    },
    { kind: 'exit', id: 'bajar_aulas_2', x: 56, z: 5, zone: 'campus', to: [57, 11], label: 'Bajar a la planta baja', look: 'escalera' },
    { kind: 'exit', id: 'subir_aulas_2', x: 58, z: 5, zone: 'aulas_p3', to: [57, 11], label: 'Subir al 3.er piso', look: 'escalera' },
  ],
};

const aulasP3: MapDef = {
  ...upper('aulas_p3', 'ULS: aulas, 3.er piso', 2, [
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxkkkkkkkkkkkkkkkkkkkxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooookkkokxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxkkooooooooooookkkokxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxooooooooooooookkkokxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooookkkokxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxkkooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxkkooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxooooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxkkooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxokooooooooooooooookxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxkkkkkkkkkkkkkkkkkkkxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
], [57, 11]),
  structures: [
    ...[45, 47, 49, 51, 53].flatMap((x) => [8, 12].map((z) => ({ kind: 'pc', x, z, solid: true, color: (x + z) % 4 ? '#5ec8ff' : '#3ec88a' }))),
    { kind: 'pizarra', x: 45, z: 4, w: 4, solid: true },
    { kind: 'pc_vieja', x: 58, z: 20, solid: true },
  ],
  places: [
    { id: 'lab', name: 'Laboratorio de cómputo', text: 'Ventiladores zumbando.', x: 49, z: 10, r: 5 },
  ],
  onEnter: [
    {
      // Examen sorpresa de la Profe Binaria: reparar código en la pizarra
      id: 'examen_binaria', chance: 0.35, daily: true, if: { all: [{ flag: 'clase_2' }, { franja: ['manana', 'tarde'] }] },
      lines: [{ who: 'profe_binaria', text: 'Llegas justo. Hay código con errores en todas las pantallas. Quien lo arregle, se va temprano.' }],
      actions: [{ minijuego: { tipo: 'reparar', rival: 'profe_binaria', title: 'Examen sorpresa: el laboratorio' },
        onWin: [{ coins: 20 }, { fichas: 1 }, { toast: 'Examen sorpresa aprobado: +20 créditos y 1 ficha' }],
        onLose: [{ toast: '«Uno y cero. Hoy fue cero. Mañana, uno.»' }] }],
    },
    {
      // De noche, la computadora vieja se prende sola (una vez por noche)
      id: 'pc_noche', daily: true, if: { all: [{ flag: 'pc_vieja' }, { franja: 'noche' }] },
      lines: [
        { who: 'narrador', text: 'El laboratorio está a oscuras. Solo brilla la computadora vieja del fondo: en la pantalla corren líneas de código que nadie escribe.' },
        { who: 'narrador', text: 'Algunas tienen errores. Cada error que pasa parpadea y se escapa por la ventana, hacia la capilla.' },
      ],
      actions: [{ minijuego: { tipo: 'pesca', title: 'La pantalla de la computadora vieja' },
        onWin: [{ fichas: 1 }, { toast: 'La pantalla se calma. Algo brilla en la bandeja: 1 ficha' }],
        onLose: [{ toast: 'Se escaparon varios. Esta noche habrá más sombras en el campus.' }] }],
    },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_profe_binaria', x: 47, z: 6, unit: 'profe_binaria', facing: 0, if: { any: [{ notFlag: 'clase_2' }, { franja: ['manana', 'mediodia', 'tarde'] }] },
      talks: [
        { if: { notFlag: 'clase_1' }, lines: [{ who: 'profe_binaria', text: 'Mi clase es después de Programación. Primero baja al aula 201: el Profe Punto y Coma no espera a nadie.' }] },
        { if: { notFlag: 'clase_2' }, lines: [
          { who: 'profe_binaria', text: 'Introducción a la Computación. Una computadora no sabe nada: solo prende y apaga muy, muy rápido. Uno y cero.' },
          { who: 'profe_binaria', text: 'Con esos unos y ceros guarda números, letras, colores… Eso es una variable: una caja con nombre que guarda un valor de cierto tipo.' },
          { who: 'profe_binaria', text: 'A ver qué tanto recuerdan del colegio.' },
        ], actions: [{ reto: { concepts: ['variable', 'tipo_dato'], count: 2, pass: 1, title: 'Todo es 0 y 1' },
          onPass: [{ flag: 'clase_2' }, { codex: 'concepto:variable' }, { toast: '¡Clase aprobada!' }],
          onFail: [{ toast: 'Casi. La profe te deja intentarlo otra vez.' }] }] },
        { if: { notFlag: 'pc_vieja' }, lines: [
          { who: 'profe_binaria', text: 'Bien hecho. Ah, y no toquen la computadora del fondo. No es del laboratorio. Nadie sabe quién la trajo.' },
          { who: 'profe_binaria', text: '…Aunque si yo fuera estudiante, la tocaría.' },
        ] },
        { lines: [{ who: 'profe_binaria', text: 'Esa luz en el fondo… no está en el inventario del laboratorio. Ten cuidado.' }] },
      ],
    },
    {
      kind: 'sign', id: 'pc_vieja', x: 58, z: 20, model: 'oculto',
      talks: [
        { if: { notFlag: 'clase_2' }, lines: [{ who: 'narrador', text: 'Una computadora viejísima, con monitor de tubo. La pantalla verde parpadea. La profe está mirando: mejor después de clase.' }] },
        { if: { notFlag: 'pc_vieja' }, lines: [
          { who: 'narrador', text: 'Un monitor de tubo beige, de esos que ya no existen. Nadie la conectó, pero está encendida.' },
          { who: 'narrador', text: '> HOLA, ESTUDIANTE. ¿QUIERES SABER DE DÓNDE VIENE TODO ESTO? [S/N]' },
          { who: 'yo', text: '…S.' },
          { who: 'narrador', text: 'La pantalla se derrama en luz. Detrás de ti, el aire se abre como la página de un libro.' },
          { who: 'prompt', text: '(Desde la puerta) ¡¿Qué hiciste?! …Claude dice que eso no figura en ninguna documentación.' },
        ], actions: [{ flag: 'pc_vieja' }, { toast: 'Se abrió una luz en el laboratorio' }] },
        { lines: [{ who: 'narrador', text: '> EL ARCHIVO TE ESPERA.' }] },
      ],
    },
    // Tecnologías: cada una tiene su zona y se entra por una computadora del laboratorio
    { kind: 'exit', id: 'pc_python', x: 50, z: 16, field: 'python', zone: 'isla', to: [20, 29], label: 'Una computadora con una serpiente en la pantalla',
      lockedUnless: { flag: 'clase_2' }, locked: 'La pantalla pide una clave. «Primero aprueba Introducción a la Computación.»' },
    { kind: 'exit', id: 'pc_git', x: 52, z: 16, field: 'git', zone: 'arbol', to: [21, 33], label: 'Una computadora con una terminal abierta y un árbol de ramas',
      lockedUnless: { flag: 'clase_2' }, locked: 'La pantalla pide una clave. «Primero aprueba Introducción a la Computación.»' },
    { kind: 'exit', id: 'pc_web', x: 48, z: 16, field: 'web', zone: 'ciudad', to: [23, 34], label: 'Una computadora con el navegador abierto en una ciudad',
      lockedUnless: { flag: 'clase_2' }, locked: 'La pantalla pide una clave. «Primero aprueba Introducción a la Computación.»' },
    { kind: 'exit', id: 'pc_java', x: 46, z: 16, field: 'java', zone: 'cafe', to: [19, 31], label: 'Una computadora con una taza de café humeante en la pantalla',
      lockedUnless: { flag: 'clase_2' }, locked: 'La pantalla pide una clave. «Primero aprueba Introducción a la Computación.»' },
    { kind: 'exit', id: 'portal_archivo', x: 55, z: 19, field: 'archivo', zone: 'vestibulo', to: [11, 14], label: 'La luz de la computadora vieja', if: { flag: 'pc_vieja' } },
    { kind: 'sign', id: 'cuarto_piso', x: 56, z: 10, model: 'sign',
      talks: [{ lines: [{ who: 'narrador', text: '«4.º piso: aulas 401 a 403. 5.º piso: aulas 501 a 503». Alguien agregó con plumón: «Los finales son de verdad. Lleven pan con chicharrón».' }] }] },
    { kind: 'exit', id: 'subir_aulas_3', x: 58, z: 5, zone: 'aulas_p4', to: [57, 11], label: 'Subir al 4.º piso', look: 'escalera',
      lockedUnless: { flag: 'clase_2' }, locked: '«Aulas de segundo ciclo». Primero aprueba Introducción a la Computación.' },
    { kind: 'exit', id: 'bajar_aulas_3', x: 58, z: 10, zone: 'aulas_p2', to: [57, 4], label: 'Bajar al 2.º piso', look: 'escalera' },
  ],
};

const principalP2: MapDef = {
  ...upper('principal_p2', 'ULS: biblioteca', 1, [
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxkkkkkkkkkkkkkkkkkoookoookoookoookookxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxkoooooooooooooookkokkkokkkokkkokkkkkxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxkooooooooooooooooooooooooooooooooookxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxkooooooooooooooooooooooooooooookkkokxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxkooooooooooooooooooooooooooooookkkokxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxkooooooooooooooooooooooooooooookkkokxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxkooooooooooooooooooooooooooooookkkokxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxkooooooooooooooooooooooooooooooooookxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxkooooooooooooooooooooooooooooooooookxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
], [35, 43]),
  structures: [
    ...[5, 7, 9, 11, 13, 15].map((x) => ({ kind: 'estante', x, z: 48, w: 2, solid: true })),
    ...[[6, 44], [10, 44], [14, 44], [20, 46], [24, 46], [28, 46]].map(([x, z]) => ({ kind: 'mesa', x, z, w: 2, solid: true })),
  ],
  places: [
    { id: 'biblioteca', name: 'Biblioteca', text: 'Silencio. Bueno, casi.', x: 10, z: 45, r: 6 },
    { id: 'balcon', name: 'Balcón del patio', text: 'Desde aquí se ve todo el patio.', x: 28, z: 41, r: 4 },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_pixel', x: 26, z: 41, unit: 'pixel', facing: Math.PI, if: { any: [{ notFlag: 'pixel_hablo' }, { franja: ['manana', 'mediodia', 'tarde'] }] },
      talks: [
        { if: { notFlag: 'pixel_hablo' }, lines: [
          { who: 'pixel', text: 'No te muevas… ¡listo! Te dibujé desde aquí arriba. Tienes cara de personaje principal.' },
          { who: 'pixel', text: 'Yo soy Pixel. Quiero hacer videojuegos. Por eso me fijo en todo: en cada juego hay cosas escondidas, y en este campus también.' },
          { who: 'pixel', text: 'Arriba de las terrazas, entre el muro de las enredaderas y la capilla, hay algo. Lo dibujé, pero no lo abrí. Te lo dejo.' },
        ], actions: [{ flag: 'pixel_hablo' }] },
        { if: { notFlag: 'pixel_pesca' }, lines: [
          { who: 'pixel', text: 'Estoy dibujando el patio en 8 bits. El anillo es lo más difícil: los círculos en píxeles nunca quedan redondos.' },
          { who: 'pixel', text: 'Oye, mi jueguito tiene bichos. Literal: pasan líneas de código con bugs. ¿Me ayudas a pescarlos?' },
        ], actions: [{ minijuego: { tipo: 'pesca', rival: 'pixel', title: 'Los bugs de Pixel' },
          onWin: [{ flag: 'pixel_pesca' }, { give: 'galleta', qty: 2 }, { toast: 'Pixel te da 2 galletas' }],
          onLose: [{ toast: '«Se escaparon… Los bugs son así. ¿Otra?»' }] }] },
        { lines: [{ who: 'pixel', text: 'Sin bugs mi juego corre a 60 cuadros. ¿Pescamos otra tanda?' }],
          actions: [{ minijuego: { tipo: 'pesca', rival: 'pixel', title: 'Otra tanda de bugs' }, onWin: [{ coins: 8 }] }] },
      ],
    },
    { kind: 'sign', id: 'terminal_biblio', x: 18, z: 44, model: 'terminal',
      talks: [{ lines: [{ who: 'narrador', text: 'Catálogo de la biblioteca. Búsqueda: «cómo aprobar Programación». Resultados: 0. Sugerencia: «practicar».' }] }] },
    { kind: 'exit', id: 'subir_principal_2', x: 36, z: 48, zone: 'principal_p3', to: [35, 43], label: 'Subir a las aulas de ciencias', look: 'escalera',
      lockedUnless: { flag: 'clase_1' }, locked: '«Aulas de ciencias». Primero ve a tu primera clase: aula 201, pabellón de aulas.' },
    { kind: 'exit', id: 'bajar_principal', x: 34, z: 43, zone: 'campus', to: [35, 49], label: 'Bajar a la cafetería', look: 'escalera' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'primer_dia', name: 'Primer día en la ULS', main: true,
    steps: [
      { text: 'Habla con la estudiante del atrio', done: { flag: 'excel_hablo' }, target: 'npc_excel', zone: 'campus' },
      { text: 'Llega a tu primera clase: aula 201, pabellón de aulas', done: { flag: 'clase_1' }, target: 'npc_profe_pyc', zone: 'aulas_p2' },
      { text: 'Conoce a Prompt al pie de la plaza', done: { flag: 'prompt_hablo' }, target: 'npc_prompt', zone: 'campus' },
      { text: 'Calienta con Mancuerna en el césped del patio', done: { flag: 'sparring_ok' }, target: 'npc_mancuerna', zone: 'campus' },
      { text: 'Clase en el laboratorio (3.er piso) con la Profe Binaria', done: { flag: 'clase_2' }, target: 'npc_profe_binaria', zone: 'aulas_p3' },
      { text: 'Revisa la computadora vieja del fondo', done: { flag: 'pc_vieja' }, target: 'pc_vieja', zone: 'aulas_p3' },
      { text: 'Cruza la luz', done: { flag: 'zona:vestibulo' }, target: 'portal_archivo', zone: 'aulas_p3' },
    ],
    reward: [{ coins: 30 }, { toast: 'Misión cumplida: Primer día en la ULS' }],
  },
  {
    id: 'conoce_pixel', name: 'La que dibuja', startIf: { flag: 'clase_1' },
    steps: [{ text: 'Alguien dibuja desde el balcón de la biblioteca (pabellón principal)', done: { flag: 'pixel_hablo' }, target: 'npc_pixel', zone: 'principal_p2' }],
  },
  {
    id: 'dibujo_pixel', name: 'Lo que dibujó Pixel', startIf: { flag: 'pixel_hablo' },
    steps: [{ text: 'Encuentra lo escondido entre el muro y la capilla', done: { flag: 'secreto_capilla' } }],
    reward: [{ coins: 20 }],
  },
];

export const ULS = { units, abilities, maps: [campus, aulasP2, aulasP3, principalP2], quests };

/** La cafetería: comida de Arequipa y mejoras básicas. */
export const ULS_SHOPS: ShopDef[] = [{
  id: 'cafeteria', name: 'Cafetería de la ULS', keeper: 'senora_cafe', greet: 'Pan con chicharrón recién salido. El queso helado, solo si hay.',
  stock: [{ item: 'galleta' }, { item: 'cafe' }, { item: 'pan_chicharron' }, { item: 'queso_helado' }],
  upgrades: ['m_vida', 'm_fuerza', 'm_defensa', 'm_concentracion'],
}];

