// Historia, época 2: Giza, hacia 2560 a. C. Es el final del reinado de Keops (Jufu), en la cuarta dinastía del Reino
// Antiguo de Egipto. Su visir Hemiunu, «jefe de todas las obras del rey», dirige la Gran Pirámide, que ya pasa la
// mitad de su altura: dos millones de bloques, unos veinte años de obra. Al este quedan el templo, la calzada, las
// pirámides de las reinas y el puerto en el borde del Nilo; al sur, la cantera y el pueblo de los constructores, con
// sus panaderías, tras el Muro del Cuervo. Los que construyen no son esclavos: son cuadrillas pagadas con pan,
// cerveza y carne. Por el río llega la caliza blanca de Tura, en barcos que anota el inspector Merer en su diario. La
// Esfinge todavía no existe (la tallará, probablemente, el hijo de Keops). La Entropía soltó aquí al eco de Hemiunu,
// que quiere una obra que nunca cuadre: los bloques se escapan de sus trineos y el viento del desierto se lleva las
// cuentas. Hay tres pruebas (la cantera, el río y las estrellas), el minijuego El seked y el eco en la cima de la
// pirámide, donde se transforma en el piramidión de oro e invoca la Gran Pirámide. Rigor: escolar.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Hemiunu)
  { id: 'carta_seked', name: 'Cara de la pirámide', icon: 'lanza', field: 'historia', description: 'La cara de la pirámide baja recta, con su pendiente justa, y golpea todo lo que hay en la línea. En el QTE, suelta en el punto exacto.', element: 'ingenio', kind: 'attack', shape: 'line', range: 5, power: 7, cost: 3, cooldown: 2, fx: 'beam', qte: 'cargar', color: '#3ab0a0', concept: 'seked' },
  // Enemigos
  { id: 'trineo_suelto', name: 'Trineo suelto', field: 'historia', description: 'Se lanza cuesta abajo sobre su trineo, en línea recta.', element: 'fisico', kind: 'attack', shape: 'line', range: 3, power: 6, cost: 2, cooldown: 2, fx: 'slash', color: '#d8c8a0', status: [{ id: 'aturdido', turns: 1, chance: 0.25 }] },
  { id: 'arena_khamsin', name: 'Arena del khamsin', field: 'historia', description: 'Un soplo del viento caliente del desierto: arena en los ojos.', element: 'caos', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#e0c080', status: [{ id: 'confundido', turns: 1, chance: 0.3 }] },
];

const items: ItemDef[] = [
  { id: 'diario_merer', name: 'Una hoja del diario de Merer', field: 'historia', kind: 'reliquia', rarity: 'historico', color: '#efe2b8', perks: { xp: 0.08, coins: 0.06 },
    description: 'Un papiro con columnas de signos: días, bloques y viajes por el río.',
    lore: 'Merer era inspector de una cuadrilla de unos cuarenta hombres. Llevaba en barco la caliza de Tura hasta Giza y anotaba cada día de trabajo. Sus papiros aparecieron en 2013 en Wadi al-Jarf, un puerto del mar Rojo: son los papiros escritos más antiguos que se conocen.' },
  { id: 'pan_bedja', name: 'Pan de molde', field: 'historia', kind: 'consumible', description: 'Un pan cocido en un molde de barro con forma de campana, como los que comían los constructores. Recupera 25 de vida.', heal: 25, color: '#c8904a' },
];

const HEMIUNU_MODEL: UnitDef['model'] = { skin: '#a87050', body: '#f4f0e4', legs: '#a87050', accent: '#3ab0a0', hair: { style: 'bob', color: '#14100c' }, top: 'dhoti', accessories: ['collar'], accessoryColor: '#3ab0a0', boots: '#c8a868', build: 'broad', mouth: 'serious', brow: 'thick', gear: { main: { shape: 'staff', color: '#3a2a1a' }, off: { shape: 'scroll', color: '#efe2b8' } } };

