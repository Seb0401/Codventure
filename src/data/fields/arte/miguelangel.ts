// Arte, época 3: Roma, 1508. Miguel Ángel Buonarroti tiene 33 años. Ya esculpió la Piedad (en San Pedro) y el David
// (en Florencia), y vino a Roma a tallar la tumba del papa Julio II: los bloques de mármol de Carrara esperan en la
// plaza. Pero el Papa cambió de idea y le encargó pintar la bóveda de la Capilla Sixtina, y él, que se decía escultor,
// aprende el fresco casi solo. Alrededor, Roma está en obra: Bramante tira la basílica vieja de San Pedro para hacer
// una nueva, y el joven Rafael empieza a pintar las salas del Papa. La Entropía soltó aquí al eco de Miguel Ángel, que
// quiere todo preso en la piedra: angelitos que se escapan de la bóveda, figuras que no terminan de salir del mármol
// y un yeso que se seca antes de tiempo. Hay tres pruebas (el mármol, el dibujo y la bóveda), el minijuego El fresco
// y el eco en la Capilla Sixtina, donde se transforma en el Gigante de mármol e invoca la creación. Rigor: escolar.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Miguel Ángel)
  { id: 'carta_fresco', name: 'Jornada de fresco', icon: 'estallido', field: 'arte', description: 'Pinta sobre el yeso fresco antes de que se seque: un golpe en área que se vuelve parte del muro. En el QTE, carga hasta el punto justo.', element: 'ingenio', kind: 'attack', shape: 'area', range: 4, area: 1.5, power: 8, cost: 4, cooldown: 3, fx: 'blast', qte: 'cargar', color: '#e8d8b0', concept: 'fresco' },
  // Enemigos
  { id: 'gota_pintura', name: 'Gotas desde la bóveda', field: 'arte', description: 'Deja caer pintura desde lo alto, como en el andamio.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#8ab8e0' },
  { id: 'golpe_bloque', name: 'Golpe de bloque', field: 'arte', description: 'Se deja caer con todo su peso de mármol, alrededor.', element: 'fisico', kind: 'attack', shape: 'around', range: 0, area: 1.3, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#ece8e0', status: [{ id: 'aturdido', turns: 1, chance: 0.25 }] },
];

const items: ItemDef[] = [
  { id: 'soneto_boveda', name: 'El soneto de la bóveda', field: 'arte', kind: 'reliquia', rarity: 'historico', color: '#e8d8b0', perks: { energy: 0.06, crit: 0.05 },
    description: 'Una hoja con un poema y, al margen, un dibujito de un hombre pintando con la cabeza para atrás.',
    lore: 'Mientras pintaba la bóveda, Miguel Ángel le escribió a un amigo un soneto burlándose de sí mismo: la barba apuntando al cielo, la nuca pegada a la espalda y la pintura goteándole en la cara. Al margen se dibujó pintando de pie, mirando hacia arriba.' },
  { id: 'pan_pecorino', name: 'Pan con pecorino', field: 'arte', kind: 'consumible', description: 'Pan y queso de oveja, lo que comía Miguel Ángel en el andamio sin bajar. Recupera 25 de vida.', heal: 25, color: '#f0e0b0' },
];

const MIGUEL_MODEL: UnitDef['model'] = { skin: '#d8a882', body: '#4a3a2a', legs: '#2a2420', accent: '#e8e0d0', hair: { style: 'curly', color: '#2a1a10' }, top: 'doublet', accessories: ['beard'], accessoryColor: '#2a1a10', mouth: 'serious', brow: 'thick', eyeShape: 'narrow', gear: { main: { shape: 'hammer', color: '#9a9a9a' }, off: { shape: 'brush', color: '#c8a070' } } };

