// Prólogo, escena 3: Bagdad (concepto: el bucle, REPETIR). Bagdad, siglo IX. En la Casa de la Sabiduría, Al-Juarismi
// escribe cómo calcular con las cifras indias: pasos claros que se repiten hasta terminar (de su nombre sale la palabra
// «algoritmo»). La Entropía les quitó la condición de salida a las cuentas: los ábacos corren sin llegar a nada, los
// números romanos pesan como piedras y la gran noria del Tigris gira sin parar. Hay que arreglar tres cuentas sin fin
// y vencer a la Noria revuelta.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, MapDef, QuestDef, StructureDef, UnitDef } from '../../types';

const abilities: AbilityDef[] = [
  // Carta del jugador: el bucle (la enseña Al-Juarismi). El QTE pide tocar justo las veces que dice el código.
  { id: 'repetir_zas', name: 'for (3 veces) ¡zas!', icon: 'triple', field: 'prologo', description: 'Repite el disparo tres veces seguidas. En el QTE, toca justo las veces que dice el bucle: ni una más, ni una menos.', element: 'logica', kind: 'attack', shape: 'single', range: 4.5, power: 3, hits: 3, cost: 3, cooldown: 2, fx: 'bolt', qte: 'concepto', color: '#2a9aa8', concept: 'bucle_repetir' },
  // Enemigos
  { id: 'cuentas_sueltas', name: 'Cuentas sueltas', field: 'prologo', description: 'Tira cuentas del ábaco, una tras otra.', element: 'caos', kind: 'attack', shape: 'single', range: 4, power: 2, hits: 2, cost: 1, cooldown: 1, fx: 'bolt', color: '#e8c040' },
  { id: 'pisoton_mmm', name: 'Pisotón MMM', field: 'prologo', description: 'Tres mil de peso: un golpe alrededor que hace temblar el suelo.', element: 'fisico', kind: 'attack', shape: 'around', range: 0, area: 1.1, power: 6, cost: 2, cooldown: 2, fx: 'aura', color: '#c8bca8', status: [{ id: 'ralentizado', turns: 1, chance: 0.4 }] },
  { id: 'cangilon', name: 'Cangilonazo', field: 'prologo', description: 'Un balde de agua lanzado en línea: empuja y moja.', element: 'caos', kind: 'attack', shape: 'line', range: 6, power: 7, cost: 2, cooldown: 2, fx: 'beam', color: '#5fc8f0', status: [{ id: 'ralentizado', turns: 1, chance: 0.5 }] },
  { id: 'vuelta_sin_fin', name: 'Vuelta sin fin', field: 'prologo', description: 'La rueda gira y golpea todo alrededor, dos veces.', element: 'caos', kind: 'attack', shape: 'around', range: 0, area: 1.6, power: 4, hits: 2, cost: 2, cooldown: 2, fx: 'aura', color: '#c23cff' },
  { id: 'astillazo', name: 'Astillazo', field: 'prologo', description: 'Un rayo de madera de cerca.', element: 'fisico', kind: 'attack', shape: 'single', range: 1, power: 8, cost: 1, cooldown: 1, fx: 'slash', color: '#a87a4a' },
];

const items: ItemDef[] = [
  { id: 'libro_calculo', name: 'Libro del cálculo indio', field: 'prologo', kind: 'reliquia', rarity: 'historico', color: '#2a9aa8', bonus: { atk: 1 }, perks: { xp: 0.2 },
    description: 'Un libro con las reglas para sumar, restar, multiplicar y dividir con diez cifras y el cero.',
    lore: 'Al-Juarismi escribió cómo calcular con las cifras indias (con el cero y el valor según la posición). Traducido al latín, empezaba «Dixit Algorizmi» («dijo Al-Juarismi»): de ahí la palabra «algoritmo».' },
  { id: 'datiles', name: 'Dátiles', field: 'prologo', kind: 'consumible', description: 'Un puñado de los palmares del Tigris. Recupera 25 de vida.', heal: 25, color: '#a8502a', price: 15 },
];

