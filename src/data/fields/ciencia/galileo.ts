// Ciencia, época 6: Padua, 1609-1610. Galileo Galilei, de 45 años, enseña matemáticas en la Universidad de Padua.
// Oye hablar de un anteojo holandés que acerca las cosas, fabrica uno mejor (de 20 aumentos) y lo apunta al cielo:
// la Luna tiene montañas, la Vía Láctea son estrellas y Júpiter tiene cuatro lunas que giran a su alrededor. No todo
// gira alrededor de la Tierra. La Entropía soltó aquí al eco de Galileo: las lentes ven todo borroso y lunitas
// sueltas ruedan por las calles. Hay que hacer tres pruebas, predecir las lunas de Júpiter (minijuego) y vencer al
// eco en la altana, la terraza de madera sobre la casa, donde se transforma en Júpiter vivo y, al final, invoca al
// Sol. Rigor: escolar; la condena de 1633 se cuenta con cuidado, sin burlas a nadie.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Galileo)
  { id: 'carta_telescopio', name: 'Telescopio ×20', icon: 'luz', field: 'ciencia', description: 'Ve lejos y apunta fino: un rayo largo en línea. En el QTE, acierta a los blancos como quien busca estrellas.', element: 'ingenio', kind: 'attack', shape: 'line', range: 8, power: 7, cost: 3, cooldown: 2, fx: 'beam', qte: 'blancos', color: '#ffe680', concept: 'telescopio' },
  // Enemigos
  { id: 'desenfoque', name: 'Desenfoque', field: 'ciencia', description: 'Todo se ve borroso: confunde al que mira.', element: 'ingenio', kind: 'attack', shape: 'around', range: 0, area: 1.2, power: 4, cost: 2, cooldown: 2, fx: 'aura', color: '#cfe8f0', status: [{ id: 'confundido', turns: 1, chance: 0.35 }] },
  { id: 'polvo_lunar', name: 'Polvo lunar', field: 'ciencia', description: 'Le tira un puñado de polvo de cráter.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#c8c8c0' },
];

const items: ItemDef[] = [
  { id: 'sidereus_nuncius', name: 'El mensajero de las estrellas', field: 'ciencia', kind: 'reliquia', rarity: 'historico', color: '#ffe680', perks: { xp: 0.06, killHeal: 2 },
    description: 'Un librito de 1610 con dibujos de la Luna y de las lunas de Júpiter, noche por noche.',
    lore: 'Galileo publicó «Sidereus Nuncius» en marzo de 1610, apenas dos meses después de ver las lunas de Júpiter. Lo escribió en latín y con dibujos, para que lo entendieran los sabios de toda Europa. Se agotó en una semana.' },
  { id: 'higos_secos', name: 'Higos secos', field: 'ciencia', kind: 'consumible', description: 'Del huerto de Galileo. Recuperan 25 de vida.', heal: 25, color: '#8a5a6a' },
];

const GALILEO_MODEL: UnitDef['model'] = { skin: '#e8b890', body: '#2a2228', legs: '#1e1a1e', accent: '#e8dcc0', hair: { style: 'receding', color: '#8a5a32' }, top: 'robe', accessories: ['full_beard'], accessoryColor: '#8a5a32', mouth: 'smirk', brow: 'thick', height: 1.02, gear: { main: { shape: 'telescope', color: '#a87a3a' } } };

