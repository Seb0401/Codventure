// La ULS, primer día de clases: el juego empieza aquí. El campus sigue los renders de la fachada nueva (sillar claro,
// lamas verticales, columnas en V), la plaza en terrazas que sube a la capilla, el patio con graderías de madera,
// espejo de agua y la escultura del anillo, y el pabellón de aulas con el aula y el laboratorio.
// Profesores y compañeros con APODOS PROVISIONALES (inventados): se cambian cuando lleguen los reales.
// El ataque de cada profesor es el ataque firma de su curso (malla.ts). En el laboratorio hay una computadora vieja que
// no debería estar ahí: abre la luz hacia el Archivo, y desde ahí empieza el viaje por la historia.
import type { AbilityDef, MapDef, QuestDef, UnitDef } from '../../types';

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
  // ----- Profesores (apodos provisionales) -----
  {
    id: 'profe_pyc', name: 'Profe Punto y Coma', title: 'Introducción a la Programación', field: 'programacion',
    model: { skin: '#d8a882', body: '#5a5a68', legs: '#3a3a44', accent: '#3ec88a', hair: { style: 'sidepart', color: '#8a8a88' }, top: 'suit', accessories: ['glasses', 'mustache'], mouth: 'serious', brow: 'raised', eyeShape: 'narrow' },
    stats: { hp: 60, atk: 9, def: 5, mov: 3, spd: 6, energy: 8 }, element: 'logica', abilities: ['hola_mundo'],
    bio: 'Amable pero implacable con los detalles. Revisa cada programa buscando el punto y coma que falta. Su frase: «¿Y el punto y coma?».',
  },
  {
    id: 'profe_binaria', name: 'La Profe Binaria', title: 'Introducción a la Computación', field: 'programacion',
    model: { skin: '#c89070', body: '#2a8a8a', legs: '#2a3a4a', accent: '#5ec8ff', hair: { style: 'bun', color: '#2a1a12' }, top: 'jacket', accessories: ['glasses', 'earrings'], mouth: 'smile', lashes: true },
    stats: { hp: 55, atk: 8, def: 5, mov: 3, spd: 7, energy: 8 }, element: 'logica', abilities: ['todo_0_1'],
    bio: 'Explica todo con ceros y unos, hasta el menú de la cafetería. Dice que una computadora no sabe nada: solo prende y apaga muy rápido.',
  },
  // ----- Compañeros (inventados por ahora) -----
  {
    id: 'prompt', name: 'Prompt', title: 'Le pregunta todo a su IA', field: 'programacion',
    model: { skin: '#c89070', body: '#3a3a4a', legs: '#2a2a38', accent: '#d97757', hair: { style: 'messy', color: '#1a120c' }, top: 'jacket', accessories: ['glasses', 'backpack'], accessoryColor: '#d97757', mouth: 'grin' },
    ...student, abilities: ['pregunta_ia'],
    bio: 'Anda con una IA de mascota que flota a su lado y le explica todo. Sabe mucho… aunque a veces no entiende lo que copia. Será tu primer amigo.',
  },
  {
    id: 'claude_mascota', name: 'Claude', title: 'La IA mascota de Prompt', field: 'programacion',
    model: { shape: 'blob', skin: '#d97757', body: '#d97757', eyes: '#fff4e8', scale: 0.5 },
    stats: { hp: 10, atk: 3, def: 2, mov: 4, spd: 8, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Una IA del tamaño de un gato que flota detrás de Prompt. Responde todo con muchas ganas. Si le preguntas, te dirá que revises lo que te responde.',
  },
  {
    id: 'mancuerna', name: 'Mancuerna', title: 'Cuenta todo en repeticiones', field: 'programacion',
    model: { skin: '#b07850', body: '#e8323c', legs: '#2a2a38', accent: '#ffffff', hair: { style: 'buzz', color: '#1a1a1a' }, top: 'shirt', build: 'broad', accessories: ['headband'], accessoryColor: '#ffffff', mouth: 'grin', brow: 'thick' },
    ...student, stats: { hp: 34, atk: 7, def: 4, mov: 3, spd: 6, energy: 4 }, element: 'fisico', abilities: ['una_mas'],
    bio: 'Hace ejercicio entre clase y clase. Piensa en bucles sin darse cuenta: «diez repeticiones, descanso, otra serie». Rival amistoso.',
  },
  {
    id: 'pixel', name: 'Pixel', title: 'Dibuja en los márgenes', field: 'programacion',
    model: { skin: '#e8b48a', body: '#ffd23d', legs: '#3a3a58', accent: '#b07aff', hair: { style: 'bob', color: '#8a3ad8' }, top: 'jacket', accessories: ['earrings'], mouth: 'smile', lashes: true, eyeShape: 'big' },
    ...student, abilities: ['sprite_8bits'],
    bio: 'Entró a Software para hacer videojuegos. Llena los cuadernos de monstruitos pixelados y sabe dónde está todo lo escondido del campus.',
  },
  {
    id: 'excel', name: 'Excel', title: 'Entrega todo primero', field: 'programacion',
    model: { skin: '#d8a07a', body: '#217346', legs: '#2a2a38', accent: '#ffffff', hair: { style: 'sidepart', color: '#2a1a12' }, top: 'suit', accessories: ['glasses'], mouth: 'smirk', brow: 'raised' },
    ...student, abilities: ['copiar_pegar'],
    bio: 'Ordena su vida en tablas y siempre entrega antes que nadie. Te declaró su rival en cuanto te vio. No es mala persona: solo muy competitiva.',
  },
  // Mancuerna en modo «serie»: el calentamiento del patio (enseña a esquivar)
  {
    id: 'mancuerna_serie', name: 'Mancuerna (en serie)', title: 'Calentamiento', field: 'programacion',
    model: { skin: '#b07850', body: '#e8323c', legs: '#2a2a38', accent: '#ffffff', hair: { style: 'buzz', color: '#1a1a1a' }, top: 'shirt', build: 'broad', accessories: ['headband'], accessoryColor: '#ffffff', mouth: 'grin', brow: 'angry' },
    stats: { hp: 40, atk: 4, def: 2, mov: 4, spd: 6, energy: 4 }, element: 'fisico', abilities: ['una_mas'], kind: 'veloz',
    xp: 14, coins: 5,
    bio: 'Mancuerna, en plena serie de calentamiento. No pega fuerte, pero no para.',
    lesson: 'Un bucle repite lo mismo varias veces. Las series de Mancuerna también: mira cuántas van y esquiva cuando avisa.',
  },
];