const units: UnitDef[] = [
  {
    id: 'aljuarismi', name: 'Al-Juarismi', title: 'Sabio de la Casa de la Sabiduría', field: 'prologo',
    model: { skin: '#c08a62', body: '#2a6a8a', legs: '#e8dcc0', accent: '#e8c040', hair: { style: 'receding', color: '#2a1a12' }, top: 'hanfu', accessories: ['turban', 'long_beard'], accessoryColor: '#f4ecd8', mouth: 'smile', eyeShape: 'narrow', brow: 'thick', gear: { main: { shape: 'book', color: '#2a9aa8' } } },
    stats: { hp: 30, atk: 5, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'logica', abilities: [],
    bio: 'Matemático de la Casa de la Sabiduría. Escribe recetas para calcular: pasos claros, en orden, que se repiten hasta llegar al resultado.',
  },
  {
    id: 'escriba', name: 'Escriba', title: 'Copia libros día y noche', field: 'prologo',
    model: { skin: '#b07850', body: '#e8dcc0', legs: '#a89878', accent: '#2a9aa8', hair: { style: 'cropcurl', color: '#1a120c' }, top: 'hanfu', accessories: ['headscarf', 'goatee'], accessoryColor: '#2a9aa8', mouth: 'neutral', gear: { main: { shape: 'quill', color: '#f4ecd8' }, off: { shape: 'book', color: '#a8302a' } } },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'logica', abilities: [], bio: 'Traduce del griego, del persa y del sánscrito al árabe.',
  },
  {
    id: 'mercader', name: 'Mercader del zoco', title: 'Cuenta todo dos veces', field: 'prologo',
    model: { skin: '#c89070', body: '#a8302a', legs: '#4a3a2a', accent: '#e8c040', hair: { style: 'receding', color: '#1a120c' }, top: 'vest', pattern: { kind: 'zigzag', colors: ['#a8302a', '#e8c040'] }, accessories: ['turban', 'full_beard'], accessoryColor: '#e8c040', build: 'fat', mouth: 'grin', gear: { main: { shape: 'scroll', color: '#e8dcc0' } } },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'ingenio', abilities: [], bio: 'Vende especias y discute precios. Con números romanos tardaba horas; con las cifras nuevas, minutos.',
  },
  {
    id: 'abaco_sin_fin', name: 'Ábaco sin fin', title: 'Cuenta que nunca termina', field: 'prologo',
    model: { shape: 'monster', monster: 'abaco', body: '#8a5a32', skin: '#5a3418' },
    stats: { hp: 14, atk: 5, def: 2, mov: 4, spd: 5, energy: 4 },
    growth: { hp: 2, atk: 1 },
    element: 'caos', resist: { logica: 1.5 }, abilities: ['cuentas_sueltas'], kind: 'tirador',
    xp: 16, coins: 6, drops: [{ item: 'datiles', chance: 0.25 }],
    bio: 'Un ábaco que perdió la condición de salida: sus cuentas corren de un lado al otro y nunca llega al resultado.',
    lesson: 'Un bucle necesita una condición de salida: «repite MIENTRAS falte sumar». Si nada cambia la condición, repite para siempre.',
  },
  {
    id: 'numero_romano', name: 'Número romano', title: 'Pesado de calcular', field: 'prologo',
    model: { shape: 'monster', monster: 'romano', body: '#c8bca8', skin: '#8a7e6a' },
    stats: { hp: 26, atk: 7, def: 5, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3.5, atk: 1, def: 0.7 },
    element: 'caos', resist: { logica: 1.4, fisico: 0.7 }, abilities: ['pisoton_mmm'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'proyectil'] },
    xp: 16, coins: 6,
    bio: 'MMMDCCXI tallado en piedra. Fuerte, lento y muy difícil de multiplicar.',
    lesson: 'Con números romanos casi no se puede hacer cuentas por escrito. Las cifras indias que difundió Al-Juarismi (con el cero y el valor según la posición) permiten repetir los mismos pasos para cualquier número: por eso los algoritmos funcionan.',
  },
  {
    id: 'noria_revuelta', name: 'La Noria revuelta', title: 'Gira sin condición de salida', field: 'prologo',
    model: { shape: 'monster', monster: 'noria', body: '#8a5a32', skin: '#c8946a', scale: 1.1 },
    stats: { hp: 66, atk: 7, def: 4, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 11, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { logica: 1.4, caos: 0.5 }, abilities: ['astillazo', 'cangilon', 'vuelta_sin_fin'],
    special: { name: 'Una vuelta más', shout: 'Una vuelta más… una vuelta más… ¡UNA VUELTA MÁS!', color: '#5fc8f0', every: 10, steps: [
      { kind: 'beams', count: 3, power: 4, turn: 0.9, duration: 3, color: '#5fc8f0' }, { kind: 'ring', at: 3.2, count: 10, power: 3, speed: 4 } ] },
    boss: true, xp: 110, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.5, name: 'while (true)', text: 'La noria acelera y saca del río ábacos y números romanos.', summon: ['abaco_sin_fin', 'numero_romano'],
        arena: { sky: '#1a2a3a', fog: '#2a2448', light: '#9ad8ff' }, haste: 1.1,
        hazard: { name: 'El río se desborda', every: 5, count: 3, power: 5, color: '#5fc8f0', status: [{ id: 'ralentizado', turns: 1, chance: 0.6 }] }  },
    ],
    bio: 'Las norias subían agua del Tigris a los canales, vuelta tras vuelta. La Entropía le quitó a esta la condición de salida: ya no riega, solo gira.',
    lesson: 'Un bucle bien hecho repite y TERMINA: hace lo mismo mientras se cumpla una condición, y algo adentro la acerca al final (un contador que sube, el agua que se acaba). Sin eso, es un bucle infinito.',
    exam: ['bucle_repetir'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'bucle_repetir', field: 'prologo', name: 'Repetir (el bucle)', topic: 'la_chispa', qte: 'repetir', ability: 'repetir_zas',
    summary: 'Un bucle repite los mismos pasos varias veces: un número fijo de veces, o mientras se cumpla una condición. Siempre necesita una salida. Al-Juarismi escribió así sus recetas de cálculo, y de su nombre viene «algoritmo».',
    example: ['REPETIR 3 veces:', '  dispara', '', 'MIENTRAS falte sumar:', '  suma la siguiente cifra'] },
];

