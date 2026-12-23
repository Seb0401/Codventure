// Literatura, época 1: la isla de Quíos, en Jonia, hacia 750 a. C. Homero, el aedo ciego, canta de memoria en los
// banquetes de los nobles la cólera de Aquiles y el regreso de Ulises: miles de versos que nadie escribió todavía. Para
// no perderse usa fórmulas y epítetos, y sabe contar: la Odisea empieza en medio de la historia. Los mercaderes
// fenicios traen un alfabeto que los griegos están aprendiendo a usar, y algún día esos cantos se escribirán. La
// Entropía soltó al eco de Homero, que quiere que nadie recuerde ni cante: «Que nadie recuerde. Que nadie cante». Tres
// pruebas (la Ilíada, la Odisea y la tradición oral), el minijuego El aedo y el eco en la playa de noche, donde se
// transforma en el caballo de madera e invoca la nave de Ulises. Rigor: escolar. Licencias: de Homero no se sabe casi
// nada (ni si fue uno solo); se toma la tradición de Quíos, la de los Homéridas y la piedra del maestro, y se cuenta
// como tradición. El mégaron, el templo y el alfar son de la época geométrica; las naves negras son las de los poemas.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import type { AedoDef } from '../../../game/aedo';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Homero)
  { id: 'carta_epiteto', name: 'El de los pies ligeros', icon: 'pasos', field: 'literatura', description: 'Corre como Aquiles: un golpe en línea que llega lejos. En el QTE, sigue el ritmo del verso.', element: 'ingenio', kind: 'attack', shape: 'line', range: 6, power: 6, cost: 3, cooldown: 2, fx: 'beam', qte: 'ritmo', color: '#d84a3a', concept: 'epitetos' },
  // Enemigos
  { id: 'palabra_suelta', name: 'Palabra suelta', field: 'literatura', description: 'Una palabra que se escapó del canto y vuela sin sentido: marea.', element: 'ingenio', kind: 'attack', shape: 'single', range: 5, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#ffd86a', status: [{ id: 'confundido', turns: 1, chance: 0.2 }] },
  { id: 'golpe_bronce', name: 'Golpe de bronce', field: 'literatura', description: 'El casco vacío embiste y suena como una campana.', element: 'caos', kind: 'attack', shape: 'area', range: 2, area: 1.2, power: 5, cost: 1, cooldown: 2, fx: 'blast', color: '#b8863a', status: [{ id: 'aturdido', turns: 1, chance: 0.15 }] },
  { id: 'olvido', name: 'Olvido', field: 'literatura', description: 'Borra un verso, y con él lo que pasó: un golpe que confunde.', element: 'caos', kind: 'attack', shape: 'single', range: 2, power: 7, cost: 1, cooldown: 1, fx: 'slash', color: '#8a2a5a', status: [{ id: 'confundido', turns: 1, chance: 0.2 }] },
];

const items: ItemDef[] = [
  { id: 'copa_nestor', name: 'La copa de Néstor', field: 'literatura', kind: 'reliquia', rarity: 'historico', color: '#c8703a', perks: { crit: 0.05, energy: 0.05 },
    description: 'Una copita de barro pintada, con unas letras griegas rayadas que hacen una broma sobre la copa de Néstor, la de la Ilíada.',
    lore: 'Se encontró en una tumba de Pitecusas, una isla frente a Nápoles donde vivían griegos, y es de hacia el 730 a. C. Tiene tres líneas escritas, dos de ellas en el verso de la Ilíada: dice que quien beba de ella sentirá amor. Es de las primeras cosas escritas en griego con el alfabeto, y muestra que la gente ya conocía los cantos de Troya.' },
  { id: 'higos_queso', name: 'Higos y queso', field: 'literatura', kind: 'consumible', description: 'Higos secos, queso de cabra y una torta de cebada. Recupera 25 de vida.', heal: 25, color: '#a87a4a' },
];

const HOMERO_MODEL: UnitDef['model'] = { skin: '#d8a882', body: '#ece2cc', legs: '#d8a882', accent: '#8a2a1a', hair: { style: 'long', color: '#e8e4dc' }, top: 'toga', accessories: ['long_beard', 'headband'], accessoryColor: '#8a2a1a', boots: '#8a6a4a', eyeShape: 'closed', mouth: 'smile', gear: { main: { shape: 'staff', color: '#8a6a3a' } } };

