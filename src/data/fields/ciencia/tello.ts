// Ciencia, época 10: Chavín de Huántar, 1919. Julio C. Tello tiene 39 años, es médico, arqueólogo y diputado por
// Huarochirí, y explora la cuenca del río Mosna, en la sierra de Áncash. En Chavín encuentra un templo de piedra de
// hace unos tres mil años, con galerías por dentro, cabezas de piedra en los muros y piedras talladas con felinos,
// serpientes y aves. Una de ellas, un prisma de dos metros y medio, se la lleva a Lima: hoy se llama Obelisco Tello.
// Entonces casi todos creían, con Max Uhle, que la civilización andina había venido de fuera; Tello empieza a pensar
// que nació aquí, y que Chavín es su raíz («cultura matriz», dirá desde 1920). La Entropía soltó aquí al eco de Tello,
// que quiere que todo quede enterrado: revuelve la tierra para que nadie sepa qué es antiguo y qué es nuevo. Hay tres
// pruebas (el templo, las piedras talladas y la raíz), el minijuego El corte y el eco en la galería del Lanzón, donde
// se transforma en el Lanzón e invoca las cabezas clavas. Rigor: escolar. Licencia: la plaza circular se descubrió en
// 1972; aquí la destapó la tierra revuelta por la Entropía (Tello lo dice). Los acompañantes de Tello no tienen nombre.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Tello)
  { id: 'carta_superposicion', name: 'Capa sobre capa', icon: 'tierra', field: 'ciencia', description: 'La tierra cae capa sobre capa y entierra a los enemigos de un área. En el QTE, tócalas en orden, como las capas: de abajo hacia arriba.', element: 'ingenio', kind: 'attack', shape: 'area', range: 4, area: 1.4, power: 7, cost: 3, cooldown: 3, fx: 'blast', qte: 'secuencia', color: '#b8905a', concept: 'estratigrafia' },
  // Enemigos
  { id: 'mordida_felina', name: 'Mordida felina', field: 'ciencia', description: 'Colmillos de piedra, de felino: muerde y aturde.', element: 'fisico', kind: 'attack', shape: 'single', range: 1, power: 6, cost: 1, cooldown: 1, fx: 'slash', color: '#a89c88', status: [{ id: 'aturdido', turns: 1, chance: 0.2 }] },
  { id: 'eco_galeria', name: 'Eco de la galería', field: 'ciencia', description: 'Un soplido de caracola que retumba como bajo tierra y marea.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#ffe8a8', status: [{ id: 'confundido', turns: 1, chance: 0.2 }] },
  { id: 'golpe_lanzon', name: 'Golpe del Lanzón', field: 'ciencia', description: 'Un golpe de granito, pesado como una montaña.', element: 'fisico', kind: 'attack', shape: 'single', range: 1, power: 7, cost: 1, cooldown: 1, fx: 'slash', color: '#d8d0c0', status: [{ id: 'aturdido', turns: 1, chance: 0.2 }] },
];

const items: ItemDef[] = [
  { id: 'libreta_tello', name: 'La libreta de campo de Tello', field: 'ciencia', kind: 'reliquia', rarity: 'historico', color: '#b8905a', perks: { shield: 1, xp: 0.05 },
    description: 'Una libreta de tapas de cuero, con dibujos a lápiz de cabezas clavas, plantas del templo con medidas y, en la última página: «Chavín: ¿la raíz?».',
    lore: 'Tello dibujaba y medía todo lo que encontraba, y guardaba cada pedazo con su etiqueta: dónde, a qué profundidad, junto a qué. Decía que una vasija sin su lugar es solo una vasija; con su lugar, es historia. Muchos de sus cuadernos se publicaron después de su muerte, en 1947.' },
  { id: 'chocho', name: 'Chocho con cancha', field: 'ciencia', kind: 'consumible', description: 'Chochos (tarwi) desamargados con cebolla, ají y cancha, de la plaza de Chavín. Recupera 25 de vida.', heal: 25, color: '#e8d890' },
];

const TELLO_MODEL: UnitDef['model'] = { skin: '#b07a50', body: '#8a7a5a', legs: '#5a4a3a', accent: '#e8dcc0', hair: { style: 'slick', color: '#16161c' }, top: 'jacket', accessories: ['hat', 'mustache'], accessoryColor: '#c8b088', boots: '#5a3a20', mouth: 'neutral', gear: { main: { shape: 'book', color: '#8a5a32' } } };

