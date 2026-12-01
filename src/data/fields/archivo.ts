// El Archivo: el hub con los portales a cada campo. En la etapa 1 es el mapa de prueba del motor:
// la Custodia (se une al grupo), un cartel, un cofre, un grupo de bugs y un jefe con fases (el Bucle Infinito).
import type { FieldDef, ItemDef, MapDef, UnitDef, AbilityDef } from '../types';

const abilities: AbilityDef[] = [
  { id: 'error_sintaxis', name: 'Error de sintaxis', field: 'archivo', description: 'Un garabato que no compila: confunde.', element: 'caos', kind: 'attack', shape: 'single', range: 1, power: 4, cost: 1, cooldown: 2, fx: 'slash', status: [{ id: 'confundido', turns: 1, chance: 0.35 }] },
  { id: 'puntero_nulo', name: 'Puntero nulo', field: 'archivo', description: 'Apunta a la nada… y a veces acierta.', element: 'caos', kind: 'attack', shape: 'single', range: 4, power: 5, cost: 1, cooldown: 1, fx: 'bolt', color: '#a8a8c8' },
  { id: 'vuelta_eterna', name: 'Vuelta eterna', field: 'archivo', description: 'Gira sobre sí mismo una y otra vez, golpeando todo alrededor.', element: 'caos', kind: 'attack', shape: 'around', range: 0, area: 1, power: 4, hits: 2, cost: 2, cooldown: 2, fx: 'aura', color: '#c23cff' },
  { id: 'iteracion', name: 'Iteración', field: 'archivo', description: 'Repite el mismo golpe: aturde si se acumula.', element: 'caos', kind: 'attack', shape: 'line', range: 3, power: 5, cost: 2, cooldown: 1, fx: 'beam', color: '#c23cff', status: [{ id: 'aturdido', turns: 1, chance: 0.3 }] },
];

const items: ItemDef[] = [
  { id: 'cafe', name: 'Café', field: 'archivo', kind: 'consumible', description: 'Recupera 4 de Concentración.', energy: 4, color: '#8a5a32' },
  { id: 'galleta', name: 'Galleta de la cafetería', field: 'archivo', kind: 'consumible', description: 'Recupera 20 de vida.', heal: 20, color: '#e8c070' },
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
    id: 'bug_sintaxis', name: 'Bug de sintaxis', title: 'Error común', field: 'archivo',
    model: { shape: 'blob', skin: '#8a3cc8', body: '#8a3cc8', eyes: '#ffe680' },
    stats: { hp: 18, atk: 6, def: 2, mov: 3, spd: 5, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.5 },
    element: 'caos', resist: { logica: 1.5, caos: 0.5 }, abilities: ['error_sintaxis'],
    xp: 12, coins: 4, drops: [{ item: 'galleta', chance: 0.3 }],
    bio: 'Le falta un punto y coma. O le sobra. Nadie lo sabe.',
  },
  {
    id: 'null_drone', name: 'Null', title: 'Referencia perdida', field: 'archivo',
    model: { shape: 'drone', skin: '#6a6a80', body: '#4a4a5a', accent: '#a8a8c8', eyes: '#ff5d6c' },
    stats: { hp: 14, atk: 7, def: 1, mov: 4, spd: 8, energy: 4 },
    growth: { hp: 2, atk: 1.2 },
    element: 'caos', resist: { logica: 1.5, fisico: 0.8 }, abilities: ['puntero_nulo'],
    xp: 14, coins: 5, drops: [{ item: 'cafe', chance: 0.3 }],
    bio: 'Señala a algo que ya no está. Si te señala a ti, corre.',
  },
  {
    id: 'bucle_infinito', name: 'Bucle Infinito', title: 'El que nunca termina', field: 'archivo',
    model: { shape: 'serpent', skin: '#4a1a6a', body: '#6a2a9a', accent: '#c23cff', eyes: '#ffe680', scale: 1.1 },
    stats: { hp: 72, atk: 8, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { logica: 1.4, caos: 0.4 }, abilities: ['vuelta_eterna', 'iteracion'],
    boss: true, xp: 80, coins: 40,
    phases: [
      { atHp: 0.5, name: 'while (true)', text: 'El bucle se reinicia y llama a sus errores.', summon: ['bug_sintaxis', 'bug_sintaxis'],
        arena: { sky: '#1a0a2a', fog: '#2a0a3a', light: '#c89aff' } },
    ],
    bio: 'Le falta la condición de salida. Lleva dando vueltas desde el primer programa.',
  },
];