const units: UnitDef[] = [
  {
    id: 'galileo_1609', name: 'Galileo Galilei', title: 'Profesor de matemáticas, 45 años', field: 'ciencia',
    model: GALILEO_MODEL,
    stats: { hp: 30, atk: 5, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Pisa. Enseña en Padua, arregla instrumentos, discute con todos y no cree nada que no pueda medir. Este año apuntó un anteojo al cielo y ya no puede dormir de noche.',
  },
  {
    id: 'mazzoleni', name: 'Marcantonio Mazzoleni', title: 'El artesano de la casa de Galileo', field: 'ciencia',
    model: { skin: '#e0b090', body: '#6a5a3a', legs: '#3a3a30', accent: '#c8a040', hair: { style: 'flat', color: '#3a2a20' }, top: 'vest', accessories: ['mustache', 'goggles'], accessoryColor: '#8a6a3a', mouth: 'smile', gear: { main: { shape: 'hammer', color: '#8a8a92' } } },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Vive con su familia en la casa de Galileo y le fabrica los instrumentos: compases, termómetros y, ahora, telescopios. Pule lentes todo el día.',
  },
  {
    id: 'cremonini', name: 'Cesare Cremonini', title: 'Profesor de filosofía natural', field: 'ciencia',
    model: { skin: '#e8c0a0', body: '#5a1e2a', legs: '#2a1e1e', accent: '#e8dcc0', hair: { style: 'horseshoe', color: '#c8c8c8' }, top: 'robe', accessories: ['long_beard', 'beret'], accessoryColor: '#2a1e1e', mouth: 'frown', brow: 'angry' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Colega y amigo de Galileo en la universidad. Enseña la física de Aristóteles y se negó a mirar por el telescopio: decía que le daba dolor de cabeza.',
  },
  {
    id: 'estudiante_padua', name: 'Estudiante de Padua', title: 'Vino de lejos a estudiar', field: 'ciencia',
    model: { skin: '#d8a880', body: '#3a4a6a', legs: '#2a2a3a', accent: '#e8dcc0', hair: { style: 'cropcurl', color: '#2a1e18' }, top: 'doublet', accessories: ['cap'], accessoryColor: '#3a4a6a', mouth: 'smile', gear: { main: { shape: 'book', color: '#6a4a2a' } } },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'En Padua estudian jóvenes de toda Europa. Las clases de Galileo se llenan tanto que a veces las da en un salón más grande.',
  },
  {
    id: 'lente_empanada', name: 'Lente empañada', title: 'Lo ve todo borroso', field: 'ciencia',
    model: { shape: 'monster', monster: 'lente', skin: '#cfe8f0', body: '#c8a040', eyes: '#c23cff' },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['desenfoque'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5, drops: [{ item: 'higos_secos', chance: 0.2 }],
    bio: 'Una lente de anteojo que se escapó del taller antes de que la pulieran. Lo que mira a través de ella, se ve borroso.',
    lesson: 'Una lente curva desvía la luz. El telescopio de Galileo tenía dos: una grande y convexa adelante (junta la luz) y una chica y cóncava en el ojo. Bien pulidas y a la distancia justa, la imagen se ve nítida y 20 veces más cerca.',
  },
  {
    id: 'luna_suelta', name: 'Luna suelta', title: 'Se salió de su órbita', field: 'ciencia',
    model: { shape: 'monster', monster: 'lunita', body: '#c8c8c0', accent: '#8a8a84', skin: '#c8c8c0', eyes: '#c23cff', scale: 0.85 },
    stats: { hp: 14, atk: 7, def: 1, mov: 4, spd: 7, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['polvo_lunar'], kind: 'tirador',
    xp: 15, coins: 5,
    bio: 'Una lunita con cráteres que la Entropía sacó de su vuelta. Rueda por las calles buscando qué rodear.',
    lesson: 'Galileo vio con su telescopio que la Luna tiene montañas y cráteres, como la Tierra. Hasta entonces se pensaba que era una esfera perfecta y lisa. Midió lo alto de sus montañas por el largo de sus sombras.',
  },
  {
    id: 'eco_galileo_1609', name: 'El eco de Galileo', title: 'El cielo, solo para sus ojos', field: 'ciencia',
    model: { ...GALILEO_MODEL, mouth: 'frown', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'telescope', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 72, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { ingenio: 1.2, caos: 0.5 }, abilities: ['telescopio', 'desenfoque', 'polvo_lunar'],
    special: { name: 'Las cuatro lunas', shout: '¡Todo gira, y no a tu alrededor!', color: '#ffe680', every: 13, steps: [
      { kind: 'summon', ids: ['luna_suelta'] }, { kind: 'ring', at: 0.4, count: 8, power: 5, waves: 2, gap: 0.6, spin: 0.4, color: '#ffe680' } ] },
    boss: true, xp: 115, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'Júpiter vivo', text: 'El eco mira por el telescopio y se transforma en lo que ve: un planeta gigante con franjas, una mancha roja de boca y cuatro lunas dando vueltas.', minijuego: 'lunas',
        arena: { sky: '#0a0e24', fog: '#141a38', light: '#ffe6b0' },
        model: { shape: 'monster', monster: 'jupiter', body: '#d8b888', accent: '#b8865a', eyes: '#c23cff', scale: 1.5 },
        summon: ['luna_suelta', 'luna_suelta'] },
      { atHp: 0.3, name: 'El Sol al centro', text: 'El eco junta toda la luz del cielo y llama al Sol, al centro de todo.', haste: 1.15, special: INVOCACIONES.galileo,
        hazard: { name: 'Manchas solares', every: 4, count: 3, power: 5, color: '#ff8a20', status: [{ id: 'quemado', turns: 1, chance: 0.2 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Galileo. Quiere que el cielo se vea solo por su telescopio y que nadie más pueda mirar.',
    lesson: 'Galileo no inventó el telescopio, pero fue el primero en apuntarlo al cielo con cuidado, anotar lo que veía noche tras noche y publicarlo para que cualquiera pudiera comprobarlo.',
    exam: ['lunas_jupiter', 'heliocentrismo'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'telescopio', field: 'ciencia', name: 'El telescopio', topic: 'galileo', ability: 'carta_telescopio',
    summary: 'Un telescopio junta mucha luz con una lente grande (o un espejo) y la agranda con otra lente chica, para ver lo lejano más cerca y más brillante. Los primeros los hicieron ópticos holandeses en 1608; Galileo, en 1609, hizo uno de 20 aumentos puliendo él mismo sus lentes, y fue el primero en usarlo para estudiar el cielo con cuidado.',
    example: ['Con el telescopio, Galileo vio que la Vía Láctea es un montón de estrellas.', 'Los telescopios de hoy, como el James Webb, usan espejos enormes en vez de lentes.'] },
  { id: 'lunas_jupiter', field: 'ciencia', name: 'Las lunas de Júpiter', topic: 'galileo',
    summary: 'El 7 de enero de 1610, Galileo vio tres puntitos junto a Júpiter; las noches siguientes, cambiaban de lado y apareció un cuarto. Concluyó que eran lunas girando alrededor de Júpiter: Ío, Europa, Ganímedes y Calisto. La más cercana da la vuelta más rápido. Fue una prueba fuerte de que no todo en el cielo gira alrededor de la Tierra.',
    example: ['Como las vemos de canto, las lunas parecen ir y venir sobre una línea.', 'Ganímedes es la luna más grande del sistema solar: más grande que el planeta Mercurio.'] },
  { id: 'heliocentrismo', field: 'ciencia', name: 'El Sol al centro', topic: 'galileo',
    summary: 'Durante siglos se creyó que la Tierra estaba quieta en el centro y todo giraba a su alrededor (el modelo de Ptolomeo). En 1543, Copérnico propuso que la Tierra y los planetas giran alrededor del Sol. Galileo aportó pruebas con su telescopio: las lunas de Júpiter y las fases de Venus, que solo se explican si Venus gira alrededor del Sol.',
    example: ['Venus, visto con telescopio, cambia de forma como la Luna: llena, media, creciente.', 'La Tierra tarda un año en dar la vuelta al Sol y un día en girar sobre sí misma.'] },
  { id: 'caida_libre', field: 'ciencia', name: 'Todo cae igual', topic: 'galileo',
    summary: 'Aristóteles decía que lo pesado cae más rápido que lo liviano. Galileo lo puso a prueba con bolas que rodaban por planos inclinados, midiendo el tiempo con relojes de agua: sin el aire de por medio, todo cae igual de rápido, y cada vez más rápido (acelera). La distancia recorrida en tiempos iguales crece como 1, 3, 5, 7…',
    example: ['En 1971, un astronauta soltó un martillo y una pluma en la Luna (sin aire): llegaron juntos al suelo.', 'Una hoja de papel cae despacio, pero hecha una bolita cae casi como una piedra: lo que la frena es el aire.'] },
  { id: 'metodo_experimental', field: 'ciencia', name: 'Medir y comprobar', topic: 'galileo',
    summary: 'Galileo no aceptaba una idea solo porque la dijera alguien importante: la ponía a prueba con experimentos y mediciones, y escribía los resultados para que otros los repitieran. Por defender el modelo del Sol al centro, la Inquisición lo juzgó en 1633 y lo obligó a vivir encerrado en su casa el resto de su vida. Siguió investigando y escribiendo.',
    example: ['Un buen experimento se puede repetir y da lo mismo, lo haga quien lo haga.', 'En 1992, la Iglesia católica reconoció oficialmente que se había equivocado con Galileo.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'ciencia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // El telescopio
  r({ id: 'ga_te_1', concept: 'telescopio', kind: 'opcion', prompt: '¿Qué hace un telescopio?',
    options: ['Junta la luz y agranda la imagen de lo lejano', 'Hace que las estrellas brillen más de verdad', 'Mide la temperatura de las estrellas', 'Acerca las estrellas a la Tierra'], answer: 0,
    explain: 'Las estrellas no cambian: el telescopio junta más luz que tu ojo y agranda la imagen, así ves más detalle y cosas que a simple vista no se ven.' }),
  r({ id: 'ga_te_2', concept: 'telescopio', kind: 'vf', prompt: 'Galileo inventó el telescopio.', answer: false,
    explain: 'Falso: lo inventaron ópticos holandeses en 1608. Galileo hizo uno mucho mejor y fue el primero en usarlo para estudiar el cielo con cuidado.' }),
  r({ id: 'ga_te_3', concept: 'telescopio', kind: 'opcion', prompt: '¿Qué descubrió Galileo al mirar la Luna con su telescopio?', level: 2,
    options: ['Que tiene montañas y cráteres', 'Que es lisa y perfecta', 'Que tiene mares de agua', 'Que tiene luz propia'], answer: 0,
    explain: 'Vio las sombras de las montañas en el borde de la luz y hasta calculó su altura. La Luna era un mundo de roca, no una esfera perfecta.' }),
  // Las lunas de Júpiter
  r({ id: 'ga_lj_1', concept: 'lunas_jupiter', kind: 'opcion', prompt: '¿Por qué las lunas de Júpiter parecen ir y venir sobre una línea?',
    options: ['Porque vemos sus órbitas de canto', 'Porque rebotan en Júpiter', 'Porque no se mueven: es Júpiter el que se mueve', 'Porque son estrellas'], answer: 0,
    explain: 'Sus órbitas son casi círculos, pero desde la Tierra las vemos de costado: un círculo de canto parece una línea.' }),
  r({ id: 'ga_lj_2', concept: 'lunas_jupiter', kind: 'vf', prompt: 'La luna de Júpiter más cercana al planeta es la que da la vuelta más rápido.', answer: true,
    explain: 'Verdadero: Ío tarda menos de dos días; Calisto, la más lejana, casi diecisiete. Lo mismo pasa con los planetas alrededor del Sol.' }),
  r({ id: 'ga_lu_1', concept: 'lunas_jupiter', kind: 'lunas', prompt: 'Ío da una vuelta cada 2 noches. ¿Dónde estará la noche 4?',
    lunas: { phases: [0.25, 0, 0, 0.1], nights: 3, ask: 0 },
    explain: 'Ío salta de un lado al otro cada noche: la noche 4 hace lo mismo que la noche 2.' }),
  r({ id: 'ga_lu_2', concept: 'lunas_jupiter', kind: 'lunas', prompt: 'Europa da la vuelta en 4 noches. ¿Dónde estará la noche 5?',
    lunas: { phases: [0.25, 0, 0, 0.3], nights: 4, ask: 1 },
    explain: 'Cada 4 noches, Europa vuelve al mismo lugar: la noche 5 es como la noche 1.' }),
  r({ id: 'ga_lu_3', concept: 'lunas_jupiter', kind: 'lunas', prompt: '¿Dónde estará Europa la noche 6?',
    lunas: { phases: [0.25, 0.125, 0.5, 0.2], nights: 5, ask: 1 },
    explain: 'La noche 6 repite la noche 2, una vuelta completa (4 noches) antes.' }),
  r({ id: 'ga_lu_4', concept: 'lunas_jupiter', kind: 'lunas', prompt: 'Ío otra vez: mira solo dos noches. ¿Dónde estará la noche 3?',
    lunas: { phases: [0.25, 0.5, 0.75, 0.6], nights: 2, ask: 0 },
    explain: 'Con dos noches ya se ve el patrón de Ío: va y vuelve, y la noche 3 repite la noche 1.' }),
  r({ id: 'ga_lu_5', concept: 'lunas_jupiter', kind: 'lunas', prompt: 'Europa va de un lado a otro. ¿Dónde estará la noche 7?', level: 2,
    lunas: { phases: [0.75, 0.5, 0.125, 0.4], nights: 6, ask: 1 },
    explain: 'La noche 7 repite la noche 3: Europa tarda 4 noches en dar la vuelta.' }),
  r({ id: 'ga_lu_6', concept: 'lunas_jupiter', kind: 'lunas', prompt: 'Ganímedes tarda 8 noches. ¿Dónde estará la noche 9?', level: 2,
    lunas: { phases: [0.25, 0, 0, 0], nights: 8, ask: 2 },
    explain: 'Ganímedes vuelve al mismo lugar cada 8 noches: la noche 9 es como la noche 1. Va más lento porque está más lejos de Júpiter.' }),
  r({ id: 'ga_lu_7', concept: 'lunas_jupiter', kind: 'lunas', prompt: '¿Dónde estará Ganímedes la noche 9?', level: 3,
    lunas: { phases: [0.25, 0.25, 0.25, 0.6], nights: 8, ask: 2 },
    explain: 'Una vuelta completa son 8 noches: la noche 9 repite la noche 1.' }),
  r({ id: 'ga_lu_8', concept: 'lunas_jupiter', kind: 'lunas', prompt: 'Ganímedes, ahora empezando del otro lado. ¿Dónde estará la noche 9?', level: 3,
    lunas: { phases: [0.25, 0.5, 0.5, 0.8], nights: 8, ask: 2 },
    explain: 'Aunque empiece en otro punto de su vuelta, el camino se repite igual cada 8 noches.' }),
  // El Sol al centro
  r({ id: 'ga_he_1', concept: 'heliocentrismo', kind: 'opcion', prompt: '¿Quién propuso primero, en 1543, que la Tierra gira alrededor del Sol?',
    options: ['Nicolás Copérnico', 'Galileo Galilei', 'Isaac Newton', 'Aristóteles'], answer: 0,
    explain: 'Copérnico lo publicó el año en que murió. Galileo, setenta años después, encontró pruebas con el telescopio.' }),
  r({ id: 'ga_he_2', concept: 'heliocentrismo', kind: 'vf', prompt: 'Las fases de Venus (llena, media, creciente) fueron una prueba de que Venus gira alrededor del Sol.', answer: true,
    explain: 'Verdadero: en el modelo con la Tierra al centro, Venus nunca podría verse lleno. Galileo lo vio lleno, y chiquito, por estar del otro lado del Sol.' }),
  r({ id: 'ga_he_3', concept: 'heliocentrismo', kind: 'ordenar', prompt: 'Ordena de más cerca a más lejos del Sol.', level: 2,
    steps: ['Mercurio', 'Venus', 'La Tierra', 'Marte', 'Júpiter'],
    explain: 'Júpiter es el quinto planeta y el más grande. Desde la Tierra se ve como una estrella muy brillante que no titila.' }),
  // Todo cae igual
  r({ id: 'ga_cl_1', concept: 'caida_libre', kind: 'opcion', prompt: 'Sin aire, sueltas una pluma y un martillo a la vez. ¿Qué pasa?',
    options: ['Llegan juntos al suelo', 'El martillo llega primero', 'La pluma llega primero', 'La pluma flota'], answer: 0,
    explain: 'Sin aire que la frene, la pluma cae igual que el martillo. Un astronauta lo probó en la Luna en 1971.' }),
  r({ id: 'ga_cl_2', concept: 'caida_libre', kind: 'vf', prompt: 'Una piedra que cae va cada vez más rápido.', answer: true,
    explain: 'Verdadero: cae acelerando. Galileo lo midió con bolas en planos inclinados, porque en caída libre todo pasaba demasiado rápido para sus relojes de agua.' }),
  r({ id: 'ga_cl_3', concept: 'caida_libre', kind: 'opcion', prompt: 'Una bola rueda por la rampa de Galileo: en el primer segundo avanza 1 palmo, en el segundo 3. ¿Cuánto en el tercero?', level: 3,
    options: ['5 palmos', '3 palmos', '4 palmos', '9 palmos'], answer: 0,
    explain: 'Los números impares: 1, 3, 5, 7… Cada segundo avanza más que el anterior porque va acelerando.' }),
  // Medir y comprobar
  r({ id: 'ga_me_1', concept: 'metodo_experimental', kind: 'opcion', prompt: '¿Qué hacía Galileo antes de aceptar una idea?',
    options: ['La ponía a prueba con experimentos y mediciones', 'Preguntaba qué decía Aristóteles', 'Votaba con sus alumnos', 'La aceptaba si era bonita'], answer: 0,
    explain: 'Medir y comprobar, y escribirlo para que otros lo repitan: así trabaja la ciencia hasta hoy.' }),
  r({ id: 'ga_me_2', concept: 'metodo_experimental', kind: 'ordenar', prompt: 'Ordena los pasos de un experimento.', level: 2,
    steps: ['Hacerse una pregunta', 'Proponer una respuesta posible', 'Diseñar una prueba y medir', 'Ver si los datos le dan la razón', 'Contarlo para que otros lo repitan'],
    explain: 'Si los datos no le dan la razón a la idea, se cambia la idea, no los datos.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'palazzo_bo', field: 'ciencia', name: 'El Palazzo del Bo', where: 'Padua, Italia, 1592-1610',
    text: 'La sede de la Universidad de Padua, una de las más antiguas del mundo. Galileo enseñó ahí 18 años, que llamó «los mejores de mi vida». Todavía se conserva la cátedra de madera desde donde daba clases.' },
  { id: 'altana_galileo', field: 'ciencia', name: 'La altana de Galileo', where: 'Padua, Italia, 1609-1610',
    text: 'En Padua y en Venecia, muchas casas tienen una «altana», una terraza de madera sobre el techo. Desde la de su casa en el Borgo dei Vignali, Galileo miraba el cielo de noche con sus telescopios.' },
];

// ----- Padua, 1609: la calle del Bo con sus pórticos, el canal y sus puentes, la universidad al oeste, la casa de
// Galileo con su huerto al este, la plaza al sur y las murallas alrededor -----
const padua: MapDef = {
  id: 'padua', name: 'Padua, 1609',
  rows: [
    '##############################################',
    '#....,..,.,.........ww..,.......,.,,,.,...,..#',
    '#..T...,,.....,.T...ww.,.T....,.,,.,.T,,,.,..#',
    '#..,....,,...,,..,.,ww....,..............,,T.#',
    '#..ZZZZZZZZZZ...,...ww,....T..ZZZZZ.,..T..,,.#',
    '#..ZZZZZZZZZZ.ZZZZ..ww.,.,,.,.ZZZZZ.,........#',
    '#..ZZZZZZZZZZ.ZZZZ,.ww..,T.,..ZZZZZ.,...,T.,.#',
    '#..ZZZZZZZZZZ,ZZZZT.ww,,..,...ZZZZZ...T,..,,,#',
    '#..ZZZZZZZZZZ.ZZZZ..ww.....T..,,p..,,.......,#',
    '#.......,.....,.,.,,ww.........,p.,.....,....#',
    '#pppppppppppppppppppbbppppppppppppppppppppppp#',
    '#pppppppppppppppppppbbppppppppppppppppppppppp#',
    '#.p........,,.....p,ww.p.....,.....,.,.....p.#',
    '#.pZZZZZZZZZZZZ,..p.ww.pZZZZZZZZZZZZZZZZ.,,p.#',
    '#,pZZZZZZZZZZZZ...p.ww.pZZZZZZZZZZZZZZZZ...p.#',
    '#,pZZZZZZZZZZZZ...p.ww.pZZZZZZZZZZZZZZZZ...p.#',
    '#.pZZZZZZZZZZZZ...p.ww.pZZZZZZZZZZZZZZZZ...p.#',
    '#.pZZZZZZZZZZZZ,..p.ww.pZZZZZZZZ....ZZZZ...p.#',
    '#.pZZZZZZZZZZZZ...p.ww.pZZZZZZZZ....ZZZZ.,.p.#',
    '#.pZZZZZZZZZZZZ,..p,ww.pZZZZZZZZ.,..ZZZZ...p,#',
    '#.p...,...,...,,..p,ww.p.,.....,....,...,..p.#',
    '#pppppppppppppppppppbbppppppppppppppppppppppp#',
    '#.,..,...,......,,,.ww,.,.......,..........,.#',
    '#...TfffffffffffT,,.ww......,..,,.T...,......#',
    '#.,..fffffffffff.,..ww..,.T....,.,...........#',
    '#..,.fffffffffff....ww......,.,,,..,,,T...,..#',
    '#.,..fffffffffff,,..ww,.......T.,........,.,,#',
    '#.,.TfffffffffffT.,.ww.....,T,............T.,#',
    '#.,...,...,...,,...,ww..,.,.....,.,..,......,#',
    '##############################################'
  ],
  spawn: [2, 11],
  structures: [
    { kind: 'universidad_bo', x: 3, z: 4, w: 10, d: 5 },
    { kind: 'casa_padua', x: 14, z: 5, w: 4, d: 4, color: '#d8a868' },
    { kind: 'casa_padua', x: 3, z: 13, w: 4, d: 4, rot: 2, color: '#e0b070' },
    { kind: 'casa_padua', x: 7, z: 13, w: 4, d: 4, rot: 2, color: '#d88a6a' },
    { kind: 'casa_padua', x: 11, z: 13, w: 4, d: 4, rot: 2, color: '#e8c890' },
    { kind: 'casa_padua', x: 24, z: 13, w: 4, d: 4, rot: 2, color: '#c8785a' },
    { kind: 'casa_padua', x: 28, z: 13, w: 4, d: 4, rot: 2, color: '#e0a880' },
    { kind: 'casa_padua', x: 32, z: 13, w: 4, d: 4, rot: 2, color: '#d8b878' },
    { kind: 'casa_padua', x: 36, z: 13, w: 4, d: 4, rot: 2, color: '#e0b070' },
    { kind: 'casa_padua', x: 3, z: 17, w: 4, d: 3, color: '#d88a6a' },
    { kind: 'casa_padua', x: 7, z: 17, w: 4, d: 3, color: '#e8c890' },
    { kind: 'casa_padua', x: 11, z: 17, w: 4, d: 3, color: '#c8785a' },
    { kind: 'casa_padua', x: 24, z: 17, w: 4, d: 3, color: '#e0a880' },
    { kind: 'casa_padua', x: 28, z: 17, w: 4, d: 3, color: '#d8b878' },
    { kind: 'casa_padua', x: 36, z: 17, w: 4, d: 3, color: '#e0b070' },
    { kind: 'casa_galileo', x: 30, z: 4, w: 5, d: 4 },  ],
  theme: {
    sky: '#a8c8ec', fog: '#e0e4ea', fogDensity: 0.01, ambient: '#c8b8a0', sun: '#fff0d8',
    tiles: { '.': '#8ab860', ',': '#98c26c', p: '#b8a890', f: '#c8b8a0', w: '#5a9a8a', b: '#a8988a', '#': '#b89a7a' },
    props: { tree: '#4a7a3a', trunk: '#5a4a3a', rock: '#a89a88', building: '#e0b070', roof: '#a8562e' },
  },
  places: [
    { id: 'via_bo', name: 'La calle del Bo', text: 'Una calle con pórticos a los dos lados: en Padua se puede cruzar la ciudad sin mojarse cuando llueve.', x: 12, z: 11, r: 6 },
    { id: 'bo', name: 'El Palazzo del Bo', text: 'La Universidad de Padua. Por sus galerías pasan estudiantes de toda Europa.', x: 8, z: 9, r: 3 },
    { id: 'vignali', name: 'El Borgo dei Vignali', text: 'La casa de Galileo, con su huerto de vides y frutales. Arriba, sobre el techo, se ve la altana.', x: 32, z: 7, r: 5 },
    { id: 'plaza', name: 'La plaza', text: 'Una plaza empedrada con un mercado de verduras. Alguien armó una esfera de anillos de bronce para discutir cómo es el universo.', x: 10, z: 25, r: 5 },
  ],
  wanderers: [
    { unit: 'cremonini', lines: ['¿Mirar por ese tubo? No, gracias: me da dolor de cabeza. Además, Aristóteles ya explicó cómo es el cielo.', 'Galileo es mi amigo, pero se equivoca. Los cielos son perfectos e inmutables. Lo dicen los libros.', 'Esas lunitas que ruedan por la calle deben ser un defecto de las lentes. Seguro.'] },
    { unit: 'estudiante_padua', lines: ['Vine desde Polonia a estudiar aquí. Las clases del profesor Galileo están siempre llenas.', 'Dice que la Luna tiene montañas. ¡Montañas! Esta noche quiero mirar yo también.', 'Desde que llegó la luz morada, las lentes del taller ven todo borroso y unas lunas andan sueltas por la calle.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_mazzoleni', x: 33, z: 9, unit: 'mazzoleni', facing: Math.PI,
      talks: [
        { if: { notFlag: 'mazzoleni_hablo' }, lines: [
          { who: 'mazzoleni', text: '¡Cuidado con esa lente, que se escapó sin pulir! …Ah, perdón. Buenos días. ¿Viene a comprar un compás?' },
          { who: 'mazzoleni', text: 'Marcantonio Mazzoleni, artesano. Vivo aquí con mi familia y le hago los instrumentos al profesor. Ahora pulimos lentes día y noche.' },
          { who: 'mazzoleni', text: 'Desde que llegó esa luz morada, las lentes ven borroso y unas lunitas ruedan por la calle. El profesor está en el huerto, mirando el cielo aunque sea de día.' },
        ], actions: [{ codex: 'lugar:altana_galileo' }, { flag: 'mazzoleni_hablo' }] },
        { if: { flag: 'galileo_final' }, lines: [{ who: 'mazzoleni', text: 'Ya pedimos lentes nuevas a Venecia. El profesor quiere uno de treinta aumentos.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'mazzoleni', text: 'Siéntese en el banco del taller. Le traigo agua del pozo.' }], actions: [{ heal: true }, { toast: 'Mazzoleni te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_galileo', x: 27, z: 6, unit: 'galileo_1609', facing: 0,
      talks: [
        { if: { notFlag: 'galileo_hablo' }, lines: [
          { who: 'galileo_1609', text: '¿Ves ese punto brillante, allá, que no titila? Es Júpiter. Anoche tenía tres estrellitas al lado, en línea. Hoy cambiaron de lado.' },
          { who: 'yo', text: '¿Las estrellas se movieron?' },
          { who: 'galileo_1609', text: 'Las estrellas no se mueven así. Creo que son lunas que dan vueltas alrededor de Júpiter. Y si Júpiter tiene sus propias lunas… no todo gira alrededor de la Tierra.' },
          { who: 'galileo_1609', text: 'La Entropía quiere que nadie mire, que todos repitan lo que dicen los libros. Pero el cielo está ahí para quien quiera mirarlo.' },
          { who: 'galileo_1609', text: 'Toma, mira por mi telescopio. Y ayúdame con tres pruebas: las lentes del taller, la rampa de la universidad y la esfera de la plaza.' },
        ], actions: [{ learn: 'carta_telescopio' }, { codex: 'concepto:telescopio' }, { codex: 'celebre:galileo' }, { flag: 'galileo_hablo' }, { toast: 'Nueva carta: Telescopio ×20 (acierta a los blancos)' }] },
        { if: { all: [{ flag: 'galileo_libre' }, { notFlag: 'galileo_final' }] }, lines: [
          { who: 'galileo_1609', text: 'Las lunas volvieron a su lugar, y las lentes ven claro otra vez.' },
          { who: 'galileo_1609', text: 'Lo que vi me va a traer problemas: muchos no quieren que la Tierra se mueva. Pero lo que se mide no cambia porque a alguien no le guste.' },
          { who: 'galileo_1609', text: 'Toma mi librito. Lo escribí para que cualquiera pueda apuntar al cielo y comprobarlo.' },
        ], actions: [{ give: 'sidereus_nuncius' }, { give: 'higos_secos', qty: 2 }, { codex: 'concepto:metodo_experimental' }, { flag: 'galileo_final' }] },
        { if: { all: [{ flagsCount: ['exp_lentes', 'exp_rampa', 'exp_esfera'], min: 3 }, { notFlag: 'exp_lunas' }] }, lines: [
          { who: 'galileo_1609', text: 'Tres pruebas listas. Falta mi cuaderno de observaciones: la Entropía borró dónde estarán las lunas mañana.' },
          { who: 'galileo_1609', text: 'Cada luna repite su camino cada vuelta. Mira qué hizo hace una vuelta y sabrás qué hará.' },
        ] },
        { if: { flag: 'exp_lunas' }, lines: [{ who: 'galileo_1609', text: 'El eco subió a la altana, junto a mi telescopio. Si se vuelve un planeta, cuenta sus lunas. Y si llama al Sol, no lo mires de frente.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'galileo_1609', text: 'Descansa en el huerto. De noche no se duerme: se mira.' }], actions: [{ heal: true }, { toast: 'Galileo te cura' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_lentes', x: 29, z: 9, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_lentes' }, lines: [{ who: 'narrador', text: 'El banco del taller: lentes a medio pulir, tubos de cartón forrados en cuero y una nota de Galileo: «Dos lentes, a la distancia justa».' }],
          actions: [{ reto: { concepts: ['telescopio'], count: 2, pass: 2, title: 'Las lentes del taller' }, onPass: [{ flag: 'exp_lentes' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'La imagen sigue borrosa. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Por el tubo, el campanario del otro lado de la ciudad se ve como si estuviera al lado.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_rampa', x: 8, z: 9, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_rampa' }, lines: [{ who: 'narrador', text: 'Frente a la universidad, una rampa de madera con campanitas y un reloj de agua. Bolas de distinto peso esperan para rodar. Una nota: «¿Cuál llega primero?».' }],
          actions: [{ reto: { concepts: ['caida_libre', 'metodo_experimental'], count: 2, pass: 2, title: 'La rampa de Galileo' }, onPass: [{ flag: 'exp_rampa' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'Las bolas ruedan torcidas. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Tin… tin.. tin. tin. Las campanitas suenan cada vez más seguido: la bola acelera.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_esfera', x: 10, z: 25, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_esfera' }, lines: [{ who: 'narrador', text: 'Una esfera de anillos de bronce: en el centro, la Tierra. Alguien le pegó un papelito al Sol: «¿Y si el centro fuera yo?».' }],
          actions: [{ reto: { concepts: ['heliocentrismo'], count: 2, pass: 2, title: 'La esfera de la plaza' }, onPass: [{ flag: 'exp_esfera' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'Los anillos se traban. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Ahora el Sol está en el centro de la esfera, y la Tierra gira con los demás.' }] },
      ],
    },
    {
      kind: 'sign', id: 'cuaderno_lunas', x: 35, z: 9, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_lentes', 'exp_rampa', 'exp_esfera'], min: 3 }, { notFlag: 'exp_lunas' }] },
          lines: [{ who: 'narrador', text: 'El cuaderno de observaciones de Galileo: noche por noche, Júpiter y sus puntitos. La Entropía borró las noches que faltan. Para subir a la altana, hay que completarlas.' }],
          actions: [{ minijuego: { tipo: 'lunas', concepts: ['lunas_jupiter'], title: 'El cuaderno de Galileo' },
            onWin: [{ flag: 'exp_lunas' }, { give: 'higos_secos' }, { toast: '¡Lunas predichas! La escalera a la altana se abre' }], onLose: [{ toast: 'Cada luna repite su camino. Mira una vuelta atrás y vuelve a probar.' }] }] },
        { if: { flag: 'exp_lunas' }, lines: [{ who: 'narrador', text: 'El cuaderno de observaciones. ¿Predecir otra noche?' }],
          actions: [{ minijuego: { tipo: 'lunas', concepts: ['lunas_jupiter'], title: 'Otra noche' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Un cuaderno lleno de puntitos junto a un círculo. Galileo quiere primero sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_orto', x: 42, z: 2, items: [{ id: 'higos_secos', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_orto' },
    { kind: 'chest', id: 'cofre_patio', x: 33, z: 18, items: [{ id: 'higos_secos' }], coins: 20 },
    { kind: 'enemy', id: 'lentes_norte', x: 10, z: 2, group: ['lente_empanada', 'luna_suelta'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'lunas_huerto', x: 40, z: 8, group: ['luna_suelta', 'luna_suelta'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'lentes_canal', x: 30, z: 24, group: ['lente_empanada', 'lente_empanada'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'lunas_plaza', x: 38, z: 22, group: ['luna_suelta', 'luna_suelta', 'luna_suelta'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_portico', x: 26, z: 20, group: ['luna_suelta', 'luna_suelta', 'lente_empanada'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'guardia_bo', x: 6, z: 20, group: ['lente_empanada', 'luna_suelta', 'luna_suelta'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'puerta_altana', x: 32, z: 8, zone: 'altana', to: [10, 17], label: 'Subir a la altana',
      lockedUnless: { flag: 'exp_lunas' }, locked: 'La escalera a la altana está trabada con lentes rotas. Galileo dijo que primero hicieras sus pruebas.',
    },
    { kind: 'exit', id: 'salida_archivo_ga', x: 1, z: 10, field: 'archivo', zone: 'vestibulo', to: [12, 12], label: 'Volver al Archivo' },
  ],
};

// ----- La altana (arena): la terraza de madera sobre la casa, de noche, con el gran telescopio -----
const altana: MapDef = {
  id: 'altana', name: 'La altana de Galileo', music: 'combate',
  rows: [
    '#####################',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#ffffffffZZZZZffffff#',
    '#ffffffffZZZZZffffff#',
    '#ffffffffZZZffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#####################'
  ],
  spawn: [10, 17],
  structures: [{ kind: 'telescopio', x: 9, z: 4, w: 3, d: 3 }],
  theme: {
    sky: '#0a0e24', fog: '#141a38', fogDensity: 0.016, ambient: '#7a84b8', sun: '#e0e8ff',
    tiles: { f: '#8a6a4a', '#': '#6a4a2a', Z: '#6a4a2a' },
    props: { tree: '#4a8a3a', trunk: '#6a4a2a', rock: '#a8a090', building: '#e0b070', roof: '#a8562e' },
  },
  places: [{ id: 'altana', name: 'La altana', text: 'La terraza de madera sobre los techos de Padua. Arriba, Júpiter brilla más que ninguna estrella.', x: 10, z: 12, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_galileo', x: 10, z: 9, group: ['eco_galileo_1609'], level: 5, boss: true,
      intro: [
        { who: 'eco_galileo_1609', text: 'El cielo es mío. Solo yo miro, y los demás creen lo que yo diga.' },
        { who: 'yo', text: 'Galileo publicó lo que vio para que todos pudieran comprobarlo.' },
        { who: 'eco_galileo_1609', text: '¿Comprobar? ¡Que obedezcan! ¡Todo gira alrededor de mí!' },
        { who: 'galileo_1609', text: '(Desde la escalera) ¡Si se vuelve Júpiter, cuenta sus lunas! Y si llama al Sol, muévete: no lo mires de frente.' },
      ],
      onWin: [{ flag: 'galileo_libre' }, { celebre: 'galileo' }, { fichas: 2 }, { give: 'telescopio_galileo' }, { toast: '¡El eco se calma: Galileo queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_galileo_libre', x: 10, z: 13, unit: 'c_galileo', if: { flag: 'galileo_libre' },
      talks: [
        { if: { notFlag: 'galileo_libre_hablo' }, lines: [
          { who: 'c_galileo', text: 'Gracias. La Entropía quería un cielo que nadie pudiera mirar. Pero el cielo es de todos.' },
          { who: 'c_galileo', text: 'Mira siempre por ti mismo, mide y anota. Y si los datos dicen otra cosa que los libros, cree en los datos.' },
          { who: 'c_galileo', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'galileo_libre_hablo' }] },
        { lines: [{ who: 'c_galileo', text: 'Y sin embargo, se mueve.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_altana', x: 10, z: 18, zone: 'padua', to: [32, 9], label: 'Bajar de la altana', lockedUnless: { flag: 'galileo_libre' }, locked: 'Las lunas sueltas tapan la escalera: no te dejan bajar.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'ciencia_galileo', name: 'Ciencia: el cielo de Galileo', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz dorada hacia Padua, 1609', done: { flag: 'zona:padua' }, target: 'portal_galileo', zone: 'vestibulo' },
      { text: 'Habla con Mazzoleni junto a la casa de Galileo', done: { flag: 'mazzoleni_hablo' }, target: 'npc_mazzoleni', zone: 'padua' },
      { text: 'Encuentra a Galileo en su huerto', done: { flag: 'galileo_hablo' }, target: 'npc_galileo', zone: 'padua' },
      { text: 'Haz las tres pruebas: las lentes, la rampa y la esfera', done: { flagsCount: ['exp_lentes', 'exp_rampa', 'exp_esfera'], min: 3 } },
      { text: 'Completa el cuaderno de las lunas de Júpiter', done: { flag: 'exp_lunas' }, target: 'cuaderno_lunas', zone: 'padua' },
      { text: 'Vence al eco de Galileo en la altana', done: { flag: 'galileo_libre' }, target: 'puerta_altana', zone: 'padua' },
      { text: 'Habla con Galileo, ya libre', done: { flag: 'galileo_libre_hablo' }, target: 'npc_galileo_libre', zone: 'altana' },
      { text: 'Vuelve con Galileo en el huerto', done: { flag: 'galileo_final' }, target: 'npc_galileo', zone: 'padua' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_galileo' }, { toast: 'Época completa: Padua, 1609. Galileo se une a tus célebres.' }],
  },
  {
    id: 'huerto_escondido', name: 'Entre las vides', startIf: { flag: 'mazzoleni_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido al fondo del huerto de Galileo, junto a la muralla', done: { flag: 'secreto_orto' } }],
    reward: [{ coins: 20 }],
  },
];

export const GALILEO = { units, abilities, items, maps: [padua, altana], concepts, challenges, celebrities: [], landmarks, quests };
