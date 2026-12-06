// Arte, época 1: Arlés (Provenza, Francia), otoño de 1888. Vincent van Gogh, de 35 años, llegó en febrero buscando
// la luz del sur. Alquiló la Casa Amarilla de la plaza Lamartine, pintó los girasoles para recibir a su amigo Paul
// Gauguin, la terraza de un café de noche y el cielo estrellado sobre el Ródano. Usa el color a propósito: los
// complementarios (azul y naranja, rojo y verde, amarillo y violeta) puestos juntos se hacen brillar. La Entropía
// soltó aquí al eco de Van Gogh: los pinceles se rebelan y las manchas de óleo se arrastran por las calles. Hay
// tres pruebas (la paleta, la noche y la pincelada), el minijuego La rueda de colores y el eco en la orilla del
// Ródano, de noche, donde se transforma en el cielo en remolino e invoca la noche estrellada. Rigor: escolar. Su
// salud mental se cuenta con cuidado y respeto, sin detalles de la crisis de diciembre: sufrió, pidió ayuda, su
// hermano Theo lo sostuvo y siguió pintando.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Van Gogh)
  { id: 'carta_complementarios', name: 'Azul y naranja', icon: 'triple', field: 'arte', description: 'Dos pinceladas opuestas que se hacen brillar: dos golpes seguidos a distancia. En el QTE, traza la pincelada.', element: 'ingenio', kind: 'attack', shape: 'single', range: 5, power: 4, hits: 2, cost: 3, cooldown: 2, fx: 'bolt', qte: 'trazar', color: '#ff8a00', concept: 'complementarios' },
  // Enemigos
  { id: 'salpicadura', name: 'Salpicadura', field: 'arte', description: 'Sacude las cerdas y salpica pintura fresca.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#ffd23d' },
  { id: 'empaste', name: 'Empaste', field: 'arte', description: 'Una capa espesa de óleo que pega y frena.', element: 'ingenio', kind: 'attack', shape: 'around', range: 0, area: 1.2, power: 4, cost: 2, cooldown: 2, fx: 'aura', color: '#2a5ad8', status: [{ id: 'ralentizado', turns: 1, chance: 0.35 }] },
];

const items: ItemDef[] = [
  { id: 'cartas_theo', name: 'Las cartas a Theo', field: 'arte', kind: 'reliquia', rarity: 'historico', color: '#ffd23d', perks: { energy: 0.08, lowHp: 0.12 },
    description: 'Un fajo de cartas con dibujitos en los márgenes: lo que Vincent pintaba, cómo y por qué, contado a su hermano.',
    lore: 'Vincent le escribió a su hermano Theo más de seiscientas cartas. Theo, que vendía cuadros en París, le mandaba dinero y ánimo todos los meses. Gracias a esas cartas sabemos cómo pensaba cada cuadro: qué colores puso juntos y qué quería que sintiera quien lo mirara.' },
  { id: 'pan_campo', name: 'Pan de campo', field: 'arte', kind: 'consumible', description: 'Una hogaza de la panadería de la plaza. Recupera 25 de vida.', heal: 25, color: '#d8a860' },
];

const VANGOGH_MODEL: UnitDef['model'] = { skin: '#f0c8a8', body: '#3a5a9a', legs: '#3a3a42', accent: '#ffd23d', hair: { style: 'receding', color: '#c8602a' }, top: 'jacket', accessories: ['full_beard', 'hat'], accessoryColor: '#e8c860', mouth: 'serious', eyeShape: 'tired', gear: { main: { shape: 'brush', color: '#ffd23d' } } };