const units: UnitDef[] = [
  {
    id: 'hemiunu_2560', name: 'Hemiunu', title: 'Visir de Keops, jefe de todas las obras del rey', field: 'historia',
    model: HEMIUNU_MODEL,
    stats: { hp: 30, atk: 5, def: 5, mov: 3, spd: 4, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Nieto del rey Snefru, que hizo varias pirámides, y sobrino de Keops. Es visir y dirige la obra más grande del mundo: lleva las cuentas de la piedra, del pan, de los barcos y de la gente.',
  },
  {
    id: 'merer', name: 'Merer', title: 'Inspector de los barcos de Tura', field: 'historia',
    model: { skin: '#a87050', body: '#f0ece0', legs: '#a87050', accent: '#3a6ab8', hair: { style: 'buzz', color: '#14100c' }, top: 'dhoti', boots: '#c8a868', mouth: 'smile', build: 'slim', gear: { main: { shape: 'scroll', color: '#efe2b8' } } },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Manda una cuadrilla de unos cuarenta hombres. Cruza el Nilo con la caliza blanca de las canteras de Tura y lo anota todo en su diario: el día, la carga y dónde durmieron.',
  },
  {
    id: 'panadera_giza', name: 'Panadera del pueblo', title: 'Hace el pan de los constructores', field: 'historia',
    model: { skin: '#a87050', body: '#f0ece0', legs: '#a87050', accent: '#c8402a', hair: { style: 'long', color: '#14100c' }, top: 'dress', accessories: ['headband'], accessoryColor: '#3ab0a0', lashes: true, mouth: 'smile' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Cuece pan en moldes de barro con forma de campana y prepara cerveza espesa de cebada. De eso comen, y con eso cobran, los que levantan la pirámide.',
  },
  {
    id: 'jefe_cuadrilla', name: 'Jefe de cuadrilla', title: 'De los «Amigos de Keops»', field: 'historia',
    model: { skin: '#9a6040', body: '#f0ece0', legs: '#9a6040', accent: '#c8402a', hair: { style: 'buzz', color: '#14100c' }, top: 'dhoti', accessories: ['headband'], accessoryColor: '#c8402a', boots: '#c8a868', mouth: 'smirk', build: 'broad', gear: { main: { shape: 'hammer', color: '#6a5a4a' } } },
    stats: { hp: 24, atk: 5, def: 4, mov: 3, spd: 4, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Las cuadrillas tenían nombre y lo pintaban en ocre rojo en los bloques, como «Amigos de Keops». La suya compite con las otras por ver quién arrastra más.',
  },
  {
    id: 'bloque_desbocado', name: 'Bloque desbocado', title: 'Se soltó de su cuadrilla', field: 'historia',
    model: { shape: 'monster', monster: 'bloque', skin: '#d8c8a0', body: '#d8c8a0', accent: '#8a3aff', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['trineo_suelto'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5, drops: [{ item: 'pan_bedja', chance: 0.2 }],
    bio: 'Un bloque de caliza de dos toneladas y media, todavía atado a su trineo. La Entropía le cortó las cuerdas y ahora baja solo por las rampas.',
    lesson: 'Los bloques se arrastraban en trineos de madera. Mojar la arena delante del trineo la vuelve firme, y así hace falta mucha menos fuerza: una pintura egipcia muestra a un hombre echando agua frente a un trineo que lleva una estatua enorme.',
  },
  {
    id: 'torbellino_arena', name: 'Torbellino de arena', title: 'Un remolino del khamsin', field: 'historia',
    model: { shape: 'monster', monster: 'torbellino', skin: '#e0c080', body: '#e0c080', accent: '#8a3aff', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 14, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['arena_khamsin'], kind: 'tirador',
    xp: 15, coins: 5,
    bio: 'El khamsin es el viento caliente que sopla del desierto en primavera. Este remolino se llevó un papiro con las cuentas de la obra y no lo suelta.',
    lesson: 'Una obra así se sostiene con cuentas: cuántos bloques, cuánto pan, cuántos barcos, cuánta gente. Los escribas lo anotaban todo en papiros, y por eso hoy sabemos cómo trabajaban.',
  },
  {
    id: 'eco_hemiunu_2560', name: 'El eco de Hemiunu', title: 'La obra que nunca cuadra', field: 'historia',
    model: { ...HEMIUNU_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', accent: '#8a3aff', accessoryColor: '#8a3aff', gear: { main: { shape: 'staff', color: '#c23cff' }, off: { shape: 'scroll', color: '#c8b0e8' } }, scale: 1.15 },
    stats: { hp: 74, atk: 7, def: 4, mov: 3, spd: 5, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['codo_real', 'trineo_suelto', 'arena_khamsin'],
    special: { name: 'Rumbos torcidos', shout: '¡Que ningún lado apunte a ninguna parte!', color: '#e8c040', every: 13, steps: [
      { kind: 'summon', ids: ['torbellino_arena'] }, { kind: 'zones', at: 0.4, pattern: 'cruz', power: 5, color: '#e8c040' } ] },
    boss: true, xp: 115, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El piramidión de oro', text: 'El eco levanta la vara y la punta de la pirámide se suelta de su trineo: un piramidión de oro, más grande que una casa, flota sobre la obra con un ojo que todo lo mide.', minijuego: 'seked',
        arena: { sky: '#5a2a3a', fog: '#7a4a4a', light: '#ffd890' },
        model: { shape: 'monster', monster: 'piramidion', body: '#ece2c8', accent: '#e8c040', eyes: '#c23cff', scale: 1.4 },
        summon: ['bloque_desbocado', 'torbellino_arena'] },
      { atHp: 0.3, name: 'La Gran Pirámide', text: 'El piramidión se clava en la cima y la pirámide entera crece bajo tus pies, hilada por hilada, hacia el Sol.', haste: 1.15, special: INVOCACIONES.hemiunu,
        hazard: { name: 'Bloques por la rampa', every: 4, count: 3, power: 5, color: '#d8c8a0', status: [{ id: 'aturdido', turns: 1, chance: 0.2 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Hemiunu. Quiere una obra que nunca cuadre: lados que no apuntan a ningún rumbo, bloques que no encajan y cuentas que se lleva el viento.',
    lesson: 'La Gran Pirámide no la levantó un genio solo: la sostuvieron las cuentas de los escribas, el pan de las panaderas, los barcos de Merer y miles de trabajadores en cuadrillas. Una obra grande es muchas medidas pequeñas bien hechas.',
    exam: ['seked', 'vida_hemiunu'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'seked', field: 'historia', name: 'El seked', topic: 'hemiunu', ability: 'carta_seked',
    summary: 'Los egipcios no medían ángulos: para la pendiente de una pirámide usaban el seked, cuántos palmos se adelanta la cara por cada codo que sube. El codo real medía unos 52 centímetros y tenía 7 palmos (y cada palmo, 4 dedos). Si la base mide B codos y el alto A codos, desde el borde hasta el centro hay B/2 codos, así que la cara avanza B/2 codos mientras sube A: el seked es (B/2 × 7) ÷ A palmos. Un seked más grande es una cara más tendida; uno más chico, más empinada. Con el mismo seked en las cuatro caras y en cada hilada, la punta cae justo en el centro. El papiro Rhind, copiado por un escriba llamado Ahmes, trae problemas de seked para aprender.',
    example: ['La Gran Pirámide: 440 codos de base y 280 de alto. Media base, 220; 220 × 7 ÷ 280 = 5 ½ palmos.', 'Con un seked de 7 palmos la cara avanza un codo por cada codo que sube: es la mitad de un cuadrado.'] },
  { id: 'nilo', field: 'historia', name: 'El Nilo y sus barcos', topic: 'hemiunu',
    summary: 'Egipto es un río en medio del desierto. Cada verano el Nilo crecía e inundaba los campos (la estación de Akhet) y dejaba un barro negro y fértil; después se sembraba (Peret) y se cosechaba (Shemu). Durante la crecida, el agua llegaba casi hasta Giza por canales y un puerto, y los barcos traían la caliza blanca de Tura, del otro lado del río, y el granito rojo de Asuán, a unos 800 kilómetros al sur. El inspector Merer anotó en su diario esos viajes: son los papiros escritos más antiguos que se conocen.',
    example: ['Los egipcios llamaban a su tierra Kemet, «la tierra negra», por el barro del Nilo.', 'Los bloques de granito de la Cámara del Rey pesan decenas de toneladas y vinieron de Asuán por el río.'] },
  { id: 'constructores', field: 'historia', name: 'Los que construyeron', topic: 'hemiunu',
    summary: 'La Gran Pirámide no la hicieron esclavos. La hicieron miles de trabajadores organizados en cuadrillas con nombre, como los «Amigos de Keops»: canteros, albañiles y arrastradores, y además campesinos que venían por turnos. Vivían en un pueblo al sur, con panaderías y cervecerías; comían pan, cerveza, pescado y carne, y si se lastimaban los curaban (se han encontrado huesos rotos que soldaron bien). Los que morían se enterraban junto a la pirámide, con honores. Cortaban la piedra con cinceles de cobre y mazos de piedra dura, y la arrastraban en trineos sobre arena mojada y por rampas.',
    example: ['En los bloques se encuentran pintados con ocre los nombres de las cuadrillas.', 'Un muro de piedra de unos 200 metros, el Muro del Cuervo, separaba el pueblo de los constructores de la necrópolis.'] },
  { id: 'rumbos', field: 'historia', name: 'Las estrellas y los rumbos', topic: 'hemiunu',
    summary: 'Los cuatro lados de la Gran Pirámide miran a los cuatro puntos cardinales, norte, sur, este y oeste, con un error menor que una décima de grado, y su base es casi un cuadrado perfecto. Para lograrlo miraban el cielo: alrededor del norte giran estrellas que nunca se ponen, «las imperecederas», y siguiéndolas con una plomada se puede encontrar el norte. Para que la base quedara plana pudieron usar zanjas con agua, que siempre queda a nivel. Los egipcios creían que el alma del rey subía a esas estrellas del norte.',
    example: ['Un pozo estrecho sale de la Cámara del Rey hacia el norte, en dirección a esas estrellas.', 'Hoy, para encontrar el norte de noche, se busca la estrella polar; en tiempos de Keops no había una estrella justo en el polo.'] },
  { id: 'vida_hemiunu', field: 'historia', name: 'Hemiunu y la Gran Pirámide', topic: 'hemiunu',
    summary: 'Keops (Jufu) reinó hacia 2589-2566 a. C., en el Reino Antiguo. Su visir Hemiunu, nieto del rey Snefru y sobrino de Keops, era el «jefe de todas las obras del rey», y se le atribuye la Gran Pirámide de Giza, la tumba del rey. Tenía unos 146 metros de alto, unos 2,3 millones de bloques y tardó unos veinte años. Adentro hay pasillos, la Gran Galería y la Cámara del Rey, de granito rojo. Estaba forrada de caliza blanca pulida que brillaba al sol; siglos después se la llevaron para construir El Cairo. Fue la construcción más alta del mundo durante casi 4000 años y es la única de las Siete Maravillas del mundo antiguo que sigue en pie. La tumba de Hemiunu es una mastaba al oeste de la pirámide.',
    example: ['El hijo de Keops, Kefrén, hizo la segunda pirámide de Giza y, probablemente, la Esfinge.', 'La estatua de Hemiunu, sentado, se encontró en su tumba y está en un museo de Hildesheim, en Alemania.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'historia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // El seked
  r({ id: 'gi_sk_1', concept: 'seked', kind: 'opcion', prompt: '¿Qué medía el seked?',
    options: ['Cuántos palmos se adelanta la cara por cada codo que sube', 'El peso de cada bloque', 'Cuántos días dura la obra', 'La altura del Nilo'], answer: 0,
    explain: 'Es la pendiente de la cara: avance horizontal, en palmos, por cada codo de subida.' }),
  r({ id: 'gi_sk_2', concept: 'seked', kind: 'vf', prompt: 'Un codo real tiene 7 palmos.', answer: true,
    explain: 'Verdadero: 7 palmos, y cada palmo 4 dedos. Unos 52 centímetros en total.' }),
  r({ id: 'gi_sk_3', concept: 'seked', kind: 'opcion', prompt: 'Si el seked es más grande, la cara de la pirámide es…', level: 2,
    options: ['Más tendida', 'Más empinada', 'Igual', 'Siempre más alta'], answer: 0,
    explain: 'Más palmos de avance por cada codo de subida: la cara se tiende más.' }),
  r({ id: 'gi_ss_1', concept: 'seked', kind: 'seked', prompt: 'Una pirámide de práctica, trazada en la arena. ¿Cuál es su seked?',
    seked: { modo: 'seked', base: 14, alto: 7, que: 'pirámide de práctica' },
    explain: 'Media base: 7 codos. 7 × 7 ÷ 7 = 7 palmos: la cara avanza un codo por cada codo que sube.' }),
  r({ id: 'gi_ss_2', concept: 'seked', kind: 'seked', prompt: 'El dibujo de un aprendiz. ¿Cuántos palmos de seked tiene?',
    seked: { modo: 'seked', base: 20, alto: 14, que: 'el dibujo del aprendiz' },
    explain: 'Media base: 10 codos, que son 70 palmos. 70 ÷ 14 = 5 palmos.' }),
  r({ id: 'gi_ss_3', concept: 'seked', kind: 'seked', prompt: 'La pirámide de una reina. ¿Cuál es su seked?', level: 2,
    seked: { modo: 'seked', base: 96, alto: 56, que: 'pirámide de una reina' },
    explain: 'Media base: 48 codos. 48 × 7 = 336 palmos, y 336 ÷ 56 = 6 palmos.' }),
  r({ id: 'gi_ss_4', concept: 'seked', kind: 'seked', prompt: 'La Gran Pirámide de Keops. ¿Qué seked le dio Hemiunu?', level: 2,
    seked: { modo: 'seked', base: 440, alto: 280, que: 'la Gran Pirámide' },
    explain: 'Media base: 220 codos. 220 × 7 = 1540 palmos, y 1540 ÷ 280 = 5 ½ palmos.' }),
  r({ id: 'gi_sa_1', concept: 'seked', kind: 'seked', prompt: 'Una maqueta con seked de 5 ½ palmos. ¿Qué alto debe tener?',
    seked: { modo: 'alto', base: 22, alto: 14, que: 'la maqueta' },
    explain: 'Alto = media base × 7 ÷ seked = 11 × 7 ÷ 5 ½ = 77 ÷ 5 ½ = 14 codos.' }),
  r({ id: 'gi_sa_2', concept: 'seked', kind: 'seked', prompt: 'Una pirámide con seked de 7 palmos. ¿Cuánto sube?',
    seked: { modo: 'alto', base: 40, alto: 20, que: 'pirámide de práctica' },
    explain: 'Con seked de 7, sube un codo por cada codo que avanza: alto = media base = 20 codos.' }),
  r({ id: 'gi_sa_3', concept: 'seked', kind: 'seked', prompt: 'Una pirámide con la misma pendiente que la de Keops, pero con la mitad de base. ¿Qué alto tiene?', level: 2,
    seked: { modo: 'alto', base: 220, alto: 140, que: 'media Gran Pirámide' },
    explain: 'Media base: 110. 110 × 7 ÷ 5 ½ = 140 codos. Con la misma pendiente, la mitad de base da la mitad de alto.' }),
  r({ id: 'gi_sa_4', concept: 'seked', kind: 'seked', prompt: 'La Gran Pirámide: 440 codos de base y seked de 5 ½. ¿Qué alto tendrá al terminarla?', level: 3,
    seked: { modo: 'alto', base: 440, alto: 280, que: 'la Gran Pirámide' },
    explain: '220 × 7 = 1540 palmos; 1540 ÷ 5 ½ = 280 codos, unos 146 metros.' }),
  r({ id: 'gi_sb_1', concept: 'seked', kind: 'seked', prompt: 'Una pirámide de 12 codos de alto con seked de 7. ¿Cuánto mide su base?',
    seked: { modo: 'base', base: 24, alto: 12, que: 'pirámide de práctica' },
    explain: 'Media base = alto × seked ÷ 7 = 12 × 7 ÷ 7 = 12 codos. La base entera, 24.' }),
  r({ id: 'gi_sb_2', concept: 'seked', kind: 'seked', prompt: 'Una pirámide muy empinada: seked de 3 ½ y 40 codos de alto. ¿Qué base necesita?', level: 2,
    seked: { modo: 'base', base: 40, alto: 40, que: 'pirámide empinada' },
    explain: 'Media base = 40 × 3 ½ ÷ 7 = 20 codos. La base entera, 40: tan ancha como alta.' }),
  r({ id: 'gi_sb_3', concept: 'seked', kind: 'seked', prompt: 'La pirámide de una reina: 28 codos de alto y seked de 6. ¿Cuánto mide la base?', level: 2,
    seked: { modo: 'base', base: 48, alto: 28, que: 'pirámide de una reina' },
    explain: 'Media base = 28 × 6 ÷ 7 = 24 codos. Base: 48.' }),
  r({ id: 'gi_sb_4', concept: 'seked', kind: 'seked', prompt: 'Hemiunu quiere 280 codos de alto con seked de 5 ½. ¿Qué base hay que trazar?', level: 3,
    seked: { modo: 'base', base: 440, alto: 280, que: 'la Gran Pirámide' },
    explain: 'Media base = 280 × 5 ½ ÷ 7 = 1540 ÷ 7 = 220 codos. Base: 440 codos, unos 230 metros por lado.' }),
  // El Nilo
  r({ id: 'gi_ni_1', concept: 'nilo', kind: 'opcion', prompt: '¿Qué pasaba cada verano con el Nilo?',
    options: ['Crecía e inundaba los campos con barro fértil', 'Se secaba por completo', 'Se congelaba', 'Corría al revés'], answer: 0,
    explain: 'Era la estación de Akhet. Al bajar el agua quedaba un barro negro donde se sembraba.' }),
  r({ id: 'gi_ni_2', concept: 'nilo', kind: 'opcion', prompt: '¿De dónde venía la caliza blanca del revestimiento?', level: 2,
    options: ['De Tura, al otro lado del río, en barco', 'De la arena del desierto', 'De Grecia', 'Del mar Rojo'], answer: 0,
    explain: 'De las canteras de Tura, en la orilla este. Cruzaba el Nilo en barcos como los de Merer.' }),
  r({ id: 'gi_ni_3', concept: 'nilo', kind: 'vf', prompt: 'El diario de Merer está entre los papiros escritos más antiguos que se conocen.', answer: true,
    explain: 'Verdadero: se encontró en 2013 en Wadi al-Jarf, junto al mar Rojo, y cuenta viajes de la época de Keops.' }),
  // Los que construyeron
  r({ id: 'gi_co_1', concept: 'constructores', kind: 'opcion', prompt: '¿Quiénes construyeron la Gran Pirámide?',
    options: ['Cuadrillas de trabajadores pagados con comida', 'Esclavos encadenados', 'Gigantes', 'Soldados extranjeros'], answer: 0,
    explain: 'Trabajadores con nombre, en cuadrillas, que vivían en un pueblo con panaderías y comían pan, cerveza y carne.' }),
  r({ id: 'gi_co_2', concept: 'constructores', kind: 'vf', prompt: 'A los constructores heridos los curaban.', answer: true, level: 2,
    explain: 'Verdadero: en sus tumbas aparecen huesos rotos que soldaron bien.' }),
  r({ id: 'gi_co_3', concept: 'constructores', kind: 'ordenar', prompt: 'Ordena el viaje de un bloque, de la cantera a la pirámide.', level: 2,
    steps: ['Cortarlo en la cantera con cinceles de cobre', 'Atarlo a un trineo de madera', 'Arrastrarlo sobre arena mojada', 'Subirlo por la rampa', 'Ajustarlo en su hilada'],
    explain: 'Cada paso tenía su cuadrilla. Mojar la arena delante del trineo la vuelve firme y hace falta mucha menos fuerza.' }),
  // Los rumbos
  r({ id: 'gi_ru_1', concept: 'rumbos', kind: 'opcion', prompt: '¿Hacia dónde miran los lados de la Gran Pirámide?',
    options: ['A los cuatro puntos cardinales', 'Al Nilo', 'Al mar', 'A ninguna parte en especial'], answer: 0,
    explain: 'Norte, sur, este y oeste, con un error menor que una décima de grado.' }),
  r({ id: 'gi_ru_2', concept: 'rumbos', kind: 'opcion', prompt: '¿Qué estrellas usaban para encontrar el norte?', level: 2,
    options: ['Las que giran alrededor del norte y nunca se ponen', 'El Sol de mediodía', 'La Luna llena', 'Las estrellas fugaces'], answer: 0,
    explain: '«Las imperecederas»: giran alrededor del polo sin ocultarse nunca.' }),
  r({ id: 'gi_ru_3', concept: 'rumbos', kind: 'vf', prompt: 'El agua quieta en una zanja sirve para nivelar una base.', answer: true,
    explain: 'Verdadero: el agua siempre queda a nivel. Una zanja con agua marca la misma altura de punta a punta.' }),
  // Hemiunu
  r({ id: 'gi_vi_1', concept: 'vida_hemiunu', kind: 'opcion', prompt: '¿Para qué se construyó la Gran Pirámide?',
    options: ['Como tumba del rey Keops', 'Como granero', 'Como observatorio', 'Como fortaleza'], answer: 0,
    explain: 'Era la tumba del rey, con la Cámara del Rey de granito en su interior.' }),
  r({ id: 'gi_vi_2', concept: 'vida_hemiunu', kind: 'vf', prompt: 'La Gran Pirámide es la única de las Siete Maravillas del mundo antiguo que sigue en pie.', answer: true,
    explain: 'Verdadero. Y es la más antigua de las siete: tiene unos 4500 años.' }),
  r({ id: 'gi_vi_3', concept: 'vida_hemiunu', kind: 'opcion', prompt: '¿Qué pasó con la caliza blanca que la forraba?', level: 2,
    options: ['Siglos después se la llevaron para construir El Cairo', 'Se derritió con el sol', 'Nunca la tuvo', 'Está enterrada debajo'], answer: 0,
    explain: 'Un terremoto en 1303 soltó muchas piedras, y se usaron para construir. Quedan algunas abajo, en la base.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'gran_piramide', field: 'historia', name: 'La Gran Pirámide', where: 'Giza, hacia 2560 a. C.',
    text: 'La tumba del rey Keops, que dirigió su visir Hemiunu: unos 146 metros de alto, 2,3 millones de bloques y veinte años de obra. Forrada de caliza blanca pulida, brillaba al sol. Fue lo más alto que construyó la humanidad durante casi 4000 años, y es la única de las Siete Maravillas que sigue en pie.' },
  { id: 'pueblo_constructores', field: 'historia', name: 'El pueblo de los constructores', where: 'Giza, hacia 2560 a. C.',
    text: 'Al sur de la meseta, tras el Muro del Cuervo, vivían los trabajadores: casas de adobe, panaderías con moldes de pan, cervecerías y depósitos. Los arqueólogos lo llaman Heit el-Ghurab. Allí se ve que no eran esclavos: comían bien, los curaban y los enterraban con honores.' },
];

// ----- Giza, hacia 2560 a. C.: la Gran Pirámide en obra con su rampa, las mastabas de los nobles al oeste (la de
// Hemiunu, más grande), el templo de la pirámide y la calzada hasta el templo del valle y el puerto, las tres pirámides
// de las reinas, la cantera al sur, el Muro del Cuervo, el pueblo de los constructores y el Nilo con sus barcas -----
const giza: MapDef = {
  id: 'giza', name: 'Giza, hacia 2560 a. C.',
  rows: [
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'mssssssssssssssssssssssssssssssssssssrr~~~~m',
    'msssssssssppppppppppppppsssssssssssssrr~~~~m',
    'msZZZsZZZspsZZZZZZZZZZZsssssssssssssZrr~~~~m',
    'msZZZsZZZspsZZZZZZZZZZZssssssssssssssrr~~~~m',
    'mssssssssspsZZZZZZZZZZZZZZssssssssssZrr~~~~m',
    'mssssssssspsZZZZZZZZZZZZZZsssssssssssrr~~~~m',
    'msZZZsZZZspsZZZZZZZZZZZZZZsssssssssssrr~~~~m',
    'msZZZsZZZspsZZZZZZZZZZZZZZsssssssssf~~~~~~~m',
    'mssssssssspsZZZZZZZZZZZspsssssssZZZf~~~~~~~m',
    'mssssssssspsZZZZZZZZZZZsppppppppZZZf~~~~~~~m',
    'mssZZZZssspsZZZZZZZZZZZsssssssssZZZf~~~~~~~m',
    'mssZZZZssspsZZZZZZZZZZZssZZZsssssssf~~~~~~~m',
    'mssssssssspsZZZZZZZZZZZssZZZssssssssfff~~~~m',
    'mssssssssspsZZZZZZZZZZZssZZZs####p##Zrr~~~~m',
    'mppppppppppppppppppppppssssssssspsspsrr~~~~m',
    'mssssssssssssssssssssssssZZZssZZpZZpsrr~~~~m',
    'msssssssssssssssZssssssssZZZssZZpZZpsrr~~~~m',
    'mssssssssss###ssZss###sssZZZspppppppprr~~~~m',
    'mssssssssss#sssssssss#ssssssssZZpZZpsrr~~~~m',
    'msssssssss#sssZZssZZsssssZZZssZZpZZpsrr~~~~m',
    'msssssssssssssZZssssss#ssZZZsssspssssrr~~~~m',
    'mssssssssss##sssssss##sssZZZspppppppprr~~~~m',
    'msssssssssssssssssssssssssssssZZpZZZZrr~~~~m',
    'msssssssssssssssssssssssssssssZZpZZZZrr~~~~m',
    'mssssssssssssssssssssssssssssssspssssrr~~~~m',
    'mssssssssssssssssssssssssssssssspssssZr~~~~m',
    'mssssssssssssssssssssssssssssZssssZssrr~~~~m',
    'mssssssssssssssssssssssssssssssssssssrr~~~~m',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm',
  ],
  spawn: [2, 15],
  structures: [
    { kind: 'gran_piramide', x: 12, z: 3, w: 11, d: 12 },
    { kind: 'templo_egipcio', x: 23, z: 5, w: 3, d: 4, rot: 0 },
    { kind: 'piramide_reina', x: 25, z: 12, w: 3, d: 3 },
    { kind: 'piramide_reina', x: 25, z: 16, w: 3, d: 3 },
    { kind: 'piramide_reina', x: 25, z: 20, w: 3, d: 3 },
    { kind: 'templo_egipcio', x: 32, z: 9, w: 3, d: 3, rot: 2 },
    { kind: 'mastaba', x: 2, z: 3, w: 3, d: 2 },
    { kind: 'mastaba', x: 6, z: 3, w: 3, d: 2 },
    { kind: 'mastaba', x: 2, z: 7, w: 3, d: 2 },
    { kind: 'mastaba', x: 6, z: 7, w: 3, d: 2 },
    { kind: 'mastaba', x: 3, z: 11, w: 4, d: 2, color: '#ece2cc' },
    { kind: 'casa_obreros', x: 30, z: 16, w: 2, d: 2 },
    { kind: 'casa_obreros', x: 33, z: 16, w: 2, d: 2 },
    { kind: 'casa_obreros', x: 30, z: 19, w: 2, d: 2 },
    { kind: 'casa_obreros', x: 33, z: 19, w: 2, d: 2 },
    { kind: 'casa_obreros', x: 30, z: 23, w: 2, d: 2 },
    { kind: 'casa_obreros', x: 33, z: 23, w: 2, d: 2 },
    { kind: 'panaderia', x: 35, z: 23, w: 2, d: 2 },
    { kind: 'bloques_caliza', x: 14, z: 20, w: 2, d: 2 },
    { kind: 'bloques_caliza', x: 18, z: 20, w: 2, d: 1 },
    { kind: 'trineo', x: 16, z: 17, w: 1, d: 2 },
    { kind: 'palmera', x: 36, z: 3, w: 1, d: 1 },
    { kind: 'palmera', x: 36, z: 5, w: 1, d: 1 },
    { kind: 'palmera', x: 37, z: 26, w: 1, d: 1 },
    { kind: 'palmera', x: 34, z: 27, w: 1, d: 1 },
    { kind: 'palmera', x: 29, z: 27, w: 1, d: 1 },
    { kind: 'palmera', x: 36, z: 14, w: 1, d: 1 },
    { kind: 'barca', x: 40, z: 3, w: 1, d: 3 },
    { kind: 'barca', x: 41, z: 18, w: 1, d: 3 },
    { kind: 'barca', x: 37, z: 9, w: 1, d: 3 },
  ],
  theme: {
    sky: '#8ac4ec', fog: '#f0e0c0', fogDensity: 0.008, ambient: '#f0e2c8', sun: '#fff4d8',
    tiles: { s: '#e2c890', p: '#c8b48a', f: '#ece2c8', '~': '#3a8ab0', r: '#7aa048', m: '#c8a870', Z: '#d8c8a0', '#': '#cdb890' },
    props: { tree: '#5a9a40', trunk: '#7a5a38', rock: '#c8b088', building: '#ece2c8', roof: '#c8a870' },
  },
  places: [
    { id: 'gran_piramide', name: 'La Gran Pirámide', text: 'Ya pasa la mitad de su altura. Abajo brilla el revestimiento blanco; arriba se ve el núcleo, y por la rampa suben los trineos.', x: 17, z: 8, r: 6 },
    { id: 'mastabas', name: 'Las mastabas', text: 'Las tumbas de la familia del rey y de los nobles, como bancos enormes de piedra. La más grande es la de Hemiunu.', x: 5, z: 6, r: 4 },
    { id: 'calzada', name: 'La calzada', text: 'Un camino de piedra baja del templo de la pirámide al templo del valle, junto al puerto.', x: 28, z: 10, r: 3 },
    { id: 'cantera', name: 'La cantera', text: 'De aquí sale casi toda la piedra del núcleo: la caliza de la meseta, cortada en bloques y arrastrada en trineos.', x: 16, z: 20, r: 4 },
    { id: 'pueblo', name: 'El pueblo de los constructores', text: 'Casas de adobe, olor a pan y a cerveza. Detrás del Muro del Cuervo viven las cuadrillas.', x: 33, z: 20, r: 4 },
    { id: 'puerto', name: 'El puerto', text: 'La crecida trae el agua casi hasta la meseta. Aquí atracan los barcos de Tura con la caliza blanca.', x: 36, z: 11, r: 3 },
  ],
  wanderers: [
    { unit: 'jefe_cuadrilla', lines: ['¡Los Amigos de Keops arrastraron doce bloques hoy! Los de la otra cuadrilla, diez. Anótalo, escriba.', 'Echa agua delante del trineo: la arena mojada no se hunde, y el bloque resbala.', 'Desde que bajó la luz morada, los bloques se sueltan solos de sus cuerdas. ¡Uno casi aplasta a mi cuñado!'] },
    { unit: 'panadera_giza', lines: ['Pan y cerveza para cada uno, todos los días. Con eso se paga a los que construyen.', 'El molde se calienta en el fuego, se llena de masa y se tapa con otro. Sale un pan con forma de campana.', 'El viento se llevó las cuentas de la panadería. ¿Cuántos panes van? ¡Ya nadie sabe!'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_hemiunu', x: 11, z: 16, unit: 'hemiunu_2560', facing: 0,
      talks: [
        { if: { notFlag: 'hemiunu_hablo' }, lines: [
          { who: 'hemiunu_2560', text: 'Llegaste del desierto del oeste, sin barca y sin cuadrilla. ¿Eres escriba? Lo pareces: miras todo como si lo midieras.' },
          { who: 'yo', text: '¿Usted es Hemiunu?' },
          { who: 'hemiunu_2560', text: 'Visir del rey Keops y jefe de todas sus obras. Esta pirámide es su casa para la eternidad, y yo llevo las cuentas de cada piedra.' },
          { who: 'hemiunu_2560', text: 'Pero desde hace días nada cuadra. Los bloques se sueltan de sus trineos, el viento se lleva los papiros y la cara sur ya no sube con su pendiente.' },
          { who: 'hemiunu_2560', text: 'Una pirámide es una pendiente que no se equivoca nunca. Te enseñaré a medirla: el seked. Pero antes, haz tres pruebas: la cantera, el río y las estrellas.' },
        ], actions: [{ learn: 'carta_seked' }, { codex: 'concepto:seked' }, { codex: 'celebre:hemiunu' }, { flag: 'hemiunu_hablo' }, { toast: 'Nueva carta: Cara de la pirámide (suelta en el punto exacto)' }] },
        { if: { all: [{ flag: 'hemiunu_libre' }, { notFlag: 'hemiunu_final' }] }, lines: [
          { who: 'hemiunu_2560', text: 'Las cuentas cuadran y la cara sur sube otra vez con su seked. Pronto pondremos el piramidión, y el Sol lo tocará antes que a nada.' },
          { who: 'hemiunu_2560', text: 'Dirán que la hizo el rey, o que la hice yo. La hicieron los Amigos de Keops, las panaderas, los barcos de Merer y los escribas. Yo solo sumé.' },
          { who: 'hemiunu_2560', text: 'Toma esta hoja del diario de Merer. Que sepan cuántos días cuesta una piedra.' },
        ], actions: [{ give: 'diario_merer' }, { give: 'pan_bedja', qty: 2 }, { codex: 'concepto:vida_hemiunu' }, { codex: 'lugar:gran_piramide' }, { flag: 'hemiunu_final' }] },
        { if: { all: [{ flagsCount: ['exp_cantera', 'exp_rio', 'exp_estrellas'], min: 3 }, { notFlag: 'exp_seked' }] }, lines: [
          { who: 'hemiunu_2560', text: 'Piedra, río y estrellas. Ahora, la pendiente.' },
          { who: 'hemiunu_2560', text: 'Mis papiros de medidas están aquí, en la mesa. Si los calculas bien, la cuadrilla te dejará subir por la rampa.' },
        ] },
        { if: { flag: 'exp_seked' }, lines: [{ who: 'hemiunu_2560', text: 'Mi eco está arriba, en la cima de la obra. Si se hace piramidión, no te quedes donde caen los bloques. Y cuando la pirámide crezca, busca la hilada firme.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'hemiunu_2560', text: 'Siéntate a la sombra. Que te traigan pan y agua fresca.' }], actions: [{ heal: true }, { toast: 'Hemiunu te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_merer', x: 36, z: 13, unit: 'merer', facing: 0,
      talks: [
        { if: { notFlag: 'merer_hablo' }, lines: [
          { who: 'merer', text: 'Día veinticinco: cargamos bloques en Tura, cruzamos el río y dormimos en el puerto de Keops. Así escribo cada día.' },
          { who: 'merer', text: 'Si no lo anoto, ¿quién sabrá cuántos viajes hicimos? El papiro se acuerda cuando uno ya se olvidó.' },
        ], actions: [{ flag: 'merer_hablo' }, { codex: 'concepto:nilo' }] },
        { lines: [{ who: 'merer', text: 'Toma un poco de agua fresca del Nilo. Y un pedazo de pan.' }], actions: [{ heal: true }, { toast: 'Merer te cura' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_cantera', x: 16, z: 19, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_cantera' }, lines: [{ who: 'narrador', text: 'La cantera. Un bloque a medio cortar, con las ranuras de los cinceles de cobre. Al lado, un trineo sin cuerdas y una jarra de agua volcada.' }],
          actions: [{ reto: { concepts: ['constructores'], count: 2, pass: 2, title: 'La cantera' }, onPass: [{ flag: 'exp_cantera' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'El bloque no se mueve. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El bloque ya va en su trineo, sobre arena mojada, camino a la rampa.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_rio', x: 37, z: 14, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_rio' }, lines: [{ who: 'narrador', text: 'El muelle del puerto. Una barca de Tura amarrada a medias, con su bloque blanco a punto de caer al agua.' }],
          actions: [{ reto: { concepts: ['nilo'], count: 2, pass: 2, title: 'El río' }, onPass: [{ flag: 'exp_rio' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'La barca se balancea. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La barca está bien amarrada y el bloque, en tierra.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_estrellas', x: 17, z: 1, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_estrellas' }, lines: [{ who: 'narrador', text: 'Junto a la cara norte, un muro bajo y redondo con el borde perfectamente plano, una plomada y una vara con una ranura. Desde aquí se miran las estrellas que nunca se ponen.' }],
          actions: [{ reto: { concepts: ['rumbos'], count: 2, pass: 2, title: 'Las estrellas' }, onPass: [{ flag: 'exp_estrellas' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'El norte se te escapa. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La cara norte apunta otra vez a las estrellas imperecederas.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_seked', x: 12, z: 16, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_cantera', 'exp_rio', 'exp_estrellas'], min: 3 }, { notFlag: 'exp_seked' }] },
          lines: [{ who: 'narrador', text: 'La mesa de Hemiunu, con sus papiros de medidas, un codo real de madera negra y una paleta de escriba. El viento revolvió los cálculos: hay que volver a medir las pendientes.' }],
          actions: [{ minijuego: { tipo: 'seked', concepts: ['seked'], title: 'Las medidas de Hemiunu' },
            onWin: [{ flag: 'exp_seked' }, { give: 'pan_bedja' }, { toast: '¡Las pendientes cuadran! La cuadrilla te deja subir por la rampa' }], onLose: [{ toast: 'Media base por 7, dividido por el alto. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_seked' }, lines: [{ who: 'narrador', text: 'Los papiros de medidas de Hemiunu. ¿Medir otra pirámide?' }],
          actions: [{ minijuego: { tipo: 'seked', concepts: ['seked'], title: 'Otra pirámide' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'La mesa de Hemiunu, llena de papiros. Hemiunu quiere primero tus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_puerta_falsa', x: 7, z: 11, items: [{ id: 'pan_bedja', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_mastaba' },
    { kind: 'chest', id: 'cofre_desierto', x: 2, z: 28, items: [{ id: 'pan_bedja' }], coins: 20 },
    { kind: 'enemy', id: 'mezcla_desierto', x: 6, z: 20, group: ['bloque_desbocado', 'torbellino_arena'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'bloques_cantera', x: 16, z: 24, group: ['bloque_desbocado', 'bloque_desbocado'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'torbellinos_norte', x: 30, z: 4, group: ['torbellino_arena', 'torbellino_arena'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_calzada', x: 29, z: 12, group: ['torbellino_arena', 'bloque_desbocado'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_sur', x: 8, z: 26, group: ['torbellino_arena', 'bloque_desbocado', 'torbellino_arena'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_pueblo', x: 22, z: 26, group: ['bloque_desbocado', 'torbellino_arena', 'torbellino_arena'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'rampa_piramide', x: 23, z: 14, zone: 'cima_piramide', to: [10, 16], label: 'Subir por la rampa',
      lockedUnless: { flag: 'exp_seked' }, locked: 'La cuadrilla de la rampa no te deja pasar. Hemiunu dijo que primero hicieras sus pruebas.',
    },
    { kind: 'exit', id: 'salida_archivo_gi', x: 1, z: 15, field: 'archivo', zone: 'vestibulo', to: [21, 13], label: 'Volver al Archivo' },
  ],
};

// ----- La cima de la obra (arena): la plataforma de arriba de la pirámide a medio hacer, al atardecer; alrededor, el
// vacío y, al norte, el piramidión esperando en su trineo -----
const cima: MapDef = {
  id: 'cima_piramide', name: 'La cima de la Gran Pirámide', music: 'combate',
  rows: [
    'xxxxxxxxxxxxxxxxxxxxx',
    'xxxxxxxxxxxxxxxxxxxxx',
    'xxxfffffffffffffffxxx',
    'xxxfffffffZZffffffxxx',
    'xxxfffffffZZffffffxxx',
    'xxxfffffffffffffffxxx',
    'xxxfffffffffffffffxxx',
    'xxxfffffffffffffffxxx',
    'xxxfffffffffffffffxxx',
    'xxxfffffffffffffffxxx',
    'xxxfffffffffffffffxxx',
    'xxxfffffffffffffffxxx',
    'xxxfffffffffffffffxxx',
    'xxxfffffffffffffffxxx',
    'xxxfffffffffffffffxxx',
    'xxxfffffffffffffffxxx',
    'xxxfffffffffffffffxxx',
    'xxxxxxxxxpppxxxxxxxxx',
    'xxxxxxxxxpppxxxxxxxxx',
    'xxxxxxxxxxxxxxxxxxxxx',
    'xxxxxxxxxxxxxxxxxxxxx',
  ],
  spawn: [10, 16],
  structures: [
    { kind: 'gradas_cima', x: 0, z: 0, w: 21, d: 21, y: -5, h: 5 },
    { kind: 'piramidion', x: 10, z: 3, w: 2, d: 2 },
  ],
  theme: {
    sky: '#f0a060', fog: '#d89a70', fogDensity: 0.012, ambient: '#f0c8a0', sun: '#ffd090',
    tiles: { f: '#ece2c8', p: '#a8885a', Z: '#d8c8a0', x: '#000000' },
    props: { tree: '#5a9a40', trunk: '#7a5a38', rock: '#c8b088', building: '#ece2c8', roof: '#c8a870' },
  },
  places: [{ id: 'cima', name: 'La cima de la obra', text: 'Arriba de todo, donde la pirámide todavía es una plataforma plana. Abajo, la meseta, el Nilo y el desierto hasta donde da la vista.', x: 10, z: 10, r: 7 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_hemiunu', x: 10, z: 8, group: ['eco_hemiunu_2560'], level: 5, boss: true,
      intro: [
        { who: 'eco_hemiunu_2560', text: '¿Para qué medir, si todo se lo lleva la arena? Que ningún lado apunte a ninguna parte y que ninguna piedra encaje con la de al lado.' },
        { who: 'yo', text: 'Hemiunu midió cada piedra para que esto dure. Y va a durar cuatro mil quinientos años.' },
        { who: 'eco_hemiunu_2560', text: '¡Entonces que la punta caiga sobre ti!' },
        { who: 'hemiunu_2560', text: '(Desde la rampa) ¡Si se hace piramidión, mira dónde caen los bloques y sal de ahí! ¡Y cuando la pirámide crezca, busca la hilada firme!' },
      ],
      onWin: [{ flag: 'hemiunu_libre' }, { celebre: 'hemiunu' }, { fichas: 2 }, { toast: '¡El eco se calma: Hemiunu queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_hemiunu_libre', x: 10, z: 11, unit: 'c_hemiunu', if: { flag: 'hemiunu_libre' },
      talks: [
        { if: { notFlag: 'hemiunu_libre_hablo' }, lines: [
          { who: 'c_hemiunu', text: 'Gracias. La Entropía quería una obra que nunca cuadre: sin rumbos, sin medidas, sin cuentas.' },
          { who: 'c_hemiunu', text: 'Mide dos veces y corta una. Lo grande se hace sumando cosas pequeñas bien hechas.' },
          { who: 'c_hemiunu', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'hemiunu_libre_hablo' }] },
        { lines: [{ who: 'c_hemiunu', text: 'Una pirámide es una pendiente que no se equivoca nunca.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_cima', x: 10, z: 18, zone: 'giza', to: [24, 15], label: 'Bajar por la rampa', lockedUnless: { flag: 'hemiunu_libre' }, locked: 'Un bloque desbocado tapa la rampa: no te deja bajar.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'historia_hemiunu', name: 'Historia: la pendiente que no se equivoca', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz turquesa hacia Giza, hacia 2560 a. C.', done: { flag: 'zona:giza' }, target: 'portal_hemiunu', zone: 'vestibulo' },
      { text: 'Encuentra a Hemiunu junto a la Gran Pirámide', done: { flag: 'hemiunu_hablo' }, target: 'npc_hemiunu', zone: 'giza' },
      { text: 'Haz las tres pruebas: la cantera, el río y las estrellas', done: { flagsCount: ['exp_cantera', 'exp_rio', 'exp_estrellas'], min: 3 } },
      { text: 'Rehaz las medidas en la mesa de Hemiunu', done: { flag: 'exp_seked' }, target: 'mesa_seked', zone: 'giza' },
      { text: 'Vence al eco de Hemiunu en la cima de la pirámide', done: { flag: 'hemiunu_libre' }, target: 'rampa_piramide', zone: 'giza' },
      { text: 'Habla con Hemiunu, ya libre', done: { flag: 'hemiunu_libre_hablo' }, target: 'npc_hemiunu_libre', zone: 'cima_piramide' },
      { text: 'Vuelve con Hemiunu al pie de la pirámide', done: { flag: 'hemiunu_final' }, target: 'npc_hemiunu', zone: 'giza' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_hemiunu' }, { toast: 'Época completa: Giza, hacia 2560 a. C. Hemiunu se une a tus célebres.' }],
  },
  {
    id: 'puerta_falsa', name: 'Detrás de la puerta falsa', startIf: { flag: 'hemiunu_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido detrás de la mastaba de Hemiunu', done: { flag: 'secreto_mastaba' } }],
    reward: [{ coins: 20 }],
  },
];

export const HEMIUNU = { units, abilities, items, maps: [giza, cima], concepts, challenges, celebrities: [], landmarks, quests };