const units: UnitDef[] = [
  {
    id: 'homero_750', name: 'Homero', title: 'El aedo ciego', field: 'literatura',
    model: HOMERO_MODEL,
    stats: { hp: 24, atk: 4, def: 4, mov: 2, spd: 4, energy: 7 }, element: 'ingenio', abilities: [],
    bio: 'Un aedo viejo y ciego que canta en los banquetes de los nobles de Quíos. Se sabe de memoria los cantos de la guerra de Troya y del regreso de Ulises, y los arma cada noche con fórmulas, un poco distintos. Sus alumnos se dirán Homéridas.',
  },
  {
    id: 'aprendiz_aedo', name: 'Aprendiz de aedo', title: 'Uno de los Homéridas', field: 'literatura',
    model: { skin: '#d8a882', body: '#d8c8a8', legs: '#d8a882', accent: '#2a5a8a', hair: { style: 'curly', color: '#2a1a12' }, top: 'tunic', boots: '#8a6a4a', mouth: 'smile', gear: { main: { shape: 'staff', color: '#8a6a3a' } } },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Un muchacho de Quíos que sigue a Homero a todas partes. Se aprende los cantos de oído, verso a verso, y practica las fórmulas en la playa.',
  },
  {
    id: 'anfitrion_quios', name: 'Un noble de Quíos', title: 'El dueño del mégaron', field: 'literatura',
    model: { skin: '#d8a882', body: '#8a2a1a', legs: '#d8a882', accent: '#e8c040', hair: { style: 'curly', color: '#3a2a1a' }, top: 'toga', accessories: ['beard'], boots: '#6a4a2a', build: 'broad', mouth: 'smile', gear: { main: { shape: 'staff', color: '#c8a050' } } },
    stats: { hp: 24, atk: 4, def: 4, mov: 2, spd: 3, energy: 5 }, element: 'fisico', abilities: [],
    bio: 'Tiene olivos, viñas y una nave. En su mégaron recibe a los huéspedes con comida y regalos, como manda la costumbre, y por las noches llama al aedo.',
  },
  {
    id: 'alfarero', name: 'Alfarero', title: 'Pinta vasos con meandros', field: 'literatura',
    model: { skin: '#c89070', body: '#a8886a', legs: '#c89070', accent: '#c8703a', hair: { style: 'buzz', color: '#2a1a12' }, top: 'tunic', accessories: ['beard'], mouth: 'smile', boots: '#6a4a2a' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Hace ánforas y copas en el horno del barrio, y las pinta con franjas, meandros y, cada vez más, con figuras de guerreros y caballos.',
  },
  {
    id: 'mercader_fenicio', name: 'Mercader fenicio', title: 'Trae tinte púrpura y letras', field: 'literatura',
    model: { skin: '#c89070', body: '#6a2a5a', legs: '#c89070', accent: '#e8c040', hair: { style: 'curly', color: '#1a120c' }, top: 'robe', accessories: ['full_beard', 'hat'], accessoryColor: '#6a2a5a', mouth: 'smile', boots: '#5a3a1a' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Viene de Tiro, en la costa de Fenicia, con telas teñidas de púrpura. Lleva las cuentas con unas letras que los griegos copiaron y a las que les agregaron las vocales.',
  },
  {
    id: 'tejedora', name: 'Tejedora', title: 'Teje en el telar de pesas', field: 'literatura',
    model: { skin: '#d8a882', body: '#2a5a8a', legs: '#d8a882', accent: '#e8dcc0', hair: { style: 'bun', color: '#2a1a12' }, top: 'dress', accessories: ['headband'], accessoryColor: '#e8dcc0', lashes: true, mouth: 'smile', boots: '#6a4a2a' },
    stats: { hp: 18, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Teje en un telar parado, con pesas de barro que tensan los hilos. Mientras teje, canta lo que le escuchó al aedo.',
  },
  {
    id: 'anfora_geometrica', name: 'Ánfora rota', title: 'Se le escapan las palabras', field: 'literatura',
    model: { shape: 'monster', monster: 'anfora_geometrica', skin: '#c8703a', body: '#c8703a', accent: '#1e140e', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 14, atk: 6, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.0 }, abilities: ['palabra_suelta'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'higos_queso', chance: 0.2 }],
    bio: 'Un ánfora pintada con franjas y meandros, como las que se hacían en esta época. La Entropía la rajó, y por la grieta se le escapan las palabras de los cantos.',
    lesson: 'En tiempos de Homero, los vasos se pintaban en estilo geométrico: franjas, zigzags, meandros y, poco a poco, figuras de personas y caballos. Los cantos no se escribían: vivían en la memoria de los aedos y del público. Si nadie los cantaba, se perdían, como el agua de un ánfora rota.',
  },
  {
    id: 'casco_bronce', name: 'Casco vacío', title: 'No recuerda a su héroe', field: 'literatura',
    model: { shape: 'monster', monster: 'casco_bronce', skin: '#b8863a', body: '#b8863a', accent: '#7a5a2a', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 20, atk: 5, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.8, fisico: 1.3 }, abilities: ['golpe_bronce'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Un casco de bronce con su cimera de crin, que flota sin nadie adentro. La Entropía se llevó al héroe y dejó solo el metal, que ya no sabe a quién protegía.',
    lesson: 'En la Ilíada, cada héroe se reconoce por sus armas y por su epíteto. Héctor, «el del casco centelleante», asusta a su hijito con el penacho de crin, y se lo tiene que sacar para abrazarlo. Sin el nombre y el epíteto, un casco es solo bronce: el canto es lo que recuerda a los héroes.',
  },
  {
    id: 'eco_homero_750', name: 'El eco de Homero', title: 'Que nadie cante', field: 'literatura',
    model: { ...HOMERO_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'staff', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 76, atk: 7, def: 5, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { ingenio: 1.2, caos: 0.5 }, abilities: ['olvido', 'golpe_bronce', 'palabra_suelta'],
    special: { name: 'El canto borrado', shout: '¡Que se olvide todo!', color: '#8a2a5a', every: 13, steps: [
      { kind: 'summon', ids: ['anfora_geometrica'] }, { kind: 'zones', at: 0.4, pattern: 'anillos', power: 5, color: '#8a2a5a' } ] },
    boss: true, xp: 120, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El caballo de madera', text: 'El eco golpea la arena con el bastón y de la oscuridad sale un caballo enorme de tablas, sobre ruedas, con una luz violeta en el vientre. Es el caballo de Troya, pero no hay nadie adentro: solo olvido.', minijuego: 'aedo',
        arena: { sky: '#140a1e', fog: '#1e1428', light: '#ffb070' },
        model: { shape: 'monster', monster: 'caballo_troya', skin: '#8a5a2a', body: '#8a5a2a', accent: '#5a3a1a', eyes: '#c23cff', scale: 1.15 },
        summon: ['anfora_geometrica', 'casco_bronce'] },
      { atHp: 0.3, name: 'La nave de Ulises', text: 'El caballo se deshace en tablas y las tablas se juntan en el agua: una nave negra, con ojos pintados en la proa, que se mece y rema al ritmo de un canto que el eco ya no puede callar.', haste: 1.15, special: INVOCACIONES.homero,
        hazard: { name: 'Olas del mar color de vino', every: 4, count: 3, power: 5, color: '#8a2a5a', status: [{ id: 'ralentizado', turns: 1, chance: 0.25 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Homero. Quiere que nadie recuerde ni cante: si los cantos se olvidan, los héroes de Troya se mueren de verdad.',
    lesson: 'La Odisea no empieza por el principio: empieza con Ulises atrapado en la isla de Calipso, y lo que pasó antes (el cíclope, Circe, las sirenas) lo cuenta él mismo más adelante, en un banquete. Empezar en medio de la historia se llama in medias res. Para seguir un relato así hay que separar el orden en que se cuenta del orden en que pasó.',
    exam: ['in_medias_res', 'vida_homero'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'iliada', field: 'literatura', name: 'La Ilíada', topic: 'homero',
    summary: 'Un poema largo, de unos quince mil versos, sobre la guerra de Troya. No cuenta toda la guerra, que duró diez años, sino unas semanas del último año: la cólera de Aquiles, el mejor guerrero griego. El rey Agamenón le quita a Briseida y Aquiles, ofendido, se niega a pelear; sin él, los griegos pierden. Cuando el troyano Héctor mata a Patroclo, su gran amigo, Aquiles vuelve a la batalla y mata a Héctor. El poema termina cuando el viejo rey Príamo le pide a Aquiles el cuerpo de su hijo, y los dos lloran juntos. El caballo de madera no está en la Ilíada.',
    example: ['Empieza así: «Canta, oh diosa, la cólera de Aquiles».', 'Su tema no es la victoria, sino lo que cuesta la ira y lo que se pierde en una guerra.'] },
  { id: 'odisea', field: 'literatura', name: 'La Odisea', topic: 'homero',
    summary: 'El otro gran poema de Homero cuenta el regreso de Ulises (Odiseo) a su isla, Ítaca, después de la guerra: diez años de viaje. Se enfrenta al cíclope Polifemo, a la hechicera Circe, a las sirenas y a Escila y Caribdis, y pasa siete años en la isla de la ninfa Calipso. Mientras tanto, en Ítaca, su esposa Penélope espera y engaña a los pretendientes que quieren casarse con ella: teje un sudario de día y lo desteje de noche. Su hijo Telémaco sale a buscarlo. Ulises vuelve disfrazado de mendigo, lo reconoce su perro Argos y vence a los pretendientes con su arco.',
    example: ['«Odisea» hoy quiere decir un viaje largo y lleno de dificultades.', 'Ulises gana más con la astucia que con la fuerza: al cíclope le dice que se llama «Nadie».'] },
  { id: 'tradicion_oral', field: 'literatura', name: 'La tradición oral', topic: 'homero',
    summary: 'Los poemas de Homero se cantaron mucho antes de escribirse. Los aedos los cantaban de memoria en los banquetes, acompañados de una lira, en un verso de seis pies llamado hexámetro. No memorizaban palabra por palabra: sabían fórmulas, frases hechas que calzaban en el verso, y con ellas armaban el canto cada vez. Hacia el siglo VIII a. C. los griegos tomaron el alfabeto de los fenicios y le agregaron las vocales, y con el tiempo los poemas se escribieron. En el siglo XX, Milman Parry estudió a cantores de los Balcanes que seguían cantando así, sin escribir, y entendió cómo lo hacía Homero.',
    example: ['Los rapsodas recitaban los poemas de Homero en las fiestas de Atenas.', 'Muchas canciones populares también se transmiten de oído, y cada cantor les cambia algo.'] },
  { id: 'epitetos', field: 'literatura', name: 'Los epítetos', topic: 'homero', ability: 'carta_epiteto',
    summary: 'Un epíteto es una palabra o frase que acompaña siempre a un nombre y dice algo de cómo es: «Aquiles, el de los pies ligeros», «Atenea, la de ojos de lechuza», «la Aurora de rosados dedos». En Homero cada personaje tiene los suyos y se repiten muchas veces. Le servían al aedo para completar el verso con el ritmo justo y para recordar, y al público, para reconocer enseguida a cada héroe. Todavía usamos epítetos: Alejandro Magno, Ricardo Corazón de León.',
    example: ['Héctor es «domador de caballos»; Ulises, «el de muchos ardides».', 'El mar es «color de vino» y Zeus es «el que amontona las nubes».'] },
  { id: 'in_medias_res', field: 'literatura', name: 'In medias res', topic: 'homero',
    summary: 'Muchos relatos no empiezan por el principio. La Odisea empieza en el décimo año del viaje, con Ulises atrapado en la isla de Calipso y su hijo Telémaco buscándolo. Lo que pasó antes (la salida de Troya, el cíclope, Circe, las sirenas) lo cuenta el propio Ulises en el palacio de los feacios, como un recuerdo. Empezar en medio de la acción se dice in medias res («en medio de las cosas», en latín). Para entender un relato así hay que distinguir el orden en que se cuenta del orden en que pasó.',
    example: ['Muchas películas empiezan con una escena del final y después vuelven atrás.', 'Volver al pasado dentro de un relato se llama analepsis o flashback.'] },
  { id: 'estructura_relato', field: 'literatura', name: 'Planteamiento, nudo y desenlace', topic: 'homero',
    summary: 'Casi todo relato tiene tres partes. El planteamiento presenta a los personajes y el problema. El nudo complica las cosas: los personajes luchan, fallan, lo intentan otra vez, hasta el momento de más tensión, el clímax. El desenlace resuelve el problema y cierra la historia. En el episodio del cíclope: Ulises y sus hombres entran a una cueva (planteamiento); Polifemo los encierra y Ulises lo emborracha y lo ciega (nudo); escapan atados bajo las ovejas (desenlace).',
    example: ['Una fábula de Esopo, de pocas líneas, también tiene sus tres partes.', 'Sirve igual para un cuento, una película o una noticia.'] },
  { id: 'vida_homero', field: 'literatura', name: 'Homero', topic: 'homero',
    summary: 'De Homero casi no se sabe nada. Los griegos lo imaginaban como un aedo viejo y ciego de Jonia, la costa de lo que hoy es Turquía, que vivió hacia el siglo VIII a. C. Siete ciudades decían que había nacido en ellas; las más nombradas eran Esmirna y la isla de Quíos, donde una familia de cantores, los Homéridas, decía descender de él. Hoy muchos piensan que la Ilíada y la Odisea son el final de una larga tradición de aedos, y discuten si las compuso un solo poeta o varios: es la «cuestión homérica». Lo seguro es que son los poemas más antiguos de Europa que se conservan.',
    example: ['En la Odisea canta un aedo ciego, Demódoco: quizá por eso se imaginó ciego a Homero.', 'En Quíos se muestra una roca llamada la piedra del maestro, donde dicen que enseñaba.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'literatura' } as ChallengeDef);
const ae = (x: AedoDef) => x;
const challenges: ChallengeDef[] = [
  // La Ilíada
  r({ id: 'ho_il_1', concept: 'iliada', kind: 'opcion', prompt: '¿De qué trata la Ilíada?',
    options: ['De la cólera de Aquiles en la guerra de Troya', 'Del regreso de Ulises a Ítaca', 'De la fundación de Roma', 'De un viaje a la Luna'], answer: 0,
    explain: 'Cuenta unas semanas del último año de la guerra.' }),
  r({ id: 'ho_il_2', concept: 'iliada', kind: 'vf', prompt: 'El caballo de madera aparece en la Ilíada.', answer: false,
    explain: 'Falso: la Ilíada termina antes, con el funeral de Héctor. El caballo se nombra en la Odisea.' }),
  r({ id: 'ho_il_3', concept: 'iliada', kind: 'opcion', prompt: '¿Por qué vuelve Aquiles a pelear?', level: 2,
    options: ['Porque Héctor mató a su amigo Patroclo', 'Porque le pagaron', 'Porque se lo pidió Ulises', 'Porque perdió una apuesta'], answer: 0,
    explain: 'El dolor por Patroclo es más fuerte que su enojo con Agamenón.' }),
  r({ id: 'ho_il_4', concept: 'iliada', kind: 'opcion', prompt: '¿Cómo termina la Ilíada?', level: 3,
    options: ['Príamo recupera el cuerpo de Héctor y hay funerales', 'Los griegos queman Troya', 'Aquiles muere por una flecha', 'Ulises vuelve a casa'], answer: 0,
    explain: 'Termina con dos enemigos que lloran juntos: el padre de Héctor y Aquiles.' }),
  // La Odisea
  r({ id: 'ho_od_1', concept: 'odisea', kind: 'opcion', prompt: '¿Adónde quiere volver Ulises?',
    options: ['A Ítaca, su isla', 'A Troya', 'A Egipto', 'A Atenas'], answer: 0,
    explain: 'Allí lo esperan su esposa Penélope y su hijo Telémaco.' }),
  r({ id: 'ho_od_2', concept: 'odisea', kind: 'vf', prompt: 'Penélope deshacía de noche lo que tejía de día.', answer: true,
    explain: 'Verdadero: prometió casarse cuando terminara el sudario, y así ganaba tiempo.' }),
  r({ id: 'ho_od_3', concept: 'odisea', kind: 'opcion', prompt: '¿Qué nombre le da Ulises al cíclope?', level: 2,
    options: ['Nadie', 'Aquiles', 'Telémaco', 'Zeus'], answer: 0,
    explain: 'Cuando Polifemo pide ayuda gritando «¡Nadie me ataca!», nadie viene.' }),
  r({ id: 'ho_od_4', concept: 'odisea', kind: 'opcion', prompt: '¿Quién reconoce primero a Ulises cuando vuelve disfrazado?', level: 3,
    options: ['Su perro Argos', 'Penélope', 'Los pretendientes', 'El cíclope'], answer: 0,
    explain: 'El perro, viejo, lo reconoce después de veinte años, mueve la cola y muere.' }),
  // La tradición oral
  r({ id: 'ho_to_1', concept: 'tradicion_oral', kind: 'opcion', prompt: '¿Cómo se conocían los poemas de Homero al principio?',
    options: ['Cantados de memoria por los aedos', 'En libros impresos', 'En el teatro', 'En carteles'], answer: 0,
    explain: 'Se cantaban en los banquetes mucho antes de escribirse.' }),
  r({ id: 'ho_to_2', concept: 'tradicion_oral', kind: 'vf', prompt: 'Los aedos memorizaban cada verso palabra por palabra, siempre igual.', answer: false,
    explain: 'Falso: sabían fórmulas y con ellas armaban el canto, cada vez un poco distinto.' }),
  r({ id: 'ho_to_3', concept: 'tradicion_oral', kind: 'opcion', prompt: '¿De quiénes tomaron los griegos el alfabeto?', level: 2,
    options: ['De los fenicios, y le agregaron las vocales', 'De los egipcios', 'De los romanos', 'De los chinos'], answer: 0,
    explain: 'El alfabeto fenicio solo tenía consonantes.' }),
  r({ id: 'ho_to_4', concept: 'tradicion_oral', kind: 'opcion', prompt: '¿Qué descubrió Milman Parry escuchando a cantores de los Balcanes?', level: 3,
    options: ['Cómo se puede componer un poema largo sin escribir, con fórmulas', 'Un manuscrito de Homero', 'La tumba de Homero', 'Que la Ilíada era falsa'], answer: 0,
    explain: 'Esos cantores improvisaban cantos larguísimos como los aedos.' }),
  // El aedo (minijuego): los epítetos
  r({ id: 'ho_ep_1', concept: 'epitetos', kind: 'aedo', prompt: 'Une cada epíteto con su personaje.',
    aedo: ae({ modo: 'epitetos', obra: 'Ilíada', pares: [['el de los pies ligeros', 'Aquiles'], ['domador de caballos', 'Héctor'], ['rey de hombres', 'Agamenón']] }),
    explain: 'Aquiles es el más rápido; Héctor, el gran guerrero de Troya; Agamenón, el jefe de los griegos.' }),
  r({ id: 'ho_ep_2', concept: 'epitetos', kind: 'aedo', prompt: 'Une cada epíteto con quien lo lleva.',
    aedo: ae({ modo: 'epitetos', obra: 'Odisea', pares: [['el de muchos ardides', 'Ulises'], ['la prudente', 'Penélope'], ['la de rosados dedos', 'la Aurora']] }),
    explain: 'Ulises gana con astucia, Penélope espera con paciencia y la Aurora tiñe de rosa el cielo.' }),
  r({ id: 'ho_ep_3', concept: 'epitetos', kind: 'aedo', prompt: 'Los dioses también tienen epítetos. Únelos.', level: 2,
    aedo: ae({ modo: 'epitetos', pares: [['la de ojos de lechuza', 'Atenea'], ['el que amontona las nubes', 'Zeus'], ['el que sacude la tierra', 'Poseidón'], ['el que hiere de lejos', 'Apolo']] }),
    explain: 'La lechuza es el ave de Atenea; Zeus manda en el cielo; Poseidón, en el mar y los terremotos; Apolo es arquero.' }),
  r({ id: 'ho_ep_4', concept: 'epitetos', kind: 'aedo', prompt: 'Héroes y dioses mezclados. Únelos.', level: 2,
    aedo: ae({ modo: 'epitetos', pares: [['el del casco centelleante', 'Héctor'], ['el de los pies ligeros', 'Aquiles'], ['la de ojos de lechuza', 'Atenea'], ['el de muchos ardides', 'Ulises']] }),
    explain: 'Un mismo personaje puede tener varios epítetos: Héctor también es «domador de caballos».' }),
  r({ id: 'ho_ep_5', concept: 'epitetos', kind: 'aedo', prompt: 'También las cosas tienen epíteto. Únelas.', level: 3,
    aedo: ae({ modo: 'epitetos', pares: [['color de vino', 'el mar'], ['de rosados dedos', 'la Aurora'], ['negras', 'las naves'], ['aladas', 'las palabras']] }),
    explain: 'En Homero las palabras vuelan («palabras aladas») y el mar oscuro brilla como el vino.' }),
  r({ id: 'ho_ep_6', concept: 'epitetos', kind: 'aedo', prompt: 'Epítetos de hoy y de siempre. Únelos.', level: 3,
    aedo: ae({ modo: 'epitetos', pares: [['Magno', 'Alejandro'], ['Corazón de León', 'Ricardo'], ['el de muchos ardides', 'Ulises'], ['el Sabio', 'Alfonso X']] }),
    explain: 'Un epíteto resume a alguien en pocas palabras: se sigue usando para reyes y héroes.' }),
  // In medias res: el orden en que pasó
  r({ id: 'ho_mr_1', concept: 'in_medias_res', kind: 'aedo', prompt: 'La Odisea empieza en medio de la historia. ¿En qué orden pasó todo?',
    aedo: ae({ modo: 'orden', obra: 'Odisea', enPoema: true, episodios: ['Ulises sale de Troya', 'Ulises ciega al cíclope', 'Siete años con Calipso', 'Ulises llega a los feacios'], contado: [2, 3, 0, 1] }),
    explain: 'El poema empieza con Calipso y los feacios; el resto lo cuenta Ulises como recuerdo.' }),
  r({ id: 'ho_mr_2', concept: 'in_medias_res', kind: 'aedo', prompt: 'Ordena el episodio del cíclope.',
    aedo: ae({ modo: 'orden', episodios: ['Entran a la cueva', 'Polifemo los encierra', 'Ulises le da vino', 'Lo ciegan con una estaca', 'Escapan bajo las ovejas'], contado: [3, 0, 4, 1, 2] }),
    explain: 'Primero el problema (encerrados), después el plan (vino y estaca), al final la huida.' }),
  r({ id: 'ho_mr_3', concept: 'in_medias_res', kind: 'aedo', prompt: 'El poema cuenta las aventuras desde el banquete de los feacios. ¿En qué orden pasaron?', level: 2,
    aedo: ae({ modo: 'orden', obra: 'Odisea', enPoema: true, episodios: ['El cíclope', 'Circe', 'Las sirenas', 'Calipso', 'Los feacios', 'Vuelve a Ítaca'], contado: [3, 4, 0, 1, 2, 5] }),
    explain: 'Calipso y los feacios se cuentan primero; el cíclope, Circe y las sirenas, después, como recuerdo.' }),
  r({ id: 'ho_mr_4', concept: 'in_medias_res', kind: 'aedo', prompt: 'Ordena la historia del sudario de Penélope.', level: 2,
    aedo: ae({ modo: 'orden', episodios: ['Ulises se va a Troya', 'Llegan los pretendientes', 'Penélope promete casarse al terminar el sudario', 'De noche desteje lo que tejió', 'Una criada la delata'], contado: [4, 2, 0, 3, 1] }),
    explain: 'El truco solo funciona después de la promesa, y se termina cuando alguien la delata.' }),
  r({ id: 'ho_mr_5', concept: 'in_medias_res', kind: 'aedo', prompt: 'La Ilíada empieza en el décimo año. ¿Qué pasó primero?', level: 3,
    aedo: ae({ modo: 'orden', obra: 'Ilíada', episodios: ['Paris se lleva a Helena a Troya', 'Los griegos zarpan', 'Nueve años de guerra', 'Agamenón le quita Briseida a Aquiles', 'Aquiles mata a Héctor'], contado: [3, 4, 1, 0, 2] }),
    explain: 'El poema empieza con la pelea por Briseida: lo de antes ya lo sabía el público.' }),
  r({ id: 'ho_mr_6', concept: 'in_medias_res', kind: 'aedo', prompt: 'El regreso a Ítaca, en orden.', level: 3,
    aedo: ae({ modo: 'orden', obra: 'Odisea', episodios: ['Llega disfrazado de mendigo', 'Lo reconoce su perro Argos', 'Tensa el arco que nadie puede tensar', 'Vence a los pretendientes', 'Penélope lo reconoce'], contado: [2, 0, 4, 3, 1] }),
    explain: 'Penélope lo pone a prueba al final, con el secreto de su cama, que solo ellos dos conocían.' }),
  // Planteamiento, nudo y desenlace
  r({ id: 'ho_pn_1', concept: 'estructura_relato', kind: 'aedo', prompt: 'Una fábula de Esopo. ¿Qué parte es cada una?',
    aedo: ae({ modo: 'partes', obra: 'La liebre y la tortuga', partes: [['La liebre se burla y la tortuga la reta', 'planteamiento'], ['La liebre se duerme a mitad de camino', 'nudo'], ['La tortuga llega primero', 'desenlace']] }),
    explain: 'Presenta el reto, lo complica y lo resuelve. Moraleja: despacio pero sin parar.' }),
  r({ id: 'ho_pn_2', concept: 'estructura_relato', kind: 'aedo', prompt: 'El cíclope en tres partes.',
    aedo: ae({ modo: 'partes', obra: 'Odisea', partes: [['Ulises y sus hombres entran a una cueva', 'planteamiento'], ['Polifemo los encierra', 'nudo'], ['Ulises lo ciega con una estaca', 'nudo'], ['Escapan bajo las ovejas', 'desenlace']] }),
    explain: 'El nudo puede tener varios pasos: el encierro y el plan para salir.' }),
  r({ id: 'ho_pn_3', concept: 'estructura_relato', kind: 'aedo', prompt: 'Las sirenas: ¿planteamiento, nudo o desenlace?', level: 2,
    aedo: ae({ modo: 'partes', obra: 'Odisea', partes: [['Circe le avisa del canto de las sirenas', 'planteamiento'], ['Tapa con cera los oídos de sus hombres', 'nudo'], ['Atado al mástil, escucha y pide que lo suelten', 'nudo'], ['La nave pasa de largo y lo desatan', 'desenlace']] }),
    explain: 'El momento de más tensión, el clímax, es cuando Ulises ruega que lo suelten y nadie lo oye.' }),
  r({ id: 'ho_pn_4', concept: 'estructura_relato', kind: 'aedo', prompt: 'La Ilíada entera en tres partes.', level: 2,
    aedo: ae({ modo: 'partes', obra: 'Ilíada', partes: [['Agamenón le quita Briseida a Aquiles', 'planteamiento'], ['Sin Aquiles, los griegos pierden', 'nudo'], ['Héctor mata a Patroclo', 'nudo'], ['Príamo recupera el cuerpo de Héctor', 'desenlace']] }),
    explain: 'El planteamiento es la ofensa; el desenlace, la reconciliación de dos enemigos.' }),
  r({ id: 'ho_pn_5', concept: 'estructura_relato', kind: 'aedo', prompt: 'El regreso de Ulises a casa.', level: 3,
    aedo: ae({ modo: 'partes', obra: 'Odisea', partes: [['Los pretendientes ocupan el palacio de Ítaca', 'planteamiento'], ['Ulises llega disfrazado de mendigo', 'nudo'], ['Gana la prueba del arco y vence a los pretendientes', 'nudo'], ['Penélope lo reconoce y vuelve la paz', 'desenlace']] }),
    explain: 'La prueba del arco es el clímax; el reencuentro con Penélope cierra la historia.' }),
  r({ id: 'ho_pn_6', concept: 'estructura_relato', kind: 'aedo', prompt: 'Una noticia también se puede contar en tres partes.', level: 3,
    aedo: ae({ modo: 'partes', partes: [['Un barco pesquero sale de Quíos', 'planteamiento'], ['Una tormenta le rompe la vela', 'nudo'], ['Los pescadores reman toda la noche', 'nudo'], ['Llegan al puerto al amanecer', 'desenlace']] }),
    explain: 'La estructura sirve para cualquier relato, inventado o real.' }),
  // Homero
  r({ id: 'ho_vh_1', concept: 'vida_homero', kind: 'opcion', prompt: '¿Cómo imaginaban los griegos a Homero?',
    options: ['Como un aedo viejo y ciego', 'Como un rey guerrero', 'Como un joven pastor', 'Como un sacerdote egipcio'], answer: 0,
    explain: 'Quizá por Demódoco, el aedo ciego de la Odisea.' }),
  r({ id: 'ho_vh_2', concept: 'vida_homero', kind: 'vf', prompt: 'Se sabe con seguridad dónde nació Homero.', answer: false,
    explain: 'Falso: siete ciudades lo reclamaban, entre ellas Esmirna y Quíos.' }),
  r({ id: 'ho_vh_3', concept: 'vida_homero', kind: 'opcion', prompt: '¿Qué es la «cuestión homérica»?', level: 2,
    options: ['La discusión sobre si los poemas los compuso uno o varios poetas', 'Un examen sobre Homero', 'Una guerra entre ciudades', 'Una pregunta de la Esfinge'], answer: 0,
    explain: 'Muchos piensan que los poemas cierran una larga tradición de aedos.' }),
  r({ id: 'ho_vh_4', concept: 'vida_homero', kind: 'opcion', prompt: '¿Quiénes eran los Homéridas?', level: 3,
    options: ['Una familia de cantores de Quíos que decía descender de Homero', 'Los hijos de Ulises', 'Los soldados de Troya', 'Los dioses del Olimpo'], answer: 0,
    explain: 'Cantaban y cuidaban los poemas de Homero en la isla.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'quios_lm', field: 'literatura', name: 'Quíos hacia el 750 a. C.', where: 'Una isla del mar Egeo, frente a la costa de Jonia',
    text: 'Una isla de olivos, viñas y almácigos, frente a lo que hoy es Turquía. Sus ciudades eran chicas: casas de piedra y adobe, el mégaron del noble, un templo de madera y una playa donde se varaban las naves. Por sus puertos pasaban mercaderes fenicios con su alfabeto.' },
  { id: 'piedra_maestro_lm', field: 'literatura', name: 'La piedra del maestro', where: 'Quíos, al norte de la ciudad, junto al mar',
    text: 'Una roca grande con un asiento tallado, que en Quíos llaman Daskalópetra, «la piedra del maestro». La leyenda dice que Homero se sentaba ahí a enseñar a sus alumnos. Los arqueólogos creen que era un santuario de una diosa, pero la leyenda sigue.' },
];

// ----- Quíos, hacia 750 a. C.: el olivar en las colinas con la piedra del maestro, el mégaron del noble con su patio,
// el alfar, el templo, el ágora con puestos y el pozo, las viñas y, al sur, la playa con las naves negras -----
const quios: MapDef = {
  id: 'quios', name: 'Quíos, hacia 750 a. C.',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'm,,,,,,,,mT,,,,,,T,,,,,,T,,,,,,T,,,,,,T,,,,,',
    'm,,ZZ,,,,,,,,T,,,,,,T,,,,,,T,,,,,,T,,,,,,T,,',
    ',,,ZZ,,,,,,,,,,,T,,,,,,T,,,,,,,,,,,,,T,,,,,m',
    ',,,,,,,,,,,,T,,,,,,T,,,,,,T,,,,,,T,,,,,,T,,,',
    ',,,,,,,,,,,,,,,T,,,,,,T,,,,,,T,,,,,,T,,,,,,T',
    'pppppppppppppppppppppppppppppppppppppppppppp',
    '.ZZ....ZZ.ZZ..p....ZZZZZZ....pZZ.ZZZ..ZZ.ZZ.',
    '.......ZZ.ZZ..p.ZZ.ZZZZZZ.ZZ.pZZ.ZZZ..ZZ.ZZ.',
    '..ZZ..........p.ZZ.ZZZZZZ.ZZ.p...ZZZ........',
    '..ZZ..........p....ZZZZZZ....p...ZZZ........',
    '.......ZZ.ZZ..p....ZZZZZZ....p..fffff.ZZ.ZZ.',
    '.ppppp.ZZ.ZZ..p.ffZfffffffff.p..fffff.ZZ.ZZ.',
    '.ppppp........p.ffffffffffff.p..fffff.......',
    'pppppppppppppppppppppppppppppppppppppppppppp',
    'pppppppppppppppppppppppppppppppppppppppppppp',
    '..............pppppppppppppppp.......T......',
    '.ZZZZZ..ZZ.ZZ.ppZZpZZppppZZppp.ZZ.ZZ..ZZ.ZZ.',
    '.ZZZZZ..ZZ.ZZ.pppppppppppppppp.ZZ.ZZ..ZZ.ZZ.',
    '..............ppppppppZppppppp..............',
    '.ZZZZZ..ZZ.ZZ.pppppppppppppppp.ZZ...T.....T.',
    '.ZZZZZ........pppppppppppppppp.ZZ......T....',
    'pppppppppppppppppppppppppppppppppppppppppppp',
    'ssssssssssssssssssssssssssssssssssssssssssss',
    'sssssZZZZssssssssssssssssssssssZZZZsssssssss',
    'ssssssssssssssssssssssssssssssssssssssssssss',
    'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
  ],
  spawn: [42, 15],
  structures: [
    { kind: 'piedra_maestro', x: 3, z: 2, w: 2, d: 2 },
    { kind: 'megaron', x: 19, z: 7, w: 6, d: 5 },
    { kind: 'casa_jonia', x: 16, z: 8, w: 2, d: 2, color: '#e4d6b8' },
    { kind: 'casa_jonia', x: 26, z: 8, w: 2, d: 2, color: '#e4d6b8' },
    { kind: 'brasero', x: 18, z: 12, w: 1, d: 1 },
    { kind: 'alfar', x: 2, z: 9, w: 2, d: 2 },
    { kind: 'casa_jonia', x: 1, z: 7, w: 2, d: 1 },
    { kind: 'casa_jonia', x: 7, z: 7, w: 2, d: 2 },
    { kind: 'casa_jonia', x: 10, z: 7, w: 2, d: 2 },
    { kind: 'casa_jonia', x: 7, z: 11, w: 2, d: 2 },
    { kind: 'casa_jonia', x: 10, z: 11, w: 2, d: 2 },
    { kind: 'templo_geometrico', x: 33, z: 7, w: 3, d: 4 },
    { kind: 'casa_jonia', x: 38, z: 7, w: 2, d: 2 },
    { kind: 'casa_jonia', x: 41, z: 7, w: 2, d: 2 },
    { kind: 'casa_jonia', x: 38, z: 11, w: 2, d: 2 },
    { kind: 'casa_jonia', x: 41, z: 11, w: 2, d: 2 },
    { kind: 'casa_jonia', x: 30, z: 7, w: 2, d: 2 },
    { kind: 'puesto', x: 16, z: 17, w: 2, d: 1, color: '#8a2a1a' },
    { kind: 'puesto', x: 19, z: 17, w: 2, d: 1, color: '#2a5a8a' },
    { kind: 'puesto', x: 25, z: 17, w: 2, d: 1, color: '#c8963a' },
    { kind: 'pozo', x: 22, z: 19, w: 1, d: 1 },
    { kind: 'vinedo', x: 1, z: 17, w: 5, d: 2 },
    { kind: 'vinedo', x: 1, z: 20, w: 5, d: 2 },
    { kind: 'casa_jonia', x: 8, z: 17, w: 2, d: 2 },
    { kind: 'casa_jonia', x: 11, z: 17, w: 2, d: 2 },
    { kind: 'casa_jonia', x: 8, z: 20, w: 2, d: 1 },
    { kind: 'casa_jonia', x: 11, z: 20, w: 2, d: 1 },
    { kind: 'casa_jonia', x: 31, z: 17, w: 2, d: 2 },
    { kind: 'casa_jonia', x: 34, z: 17, w: 2, d: 2 },
    { kind: 'casa_jonia', x: 31, z: 20, w: 2, d: 2 },
    { kind: 'casa_jonia', x: 38, z: 17, w: 2, d: 2 },
    { kind: 'casa_jonia', x: 41, z: 17, w: 2, d: 2 },
    { kind: 'nave_negra', x: 5, z: 24, w: 4, d: 1 },
    { kind: 'nave_negra', x: 31, z: 24, w: 4, d: 1, color: '#d8c8a8' },
    { kind: 'nave_negra', x: 15, z: 27, w: 5, d: 1 },
    { kind: 'nave_negra', x: 36, z: 28, w: 4, d: 1, color: '#c8a888' },
  ],
  theme: {
    sky: '#a8d0f0', fog: '#e0e8f0', fogDensity: 0.012, ambient: '#fff0d8', sun: '#fff4d8',
    tiles: { '.': '#c8b88a', ',': '#a8a86a', p: '#c8a878', f: '#d8c8a8', s: '#e8d8a8', w: '#5a9ab8', '~': '#3a5a8a', m: '#9a8a74' },
    props: { tree: '#6a8a4a', trunk: '#6a5a4a', rock: '#a89a84', building: '#ece2cc', roof: '#a8543a' },
  },
  places: [
    { id: 'olivar', name: 'El olivar de la colina', text: 'Olivos viejos y retorcidos, en terrazas de piedra. Arriba, una roca grande con un asiento tallado.', x: 20, z: 3, r: 6 },
    { id: 'megaron', name: 'El mégaron del noble', text: 'La casa grande, con su porche de columnas de madera. Adentro, el hogar encendido; afuera, el patio donde se come y se escucha al aedo.', x: 22, z: 12, r: 3 },
    { id: 'agora', name: 'El ágora', text: 'La plaza de tierra apisonada donde se reúnen los hombres, se vende aceite y vino y se discute.', x: 22, z: 18, r: 4 },
    { id: 'templo', name: 'El templo', text: 'Un templo chico de madera y adobe, sobre una base de piedra. Adentro brilla la luz del altar.', x: 34, z: 12, r: 3 },
    { id: 'playa', name: 'La playa de las naves', text: 'Las naves negras se varan en la arena para pasar la noche. El mar brilla oscuro, color de vino.', x: 20, z: 24, r: 5 },
  ],
  wanderers: [
    { unit: 'alfarero', lines: ['Antes pintábamos solo franjas y meandros. Ahora mis clientes quieren guerreros, caballos y naves, como en los cantos.', 'Un ánfora bien hecha guarda el aceite un año entero. Una rajada lo pierde en una noche.', 'Desde que bajó esa luz morada, mis vasos se rajan solos. Y lo que tenían adentro se olvida.'] },
    { unit: 'mercader_fenicio', lines: ['¡Telas teñidas de púrpura, de Tiro! Cada gota de tinte sale de un caracol de mar.', 'Llevo las cuentas con veintidós letras. Los griegos las copiaron y les pusieron vocales: alfa, épsilon, iota…', 'Con las letras se guarda la voz. Algún día alguien escribirá lo que canta el viejo aedo.'] },
    { unit: 'tejedora', lines: ['Tejo como Penélope, la del canto: de día. Pero yo no destejo de noche, ¡que tengo que vender la tela!', 'Las pesas de barro tensan los hilos del telar. Sin ellas, la tela sale floja.', 'Anoche el aedo cantó a Héctor despidiéndose de su hijito. Lloró todo el patio.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_aprendiz', x: 38, z: 15, unit: 'aprendiz_aedo', facing: Math.PI,
      talks: [
        { if: { notFlag: 'aprendiz_hablo' }, lines: [
          { who: 'aprendiz_aedo', text: '¡Huésped! Bienvenido a Quíos. Primero se come y se descansa; después se pregunta quién eres. Así es la costumbre.' },
          { who: 'aprendiz_aedo', text: 'Soy alumno del aedo, el viejo Homero. Me enseña los cantos de Troya de oído, verso por verso.' },
          { who: 'aprendiz_aedo', text: 'Pero desde que bajó esa luz morada, la gente se olvida de los cantos. Y en la playa, de noche, una sombra del maestro grita que nadie cante. Él está en el patio del mégaron, al otro lado de la calle.' },
        ], actions: [{ codex: 'lugar:quios_lm' }, { flag: 'aprendiz_hablo' }, { give: 'higos_queso' }] },
        { if: { flag: 'homero_final' }, lines: [{ who: 'aprendiz_aedo', text: 'El maestro dice que algún día seré aedo. «Canta lo que viste», me dice. Eso haré.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'aprendiz_aedo', text: 'Toma higos y queso. Un huésped nunca se va con hambre.' }], actions: [{ heal: true }, { toast: 'El aprendiz te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_homero', x: 24, z: 13, unit: 'homero_750', facing: 0,
      talks: [
        { if: { notFlag: 'homero_hablo' }, lines: [
          { who: 'homero_750', text: 'Pasos nuevos. Siéntate, huésped. No te veo, pero oigo que vienes de lejos: de más lejos que nadie.' },
          { who: 'homero_750', text: 'Canto la cólera de Aquiles y el regreso de Ulises. No los leo: no hay nada escrito. Los tengo aquí, en la memoria, y los armo cada noche con fórmulas, como un tejedor arma su tela.' },
          { who: 'yo', text: '¿Y la sombra de la playa?' },
          { who: 'homero_750', text: 'Es mía. La Entropía la hizo con mi miedo: que un día nadie cante, y los héroes de Troya se mueran del todo. Porque un héroe vive mientras alguien lo nombra.' },
          { who: 'homero_750', text: 'Toma: así corre Aquiles en mis versos, «el de los pies ligeros». Y ayúdame con tres cosas: la Ilíada, la Odisea y cómo se canta sin escribir.' },
        ], actions: [{ learn: 'carta_epiteto' }, { codex: 'concepto:epitetos' }, { codex: 'celebre:homero' }, { flag: 'homero_hablo' }, { toast: 'Nueva carta: El de los pies ligeros (sigue el ritmo del verso)' }] },
        { if: { all: [{ flag: 'homero_libre' }, { notFlag: 'homero_final' }] }, lines: [
          { who: 'homero_750', text: 'Mi sombra se calló. Esta noche se canta otra vez en el patio.' },
          { who: 'homero_750', text: 'Canta lo que viste. Así no muere.' },
          { who: 'homero_750', text: 'Llévate esta copita: alguien rayó en ella unas letras con un verso. Los cantos empiezan a escribirse. Y más higos, que el camino es largo.' },
        ], actions: [{ give: 'copa_nestor' }, { give: 'higos_queso', qty: 2 }, { codex: 'concepto:vida_homero' }, { codex: 'lugar:piedra_maestro_lm' }, { flag: 'homero_final' }] },
        { if: { all: [{ flagsCount: ['exp_iliada', 'exp_odisea', 'exp_oral'], min: 3 }, { notFlag: 'exp_cantos' }] }, lines: [
          { who: 'homero_750', text: 'Bien. Ahora canta conmigo, junto al hogar. La Entropía me revolvió los cantos: los epítetos, el orden de los episodios y sus partes.' },
        ] },
        { if: { flag: 'exp_cantos' }, lines: [{ who: 'homero_750', text: 'Ve a la playa cuando caiga la noche. Si mi sombra trae el caballo de madera, recuerda el orden en que pasaron las cosas.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'homero_750', text: 'Descansa junto al fuego. El canto espera.' }], actions: [{ heal: true }, { toast: 'Homero te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_anfitrion', x: 20, z: 13, unit: 'anfitrion_quios', facing: 0,
      talks: [
        { if: { notFlag: 'tr_anfitrion' }, lines: [
          { who: 'anfitrion_quios', text: 'Bienvenido a mi casa, huésped. Come, bebe, y después dime quién eres y de dónde vienes. Zeus protege a los huéspedes.' },
          { who: 'anfitrion_quios', text: 'Esta noche canta el aedo. Cuando canta a Héctor, hasta los guerreros lloran.' },
        ], actions: [{ flag: 'tr_anfitrion' }, { heal: true }] },
        { lines: [{ who: 'anfitrion_quios', text: 'En mi casa nadie se queda sin pan. Ni sin canto.' }], actions: [{ heal: true }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_iliada', x: 4, z: 12, model: 'sign',
      talks: [
        { if: { notFlag: 'exp_iliada' }, lines: [{ who: 'narrador', text: 'En el alfar, un ánfora grande recién pintada: guerreros con escudos, carros de caballos y, en el medio, un héroe tendido que lloran todos.' }],
          actions: [{ reto: { concepts: ['iliada'], count: 2, pass: 2, title: 'La Ilíada' }, onPass: [{ flag: 'exp_iliada' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'La pintura se borronea. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La cólera, la pérdida y, al final, la piedad.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_odisea', x: 11, z: 24, model: 'sign',
      talks: [
        { if: { notFlag: 'exp_odisea' }, lines: [{ who: 'narrador', text: 'Junto a una nave varada, unos marineros reparan una vela y cuentan historias de un viaje que duró diez años: cíclopes, sirenas, una hechicera.' }],
          actions: [{ reto: { concepts: ['odisea'], count: 2, pass: 2, title: 'La Odisea' }, onPass: [{ flag: 'exp_odisea' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'Una ola se lleva el cuento. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Volver a casa puede ser la aventura más larga.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_oral', x: 6, z: 3, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_oral' }, lines: [{ who: 'narrador', text: 'La piedra del maestro, en lo alto de la colina. Desde el asiento tallado se ve el mar. Aquí, dicen, el aedo enseñaba a cantar sin escribir una sola letra.' }],
          actions: [{ reto: { concepts: ['tradicion_oral'], count: 2, pass: 2, title: 'La tradición oral' }, onPass: [{ flag: 'exp_oral' }, { codex: 'lugar:piedra_maestro_lm' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'El viento se lleva el verso. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Lo que se canta de memoria cambia un poco cada vez, y no se pierde mientras alguien lo cante.' }] },
      ],
    },
    {
      kind: 'sign', id: 'hogar_cantos', x: 22, z: 13, model: 'altar',
      talks: [
        { if: { all: [{ flagsCount: ['exp_iliada', 'exp_odisea', 'exp_oral'], min: 3 }, { notFlag: 'exp_cantos' }] },
          lines: [{ who: 'narrador', text: 'El hogar del patio, con el fuego encendido. Alrededor, los bancos para los que escuchan. La fórminx del aedo está apoyada en una columna.' }],
          actions: [{ minijuego: { tipo: 'aedo', concepts: ['epitetos', 'in_medias_res', 'estructura_relato'], title: 'Los cantos de Homero' },
            onWin: [{ flag: 'exp_cantos' }, { give: 'higos_queso' }, { toast: '¡El canto vuelve! Cuando caiga la noche, ve a la playa' }], onLose: [{ toast: 'Un verso a la vez, y recuerda qué pasó primero. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_cantos' }, lines: [{ who: 'narrador', text: 'El fuego sigue encendido. ¿Cantar otra vez?' }],
          actions: [{ minijuego: { tipo: 'aedo', concepts: ['epitetos', 'in_medias_res', 'estructura_relato'], title: 'Otro canto' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'El hogar del patio. El aedo quiere primero que hagas sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_olivar', x: 40, z: 2, items: [{ id: 'higos_queso', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_olivar' },
    { kind: 'chest', id: 'cofre_playa', x: 1, z: 25, items: [{ id: 'higos_queso' }], coins: 20 },
    { kind: 'enemy', id: 'anforas_olivar', x: 12, z: 3, group: ['anfora_geometrica', 'anfora_geometrica', 'anfora_geometrica'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'cascos_olivar', x: 30, z: 3, group: ['casco_bronce', 'casco_bronce'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_agora', x: 31, z: 15, group: ['casco_bronce', 'anfora_geometrica'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_calle', x: 18, z: 20, group: ['anfora_geometrica', 'casco_bronce', 'anfora_geometrica'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_playa', x: 26, z: 24, group: ['casco_bronce', 'anfora_geometrica', 'casco_bronce'], level: 3, spread: 2 },
    {
      kind: 'exit', id: 'playa_noche', x: 21, z: 25, zone: 'playa_quios', to: [10, 2], label: 'Esperar la noche en la playa',
      lockedUnless: { flag: 'exp_cantos' }, locked: 'Todavía es de día. El aedo dice que primero cantes con él junto al hogar.',
    },
    { kind: 'exit', id: 'salida_archivo_ho', x: 43, z: 15, field: 'archivo', zone: 'vestibulo', to: [39, 6], label: 'Volver al Archivo' },
  ],
};

// ----- La playa de Quíos, de noche (arena): arena, rocas al norte, braseros encendidos y dos naves negras en el agua -----
const playa_quios: MapDef = {
  id: 'playa_quios', name: 'La playa, de noche', music: 'combate',
  rows: [
    'mmmmmmmmmmsmmmmmmmmmm',
    'msssssssssssssssssssm',
    'msssssssssssssssssssm',
    'mssZssssssssssssZsssm',
    'msssssssssssssssssssm',
    'msssssssssssssssssssm',
    'msssssssssssssssssssm',
    'msssssssssssssssssssm',
    'msssssssssssssssssssm',
    'msssssssssssssssssssm',
    'msssssssssssssssssssm',
    'msssssssssssssssssssm',
    'msssssssssssssssssssm',
    'msssZssssssssssZssssm',
    'msssssssssssssssssssm',
    'msssssssssssssssssssm',
    'msssssssssssssssssssm',
    'wwwwwwwwwwwwwwwwwwwww',
    '~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~',
  ],
  spawn: [10, 2],
  structures: [
    { kind: 'brasero', x: 3, z: 3, w: 1, d: 1 },
    { kind: 'brasero', x: 16, z: 3, w: 1, d: 1 },
    { kind: 'brasero', x: 4, z: 13, w: 1, d: 1 },
    { kind: 'brasero', x: 15, z: 13, w: 1, d: 1 },
    { kind: 'nave_negra', x: 3, z: 18, w: 4, d: 1 },
    { kind: 'nave_negra', x: 13, z: 19, w: 5, d: 1 },
  ],
  theme: {
    sky: '#140a1e', fog: '#1e1428', fogDensity: 0.016, ambient: '#a898c8', sun: '#ffd8b0',
    tiles: { s: '#b8a880', w: '#3a4a7a', '~': '#2a1a3a', m: '#5a5068' },
    props: { tree: '#3a5a2a', trunk: '#4a3a2a', rock: '#6a6070', building: '#6a5a4a', roof: '#4a3a3a' },
  },
  places: [{ id: 'playa_noche', name: 'La playa, de noche', text: 'Las fogatas iluminan la arena. El mar está negro y brilla como el vino. Alguien grita que nadie cante.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_homero', x: 10, z: 12, group: ['eco_homero_750'], level: 5, boss: true,
      intro: [
        { who: 'eco_homero_750', text: 'Llegaste a mi playa. Escucha: nada. Ni un verso. Así está mejor. Que nadie recuerde. Que nadie cante.' },
        { who: 'yo', text: 'Si nadie canta, Aquiles y Héctor se mueren del todo.' },
        { who: 'eco_homero_750', text: 'Todo se muere. Hasta Troya. ¿Para qué recordar?…' },
        { who: 'homero_750', text: '(Desde el patio, lejos) ¡Si trae el caballo, recuerda qué pasó primero! ¡Y canta, aunque tiemble la voz!' },
      ],
      onWin: [{ flag: 'homero_libre' }, { celebre: 'homero' }, { fichas: 2 }, { toast: '¡El eco vuelve a cantar: Homero queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_homero_libre', x: 10, z: 9, unit: 'c_homero', if: { flag: 'homero_libre' },
      talks: [
        { if: { notFlag: 'homero_libre_hablo' }, lines: [
          { who: 'c_homero', text: 'Gracias. La Entropía me había dejado mudo, con miedo de que todo se olvide.' },
          { who: 'c_homero', text: 'Canta lo que viste. Así no muere.' },
          { who: 'c_homero', text: 'Hay más luces en tu Archivo. Y más cantos por cantar. Ve.' },
        ], actions: [{ flag: 'homero_libre_hablo' }] },
        { lines: [{ who: 'c_homero', text: 'Háblame, musa, del hombre de muchos caminos…' }] },
      ],
    },
    { kind: 'exit', id: 'salida_playa', x: 10, z: 0, zone: 'quios', to: [21, 23], label: 'Volver a la ciudad', lockedUnless: { flag: 'homero_libre' }, locked: 'Las rocas no dejan pasar: el olvido tapa el camino.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'literatura_homero', name: 'Literatura: el canto que no se olvida', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz color vino hacia Quíos, hacia 750 a. C.', done: { flag: 'zona:quios' }, target: 'portal_homero', zone: 'vestibulo' },
      { text: 'Habla con el aprendiz de aedo en la calle', done: { flag: 'aprendiz_hablo' }, target: 'npc_aprendiz', zone: 'quios' },
      { text: 'Encuentra a Homero en el patio del mégaron', done: { flag: 'homero_hablo' }, target: 'npc_homero', zone: 'quios' },
      { text: 'Haz las tres pruebas: la Ilíada, la Odisea y la tradición oral', done: { flagsCount: ['exp_iliada', 'exp_odisea', 'exp_oral'], min: 3 } },
      { text: 'Canta con Homero junto al hogar del patio', done: { flag: 'exp_cantos' }, target: 'hogar_cantos', zone: 'quios' },
      { text: 'Vence al eco de Homero en la playa, de noche', done: { flag: 'homero_libre' }, target: 'playa_noche', zone: 'quios' },
      { text: 'Habla con Homero, ya libre', done: { flag: 'homero_libre_hablo' }, target: 'npc_homero_libre', zone: 'playa_quios' },
      { text: 'Vuelve con Homero al patio del mégaron', done: { flag: 'homero_final' }, target: 'npc_homero', zone: 'quios' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_homero' }, { toast: 'Época completa: Quíos, hacia 750 a. C. Homero se une a tus célebres.' }],
  },
  {
    id: 'olivar_quios', name: 'Entre los olivos', startIf: { flag: 'aprendiz_hablo' },
    steps: [{ text: 'Busca el cofre escondido en el olivar del noreste', done: { flag: 'secreto_olivar' } }],
    reward: [{ coins: 20 }],
  },
];

export const HOMERO = { units, abilities, items, maps: [quios, playa_quios], concepts, challenges, celebrities: [], landmarks, quests };