const ROWS = [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'T...............................p............T',
    'T....T..........................p############T',
    'T.T......T.......ZZZZZZZZZZZZ...p#ffZZZZZfff#T',
    'T................ZZZZZZZZZZZZ...p#ffffffffff#T',
    'T................ZZZZZZZZZZZZ...p#ffffffffff#T',
    'T.T.........T....ZZZZZZZZZZZZ...p#ffffffffff#T',
    'T................ZZZZZZZZZZZZ...p#ffZfZfZfZf#T',
    'T.........T......ZZZZZZZZZZZZ...pfffffffffff#T',
    'TZZZ.............ZZZZZZZZZZZZ...p#ffZfZfZfZf#T',
    'TZZZ.Z...Z.......ZZZZZZZZZZZZ...p#ffffffffff#T',
    'TZZZ........T.333333333333333333p#ffffffffff#T',
    'TZZZ..........ZZ33333333333333ZZp############T',
    'TZZZ..wwwwww..333333333333333333pppppppppppppT',
    'TZZZ..wwwwww..222222222222222222p############T',
    'TZZZ..wwZwww..ZZ22222222222222ZZp#ffffffffff#T',
    'TZZZ..wwwwww..222222222222222222p#ffffffffff#T',
    'TZZZ..wwwwww..222222222222222222p#ffZfZfZfZf#T',
    'TZZZ..wwwwww..111111111111111111p#ffffffffff#T',
    'TZZZ..........ZZ11111111111111ZZpfffffffffff#T',
    'TZZZ..........111111111111111111p#ffZfZfZfZf#T',
    'T....Z...Z..pp111111111111111111p#ffffffffff#T',
    'T...........ppppppppppppppppppppp#ffffffffff#T',
    'T.T.........ppZZppppppppppppppZZp#fffffffffZ#T',
    'T...ppppppppppppppppppppppppppppp#ffffffffff#T',
    'T.....T.....ppppppppppppppppppppp############T',
    'T...........ppppppppppppppppppppp............T',
    'T.ZZZZZZZZZZZZZZZZZZppppppZZZZZZZZZZZZZZZZZZ.T',
    'T.ZZZZZZZZZZZZZZZZZZppppppZZZZZZZZZZZZZZZZZZ.T',
    'T.ZZZZZZZZZZZZZZZZZZppppppZZZZZZZZZZZZZZZZZZ.T',
    'T.ZZZZZZZZZZZZZZZZZZppppppZZZZZZZZZZZZZZZZZZ.T',
    'T.ZZZZZZZZZZZZZZZZZZppppppZZZZZZZZZZZZZZZZZZ.T',
    'T.ZZZZZZZZZZZZZZZZZZppppppZZZZZZZZZZZZZZZZZZ.T',
    'TppppppppppppppppppppppppppppppppppppppppppppT',
    'TrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrT',
    'TrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrT',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
];