const units: UnitDef[] = [
  {
    id: 'vangogh_1888', name: 'Vincent van Gogh', title: 'Pintor, 35 años', field: 'arte',
    model: VANGOGH_MODEL,
    stats: { hp: 30, atk: 5, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Nació en los Países Bajos. Fue vendedor de cuadros, maestro y predicador antes de ser pintor, a los 27 años. Llegó a Arlés en febrero de 1888 buscando la luz y el color del sur. Pinta al aire libre casi todos los días, aunque haga viento.',
  },
  {
    id: 'roulin', name: 'Joseph Roulin', title: 'El cartero, amigo de Vincent', field: 'arte',
    model: { skin: '#e8b890', body: '#2a3a6a', legs: '#2a2a3a', accent: '#e8c040', hair: { style: 'flat', color: '#4a3a2a' }, top: 'uniform', accessories: ['long_beard', 'cap'], accessoryColor: '#2a3a6a', mouth: 'smile', gear: { main: { shape: 'scroll', color: '#f0e8d8' } } },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Trabaja en el correo de la estación de trenes. Tiene una barba enorme, canta en el café y es uno de los mejores amigos de Vincent en Arlés. Vincent lo pintó a él y a toda su familia.',
  },
  {
    id: 'gauguin', name: 'Paul Gauguin', title: 'Pintor, llegó en octubre', field: 'arte',
    model: { skin: '#e0b090', body: '#4a2a2a', legs: '#2a2a2a', accent: '#c8602a', hair: { style: 'slick', color: '#3a2a1a' }, top: 'coat', accessories: ['mustache', 'beret'], accessoryColor: '#2a2a3a', mouth: 'smirk', brow: 'thick', gear: { main: { shape: 'brush', color: '#c8602a' } } },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Pintor francés. Vincent lo invitó a vivir en la Casa Amarilla para fundar un «taller del sur». Pinta de memoria y con colores planos; Vincent, mirando lo que tiene delante. Discuten todo el día.',
  },
  {
    id: 'ginoux', name: 'Marie Ginoux', title: 'Dueña del café de la estación', field: 'arte',
    model: { skin: '#e8c0a0', body: '#1e1e2a', legs: '#1e1e2a', accent: '#f0e8d8', hair: { style: 'updo', color: '#1a1410' }, top: 'dress', accessories: ['scarf'], accessoryColor: '#f0e8d8', lashes: true, mouth: 'neutral' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Atiende con su esposo el café donde Vincent comió y vivió unos meses. Gauguin y Vincent la retrataron vestida de arlesiana.',
  },
  {
    id: 'pincel_rebelde', name: 'Pincel rebelde', title: 'Pinta solo, y mal', field: 'arte',
    model: { shape: 'monster', monster: 'pincel', skin: '#e8d8b0', body: '#8a5a32', accent: '#ffd23d', eyes: '#c23cff', scale: 0.85 },
    stats: { hp: 14, atk: 7, def: 1, mov: 4, spd: 7, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['salpicadura'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'pan_campo', chance: 0.2 }],
    bio: 'Un pincel que la Entropía soltó de la caja de pinturas. Salpica colores al azar, sin mirar.',
    lesson: 'El pincel no pinta solo: el pintor decide cada color y cada trazo. Van Gogh dejaba ver la dirección de sus pinceladas a propósito, para que el cielo girara o el trigo se moviera con el viento.',
  },
  {
    id: 'mancha_oleo', name: 'Mancha de óleo', title: 'Espesa y pegajosa', field: 'arte',
    model: { shape: 'monster', monster: 'mancha', skin: '#2a5ad8', body: '#2a5ad8', accent: '#ffd23d', eyes: '#c23cff' },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['empaste'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Un pegote de pintura al óleo que se cayó de la paleta y se arrastra dejando un rastro azul.',
    lesson: 'El óleo es pigmento molido en aceite: tarda días en secar y se puede poner muy espeso. Esa técnica se llama empaste: la pintura queda en relieve y atrapa la luz.',
  },
  {
    id: 'eco_vangogh_1888', name: 'El eco de Van Gogh', title: 'El color, solo para sus ojos', field: 'arte',
    model: { ...VANGOGH_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'brush', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 72, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { ingenio: 1.2, caos: 0.5 }, abilities: ['girasoles', 'salpicadura', 'empaste'],
    special: { name: 'Los girasoles', shout: '¡Todo amarillo, todo mío!', color: '#ffd23d', every: 13, steps: [
      { kind: 'summon', ids: ['pincel_rebelde'] }, { kind: 'zones', at: 0.4, pattern: 'anillos', power: 5, color: '#ffd23d' } ] },
    boss: true, xp: 115, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El cielo en remolino', text: 'El eco levanta el pincel al cielo y se vuelve lo que pinta: un torbellino de pinceladas azules y amarillas, con la luna y un ciprés como una llama.', minijuego: 'color',
        arena: { sky: '#0e1a3a', fog: '#1a2a5a', light: '#ffd23d' },
        model: { shape: 'monster', monster: 'remolino', skin: '#1e3a8a', body: '#1e3a8a', accent: '#ffd23d', eyes: '#c23cff', scale: 1.4 },
        summon: ['mancha_oleo', 'pincel_rebelde'] },
      { atHp: 0.3, name: 'La noche estrellada', text: 'El eco pinta el cielo entero de una vez: las estrellas giran y caen sobre el río.', haste: 1.15, special: INVOCACIONES.vangogh,
        hazard: { name: 'Estrellas que caen', every: 4, count: 3, power: 5, color: '#ffd23d' } },
    ],
    bio: 'La sombra que la Entropía hizo de Van Gogh. Quiere que el color sea solo suyo y que nadie más se atreva a pintar.',
    lesson: 'Van Gogh vendió muy poco en vida, pero nunca dejó de pintar ni de compartir lo que aprendía: en sus cartas explicaba cada color. Hoy sus cuadros son de todos.',
    exam: ['complementarios', 'vida_vincent'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'colores_primarios', field: 'arte', name: 'Primarios y mezclas', topic: 'vangogh',
    summary: 'En la rueda de los pintores hay tres colores primarios: amarillo, rojo y azul. No se pueden lograr mezclando otros. Mezclando dos primarios salen los secundarios: naranja (amarillo y rojo), violeta (rojo y azul) y verde (azul y amarillo). Mezclando un primario con un secundario vecino salen los intermedios, como el amarillo verdoso. Con blanco se aclara; con su opuesto, se apaga.',
    example: ['Van Gogh llevaba al campo pocos tubos de color y mezclaba el resto en la paleta.', 'En la pantalla los primarios son otros (rojo, verde y azul) porque ahí se suma luz, no pintura.'] },
  { id: 'complementarios', field: 'arte', name: 'Los complementarios', topic: 'vangogh', ability: 'carta_complementarios',
    summary: 'Los complementarios son los colores opuestos en la rueda: amarillo y violeta, rojo y verde, azul y naranja. Puestos uno al lado del otro, los dos se ven más intensos («vibran»). Mezclados, se apagan en un gris pardo. Van Gogh los usaba a propósito: «busco expresar con el rojo y el verde las terribles pasiones humanas», escribió del café de noche.',
    example: ['En la terraza del café, el toldo amarillo-naranja brilla contra el cielo azul de la noche.', 'Los girasoles amarillos se ven más fuertes sobre un fondo azul o violeta.'] },
  { id: 'pincelada', field: 'arte', name: 'La pincelada y el empaste', topic: 'vangogh',
    summary: 'Van Gogh no esconde sus pinceladas: son gruesas, cortas y van en la dirección de lo que pinta (curvas en el cielo, rectas en el trigo, en llamas en los cipreses). Pone el óleo tan espeso que queda en relieve (empaste). Por eso se lo llama postimpresionista: aprendió de los impresionistas a pintar la luz y el color al aire libre, pero buscó expresar lo que sentía, no solo lo que veía.',
    example: ['De cerca, un cuadro de Van Gogh parece un campo arado de pintura.', 'Pintaba muy rápido: en Arlés hizo unos doscientos cuadros en quince meses.'] },
  { id: 'luz_noche', field: 'arte', name: 'Pintar la noche', topic: 'vangogh',
    summary: 'En septiembre de 1888, Van Gogh salió a pintar de noche, al aire libre, a la luz de los faroles de gas: la terraza de un café en la Plaza del Foro y el cielo estrellado sobre el Ródano. Le escribió a su hermana que la noche tiene más vida y más color que el día. Pintó la noche sin negro: con azules, violetas y verdes oscuros, y estrellas amarillas y blancas.',
    example: ['En La terraza del café por la noche no hay ni una gota de negro.', 'Para ver lo que pintaba de noche, dicen que se ponía velas en el sombrero, pero no hay pruebas: es una leyenda.'] },
  { id: 'vida_vincent', field: 'arte', name: 'La vida de Vincent', topic: 'vangogh',
    summary: 'Vincent pintó durante solo diez años, de los 27 a los 37, y dejó cerca de novecientos cuadros. En vida vendió muy poco; lo sostuvo su hermano Theo, con dinero y con más de seiscientas cartas. Tuvo problemas de salud mental: a fines de 1888 sufrió una crisis fuerte en Arlés y pasó un tiempo en el hospital, y después pidió que lo cuidaran en Saint-Rémy, donde siguió pintando. Murió en 1890. Hoy es uno de los pintores más queridos del mundo.',
    example: ['Pedir ayuda cuando uno se siente muy mal es un acto de valentía, no de debilidad.', 'La Noche estrellada la pintó en 1889, desde la ventana del hospital de Saint-Rémy.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'arte' } as ChallengeDef);
// Rueda: 0 amarillo, 1 amarillo anaranjado, 2 naranja, 3 rojo anaranjado, 4 rojo, 5 rojo violeta, 6 violeta,
// 7 azul violeta, 8 azul, 9 azul verdoso, 10 verde, 11 amarillo verdoso
const challenges: ChallengeDef[] = [
  // Primarios y mezclas
  r({ id: 'vg_pr_1', concept: 'colores_primarios', kind: 'opcion', prompt: '¿Cuáles son los tres colores primarios de la rueda de los pintores?',
    options: ['Amarillo, rojo y azul', 'Verde, naranja y violeta', 'Blanco, negro y gris', 'Rojo, verde y azul'], answer: 0,
    explain: 'No se pueden lograr mezclando otros colores. (Rojo, verde y azul son los primarios de la luz, los de una pantalla.)' }),
  r({ id: 'vg_pr_2', concept: 'colores_primarios', kind: 'vf', prompt: 'Mezclando pintura amarilla y azul sale verde.', answer: true,
    explain: 'Verdadero: el verde es el secundario entre el amarillo y el azul.' }),
  r({ id: 'vg_co_1', concept: 'colores_primarios', kind: 'color', prompt: 'El pétalo del girasol pide naranja. ¿Qué dos pinturas mezclas?',
    color: { modo: 'mezcla', target: 2, paleta: [0, 4, 8] },
    explain: 'Amarillo con rojo da naranja: el secundario entre los dos.' }),
  r({ id: 'vg_co_2', concept: 'colores_primarios', kind: 'color', prompt: 'El tallo pide verde. ¿Qué dos pinturas mezclas?',
    color: { modo: 'mezcla', target: 10, paleta: [0, 4, 8, 6] },
    explain: 'Amarillo con azul da verde. El violeta no ayuda: está lejos del verde en la rueda.' }),
  r({ id: 'vg_co_3', concept: 'colores_primarios', kind: 'color', prompt: 'Las uvas de la viña roja piden violeta. ¿Qué mezclas?',
    color: { modo: 'mezcla', target: 6, paleta: [0, 4, 8, 2] },
    explain: 'Rojo con azul da violeta.' }),
  r({ id: 'vg_co_4', concept: 'colores_primarios', kind: 'color', prompt: 'El cielo de la noche pide azul violeta. ¿Qué mezclas?', level: 2,
    color: { modo: 'mezcla', target: 7, paleta: [6, 8, 0, 2] },
    explain: 'Violeta con azul: dos vecinos en la rueda dan el del medio, el azul violeta.' }),
  r({ id: 'vg_co_5', concept: 'colores_primarios', kind: 'color', prompt: 'Los cipreses al sol de la tarde piden amarillo verdoso. ¿Qué mezclas?', level: 2,
    color: { modo: 'mezcla', target: 11, paleta: [0, 10, 4, 6] },
    explain: 'Amarillo con verde: el intermedio entre los dos.' }),
  r({ id: 'vg_co_6', concept: 'colores_primarios', kind: 'color', prompt: 'Los techos de tejas piden rojo anaranjado. ¿Qué mezclas?', level: 3,
    color: { modo: 'mezcla', target: 3, paleta: [2, 4, 8, 10] },
    explain: 'Naranja con rojo da rojo anaranjado. Ojo: naranja con azul se apagan (son opuestos).' }),
  // Los complementarios
  r({ id: 'vg_cm_1', concept: 'complementarios', kind: 'opcion', prompt: '¿Qué son los colores complementarios?',
    options: ['Los opuestos en la rueda de colores', 'Los que están al lado en la rueda', 'Los colores claros', 'Los que combinan con todo'], answer: 0,
    explain: 'Amarillo y violeta, rojo y verde, azul y naranja. Juntos, se hacen brillar.' }),
  r({ id: 'vg_cm_2', concept: 'complementarios', kind: 'vf', prompt: 'Si mezclas dos colores complementarios en la paleta, sale un color más brillante.', answer: false,
    explain: 'Falso: mezclados se apagan en un gris pardo. Brillan cuando se ponen uno al lado del otro, sin mezclar.' }),
  r({ id: 'vg_cc_1', concept: 'complementarios', kind: 'color', prompt: 'En el café de noche, las paredes son rojas. ¿Qué color pones al lado para que vibren?',
    color: { modo: 'complemento', target: 4 },
    explain: 'El verde: Van Gogh pintó el café de noche con rojos y verdes que chocan a propósito.' }),
  r({ id: 'vg_cc_2', concept: 'complementarios', kind: 'color', prompt: 'El cielo sobre el Ródano es azul. ¿De qué color pintas las luces de gas para que brillen?',
    color: { modo: 'complemento', target: 8 },
    explain: 'El naranja, el opuesto del azul: las luces del río se ven encendidas de verdad.' }),
  r({ id: 'vg_cc_3', concept: 'complementarios', kind: 'color', prompt: 'Los girasoles son amarillos. ¿Qué color de fondo los hace brillar más?', level: 2,
    color: { modo: 'complemento', target: 0 },
    explain: 'El violeta, el opuesto del amarillo.' }),
  r({ id: 'vg_cc_4', concept: 'complementarios', kind: 'color', prompt: 'Una barca en el agua es azul verdosa. ¿Qué color pones al lado?', level: 3,
    color: { modo: 'complemento', target: 9 },
    explain: 'El rojo anaranjado: el intermedio opuesto, del otro lado de la rueda.' }),
  // La pincelada
  r({ id: 'vg_pi_1', concept: 'pincelada', kind: 'opcion', prompt: '¿Qué es el empaste?',
    options: ['Poner la pintura tan espesa que queda en relieve', 'Mezclar la pintura con agua', 'Borrar con un trapo', 'Pegar papeles en el cuadro'], answer: 0,
    explain: 'Van Gogh ponía el óleo grueso, a veces directo del tubo. Las pinceladas se ven y atrapan la luz.' }),
  r({ id: 'vg_pi_2', concept: 'pincelada', kind: 'vf', prompt: 'Van Gogh escondía sus pinceladas para que el cuadro pareciera una foto.', answer: false,
    explain: 'Falso: las dejaba ver, y las movía según lo que pintaba: curvas en el cielo, rectas en el trigo.' }),
  r({ id: 'vg_pi_3', concept: 'pincelada', kind: 'opcion', prompt: '¿Por qué a Van Gogh se lo llama postimpresionista?', level: 2,
    options: ['Aprendió de los impresionistas, pero buscó expresar lo que sentía', 'Pintó antes que los impresionistas', 'Solo pintaba en blanco y negro', 'Pintaba copiando fotos'], answer: 0,
    explain: 'De los impresionistas tomó el color y el aire libre; después exageró el color y la pincelada para mostrar emociones.' }),
  // Pintar la noche
  r({ id: 'vg_no_1', concept: 'luz_noche', kind: 'vf', prompt: 'En La terraza del café por la noche, Van Gogh no usó pintura negra.', answer: true,
    explain: 'Verdadero: la noche está hecha de azules, violetas y verdes, con el amarillo de la luz de gas.' }),
  r({ id: 'vg_no_2', concept: 'luz_noche', kind: 'opcion', prompt: '¿Cómo pintó Van Gogh la terraza del café?',
    options: ['Al aire libre, de noche, a la luz de los faroles', 'De memoria, en su cuarto, de día', 'Copiando una postal', 'Desde un globo'], answer: 0,
    explain: 'Se instaló en la plaza con su caballete. Le encantaba pintar «en el lugar».' }),
  r({ id: 'vg_no_3', concept: 'luz_noche', kind: 'ordenar', prompt: 'Ordena cómo trabajaba Van Gogh un cuadro al aire libre.', level: 2,
    steps: ['Elegir el lugar y mirar mucho', 'Dibujar las líneas principales', 'Poner los colores grandes', 'Cargar las pinceladas y los detalles', 'Contárselo a Theo en una carta'],
    explain: 'Muchas veces lo terminaba en un día. Y casi siempre se lo contaba a su hermano, con un dibujito.' }),
  // La vida de Vincent
  r({ id: 'vg_vi_1', concept: 'vida_vincent', kind: 'opcion', prompt: '¿Quién sostuvo a Vincent con dinero y cartas toda su vida de pintor?',
    options: ['Su hermano Theo', 'Paul Gauguin', 'El rey de Francia', 'Un museo de Ámsterdam'], answer: 0,
    explain: 'Theo vendía cuadros en París. Se escribieron más de seiscientas cartas.' }),
  r({ id: 'vg_vi_2', concept: 'vida_vincent', kind: 'vf', prompt: 'Van Gogh fue famoso y rico mientras vivía.', answer: false,
    explain: 'Falso: vendió muy poco. La fama llegó después, en buena parte gracias a Johanna, la esposa de Theo, que cuidó sus cuadros y publicó sus cartas.' }),
  r({ id: 'vg_vi_3', concept: 'vida_vincent', kind: 'opcion', prompt: 'Vincent tuvo problemas de salud mental. ¿Qué hizo cuando se sintió muy mal?', level: 2,
    options: ['Pidió ayuda y dejó que lo cuidaran, y siguió pintando', 'Nunca se lo contó a nadie', 'Dejó de pintar para siempre', 'Se fue a vivir solo al bosque'], answer: 0,
    explain: 'En 1889 pidió que lo cuidaran en el hospital de Saint-Rémy. Ahí pintó más de cien cuadros, entre ellos La noche estrellada. Pedir ayuda es de valientes.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'casa_amarilla', field: 'arte', name: 'La Casa Amarilla', where: 'Arlés, Francia, 1888',
    text: 'La casa de la plaza Lamartine donde Vincent alquiló cuatro cuartos. Soñaba con un «taller del sur» donde vivieran y pintaran varios artistas; solo llegó Gauguin. La casa se destruyó en un bombardeo en 1944, pero el cuadro que Vincent le pintó la conserva.' },
  { id: 'cafe_forum', field: 'arte', name: 'El café de la Plaza del Foro', where: 'Arlés, Francia, 1888',
    text: 'El café cuya terraza Vincent pintó de noche, en septiembre de 1888, con el toldo amarillo y el cielo azul lleno de estrellas. Todavía existe, pintado de amarillo como en el cuadro.' },
];

// ----- Arlés, 1888: el Ródano al oeste con su muelle; las calles del centro, la Plaza del Foro con la terraza del
// café y la plaza Lamartine con la Casa Amarilla; al sur, los trigales con girasoles y cipreses, el canal con el
// puente de Langlois y los huertos -----
const arles: MapDef = {
  id: 'arles', name: 'Arlés, 1888',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'T~~~~wpfffffffffffffpfffffffffffffp,,,,,,,,T,T',
    'T~~~~wpfZZZfZZZfZZZfpfZZZfZZZfZZZfpZZZZZZZ,,,T',
    'T~~~~wpfZZZfZZZfZZZfpfZZZfZZZfZZZfpZZZZZZZ,,,T',
    'T~~~~wpfZZZfZZZfZZZfpfZZZfZZZfZZZfpZZZZZZZ,,TT',
    'T~~~~wpfZZZfZZZfZZZfpfffffffffffffpZZZZZZZ,,,T',
    'T~~~~wpfZZZfZZZfZZZfpfZZZfZZZfZZZfp,,,,,,,,,,T',
    'T~~~~wpfZZZfZZZfZZZfpfZZZfZZZfZZZfp,T,,,,,,T,T',
    'T~~~~wpfffffffffffffpfZZZfZZZfZZZfpppppppppppT',
    'T~~~~wpppppppppppppppppppppppppppppppppppppppT',
    'T~~~~wpfffffffffffffppppZZZZpppppppffffffffffT',
    'T~~~~wpfZZZfZZZfZZZfppppZZZZpppppppfZZZfZZZffT',
    'T~~~~wpfZZZfZZZfZZZfppppZZZZpppppppfZZZfZZZffT',
    'T~~~~wpfZZZfZZZfZZZfpppppppppZZZpppfZZZfZZZffT',
    'T~~~~wpfffffffffffffpppppppppZZZpppffffffffffT',
    'T~~~~wpfZZZfZZZfZZZfpppppppppZZZpppfZZZfZZZffT',
    'T~~~~wpfZZZfZZZfZZZfpppppppppppppppfZZZfZZZffT',
    'T~~~~wpfZZZfZZZfZZZfpppppppppppppppfZZZfZZZffT',
    'T~~~~wpppppppppppppppppppppppppppppppppppppppT',
    'T~~~~wpZ....,..,,.,.p,,,.,.~~,..,,....,Z.....T',
    'T~~~~wp.sssssssssss.p.ZZ...~~,ssssssssssssss.T',
    'T~~~~wp,ssZZssssZZs.p.ZZZ.,~~,ssssssssssssss.T',
    'T~~~~wp.ssZZssssZZs.p,,,,..~~,ssssssssssssss.T',
    'T~~~~wp.sssssssZsss.p..,..,~~.ssssssssssssss.T',
    'T~~~~wppppppppppppppppppppbbbbpppppppppppppppT',
    'T~~~~wp.sssssssssss.p,..,..~~...,..,....,,.,.T',
    'T~~~~wp.ssssssZZsss,p.ZZ,..~~,.Z.T.T.T,T..Z..T',
    'T~~~~wp,ssssssZZsss.p.ZZ.Z.~~....,.,.,.......T',
    'T~~~~wp.,.,..,..,.,.p......~~,...T.T.T.T.T...T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [7, 27],
  structures: [
    { kind: 'casa_amarilla', x: 37, z: 2, w: 5, d: 4 },
    { kind: 'cafe_terraza', x: 24, z: 10, w: 4, d: 3 },
    { kind: 'casa_provenza', x: 8, z: 2, w: 3, d: 3, color: '#e8d8b8' },
    { kind: 'casa_provenza', x: 12, z: 2, w: 3, d: 3, color: '#e8c8a0' },
    { kind: 'casa_provenza', x: 16, z: 2, w: 3, d: 3, color: '#f0dcc0' },
    { kind: 'casa_provenza', x: 8, z: 5, w: 3, d: 3, color: '#e0b898' },
    { kind: 'casa_provenza', x: 12, z: 5, w: 3, d: 3, color: '#ead0a8' },
    { kind: 'casa_provenza', x: 16, z: 5, w: 3, d: 3, color: '#e8d8b8' },
    { kind: 'casa_provenza', x: 22, z: 2, w: 3, d: 3, color: '#e8c8a0' },
    { kind: 'casa_provenza', x: 26, z: 2, w: 3, d: 3, color: '#f0dcc0' },
    { kind: 'casa_provenza', x: 30, z: 2, w: 3, d: 3, color: '#e0b898' },
    { kind: 'casa_provenza', x: 22, z: 6, w: 3, d: 3, color: '#ead0a8' },
    { kind: 'casa_provenza', x: 26, z: 6, w: 3, d: 3, color: '#e8d8b8' },
    { kind: 'casa_provenza', x: 30, z: 6, w: 3, d: 3, color: '#e8c8a0' },
    { kind: 'casa_provenza', x: 8, z: 11, w: 3, d: 3, rot: 2, color: '#f0dcc0' },
    { kind: 'casa_provenza', x: 12, z: 11, w: 3, d: 3, rot: 2, color: '#e0b898' },
    { kind: 'casa_provenza', x: 16, z: 11, w: 3, d: 3, rot: 2, color: '#ead0a8' },
    { kind: 'casa_provenza', x: 8, z: 15, w: 3, d: 3, color: '#e8d8b8' },
    { kind: 'casa_provenza', x: 12, z: 15, w: 3, d: 3, color: '#e8c8a0' },
    { kind: 'casa_provenza', x: 16, z: 15, w: 3, d: 3, color: '#f0dcc0' },
    { kind: 'casa_provenza', x: 36, z: 11, w: 3, d: 3, color: '#e0b898' },
    { kind: 'casa_provenza', x: 40, z: 11, w: 3, d: 3, color: '#ead0a8' },
    { kind: 'casa_provenza', x: 36, z: 15, w: 3, d: 3, color: '#e8d8b8' },
    { kind: 'casa_provenza', x: 40, z: 15, w: 3, d: 3, color: '#e8c8a0' },
    { kind: 'casa_provenza', x: 29, z: 13, w: 3, d: 3, rot: 2, color: '#f0dcc0' },
    { kind: 'puente_langlois', x: 26, z: 24, w: 4, d: 1 },
    { kind: 'girasoles', x: 10, z: 21, w: 2, d: 2 },
    { kind: 'girasoles', x: 14, z: 26, w: 2, d: 2 },
    { kind: 'girasoles', x: 16, z: 21, w: 2, d: 2 },
    { kind: 'girasoles', x: 22, z: 20, w: 2, d: 2 },
    { kind: 'girasoles', x: 22, z: 26, w: 2, d: 2 },
    { kind: 'cipres', x: 24, z: 21, w: 1, d: 1, h: 4.5 },
    { kind: 'cipres', x: 25, z: 27, w: 1, d: 1, h: 5 },
    { kind: 'cipres', x: 31, z: 26, w: 1, d: 1, h: 4.2 },
    { kind: 'cipres', x: 42, z: 26, w: 1, d: 1, h: 5.2 },
    { kind: 'cipres', x: 39, z: 19, w: 1, d: 1, h: 4.6 },
    { kind: 'cipres', x: 7, z: 19, w: 1, d: 1, h: 4.4 },
    { kind: 'caballete', x: 15, z: 23 },
  ],
  theme: {
    sky: '#7ab0e8', fog: '#e8dcc0', fogDensity: 0.009, ambient: '#e0c8a0', sun: '#fff0c0',
    tiles: { '.': '#a8b860', ',': '#b8c068', p: '#d8c8a0', f: '#e0d0a8', s: '#e8c050', w: '#5a9ab8', '~': '#3a7ab0', b: '#a88a52', '#': '#c8b088' },
    props: { tree: '#6a9a3a', trunk: '#6a4a2a', rock: '#c8b898', building: '#e8d8b8', roof: '#b85a32' },
  },
  places: [
    { id: 'lamartine', name: 'La plaza Lamartine', text: 'Un jardín con árboles y, en la esquina, una casa pintada de amarillo con postigos verdes.', x: 39, z: 6, r: 5 },
    { id: 'forum', name: 'La Plaza del Foro', text: 'Una plaza empedrada con un café de toldo amarillo. De noche, la luz de gas pinta las piedras de naranja.', x: 27, z: 14, r: 5 },
    { id: 'rodano', name: 'El muelle del Ródano', text: 'El río ancho y verde azulado. Las barcazas de arena descargan en la orilla.', x: 6, z: 12, r: 4 },
    { id: 'trigales', name: 'Los trigales', text: 'Trigo dorado, girasoles altos y cipreses oscuros como llamas. El mistral sopla y todo se mueve.', x: 13, z: 24, r: 6 },
    { id: 'langlois', name: 'El puente de Langlois', text: 'Un puente levadizo de madera sobre el canal. Las lavanderas lavan ropa en la orilla.', x: 27, z: 24, r: 3 },
  ],
  wanderers: [
    { unit: 'gauguin', lines: ['Vincent pinta lo que ve. Yo pinto lo que recuerdo. Así se pinta mejor, se lo digo todos los días.', 'Esa luz morada no es de ningún cuadro mío. Los pinceles salpican solos.', 'La Casa Amarilla es un desorden, pero los girasoles de mi cuarto… esos están bien pintados.'] },
    { unit: 'ginoux', lines: ['Monsieur Vincent come poco y pinta mucho. Siempre lleva la ropa manchada de colores.', 'Desde que llegó esa luz morada, aparecen manchas de pintura en mis mesas. Y nadie pintó nada.', 'De noche, la plaza se llena de gente. Él pone su caballete en medio y pinta como si fuera de día.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_roulin', x: 38, z: 7, unit: 'roulin', facing: Math.PI,
      talks: [
        { if: { notFlag: 'roulin_hablo' }, lines: [
          { who: 'roulin', text: '¡Cuidado con ese pincel, que salpica! …Ya se fue. Buenas tardes. Joseph Roulin, del correo.' },
          { who: 'roulin', text: 'Esa casa amarilla es la de mi amigo Vincent, el pintor holandés. Le llevo las cartas de su hermano Theo casi todos los días.' },
          { who: 'roulin', text: 'Desde que bajó esa luz morada, los pinceles pintan solos y el color se escapa de los cuadros. Vincent está en los trigales, al sur, con su caballete.' },
        ], actions: [{ codex: 'lugar:casa_amarilla' }, { flag: 'roulin_hablo' }] },
        { if: { flag: 'vangogh_final' }, lines: [{ who: 'roulin', text: 'Vincent quiere pintarme otra vez, con mi uniforme de gala. ¡Y a mis hijos también!' }], actions: [{ heal: true }] },
        { lines: [{ who: 'roulin', text: 'Siéntese en el banco de la plaza. Mi esposa hizo pan esta mañana.' }], actions: [{ heal: true }, { toast: 'Roulin te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_vangogh', x: 14, z: 23, unit: 'vangogh_1888', facing: 0,
      talks: [
        { if: { notFlag: 'vangogh_hablo' }, lines: [
          { who: 'vangogh_1888', text: 'Mira ese trigo con el cielo detrás: amarillo contra azul. ¿Ves cómo se encienden los dos? En el norte nunca vi colores así.' },
          { who: 'yo', text: '¿Por qué se encienden?' },
          { who: 'vangogh_1888', text: 'Porque son casi opuestos. Cada color tiene su pareja del otro lado de la rueda; juntos, se hacen fuertes. Mezclados, se apagan. Por eso los pongo lado a lado.' },
          { who: 'vangogh_1888', text: 'La Entropía quiere que el color sea de uno solo, que nadie más se atreva a pintar. Mis pinceles se volvieron locos.' },
          { who: 'vangogh_1888', text: 'Toma, te enseño una pincelada. Y ayúdame con tres cosas: la paleta en la Casa Amarilla, la noche en el café y la pincelada aquí, en el trigal.' },
        ], actions: [{ learn: 'carta_complementarios' }, { codex: 'concepto:complementarios' }, { codex: 'celebre:vangogh' }, { flag: 'vangogh_hablo' }, { toast: 'Nueva carta: Azul y naranja (traza la pincelada)' }] },
        { if: { all: [{ flag: 'vangogh_libre' }, { notFlag: 'vangogh_final' }] }, lines: [
          { who: 'vangogh_1888', text: 'Los colores volvieron a sus tubos, y los pinceles a la caja.' },
          { who: 'vangogh_1888', text: 'Casi nadie compra mis cuadros. A veces me siento muy mal, y cuando pasa, ahora sé que tengo que pedir ayuda. Theo siempre me contesta.' },
          { who: 'vangogh_1888', text: 'Toma estas cartas. Ahí está todo lo que aprendí del color. Pinta tú también, aunque nadie lo mire.' },
        ], actions: [{ give: 'cartas_theo' }, { give: 'pan_campo', qty: 2 }, { codex: 'concepto:vida_vincent' }, { codex: 'lugar:cafe_forum' }, { flag: 'vangogh_final' }] },
        { if: { all: [{ flagsCount: ['exp_paleta', 'exp_noche', 'exp_trigal'], min: 3 }, { notFlag: 'exp_color' }] }, lines: [
          { who: 'vangogh_1888', text: 'La paleta, la noche y la pincelada. Falta el cuadro de los girasoles, en mi casa: la Entropía le borró los colores.' },
          { who: 'vangogh_1888', text: 'Dos vecinos en la rueda se mezclan en el del medio. Dos opuestos se encienden juntos. Con eso alcanza.' },
        ] },
        { if: { flag: 'exp_color' }, lines: [{ who: 'vangogh_1888', text: 'El eco bajó al muelle del Ródano. Si el cielo empieza a girar, no te quedes quieto. Y si caen estrellas, busca la sombra entre ellas.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'vangogh_1888', text: 'Siéntate un rato en el trigo. Mirar también es trabajar.' }], actions: [{ heal: true }, { toast: 'Vincent te cura' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_paleta', x: 39, z: 6, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_paleta' }, lines: [{ who: 'narrador', text: 'En la puerta de la Casa Amarilla, una paleta de madera con tres pegotes de color: amarillo, rojo y azul. Una nota de Vincent: «Con estos tres, todo lo demás».' }],
          actions: [{ reto: { concepts: ['colores_primarios'], count: 2, pass: 2, title: 'La paleta de Vincent' }, onPass: [{ flag: 'exp_paleta' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'Los colores se ensucian. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La paleta, limpia y lista. Huele a aceite de linaza.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_noche', x: 26, z: 14, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_noche' }, lines: [{ who: 'narrador', text: 'Frente a la terraza del café, un lienzo a medio pintar: el toldo amarillo, las mesitas y un cielo vacío. Una nota: «La noche no es negra».' }],
          actions: [{ reto: { concepts: ['luz_noche', 'pincelada'], count: 2, pass: 2, title: 'La terraza de noche' }, onPass: [{ flag: 'exp_noche' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'El cielo sigue vacío. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El cielo del lienzo ya tiene estrellas: azul profundo, sin una gota de negro.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_trigal', x: 16, z: 23, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_trigal' }, lines: [{ who: 'narrador', text: 'El caballete de Vincent en medio del trigal, atado con cuerdas para que el mistral no lo tumbe. El cuadro tiene las pinceladas desordenadas.' }],
          actions: [{ reto: { concepts: ['pincelada', 'complementarios'], count: 2, pass: 2, title: 'La pincelada del trigo' }, onPass: [{ flag: 'exp_trigal' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'El viento sopla y todo se tuerce. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Las pinceladas del trigo se mueven con el viento, como el de verdad.' }] },
      ],
    },
    {
      kind: 'sign', id: 'lienzo_girasoles', x: 37, z: 6, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_paleta', 'exp_noche', 'exp_trigal'], min: 3 }, { notFlag: 'exp_color' }] },
          lines: [{ who: 'narrador', text: 'En el taller de la Casa Amarilla, los girasoles que Vincent pintó para el cuarto de Gauguin. La Entropía les borró los colores. Para seguir al eco, hay que devolvérselos.' }],
          actions: [{ minijuego: { tipo: 'color', concepts: ['colores_primarios', 'complementarios'], title: 'Los girasoles' },
            onWin: [{ flag: 'exp_color' }, { give: 'pan_campo' }, { toast: '¡Los girasoles brillan otra vez! El camino al Ródano se abre' }], onLose: [{ toast: 'Vecinos se mezclan, opuestos se encienden. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_color' }, lines: [{ who: 'narrador', text: 'El taller de Vincent. ¿Pintar otro cuadro?' }],
          actions: [{ minijuego: { tipo: 'color', concepts: ['colores_primarios', 'complementarios'], title: 'Otro cuadro' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Un taller lleno de lienzos sin color. Vincent quiere primero sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_jardin', x: 44, z: 6, items: [{ id: 'pan_campo', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_jardin' },
    { kind: 'chest', id: 'cofre_huerto', x: 44, z: 22, items: [{ id: 'pan_campo' }], coins: 20 },
    { kind: 'enemy', id: 'pinceles_trigo', x: 11, z: 26, group: ['pincel_rebelde', 'pincel_rebelde'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'manchas_calle', x: 13, z: 9, group: ['mancha_oleo', 'pincel_rebelde'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'pinceles_huerto', x: 36, z: 21, group: ['pincel_rebelde', 'pincel_rebelde', 'pincel_rebelde'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'manchas_foro', x: 31, z: 17, group: ['mancha_oleo', 'mancha_oleo'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_lamartine', x: 44, z: 14, group: ['pincel_rebelde', 'pincel_rebelde', 'mancha_oleo'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_canal', x: 24, z: 27, group: ['mancha_oleo', 'pincel_rebelde', 'pincel_rebelde'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'bajada_rodano', x: 6, z: 2, zone: 'rodano', to: [10, 17], label: 'Bajar a la orilla del Ródano',
      lockedUnless: { flag: 'exp_color' }, locked: 'Una mancha enorme de óleo tapa la escalera del muelle. Vincent dijo que primero hicieras sus pruebas.',
    },
    { kind: 'exit', id: 'salida_archivo_vg', x: 6, z: 27, field: 'archivo', zone: 'vestibulo', to: [12, 12], label: 'Volver al Archivo' },
  ],
};

// ----- La orilla del Ródano, de noche (arena): el muelle empedrado con faroles de gas, el río ancho que refleja las
// luces y el cielo lleno de estrellas -----
const rodano: MapDef = {
  id: 'rodano', name: 'La orilla del Ródano, de noche', music: 'combate',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTT',
    'T~~~~~~~~~~~~~~~~~~~T',
    'T~~~~~~~~~~~~~~~~~~~T',
    'T~~~~~~~~~~~~~~~~~~~T',
    'TwwwwwwwwwwwwwwwwwwwT',
    'TZppppZppppZppppZpppT',
    'TfffffffffffffffffffT',
    'TfffffffffffffffffffT',
    'TfffffffffffffffffffT',
    'TfffffffffffffffffffT',
    'TfffffffffffffffffffT',
    'TfffffffffffffffffffT',
    'TfffffffffffffffffffT',
    'TfffffffffffffffffffT',
    'TfffffffffffffffffffT',
    'TfffffffffffffffffffT',
    'TfffffffffffffffffffT',
    'TfffffffffffffffffffT',
    'TfffffffffffffffffffT',
    'TfffffffffffffffffffT',
    'TTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'farol', x: 1, z: 5 }, { kind: 'farol', x: 6, z: 5 }, { kind: 'farol', x: 11, z: 5 }, { kind: 'farol', x: 16, z: 5 },
  ],
  theme: {
    sky: '#0e1a3a', fog: '#1a2a5a', fogDensity: 0.016, ambient: '#6a7ab8', sun: '#ffe6b0',
    tiles: { f: '#8a8070', p: '#a89878', w: '#2a4a8a', '~': '#1e3a7a', Z: '#a89878', T: '#2a4a3a' },
    props: { tree: '#1e4a2a', trunk: '#3a2a1a', rock: '#8a8070', building: '#e8d8b8', roof: '#b85a32' },
  },
  places: [{ id: 'rodano_noche', name: 'El Ródano de noche', text: 'Las luces de gas se estiran sobre el agua en rayas amarillas. Arriba, la Osa Mayor brilla en un cielo verde azulado.', x: 10, z: 12, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_vangogh', x: 10, z: 10, group: ['eco_vangogh_1888'], level: 5, boss: true,
      intro: [
        { who: 'eco_vangogh_1888', text: 'Todo el color es mío. El amarillo, el azul, las estrellas. Nadie más pinta.' },
        { who: 'yo', text: 'Vincent le contaba a Theo cada color en sus cartas, para que cualquiera pudiera aprender.' },
        { who: 'eco_vangogh_1888', text: '¿Compartir? ¡Que el cielo gire hasta que nadie pueda mirarlo!' },
        { who: 'vangogh_1888', text: '(Desde la escalera del muelle) ¡Si el cielo gira, muévete con él! Y cuando caigan las estrellas, busca la sombra entre ellas.' },
      ],
      onWin: [{ flag: 'vangogh_libre' }, { celebre: 'vangogh' }, { fichas: 2 }, { toast: '¡El eco se calma: Van Gogh queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_vangogh_libre', x: 10, z: 13, unit: 'c_vangogh', if: { flag: 'vangogh_libre' },
      talks: [
        { if: { notFlag: 'vangogh_libre_hablo' }, lines: [
          { who: 'c_vangogh', text: 'Gracias. La Entropía quería un cielo que solo yo pudiera pintar. Pero el cielo, y el color, son de todos.' },
          { who: 'c_vangogh', text: 'Mira con calma, pinta lo que sientes y no tengas miedo de los colores fuertes. Y si un día todo pesa demasiado, pide ayuda: no hay que cargarlo solo.' },
          { who: 'c_vangogh', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'vangogh_libre_hablo' }] },
        { lines: [{ who: 'c_vangogh', text: 'Sueño mi pintura y después pinto mi sueño.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_rodano', x: 10, z: 19, zone: 'arles', to: [7, 2], label: 'Subir al muelle', lockedUnless: { flag: 'vangogh_libre' }, locked: 'Las manchas de óleo tapan la escalera: no te dejan subir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'arte_vangogh', name: 'Arte: los colores de Arlés', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz amarilla hacia Arlés, 1888', done: { flag: 'zona:arles' }, target: 'portal_vangogh', zone: 'vestibulo' },
      { text: 'Habla con Roulin, el cartero, en la plaza Lamartine', done: { flag: 'roulin_hablo' }, target: 'npc_roulin', zone: 'arles' },
      { text: 'Encuentra a Vincent en los trigales', done: { flag: 'vangogh_hablo' }, target: 'npc_vangogh', zone: 'arles' },
      { text: 'Haz las tres pruebas: la paleta, la noche y la pincelada', done: { flagsCount: ['exp_paleta', 'exp_noche', 'exp_trigal'], min: 3 } },
      { text: 'Devuélveles el color a los girasoles', done: { flag: 'exp_color' }, target: 'lienzo_girasoles', zone: 'arles' },
      { text: 'Vence al eco de Van Gogh en la orilla del Ródano', done: { flag: 'vangogh_libre' }, target: 'bajada_rodano', zone: 'arles' },
      { text: 'Habla con Vincent, ya libre', done: { flag: 'vangogh_libre_hablo' }, target: 'npc_vangogh_libre', zone: 'rodano' },
      { text: 'Vuelve con Vincent a los trigales', done: { flag: 'vangogh_final' }, target: 'npc_vangogh', zone: 'arles' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_vangogh' }, { toast: 'Época completa: Arlés, 1888. Van Gogh se une a tus célebres.' }],
  },
  {
    id: 'jardin_escondido', name: 'Detrás del jardín', startIf: { flag: 'roulin_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido en el rincón del jardín de la plaza Lamartine', done: { flag: 'secreto_jardin' } }],
    reward: [{ coins: 20 }],
  },
];

export const VANGOGH = { units, abilities, items, maps: [arles, rodano], concepts, challenges, celebrities: [], landmarks, quests };