const units: UnitDef[] = [
  {
    id: 'miguelangel_1508', name: 'Miguel Ángel', title: 'Escultor, 33 años', field: 'arte',
    model: MIGUEL_MODEL,
    stats: { hp: 30, atk: 6, def: 5, mov: 3, spd: 5, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Caprese y creció en Florencia, entre canteros. Aprendió a pintar con Ghirlandaio y a esculpir en el jardín de los Médici. Ya hizo la Piedad y el David. Ahora el Papa le pide pintar un techo, y él se queja: «Yo no soy pintor».',
  },
  {
    id: 'julio_ii', name: 'Julio II', title: 'El papa guerrero', field: 'arte',
    model: { skin: '#e8b890', body: '#c8302a', legs: '#f0ece0', accent: '#e8c040', hair: { style: 'horseshoe', color: '#e8e4dc' }, top: 'robe', accessories: ['full_beard', 'cap'], accessoryColor: '#c8302a', mouth: 'frown', brow: 'thick', build: 'broad' },
    stats: { hp: 22, atk: 4, def: 4, mov: 3, spd: 4, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Giuliano della Rovere, papa desde 1503. Impaciente y mandón, encarga obras enormes: la basílica nueva de San Pedro, su tumba, las salas que pinta Rafael y la bóveda de la Sixtina.',
  },
  {
    id: 'rafael', name: 'Rafael', title: 'El pintor joven de Urbino', field: 'arte',
    model: { skin: '#f0c8a0', body: '#2a2420', legs: '#2a2420', accent: '#e8e0d0', hair: { style: 'long', color: '#5a3a22' }, top: 'doublet', accessories: ['beret'], accessoryColor: '#2a2228', mouth: 'smile', build: 'slim', gear: { main: { shape: 'brush', color: '#c8a070' } } },
    stats: { hp: 20, atk: 4, def: 2, mov: 3, spd: 6, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Rafael Sanzio tiene 25 años y acaba de llegar a Roma. Pinta las salas del Papa, a pocos pasos de la Sixtina. Es amable y todos lo quieren; Miguel Ángel lo mira de reojo.',
  },
  {
    id: 'cantero_carrara', name: 'Cantero de Carrara', title: 'Bajó el mármol de la montaña', field: 'arte',
    model: { skin: '#d8a882', body: '#f0ece0', legs: '#5a4a3a', accent: '#a8a8a8', hair: { style: 'buzz', color: '#3a2a1a' }, top: 'shirt', accessories: ['mustache'], mouth: 'smile', build: 'broad', gear: { main: { shape: 'hammer', color: '#8a8a8a' } } },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Corta el mármol en las canteras de Carrara, en los Alpes Apuanos. Los bloques bajan por la montaña en trineos de madera y llegan a Roma en barco.',
  },
  {
    id: 'molendero', name: 'Muchacho del taller', title: 'Muele los colores', field: 'arte',
    model: { skin: '#e8b890', body: '#8a6a4a', legs: '#4a3a2a', accent: '#3a6ab8', hair: { style: 'messy', color: '#5a3a22' }, top: 'shirt', mouth: 'smile', build: 'kid' },
    stats: { hp: 18, atk: 3, def: 2, mov: 3, spd: 6, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Muele tierras de colores en un mortero de piedra y prepara el yeso cada mañana. Los ayudantes que trajo Miguel Ángel de Florencia se fueron; él se quedó.',
  },
  {
    id: 'putto_revoltoso', name: 'Putto revoltoso', title: 'Se escapó de la bóveda', field: 'arte',
    model: { shape: 'monster', monster: 'putto', skin: '#f0c8a8', body: '#f0c8a8', accent: '#8ab8e0', eyes: '#c23cff', scale: 0.85 },
    stats: { hp: 14, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['gota_pintura'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'pan_pecorino', chance: 0.2 }],
    bio: 'Uno de los angelitos que sostienen los marcos pintados de la bóveda. La Entropía le dio alas de verdad, y se escapó con un pincel.',
    lesson: 'Los putti son niños con alas que aparecen en muchas pinturas del Renacimiento. En la Sixtina, Miguel Ángel pintó cientos de figuras, y cada una es distinta.',
  },
  {
    id: 'prisionero_marmol', name: 'Prisionero de mármol', title: 'No termina de salir de la piedra', field: 'arte',
    model: { shape: 'monster', monster: 'prisionero', skin: '#ece8e0', body: '#ece8e0', accent: '#8a3aff', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['golpe_bloque'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Una figura a medio tallar, que empuja para salir de su bloque. La Entropía la dejó así para siempre: ni piedra ni estatua.',
    lesson: 'Miguel Ángel tallaba de frente hacia atrás, como si la figura saliera del agua. Sus esculturas sin terminar, los Prisioneros, muestran cómo trabajaba: el cuerpo asoma y el resto sigue siendo bloque.',
  },
  {
    id: 'eco_miguelangel_1508', name: 'El eco de Miguel Ángel', title: 'Todo preso en la piedra', field: 'arte',
    model: { ...MIGUEL_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'hammer', color: '#c23cff' }, off: { shape: 'brush', color: '#5a2a8a' } }, scale: 1.15 },
    stats: { hp: 76, atk: 7, def: 4, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['cincelazo', 'gota_pintura', 'golpe_bloque'],
    special: { name: 'Que se seque', shout: '¡El yeso no espera a nadie!', color: '#e8d8b0', every: 13, steps: [
      { kind: 'summon', ids: ['putto_revoltoso'] }, { kind: 'zones', at: 0.4, pattern: 'ajedrez', power: 5, color: '#e8d8b0' } ] },
    boss: true, xp: 120, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El Gigante', text: 'El eco golpea el piso con el martillo y el mármol lo cubre entero: se levanta un gigante de piedra blanca, con la honda al hombro y los pies todavía metidos en el bloque.', minijuego: 'fresco',
        arena: { sky: '#2a2420', fog: '#4a3a2a', light: '#f0e8d8' },
        model: { shape: 'monster', monster: 'gigante_marmol', skin: '#f0ece4', body: '#f0ece4', accent: '#8a3aff', eyes: '#c23cff', scale: 1.3 },
        summon: ['prisionero_marmol', 'putto_revoltoso'] },
      { atHp: 0.3, name: 'La bóveda', text: 'El Gigante mira hacia arriba, y la bóveda entera parece moverse: dos manos enormes se buscan en lo alto.', haste: 1.15, special: INVOCACIONES.miguelangel,
        hazard: { name: 'Yeso que cae', every: 4, count: 3, power: 5, color: '#ece8e0', status: [{ id: 'ralentizado', turns: 1, chance: 0.25 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Miguel Ángel. Quiere todo preso en la piedra: figuras que nunca salen del bloque y colores que se secan antes de tiempo.',
    lesson: 'Miguel Ángel tenía mal carácter y dudaba de sí mismo: se decía escultor, no pintor. Aun así aprendió el fresco a los 33 años y pintó la bóveda en cuatro años. Aprender algo nuevo da miedo, y se aprende igual.',
    exam: ['fresco', 'vida_miguelangel'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'fresco', field: 'arte', name: 'El fresco', topic: 'miguelangel', ability: 'carta_fresco',
    summary: 'En el fresco verdadero se pinta sobre yeso fresco: una capa fina de cal y arena todavía húmeda (el intonaco). Los colores, molidos y disueltos solo en agua, se meten en la cal; al secarse, la cal los atrapa y la pintura se vuelve parte del muro. Por eso dura siglos. Pero hay que pintar antes de que se seque: cada mañana se pone solo el yeso que se alcanza a pintar ese día, una jornada (giornata). Lo que tiene detalle, como una cara o una mano, lleva más horas que un pedazo de cielo. Si algo sale mal, hay que picar el yeso y empezar de nuevo. En la bóveda de la Sixtina se cuentan unas 570 jornadas.',
    example: ['Si el yeso aguanta 8 horas y una cara lleva 5, ese día solo entra la cara y un poco de cielo alrededor.', 'Las uniones entre jornadas se esconden en los bordes de las figuras, donde no se notan.'] },
  { id: 'marmol', field: 'arte', name: 'Tallar el mármol', topic: 'miguelangel',
    summary: 'Esculpir en mármol es quitar: no se puede agregar lo que se sacó de más. Miguel Ángel decía que la figura ya estaba dentro del bloque y que él solo quitaba lo que sobraba. Elegía sus bloques en las canteras de Carrara y tallaba de frente hacia atrás, con cinceles de punta y de dientes, y al final lijaba. El David (1501-1504) salió de un bloque que otros escultores habían dejado arruinado hacía 40 años; mide más de 5 metros, y en Florencia lo llamaban el Gigante.',
    example: ['En sus obras sin terminar se ven las rayitas del cincel de dientes.', 'La Piedad, que hizo a los 24 años, es la única obra que firmó: su nombre está tallado en la cinta del pecho de la Virgen.'] },
  { id: 'dibujo_carton', field: 'arte', name: 'El dibujo y el cartón', topic: 'miguelangel',
    summary: 'Antes de pintar, Miguel Ángel dibujaba muchísimo: estudiaba los músculos en modelos y, de joven, en el hospital del Santo Spirito de Florencia, con permiso, estudió anatomía en cuerpos de difuntos. Para el fresco dibujaba cada figura a tamaño real en grandes hojas de papel: los cartones. Para pasar el dibujo al yeso, pinchaba agujeritos por las líneas y golpeaba encima una bolsita con carbón en polvo (el estarcido o spolvero), o marcaba las líneas con una punta sobre el yeso blando.',
    example: ['Sobre el yeso quedaban los puntitos de carbón, y se pintaba siguiéndolos.', 'Algunas figuras de la bóveda miden más de 3 metros: por eso hacían falta cartones enormes.'] },
  { id: 'boveda_sixtina', field: 'arte', name: 'La bóveda de la Sixtina', topic: 'miguelangel',
    summary: 'Entre 1508 y 1512 Miguel Ángel pintó la bóveda de la Capilla Sixtina, en el Vaticano: unos 500 metros cuadrados, a 20 metros de altura. Al centro, nueve escenas del Génesis, desde la separación de la luz y la oscuridad hasta la historia de Noé, entre ellas la creación de Adán, con los dos dedos que casi se tocan. Alrededor, profetas y sibilas sentados, y jóvenes desnudos que sostienen guirnaldas. Lo pintó de pie, en un andamio que él mismo diseñó, con la cabeza echada hacia atrás, no acostado como dice la leyenda.',
    example: ['El andamio no se apoyaba en el piso: salía de agujeros en lo alto de los muros, para que la misa siguiera abajo.', 'Las figuras crecen a medida que avanza la bóveda: al ver la primera mitad desde el suelo, se dio cuenta de que tenía que pintarlas más grandes.'] },
  { id: 'vida_miguelangel', field: 'arte', name: 'Miguel Ángel, el escultor que pintó', topic: 'miguelangel',
    summary: 'Miguel Ángel Buonarroti (1475-1564) nació en Caprese y creció en Florencia. Aprendió en el taller de Ghirlandaio y en el jardín de esculturas de Lorenzo de Médici. Hizo la Piedad a los 24 años y el David a los 29. El papa Julio II lo llamó a Roma para su tumba y terminó encargándole la bóveda de la Sixtina (1508-1512). Años después pintó el Juicio Final en el muro del altar y, a los 71, quedó a cargo de la obra de San Pedro, con su cúpula. Vivió 88 años y siguió trabajando hasta el final.',
    example: ['Cuando el Papa le preguntaba cuándo terminaría la bóveda, contestaba: «Cuando pueda».', 'En su tiempo lo llamaban «el divino», pero él firmaba sus cartas como «Miguel Ángel, escultor».'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'arte' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // El fresco
  r({ id: 'mi_fr_1', concept: 'fresco', kind: 'opcion', prompt: '¿Por qué se llama «fresco» el fresco?',
    options: ['Porque se pinta sobre el yeso todavía húmedo', 'Porque se pinta en invierno', 'Porque los colores son fríos', 'Porque se pinta al aire libre'], answer: 0,
    explain: 'Fresco quiere decir húmedo: los colores entran en la cal antes de que se seque.' }),
  r({ id: 'mi_fr_2', concept: 'fresco', kind: 'vf', prompt: 'En el fresco, si te equivocas, basta con pintar encima otro día.', answer: false, level: 2,
    explain: 'Falso: lo pintado sobre yeso seco se cae con el tiempo. Hay que picar el yeso y rehacer esa jornada.' }),
  r({ id: 'mi_fr_3', concept: 'fresco', kind: 'opcion', prompt: '¿Qué es una jornada (giornata) en un fresco?',
    options: ['El pedazo de yeso que se pinta en un día', 'Un tipo de pincel', 'La pausa para comer', 'El dibujo en papel'], answer: 0,
    explain: 'Cada mañana se pone solo el yeso que alcanzas a pintar ese día. En la bóveda hay unas 570.' }),
  r({ id: 'mi_fc_1', concept: 'fresco', kind: 'fresco', prompt: 'Un pedazo de la bóveda: cielo, nubes, una mano, una cara y un manto. Corta las jornadas.',
    fresco: { modo: 'cortes', seca: 8, partes: [['cielo', 3], ['nube', 2], ['mano', 4], ['cara', 4], ['manto', 3]] },
    explain: 'Cielo y nubes (5 h), mano y cara (8 h justas) y el manto (3 h): tres jornadas.' }),
  r({ id: 'mi_fc_2', concept: 'fresco', kind: 'fresco', prompt: 'Un profeta: la cara, el pelo, el cuerpo y una mano. ¿Dónde cortas?',
    fresco: { modo: 'cortes', seca: 8, partes: [['cara', 5], ['pelo', 3], ['cuerpo', 4], ['mano', 4]] },
    explain: 'Cara y pelo (8 h), cuerpo y mano (8 h): dos jornadas justas.' }),
  r({ id: 'mi_fc_3', concept: 'fresco', kind: 'fresco', prompt: 'Una sibila sobre un cielo. El yeso aguanta 7 horas.', level: 2,
    fresco: { modo: 'cortes', seca: 7, partes: [['cielo', 2], ['cielo', 2], ['cara', 5], ['manto', 3], ['manto', 3], ['mano', 4]] },
    explain: 'Cielo (4 h), la cara sola (5 h), el manto (6 h) y la mano (4 h): cuatro jornadas. La cara no entra con nada más.' }),
  r({ id: 'mi_fc_4', concept: 'fresco', kind: 'fresco', prompt: 'Una escena del Génesis, larga. El yeso aguanta 9 horas.', level: 3,
    fresco: { modo: 'cortes', seca: 9, partes: [['nube', 2], ['cuerpo', 4], ['cara', 6], ['mano', 3], ['tierra', 5], ['cielo', 2], ['cielo', 3]] },
    explain: 'Nube y cuerpo (6 h), cara y mano (9 h), tierra y cielo (7 h) y el último cielo (3 h): cuatro jornadas.' }),
  r({ id: 'mi_fc_5', concept: 'fresco', kind: 'fresco', prompt: 'Un día de mucho calor: el yeso aguanta solo 6 horas. Corta las jornadas.', level: 2,
    fresco: { modo: 'cortes', seca: 6, partes: [['cielo', 3], ['cielo', 3], ['cara', 6], ['manto', 2], ['manto', 2], ['mano', 2]] },
    explain: 'El cielo (6 h), la cara sola (6 h) y el manto con la mano (6 h): tres jornadas llenas.' }),
  r({ id: 'mi_fm_1', concept: 'fresco', kind: 'fresco', prompt: '¿Cuántas jornadas hacen falta, como mínimo?',
    fresco: { modo: 'minimo', seca: 8, partes: [['cielo', 4], ['cielo', 4], ['cara', 5], ['mano', 3]] },
    explain: 'El cielo en un día (8 h) y la cara con la mano en otro (8 h): dos.' }),
  r({ id: 'mi_fm_2', concept: 'fresco', kind: 'fresco', prompt: 'Un yeso que aguanta 6 horas. ¿Cuántas jornadas como mínimo?', level: 2,
    fresco: { modo: 'minimo', seca: 6, partes: [['cara', 4], ['pelo', 3], ['cuerpo', 3], ['cuerpo', 3], ['mano', 4]] },
    explain: 'Son 17 horas, pero no alcanzan tres días: la cara sola (no entra con el pelo), pelo y cuerpo (6 h), el otro cuerpo (no entra con la mano) y la mano. Cuatro.' }),
  r({ id: 'mi_fm_3', concept: 'fresco', kind: 'fresco', prompt: 'Un ignudo con su guirnalda. ¿Cuántas jornadas como mínimo?', level: 2,
    fresco: { modo: 'minimo', seca: 7, partes: [['cielo', 2], ['nube', 3], ['cara', 5], ['mano', 2], ['manto', 4], ['manto', 3]] },
    explain: 'Cielo y nube (5 h), cara y mano (7 h), y el manto (7 h): tres.' }),
  r({ id: 'mi_fm_4', concept: 'fresco', kind: 'fresco', prompt: 'Una franja larga de la bóveda. ¿Cuántas jornadas como mínimo?', level: 3,
    fresco: { modo: 'minimo', seca: 9, partes: [['cielo', 3], ['cielo', 3], ['cielo', 3], ['cara', 7], ['mano', 2], ['cuerpo', 5], ['cuerpo', 4], ['nube', 1]] },
    explain: 'Tres cielos (9 h), cara y mano (9 h), el cuerpo (9 h) y la nube (1 h): cuatro. La última jornada es chiquita.' }),
  r({ id: 'mi_fm_5', concept: 'fresco', kind: 'fresco', prompt: 'Una cara grande y algo de cielo. ¿Cuántas jornadas?',
    fresco: { modo: 'minimo', seca: 8, partes: [['cara', 6], ['mano', 4], ['cielo', 3], ['cielo', 3]] },
    explain: 'La cara sola (6 h), la mano con un cielo (7 h) y el otro cielo (3 h): tres.' }),
  // Tallar el mármol
  r({ id: 'mi_ma_1', concept: 'marmol', kind: 'opcion', prompt: 'Según Miguel Ángel, ¿qué hace el escultor con el bloque de mármol?',
    options: ['Quita lo que sobra hasta liberar la figura', 'Pega pedazos hasta formar la figura', 'Lo derrite y lo moldea', 'Lo pinta'], answer: 0,
    explain: 'Esculpir en piedra es quitar. Lo que se saca de más ya no se puede poner.' }),
  r({ id: 'mi_ma_2', concept: 'marmol', kind: 'opcion', prompt: '¿De dónde venía el mármol que usaba Miguel Ángel?', level: 2,
    options: ['De las canteras de Carrara', 'De Egipto', 'Del fondo del mar', 'De los Alpes suizos'], answer: 0,
    explain: 'Él mismo iba a elegir los bloques a Carrara, en la Toscana.' }),
  r({ id: 'mi_ma_3', concept: 'marmol', kind: 'vf', prompt: 'El David salió de un bloque que otros escultores habían dejado abandonado.', answer: true,
    explain: 'Verdadero: estuvo 40 años en un patio, empezado y arruinado. Nadie quería ese bloque.' }),
  // El dibujo y el cartón
  r({ id: 'mi_di_1', concept: 'dibujo_carton', kind: 'opcion', prompt: '¿Qué es un cartón, para un pintor de frescos?',
    options: ['El dibujo a tamaño real que se pasa al muro', 'La caja donde guarda los pinceles', 'Un cuadro chiquito', 'La pared del fondo'], answer: 0,
    explain: 'Un dibujo grande en papel, del tamaño exacto de la figura que se va a pintar.' }),
  r({ id: 'mi_di_2', concept: 'dibujo_carton', kind: 'ordenar', prompt: 'Ordena cómo se pasa el dibujo al yeso con el estarcido.', level: 2,
    steps: ['Dibujar la figura a tamaño real en el cartón', 'Pinchar agujeritos por las líneas', 'Poner el cartón sobre el yeso fresco', 'Golpear encima una bolsita con carbón en polvo', 'Quitar el cartón y pintar siguiendo los puntitos'],
    explain: 'Así el dibujo pasa al muro exacto, sin tener que dibujarlo de nuevo en lo alto.' }),
  r({ id: 'mi_di_3', concept: 'dibujo_carton', kind: 'vf', prompt: 'Miguel Ángel estudió anatomía para dibujar bien los músculos.', answer: true,
    explain: 'Verdadero: de joven, con permiso, estudió cuerpos en un hospital de Florencia, y dibujaba modelos sin parar.' }),
  // La bóveda
  r({ id: 'mi_bo_1', concept: 'boveda_sixtina', kind: 'opcion', prompt: '¿Cómo pintó Miguel Ángel la bóveda de la Sixtina?',
    options: ['De pie en un andamio, con la cabeza echada hacia atrás', 'Acostado boca arriba', 'Desde el piso con pinceles largos', 'En lienzos que luego pegó al techo'], answer: 0,
    explain: 'La idea de que pintó acostado es una leyenda. Él mismo se dibujó de pie, mirando hacia arriba.' }),
  r({ id: 'mi_bo_2', concept: 'boveda_sixtina', kind: 'opcion', prompt: '¿Qué escena de la bóveda tiene dos dedos que casi se tocan?', level: 2,
    options: ['La creación de Adán', 'El diluvio', 'La última cena', 'La noche estrellada'], answer: 0,
    explain: 'Una de las nueve escenas del Génesis. La última cena es de Leonardo, y la noche estrellada, de Van Gogh.' }),
  r({ id: 'mi_bo_3', concept: 'boveda_sixtina', kind: 'vf', prompt: 'El andamio de la Sixtina se apoyaba en el piso de la capilla.', answer: false,
    explain: 'Falso: salía de agujeros en lo alto de los muros, para que abajo se pudiera seguir usando la capilla.' }),
  // Miguel Ángel
  r({ id: 'mi_vi_1', concept: 'vida_miguelangel', kind: 'opcion', prompt: '¿Qué se consideraba Miguel Ángel, ante todo?',
    options: ['Escultor', 'Pintor', 'Arquitecto', 'Poeta'], answer: 0,
    explain: 'Fue las cuatro cosas, pero firmaba «Miguel Ángel, escultor». Pintar la bóveda fue un encargo que no quería.' }),
  r({ id: 'mi_vi_2', concept: 'vida_miguelangel', kind: 'opcion', prompt: '¿Cuántos años tardó en pintar la bóveda de la Sixtina?', level: 2,
    options: ['Unos cuatro (1508-1512)', 'Un mes', 'Veinte', 'Toda su vida'], answer: 0,
    explain: 'Cuatro años, casi solo, porque despidió a los ayudantes que trajo de Florencia.' }),
  r({ id: 'mi_vi_3', concept: 'vida_miguelangel', kind: 'vf', prompt: 'Miguel Ángel diseñó la cúpula de San Pedro cuando ya tenía más de 70 años.', answer: true, level: 2,
    explain: 'Verdadero: quedó a cargo de la obra a los 71 y trabajó en ella hasta su muerte, a los 88.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'capilla_sixtina', field: 'arte', name: 'La Capilla Sixtina', where: 'Roma, 1508',
    text: 'La capilla del Papa en el Vaticano, construida hacia 1480 para Sixto IV (de ahí su nombre). Por fuera es una caja de ladrillo, sobria como una fortaleza. Por dentro, Miguel Ángel pintó la bóveda (1508-1512) y, años después, el Juicio Final. Ahí se reúnen los cardenales para elegir a un papa nuevo.' },
  { id: 'san_pedro_obra', field: 'arte', name: 'San Pedro en obra', where: 'Roma, 1508',
    text: 'En 1506 el papa Julio II empezó a reemplazar la basílica de San Pedro, de más de mil años, por una nueva diseñada por Bramante. La obra duró 120 años y pasó por muchos arquitectos; Miguel Ángel diseñó su cúpula.' },
];

// ----- Roma, 1508: el Vaticano al noroeste (la Sixtina y el palacio del Papa), San Pedro en obra con su plaza, la
// casa de Miguel Ángel con los bloques para la tumba, las casas del Borgo, el Castillo de Sant'Angelo y el Tíber con
// su puente; del otro lado, la ciudad -----
const roma: MapDef = {
  id: 'roma', name: 'Roma, 1508',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'T,..,........,.,..,...,,,.,.......,~~.,.,..T',
    'T...ZZZZZZZZZZ.,ZZZZZZZZ.ZZZZ.,.,.,~~.ZZZ..T',
    'T,..ZZZZZZZZZZ..ZZZZZZZZ,ZZZZ.,....~~pZZZ..T',
    'T...ZZZZZZZZZZ..ZZZZZZZZ,ZZZZ,,,.,,~~pZZZ.,T',
    'T.,.ZZZZZZZZZZ..ZZZZZZZZ.ZZZZ,....,~~pZZZ,.T',
    'T.ppppppppppppppppppppppppppppppppp~~pZZZ..T',
    'T..........,,.pp..,..,....,..T,...p~~pZZZ,.T',
    'T,ppppppppppppppppppppppppppppppppp~~p,..T.T',
    'T.,,.,....,.,,.p,,...,..,....,....p~~p..,,,T',
    'T.TZZZZZZZZZZ..pZZZZZZZZZZZZ.ZZZZZp~~p,,...T',
    'T,.ZZZZZZZZZZ..pZZZZZZZZZZZZ.ZZZZZp~~p..,.,T',
    'T..ZZZZZZZZZZ..pZZZZZZZZZZZZ,ZZZZZpbbppppppT',
    'T..ZZZZZZZZZZ.ZpZZZZZZZZZZZZ.ZZZZZp~~p..,..T',
    'T..ZZZZZZZZZZ..pZZZZZZZZZZZZ.ZZZZZp~~p.,...T',
    'T..ZZZZZZZZZZ..p..........,,,.....p~~p.,...T',
    'T.,ZZZZZZZZZZ..pppppppppppppppppppp~~p,...,T',
    'T,,ZZZZZZZZZZ..p....,...,,,,,.,...p~~p..,,,T',
    'T.fffffffffffffp..,,ZZZZZZZZZZZZ..p~~pZZZ..T',
    'T.fffffffffffffpZZZ,ZZZZZZZZZZZZ,.p~~pZZZ.,T',
    'T.fffffffZZffffpZZZ.ZZZZZZZZZZZZ,.p~~pZZZ..T',
    'T.fffffffZZffffpZZZ,,..........,.,p~~pZZZ.,T',
    'T.fffffffffffffp..,,,..,..,..,...,p~~pZZZ,,T',
    'T,fffffffffffffp..,,..,..,..,..,..p~~pZZZ..T',
    'T.fffffffffffffp..,....,..,,...,.,p~~p,.,,.T',
    'T.ppppppppppppppppppppppppppppppppp~~p..,,.T',
    'T.,,,...T.,.,.,p,.......,..,...T...~~p...T.T',
    'T..T.,.,...,..,p..,.T..,,,.T.......~~p,,.,,T',
    'T,.....,....T..p,..,,.,.,,,....,...~~..,...T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [41, 12],
  structures: [
    { kind: 'sixtina', x: 4, z: 2, w: 10, d: 4 },
    { kind: 'casa_roma', x: 16, z: 2, w: 8, d: 4, h: 3, color: '#e8d0a0' },
    { kind: 'casa_roma', x: 25, z: 2, w: 4, d: 4, h: 3, color: '#e8d0a0' },
    { kind: 'san_pedro_obra', x: 3, z: 10, w: 10, d: 8 },
    { kind: 'obelisco', x: 14, z: 13, w: 1, d: 1 },
    { kind: 'bloques_marmol', x: 9, z: 20, w: 2, d: 2 },
    { kind: 'casa_roma', x: 16, z: 19, w: 3, d: 3, h: 2, color: '#d8b890' },
    { kind: 'castel_santangelo', x: 29, z: 10, w: 5, d: 5 },
    ...[16, 19, 22, 25].flatMap((x) => [{ kind: 'casa_roma', x, z: 10, w: 3, d: 3 }, { kind: 'casa_roma', x, z: 13, w: 3, d: 2, h: 2 }]),
    ...[20, 23, 26, 29].map((x) => ({ kind: 'casa_roma', x, z: 18, w: 3, d: 3 })),
    ...[2, 5, 18, 21].map((z) => ({ kind: 'casa_roma', x: 38, z, w: 3, d: 3 })),
  ],
  theme: {
    sky: '#9ac8f0', fog: '#e8dcc8', fogDensity: 0.01, ambient: '#e0d0b0', sun: '#fff0d0',
    tiles: { '.': '#9aa860', ',': '#a8b06a', p: '#b8a888', f: '#d0c4a8', '~': '#5a8a7a', b: '#c8b898', Z: '#c8b898' },
    props: { tree: '#3a6a3a', trunk: '#6a5040', rock: '#b8a888', building: '#e0b070', roof: '#b85a3a' },
  },
  places: [
    { id: 'sixtina', name: 'La Capilla Sixtina', text: 'Una caja de ladrillo, alta y sin adornos, con almenas. Adentro se oyen martillazos y alguien que se queja en voz alta.', x: 9, z: 7, r: 4 },
    { id: 'san_pedro', name: 'San Pedro en obra', text: 'La basílica vieja a medio tirar y, delante, los pilares de la nueva. Una grúa de rueda sube bloques de piedra.', x: 8, z: 19, r: 5 },
    { id: 'piazza', name: 'La plaza', text: 'Bloques de mármol blanco, traídos de Carrara para la tumba del Papa, esperan desde hace tres años.', x: 10, z: 22, r: 4 },
    { id: 'borgo', name: 'El Borgo', text: 'Las calles entre el Vaticano y el castillo, llenas de peregrinos, posadas y talleres.', x: 24, z: 16, r: 6 },
    { id: 'santangelo', name: 'El Castillo de Sant\'Angelo', text: 'La tumba de un emperador romano, convertida en fortaleza. Un pasadizo en lo alto de la muralla la une con el Vaticano.', x: 31, z: 16, r: 4 },
  ],
  wanderers: [
    { unit: 'cantero_carrara', lines: ['Ese bloque lo bajamos de la montaña en un trineo de madera. ¡Pesa como diez bueyes!', 'El maestro Miguel Ángel vino en persona a Carrara a elegirlo. Golpeaba la piedra y escuchaba cómo sonaba.', 'Desde que llegó la luz morada, una de las figuras del maestro se salió a medias de su bloque. Y camina.'] },
    { unit: 'molendero', lines: ['Cada mañana preparo el yeso, y el maestro tiene que pintarlo antes de que se seque. ¡No hay que hacerlo esperar!', 'El azul es lo más caro. Lo muelo despacito, que no se pierda ni un grano.', 'Los angelitos del techo se están escapando. Uno me tiró pintura en la cabeza.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_miguelangel', x: 17, z: 22, unit: 'miguelangel_1508', facing: 0,
      talks: [
        { if: { notFlag: 'miguelangel_hablo' }, lines: [
          { who: 'miguelangel_1508', text: '¿Tú también vienes a decirme que me apure? Dile al Papa que termino cuando pueda.' },
          { who: 'yo', text: 'No me manda el Papa. ¿Usted es Miguel Ángel?' },
          { who: 'miguelangel_1508', text: 'El mismo. Escultor. Vine a Roma a tallar la tumba del Papa: mira esos bloques. Y el Papa ahora quiere que le pinte un techo. ¡A mí, que no soy pintor!' },
          { who: 'miguelangel_1508', text: 'Y para colmo, desde que bajó esa luz morada, el yeso se seca antes de tiempo, los angelitos se escapan de la bóveda y mis figuras se quedan presas en la piedra.' },
          { who: 'miguelangel_1508', text: 'Toma: así se pinta sobre yeso fresco. Y ayúdame con tres pruebas: el mármol, el dibujo y la bóveda.' },
        ], actions: [{ learn: 'carta_fresco' }, { codex: 'concepto:fresco' }, { codex: 'celebre:miguelangel' }, { flag: 'miguelangel_hablo' }, { toast: 'Nueva carta: Jornada de fresco (carga hasta el punto justo)' }] },
        { if: { all: [{ flag: 'miguelangel_libre' }, { notFlag: 'miguelangel_final' }] }, lines: [
          { who: 'miguelangel_1508', text: 'El yeso vuelve a aguantar, y las figuras se quedan quietas donde las pinto.' },
          { who: 'miguelangel_1508', text: 'Me quedan años en ese andamio. Me duele el cuello, se me gotea la pintura en la cara… y aun así, cada jornada sale mejor que la anterior.' },
          { who: 'miguelangel_1508', text: 'Toma esto: un poema que escribí burlándome de mí mismo. Cuando algo te cueste, ríete un poco y sigue.' },
        ], actions: [{ give: 'soneto_boveda' }, { give: 'pan_pecorino', qty: 2 }, { codex: 'concepto:vida_miguelangel' }, { codex: 'lugar:capilla_sixtina' }, { flag: 'miguelangel_final' }] },
        { if: { all: [{ flagsCount: ['exp_marmol', 'exp_dibujo', 'exp_boveda'], min: 3 }, { notFlag: 'exp_fresco' }] }, lines: [
          { who: 'miguelangel_1508', text: 'Piedra, dibujo y plan. Ahora falta lo difícil: pintar antes de que se seque.' },
          { who: 'miguelangel_1508', text: 'Ve a la puerta de la capilla. El muchacho dejó el yeso preparado: reparte las jornadas y no dejes que se seque.' },
        ] },
        { if: { flag: 'exp_fresco' }, lines: [{ who: 'miguelangel_1508', text: 'El eco está en la capilla, bajo mi andamio. Si se hace gigante, no te quedes donde caen los bloques. Y cuando la bóveda se mueva, mira hacia arriba.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'miguelangel_1508', text: 'Siéntate en ese bloque. Es de Carrara, el mejor mármol del mundo: no lo rayes.' }], actions: [{ heal: true }, { toast: 'Miguel Ángel te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_julio', x: 8, z: 19, unit: 'julio_ii', facing: 0,
      talks: [
        { if: { notFlag: 'julio_hablo' }, lines: [
          { who: 'julio_ii', text: '¿Viste al florentino? Dile que quiero ver la bóveda terminada. Le pregunto cuándo acabará y me contesta «cuando pueda». ¡Cuando pueda!' },
          { who: 'julio_ii', text: 'Allá atrás estamos levantando la basílica más grande de la cristiandad. Bramante ya tiró media iglesia vieja: lo llaman «el maestro demoledor».' },
        ], actions: [{ flag: 'julio_hablo' }, { codex: 'lugar:san_pedro_obra' }] },
        { lines: [{ who: 'julio_ii', text: 'Toma, come algo. Y luego, a trabajar: aquí nadie descansa.' }], actions: [{ heal: true }, { toast: 'Julio II te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_rafael', x: 21, z: 7, unit: 'rafael', facing: 0,
      talks: [
        { lines: [
          { who: 'rafael', text: 'Pinto las salas del Papa, aquí al lado. Dicen que Miguel Ángel y yo somos rivales… Yo solo sé que lo que él hace me enseña.' },
          { who: 'rafael', text: 'Su bóveda es otra cosa: figuras que parecen de piedra, pero vivas. Cuando la descubran, todos vamos a pintar distinto.' },
        ] },
      ],
    },
    {
      kind: 'sign', id: 'exp_marmol', x: 12, z: 21, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_marmol' }, lines: [{ who: 'narrador', text: 'Un bloque de mármol empezado, con una cabeza que apenas asoma. Al lado, cinceles de punta y de dientes, un mazo y un dibujo de la figura terminada.' }],
          actions: [{ reto: { concepts: ['marmol'], count: 2, pass: 2, title: 'El mármol' }, onPass: [{ flag: 'exp_marmol' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'Se te fue el cincel. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La cabeza ya asoma entera. Lo demás es quitar lo que sobra.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_dibujo', x: 19, z: 21, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_dibujo' }, lines: [{ who: 'narrador', text: 'Una mesa larga con un cartón enorme: una figura dibujada a carbón, llena de agujeritos por las líneas. Al lado, una bolsita de tela con polvo negro.' }],
          actions: [{ reto: { concepts: ['dibujo_carton'], count: 2, pass: 2, title: 'El dibujo' }, onPass: [{ flag: 'exp_dibujo' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'El dibujo se corrió. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El cartón está listo para subir al andamio.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_boveda', x: 19, z: 7, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_boveda' }, lines: [{ who: 'narrador', text: 'Un dibujo de la bóveda entera, clavado en la puerta del palacio: los marcos, las nueve escenas al centro, los profetas y las sibilas a los costados. Alguien lo desordenó.' }],
          actions: [{ reto: { concepts: ['boveda_sixtina'], count: 2, pass: 2, title: 'La bóveda' }, onPass: [{ flag: 'exp_boveda' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'El plan no cuadra. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El plan de la bóveda, en orden. Ahora hay que pintarlo.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_fresco', x: 12, z: 7, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_marmol', 'exp_dibujo', 'exp_boveda'], min: 3 }, { notFlag: 'exp_fresco' }] },
          lines: [{ who: 'narrador', text: 'Cubos de yeso fresco y cartones enrollados junto a la puerta de la capilla. La Entropía hace que el yeso se seque antes de tiempo. Para entrar a la Sixtina, hay que repartir bien las jornadas.' }],
          actions: [{ minijuego: { tipo: 'fresco', concepts: ['fresco'], title: 'Las jornadas de la bóveda' },
            onWin: [{ flag: 'exp_fresco' }, { give: 'pan_pecorino' }, { toast: '¡Pintado a tiempo! La Capilla Sixtina se abre' }], onLose: [{ toast: 'Llena cada jornada sin pasarte de las horas del yeso. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_fresco' }, lines: [{ who: 'narrador', text: 'El yeso del día. ¿Repartir otra franja?' }],
          actions: [{ minijuego: { tipo: 'fresco', concepts: ['fresco'], title: 'Otra franja' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Cubos de yeso tapados. El muchacho dice que Miguel Ángel quiere primero tus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_castillo', x: 28, z: 13, items: [{ id: 'pan_pecorino', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_castillo' },
    { kind: 'chest', id: 'cofre_jardin', x: 6, z: 27, items: [{ id: 'pan_pecorino' }], coins: 20 },
    { kind: 'enemy', id: 'putti_plaza', x: 5, z: 23, group: ['putto_revoltoso', 'putto_revoltoso'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'prisioneros_borgo', x: 24, z: 23, group: ['prisionero_marmol', 'putto_revoltoso'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'putti_vaticano', x: 31, z: 4, group: ['putto_revoltoso', 'putto_revoltoso', 'putto_revoltoso'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_castillo', x: 30, z: 23, group: ['prisionero_marmol', 'prisionero_marmol'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_sur', x: 10, z: 27, group: ['putto_revoltoso', 'prisionero_marmol', 'putto_revoltoso'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_este', x: 40, z: 15, group: ['prisionero_marmol', 'putto_revoltoso', 'putto_revoltoso'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'puerta_sixtina', x: 9, z: 6, zone: 'capilla_sixtina', to: [10, 17], label: 'Entrar a la Capilla Sixtina',
      lockedUnless: { flag: 'exp_fresco' }, locked: 'Los guardias del Papa no te dejan pasar. Miguel Ángel no deja entrar a nadie mientras pinta.',
    },
    { kind: 'exit', id: 'salida_archivo_mi', x: 42, z: 12, field: 'archivo', zone: 'vestibulo', to: [21, 13], label: 'Volver al Archivo' },
  ],
};

// ----- La Capilla Sixtina (arena): el andamio contra el muro del fondo, con la bóveda a medio pintar; el cancel de
// mármol que divide la capilla; el piso de mosaico de piedras de colores -----
const capilla: MapDef = {
  id: 'capilla_sixtina', name: 'La Capilla Sixtina', music: 'combate',
  rows: [
    '#####################',
    '#ZZZZZZZZZZZZZZZZZZZ#',
    '#ZZZZZZZZZZZZZZZZZZZ#',
    '#fffffffffffffffffff#',
    '#ffffpfffpfffpffffff#',
    '#fffpfpfpfpfpfpfffff#',
    '#ffffpfffpfffpffffff#',
    '#fffffffffffffffffff#',
    '#ffffpfffpfffpffffff#',
    '#fffpfpfpfpfpfpfffff#',
    '#ffffpfffpfffpffffff#',
    '#ZZZZZZZZfffZZZZZZZZ#',
    '#fffffffffffffffffff#',
    '#ffffffpffffffpfffff#',
    '#fffffpfpffffpfpffff#',
    '#ffffffpffffffpfffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#ffffffpffffffpfffff#',
    '#fffffffffffffffffff#',
    '#####################',
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'andamio_sixtina', x: 1, z: 1, w: 19, d: 2 },
    { kind: 'transenna', x: 1, z: 11, w: 8, d: 1 },
    { kind: 'transenna', x: 12, z: 11, w: 8, d: 1 },
  ],
  theme: {
    sky: '#2a2420', fog: '#4a3a2a', fogDensity: 0.013, ambient: '#e0d0b0', sun: '#fff0d8',
    tiles: { f: '#d8ccb0', p: '#a84a3a', '#': '#c8b898', Z: '#d8ccb0' },
    props: { tree: '#6a8a4a', trunk: '#6a5a4a', rock: '#b8a888', building: '#c8b898', roof: '#8a6a4a' },
  },
  places: [{ id: 'capilla', name: 'La Capilla Sixtina', text: 'Huele a cal mojada. Arriba, en el andamio, media bóveda ya tiene colores; la otra mitad es yeso blanco.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_miguelangel', x: 10, z: 7, group: ['eco_miguelangel_1508'], level: 5, boss: true,
      intro: [
        { who: 'eco_miguelangel_1508', text: '¿Para qué pintar, si el yeso se seca? ¿Para qué tallar, si la figura nunca sale entera? Que todo quede preso en la piedra.' },
        { who: 'yo', text: 'Miguel Ángel no sabía pintar frescos y aprendió igual. Las cosas difíciles se hacen de a una jornada.' },
        { who: 'eco_miguelangel_1508', text: '¡Entonces que el mármol te encierre a ti!' },
        { who: 'miguelangel_1508', text: '(Desde la puerta) ¡Si se hace gigante, aléjate de donde golpea! ¡Y cuando la bóveda se mueva, mira hacia arriba!' },
      ],
      onWin: [{ flag: 'miguelangel_libre' }, { celebre: 'miguelangel' }, { fichas: 2 }, { toast: '¡El eco se calma: Miguel Ángel queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_miguelangel_libre', x: 10, z: 9, unit: 'c_miguelangel', if: { flag: 'miguelangel_libre' },
      talks: [
        { if: { notFlag: 'miguelangel_libre_hablo' }, lines: [
          { who: 'c_miguelangel', text: 'Gracias. La Entropía quería todo a medio salir: figuras presas, colores secos, nada terminado.' },
          { who: 'c_miguelangel', text: 'Dentro de cada bloque hay una figura, y dentro de cada persona, algo que todavía no sabe hacer. Quita lo que sobra, una jornada a la vez.' },
          { who: 'c_miguelangel', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'miguelangel_libre_hablo' }] },
        { lines: [{ who: 'c_miguelangel', text: 'Todavía estoy aprendiendo.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_capilla', x: 10, z: 19, zone: 'roma', to: [9, 7], label: 'Volver a Roma', lockedUnless: { flag: 'miguelangel_libre' }, locked: 'Un prisionero de mármol tapa la puerta: no te deja salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'arte_miguelangel', name: 'Arte: lo que hay dentro de la piedra', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz de mármol hacia Roma, 1508', done: { flag: 'zona:roma' }, target: 'portal_miguelangel', zone: 'vestibulo' },
      { text: 'Encuentra a Miguel Ángel junto a los bloques de mármol', done: { flag: 'miguelangel_hablo' }, target: 'npc_miguelangel', zone: 'roma' },
      { text: 'Haz las tres pruebas: el mármol, el dibujo y la bóveda', done: { flagsCount: ['exp_marmol', 'exp_dibujo', 'exp_boveda'], min: 3 } },
      { text: 'Reparte las jornadas del fresco en la puerta de la capilla', done: { flag: 'exp_fresco' }, target: 'mesa_fresco', zone: 'roma' },
      { text: 'Vence al eco de Miguel Ángel en la Capilla Sixtina', done: { flag: 'miguelangel_libre' }, target: 'puerta_sixtina', zone: 'roma' },
      { text: 'Habla con Miguel Ángel, ya libre', done: { flag: 'miguelangel_libre_hablo' }, target: 'npc_miguelangel_libre', zone: 'capilla_sixtina' },
      { text: 'Vuelve con Miguel Ángel a la plaza', done: { flag: 'miguelangel_final' }, target: 'npc_miguelangel', zone: 'roma' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_miguelangel' }, { toast: 'Época completa: Roma, 1508. Miguel Ángel se une a tus célebres.' }],
  },
  {
    id: 'castillo_escondido', name: 'Detrás del castillo', startIf: { flag: 'miguelangel_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido junto al Castillo de Sant\'Angelo', done: { flag: 'secreto_castillo' } }],
    reward: [{ coins: 20 }],
  },
];

export const MIGUELANGEL = { units, abilities, items, maps: [roma, capilla], concepts, challenges, celebrities: [], landmarks, quests };