const campus: MapDef = {
  id: 'campus', name: 'ULS: campus', rows: ROWS,
  spawn: [23, 33],
  theme: {
    sky: '#a8d4f0', fog: '#d4e8f4', fogDensity: 0.008, ambient: '#a8a090', sun: '#fff6e4',
    tiles: { '.': '#7cbf5a', ',': '#8ccc66', p: '#e8dcc0', f: '#d4d6d8', '#': '#f0ece4', r: '#5a5a62', w: '#8fd0ec', Z: '#d6c8a8', '1': '#e2d6bc', '2': '#e6dcc4', '3': '#eae0ca' },
    props: { tree: '#4f9a44', trunk: '#6a4a2a', rock: '#c8bca0', building: '#ece2cc', roof: '#c86a3a' },
  },
  structures: [
    { kind: 'fachada', x: 2, z: 27, w: 18, d: 6, h: 3 },
    { kind: 'fachada', x: 26, z: 27, w: 18, d: 6, h: 3 },
    { kind: 'capilla', x: 17, z: 3, w: 12, d: 8 },
    { kind: 'graderia', x: 1, z: 9, w: 3, d: 12 },
    { kind: 'anillo', x: 8, z: 15 },
    ...[[14, 12], [30, 12], [14, 15], [30, 15], [14, 19], [30, 19], [14, 23], [30, 23]].map(([x, z]) => ({ kind: 'jardinera', x, z, w: 2, d: 1 })),
    ...[[5, 21], [9, 21], [5, 10], [9, 10]].map(([x, z]) => ({ kind: 'banca', x, z })),
    { kind: 'pizarra', x: 36, z: 3, w: 5 },
    ...[36, 38, 40, 42].flatMap((x) => [7, 9].map((z) => ({ kind: 'pupitre', x, z }))),
    ...[36, 38, 40, 42].flatMap((x) => [17, 20].map((z) => ({ kind: 'pc', x, z, color: (x + z) % 4 ? '#5ec8ff' : '#3ec88a' }))),
    { kind: 'pc_vieja', x: 43, z: 23 },
  ],
  roofs: [
    { x0: 20, z0: 27, x1: 25, z1: 31, color: '#ece2cc', height: 1.6, flat: true },
    { x0: 33, z0: 2, x1: 44, z1: 12, color: '#e8e2d6', height: 1.7, flat: true },
    { x0: 33, z0: 14, x1: 44, z1: 25, color: '#e8e2d6', height: 1.7, flat: true },
  ],
  places: [
    { id: 'ingreso', name: 'Ingreso de la ULS', text: 'Primer día de clases.', x: 23, z: 30, r: 3 },
    { id: 'plaza', name: 'Plaza de las terrazas', text: 'Sube en escalones hasta la capilla.', x: 22, z: 17, r: 6 },
    { id: 'patio', name: 'Patio del anillo', text: 'Graderías, césped y el espejo de agua.', x: 7, z: 15, r: 6 },
    { id: 'aula', name: 'Aula del pabellón', text: 'Huele a plumón nuevo.', x: 38, z: 7, r: 4 },
    { id: 'lab', name: 'Laboratorio de cómputo', text: 'Ventiladores zumbando.', x: 38, z: 20, r: 4 },
  ],
  wanderers: [
    { unit: 'estudiante_a', lines: ['¿Ya viste tu horario? Yo me perdí dos veces.', 'La cafetería abre a las siete. Dicen.', '¡Voy tarde a Comunicación!'] },
    { unit: 'estudiante_b', lines: ['En el laboratorio hay una compu viejísima. Nadie sabe de quién es.', 'El Profe Punto y Coma revisa hasta los comentarios.', 'Si te sientas en la gradería, se ve todo el patio.'] },
    { unit: 'estudiante_c', lines: ['Pixel dibujó a todos los profes. Están igualitos.', 'La capilla queda arriba de las terrazas.', 'Dicen que el anillo del patio brilla de noche.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_excel', x: 22, z: 29, unit: 'excel', facing: 0,
      talks: [
        { if: { notFlag: 'excel_hablo' }, lines: [
          { who: 'excel', text: '¿Primer ciclo de Software? Yo también. Ya tengo el horario en una tabla, con colores.' },
          { who: 'excel', text: 'Primera clase: Introducción a la Programación, en el aula del pabellón este. Yo voy a llegar primero. Y voy a sacar la nota más alta.' },
          { who: 'yo', text: '…¿Es una competencia?' },
          { who: 'excel', text: 'Ahora sí. Desde este momento eres mi rival. Encantada.' },
        ], actions: [{ flag: 'excel_hablo' }] },
        { lines: [{ who: 'excel', text: 'No te distraigas. El aula es al este, pasando la plaza.' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_profe_pyc', x: 38, z: 5, unit: 'profe_pyc', facing: 0,
      talks: [
        { if: { notFlag: 'clase_1' }, lines: [
          { who: 'profe_pyc', text: 'Bienvenidos a Introducción a la Programación. Primera regla: la computadora hace exactamente lo que le dicen. Ni más, ni menos.' },
          { who: 'profe_pyc', text: 'Un programa es un algoritmo: pasos claros, en orden. Si cambian el orden, cambia el resultado. Y si falta un punto y coma…' },
          { who: 'excel', text: '¡No compila!' },
          { who: 'profe_pyc', text: 'Exacto. A ver usted, el de atrás: tres preguntas rápidas.' },
        ], actions: [{ reto: { concepts: ['algoritmo', 'secuencia'], count: 3, pass: 2, title: 'Primera clase: algoritmos' },
          onPass: [{ learn: 'hola_mundo' }, { flag: 'clase_1' }, { flag: 'u_cartas' }, { codex: 'concepto:algoritmo' }, { toast: 'Nueva carta: Hola, Mundo (escribe las teclas en orden)' }],
          onFail: [{ toast: 'El profe te mira por encima de los lentes. Vuelve a intentarlo.' }] }] },
        { lines: [{ who: 'profe_pyc', text: 'Todo programa empieza con un «Hola, Mundo». Úselo bien. ¿Y el punto y coma?' }], actions: [{ heal: true }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_profe_binaria', x: 35, z: 16, unit: 'profe_binaria', facing: Math.PI / 2,
      talks: [
        { if: { notFlag: 'clase_1' }, lines: [{ who: 'profe_binaria', text: 'Mi clase es después de Programación. Primero ve al aula: el Profe Punto y Coma no espera a nadie.' }] },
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
      kind: 'npc', id: 'npc_prompt', x: 22, z: 20, unit: 'prompt', facing: 0,
      talks: [
        { if: { notFlag: 'prompt_hablo' }, lines: [
          { who: 'prompt', text: '¡Hola! ¿También eres nuevo? Yo soy Prompt. Bueno, así me dicen. Y este es Claude.' },
          { who: 'claude_mascota', text: '¡Hola! Encantado. ¿Quieres que te resuma el sílabo completo en tres puntos?' },
          { who: 'prompt', text: 'Le pregunto todo. Aunque el profe dice que si no entiendo lo que me responde, no sirve de nada…' },
          { who: 'yo', text: 'Suena a que el profe tiene razón.' },
          { who: 'prompt', text: 'Ya sé, ya sé. Oye, ¿vamos juntos al laboratorio después? Dicen que hay una compu rarísima.' },
        ], actions: [{ flag: 'prompt_hablo' }] },
        { lines: [{ who: 'prompt', text: 'Claude dice que Mancuerna está en el patio. Te va a querer hacer calentar, ya verás.' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_claude', x: 23, z: 19, unit: 'claude_mascota', facing: 0,
      talks: [
        { lines: [
          { who: 'claude_mascota', text: '¿Quieres saber qué es la recursión? Para entender la recursión, primero hay que entender la recursión.' },
          { who: 'claude_mascota', text: '(Bip.) Era un chiste. Pero revisa siempre lo que te respondo. Yo también me equivoco.' },
        ] },
      ],
    },
    {
      kind: 'npc', id: 'npc_mancuerna', x: 6, z: 12, unit: 'mancuerna', facing: Math.PI / 2, if: { notFlag: 'sparring' },
      talks: [
        { lines: [
          { who: 'mancuerna', text: '¡Ocho! ¡Nueve! ¡Diez! …Descanso. ¿Nuevo? Yo soy Mancuerna. Programar es como entrenar: repeticiones.' },
          { who: 'mancuerna', text: 'Un bucle es una serie: haces lo mismo N veces y paras. Si no paras, te lesionas. O se cuelga el programa.' },
          { who: 'mancuerna', text: '¿Calentamos? Te lanzo una serie. Fíjate cuando aviso el golpe y esquiva. ¡Vamos!' },
        ], actions: [{ flag: 'sparring' }, { toast: 'Calentamiento: vence a Mancuerna (esquiva cuando avise)' }] },
      ],
    },
    {
      kind: 'enemy', id: 'sparring_mancuerna', x: 7, z: 12, group: ['mancuerna_serie'], level: 1,
      if: { all: [{ flag: 'sparring' }, { notFlag: 'sparring_ok' }] },
      onWin: [{ flag: 'sparring_ok' }, { toast: '¡Buen calentamiento!' }],
    },
    {
      kind: 'npc', id: 'npc_mancuerna_2', x: 5, z: 12, unit: 'mancuerna', facing: Math.PI / 2, if: { flag: 'sparring_ok' },
      talks: [
        { if: { notFlag: 'mancuerna_final' }, lines: [
          { who: 'mancuerna', text: '¡Uf! Buena serie. Tienes reflejos. La próxima vez, cuento hasta veinte.' },
          { who: 'mancuerna', text: 'Toma, un plátano. Potasio. Para el cerebro y para los músculos.' },
        ], actions: [{ give: 'galleta', qty: 2 }, { flag: 'mancuerna_final' }] },
        { lines: [{ who: 'mancuerna', text: '¡Una más! Siempre una más.' }], actions: [{ heal: true }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_pixel', x: 4, z: 19, unit: 'pixel', facing: Math.PI / 2,
      talks: [
        { if: { notFlag: 'pixel_hablo' }, lines: [
          { who: 'pixel', text: 'No te muevas… ¡listo! Te dibujé. Tienes cara de personaje principal.' },
          { who: 'pixel', text: 'Yo soy Pixel. Quiero hacer videojuegos. Por eso me fijo en todo: en cada juego hay cosas escondidas, y en este campus también.' },
          { who: 'pixel', text: 'Detrás de la capilla, por el lado oeste, hay algo. Lo dibujé, pero no lo abrí. Te lo dejo.' },
        ], actions: [{ flag: 'pixel_hablo' }] },
        { lines: [{ who: 'pixel', text: 'Estoy dibujando a la Profe Binaria en ceros y unos. Es difícil.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_capilla', x: 15, z: 4, items: [{ id: 'galleta', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_capilla' },
    {
      kind: 'sign', id: 'pc_vieja', x: 43, z: 23, model: 'oculto',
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
    { kind: 'exit', id: 'portal_archivo', x: 41, z: 23, field: 'archivo', zone: 'vestibulo', to: [11, 14], label: 'La luz de la computadora vieja', if: { flag: 'pc_vieja' } },
    { kind: 'sign', id: 'cartel_uls', x: 26, z: 33, model: 'sign',
      talks: [{ lines: [{ who: 'narrador', text: '«Universidad La Salle». Debajo, un horario pegado con cinta: Introducción a la Programación, 8:00, pabellón este.' }] }] },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'primer_dia', name: 'Primer día en la ULS', main: true,
    steps: [
      { text: 'Habla con la estudiante del ingreso', done: { flag: 'excel_hablo' }, target: 'npc_excel' },
      { text: 'Llega a tu primera clase: Introducción a la Programación', done: { flag: 'clase_1' }, target: 'npc_profe_pyc' },
      { text: 'Conoce a Prompt en la plaza', done: { flag: 'prompt_hablo' }, target: 'npc_prompt' },
      { text: 'Calienta con Mancuerna en el patio', done: { flag: 'sparring_ok' }, target: 'npc_mancuerna' },
      { text: 'Clase en el laboratorio con la Profe Binaria', done: { flag: 'clase_2' }, target: 'npc_profe_binaria' },
      { text: 'Revisa la computadora vieja del fondo', done: { flag: 'pc_vieja' }, target: 'pc_vieja' },
      { text: 'Cruza la luz', done: { flag: 'zona:vestibulo' }, target: 'portal_archivo' },
    ],
    reward: [{ coins: 30 }, { toast: 'Misión cumplida: Primer día en la ULS' }],
  },
  {
    id: 'dibujo_pixel', name: 'Lo que dibujó Pixel', startIf: { flag: 'pixel_hablo' },
    steps: [{ text: 'Encuentra lo escondido detrás de la capilla', done: { flag: 'secreto_capilla' } }],
    reward: [{ coins: 20 }],
  },
];

export const ULS = { units, abilities, maps: [campus], quests };