const units: UnitDef[] = [
  {
    id: 'tello_1919', name: 'Julio C. Tello', title: 'Arqueólogo, 39 años', field: 'ciencia',
    model: TELLO_MODEL,
    stats: { hp: 30, atk: 4, def: 5, mov: 3, spd: 4, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Huarochirí, en la sierra de Lima, en una familia que hablaba quechua. Estudió medicina en San Marcos y antropología en Harvard. Es diputado, pero lo que más le gusta es caminar la sierra preguntando, midiendo y excavando.',
  },
  {
    id: 'estudiante_sanmarcos', name: 'Estudiante de San Marcos', title: 'Dibuja todo lo que se encuentra', field: 'ciencia',
    model: { skin: '#c8946a', body: '#3a3a48', legs: '#2a2a32', accent: '#e8e0d0', hair: { style: 'middlepart', color: '#1a1a20' }, top: 'suit', accessories: ['glasses'], accessoryColor: '#2a2420', mouth: 'smile', build: 'slim', gear: { main: { shape: 'book', color: '#c8b088' } } },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Alumno del doctor Tello en la Universidad de San Marcos. Lleva un cuaderno de dibujo, una cinta de medir y lápices de tres durezas. Dice que dibujar una piedra obliga a mirarla de verdad.',
  },
  {
    id: 'arriero_chavin', name: 'Arriero de Chavín', title: 'Sus mulas cargan la expedición', field: 'ciencia',
    model: { skin: '#a8724a', body: '#6a3a2a', legs: '#3a3028', accent: '#c8a040', hair: { style: 'flat', color: '#1a1a1a' }, top: 'tunic', accessories: ['hat'], accessoryColor: '#e8dcc0', mouth: 'smile', boots: '#3a2a1a' },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Conoce cada camino entre el Callejón de Huaylas y el Mosna, y sus mulas, cada piedra. Cruzó la cordillera con el doctor y su gente, por el abra de Cahuish, a más de cuatro mil metros.',
  },
  {
    id: 'tejedora_chavin', name: 'Tejedora de Chavín', title: 'Teje en el telar de cintura', field: 'ciencia',
    model: { skin: '#a8724a', body: '#c8302a', legs: '#2a2a3a', accent: '#e8a030', hair: { style: 'braids', color: '#121216' }, top: 'dress', accessories: ['hat'], accessoryColor: '#f0e8d8', lashes: true, mouth: 'smile' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Teje mantas y fajas en el telar de cintura, en la puerta de su casa. Su abuela le contó que el templo tiene túneles que llegan hasta muy lejos, y que nadie debe entrar de noche.',
  },
  {
    id: 'nino_chavin', name: 'Niño de Chavín', title: 'Se sabe las galerías de memoria', field: 'ciencia',
    model: { skin: '#a8724a', body: '#3a5a8a', legs: '#3a3028', accent: '#c83a2a', hair: { style: 'bangs', color: '#121216' }, top: 'tunic', accessories: ['cap'], accessoryColor: '#c83a2a', mouth: 'smile', build: 'kid' },
    stats: { hp: 16, atk: 2, def: 2, mov: 3, spd: 6, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Juega a las escondidas entre las piedras del templo y se mete en las galerías con una vela. Fue el primero en llevar al doctor a ver el Lanzón.',
  },
  {
    id: 'cabeza_clava', name: 'Cabeza clava', title: 'Se soltó del muro', field: 'ciencia',
    model: { shape: 'monster', monster: 'cabeza_clava', skin: '#a89c88', body: '#a89c88', accent: '#6a6052', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.8, fisico: 1.4 }, abilities: ['mordida_felina'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5, drops: [{ item: 'chocho', chance: 0.2 }],
    bio: 'Una de las cabezas de piedra que salían de los muros del templo, con su espiga atrás. La Entropía la arrancó del muro y ahora flota, mordiendo.',
    lesson: 'Las cabezas clavas son cabezas de piedra con una espiga larga atrás, para encajarlas en los muros del templo, en fila, bajo la cornisa. Unas parecen personas; otras tienen colmillos de felino, serpientes por pelo y la nariz que chorrea, como si se estuvieran transformando. De más de cien, hoy solo una sigue en su muro: muchas se cayeron, y algunas terminaron en las paredes de las casas del pueblo.',
  },
  {
    id: 'pututo_encantado', name: 'Pututo encantado', title: 'Una caracola que sopla sola', field: 'ciencia',
    model: { shape: 'monster', monster: 'pututo', skin: '#f0e0c8', body: '#f0e0c8', accent: '#e88a5a', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 14, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['eco_galeria'], kind: 'tirador',
    xp: 15, coins: 5,
    bio: 'Una caracola grande del mar, de las que se tocaban como trompetas, con dibujos grabados. La luz morada la despertó y sopla sola, cada vez más fuerte.',
    lesson: 'El pututo es una trompeta hecha con una caracola marina. Las de Chavín venían del mar caliente del norte, de lo que hoy es Ecuador, a cientos de kilómetros de la sierra. En 2001 se encontraron veinte pututos tallados en una galería del templo: dentro de esos pasillos de piedra, su sonido retumba y parece salir de todas partes.',
  },
  {
    id: 'eco_tello_1919', name: 'El eco de Tello', title: 'Que todo quede enterrado', field: 'ciencia',
    model: { ...TELLO_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'book', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 74, atk: 7, def: 4, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['golpe_lanzon', 'mordida_felina', 'eco_galeria'],
    special: { name: 'La tierra revuelta', shout: '¡Arriba lo de abajo, abajo lo de arriba!', color: '#b8905a', every: 13, steps: [
      { kind: 'summon', ids: ['cabeza_clava'] }, { kind: 'zones', at: 0.4, pattern: 'anillos', power: 5, color: '#b8905a' } ] },
    boss: true, xp: 120, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El Lanzón', text: 'El eco se hunde en el piso de la galería. Tiembla la piedra, y del cruce de los pasillos se levanta el Lanzón, el monolito del corazón del templo, con sus colmillos y sus ojos que miran hacia arriba.', minijuego: 'corte',
        arena: { sky: '#14100c', fog: '#2a2018', light: '#e8c890' },
        model: { shape: 'monster', monster: 'lanzon', skin: '#d8d0c0', body: '#d8d0c0', accent: '#8a8070', eyes: '#c23cff', scale: 1.2 },
        summon: ['cabeza_clava', 'pututo_encantado'] },
      { atHp: 0.3, name: 'Las cabezas clavas', text: 'El Lanzón se agrieta. Por los ductos de las galerías entra un soplido de pututo, y las cabezas clavas salen de la tierra, todas a la vez, mirando hacia adentro.', haste: 1.15, special: INVOCACIONES.tello,
        hazard: { name: 'Derrumbe de la galería', every: 4, count: 3, power: 5, color: '#8a7a62', status: [{ id: 'aturdido', turns: 1, chance: 0.2 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Tello. Le dio vuelta a su vida: si Tello pasó la vida desenterrando el pasado para que el Perú supiera de dónde viene, el eco quiere que todo vuelva bajo tierra, revuelto, y que nadie sepa nunca qué fue primero.',
    lesson: 'Un arqueólogo no busca tesoros: busca contextos. Una vasija, sacada de la tierra sin anotar dónde estaba, pierde casi todo lo que podía contar. Por eso se excava por capas, se mide y se dibuja todo. Así, con paciencia, la tierra cuenta la historia en orden.',
    exam: ['estratigrafia', 'vida_tello'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'chavin_templo', field: 'ciencia', name: 'El templo de Chavín', topic: 'tello',
    summary: 'Chavín de Huántar es un centro ceremonial levantado hace unos tres mil años (más o menos entre 1200 y 500 a. C.), a 3150 metros de altura, donde se juntan los ríos Mosna y Huachecsa, en la sierra de Áncash. Desde ahí se puede bajar a la costa y también a la selva. Primero se construyó el templo antiguo, en forma de U, con una plaza circular hundida en el medio. Después lo agrandaron hacia el sur: es el templo nuevo, que la gente llama el Castillo, con la Portada de las Falcónidas, hecha mitad de piedra negra y mitad de piedra blanca. Por dentro, los muros están llenos de galerías: pasillos angostos y oscuros, con ductos para el aire y para el sonido del agua. Llegaban peregrinos desde muy lejos.',
    example: ['Por debajo del templo pasan canales de piedra. Cuando corre el agua, dicen, el templo entero parece rugir.', 'El Lanzón no se puede sacar de su galería: el templo antiguo se construyó alrededor de él.'] },
  { id: 'arte_chavin', field: 'ciencia', name: 'Las piedras talladas', topic: 'tello',
    summary: 'Los escultores de Chavín tallaban la piedra con figuras que mezclan animales poderosos: el felino (el jaguar de la selva), la serpiente, el águila o el halcón y el caimán. Muchas figuras tienen boca con colmillos, ojos que miran hacia arriba y serpientes en vez de pelo. Las más famosas son el Lanzón, un monolito de granito de 4,5 metros en el corazón del templo antiguo; la Estela Raimondi, con un personaje que sostiene dos báculos; el Obelisco Tello, con dos caimanes míticos rodeados de plantas y animales; y las cabezas clavas de los muros. Las figuras se tallaban con líneas que se pueden leer de varias maneras: si das vuelta la Estela Raimondi, aparecen caras nuevas.',
    example: ['El Lanzón tiene la mano derecha arriba y la izquierda abajo, como uniendo el cielo y la tierra.', 'El jaguar y el caimán viven en la selva, lejos de Chavín: los escultores los conocían.'] },
  { id: 'cultura_matriz', field: 'ciencia', name: 'La raíz de los Andes', topic: 'tello',
    summary: 'Hacia 1919, casi todos los arqueólogos creían, con el alemán Max Uhle, que la civilización andina había llegado de fuera, de Centroamérica. Tello no estaba de acuerdo. En Chavín vio piedras talladas con animales de la selva, conchas del mar del norte y un estilo que se repetía en muchos otros lugares del Perú. Propuso que la civilización andina nació aquí, en los Andes y la selva, y que Chavín era su «cultura matriz»: la raíz de la que salieron las demás. Hoy sabemos que hubo ciudades todavía más antiguas, como Caral, de hace unos cinco mil años. Pero la idea central de Tello sigue en pie: la civilización andina nació en los Andes.',
    example: ['Chavín juntaba cosas de tres mundos: conchas de la costa, piedras de la sierra y animales de la selva.', 'Caral se estudió a fondo desde 1994, con la arqueóloga Ruth Shady: es mil quinientos años más antigua que Chavín.'] },
  { id: 'estratigrafia', field: 'ciencia', name: 'Capa sobre capa', topic: 'tello', ability: 'carta_superposicion',
    summary: 'La tierra se va juntando de a poco: polvo que trae el viento, barro de los ríos, basura, los pisos y las paredes que la gente construye y abandona. Cada cosa queda encima de la anterior, en capas, que los arqueólogos llaman estratos. La regla más importante es la ley de superposición: si nadie revolvió la tierra, la capa de abajo es la más antigua y la de arriba, la más nueva, como en una pila de papeles. Si alguien cavó un hoyo (una tumba, un pozo de basura, el hoyo de un huaquero), ese hoyo es más nuevo que todas las capas que corta. Por eso se excava de a poco, de arriba hacia abajo, y se dibuja el costado del corte.',
    example: ['En una pila de diarios, el de abajo es el más viejo: nadie pone un diario encima de uno que todavía no salió.', 'Un huaquero que cava para robar revuelve las capas: la vasija pierde su lugar, y con él, su historia.'] },
  { id: 'datacion', field: 'ciencia', name: '¿De cuándo es?', topic: 'tello',
    summary: 'Las capas dicen qué es más antiguo, pero no cuántos años tiene. Para eso hacen falta fechas. Si en una capa aparece algo con fecha conocida (una moneda, una botella de una fábrica, un carbón fechado), las capas de abajo son más antiguas que esa fecha y las de arriba, más nuevas: así una capa sin fecha queda «entre» dos fechas. Otra manera es medir cuánto se junta la tierra: si en un lugar se juntan, por ejemplo, 10 centímetros por siglo, algo enterrado a 50 centímetros quedó hace unos 500 años. Desde 1949 existe la prueba del carbono 14, que mide cuánto tiempo pasó desde que murió una planta o un animal; Tello ya no llegó a usarla.',
    example: ['Una capa encima de una moneda de 1780 es de después de 1780.', 'A 20 cm por siglo, un metro de tierra son 5 siglos: 500 años.'] },
  { id: 'vida_tello', field: 'ciencia', name: 'Tello, el arqueólogo del Perú', topic: 'tello',
    summary: 'Julio César Tello (1880-1947) nació en Huarochirí, en la sierra de Lima, en una familia campesina que hablaba quechua. De chico vio cráneos antiguos con agujeros hechos a propósito: las trepanaciones que hacían los médicos del antiguo Perú. Estudió medicina en San Marcos, con una tesis sobre esos cráneos, y antropología en la Universidad de Harvard. Fue el primer arqueólogo indígena del Perú. Estudió Chavín desde 1919, descubrió en 1925 los cementerios de Paracas, con sus mantos bordados, y fundó museos para que lo encontrado se quedara en el país. Decía que el Perú tenía que conocer su propia historia, larga y profunda.',
    example: ['En 1945 un aluvión enterró buena parte de Chavín bajo el barro. Tello, ya mayor, volvió a ayudar a desenterrarlo.', 'El Obelisco Tello está hoy en el Museo Nacional Chavín, cerca del templo, de vuelta en su tierra.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'ciencia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // El templo de Chavín
  r({ id: 'te_ch_1', concept: 'chavin_templo', kind: 'opcion', prompt: '¿Qué es Chavín de Huántar?',
    options: ['Un centro ceremonial de hace unos tres mil años', 'Una ciudad inca', 'Una fortaleza española', 'Una mina de oro'], answer: 0,
    explain: 'Un templo al que llegaban peregrinos, más de dos mil años antes de los incas.' }),
  r({ id: 'te_ch_2', concept: 'chavin_templo', kind: 'vf', prompt: 'Por dentro de los muros del templo hay galerías: pasillos angostos y oscuros.', answer: true,
    explain: 'Verdadero: hay decenas, con ductos para el aire. En el cruce de dos de ellas está el Lanzón.' }),
  r({ id: 'te_ch_3', concept: 'chavin_templo', kind: 'opcion', prompt: '¿Por qué la Portada de las Falcónidas tiene una mitad negra y otra blanca?', level: 2,
    options: ['Está hecha con dos piedras distintas: caliza negra y granito blanco', 'Se quemó una mitad', 'La pintaron los españoles', 'Una mitad está mojada'], answer: 0,
    explain: 'Se eligió así a propósito: dos mitades, quizá dos mundos, como el día y la noche.' }),
  r({ id: 'te_ch_4', concept: 'chavin_templo', kind: 'opcion', prompt: '¿Dónde está Chavín?', level: 2,
    options: ['Donde se juntan los ríos Mosna y Huachecsa, en la sierra de Áncash', 'En la orilla del lago Titicaca', 'En el desierto de Nazca', 'En la selva de Madre de Dios'], answer: 0,
    explain: 'A 3150 metros de altura, en un paso entre la costa y la selva.' }),
  r({ id: 'te_ch_5', concept: 'chavin_templo', kind: 'ordenar', prompt: 'Ordena del más antiguo al más nuevo.', level: 3,
    steps: ['El templo de Chavín', 'El Tahuantinsuyo de Pachacútec', 'La llegada de los españoles', 'La expedición de Tello'],
    explain: 'Chavín es de hace unos tres mil años; Pachacútec, de hacia 1450; los españoles llegaron en 1532; Tello, en 1919.' }),
  // Las piedras talladas
  r({ id: 'te_ar_1', concept: 'arte_chavin', kind: 'opcion', prompt: '¿Qué animal aparece más en las piedras de Chavín?',
    options: ['El felino (el jaguar)', 'El caballo', 'La vaca', 'El león'], answer: 0,
    explain: 'Colmillos de jaguar por todas partes. Caballos, vacas y leones no había en América antes de 1492.' }),
  r({ id: 'te_ar_2', concept: 'arte_chavin', kind: 'vf', prompt: 'Las cabezas clavas tienen una espiga atrás para encajarlas en los muros.', answer: true,
    explain: 'Verdadero: iban en fila bajo la cornisa, saliendo de la pared.' }),
  r({ id: 'te_ar_3', concept: 'arte_chavin', kind: 'opcion', prompt: '¿Qué es el Lanzón?', level: 2,
    options: ['Un monolito de granito tallado, en el corazón del templo antiguo', 'Una lanza de oro', 'Un río', 'El nombre del primer sacerdote'], answer: 0,
    explain: 'Mide 4,5 metros y tiene forma de cuchillo. Sigue en su galería, donde lo pusieron hace tres mil años.' }),
  r({ id: 'te_ar_4', concept: 'arte_chavin', kind: 'opcion', prompt: '¿Qué tiene tallado el Obelisco Tello?', level: 2,
    options: ['Dos caimanes míticos rodeados de plantas y animales', 'La cara de Tello', 'Un calendario con números', 'Un mapa del Perú'], answer: 0,
    explain: 'Se llama así en honor a Tello, que lo estudió y lo llevó a Lima en 1919.' }),
  r({ id: 'te_ar_5', concept: 'arte_chavin', kind: 'vf', prompt: 'Si das vuelta la Estela Raimondi, aparecen caras nuevas.', answer: true, level: 3,
    explain: 'Verdadero: los escultores tallaban figuras que se leen de varias maneras, según cómo las mires.' }),
  // La raíz de los Andes
  r({ id: 'te_cm_1', concept: 'cultura_matriz', kind: 'opcion', prompt: '¿Qué pensaba Tello sobre el origen de la civilización andina?',
    options: ['Que nació aquí, en los Andes y la selva', 'Que llegó de Europa', 'Que la trajeron los incas', 'Que nunca existió'], answer: 0,
    explain: 'Y que Chavín era su raíz, su «cultura matriz».' }),
  r({ id: 'te_cm_2', concept: 'cultura_matriz', kind: 'vf', prompt: 'En 1919, casi todos creían que la civilización andina había llegado de fuera.', answer: true,
    explain: 'Verdadero: la idea de Max Uhle era que venía de Centroamérica. Tello la discutió.' }),
  r({ id: 'te_cm_3', concept: 'cultura_matriz', kind: 'opcion', prompt: 'En Chavín hay caracolas del mar del norte y figuras de jaguares de la selva. ¿Qué muestra eso?', level: 2,
    options: ['Que Chavín se conectaba con la costa y con la selva', 'Que Chavín estaba junto al mar', 'Que había jaguares en la sierra', 'Que todo era de otro país'], answer: 0,
    explain: 'Chavín juntaba tres mundos: la costa, la sierra y la selva.' }),
  r({ id: 'te_cm_4', concept: 'cultura_matriz', kind: 'vf', prompt: 'Hoy sabemos que Chavín es la ciudad más antigua de América.', answer: false, level: 3,
    explain: 'Falso: Caral, en el valle de Supe, es unos mil quinientos años más antigua. Pero la idea de Tello sigue en pie: la civilización andina nació en los Andes.' }),
  // Capa sobre capa
  r({ id: 'te_es_1', concept: 'estratigrafia', kind: 'opcion', prompt: 'Si nadie revolvió la tierra, ¿qué capa es la más antigua?',
    options: ['La de más abajo', 'La de más arriba', 'La del medio', 'La más gruesa'], answer: 0,
    explain: 'La ley de superposición: lo de abajo llegó primero.' }),
  r({ id: 'te_es_2', concept: 'estratigrafia', kind: 'vf', prompt: 'Un hoyo que atraviesa varias capas es más antiguo que todas ellas.', answer: false, level: 2,
    explain: 'Falso: es más nuevo. Para cavar a través de una capa, la capa ya tenía que estar ahí.' }),
  // ¿De cuándo es?
  r({ id: 'te_da_1', concept: 'datacion', kind: 'opcion', prompt: 'Una capa está justo encima de otra con una moneda de 1780. ¿De cuándo es la de encima?',
    options: ['De después de 1780', 'De antes de 1780', 'De 1780 exacto', 'No se puede saber nada'], answer: 0,
    explain: 'Lo de encima llegó después: la moneda ya estaba enterrada.' }),
  r({ id: 'te_da_2', concept: 'datacion', kind: 'vf', prompt: 'Tello fechó Chavín con la prueba del carbono 14.', answer: false, level: 2,
    explain: 'Falso: la prueba del carbono 14 se inventó en 1949, dos años después de su muerte.' }),
  // El corte (minijuego): ordenar
  r({ id: 'te_co_1', concept: 'estratigrafia', kind: 'corte', prompt: 'El corte junto al río tiene tres capas. Ordénalas de la más antigua a la más nueva.',
    corte: { modo: 'ordenar', capas: [{ nombre: 'Tierra de cultivo', color: '#6a5a3a' }, { nombre: 'Ceniza de un fogón', color: '#8a8a88' }, { nombre: 'Piso de piedra', color: '#b8ac94' }] },
    explain: 'Primero el piso, después el fogón encima y, al final, la tierra de la chacra.' }),
  r({ id: 'te_co_2', concept: 'estratigrafia', kind: 'corte', prompt: 'Cuatro capas en el costado del pozo. ¿Cuál llegó primero?',
    corte: { modo: 'ordenar', capas: [{ nombre: 'Pasto y raíces', color: '#5a7a3a' }, { nombre: 'Barro de un huaico', color: '#8a6a4a' }, { nombre: 'Restos de una casa', hallazgo: 'adobes y una olla rota', color: '#c8a878' }, { nombre: 'Arcilla del río', color: '#a89878' }] },
    explain: 'De abajo hacia arriba: el río dejó la arcilla, alguien construyó una casa, un huaico la tapó y encima creció el pasto.' }),
  r({ id: 'te_co_3', concept: 'estratigrafia', kind: 'corte', prompt: 'Un huaquero cavó un hoyo buscando tesoros. Ordena las capas y el hoyo, de lo más antiguo a lo más nuevo.', level: 2,
    corte: { modo: 'ordenar', capas: [{ nombre: 'Tierra de cultivo' }, { nombre: 'Relleno de piedras' }, { nombre: 'Piso del templo', color: '#c8bca4' }, { nombre: 'Arcilla' }], pozo: { nombre: 'Hoyo del huaquero', desde: 1, hasta: 2 } },
    explain: 'El hoyo corta el relleno y el piso, así que es más nuevo que ellos. Pero la tierra de cultivo lo tapa: es más antiguo que ella.' }),
  r({ id: 'te_co_4', concept: 'estratigrafia', kind: 'corte', prompt: 'Alguien clavó un poste desde la superficie de hoy. Ordena todo, de lo más antiguo a lo más nuevo.', level: 2,
    corte: { modo: 'ordenar', capas: [{ nombre: 'Tierra de cultivo' }, { nombre: 'Ceniza', color: '#8a8a88' }, { nombre: 'Piso de lajas', color: '#b8ac94' }, { nombre: 'Grava del río', color: '#9a9080' }], pozo: { nombre: 'Hoyo del poste', desde: 0, hasta: 2 } },
    explain: 'Nada tapa el hoyo del poste: se cavó al final, desde arriba, a través de todo.' }),
  r({ id: 'te_co_5', concept: 'estratigrafia', kind: 'corte', prompt: 'Debajo del templo hay una tumba. Ordena las capas y la tumba, de lo más antiguo a lo más nuevo.', level: 3,
    corte: { modo: 'ordenar', capas: [{ nombre: 'Pasto', color: '#5a7a3a' }, { nombre: 'Barro del aluvión', color: '#8a6a4a' }, { nombre: 'Basura con cerámica', hallazgo: 'cerámica negra pulida' }, { nombre: 'Piso de lajas', color: '#b8ac94' }, { nombre: 'Roca', color: '#7a7268' }], pozo: { nombre: 'Una tumba', desde: 2, hasta: 3 } },
    explain: 'La tumba corta la basura y el piso, y la tapan el barro y el pasto: va justo después de la basura.' }),
  r({ id: 'te_co_6', concept: 'estratigrafia', kind: 'corte', prompt: 'Un canal de agua atraviesa casi todo el corte. Ordena las capas y el canal.', level: 3,
    corte: { modo: 'ordenar', capas: [{ nombre: 'Tierra de cultivo' }, { nombre: 'Relleno del templo nuevo', color: '#c8a878' }, { nombre: 'Piso del templo antiguo', color: '#b8ac94' }, { nombre: 'Relleno del templo antiguo', color: '#a88a5a' }, { nombre: 'Arcilla del río', color: '#a89878' }], pozo: { nombre: 'Un canal', desde: 1, hasta: 4 } },
    explain: 'El canal corta hasta la arcilla, pero nace en el relleno del templo nuevo: se hizo con el templo nuevo, antes de la tierra de cultivo.' }),
  // El corte: fechar
  r({ id: 'te_fe_1', concept: 'datacion', kind: 'corte', prompt: 'La capa de arriba tiene una botella de 1919 y la de abajo un carbón fechado en 500 a. C. ¿De cuándo es la del medio?',
    corte: { modo: 'fechar', capas: [{ nombre: 'Tierra de cultivo', hallazgo: 'una botella de 1919', fecha: 1919 }, { nombre: 'Ceniza', color: '#8a8a88' }, { nombre: 'Fogón', hallazgo: 'carbón', fecha: -500 }], objetivo: 1 },
    explain: 'Está encima del carbón (es más nueva que él) y debajo de la botella (es más antigua que ella).' }),
  r({ id: 'te_fe_2', concept: 'datacion', kind: 'corte', prompt: 'Dos pisos del templo con fecha y un relleno entre ellos. ¿De cuándo es el relleno?',
    corte: { modo: 'fechar', capas: [{ nombre: 'Piso nuevo', fecha: -500, color: '#c8bca4' }, { nombre: 'Relleno de piedras' }, { nombre: 'Piso antiguo', fecha: -900, color: '#b8ac94' }, { nombre: 'Arcilla' }], objetivo: 1 },
    explain: 'Entre los dos pisos: después del antiguo y antes del nuevo.' }),
  r({ id: 'te_fe_3', concept: 'datacion', kind: 'corte', prompt: 'Hay una moneda de 1850 y una teja de 1600. La ceniza está más abajo que las dos. ¿De cuándo es?', level: 2,
    corte: { modo: 'fechar', capas: [{ nombre: 'Tierra con moneda', hallazgo: 'una moneda de 1850', fecha: 1850 }, { nombre: 'Escombros', hallazgo: 'una teja de 1600', fecha: 1600 }, { nombre: 'Ceniza', color: '#8a8a88' }, { nombre: 'Roca', color: '#7a7268' }], objetivo: 2 },
    explain: 'Está debajo de todo lo fechado: es más antigua que la teja, la fecha más antigua que tiene encima.' }),
  r({ id: 'te_fe_4', concept: 'datacion', kind: 'corte', prompt: 'Tres capas con fecha. ¿De cuándo es la capa marcada?', level: 2,
    corte: { modo: 'fechar', capas: [{ nombre: 'Tierra de cultivo', fecha: 1919 }, { nombre: 'Escombros coloniales', fecha: 1700 }, { nombre: 'Barro' }, { nombre: 'Piso de lajas', fecha: -500, color: '#b8ac94' }, { nombre: 'Arcilla' }], objetivo: 2 },
    explain: 'Busca la fecha más cercana por debajo (500 a. C.) y la más cercana por encima (1700).' }),
  r({ id: 'te_fe_5', concept: 'datacion', kind: 'corte', prompt: 'La capa de arriba tiene una botella de vidrio, sin fecha. Debajo hay una moneda de 1780. ¿De cuándo es la capa de la botella?', level: 2,
    corte: { modo: 'fechar', capas: [{ nombre: 'Tierra con botella', hallazgo: 'una botella de vidrio' }, { nombre: 'Tierra con moneda', hallazgo: 'una moneda española', fecha: 1780 }, { nombre: 'Fogón', hallazgo: 'carbón', fecha: -200 }], objetivo: 0 },
    explain: 'Está encima de todo lo fechado: es de después de la fecha más nueva, 1780.' }),
  r({ id: 'te_fe_6', concept: 'datacion', kind: 'corte', prompt: 'Un corte de seis capas, tres con fecha. ¿De cuándo es la capa marcada?', level: 3,
    corte: { modo: 'fechar', capas: [{ nombre: 'Pasto' }, { nombre: 'Tierra con moneda', fecha: 1820 }, { nombre: 'Barro de huaico' }, { nombre: 'Piso con cerámica inca', fecha: 1470 }, { nombre: 'Relleno' }, { nombre: 'Fogón antiguo', fecha: -800 }], objetivo: 2 },
    explain: 'Debajo tiene el piso inca (1470) y encima la moneda (1820): el huaico bajó entre esas dos fechas.' }),
  // El corte: ritmo
  r({ id: 'te_ri_1', concept: 'datacion', kind: 'corte', prompt: 'En este valle, la tierra se junta a 10 cm por siglo. Una olla está a 30 cm. ¿Hace cuántos años quedó ahí?',
    corte: { modo: 'ritmo', ritmo: 10, prof: 30, que: 'la olla' },
    explain: '30 cm a 10 cm por siglo son 3 siglos: 300 años.' }),
  r({ id: 'te_ri_2', concept: 'datacion', kind: 'corte', prompt: 'Junto al río, la tierra se junta a 20 cm por siglo. Una vasija está a 100 cm. ¿Hace cuántos años quedó ahí?',
    corte: { modo: 'ritmo', ritmo: 20, prof: 100, que: 'la vasija' },
    explain: '100 ÷ 20 = 5 siglos: 500 años.' }),
  r({ id: 'te_ri_3', concept: 'datacion', kind: 'corte', prompt: 'En la puna, la tierra se junta a 5 cm por siglo. ¿A qué profundidad estará una punta de flecha de hace 2000 años?', level: 2,
    corte: { modo: 'ritmo', ritmo: 5, anios: 2000, que: 'una punta de flecha' },
    explain: '2000 años son 20 siglos: 20 × 5 = 100 cm, un metro.' }),
  r({ id: 'te_ri_4', concept: 'datacion', kind: 'corte', prompt: 'Al pie del cerro, la tierra se junta a 15 cm por siglo. Un piso de lajas está a 450 cm. ¿Hace cuántos años lo pisaron?', level: 2,
    corte: { modo: 'ritmo', ritmo: 15, prof: 450, que: 'el piso' },
    explain: '450 ÷ 15 = 30 siglos: 3000 años, la edad del templo de Chavín.' }),
  r({ id: 'te_ri_5', concept: 'datacion', kind: 'corte', prompt: 'Donde bajan los huaicos, la tierra se junta a 25 cm por siglo. ¿A qué profundidad estará una cabeza clava caída hace 2800 años?', level: 3,
    corte: { modo: 'ritmo', ritmo: 25, anios: 2800, que: 'una cabeza clava' },
    explain: '2800 años son 28 siglos: 28 × 25 = 700 cm, siete metros. Por eso tanto de Chavín sigue enterrado.' }),
  // Tello, el arqueólogo del Perú
  r({ id: 'te_vt_1', concept: 'vida_tello', kind: 'opcion', prompt: '¿Qué estudió Tello en la universidad, antes de ser arqueólogo?',
    options: ['Medicina', 'Ingeniería', 'Derecho', 'Música'], answer: 0,
    explain: 'Su tesis fue sobre los cráneos trepanados del antiguo Perú: medicina y arqueología a la vez.' }),
  r({ id: 'te_vt_2', concept: 'vida_tello', kind: 'opcion', prompt: '¿Qué descubrió Tello en 1925, en la costa sur?', level: 2,
    options: ['Los cementerios de Paracas, con sus mantos bordados', 'Machu Picchu', 'Las líneas de Nazca', 'Caral'], answer: 0,
    explain: 'Cientos de fardos funerarios con mantos de colores, de hace más de dos mil años.' }),
  r({ id: 'te_vt_3', concept: 'vida_tello', kind: 'vf', prompt: 'Tello fue el primer arqueólogo indígena del Perú, y hablaba quechua.', answer: true,
    explain: 'Verdadero: nació en una familia campesina de Huarochirí. Por eso podía preguntar a la gente de cada pueblo en su idioma.' }),
  r({ id: 'te_vt_4', concept: 'vida_tello', kind: 'opcion', prompt: '¿Para qué fundó Tello museos?', level: 2,
    options: ['Para que lo encontrado se quedara en el Perú y todos pudieran verlo', 'Para venderlo', 'Para guardarlo en su casa', 'Para mandarlo a Europa'], answer: 0,
    explain: 'En su época, muchas piezas salían del país. Él quería que el Perú conociera su propia historia.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'templo_chavin', field: 'ciencia', name: 'El templo de Chavín de Huántar', where: 'Áncash, Perú, 3150 m',
    text: 'Un centro ceremonial de hace unos tres mil años, entre los ríos Mosna y Huachecsa. El templo antiguo tiene forma de U; el nuevo, llamado el Castillo, tiene la Portada de las Falcónidas. Por dentro hay galerías de piedra, y en el corazón del templo antiguo está el Lanzón. Es Patrimonio de la Humanidad desde 1985.' },
  { id: 'obelisco_tello_lm', field: 'ciencia', name: 'El Obelisco Tello', where: 'Museo Nacional Chavín',
    text: 'Un prisma de granito de 2,52 metros, tallado en sus cuatro caras con dos caimanes míticos y plantas, aves y felinos. Tello lo llevó a Lima en 1919, y durante años estuvo en una escalera de la Casona de San Marcos. Hoy volvió a Chavín, al museo junto al templo.' },
];

// ----- Chavín de Huántar, 1919: el pueblo al norte, con la iglesia, la plaza y la calle principal; el río Huachecsa
// en medio, con dos puentes de lajas; al sur, el templo antiguo en U con su plaza circular, el Castillo con la
// Portada de las Falcónidas mirando a la plaza mayor hundida, el campamento de Tello con el obelisco y el corte de la
// excavación, y las chacras. Al este corre el Mosna; alrededor, los cerros -----
const chavin: MapDef = {
  id: 'chavin', name: 'Chavín de Huántar, 1919',
  rows: [
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'm,....,....,....,ZZZZZ....,....,....,w~~wmmm',
    'mmTZZZ.ZZZ.ZZZ.T.ZZZZZ,.T..ZZZ.ZZZ...w~~wmmm',
    'mm.ZZZ.ZZZ.ZZZ...ZZZZZ.,.T.ZZZ.ZZZ.Z.w~~wmmm',
    'm..ZZZ.ZZZ.ZZZ,..ZZZZZ..,..ZZZ.ZZZ,..w~~wmmm',
    'mm...,....,...pppppppppppp....,....,.w~~wmmm',
    'mppppppppppppppppppppppppppppppppppppw~~wmmm',
    'm.,ZZZ.,....,.pZZppppppppp.ZZZZZZp.T.w~~wmmm',
    'mm.ZZZ.T,..T.,pppppppppppp.ZZZZZZp...w~~wmmm',
    'mmwwwwwwwwwwwwwwwwwwbwwwwwwwwwwwwbwwww~~wmmm',
    'mm~~~~~~~~~~~~~~~~~~b~~~~~~~~~~~~b~~~w~~wmmm',
    'mmwwwwwwwwwwwwwwwwwwbwwwwwwwwwwwwbwwww~~wmmm',
    'mmT....,....,....,..p.,....,....,p...w~~wmmm',
    'm..ZZZZZZZZZZ,T...,.p..T..ZZZZ.Z.pZZ.w~~wmmm',
    'mm.ZZZZZZZZZZ.,....,p...,.ZZZZ...pZZ.w~~wmmm',
    'mm.ZZZZZZZZZZ..T....p...T,ZZZZ,..p.,.w~~wmmm',
    'm,.ZZZZssssss...,...p,....,....,.p..,w~~wmmm',
    'mm,ZZZZssssspppppppppppppppppppppppppw~~wmmm',
    'mm.ZZZZsssssp,....,....,....p....,...w~~wmmm',
    'm..ZZZZssssss.ZZZZZZZZZ.sssssssss.,Z.w~~wmmm',
    'mm.ZZZZssssss.ZZZZZZZZZ.sssssssss..,.w~~wmmm',
    'mm.ZZZZZZZZZZ.ZZZZZZZZZpsssssssss...,w~~wmmm',
    'm.,ZZZZZZZZZZ.ZZZZZZZZZpsssssssss....w~~wmmm',
    'mm.ZZZZZZZZZZ,ZZZZZZZZZpsssssssss,...w~~wmmm',
    'mm..,....,....ZZZZZZZZZpsssssssss.,..w~~wmmm',
    'm..cccccccccc.ZZZZZZZZZ.sssssssss..T.w~~wmmm',
    'mm...T,...T,..ZZZZZZZZZ.sssssssss...,w~~wmmm',
    'mm.ccccccccccT...,....,.sssssssss.T..w~~wmmm',
    'm..,..Z.,....,....,....T....,....,...w~~wmmm',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm',
  ],
  spawn: [2, 6],
  structures: [
    { kind: 'iglesia_andina', x: 17, z: 1, w: 5, d: 4 },
    { kind: 'casa_andina', x: 3, z: 2, w: 3, d: 3, color: '#c8a07a' },
    { kind: 'casa_andina', x: 7, z: 2, w: 3, d: 3, color: '#b89070' },
    { kind: 'casa_andina', x: 11, z: 2, w: 3, d: 3, color: '#d0aa84' },
    { kind: 'casa_andina', x: 27, z: 2, w: 3, d: 3, color: '#c09070' },
    { kind: 'casa_andina', x: 31, z: 2, w: 3, d: 3, color: '#c8a07a' },
    { kind: 'casa_andina', x: 3, z: 7, w: 3, d: 2, rot: 2, color: '#d0aa84' },
    { kind: 'casa_andina', x: 27, z: 7, w: 3, d: 2, rot: 2, color: '#b89070' },
    { kind: 'casa_andina', x: 30, z: 7, w: 3, d: 2, rot: 2 },
    { kind: 'puesto_mercado', x: 15, z: 7, w: 2, d: 1, color: '#c8302a' },
    { kind: 'llama', x: 35, z: 3, w: 1, d: 1 },
    { kind: 'puente_losas', x: 20, z: 9, w: 1, d: 3 },
    { kind: 'puente_losas', x: 33, z: 9, w: 1, d: 3 },
    { kind: 'muro_chavin', x: 3, z: 13, w: 4, d: 11, h: 2.6 },
    { kind: 'muro_chavin', x: 7, z: 13, w: 6, d: 3, h: 2.2 },
    { kind: 'muro_chavin', x: 7, z: 21, w: 6, d: 3, h: 2.2 },
    { kind: 'plaza_circular', x: 8, z: 16, w: 4, d: 4 },
    { kind: 'castillo_chavin', x: 14, z: 19, w: 9, d: 8, h: 3.4 },
    { kind: 'campamento', x: 26, z: 13, w: 4, d: 3 },
    { kind: 'obelisco_tello', x: 31, z: 13, w: 1, d: 1 },
    { kind: 'corte_excavacion', x: 34, z: 13, w: 2, d: 2 },
    { kind: 'llama', x: 6, z: 28, w: 1, d: 1 },
    { kind: 'llama', x: 35, z: 19, w: 1, d: 1 },
  ],
  theme: {
    sky: '#8ab8e8', fog: '#c8d0d8', fogDensity: 0.011, ambient: '#c8b8a0', sun: '#fff4e0',
    tiles: { '.': '#9ab060', ',': '#a8b86c', p: '#b8a080', s: '#a89c86', c: '#7a5a3a', w: '#6aa8c8', '~': '#4a90b8', b: '#8a6a42', m: '#7a7062' },
    props: { tree: '#4a7a4a', trunk: '#6a5a4a', rock: '#8a8478', building: '#c8a07a', roof: '#a84e32' },
  },
  places: [
    { id: 'pueblo', name: 'El pueblo de Chavín', text: 'Casas de adobe con techo de teja, una iglesia blanca y la plaza. En algunas paredes hay piedras talladas del templo.', x: 20, z: 6, r: 5 },
    { id: 'huachecsa', name: 'El río Huachecsa', text: 'Un río chico y frío que baja de la cordillera y, un poco más allá, se junta con el Mosna.', x: 26, z: 10, r: 3 },
    { id: 'templo_antiguo', name: 'El templo antiguo', text: 'Un templo de piedra en forma de U, que abraza una plaza redonda. Dentro de sus muros corren las galerías.', x: 9, z: 18, r: 4 },
    { id: 'castillo', name: 'El Castillo', text: 'El templo nuevo: una mole de piedra con la Portada de las Falcónidas, mitad negra y mitad blanca, mirando a la plaza.', x: 23, z: 22, r: 4 },
    { id: 'campamento_tello', name: 'El campamento de Tello', text: 'Una carpa, cajones con etiquetas, el obelisco amarrado con sogas y un pozo con las paredes bien rectas.', x: 30, z: 15, r: 4 },
    { id: 'chacras', name: 'Las chacras', text: 'Papa, maíz y habas, sembradas encima de lo que fue parte del templo.', x: 7, z: 26, r: 4 },
  ],
  wanderers: [
    { unit: 'arriero_chavin', lines: ['El doctor quiere llevarse a Lima una piedra larga como dos personas. ¡En mula! Por el abra de Cahuish. Voy a necesitar a todas mis mulas y a mis compadres.', 'Están abriendo el camino de Catac a Huari. Dicen que algún día pasarán carros por aquí. Yo no lo veré.', 'Desde que bajó esa luz morada, la tierra se mueve sola en las chacras. Sale lo de abajo y se hunde lo de arriba.'] },
    { unit: 'tejedora_chavin', lines: ['Mi abuela decía que por las galerías se llega hasta Huánuco. Yo no entro: de noche se oye un pututo que nadie toca.', 'El doctor habla quechua como nosotros, y pregunta todo: qué sembramos, qué contaban los abuelos. Eso me gustó.', 'Mi vecino tiene una cabeza de piedra en la pared de su casa. Dice que la encontró su abuelo arando.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_arriero_chavin', x: 19, z: 7, unit: 'arriero_chavin', facing: Math.PI,
      talks: [
        { if: { notFlag: 'arriero_chavin_hablo' }, lines: [
          { who: 'arriero_chavin', text: 'Buenos días. ¿Usted también viene con el doctor Tello? Llegamos hace unos días, cruzando la cordillera por el abra de Cahuish.' },
          { who: 'arriero_chavin', text: 'El doctor está al otro lado del Huachecsa, junto al templo viejo. Cruce por el puente de lajas.' },
          { who: 'arriero_chavin', text: 'Pero tenga cuidado: desde que bajó esa luz morada, las cabezas de piedra se sueltan de los muros y salen volando. ¡Volando!' },
        ], actions: [{ codex: 'lugar:templo_chavin' }, { flag: 'arriero_chavin_hablo' }] },
        { if: { flag: 'tello_final' }, lines: [{ who: 'arriero_chavin', text: 'Ya amarramos el obelisco. Si mis mulas llegan a Lima con eso, me hacen monumento.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'arriero_chavin', text: 'Siéntese, que la altura cansa. Tome unos chochos con cancha.' }], actions: [{ heal: true }, { toast: 'El arriero te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_tello', x: 28, z: 16, unit: 'tello_1919', facing: 0,
      talks: [
        { if: { notFlag: 'tello_hablo' }, lines: [
          { who: 'tello_1919', text: '¡Cuidado con el borde del pozo! Perdona. Llevo toda la mañana bajando de a centímetros, y no quiero que se revuelva ni un grano.' },
          { who: 'yo', text: '¿Busca oro?' },
          { who: 'tello_1919', text: 'No: busco el orden. Mira la pared del corte: la tierra está en capas. La de abajo llegó primero. Si sé en qué capa estaba cada cosa, sé qué vino antes y qué después. Eso vale más que el oro.' },
          { who: 'tello_1919', text: 'Dicen que la civilización de los Andes vino de fuera. Yo creo que nació aquí, y que este templo es su raíz. Pero hay que probarlo, piedra por piedra.' },
          { who: 'tello_1919', text: 'Y ahora la Entropía revuelve la tierra: sube lo de abajo, hunde lo de arriba. Toma esto, y ayúdame con tres pruebas: el templo, las piedras talladas y la raíz.' },
        ], actions: [{ learn: 'carta_superposicion' }, { codex: 'concepto:estratigrafia' }, { codex: 'celebre:tello' }, { flag: 'tello_hablo' }, { toast: 'Nueva carta: Capa sobre capa (tócalas en orden)' }] },
        { if: { all: [{ flag: 'tello_libre' }, { notFlag: 'tello_final' }] }, lines: [
          { who: 'tello_1919', text: 'La tierra volvió a su lugar. Cada capa en su sitio, y la más antigua, abajo.' },
          { who: 'tello_1919', text: 'Me llevo el obelisco a Lima, para que lo vea todo el mundo. Y algún día, quiero que vuelva aquí, a su tierra.' },
          { who: 'tello_1919', text: 'Toma mi libreta. Anota siempre dónde encontraste cada cosa. Una vasija sin su lugar es solo una vasija; con su lugar, es historia.' },
        ], actions: [{ give: 'libreta_tello' }, { give: 'chocho', qty: 2 }, { codex: 'concepto:vida_tello' }, { codex: 'lugar:obelisco_tello_lm' }, { flag: 'tello_final' }] },
        { if: { all: [{ flagsCount: ['exp_templo_ch', 'exp_piedras', 'exp_raiz'], min: 3 }, { notFlag: 'exp_corte' }] }, lines: [
          { who: 'tello_1919', text: 'El templo, las piedras y la raíz: ya miras como arqueólogo. Ahora, a leer la tierra.' },
          { who: 'tello_1919', text: 'En el corte de la excavación, junto al obelisco, la Entropía mezcló las capas. Hay que ordenarlas otra vez, y saber de cuándo es cada una.' },
        ] },
        { if: { flag: 'exp_corte' }, lines: [{ who: 'tello_1919', text: 'El eco bajó a la galería del Lanzón, por la entrada de la plaza redonda. Si se levanta la piedra, lee las capas antes de pegar. Y cuando suenen los pututos, cuídate de las piedras que caen.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'tello_1919', text: 'Descansa un poco. A esta altura, el aire es delgado.' }], actions: [{ heal: true }, { toast: 'Tello te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_estudiante', x: 31, z: 14, unit: 'estudiante_sanmarcos', facing: Math.PI,
      talks: [
        { if: { notFlag: 'estudiante_hablo' }, lines: [
          { who: 'estudiante_sanmarcos', text: 'Estoy dibujando el obelisco, cara por cara. Mira: aquí hay un caimán, con la boca abierta, y de su cuerpo salen plantas. Yuca, ají, maní…' },
          { who: 'estudiante_sanmarcos', text: 'El doctor dice que dibujar obliga a mirar de verdad. Llevo tres días y todavía encuentro cosas nuevas.' },
          { who: 'estudiante_sanmarcos', text: 'Y antes de tocar nada, se anota dónde estaba y a qué profundidad. Si no, después nadie sabe nada.' },
        ], actions: [{ flag: 'estudiante_hablo' }] },
        { lines: [{ who: 'estudiante_sanmarcos', text: 'Lápiz duro para las líneas finas, blando para las sombras. Y la cinta de medir, siempre.' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_nino_chavin', x: 13, z: 18, unit: 'nino_chavin', facing: 0,
      talks: [
        { if: { notFlag: 'tello_final' }, lines: [
          { who: 'nino_chavin', text: '¡Yo le enseñé el Lanzón al doctor! Está adentro, en la galería, donde se cruzan los pasillos. Es una piedra con dientes, alta, alta.' },
          { who: 'nino_chavin', text: 'Esa plaza redonda no estaba antes. Anoche la tierra se movió y apareció. Y del agujero de la galería sale un brillo morado.' },
        ] },
        { lines: [
          { who: 'nino_chavin', text: 'El doctor dice que cuando sea grande puedo ser arqueólogo. ¡Y que no hace falta ser de Lima!' },
        ] },
      ],
    },
    {
      kind: 'sign', id: 'exp_piedras', x: 8, z: 5, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_piedras' }, lines: [{ who: 'narrador', text: 'En la pared de una casa de adobe, entre las piedras comunes, hay una cabeza de piedra con colmillos, encajada como un ladrillo. El dueño la encontró arando.' }],
          actions: [{ reto: { concepts: ['arte_chavin'], count: 2, pass: 2, title: 'Las piedras talladas' }, onPass: [{ flag: 'exp_piedras' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'La cabeza te mira con sus ojos de piedra. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La cabeza clava sigue en la pared, mirando la calle desde hace siglos.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_templo_ch', x: 23, z: 24, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_templo_ch' }, lines: [{ who: 'narrador', text: 'La Portada de las Falcónidas: una mitad de piedra negra y otra de piedra blanca, dos columnas con aves talladas y una escalinata que sube al templo nuevo.' }],
          actions: [{ reto: { concepts: ['chavin_templo'], count: 2, pass: 2, title: 'El templo' }, onPass: [{ flag: 'exp_templo_ch' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'Te perdiste en las galerías. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Negro y blanco, como la noche y el día.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_raiz', x: 10, z: 18, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_raiz' }, lines: [{ who: 'narrador', text: 'En el centro de la plaza redonda, una laja con un jaguar de la selva, una caracola del mar del norte y una planta de la sierra, tallados juntos.' }],
          actions: [{ reto: { concepts: ['cultura_matriz'], count: 2, pass: 2, title: 'La raíz' }, onPass: [{ flag: 'exp_raiz' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'Las raíces se enredan. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La costa, la sierra y la selva, en una misma piedra.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_corte', x: 34, z: 15, model: 'altar',
      talks: [
        { if: { all: [{ flagsCount: ['exp_templo_ch', 'exp_piedras', 'exp_raiz'], min: 3 }, { notFlag: 'exp_corte' }] },
          lines: [{ who: 'narrador', text: 'El corte de la excavación: un pozo cuadrado con las paredes rectas. La Entropía revolvió las capas y las etiquetas de Tello volaron por todas partes. Hay que ordenarlas y fecharlas otra vez.' }],
          actions: [{ minijuego: { tipo: 'corte', concepts: ['estratigrafia', 'datacion'], title: 'El corte de la excavación' },
            onWin: [{ flag: 'exp_corte' }, { give: 'chocho' }, { toast: '¡Capas en orden! La galería del Lanzón te espera' }], onLose: [{ toast: 'Lo de abajo llegó primero. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_corte' }, lines: [{ who: 'narrador', text: 'El corte, con sus capas en orden. ¿Leer otro?' }],
          actions: [{ minijuego: { tipo: 'corte', concepts: ['estratigrafia', 'datacion'], title: 'Otro corte' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Un pozo con las paredes bien rectas y una regla a franjas. Tello quiere primero sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_castillo', x: 13, z: 26, items: [{ id: 'chocho', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_castillo' },
    { kind: 'chest', id: 'cofre_mosna', x: 36, z: 1, items: [{ id: 'chocho' }], coins: 20 },
    { kind: 'enemy', id: 'cabezas_camino', x: 17, z: 13, group: ['cabeza_clava', 'cabeza_clava'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'pututos_plaza', x: 28, z: 23, group: ['pututo_encantado', 'pututo_encantado', 'pututo_encantado'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_pueblo', x: 24, z: 6, group: ['cabeza_clava', 'pututo_encantado'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_mosna', x: 35, z: 22, group: ['pututo_encantado', 'cabeza_clava', 'pututo_encantado'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_chacras', x: 8, z: 26, group: ['cabeza_clava', 'pututo_encantado', 'cabeza_clava'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'bajada_galeria', x: 7, z: 18, zone: 'galeria_lanzon', to: [10, 17], label: 'Bajar a la galería del Lanzón',
      lockedUnless: { flag: 'exp_corte' }, locked: 'La entrada de la galería brilla de morado. Tello dijo que primero leyeras el corte.',
    },
    { kind: 'exit', id: 'salida_archivo_te', x: 1, z: 6, field: 'archivo', zone: 'vestibulo', to: [12, 13], label: 'Volver al Archivo' },
  ],
};

// ----- La galería del Lanzón (arena): el cruce de dos galerías de piedra, bajo el templo antiguo, a la luz de los
// braseros. En el centro, donde se cruzan, estaba el Lanzón -----
const galeria: MapDef = {
  id: 'galeria_lanzon', name: 'La galería del Lanzón', music: 'combate',
  rows: [
    '#####################',
    '#######ZfffffZ#######',
    '#######fffffff#######',
    '#######fffffff#######',
    '#######fffffff#######',
    '#######fffffff#######',
    '#######fffffff#######',
    '#Zfffffffffffffffff##',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#Zfffffffffffffffff##',
    '#######fffffff#######',
    '#######fffffff#######',
    '#######fffffff#######',
    '#######fffffff#######',
    '#######fffffff#######',
    '#######fffffff#######',
    '#####################',
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'brasero', x: 7, z: 1, w: 1, d: 1 },
    { kind: 'brasero', x: 13, z: 1, w: 1, d: 1 },
    { kind: 'brasero', x: 1, z: 7, w: 1, d: 1 },
    { kind: 'brasero', x: 1, z: 13, w: 1, d: 1 },
  ],
  theme: {
    sky: '#14100c', fog: '#2a2018', fogDensity: 0.02, ambient: '#a89070', sun: '#ffd8a0',
    tiles: { f: '#8a8070', '#': '#a89c86', Z: '#8a8070' },
    props: { tree: '#4a6a3a', trunk: '#5a4a3a', rock: '#7a7062', building: '#a89c86', roof: '#6a6052' },
  },
  places: [{ id: 'galeria', name: 'La galería del Lanzón', text: 'Pasillos de piedra tan angostos que casi se tocan los hombros, el aire frío y húmedo, y el eco de cada paso. Aquí, en el cruce, estaba el Lanzón.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_tello', x: 10, z: 8, group: ['eco_tello_1919'], level: 5, boss: true,
      intro: [
        { who: 'eco_tello_1919', text: '¿Para qué desenterrar? Lo que está bajo tierra está tranquilo. Que vuelva todo abajo, revuelto: lo viejo con lo nuevo, y que nadie sepa nunca qué fue primero.' },
        { who: 'yo', text: 'Tello dice que la tierra cuenta la historia en orden. Que lo de abajo llegó primero.' },
        { who: 'eco_tello_1919', text: '¿Y si no hay abajo ni arriba? ¿Y si lo revuelvo todo? Entonces el Perú no tiene raíz. ¡Que todo quede enterrado!' },
        { who: 'tello_1919', text: '(Desde la entrada) ¡Si se levanta la piedra, lee las capas antes de pegar! Y cuando suenen los pututos, cuídate de las piedras que caen.' },
      ],
      onWin: [{ flag: 'tello_libre' }, { celebre: 'tello' }, { fichas: 2 }, { toast: '¡El eco se calma: Tello queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_tello_libre', x: 10, z: 11, unit: 'c_tello', if: { flag: 'tello_libre' },
      talks: [
        { if: { notFlag: 'tello_libre_hablo' }, lines: [
          { who: 'c_tello', text: 'Gracias. La Entropía quería que el pasado se quedara enterrado y revuelto, sin principio ni fin.' },
          { who: 'c_tello', text: 'Pero un pueblo que no sabe de dónde viene camina a ciegas. Lo que está bajo tierra también es tu historia.' },
          { who: 'c_tello', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'tello_libre_hablo' }] },
        { lines: [{ who: 'c_tello', text: 'Capa por capa, sin apuro. La tierra no miente: solo hay que saber leerla.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_galeria', x: 10, z: 19, zone: 'chavin', to: [8, 18], label: 'Subir a la plaza redonda', lockedUnless: { flag: 'tello_libre' }, locked: 'Un derrumbe tapa la salida: no te deja subir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'ciencia_tello', name: 'Ciencia: la raíz', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz ocre hacia Chavín de Huántar, 1919', done: { flag: 'zona:chavin' }, target: 'portal_tello', zone: 'vestibulo' },
      { text: 'Habla con el arriero en la plaza del pueblo', done: { flag: 'arriero_chavin_hablo' }, target: 'npc_arriero_chavin', zone: 'chavin' },
      { text: 'Encuentra a Tello en su campamento, junto al templo', done: { flag: 'tello_hablo' }, target: 'npc_tello', zone: 'chavin' },
      { text: 'Haz las tres pruebas: el templo, las piedras talladas y la raíz', done: { flagsCount: ['exp_templo_ch', 'exp_piedras', 'exp_raiz'], min: 3 } },
      { text: 'Lee el corte de la excavación', done: { flag: 'exp_corte' }, target: 'mesa_corte', zone: 'chavin' },
      { text: 'Vence al eco de Tello en la galería del Lanzón', done: { flag: 'tello_libre' }, target: 'bajada_galeria', zone: 'chavin' },
      { text: 'Habla con Tello, ya libre', done: { flag: 'tello_libre_hablo' }, target: 'npc_tello_libre', zone: 'galeria_lanzon' },
      { text: 'Vuelve con Tello a su campamento', done: { flag: 'tello_final' }, target: 'npc_tello', zone: 'chavin' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_tello' }, { toast: 'Época completa: Chavín de Huántar, 1919. Tello se une a tus célebres.' }],
  },
  {
    id: 'detras_castillo', name: 'Lo que esconde el Castillo', startIf: { flag: 'arriero_chavin_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido detrás del Castillo, junto a las chacras', done: { flag: 'secreto_castillo' } }],
    reward: [{ coins: 20 }],
  },
];

export const TELLO = { units, abilities, items, maps: [chavin, galeria], concepts, challenges, celebrities: [], landmarks, quests };