type R = Omit<ChallengeDef, 'field' | 'concept' | 'level'>;
const r = (c: R): ChallengeDef => ({ ...c, field: 'prologo', concept: 'bucle_repetir', level: 1 });
const challenges: ChallengeDef[] = [
  r({ id: 'bucle_p1', kind: 'opcion', prompt: 'REPETIR 4 veces: «da un paso». ¿Cuántos pasos das?',
    options: ['4', '1', '3', 'Infinitos'], answer: 0,
    explain: 'El bucle repite el paso exactamente 4 veces y termina.' }),
  r({ id: 'bucle_p2', kind: 'vf', prompt: 'Un bucle MIENTRAS (while) siempre termina solo.', answer: false,
    explain: 'Falso: termina solo si algo adentro hace que la condición deje de cumplirse. Si nada cambia, es un bucle infinito.' }),
  r({ id: 'bucle_p3', kind: 'opcion', prompt: 'contador = 0. MIENTRAS contador < 3: contador = contador + 1. ¿Cuánto vale al final?',
    options: ['3', '2', '4', 'Nunca termina'], answer: 0,
    explain: 'Sube 0 → 1 → 2 → 3. Con 3 la condición «< 3» ya es falsa y el bucle termina.' }),
  r({ id: 'bucle_p4', kind: 'opcion', prompt: 'contador = 5. MIENTRAS contador > 0: contador = contador + 1. ¿Qué pasa?',
    options: ['Nunca termina: el contador sube y siempre es mayor que 0', 'Repite 5 veces', 'No repite nada', 'Termina en 0'], answer: 0,
    explain: 'Para terminar, el contador tendría que bajar hasta 0. Como sube, la condición se cumple siempre: bucle infinito.' }),
  r({ id: 'bucle_p5', kind: 'ordenar', prompt: 'Ordena la receta para sumar los números del 1 al 3.',
    steps: ['total = 0, n = 1', 'MIENTRAS n <= 3:', 'total = total + n', 'n = n + 1', 'Al salir, total vale 6'],
    explain: 'Primero se prepara todo, después el bucle suma y avanza n (la salida), y al final queda el resultado.' }),
  r({ id: 'bucle_p6', kind: 'opcion', prompt: '¿Qué palabra viene del nombre de Al-Juarismi?',
    options: ['Algoritmo', 'Ábaco', 'Álgebra lineal', 'Alfabeto'], answer: 0,
    explain: 'Su nombre en latín, «Algoritmi», dio «algoritmo». (Y su libro «al-jabr» dio «álgebra»).' }),
  r({ id: 'bucle_p7', kind: 'opcion', prompt: 'La noria sube agua MIENTRAS el canal no esté lleno. ¿Cuál es la condición de salida?',
    options: ['Que el canal se llene', 'Que la rueda gire', 'Que haya agua en el río', 'Que sea de día'], answer: 0,
    explain: 'El bucle sigue mientras el canal no esté lleno; cuando se llena, la condición es falsa y para.' }),
  r({ id: 'bucle_p8', kind: 'vf', prompt: 'REPETIR 0 veces: «salta». El personaje salta una vez.', answer: false,
    explain: 'Falso: repetir 0 veces es no hacerlo nunca. El cuerpo del bucle no se ejecuta.' }),
  r({ id: 'bucle_p9', kind: 'opcion', prompt: '¿Por qué las cifras indias (con el cero) ayudaron a calcular mejor que los números romanos?',
    options: ['Porque los mismos pasos sirven para cualquier número, columna por columna', 'Porque son más bonitas', 'Porque tienen menos símbolos que letras', 'Porque los romanos no sabían contar'], answer: 0,
    explain: 'Con el valor según la posición, sumar es repetir el mismo paso en cada columna (y llevar): un algoritmo. Con MMDCC no hay columnas.' }),
];

