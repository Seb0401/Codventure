// Prólogo, escena 2: Grecia (concepto: SI… ENTONCES…, la lógica). Atenas, siglo IV a. C. Aristóteles enseña caminando
// por el Liceo. La Entropía torció los razonamientos: las conclusiones ya no siguen de las premisas, las máscaras dicen
// una cosa y concluyen otra (Falacias) y las columnas afirman y niegan a la vez (Contradicciones). Hay que enderezar
// tres argumentos grabados en piedra y vencer a la Esfinge revuelta, que hace enigmas sin respuesta.
import type { AbilityDef, CelebrityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';

const abilities: AbilityDef[] = [
  // Carta del jugador: decide sola según la condición (la enseña Aristóteles)
  { id: 'si_entonces', name: 'if (cerca) ¡pum!', icon: 'rama', field: 'prologo', description: 'SI hay un enemigo cerca, ENTONCES sale una onda de choque; SI NO, un rayo a distancia. En el QTE, elige la rama que se ejecuta.', element: 'logica', kind: 'attack', shape: 'single', range: 5, power: 6, cost: 3, cooldown: 2, fx: 'bolt', qte: 'concepto', color: '#5ec8ff', concept: 'si_entonces',
    branch: { near: 2.2, then: 'rama_cerca', else: 'rama_lejos' } },
  { id: 'rama_cerca', name: '…¡pum!', field: 'prologo', description: 'La rama del SI: una onda alrededor.', element: 'logica', kind: 'attack', shape: 'around', range: 0, area: 1.2, power: 6, cost: 0, cooldown: 0, fx: 'blast', color: '#5ec8ff' },
  { id: 'rama_lejos', name: 'else ¡zas!', field: 'prologo', description: 'La rama del SI NO: un rayo a distancia.', element: 'logica', kind: 'attack', shape: 'single', range: 5, power: 6, cost: 0, cooldown: 0, fx: 'bolt', color: '#9fd8ff' },
  // Enemigos
  { id: 'argumento_torcido', name: 'Argumento torcido', field: 'prologo', description: 'Una conclusión que no sigue de nada: confunde.', element: 'caos', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#e8d8a0', status: [{ id: 'confundido', turns: 1, chance: 0.35 }] },
  { id: 'si_y_no', name: 'Sí y no', field: 'prologo', description: 'Afirma y niega a la vez: golpea a los dos lados.', element: 'caos', kind: 'attack', shape: 'around', range: 0, area: 1, power: 4, hits: 2, cost: 2, cooldown: 2, fx: 'aura', color: '#c23cff' },
  { id: 'zarpazo', name: 'Zarpazo', field: 'prologo', description: 'Garras de león.', element: 'fisico', kind: 'attack', shape: 'single', range: 1, power: 8, cost: 1, cooldown: 1, fx: 'slash', color: '#d8a85a' },
  { id: 'enigma', name: 'Enigma sin respuesta', field: 'prologo', description: 'Una pregunta que no se puede contestar, lanzada en línea: aturde.', element: 'caos', kind: 'attack', shape: 'line', range: 6, power: 7, cost: 2, cooldown: 2, fx: 'beam', color: '#c23cff', status: [{ id: 'aturdido', turns: 1, chance: 0.3 }] },
  { id: 'aleteo', name: 'Aleteo', field: 'prologo', description: 'Sus alas levantan un viento alrededor: ralentiza.', element: 'caos', kind: 'attack', shape: 'around', range: 0, area: 1.5, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#e8d0a0', status: [{ id: 'ralentizado', turns: 1, chance: 0.5 }] },
];

const items: ItemDef[] = [
  { id: 'organon', name: 'Rollo del Órganon', field: 'prologo', kind: 'reliquia', rarity: 'historico', color: '#ece6d8', perks: { guardBreak: 1, bossDmg: 0.1 },
    description: 'Un rollo con las reglas para razonar bien.',
    lore: 'El Órganon («herramienta») reúne las obras de lógica de Aristóteles. Sus seguidores lo llamaron así porque la lógica es la herramienta para pensar todo lo demás.' },
  { id: 'aceitunas', name: 'Aceitunas', field: 'prologo', kind: 'consumible', description: 'Un puñado del olivar del Liceo. Recupera 25 de vida.', heal: 25, color: '#6a7a3a' },
];

const units: UnitDef[] = [
  {
    id: 'aristoteles', name: 'Aristóteles', title: 'Maestro del Liceo', field: 'prologo',
    model: { skin: '#d8a882', body: '#ece6d8', legs: '#d8a882', accent: '#3a5aa8', hair: { style: 'receding', color: '#b8b0a8' }, top: 'toga', accessories: ['full_beard'], boots: '#8a6a4a', mouth: 'smile', eyeShape: 'narrow', brow: 'thick', gear: { main: { shape: 'scroll', color: '#e8dcb8' } } },
    stats: { hp: 30, atk: 5, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'logica', abilities: [],
    bio: 'Enseña caminando por los jardines del Liceo. Dice que pensar bien se aprende como cualquier oficio: con reglas y práctica.',
  },
  {
    id: 'alumno_liceo', name: 'Alumno del Liceo', title: 'Peripatético', field: 'prologo',
    model: { skin: '#c89070', body: '#d8c8a8', legs: '#c89070', accent: '#a8302a', hair: { style: 'cropcurl', color: '#2a1a12' }, top: 'toga', boots: '#8a6a4a', mouth: 'neutral', gear: { main: { shape: 'scroll', color: '#e8dcb8' } } },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'logica', abilities: [], bio: 'Aprende caminando detrás del maestro.',
  },
  {
    id: 'alumna_liceo', name: 'Alumna del Liceo', title: 'Pregunta todo', field: 'prologo',
    model: { skin: '#d8a882', body: '#a8c0d8', legs: '#a8c0d8', accent: '#e8c040', hair: { style: 'updo', color: '#3a2216' }, top: 'dress', accessories: ['laurel'], mouth: 'smile', lashes: true },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'logica', abilities: [], bio: 'Siempre tiene un «¿y por qué?» listo.',
  },
  {
    id: 'falacia', name: 'Falacia', title: 'Dice una cosa y concluye otra', field: 'prologo',
    model: { shape: 'monster', monster: 'mascara', skin: '#5a6aa8', body: '#f0e6c8' },
    stats: { hp: 13, atk: 7, def: 1, mov: 4, spd: 7, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { logica: 1.5, fisico: 1.1 }, abilities: ['argumento_torcido'], kind: 'tirador',
    xp: 14, coins: 5, drops: [{ item: 'aceitunas', chance: 0.2 }],
    bio: 'Una máscara de teatro partida: la mitad que ríe dice la premisa, la que llora saca otra conclusión.',
    lesson: 'Una falacia es un razonamiento que parece bueno pero no lo es. «Si llueve, el suelo se moja; el suelo está mojado, entonces llovió» es falso: alguien pudo regarlo. Que se cumpla el ENTONCES no prueba el SI.',
  },
  {
    id: 'contradiccion', name: 'Contradicción', title: 'Sí y no a la vez', field: 'prologo',
    model: { shape: 'monster', monster: 'columna', skin: '#ece6d8', body: '#ece6d8' },
    stats: { hp: 22, atk: 6, def: 4, mov: 3, spd: 5, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { logica: 1.5, fisico: 0.7 }, abilities: ['si_y_no'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'proyectil'] },
    xp: 14, coins: 5,
    bio: 'Una columna rota: la mitad de arriba mira a un lado y la de abajo, al otro. Afirma y niega lo mismo.',
    lesson: 'Algo no puede ser verdadero y falso a la vez (el principio de no contradicción, de Aristóteles). Por eso una condición SI decide: o se cumple, o no se cumple.',
  },
  {
    id: 'esfinge', name: 'La Esfinge revuelta', title: 'Enigmas sin respuesta', field: 'prologo',
    model: { shape: 'monster', monster: 'esfinge', skin: '#c89060', body: '#d8a85a', accent: '#3a5aa8', scale: 1.2 },
    stats: { hp: 70, atk: 8, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { logica: 1.4, caos: 0.5 }, abilities: ['zarpazo', 'enigma', 'aleteo'],
    special: { name: 'El enigma imposible', shout: '¿Qué es lo que es y no es a la vez?', color: '#c23cff', every: 10, steps: [
      { kind: 'beams', count: 3, power: 6, turn: 0.8, duration: 3 }, { kind: 'rain', at: 1.2, count: 4, power: 5, color: '#e8d0a0' } ] },
    boss: true, xp: 90, coins: 40, kind: 'jefe',
    phases: [
      { atHp: 0.5, name: 'La pregunta sin respuesta', text: 'La Esfinge mezcla sus enigmas y llama a falacias y contradicciones.', summon: ['falacia', 'contradiccion'],
        arena: { sky: '#2a1a3a', fog: '#3a2448', light: '#c89aff' }, model: { accent: '#c23cff', aura: '#c23cff', eyes: '#c23cff' }, guard: { points: 4, breakBy: ['onda', 'proyectil'] }  },
    ],
    bio: 'En los mitos griegos, la Esfinge hacía enigmas a los viajeros. La Entropía le mezcló las preguntas: ahora ninguna tiene respuesta.',
    lesson: 'Un buen enigma, como una buena condición, se puede responder con razonamiento: de premisas verdaderas sale una conclusión verdadera. Si la regla está rota, ninguna respuesta sirve.',
    exam: ['si_entonces'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'si_entonces', field: 'prologo', name: 'Si… entonces (la lógica)', topic: 'la_chispa', qte: 'elegir', ability: 'si_entonces',
    summary: 'Una condición decide qué hacer: SI algo es verdadero, ENTONCES pasa una cosa; SI NO, pasa otra. Aristóteles estudió cómo razonar sin equivocarse: de premisas verdaderas, conclusiones verdaderas.',
    example: ['SI hay un enemigo cerca', '  ENTONCES onda de choque', 'SI NO', '  rayo a distancia'] },
];

type R = Omit<ChallengeDef, 'field' | 'concept' | 'level'>;
const r = (c: R): ChallengeDef => ({ ...c, field: 'prologo', concept: 'si_entonces', level: 1 });
const challenges: ChallengeDef[] = [
  r({ id: 'logica_1', kind: 'opcion', prompt: 'Todos los atenienses son griegos. Sócrates es ateniense. Entonces…',
    options: ['Sócrates es griego', 'Todos los griegos son atenienses', 'Sócrates no es griego', 'No se puede saber'], answer: 0,
    explain: 'Si todos los atenienses son griegos y Sócrates es ateniense, Sócrates entra en «todos»: es griego. Al revés no vale: no todo griego es ateniense.' }),
  r({ id: 'logica_2', kind: 'vf', prompt: 'SI llueve, ENTONCES el suelo se moja. El suelo está mojado. Por lo tanto, seguro llovió.', answer: false,
    explain: 'Falso: el suelo pudo mojarse por otra razón (alguien lo regó). Que pase el ENTONCES no prueba el SI. Es una falacia clásica.' }),
  r({ id: 'logica_3', kind: 'vf', prompt: 'SI llueve, ENTONCES el suelo se moja. Está lloviendo. Por lo tanto, el suelo se moja.', answer: true,
    explain: 'Verdadero: se cumple el SI, así que se cumple el ENTONCES. Así funciona una condición.' }),
  r({ id: 'logica_4', kind: 'opcion', prompt: 'Regla: SI el oráculo dice «sí», ENTONCES el barco zarpa. El oráculo dijo «no». ¿Qué dice la regla?',
    options: ['Nada: la regla no dice qué pasa con un «no»', 'Que el barco zarpe igual', 'Que el barco se hunda', 'Que el oráculo mintió'], answer: 0,
    explain: 'La regla solo habla del caso «sí». Para decir qué pasa si no, hace falta un SI NO.' }),
  r({ id: 'logica_5', kind: 'ordenar', prompt: 'Ordena el razonamiento.',
    steps: ['Todos los hombres son mortales', 'Sócrates es un hombre', 'Por lo tanto, Sócrates es mortal'],
    explain: 'Primero la regla general, luego el caso, y al final la conclusión. Es el silogismo, la forma de razonar que estudió Aristóteles.' }),
  r({ id: 'logica_6', kind: 'opcion', prompt: '¿Cuál de estas frases es una condición?',
    options: ['Si hace frío, me abrigo', 'Me abrigo', 'El abrigo es azul', 'Hace frío'], answer: 0,
    explain: 'Una condición tiene un SI (lo que se revisa) y un ENTONCES (lo que se hace si se cumple).' }),
  r({ id: 'logica_7', kind: 'opcion', prompt: 'SI un número es par, ENTONCES se divide exacto entre 2. El 7 no se divide exacto entre 2. Entonces…',
    options: ['El 7 no es par', 'El 7 es par', 'El 7 vale 2', 'No se puede saber'], answer: 0,
    explain: 'Si fuera par, se dividiría exacto. Como no se divide, no puede ser par: si el ENTONCES falla, el SI también.' }),
  r({ id: 'logica_8', kind: 'opcion', prompt: 'SI tienes la llave, ENTONCES abres la puerta; SI NO, buscas la ventana. No tienes la llave. ¿Qué haces?',
    options: ['Buscas la ventana', 'Abres la puerta', 'Nada', 'Las dos cosas'], answer: 0,
    explain: 'La condición es falsa, así que se ejecuta la rama del SI NO. Nunca se ejecutan las dos.' }),
  r({ id: 'logica_9', kind: 'vf', prompt: 'Algo puede ser verdadero y falso al mismo tiempo, en el mismo sentido.', answer: false,
    explain: 'Falso: es el principio de no contradicción. Por eso una condición siempre elige una sola rama.' }),
];

const celebrities: CelebrityDef[] = [
  { id: 'aristoteles', field: 'prologo', name: 'Aristóteles', years: '384-322 a. C.', title: 'El padre de la lógica',
    bio: 'Filósofo griego, alumno de Platón y maestro de Alejandro Magno. Fundó el Liceo en Atenas, donde enseñaba caminando (a sus alumnos les decían peripatéticos, «los que pasean»). Estudió cómo razonar bien: sus silogismos son de las primeras reglas escritas de la lógica.' },
];

const landmarks: LandmarkDef[] = [
  { id: 'liceo', field: 'prologo', name: 'El Liceo', where: 'Atenas, siglo IV a. C.',
    text: 'La escuela de Aristóteles, en un bosque dedicado a Apolo Liceo. Tenía jardines y paseos techados donde se enseñaba caminando.' },
];

// ----- El Liceo -----
const liceo: MapDef = {
  id: 'liceo', name: 'El Liceo de Atenas',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'T#T#T#TTTTT##T#T##T#T##T##########T#T##TTT',
    'T#...,.,.....,....,...,.,.,..,.,.,.,..,.TT',
    'T#,.T..T..T..T....,.....,.....HHHHHHH,..TT',
    'T#.........,,......,,,.pp..,..HHHHHHH..,#T',
    'T#,T.,T..T,,T......,...pp..,..HHHHHHH...#T',
    'TT.,.,.....,,,..,..,.,ppp.....HHHHHHH...#T',
    'TT..T...ppT..T.,,.,...pp.,..,fffffffff.,#T',
    'TT...,..pp,....,...,.,pp.....fffffffff,.#T',
    'T#.T.,T.pp.,T,..,.....pp.....,..ppppppp.#T',
    'T#.,,...ppp,......,,..pp.,....ppp.,.,,,.#T',
    'T#.,T,.T.pp.,....ffffffffff.,pp..,T.,T..#T',
    'T#..,..,.pp......ffffffffffppp.,.,......#T',
    'TT.T.,T..pH.H.H.Hfffwwwffff......T..T..T#T',
    'T#....,...ffffffffffw~wffff,...,.,.,,.,.TT',
    'T#,.T..T..ffffffffffwwwffff.,T,.T,.T..T.TT',
    'T#,..,.,..fffffffffffffffff....,........#T',
    'T#.T.,T...fffffffffffffffff.T..T..T.....TT',
    'T#...,,...fffffff.....,.pp,......,....,,TT',
    'T#,.T,.T..H,HpH,H.,.,.,,ppp..T.,T..T..T.#T',
    'T#,...,...ppp,.,.,.,..,...ppp...,.,,.,.,TT',
    'TT,,.,...ppp...........,,..ppp,...T,.T.,TT',
    'T#......pp.,,.,.T..T..T,.T...ppppp......#T',
    'T#.,..,pp,,..,,..,.,..,..,.,....,pppp...#T',
    'T#....pp.,....,T.,T..T,.T....,.....,,,..#T',
    'T#.,.pp.,.........,....,,..,....,.,.....TT',
    'T#.,.,.,....,...T..T,,T,.T,....,.,.,...,#T',
    'TT..,.....,,.......,........,...........#T',
    'T#TT#T#T#T#T#T#####T#T#####T###T#########T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [5, 25],
  theme: {
    sky: '#9ad0f0', fog: '#cfe6f5', fogDensity: 0.01, ambient: '#a8a090', sun: '#fff4e0',
    tiles: { '.': '#a8b860', ',': '#b8c070', p: '#e0d0a8', f: '#ece6d8', H: '#f0ece0', '#': '#d8d0c0', w: '#5fb6e8' },
    props: { tree: '#7a8a50', trunk: '#6a5a40', rock: '#c8c0b0', building: '#f0ece0', roof: '#c86a3a' },
  },
  roofs: [{ x0: 10, z0: 13, x1: 16, z1: 19, color: '#c86a3a', height: 1.7 }],
  places: [
    { id: 'llegada', name: 'Camino de Atenas', text: 'Cigarras y olor a olivo.', x: 5, z: 24, r: 4 },
    { id: 'peripato', name: 'El paseo techado', text: 'Aquí se enseña caminando.', x: 13, z: 16, r: 3 },
    { id: 'jardin', name: 'Jardín norte', text: 'Una piedra con un razonamiento grabado… torcido.', x: 8, z: 8, r: 4 },
    { id: 'agora', name: 'La plaza', text: 'Donde todos discuten.', x: 21, z: 14, r: 4 },
    { id: 'templo', name: 'La biblioteca', text: 'Rollos y más rollos.', x: 33, z: 7, r: 4 },
    { id: 'olivar', name: 'El olivar', text: 'Hileras de olivos viejos.', x: 33, z: 21, r: 5 },
  ],
  wanderers: [
    { unit: 'alumno_liceo', lines: ['El maestro dice: «si todos los hombres son mortales…» y ahí se me olvida el resto.', 'Desde que llegó la estática, las conclusiones no siguen de nada.', '¿Viste la máscara que ríe y llora? Dice una cosa y concluye otra.'] },
    { unit: 'alumna_liceo', lines: ['¿Y por qué? ¿Y por qué? ¿Y por qué?', 'Una columna me dijo que sí y que no. A la vez.', 'Aristóteles está en el paseo techado. Siempre caminando.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_aristoteles', x: 13, z: 16, unit: 'aristoteles', facing: Math.PI,
      talks: [
        { if: { notFlag: 'aristoteles_hablo' }, lines: [
          { who: 'aristoteles', text: 'Un viajero que llega por la luz. Camina conmigo: aquí se piensa mejor andando.' },
          { who: 'aristoteles', text: 'Trato de escribir las reglas para pensar bien. Si todos los hombres son mortales, y Sócrates es hombre, entonces…' },
          { who: 'yo', text: '¿Sócrates es mortal?' },
          { who: 'aristoteles', text: '¡Exacto! De premisas verdaderas, una conclusión verdadera. Pero algo torció mis argumentos: las piedras donde los grabé ahora concluyen cualquier cosa.' },
          { who: 'aristoteles', text: 'Te enseño la regla más útil: SI algo es cierto, ENTONCES haces una cosa; SI NO, otra. Úsala en combate: tu golpe elegirá solo según lo que tengas cerca.' },
          { who: 'aristoteles', text: 'Endereza los tres argumentos: el del jardín norte, el de la plaza y el del olivar. Y cuidado con la Esfinge del patio: alguien le mezcló los enigmas.' },
        ], actions: [{ learn: 'si_entonces' }, { codex: 'concepto:si_entonces' }, { codex: 'celebre:aristoteles' }, { codex: 'lugar:liceo' }, { flag: 'aristoteles_hablo' }, { toast: 'Nueva carta: if (cerca) ¡pum! (elige la rama en el minijuego)' }] },
        { if: { all: [{ flag: 'esfinge_vencida' }, { notFlag: 'aristoteles_final' }] }, lines: [
          { who: 'aristoteles', text: 'La Esfinge vuelve a preguntar cosas que se pueden responder. Y mis piedras dicen lo que deben decir.' },
          { who: 'aristoteles', text: 'Esa esfera que viste… nada puede ser y no ser a la vez. Ni siquiera ella. Toma este rollo: son mis reglas para pensar. Que no se pierdan.' },
        ], actions: [{ give: 'organon' }, { give: 'aceitunas', qty: 2 }, { flag: 'aristoteles_final' }] },
        { if: { flagsCount: ['argumento_1', 'argumento_2', 'argumento_3'], min: 3 }, lines: [{ who: 'aristoteles', text: 'Los tres argumentos están derechos. Ahora la Esfinge, en el patio junto a la biblioteca. Muévete fuera de la línea de sus enigmas.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'aristoteles', text: 'Descansa un poco. Una mente cansada confunde el SI con el ENTONCES.' }], actions: [{ heal: true }, { toast: 'Aristóteles te cura' }] },
      ],
    },
    { kind: 'sign', id: 'cartel_liceo', x: 7, z: 23, model: 'sign',
      talks: [{ lines: [{ who: 'narrador', text: '«Liceo. Se enseña caminando». Debajo, alguien rayó: «si no caminas, no aprendes».' }] }] },
    {
      kind: 'sign', id: 'argumento_1', x: 8, z: 7, model: 'altar',
      talks: [
        { if: { notFlag: 'argumento_1' }, lines: [{ who: 'narrador', text: 'Una piedra con un razonamiento grabado. La conclusión no tiene nada que ver con lo de arriba.' }],
          actions: [{ reto: { concepts: ['si_entonces'], count: 1, pass: 1, title: 'Argumento del jardín' }, onPass: [{ flag: 'argumento_1' }, { toast: '¡Argumento enderezado! (1 de 3)' }], onFail: [{ toast: 'El argumento sigue torcido. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El argumento del jardín: de lo verdadero, lo verdadero.' }] },
      ],
    },
    {
      kind: 'sign', id: 'argumento_2', x: 23, z: 4, model: 'altar',
      talks: [
        { if: { notFlag: 'argumento_2' }, lines: [{ who: 'narrador', text: 'Una estela en la plaza. Dice «SI… ENTONCES…», pero las partes están cambiadas de lugar.' }],
          actions: [{ reto: { concepts: ['si_entonces'], count: 1, pass: 1, title: 'Argumento de la plaza' }, onPass: [{ flag: 'argumento_2' }, { toast: '¡Argumento enderezado! (2 de 3)' }], onFail: [{ toast: 'El argumento sigue torcido. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La estela de la plaza, otra vez en orden.' }] },
      ],
    },
    {
      kind: 'sign', id: 'argumento_3', x: 35, z: 23, model: 'altar',
      talks: [
        { if: { notFlag: 'argumento_3' }, lines: [{ who: 'narrador', text: 'Una piedra entre los olivos. Afirma algo y lo niega en la línea siguiente.' }],
          actions: [{ reto: { concepts: ['si_entonces'], count: 1, pass: 1, title: 'Argumento del olivar' }, onPass: [{ flag: 'argumento_3' }, { toast: '¡Argumento enderezado! (3 de 3)' }], onFail: [{ toast: 'El argumento sigue torcido. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La piedra del olivar ya no se contradice.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_olivo', x: 38, z: 17, items: [{ id: 'aceitunas', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_olivo' },
    { kind: 'enemy', id: 'falacias_jardin', x: 10, z: 9, group: ['falacia', 'falacia'], level: 2, spread: 2 },
    { kind: 'enemy', id: 'mezcla_agora', x: 24, z: 12, group: ['contradiccion', 'falacia'], level: 2, spread: 2 },
    { kind: 'enemy', id: 'columnas_norte', x: 24, z: 6, group: ['contradiccion', 'contradiccion'], level: 2, spread: 2 },
    { kind: 'enemy', id: 'falacias_olivar', x: 31, z: 22, group: ['falacia', 'falacia', 'contradiccion'], level: 3, spread: 3 },
    { kind: 'enemy', id: 'guardia_templo', x: 34, z: 9, group: ['contradiccion', 'falacia', 'falacia'], level: 3, spread: 2 },
    {
      kind: 'exit', id: 'puerta_patio', x: 38, z: 9, zone: 'patio_esfinge', to: [10, 17], label: 'Patio de la Esfinge',
      lockedUnless: { flagsCount: ['argumento_1', 'argumento_2', 'argumento_3'], min: 3 }, locked: 'Una reja de estática: «Solo pasa quien endereza los tres argumentos».',
    },
    { kind: 'exit', id: 'salida_archivo_gr', x: 3, z: 26, field: 'archivo', zone: 'vestibulo', to: [10, 13], label: 'Volver al Archivo' },
  ],
};

// ----- Patio de la Esfinge (arena): un patio redondo de mármol rodeado de columnas -----
const patio: MapDef = {
  id: 'patio_esfinge', name: 'Patio de la Esfinge', music: 'combate',
  rows: [
    '.....................',
    '......HHHHHHHHH......',
    '.....HHfffffffHH.....',
    '...HHHffpppppffHHH...',
    '...HffpppfffpppffH...',
    '..HHfppfffffffppfHH..',
    '.HHfppfffffffffppfHH.',
    '.HffpfffffffffffpffH.',
    '.HfppfffffffffffppfH.',
    '.HfpfffffffffffffpfH.',
    '.HfpfffffffffffffpfH.',
    '.HfpfffffffffffffpfH.',
    '.HfppfffffffffffppfH.',
    '.HffpfffffffffffpffH.',
    '.HHfppfffffffffppfHH.',
    '..HHfppfffffffppfHH..',
    '...HffpppfffpppffH...',
    '...HHHffpppppffHHH...',
    '.....HHfffffffHH.....',
    '......HHHHHHHHH......',
    '.....................',
  ],
  spawn: [10, 17],
  theme: {
    sky: '#8ac0e8', fog: '#c8dcec', fogDensity: 0.015, ambient: '#a8a090', sun: '#fff0d8',
    tiles: { f: '#ece6d8', p: '#d8ccb0', H: '#f0ece0', '.': '#a8b860' },
    props: { building: '#f0ece0', roof: '#c86a3a', tree: '#7a8a50', trunk: '#6a5a40' },
  },
  places: [{ id: 'patio', name: 'Patio de la Esfinge', text: '«Responde o no pases».', x: 10, z: 10, r: 9 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_esfinge', x: 10, z: 6, group: ['esfinge'], level: 3, boss: true,
      intro: [
        { who: 'esfinge', text: '¿Qué camina en cuatro patas, en dos y en tres… y también en ninguna, y en todas, y en ninguna otra vez?' },
        { who: 'yo', text: 'Eso no tiene respuesta.' },
        { who: 'esfinge', text: '¡Entonces no pasas! (Ruge. Sus enigmas chisporrotean de estática.)' },
        { who: 'aristoteles', text: '(Desde la columnata) ¡Sus enigmas van en línea recta: sal de la línea! Y cuando dude, golpea.' },
      ],
      onWin: [{ flag: 'esfinge_vencida' }, { toast: '¡La Esfinge recuerda sus enigmas!' }],
    },
    {
      kind: 'npc', id: 'npc_entropia_gr', x: 10, z: 8, unit: 'entropia', if: { flag: 'esfinge_vencida' },
      talks: [
        { if: { notFlag: 'entropia_grecia' }, lines: [
          { who: 'entropia', text: 'Otra vez tú. Endereza, endereza… Qué cansado debe ser.' },
          { who: 'entropia', text: 'Te cuento un secreto, estudiante: toda regla tiene un SI NO. Y en el SI NO, siempre estoy yo.' },
          { who: 'yo', text: 'Entonces la cubro también.' },
          { who: 'entropia', text: 'Ja. Veremos cuántas veces puedes repetir eso. Hay un lugar donde las cuentas se repiten sin fin…' },
          { who: 'narrador', text: 'La esfera se deshace en estática. Por un instante, el patio huele a tinta y a especias.' },
        ], actions: [{ flag: 'entropia_grecia' }, { toast: 'La Entropía se fue… por ahora' }] },
        { lines: [{ who: 'narrador', text: 'Solo queda un zumbido de estática entre las columnas.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_patio', x: 10, z: 18, zone: 'liceo', to: [37, 10], label: 'Volver al Liceo', lockedUnless: { flag: 'esfinge_vencida' }, locked: 'La Esfinge no deja salir a quien no responde.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'grecia', name: 'La Chispa: Grecia', main: true, startIf: { flag: 'escena_caverna' },
    steps: [
      { text: 'Habla con la Custodia: se abre otra luz', done: { flag: 'custodia_grecia' }, target: 'npc_custodia', zone: 'vestibulo' },
      { text: 'Cruza la luz hacia Atenas', done: { flag: 'zona:liceo' }, target: 'portal_grecia', zone: 'vestibulo' },
      { text: 'Encuentra a Aristóteles en el paseo techado', done: { flag: 'aristoteles_hablo' }, target: 'npc_aristoteles', zone: 'liceo' },
      { text: 'Endereza los tres argumentos de piedra', done: { flagsCount: ['argumento_1', 'argumento_2', 'argumento_3'], min: 3 } },
      { text: 'Entra al patio de la Esfinge', done: { flag: 'zona:patio_esfinge' }, target: 'puerta_patio', zone: 'liceo' },
      { text: 'Vence a la Esfinge revuelta', done: { flag: 'esfinge_vencida' }, target: 'jefe_esfinge', zone: 'patio_esfinge' },
      { text: 'Escucha a la Entropía', done: { flag: 'entropia_grecia' }, target: 'npc_entropia_gr', zone: 'patio_esfinge' },
      { text: 'Vuelve con Aristóteles', done: { flag: 'aristoteles_final' }, target: 'npc_aristoteles', zone: 'liceo' },
    ],
    reward: [{ coins: 50 }, { flag: 'escena_grecia' }, { toast: 'Escena 2 de 4 completa: Grecia. La Custodia te espera en el Archivo.' }],
  },
  {
    id: 'olivo_escondido', name: 'Bajo los olivos', startIf: { flag: 'aristoteles_hablo' },
    steps: [{ text: 'Encuentra el cofre secreto del olivar', done: { flag: 'secreto_olivo' } }],
    reward: [{ coins: 20 }],
  },
];

export const GRECIA = { units, abilities, items, maps: [liceo, patio], concepts, challenges, celebrities, landmarks, quests };