const archivo: MapDef = {
  id: 'vestibulo', name: 'Vestíbulo del Archivo',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTT',
    'T......,....T.....,....T',
    'T.pppppppppp.....~~~...T',
    'T.p........p....~~~~~..T',
    'T.p..##f##.p.....~~~...T',
    'T.p..#fff#.pppppp......T',
    'T.p..#fff#......p..TT..T',
    'T.p...fff.......p..TT..T',
    'T.ppppfffppppppppp.....T',
    'T.....,........,.p.....T',
    'T..TT..........m.p.,...T',
    'T..TT.....,...mm.p.....T',
    'T.........ss.....p.....T',
    'T.,......ssss....ppppp.T',
    'T.........ss.......,...T',
    'T....,.................T',
    'T......................T',
    'TTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [7, 9],
  theme: {
    sky: '#d8c8a8', fog: '#d8c8a8', fogDensity: 0.012, ambient: '#6a5a48', sun: '#fff2d8',
    tiles: { '.': '#8aa860', ',': '#9ab868', p: '#c8b08a', f: '#b8a888', '#': '#8a7a68', s: '#e8d8a8' },
    props: { tree: '#4a8a4a', trunk: '#6a4a2a', rock: '#9a8a78', building: '#d8c8a8', roof: '#8a3a2a' },
  },
  places: [
    { id: 'atrio', name: 'Atrio de la Custodia', text: 'Aquí empezó todo.', x: 7, z: 6, r: 3 },
    { id: 'patio', name: 'Patio de los errores', text: 'Algo se arrastra entre la hierba.', x: 15, z: 12, r: 4 },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_custodia', x: 7, z: 5, unit: 'custodia', if: { notFlag: 'custodia_unida' },
      talks: [{
        lines: [
          { who: 'custodia', text: 'Por fin despiertas. Bienvenido al Archivo, donde se guarda todo lo que la humanidad ha aprendido.' },
          { who: 'custodia', text: 'O se guardaba. Algo está corrompiendo las ideas: errores que caminan, bucles que no terminan.' },
          { who: 'yo', text: '¿Y yo qué tengo que ver?' },
          { who: 'custodia', text: 'Tú aprendes. Y lo que aprendes, lo puedes usar. Vamos, te acompaño al patio.' },
        ],
        actions: [{ recruit: 'custodia' }, { flag: 'custodia_unida' }, { toast: 'La Custodia se une al grupo' }],
      }],
    },
    {
      kind: 'sign', id: 'cartel_motor', x: 11, z: 8, model: 'sign',
      talks: [{ lines: [{ who: 'narrador', text: 'Mapa de prueba del motor (etapa 1). Haz clic para moverte, acércate a los enemigos para pelear. Arrastra para girar la cámara.' }] }],
    },
    { kind: 'chest', id: 'cofre_patio', x: 20, z: 9, items: [{ id: 'galleta', qty: 2 }, { id: 'cafe' }], coins: 10 },
    {
      kind: 'enemy', id: 'bugs_patio', x: 15, z: 12, group: ['bug_sintaxis', 'bug_sintaxis', 'null_drone'], level: 1,
      intro: [{ who: 'custodia', text: 'Errores sueltos. Golpéalos con lógica: es lo que más les duele.' }],
      onWin: [{ flag: 'bugs_vencidos' }],
    },
    {
      kind: 'enemy', id: 'jefe_bucle', x: 4, z: 13, group: ['bucle_infinito'], level: 2, boss: true, if: { flag: 'bugs_vencidos' },
      intro: [
        { who: 'bucle_infinito', text: 'Otra vez. Y otra vez. Y otra vez…' },
        { who: 'custodia', text: '¡Un bucle sin condición de salida! Hay que romperlo antes de que se trague el patio.' },
      ],
      onWin: [{ flag: 'bucle_roto' }, { toast: 'Rompiste el Bucle Infinito' }],
    },
  ],
};

export const ARCHIVO: FieldDef = {
  id: 'archivo', name: 'El Archivo', subtitle: 'Donde se guarda todo lo aprendido', color: '#b8893a',
  ui: { accent: '#b8893a', accent2: '#e8d8b0', font: 'Cinzel Decorative' },
  energyName: 'Concentración', coinName: 'Monedas',
  units, abilities, items, maps: [archivo],
};