// ----- Bagdad -----
const ROWS = [
    '#############################################T',
    '#.....................................s~~~~~~T',
    '#.............ZZZZZZZZZZZZZZZZZ.......s~~~~~~T',
    '#.............ZZZZZZZZZZZZZZZZZ.ZZZZ..s~~~~~~T',
    '#.............ZZZZZZZZZZZZZZZZZ.ZZZZ..s~~~~~~T',
    '#.............ZZZZZZZZZZZZZZZZZ.ZZZZ..s~~~~~~T',
    '#.............ZZfffffffffffffZZ.ZZZZ..s~~~~~~T',
    '#.............ZZfffffffffffffZZpppppp.s~~~~~~T',
    '#.............ZZfffffffffffffZZpppppp.s~~~~~~T',
    '#.............ZZfffffffffffffZZp......s~~~~~~T',
    '#.............ZZfffffffffffffZZp......s~~~~~~T',
    '#.............ZZfffffffffffffZZp......s~~~~~~T',
    '#.............ZZfffffffffffffZZp......s~~~~~~T',
    '#...............pppppppppppppppp......s~~~~~~T',
    '#.....................pp.....ppp......s~~~~~~T',
    '#.pppppppppppp........pp.....ppp......s~~~~~~T',
    '#.pppppppppppp........pppppppppppppppps~~~~~~T',
    '#.pppppppppppp........pp............pps~~~~~~T',
    '#.pZZpZZpZZppp........pp............pps~~~~~~T',
    '#.pppppppppppp........pp............pps~~~~~~T',
    '#.pppppppppppp..~~~~~~pp~~~ZZZ~~~pp~pps~~~~~~T',
    '#.pppppppppppp..~~~~~~pp~~~~~~~~~pp~pps~~~~~~T',
    '#.pZZpZZpZZppp........pp............pps~~~~~~T',
    '#.pppppppppppp........pp............pps~~~~~~T',
    '#.pppppppppppp........pp............pps~~~~~~T',
    '#.pppppppppppp........pp............pps~~~~~~T',
    '#.pZZpZZpZZppp........pp............pps~~~~~~T',
    '#.pppppppppppp........pp............pps~~~~~~T',
    '#.pppppppppppp........pp............pps~~~~~~T',
    '#.pppppppppppp........pp............pps~~~~~~T',
    '#.pppppppppppp........pp............pps~~~~~~T',
    '#.pppppppppppppppppppppppppppppppppppps~~~~~~T',
    '#.....................................s~~~~~~T',
    '#############################################T',
];
const puestos = [[3, 18], [6, 18], [9, 18], [3, 22], [6, 22], [9, 22], [3, 26], [6, 26], [9, 26]];
const colores = ['#c23c3a', '#2a6a8a', '#e8a030', '#6a3a8a', '#3a8a5a', '#c86a3a', '#2a9aa8', '#a8302a', '#e8c040'];
const palmeras: [number, number][] = [[3, 3], [7, 5], [10, 2], [4, 9], [9, 11], [2, 13], [17, 15], [19, 18], [16, 24], [19, 27], [26, 24], [30, 27], [33, 24], [26, 17], [34, 12], [36, 2], [17, 29]];

