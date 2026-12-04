// Prólogo, escena 1: la caverna (concepto: el PLAN, el algoritmo más antiguo). Una tribu andina pintó en la roca el plan de su cacería
// (el chaku de guanacos, como en las cuevas de Toquepala). La Entropía mezcló los pasos de las pinturas: nadie sabe ya
// qué va primero. Hay que ordenar las tres pinturas, despejar la cueva de revoltijos y polvo del olvido, y vencer al
// Revoltijo Mayor, la pintura del guanaco que se despegó de la pared. Al final, la Entropía se muestra por primera vez.
import type { AbilityDef, CelebrityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';

const abilities: AbilityDef[] = [
  // Carta del jugador: la enseña la Pintora
  { id: 'plan_de_caza', name: 'Algoritmo Cazador', icon: 'lanza', field: 'prologo', description: 'Lanzas tu lanza en línea, atravesando a todos. Sigue los pasos del plan en orden (QTE) y pega con todo.', element: 'logica', kind: 'attack', shape: 'line', range: 4, power: 6, cost: 3, cooldown: 2, fx: 'beam', qte: 'concepto', color: '#d8703a', concept: 'plan' },
  // Enemigos
  { id: 'golpe_piedra', name: 'Golpe de piedra', field: 'prologo', description: 'Un bloque que cae donde no debía.', element: 'caos', kind: 'attack', shape: 'single', range: 1, power: 5, cost: 1, cooldown: 2, fx: 'slash', color: '#8a7a68' },
  { id: 'soplo_olvido', name: 'Soplo del olvido', field: 'prologo', description: 'Polvo que hace olvidar: confunde.', element: 'caos', kind: 'attack', shape: 'single', range: 4, power: 3, cost: 1, cooldown: 1, fx: 'bolt', color: '#a89cb8', status: [{ id: 'confundido', turns: 1, chance: 0.3 }] },
  { id: 'estampida', name: 'Estampida', field: 'prologo', description: 'Embiste en línea recta, sin plan ni freno.', element: 'caos', kind: 'attack', shape: 'line', range: 5, power: 7, cost: 2, cooldown: 2, fx: 'beam', color: '#d8703a' },
  { id: 'polvareda', name: 'Polvareda', field: 'prologo', description: 'Patea el suelo y levanta polvo alrededor: ralentiza.', element: 'caos', kind: 'attack', shape: 'around', range: 0, area: 1, power: 4, hits: 2, cost: 2, cooldown: 2, fx: 'aura', color: '#a89cb8', status: [{ id: 'ralentizado', turns: 1, chance: 0.5 }] },
];

const items: ItemDef[] = [
  { id: 'mano_pintada', name: 'Mano pintada', field: 'prologo', kind: 'reliquia', rarity: 'historico', color: '#d8703a', perks: { shield: 1 },
    description: 'La silueta de una mano soplada en ocre sobre la roca.',
    lore: 'En muchas cuevas del mundo, también en el Perú, hay manos pintadas de hace miles de años: se apoyaba la mano en la roca y se soplaba pintura alrededor. Es una de las formas más antiguas de decir «estuve aquí».' },
  { id: 'charqui', name: 'Charqui', field: 'prologo', kind: 'consumible', description: 'Carne seca de la tribu. Recupera 25 de vida.', heal: 25, color: '#8a4a2a' },
];

const STATIC_EYES = '#c23cff';
const units: UnitDef[] = [
  {
    id: 'pintora', name: 'La Pintora', title: 'Guarda los planes de la tribu', field: 'prologo',
    model: { skin: '#a8704a', body: '#9a5a32', legs: '#a8704a', accent: '#d8703a', hair: { style: 'braids', color: '#1a1210' }, top: 'tunic', accessories: ['headband', 'earrings'], accessoryColor: '#d8703a', boots: '#6a4a2a', mouth: 'smile', eyeShape: 'narrow', gear: { main: { shape: 'brush', color: '#d8703a' } } },
    stats: { hp: 30, atk: 5, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Pinta en la roca lo que la tribu no debe olvidar: dónde está el agua, cuándo vuelve la manada y cómo cazarla sin que nadie salga herido.',
  },
  {
    id: 'cazador', name: 'Cazador de la tribu', title: 'Lleva la soga del chaku', field: 'prologo',
    model: { skin: '#9a6040', body: '#7a4a2a', legs: '#9a6040', accent: '#c8a070', hair: { style: 'pageboy', color: '#1a1210' }, top: 'tunic', accessories: ['headband'], accessoryColor: '#c23c3a', boots: '#5a3a20', build: 'broad', mouth: 'serious', brow: 'thick', gear: { main: { shape: 'spear', color: '#8a7a68' } } },
    stats: { hp: 24, atk: 6, def: 3, mov: 3, spd: 6, energy: 4 }, element: 'fisico', abilities: [], bio: 'Sabe leer huellas, pero sin la pintura no recuerda el orden del plan.',
  },
  {
    id: 'cazadora', name: 'Cazadora de la tribu', title: 'La más rápida', field: 'prologo',
    model: { skin: '#b07850', body: '#8a5a3a', legs: '#b07850', accent: '#e8c070', hair: { style: 'ponytail', color: '#221410' }, top: 'tunic', accessories: ['earrings'], boots: '#5a3a20', build: 'slim', mouth: 'smile', gear: { main: { shape: 'whip', color: '#c8a070' } } },
    stats: { hp: 24, atk: 6, def: 3, mov: 3, spd: 7, energy: 4 }, element: 'fisico', abilities: [], bio: 'Corre delante de la manada para cerrarle el paso.',
  },
  {
    id: 'revoltijo', name: 'Revoltijo', title: 'Pasos fuera de orden', field: 'prologo',
    model: { shape: 'monster', monster: 'revoltijo', skin: '#8a7a68', body: '#8a7a68', accent: '#d8703a', eyes: STATIC_EYES },
    stats: { hp: 20, atk: 6, def: 3, mov: 3, spd: 5, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.5 },
    element: 'caos', resist: { logica: 1.5, fisico: 0.8 }, abilities: ['golpe_piedra'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'rayo'] },
    xp: 12, coins: 4, drops: [{ item: 'charqui', chance: 0.2 }],
    bio: 'Tres piedras con los pasos de un plan, apiladas al revés: 3, 1, 2. Camina, pero no llega a ningún lado.',
    lesson: 'Un plan con los pasos mezclados no sirve: no puedes cerrar el paso a la manada antes de encontrarla. En un algoritmo, el orden de los pasos importa tanto como los pasos.',
  },
  {
    id: 'polvo_olvido', name: 'Polvo del olvido', title: 'Lo que se borra', field: 'prologo',
    model: { shape: 'monster', monster: 'polvo', skin: '#a89cb8', body: '#a89cb8', eyes: STATIC_EYES },
    stats: { hp: 12, atk: 6, def: 1, mov: 4, spd: 8, energy: 4 },
    growth: { hp: 2, atk: 1 },
    element: 'caos', resist: { logica: 1.5, fisico: 1.2 }, abilities: ['soplo_olvido'], kind: 'tirador',
    xp: 12, coins: 4,
    bio: 'Polvo de pintura vieja. Lo que toca, se olvida un poco.',
    lesson: 'Si un paso no queda registrado, se pierde. Por eso los planes se dibujan, se escriben o se guardan: para que otro pueda seguirlos igual, aunque tú no estés.',
  },
  {
    id: 'revoltijo_mayor', name: 'Revoltijo Mayor', title: 'La pintura despegada', field: 'prologo',
    model: { shape: 'monster', monster: 'guanaco', skin: '#7a2a1a', body: '#b8502a', accent: '#c23cff', scale: 1.25 },
    stats: { hp: 64, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 9, atk: 1.1, def: 0.5 },
    element: 'caos', resist: { logica: 1.4, caos: 0.5 }, abilities: ['estampida', 'polvareda'],
    special: { name: 'La estampida', shout: '(El guanaco pintado sale corriendo de la roca)', color: '#e8a060', every: 10, steps: [
      { kind: 'charge', times: 2, power: 7 }, { kind: 'rain', at: 2.8, count: 5, power: 5, target: 'self', radius: 3, color: '#b8502a' } ] },
    boss: true, xp: 70, coins: 30, kind: 'jefe',
    phases: [
      { atHp: 0.5, name: 'Todo al revés', text: 'El guanaco se rearma con los pasos cambiados y llama a sus revoltijos.', summon: ['revoltijo', 'polvo_olvido'],
        arena: { sky: '#140a1a', fog: '#24102a', light: '#c89aff' }, model: { body: '#7a2a8a', accent: '#c23cff', aura: '#c23cff' },
        hazard: { name: 'Pintura que gotea', every: 4.5, count: 3, power: 5, color: '#b8502a' }  },
    ],
    bio: 'El guanaco de la pintura de la cacería. La Entropía lo despegó de la roca y le mezcló el cuerpo: corre sin saber hacia dónde.',
    lesson: 'Sin plan, la fuerza no alcanza: el guanaco embiste en línea recta y se cansa. La tribu lo cazaba con pasos en orden: encontrar, rodear, cerrar el paso.',
    exam: ['plan'],
  },
  {
    id: 'entropia', name: 'La Entropía', title: 'El desorden que todo lo deshace', field: 'prologo',
    model: { shape: 'monster', monster: 'entropia', skin: '#1a1024', body: '#1a1024', accent: '#c23cff', scale: 1.4 },
    stats: { hp: 999, atk: 1, def: 99, mov: 1, spd: 1, energy: 1 }, element: 'caos', abilities: [],
    bio: 'No odia: mezcla. Donde hay un orden deja ruido, y donde hay una idea deja olvido. Se alimenta de lo que nadie recuerda.',
    lesson: 'En física, la entropía mide el desorden: sin que nadie ponga orden, las cosas tienden a desordenarse. Aprender es lo contrario: poner orden donde había ruido.',
  },
];

const concepts: ConceptDef[] = [
  { id: 'plan', field: 'prologo', name: 'Plan (el primer algoritmo)', topic: 'la_chispa', qte: 'orden',
    summary: 'Un plan es una lista de pasos en orden para lograr algo. Si cambias el orden, el resultado cambia o falla. Es la idea más antigua detrás de un algoritmo.',
    example: ['1. Seguir las huellas de la manada', '2. Rodearla sin asustarla', '3. Cerrar el paso con la soga', '4. Repartir entre todos'], ability: 'plan_de_caza' },
];

type R = Omit<ChallengeDef, 'field' | 'concept' | 'level'>;
const r = (c: R): ChallengeDef => ({ ...c, field: 'prologo', concept: 'plan', level: 1 });
const challenges: ChallengeDef[] = [
  r({ id: 'plan_1', kind: 'ordenar', prompt: 'La pintura de la cacería está mezclada. Ordena el plan.',
    steps: ['Seguir las huellas de la manada', 'Rodearla sin que se asuste', 'Cerrar el paso con la soga', 'Repartir entre toda la tribu'],
    explain: 'No se puede rodear a una manada que no encontraste, ni repartir lo que no cazaste: cada paso necesita al anterior.' }),
  r({ id: 'plan_2', kind: 'ordenar', prompt: 'Ordena los pasos para hacer fuego.',
    steps: ['Juntar ramas secas y paja', 'Frotar los palos hasta que humeen', 'Soplar la brasa sobre la paja', 'Agregar ramas más gruesas'],
    explain: 'Si pones las ramas gruesas antes de tener llama, el fuego se ahoga. El orden lo es todo.' }),
  r({ id: 'plan_3', kind: 'ordenar', prompt: 'Ordena cómo se pinta una mano en la roca.',
    steps: ['Moler la piedra roja (ocre)', 'Mezclar el polvo con agua', 'Apoyar la mano en la roca', 'Soplar la pintura alrededor de la mano'],
    explain: 'Primero se prepara la pintura y después se usa. Al soplar alrededor, la mano queda dibujada en negativo.' }),
  r({ id: 'plan_4', kind: 'ordenar', prompt: 'Ordena el plan para cruzar el río.',
    steps: ['Buscar la parte menos honda', 'Probar el fondo con la lanza', 'Cruzar en fila, despacio', 'Secarse junto al fuego'],
    explain: 'Probar el fondo antes de cruzar evita sorpresas: un buen plan revisa antes de actuar.' }),
  r({ id: 'plan_5', kind: 'vf', prompt: 'Si cambias el orden de los pasos de un plan, siempre sale lo mismo.', answer: false,
    explain: 'Falso: ponerse los zapatos antes que las medias no da lo mismo. El orden importa.' }),
  r({ id: 'plan_6', kind: 'vf', prompt: 'Un buen plan tiene que terminar en algún momento.', answer: true,
    explain: 'Verdadero: un plan que nunca termina no logra nada. Los algoritmos también deben terminar.' }),
  r({ id: 'plan_7', kind: 'opcion', prompt: '¿Qué hace falta para que otra persona pueda seguir tu plan?',
    options: ['Pasos claros y en orden', 'Muchos pasos, aunque sean confusos', 'Que solo tú lo entiendas', 'Empezar por el final'], answer: 0,
    explain: 'Si los pasos son claros y están en orden, cualquiera puede seguirlos. Eso es lo que hace a un algoritmo.' }),
  r({ id: 'plan_8', kind: 'opcion', prompt: '¿Para qué sirve dejar un plan pintado o escrito?',
    options: ['Para que otros lo sigan aunque tú no estés', 'Para que nadie más lo use', 'Para que se vea más difícil', 'No sirve de nada'], answer: 0,
    explain: 'Lo escrito no se olvida: la tribu entera puede cazar igual aunque falte quien hizo el plan.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'toquepala', field: 'prologo', name: 'Cuevas de Toquepala', where: 'Tacna, Perú, hace miles de años',
    text: 'Cuevas con algunas de las pinturas rupestres más antiguas del Perú. Muestran escenas de caza de guanacos: cazadores que rodean a la manada. Un plan pintado en la roca.' },
];

// ----- La caverna -----
const caverna: MapDef = {
  id: 'caverna', name: 'La Caverna',
  rows: [
    'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
    'KKKKKKKKKKKKKKKKKKrKrKKKKKKKKKKKKKKKKK',
    'KKKKKKKKKKKKKKKKccrrrrKKKKKKKKKKKKKKKK',
    'KKKKKKrKKKKKKKKKcrrrrrcrKKKKKKKKKKKKKK',
    'KKKKrrrccrKKKKKrrrcrcrcrKKKKKKKKKKKKKK',
    'KKKrcrKrrrrrrrrrrKcrrrrrKKKKKKKccrrKKK',
    'KKcrrrrrcrrrrrcrcrrrcccKKKKKKrrrrcrcKK',
    'KKrrrcccrccccrrrrcrrrrrrKKKKrrrrrcrrKK',
    'KKrrrrrcccKKKKKKKrrccrKKKKKKrrKcrrcrrK',
    'KKKrcrcrccKKKKKKKKccrKKKKKKKrcrrrcrrrK',
    'KKKcrcrcrKKKKKKKKKrccrKKKKKrrccrrcrrKK',
    'KKKKKKKccrKKKKKKKKKrrrcKKKrcrrrcccccrK',
    'KKKKKKKKrrrKrrKKrrrrrrccrwwrcKrrrrrcKK',
    'KKKKKKKrcrrcrrrKrcrcccrrrwwcKKcrcKKKKK',
    'KKKKKKKrrcrrrrrKccKrrrcrccKKKKKrrcKKKK',
    'KKKKKKKcrrrrrrrrrrcrcccrrcKKKKrcrcKKKK',
    'KKKKKKrrrrKccccrrcrcrrrcrrKKKKcrrKKKKK',
    'KKKKKKKrrrrrcrrrrrrrrKrrrKKKKKcrrrKKKK',
    'KKKKKKKrrrrrrcrKrrrcrrcrKKKcrrrrrrrcKK',
    'KKKrrrrrrKccccrKKrrrrrKcKKKKrrrrrrrrKK',
    'KKrrcKrrrKcKKKKKKKKKrKKKKKKcccrcrrrrrK',
    'KrccrcrrrKKKKKKKKKKKKKKKKKcrrcKrrrcrrK',
    'KKrrrrcrccKKKKKKKKKKKKKKKKcrrcrrKrrcKK',
    'KKcrcrcrrKKKKKKKKKKKKKKKKKKcrrcrrrrrKK',
    'KKrcrrcrrKKKKKKKKKKKKKKKKKKKcrrcrrrKKK',
    'KKKcrrKKKKKKKKKKKKKKKKKKKKKKrrrrcrKKKK',
    'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
    'KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK',
  ],
  spawn: [5, 22],
  theme: {
    sky: '#16142c', fog: '#221c3a', fogDensity: 0.024, ambient: '#7a6a98', sun: '#f0c898',
    tiles: { r: '#b8946a', c: '#cfa878', K: '#4e4870', w: '#2ab8c0' },
    props: { rock: '#6a6288', tree: '#4a5a32', trunk: '#4a3a22' },
  },
  torches: [[9, 17], [13, 13], [6, 21], [4, 9], [17, 6], [33, 11], [29, 19], [23, 13]],
  places: [
    { id: 'entrada', name: 'Boca de la cueva', text: 'Huele a humo y a pintura fresca.', x: 5, z: 22, r: 4 },
    { id: 'fogon', name: 'El fogón', text: 'Donde la tribu se reúne a planear.', x: 11, z: 16, r: 4 },
    { id: 'oeste', name: 'Galería de las manos', text: 'Manos pintadas en todas las paredes.', x: 6, z: 7, r: 4 },
    { id: 'norte', name: 'Galería alta', text: 'Aquí está pintada la manada.', x: 19, z: 5, r: 4 },
    { id: 'centro', name: 'Sala del arroyo', text: 'Agua fría que corre bajo la tierra.', x: 20, z: 15, r: 5 },
    { id: 'este', name: 'Galería de la soga', text: 'La pintura del final del plan.', x: 32, z: 9, r: 4 },
    { id: 'antesala', name: 'Antesala', text: 'Del fondo sale un ruido como de estática.', x: 31, z: 21, r: 4 },
  ],
  wanderers: [
    { unit: 'cazador', lines: ['Las huellas van al norte… ¿o venían de allá?', 'Sin la pintura no sé si primero se rodea o se cierra el paso.', 'Ese polvo me hizo olvidar cómo se ata la soga.'] },
    { unit: 'cazadora', lines: ['¡Viajero! La Pintora te espera junto al fuego.', 'Las piedras caminan solas desde que llegó el ruido.', 'Cuando el plan está en orden, nadie sale herido.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_pintora', x: 11, z: 14, unit: 'pintora', facing: Math.PI,
      talks: [
        { if: { notFlag: 'pintora_hablo' }, lines: [
          { who: 'pintora', text: '¿Vienes de la luz que se abrió en la roca? Entonces te mandó alguien que sabe lo que pasa.' },
          { who: 'pintora', text: 'Pinto el plan de la cacería en las paredes: primero las huellas, luego rodear, luego cerrar el paso. Así nadie se olvida y nadie sale herido.' },
          { who: 'pintora', text: 'Pero llegó un ruido. Mezcló mis pinturas, y ahora las piedras caminan con los pasos al revés y un polvo nos hace olvidar.' },
          { who: 'yo', text: 'Puedo ayudar. ¿Qué hago?' },
          { who: 'pintora', text: 'Ordena las tres pinturas: la de las manos al oeste, la de la manada arriba y la de la soga al este. Y toma esta lanza: lánzala siguiendo el plan, paso por paso.' },
        ], actions: [{ learn: 'plan_de_caza' }, { codex: 'concepto:plan' }, { flag: 'pintora_hablo' }, { toast: 'Nueva carta: Algoritmo Cazador (sigue los pasos 1, 2, 3 en el minijuego)' }] },
        { if: { all: [{ flag: 'revoltijo_vencido' }, { notFlag: 'pintora_final' }] }, lines: [
          { who: 'pintora', text: 'El guanaco volvió a la pared, y los pasos están en orden otra vez. Mañana cazamos.' },
          { who: 'pintora', text: 'Ese ruido que viste… mi abuela le decía «lo que deshace». Llévate esto: así sabrás que aquí alguien puso orden.' },
        ], actions: [{ give: 'mano_pintada' }, { give: 'charqui', qty: 2 }, { flag: 'pintora_final' }] },
        { if: { flagsCount: ['pintura_1', 'pintura_2', 'pintura_3'], min: 3 }, lines: [{ who: 'pintora', text: 'Las tres pinturas están en orden. Pero el guanaco grande sigue suelto en la cámara del fondo. Ten cuidado: embiste en línea recta.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'pintora', text: 'Siéntate junto al fuego y recupera fuerzas. Cuando un plan está claro, se sigue sin miedo.' }], actions: [{ heal: true }, { toast: 'La Pintora te cura' }] },
      ],
    },
    { kind: 'sign', id: 'cartel_cueva', x: 7, z: 21, model: 'altar',
      talks: [{ lines: [{ who: 'narrador', text: 'Una piedra plana con rayas pintadas: cuatro rayas, una tachada. Alguien llevaba la cuenta de algo.' }] }] },
    {
      kind: 'sign', id: 'pintura_1', model: 'pintura', x: 3, z: 6,
      talks: [
        { if: { notFlag: 'pintura_1' }, lines: [{ who: 'narrador', text: 'Manos pintadas en ocre y, debajo, los pasos de un plan… mezclados. Hay que ordenarlos.' }],
          actions: [{ reto: { concepts: ['plan'], count: 1, pass: 1, title: 'Pintura de las manos' }, onPass: [{ flag: 'pintura_1' }, { codex: 'lugar:toquepala' }, { toast: '¡Pintura ordenada! (1 de 3)' }], onFail: [{ toast: 'La pintura sigue mezclada. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Las manos de la tribu, en orden. Parecen saludar.' }] },
      ],
    },
    {
      kind: 'sign', id: 'pintura_2', model: 'pintura', x: 19, z: 2,
      talks: [
        { if: { notFlag: 'pintura_2' }, lines: [{ who: 'narrador', text: 'La manada de guanacos pintada en la roca… con los cazadores en el lugar equivocado.' }],
          actions: [{ reto: { concepts: ['plan'], count: 1, pass: 1, title: 'Pintura de la manada' }, onPass: [{ flag: 'pintura_2' }, { toast: '¡Pintura ordenada! (2 de 3)' }], onFail: [{ toast: 'La pintura sigue mezclada. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La manada, rodeada como manda el plan.' }] },
      ],
    },
    {
      kind: 'sign', id: 'pintura_3', model: 'pintura', x: 35, z: 8,
      talks: [
        { if: { notFlag: 'pintura_3' }, lines: [{ who: 'narrador', text: 'La soga que cierra el paso está pintada al principio, antes de las huellas. Así no funciona.' }],
          actions: [{ reto: { concepts: ['plan'], count: 1, pass: 1, title: 'Pintura de la soga' }, onPass: [{ flag: 'pintura_3' }, { toast: '¡Pintura ordenada! (3 de 3)' }], onFail: [{ toast: 'La pintura sigue mezclada. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La soga, al final del plan, donde va.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_ocre', x: 3, z: 9, items: [{ id: 'charqui', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_ocre' },
    { kind: 'enemy', id: 'revoltijos_oeste', x: 7, z: 8, group: ['revoltijo', 'revoltijo'], level: 1, spread: 2 },
    { kind: 'enemy', id: 'polvos_norte', x: 19, z: 7, group: ['polvo_olvido', 'polvo_olvido', 'revoltijo'], level: 1, spread: 2 },
    { kind: 'enemy', id: 'mezcla_centro', x: 21, z: 15, group: ['revoltijo', 'polvo_olvido'], level: 1, spread: 2 },
    { kind: 'enemy', id: 'revoltijos_este', x: 31, z: 10, group: ['revoltijo', 'revoltijo', 'polvo_olvido'], level: 2, spread: 2 },
    { kind: 'enemy', id: 'polvos_antesala', x: 32, z: 19, group: ['polvo_olvido', 'polvo_olvido', 'revoltijo'], level: 2, spread: 3 },
    {
      kind: 'exit', id: 'puerta_camara', x: 34, z: 22, zone: 'camara_pinturas', to: [10, 17], label: 'Cámara de las pinturas',
      lockedUnless: { flagsCount: ['pintura_1', 'pintura_2', 'pintura_3'], min: 3 }, locked: 'Un muro de estática tapa el paso. Primero ordena las tres pinturas.',
    },
    { kind: 'exit', id: 'salida_archivo', x: 3, z: 23, field: 'archivo', zone: 'vestibulo', to: [12, 13], label: 'Volver al Archivo' },
  ],
};

// ----- Cámara de las pinturas (arena del jefe): una sala redonda con la gran pintura en la pared -----
const camara: MapDef = {
  id: 'camara_pinturas', name: 'Cámara de las pinturas', music: 'combate',
  rows: [
    'KKKKKKKKKKKKKKKKKKKKK',
    'KKKKKKKKKKKKKKKKKKKKK',
    'KKKKKKKcccccccKKKKKKK',
    'KKKKKKccrrrrrccKKKKKK',
    'KKKKccrrrcccrrrccKKKK',
    'KKKKcrrcccccccrrcKKKK',
    'KKKcrrcccccccccrrcKKK',
    'KKccrcccccccccccrccKK',
    'KKcrrcccccccccccrrcKK',
    'KKcrcccccccccccccrcKK',
    'KKcrcccccccccccccrcKK',
    'KKcrcccccccccccccrcKK',
    'KKcrrcccccccccccrrcKK',
    'KKccrcccccccccccrccKK',
    'KKKcrrcccccccccrrcKKK',
    'KKKKcrrcccccccrrcKKKK',
    'KKKKccrrrcccrrrccKKKK',
    'KKKKKKccrrrrrccKKKKKK',
    'KKKKKKKcccccccKKKKKKK',
    'KKKKKKKKKKKKKKKKKKKKK',
    'KKKKKKKKKKKKKKKKKKKKK',
  ],
  spawn: [10, 17],
  theme: {
    sky: '#16142c', fog: '#26183a', fogDensity: 0.02, ambient: '#a08ab8', sun: '#ffc890',
    tiles: { c: '#cfa878', r: '#a8603a', K: '#4e4870' },
    props: { rock: '#6a6288' },
  },
  torches: [[4, 6], [16, 6], [4, 14], [16, 14]],
  places: [{ id: 'camara', name: 'Cámara de las pinturas', text: 'En la pared falta un guanaco.', x: 10, z: 10, r: 9 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_revoltijo', x: 10, z: 6, group: ['revoltijo_mayor'], level: 2, boss: true,
      intro: [
        { who: 'narrador', text: 'En la pared hay un hueco con forma de guanaco. El guanaco está aquí abajo, hecho de pedazos que no encajan.' },
        { who: 'revoltijo_mayor', text: '(Bufa. Sus patas van cada una por su lado.)' },
        { who: 'pintora', text: '(Desde la entrada) ¡Embiste derecho, sin plan! Muévete de su línea y golpéalo cuando se canse.' },
      ],
      onWin: [{ flag: 'revoltijo_vencido' }, { toast: '¡El guanaco vuelve a la pared!' }],
    },
    {
      kind: 'npc', id: 'npc_entropia', x: 10, z: 8, unit: 'entropia', if: { flag: 'revoltijo_vencido' },
      talks: [
        { if: { notFlag: 'entropia_vista' }, lines: [
          { who: 'entropia', text: 'Qué… curioso. Ordenaste los pasos. Lo pusiste todo… en su lugar.' },
          { who: 'yo', text: '¿Quién eres?' },
          { who: 'entropia', text: 'Soy lo que pasa cuando nadie mira. El polvo en los libros. La pintura que se borra. La idea que nadie recuerda.' },
          { who: 'entropia', text: 'No te odio, estudiante. Solo mezclo. Y tengo tiempo: todo el tiempo. Hay más ideas jóvenes, en otras épocas… frágiles.' },
          { who: 'entropia', text: 'Si quieres salvarlas, ven por ellas. Pero cada orden que pongas… yo lo puedo deshacer.' },
          { who: 'narrador', text: 'La esfera se deshace en estática y desaparece. Detrás queda un frío que no es de la cueva.' },
        ], actions: [{ codex: 'bestia:entropia' }, { flag: 'entropia_vista' }, { toast: 'La Entropía se fue… por ahora' }] },
        { lines: [{ who: 'narrador', text: 'Solo queda un zumbido de estática donde estaba la esfera.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_camara', x: 10, z: 18, zone: 'caverna', to: [33, 21], label: 'Volver a la cueva', lockedUnless: { flag: 'revoltijo_vencido' }, locked: 'El polvo no deja salir mientras el guanaco siga suelto.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'la_caverna', name: 'La Chispa: la caverna', main: true, startIf: { flag: 'bucle_roto' },
    steps: [
      { text: 'Habla con la Custodia: algo pasa más allá del Archivo', done: { flag: 'custodia_entropia' }, target: 'npc_custodia', zone: 'vestibulo' },
      { text: 'Cruza la luz hacia la caverna', done: { flag: 'zona:caverna' }, target: 'portal_caverna', zone: 'vestibulo' },
      { text: 'Habla con la Pintora junto al fuego', done: { flag: 'pintora_hablo' }, target: 'npc_pintora', zone: 'caverna' },
      { text: 'Ordena las tres pinturas de la cueva', done: { flagsCount: ['pintura_1', 'pintura_2', 'pintura_3'], min: 3 } },
      { text: 'Entra a la cámara de las pinturas', done: { flag: 'zona:camara_pinturas' }, target: 'puerta_camara', zone: 'caverna' },
      { text: 'Devuelve el guanaco a la pared: vence al Revoltijo Mayor', done: { flag: 'revoltijo_vencido' }, target: 'jefe_revoltijo', zone: 'camara_pinturas' },
      { text: 'Enfrenta la voz que quedó en la cámara', done: { flag: 'entropia_vista' }, target: 'npc_entropia', zone: 'camara_pinturas' },
      { text: 'Vuelve con la Pintora', done: { flag: 'pintora_final' }, target: 'npc_pintora', zone: 'caverna' },
    ],
    reward: [{ coins: 40 }, { flag: 'escena_caverna' }, { toast: 'Escena 1 de 4 completa: la caverna. La Custodia te espera en el Archivo.' }],
  },
  {
    id: 'ocre_escondido', name: 'Ocre escondido', startIf: { flag: 'pintora_hablo' },
    steps: [{ text: 'Encuentra el cofre secreto de la caverna', done: { flag: 'secreto_ocre' } }],
    reward: [{ coins: 20 }],
  },
];

export const CAVERNA = { units, abilities, items, maps: [caverna, camara], concepts, challenges, celebrities: [] as CelebrityDef[], landmarks, quests };