const structures: StructureDef[] = [
  { kind: 'cupulas', x: 14, z: 2, w: 17, d: 4, h: 3 },
  { kind: 'arcada', x: 14, z: 6, w: 2, d: 7 },
  { kind: 'arcada', x: 29, z: 6, w: 2, d: 7, rot: 2 },
  { kind: 'minarete', x: 32, z: 3, w: 4, d: 4 },
  { kind: 'fuente', x: 21, z: 8, w: 2, d: 2, solid: true },
  { kind: 'noria', x: 27, z: 20, w: 3, d: 1, y: -0.45 },
  ...puestos.map(([x, z], i) => ({ kind: 'puesto', x, z, w: 2, color: colores[i % colores.length] })),
  ...palmeras.map(([x, z]) => ({ kind: 'palmera', x, z, solid: true })),
];

const bagdad: MapDef = {
  id: 'bagdad', name: 'Bagdad, siglo IX', rows: ROWS,
  spawn: [4, 31],
  theme: {
    sky: '#a8d0ec', fog: '#f0dcb8', fogDensity: 0.011, ambient: '#b0987a', sun: '#fff0d0', tidy: true,
    tiles: { '.': '#d8c08a', ',': '#cdb47e', p: '#e8d4a8', f: '#e4dcc8', '#': '#c8a070', s: '#e0c890', '~': '#3a8aa8', Z: '#d8b888' },
    props: { tree: '#5a8a3a', trunk: '#7a5a38', rock: '#c8a878', building: '#e0c8a0', roof: '#2a9aa8' },
  },
  structures,
  places: [
    { id: 'puerta', name: 'Puerta de Kufa', text: 'La ciudad redonda. Huele a especias y a tinta.', x: 4, z: 30, r: 3 },
    { id: 'zoco', name: 'El zoco', text: 'Todos cuentan algo: monedas, sacos, días.', x: 7, z: 22, r: 5 },
    { id: 'casa', name: 'Casa de la Sabiduría', text: 'Libros en griego, persa y sánscrito, traducidos al árabe.', x: 22, z: 9, r: 5 },
    { id: 'canal', name: 'Canal de la noria', text: 'La rueda sube agua del Tigris. O subía.', x: 28, z: 19, r: 4 },
    { id: 'minarete', name: 'El minarete', text: 'Una rampa que da vueltas hasta el cielo.', x: 33, z: 8, r: 3 },
    { id: 'tigris', name: 'Orilla del Tigris', text: 'El río más grande que viste en tu vida.', x: 37, z: 27, r: 3 },
  ],
  wanderers: [
    { unit: 'escriba', lines: ['Traduzco a Euclides. Las figuras no cambian de idioma.', 'El maestro escribe recetas para calcular. Dice que hasta una máquina podría seguirlas.', 'Desde que llegó la estática, los ábacos no paran de contar.'] },
    { unit: 'mercader', lines: ['¡Dátiles! ¡Azafrán! ¡Papel de Samarcanda!', 'Con MMDCCC no se puede multiplicar. Con 2800, sí.', 'Mi cuenta da vueltas y vueltas y nunca termina. ¡Es cosa de magia!'] },
    { unit: 'escriba', lines: ['¿Viste la noria? Gira y gira, pero el canal está seco.', 'Al-Juarismi está en el patio, junto a la fuente.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_aljuarismi', x: 22, z: 11, unit: 'aljuarismi', facing: 0,
      talks: [
        { if: { notFlag: 'aljuarismi_hablo' }, lines: [
          { who: 'aljuarismi', text: 'La paz sea contigo, viajero de la luz. Llegas a la Casa de la Sabiduría: aquí traducimos los libros del mundo entero.' },
          { who: 'aljuarismi', text: 'Yo escribo recetas para calcular con las cifras de la India: diez signos y el cero. Mira: para sumar, sumas una columna, llevas, y pasas a la siguiente. Y lo repites.' },
          { who: 'yo', text: '¿Hasta cuándo?' },
          { who: 'aljuarismi', text: '¡Ésa es la pregunta! Hasta que no queden columnas. Repetir sin saber cuándo parar no es una receta: es una condena.' },
          { who: 'aljuarismi', text: 'Y eso le pasó a la ciudad: las cuentas ya no terminan. El ábaco del zoco, la noria del canal y la tabla del minarete repiten sin fin.' },
          { who: 'aljuarismi', text: 'Te enseño a repetir bien: REPETIR tantas veces, y parar. Úsalo en combate: tu disparo saldrá tres veces, ni una más.' },
        ], actions: [{ learn: 'repetir_zas' }, { codex: 'concepto:bucle_repetir' }, { codex: 'celebre:aljuarismi' }, { codex: 'lugar:casa_sabiduria' }, { flag: 'aljuarismi_hablo' }, { toast: 'Nueva carta: for (3 veces) ¡zas! (toca justo las veces que dice)' }] },
        { if: { all: [{ flag: 'noria_vencida' }, { notFlag: 'aljuarismi_final' }] }, lines: [
          { who: 'aljuarismi', text: 'La noria riega otra vez, y vuelve a parar cuando el canal se llena. Así debe ser.' },
          { who: 'aljuarismi', text: 'Toma mi libro del cálculo. Algún día, una máquina seguirá estas recetas sin cansarse. Que nadie le quite la condición de salida.' },
        ], actions: [{ give: 'libro_calculo' }, { give: 'datiles', qty: 2 }, { flag: 'aljuarismi_final' }] },
        { if: { flagsCount: ['cuenta_1', 'cuenta_2', 'cuenta_3'], min: 3 }, lines: [{ who: 'aljuarismi', text: 'Las tres cuentas terminan. Queda la gran noria, a la orilla del Tigris. Cuando gire rápido, aléjate: siempre termina la vuelta.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'aljuarismi', text: 'Descansa junto a la fuente. Hasta el agua sabe cuándo parar de caer.' }], actions: [{ heal: true }, { toast: 'Al-Juarismi te cura' }] },
      ],
    },
    { kind: 'sign', id: 'cartel_bagdad', x: 6, z: 30, model: 'sign',
      talks: [{ lines: [{ who: 'narrador', text: '«Madinat as-Salam», la Ciudad de la Paz. Alguien dibujó al lado: 1, 2, 3… y después una flecha que vuelve al 1.' }] }] },
    {
      kind: 'sign', id: 'cuenta_1', x: 7, z: 24, model: 'altar',
      talks: [
        { if: { notFlag: 'cuenta_1' }, lines: [{ who: 'mercader', text: '¡Llevo tres días sumando lo que me debe el vecino! Cada vez que termino, vuelvo a empezar. ¿Cuándo paro?' }],
          actions: [{ reto: { concepts: ['bucle_repetir'], count: 1, pass: 1, title: 'La cuenta del zoco' }, onPass: [{ flag: 'cuenta_1' }, { toast: '¡La cuenta del zoco terminó! (1 de 3)' }], onFail: [{ toast: 'La cuenta sigue dando vueltas. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'mercader', text: '¡Doscientos dírhams! Y la cuenta se terminó. ¡Gracias!' }] },
      ],
    },
    {
      kind: 'sign', id: 'cuenta_2', x: 30, z: 18, model: 'altar',
      talks: [
        { if: { notFlag: 'cuenta_2' }, lines: [{ who: 'narrador', text: 'Una tablilla junto a la noria: «Subir agua MIENTRAS…». La condición está borrada por la estática.' }],
          actions: [{ reto: { concepts: ['bucle_repetir'], count: 1, pass: 1, title: 'La tablilla de la noria' }, onPass: [{ flag: 'cuenta_2' }, { toast: '¡La tablilla tiene su condición! (2 de 3)' }], onFail: [{ toast: 'La tablilla sigue sin salida. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: '«Subir agua MIENTRAS el canal no esté lleno». Ahora sí.' }] },
      ],
    },
    {
      kind: 'sign', id: 'cuenta_3', x: 34, z: 8, model: 'altar',
      talks: [
        { if: { notFlag: 'cuenta_3' }, lines: [{ who: 'narrador', text: 'Al pie del minarete, una tabla de los astrónomos: cuenta los días del año… y sigue, y sigue, pasando del 365.' }],
          actions: [{ reto: { concepts: ['bucle_repetir'], count: 1, pass: 1, title: 'La tabla del minarete' }, onPass: [{ flag: 'cuenta_3' }, { toast: '¡La tabla se detiene en el día justo! (3 de 3)' }], onFail: [{ toast: 'La tabla sigue contando. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La tabla de los astrónomos llega al último día y vuelve a empezar el año. Como debe ser.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_minarete', x: 37, z: 4, items: [{ id: 'datiles', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_minarete' },
    { kind: 'enemy', id: 'abacos_zoco', x: 9, z: 20, group: ['abaco_sin_fin', 'abaco_sin_fin'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'romanos_casa', x: 25, z: 15, group: ['numero_romano', 'abaco_sin_fin'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_canal', x: 30, z: 24, group: ['abaco_sin_fin', 'numero_romano', 'abaco_sin_fin'], level: 3, spread: 3 },
    { kind: 'enemy', id: 'guardia_minarete', x: 33, z: 10, group: ['numero_romano', 'numero_romano'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'palmar_sur', x: 18, z: 26, group: ['abaco_sin_fin', 'abaco_sin_fin', 'numero_romano'], level: 4, spread: 3 },
    {
      kind: 'exit', id: 'puerta_rio', x: 37, z: 28, zone: 'orilla_noria', to: [10, 17], label: 'La gran noria del Tigris',
      lockedUnless: { flagsCount: ['cuenta_1', 'cuenta_2', 'cuenta_3'], min: 3 }, locked: 'Un remolino de estática: «Solo pasa quien termina las tres cuentas».',
    },
    { kind: 'exit', id: 'salida_archivo_bg', x: 2, z: 31, field: 'archivo', zone: 'vestibulo', to: [12, 8], label: 'Volver al Archivo' },
  ],
};

// ----- La gran noria (arena): una plataforma redonda en medio del Tigris -----
const orilla: MapDef = {
  id: 'orilla_noria', name: 'La gran noria del Tigris', music: 'combate',
  rows: [
    '~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~ppppp~~~~~~~~',
    '~~~~~~ppfffffpp~~~~~~',
    '~~~~~pfffffffffp~~~~~',
    '~~~~pfffffffffffp~~~~',
    '~~~~pfffffffffffp~~~~',
    '~~~pfffffffffffffp~~~',
    '~~~pfffffffffffffp~~~',
    '~~~pfffffffffffffp~~~',
    '~~~pfffffffffffffp~~~',
    '~~~pfffffffffffffp~~~',
    '~~~~pfffffffffffp~~~~',
    '~~~~pfffffffffffp~~~~',
    '~~~~~pffffpffffp~~~~~',
    '~~~~~~ppffpffpp~~~~~~',
    '~~~~~~~~ppppp~~~~~~~~',
    '~~~~~~~~~~p~~~~~~~~~~',
    '~~~~~~~~~~p~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~',
  ],
  spawn: [10, 17],
  theme: {
    sky: '#90c0e0', fog: '#c8dcec', fogDensity: 0.015, ambient: '#a8987a', sun: '#fff0d8',
    tiles: { f: '#e4d4b0', p: '#c8a878', '~': '#3a8aa8' },
    props: { building: '#e0c8a0', roof: '#2a9aa8', tree: '#5a8a3a', trunk: '#7a5a38' },
  },
  structures: [[4, 6], [16, 6], [5, 14], [15, 14]].map(([x, z]) => ({ kind: 'palmera', x, z, solid: true })),
  places: [{ id: 'noria', name: 'La gran noria', text: 'Gira, gira, gira…', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_noria', x: 10, z: 7, group: ['noria_revuelta'], level: 4, boss: true,
      intro: [
        { who: 'noria_revuelta', text: '(La rueda cruje y gira. Cada vuelta suena igual que la anterior.) Una vuelta más… una vuelta más… una vuelta más…' },
        { who: 'yo', text: '¿Hasta cuándo?' },
        { who: 'noria_revuelta', text: '¿Hasta? No hay «hasta». ¡Solo hay una vuelta más!' },
        { who: 'aljuarismi', text: '(Desde la orilla) ¡Sus baldes salen en línea recta: muévete de lado! Y cuando gire rápido, aléjate: siempre termina la vuelta.' },
      ],
      onWin: [{ flag: 'noria_vencida' }, { toast: '¡La noria recuerda cuándo parar!' }],
    },
    {
      kind: 'npc', id: 'npc_entropia_bg', x: 10, z: 9, unit: 'entropia', if: { flag: 'noria_vencida' },
      talks: [
        { if: { notFlag: 'entropia_bagdad' }, lines: [
          { who: 'entropia', text: 'Le pusiste una salida. Qué aburrido. Las cosas que terminan me dan sueño.' },
          { who: 'entropia', text: 'Pero estas recetas tuyas… pasos, condiciones, repeticiones. Alguien va a querer meterlas en una máquina.' },
          { who: 'yo', text: '¿Y?' },
          { who: 'entropia', text: 'Y una máquina de engranajes es muy fácil de trabar. Te espero entre vapor y niebla, estudiante.' },
          { who: 'narrador', text: 'La esfera se hunde en el río. Por un instante se oye un tic-tac de engranajes.' },
        ], actions: [{ flag: 'entropia_bagdad' }, { toast: 'La Entropía se fue… por ahora' }] },
        { lines: [{ who: 'narrador', text: 'El río sigue su curso. La noria descansa.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_orilla', x: 10, z: 19, zone: 'bagdad', to: [36, 28], label: 'Volver a Bagdad', lockedUnless: { flag: 'noria_vencida' }, locked: 'La corriente no te deja volver mientras la noria gire.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'bagdad', name: 'La Chispa: Bagdad', main: true, startIf: { flag: 'escena_grecia' },
    steps: [
      { text: 'Habla con la Custodia: se abre otra luz', done: { flag: 'custodia_bagdad' }, target: 'npc_custodia', zone: 'vestibulo' },
      { text: 'Cruza la luz hacia Bagdad', done: { flag: 'zona:bagdad' }, target: 'portal_bagdad', zone: 'vestibulo' },
      { text: 'Encuentra a Al-Juarismi en la Casa de la Sabiduría', done: { flag: 'aljuarismi_hablo' }, target: 'npc_aljuarismi', zone: 'bagdad' },
      { text: 'Termina las tres cuentas sin fin (zoco, noria y minarete)', done: { flagsCount: ['cuenta_1', 'cuenta_2', 'cuenta_3'], min: 3 } },
      { text: 'Ve a la gran noria del Tigris', done: { flag: 'zona:orilla_noria' }, target: 'puerta_rio', zone: 'bagdad' },
      { text: 'Vence a la Noria revuelta', done: { flag: 'noria_vencida' }, target: 'jefe_noria', zone: 'orilla_noria' },
      { text: 'Escucha a la Entropía', done: { flag: 'entropia_bagdad' }, target: 'npc_entropia_bg', zone: 'orilla_noria' },
      { text: 'Vuelve con Al-Juarismi', done: { flag: 'aljuarismi_final' }, target: 'npc_aljuarismi', zone: 'bagdad' },
    ],
    reward: [{ coins: 60 }, { flag: 'escena_bagdad' }, { toast: 'Escena 3 de 4 completa: Bagdad. La Custodia te espera en el Archivo.' }],
  },
  {
    id: 'minarete_escondido', name: 'A la sombra del minarete', startIf: { flag: 'aljuarismi_hablo' },
    steps: [{ text: 'Encuentra el cofre secreto entre el minarete y el río', done: { flag: 'secreto_minarete' } }],
    reward: [{ coins: 20 }],
  },
];

export const BAGDAD = { units, abilities, items, maps: [bagdad, orilla], concepts, challenges, celebrities: [], landmarks: [], quests };
