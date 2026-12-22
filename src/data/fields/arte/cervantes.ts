// Arte, época 6: Madrid, enero de 1605. En la imprenta de Juan de la Cuesta, en la calle de Atocha, termina de
// imprimirse El ingenioso hidalgo don Quijote de la Mancha, de Miguel de Cervantes, que tiene 57 años y vive en
// Valladolid, donde está la Corte. En el juego viene a Madrid a ver salir su libro (licencia: no consta que estuviera).
// La ciudad: el Alcázar de los reyes al oeste, sobre el Manzanares; la calle Mayor hasta la Puerta del Sol con su
// fuente; la plaza del Arrabal (la futura Plaza Mayor) con su mercado; la calle de Atocha con la imprenta, y el corral
// de comedias del Príncipe, donde triunfa Lope de Vega. La Entropía soltó aquí al eco de Cervantes, que quiere que
// los gigantes sean gigantes: libros de caballerías que vuelan, yelmos encantados que caminan, versos que no se
// pueden medir. Hay tres pruebas (el libro, el teatro y el autor), el minijuego El verso y el eco en los campos de
// La Mancha, donde se transforma en el gigante de los molinos e invoca los molinos. Rigor: escolar.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import type { VersoDef } from '../../../game/verso';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Cervantes)
  { id: 'carta_sinalefa', name: 'Sinalefa', icon: 'triple', field: 'arte', description: 'Junta a los enemigos que están pegados y les da un solo golpe a todos, como dos vocales que se vuelven una sílaba. En el QTE, lleva el ritmo del verso.', element: 'ingenio', kind: 'attack', shape: 'area', range: 4, area: 1.3, power: 6, cost: 3, cooldown: 2, fx: 'blast', qte: 'ritmo', color: '#d8a840', concept: 'metrica' },
  // Enemigos
  { id: 'aventura_fingida', name: 'Aventura fingida', field: 'arte', description: 'Le lanza al héroe un capítulo entero de encantadores y gigantes. Marea.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#e8dcc0', status: [{ id: 'confundido', turns: 1, chance: 0.2 }] },
  { id: 'bacinazo', name: 'Bacinazo', field: 'arte', description: 'Un golpe de bacía de latón, que suena como una campana.', element: 'fisico', kind: 'attack', shape: 'single', range: 1, power: 6, cost: 1, cooldown: 1, fx: 'slash', color: '#d8a840', status: [{ id: 'ralentizado', turns: 1, chance: 0.25 }] },
];

const items: ItemDef[] = [
  { id: 'ejemplar_1605', name: 'Un Quijote de 1605', field: 'arte', kind: 'reliquia', rarity: 'historico', color: '#d8a840', perks: { energy: 0.05, crit: 0.04 },
    description: 'Un ejemplar recién salido de la imprenta de Juan de la Cuesta, todavía con olor a tinta.',
    lore: 'La primera edición tenía erratas por todas partes: al rucio de Sancho se lo roban en un capítulo y en el siguiente aparece otra vez, sin explicación. Cervantes se rió de eso en la segunda parte.' },
  { id: 'duelos_quebrantos', name: 'Duelos y quebrantos', field: 'arte', kind: 'consumible', description: 'Huevos con torreznos, lo que comía don Quijote los sábados. Recupera 25 de vida.', heal: 25, color: '#e8b040' },
];

const CERV_MODEL: UnitDef['model'] = { skin: '#f0c8a8', body: '#1e1e24', legs: '#1e1e24', accent: '#3a3a42', hair: { style: 'receding', color: '#8a7a68' }, top: 'doublet', accessories: ['collar', 'goatee', 'mustache'], accessoryColor: '#f4f0e8', mouth: 'smirk', build: 'slim', gear: { main: { shape: 'quill', color: '#f4f0e8' } } };

const units: UnitDef[] = [
  {
    id: 'cervantes_1605', name: 'Cervantes', title: 'Soldado y escritor, 57 años', field: 'arte',
    model: CERV_MODEL,
    stats: { hp: 26, atk: 5, def: 3, mov: 3, spd: 5, energy: 7 }, element: 'ingenio', abilities: [],
    bio: 'Fue soldado, cautivo, recaudador de impuestos y preso. Escribió comedias que casi nadie recuerda y poemas que él mismo decía que no le salían. A los 57 años, por fin, sale de la imprenta un libro suyo que va a leer todo el mundo.',
  },
  {
    id: 'juan_cuesta', name: 'Juan de la Cuesta', title: 'Impresor de la calle de Atocha', field: 'arte',
    model: { skin: '#e8b890', body: '#3a3028', legs: '#2a2420', accent: '#8a7050', hair: { style: 'buzz', color: '#3a2a20' }, top: 'vest', accessories: ['full_beard'], accessoryColor: '#3a2a20', mouth: 'serious', build: 'broad', gear: { main: { shape: 'book', color: '#f0e4c4' } } },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Tiene el taller de imprenta en la calle de Atocha. Imprime lo que le encargan los libreros: sermones, comedias, y ahora una novela de un hidalgo loco. Lleva las manos negras de tinta.',
  },
  {
    id: 'francisco_robles', name: 'Francisco de Robles', title: 'Librero del rey', field: 'arte',
    model: { skin: '#f0c8a8', body: '#2a2a42', legs: '#1e1e2a', accent: '#c8a040', hair: { style: 'slick', color: '#2a1e18' }, top: 'doublet', accessories: ['collar', 'mustache'], accessoryColor: '#f4f0e8', mouth: 'smile', gear: { main: { shape: 'scroll', color: '#f0e4c4' } } },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Le compró a Cervantes los derechos del Quijote, pagó la impresión y lo vende en su tienda. Si el libro gusta, el negocio es suyo; Cervantes cobra una vez y nada más.',
  },
  {
    id: 'comica', name: 'Cómica de la compañía', title: 'Actriz del corral del Príncipe', field: 'arte',
    model: { skin: '#f4d0b8', body: '#8a2a3a', legs: '#8a2a3a', accent: '#e8c040', hair: { style: 'updo', color: '#2a1a14' }, top: 'dress', accessories: ['collar', 'earrings'], accessoryColor: '#f4f0e8', mouth: 'smile', gear: { main: { shape: 'fan', color: '#e8c040' } } },
    stats: { hp: 20, atk: 4, def: 2, mov: 3, spd: 6, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Hace de dama en las comedias de Lope. En España las mujeres pueden actuar desde 1587, con licencia; en Londres, en cambio, los papeles de mujer los hacen muchachos.',
  },
  {
    id: 'aguador', name: 'Aguador', title: 'Reparte agua de la fuente', field: 'arte',
    model: { skin: '#d8a882', body: '#6a5a3a', legs: '#4a3a2a', accent: '#b8704a', hair: { style: 'messy', color: '#3a2a1a' }, accessories: ['cap', 'stubble'], accessoryColor: '#6a4a2a', top: 'shirt', mouth: 'smile', build: 'broad' },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Llena sus cántaros de barro en la fuente de la Puerta del Sol y los lleva a las casas, de puerta en puerta, por un par de maravedís.',
  },
  {
    id: 'libro_caballerias', name: 'Libro de caballerías', title: 'Le secó el seso a un hidalgo', field: 'arte',
    model: { shape: 'monster', monster: 'libro_caballerias', skin: '#7a3a22', body: '#7a3a22', accent: '#e8c040', eyes: '#c23cff', scale: 0.85 },
    stats: { hp: 14, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['aventura_fingida'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'duelos_quebrantos', chance: 0.2 }],
    bio: 'Uno de los libros de caballerías de la biblioteca de don Quijote, de los que el cura y el barbero quemaron. La Entropía lo sacó del fuego y le dio alas.',
    lesson: 'Los libros de caballerías contaban aventuras de caballeros andantes, gigantes y encantadores, y eran los más leídos del siglo XVI. Cervantes escribió el Quijote para burlarse de ellos, y le salió algo mucho más grande: la primera novela moderna.',
  },
  {
    id: 'yelmo_mambrino', name: 'Yelmo de Mambrino', title: 'Una bacía con piernas', field: 'arte',
    model: { shape: 'monster', monster: 'yelmo', skin: '#d8a840', body: '#d8a840', accent: '#9aa0a8', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['bacinazo'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Una bacía de barbero, de latón, que la Entropía puso a caminar sobre una armadura vacía. Brilla al sol como si fuera de oro.',
    lesson: 'En el Quijote, un barbero se pone la bacía en la cabeza para protegerse de la lluvia, y don Quijote ve brillar el latón y jura que es el yelmo encantado del rey moro Mambrino. Sancho ve una bacía. Los dos miran lo mismo y ven cosas distintas: de eso se trata el libro.',
  },
  {
    id: 'eco_cervantes_1605', name: 'El eco de Cervantes', title: 'Que los gigantes sean gigantes', field: 'arte',
    model: { ...CERV_MODEL, mouth: 'frown', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'spear', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 76, atk: 7, def: 4, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['lanzazo', 'aventura_fingida', 'bacinazo'],
    special: { name: 'Libros en llamas', shout: '¡Que vuelvan todos los libros de caballerías!', color: '#d8a840', every: 13, steps: [
      { kind: 'summon', ids: ['libro_caballerias'] }, { kind: 'zones', at: 0.4, pattern: 'anillos', power: 5, color: '#d8a840' } ] },
    boss: true, xp: 120, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El gigante de los molinos', text: 'El eco levanta la lanza contra el molino más cercano… y se mete adentro. La torre de cal se arranca del suelo, abre dos ventanas como ojos y empieza a girar las aspas como brazos.', minijuego: 'verso',
        arena: { sky: '#c8d8e8', fog: '#e0d8c0', light: '#fff0c8' },
        model: { shape: 'monster', monster: 'gigante_molino', skin: '#f4f0e6', body: '#f4f0e6', accent: '#6a4a2a', eyes: '#c23cff', scale: 1.3 },
        summon: ['yelmo_mambrino', 'libro_caballerias'] },
      { atHp: 0.3, name: 'Los molinos', text: 'Todos los molinos del campo giran a la vez. ¿Son gigantes? Mira dos veces.', haste: 1.15, special: INVOCACIONES.cervantes,
        hazard: { name: 'Polvareda de rebaños', every: 4, count: 3, power: 5, color: '#e8d8b0', status: [{ id: 'confundido', turns: 1, chance: 0.25 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Cervantes. Quiere que los gigantes sean gigantes, que los molinos lo sean siempre, y que nadie pueda volver a mirar dos veces.',
    lesson: 'Don Quijote ve gigantes y Sancho ve molinos. Cervantes no se ríe solo del loco: muestra que cada uno mira el mundo a su manera, y que a veces la locura del soñador y la cordura del práctico se necesitan.',
    exam: ['metrica', 'vida_cervantes'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'quijote', field: 'arte', name: 'El Quijote', topic: 'cervantes',
    summary: 'El ingenioso hidalgo don Quijote de la Mancha salió en enero de 1605, impreso en Madrid por Juan de la Cuesta. Cuenta la historia de Alonso Quijano, un hidalgo pobre de un pueblo de La Mancha que lee tantos libros de caballerías que se vuelve loco y sale a los caminos como caballero andante, con su caballo flaco Rocinante, su escudero Sancho Panza (un labrador práctico y glotón) y una dama a la que nunca ha visto: Dulcinea del Toboso, que en verdad es una campesina, Aldonza Lorenzo. Ataca molinos creyendo que son gigantes y rebaños creyendo que son ejércitos. Empezó como burla de los libros de caballerías y se volvió la primera novela moderna. La segunda parte salió en 1615.',
    example: ['En 1614 un tal Avellaneda publicó una segunda parte falsa. Cervantes se vengó en la verdadera: sus personajes se encuentran con gente que leyó la falsa y se ríen de ella.', 'Después de la Biblia, es uno de los libros más traducidos del mundo.'] },
  { id: 'metrica', field: 'arte', name: 'Medir un verso', topic: 'cervantes', ability: 'carta_sinalefa',
    summary: 'Los versos se miden por sílabas, pero no exactamente como al separar palabras. Primero se cuentan todas las sílabas. Después se juntan las sinalefas: si una palabra termina en vocal y la siguiente empieza por vocal (o por h y vocal), las dos vocales se dicen en una sola sílaba. Por último se mira la última palabra: si es aguda (con la fuerza al final, como «canción»), se suma una sílaba; si es esdrújula (como «pájaro»), se resta una; si es llana, se deja igual. El octosílabo (ocho) es el verso de los romances y las canciones populares; el endecasílabo (once), el del soneto, llegó de Italia con Garcilaso.',
    example: ['«Vo·to a Dios que me es·pan·ta es·ta gran·de·za»: 14 sílabas, 3 sinalefas, termina en llana: 11.', '«que es mi Dios la li·ber·tad»: 8 sílabas, 1 sinalefa y termina en aguda: 8.'] },
  { id: 'rima_esquema', field: 'arte', name: 'La rima y las estrofas', topic: 'cervantes',
    summary: 'Dos versos riman si suenan igual desde la última vocal fuerte. En la rima consonante se repite todo, vocales y consonantes («canción» y «corazón»: -ón). En la asonante solo se repiten las vocales («Sancho» y «campo»: a-o). Para escribir cómo riman los versos de una estrofa se les pone una letra: la misma a los que riman entre sí, y un guion al que no rima. Así, una redondilla (cuatro octosílabos) es ABBA; un soneto tiene 14 endecasílabos, ABBA ABBA y dos tercetos, y un romance rima en asonante los versos pares y deja sueltos los impares. En los libros se usan minúsculas para los versos cortos y mayúsculas para los largos; en el juego, siempre mayúsculas.',
    example: ['«Hombres necios que acusáis / a la mujer sin razón, / sin ver que sois la ocasión / de lo mismo que culpáis»: ABBA, una redondilla.', 'El Quijote empieza con poemas en broma escritos por caballeros de los libros de caballerías.'] },
  { id: 'siglo_oro', field: 'arte', name: 'El Siglo de Oro y los corrales', topic: 'cervantes',
    summary: 'Entre el siglo XVI y el XVII, España vivió su Siglo de Oro de las letras: Garcilaso, Cervantes, Lope de Vega, Góngora, Quevedo y después Calderón. El teatro se hacía en los corrales de comedias, patios entre casas: el público pobre miraba de pie en el patio, los ricos desde los aposentos de las ventanas, y las mujeres en la cazuela, una galería aparte. A diferencia de Inglaterra, en España las mujeres podían actuar desde 1587. El rey de los corrales era Lope de Vega, que escribió cientos de comedias de tres actos que mezclaban lo trágico y lo cómico. Madrid era la capital desde 1561, pero entre 1601 y 1606 la Corte se mudó a Valladolid.',
    example: ['En Madrid había dos corrales: el de la Cruz (1579) y el del Príncipe (1583). Donde estaba el del Príncipe hoy está el Teatro Español.', 'Cervantes llamó a Lope «monstruo de naturaleza» por lo mucho que escribía. Él también quiso triunfar en los corrales y no pudo.'] },
  { id: 'vida_cervantes', field: 'arte', name: 'Cervantes, el manco de Lepanto', topic: 'cervantes',
    summary: 'Miguel de Cervantes (1547-1616) nació en Alcalá de Henares, hijo de un cirujano pobre que iba de ciudad en ciudad. De joven se fue a Italia y se hizo soldado. En la batalla naval de Lepanto (1571), con fiebre, pidió pelear igual y recibió tres disparos: perdió el uso de la mano izquierda. Volviendo a España, en 1575, lo capturaron unos piratas y pasó cinco años cautivo en Argel; intentó escaparse cuatro veces. Ya en España fue recaudador de impuestos, y por unas cuentas que no cuadraban estuvo preso en Sevilla, donde, según cuenta, se le ocurrió el Quijote. Murió en Madrid en abril de 1616, el mismo año que Shakespeare.',
    example: ['Está enterrado en el convento de las Trinitarias de Madrid: los frailes trinitarios eran los que lo habían rescatado de Argel.', 'Escribió también las Novelas ejemplares (1613), cuentos largos que imitaban la vida de la calle.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'arte' } as ChallengeDef);
const vs = (x: VersoDef) => x;
const challenges: ChallengeDef[] = [
  // El verso: medir
  r({ id: 'cv_me_1', concept: 'metrica', kind: 'verso', prompt: 'La primera línea del Quijote es prosa… pero se puede medir como un verso.',
    verso: vs({ modo: 'medir', versos: ['En un lu·gar de la Man·cha'], metro: 8, autor: 'Cervantes, el Quijote (1605)' }),
    explain: 'Ocho: en, un, lu, gar, de, la, Man, cha. No hay sinalefas y «Mancha» es llana. Sin querer, la primera línea del Quijote es un octosílabo, el verso de los romances.' }),
  r({ id: 'cv_me_2', concept: 'metrica', kind: 'verso', prompt: 'Jorge Manrique, a la muerte de su padre. ¿Cuántas sílabas?',
    verso: vs({ modo: 'medir', versos: ['Re·cuer·de el al·ma dor·mi·da'], metro: 8, autor: 'Jorge Manrique, Coplas por la muerte de su padre (1476)' }),
    explain: 'Nueve sílabas y una sinalefa («de‿el»): ocho. Es el primer verso de las Coplas, que todo el Siglo de Oro se sabía de memoria.' }),
  r({ id: 'cv_me_3', concept: 'metrica', kind: 'verso', prompt: 'Garcilaso trajo de Italia un verso largo. ¿Cuántas sílabas tiene?',
    verso: vs({ modo: 'medir', versos: ['Co·rrien·tes a·guas, pu·ras, cris·ta·li·nas'], metro: 11, autor: 'Garcilaso de la Vega, Égloga I (hacia 1535)' }),
    explain: 'Once, y sin sinalefas: cada palabra que termina en vocal va seguida de una consonante. Es el endecasílabo, el verso del soneto.' }),
  r({ id: 'cv_me_4', concept: 'metrica', kind: 'verso', prompt: 'El soneto que Cervantes decía que era lo mejor que había escrito. Mide el primer verso.', level: 2,
    verso: vs({ modo: 'medir', versos: ['Vo·to a Dios que me es·pan·ta es·ta gran·de·za'], metro: 11, autor: 'Cervantes, Al túmulo del rey Felipe II (1598)' }),
    explain: 'Catorce sílabas y tres sinalefas: «to‿a», «me‿es» y «ta‿es». 14 − 3 = 11. Cervantes lo llamó «honra principal de mis escritos».' }),
  r({ id: 'cv_me_5', concept: 'metrica', kind: 'verso', prompt: 'Este verso termina en una palabra aguda. ¿Cuántas sílabas cuenta?', level: 2,
    verso: vs({ modo: 'medir', versos: ['un ve·le·ro ber·gan·tín'], metro: 8, autor: 'José de Espronceda, Canción del pirata (1835)' }),
    explain: 'Siete sílabas, y «bergantín» es aguda: se suma una. 7 + 1 = 8. La voz se queda en la última sílaba y suena como una más.' }),
  r({ id: 'cv_me_6', concept: 'metrica', kind: 'verso', prompt: 'Sinalefa y aguda en el mismo verso.', level: 3,
    verso: vs({ modo: 'medir', versos: ['que es mi Dios la li·ber·tad'], metro: 8, autor: 'José de Espronceda, Canción del pirata (1835)' }),
    explain: 'Ocho sílabas escritas, una sinalefa («que‿es») que resta una y la última palabra aguda que suma una: 8 − 1 + 1 = 8.' }),
  r({ id: 'cv_me_7', concept: 'metrica', kind: 'verso', prompt: 'Quevedo se burla de un narigón. Cuidado: en un lugar se juntan tres vocales.', level: 3,
    verso: vs({ modo: 'medir', versos: ['É·ra·se un hom·bre a u·na na·riz pe·ga·do'], metro: 11, autor: 'Francisco de Quevedo, A una nariz' }),
    explain: 'Catorce sílabas con tres sinalefas: «se‿un», y «bre‿a‿u», donde se juntan las vocales de tres palabras. 14 − 3 = 11.' }),
  // El verso: la rima
  r({ id: 'cv_ri_1', concept: 'rima_esquema', kind: 'verso', prompt: 'Busca la rima consonante.',
    verso: vs({ modo: 'rima', tipo: 'consonante', versos: ['En un lu·gar de la Man·cha'], opciones: ['plan·cha', 'ca·ma', 'mu·cho', 'Ro·ci·nan·te'] }),
    explain: 'Plancha: desde la vocal fuerte, «-ancha» suena igual. «Cama» solo repite las vocales a-a: es rima asonante, no consonante.' }),
  r({ id: 'cv_ri_2', concept: 'rima_esquema', kind: 'verso', prompt: 'Busca la rima asonante: solo las vocales.',
    verso: vs({ modo: 'rima', tipo: 'asonante', versos: ['Por el ca·mi·no va San·cho'], opciones: ['cam·po', 'mu·cho', 'ca·ma', 'lo·co'] }),
    explain: 'Campo: a-o, las mismas vocales que «Sancho» desde la sílaba fuerte. Las consonantes cambian (-ancho, -ampo): por eso es asonante.' }),
  r({ id: 'cv_ri_3', concept: 'rima_esquema', kind: 'verso', prompt: 'La última palabra es aguda. ¿Cuál rima en consonante?', level: 2,
    verso: vs({ modo: 'rima', tipo: 'consonante', versos: ['que es mi Dios la li·ber·tad'], opciones: ['ver·dad', 'can·tar', 'a·mor', 'ma·no'] }),
    explain: 'Verdad: en las agudas, la rima va desde la última vocal, «-ad». «Cantar» solo comparte la a: sería asonante.' }),
  r({ id: 'cv_ri_4', concept: 'rima_esquema', kind: 'verso', prompt: 'Busca la rima asonante de «grandeza».', level: 2,
    verso: vs({ modo: 'rima', tipo: 'asonante', versos: ['Vo·to a Dios que me es·pan·ta es·ta gran·de·za'], opciones: ['tie·rra', 'pe·rro', 'man·za·na', 'cie·lo'] }),
    explain: 'Tierra: e-a, como «grandeza». No es consonante, porque después de la e ya no suena igual (-eza, -erra).' }),
  r({ id: 'cv_ri_5', concept: 'rima_esquema', kind: 'verso', prompt: 'Don Quijote le escribe a su dama. ¿Qué rima en consonante?', level: 2,
    verso: vs({ modo: 'rima', tipo: 'consonante', versos: ['mi se·ño·ra Dul·ci·ne·a'], opciones: ['pe·le·a', 'ma·ña·na', 'ca·mi·no', 'ca·sa'] }),
    explain: 'Pelea: «-ea», igual que Dulcinea. La dama que don Quijote se inventó era en verdad una campesina, Aldonza Lorenzo.' }),
  // El verso: el esquema
  r({ id: 'cv_es_1', concept: 'rima_esquema', kind: 'verso', prompt: 'Sor Juana Inés de la Cruz, en México. ¿Cómo riman estos cuatro versos?', level: 2,
    verso: vs({ modo: 'esquema', versos: ['Hom·bres ne·cios que a·cu·sáis', 'a la mu·jer sin ra·zón,', 'sin ver que sois la o·ca·sión', 'de lo mis·mo que cul·páis:'], autor: 'Sor Juana Inés de la Cruz, Redondillas (1689)' }),
    explain: 'ABBA: «acusáis» rima con «culpáis», y «razón» con «ocasión». Cuatro octosílabos con ese esquema son una redondilla.' }),
  r({ id: 'cv_es_2', concept: 'rima_esquema', kind: 'verso', prompt: 'Lope de Vega escribe un soneto que explica cómo se escribe un soneto. El primer cuarteto:', level: 2,
    verso: vs({ modo: 'esquema', versos: ['Un so·ne·to me man·da ha·cer Vio·lan·te,', 'que en mi vi·da me he vis·to en tan·to a·prie·to;', 'ca·tor·ce ver·sos di·cen que es so·ne·to;', 'bur·la bur·lan·do van los tres de·lan·te.'], autor: 'Lope de Vega, La niña de plata' }),
    explain: 'ABBA: «Violante» con «delante», «aprieto» con «soneto». Así empiezan los sonetos: dos cuartetos ABBA.' }),
  r({ id: 'cv_es_3', concept: 'rima_esquema', kind: 'verso', prompt: 'El final del soneto de Lope: los dos tercetos.', level: 3,
    verso: vs({ modo: 'esquema', versos: ['Por el pri·mer ter·ce·to voy en·tran·do,', 'y pa·re·ce que en·tré con pie de·re·cho,', 'pues fin con es·te ver·so le voy dan·do.', 'Ya es·toy en el se·gun·do, y aún sos·pe·cho', 'que voy los tre·ce ver·sos a·ca·ban·do;', 'con·tad si son ca·tor·ce, y es·tá he·cho.'], autor: 'Lope de Vega, La niña de plata' }),
    explain: 'ABABAB: «entrando», «dando» y «acabando» por un lado; «derecho», «sospecho» y «hecho» por el otro. Catorce versos en total, «y está hecho».' }),
  r({ id: 'cv_es_4', concept: 'rima_esquema', kind: 'verso', prompt: 'Un romance viejo, de los que se cantaban por la calle. Aquí la rima es asonante.', level: 3,
    verso: vs({ modo: 'esquema', tipo: 'asonante', versos: ['¡Quién hu·bie·ra tal ven·tu·ra', 'so·bre las a·guas del mar', 'co·mo hu·bo el con·de Ar·nal·dos', 'la ma·ña·na de San Juan!'], autor: 'Romance del conde Arnaldos (anónimo, siglo XV)' }),
    explain: 'Los versos pares riman en asonante («mar» y «Juan», en a) y los impares quedan sueltos: -A-A. Así es el romance, y los personajes del Quijote citan romances a cada rato.' }),
  // El Quijote
  r({ id: 'cv_qu_1', concept: 'quijote', kind: 'opcion', prompt: '¿Por qué se vuelve loco don Quijote?',
    options: ['De tanto leer libros de caballerías', 'Por un golpe en la cabeza', 'Por un hechizo', 'De hambre'], answer: 0,
    explain: 'Lee de noche y de día, «del poco dormir y del mucho leer» se le seca el cerebro, y se cree caballero andante.' }),
  r({ id: 'cv_qu_2', concept: 'quijote', kind: 'vf', prompt: 'Los gigantes que ataca don Quijote son, en verdad, molinos de viento.', answer: true,
    explain: 'Verdadero: los brazos de los gigantes son las aspas. Sancho se lo avisa, pero don Quijote carga igual con su lanza.' }),
  r({ id: 'cv_qu_3', concept: 'quijote', kind: 'opcion', prompt: '¿Cómo se llama el escudero de don Quijote?',
    options: ['Sancho Panza', 'Rocinante', 'Dulcinea', 'Alonso Quijano'], answer: 0,
    explain: 'Rocinante es el caballo, Dulcinea la dama, y Alonso Quijano es el propio don Quijote antes de volverse loco.' }),
  r({ id: 'cv_qu_4', concept: 'quijote', kind: 'opcion', prompt: '¿En qué año salió la primera parte del Quijote?', level: 2,
    options: ['1605', '1492', '1700', '1810'], answer: 0,
    explain: 'En enero de 1605, impresa en Madrid por Juan de la Cuesta. La segunda parte salió diez años después, en 1615.' }),
  // Medir y rimar (preguntas)
  r({ id: 'cv_mt_1', concept: 'metrica', kind: 'opcion', prompt: 'En métrica, ¿qué es una sinalefa?',
    options: ['Juntar en una sílaba la vocal final de una palabra y la primera de la siguiente', 'Un verso que no rima', 'Una palabra aguda', 'Una estrofa de cuatro versos'], answer: 0,
    explain: 'En «Voto a Dios», «to» y «a» se dicen juntas: una sola sílaba.' }),
  r({ id: 'cv_mt_2', concept: 'metrica', kind: 'vf', prompt: 'Si un verso termina en palabra aguda, al medirlo se suma una sílaba.', answer: true, level: 2,
    explain: 'Verdadero. Y si termina en esdrújula, se resta una.' }),
  r({ id: 'cv_rm_1', concept: 'rima_esquema', kind: 'opcion', prompt: '¿Qué rima tienen «canción» y «corazón»?',
    options: ['Consonante', 'Asonante', 'No riman', 'Ninguna, porque son agudas'], answer: 0,
    explain: 'Consonante: desde la vocal fuerte suena todo igual, «-ón».' }),
  r({ id: 'cv_rm_2', concept: 'rima_esquema', kind: 'opcion', prompt: '¿Cuántos versos tiene un soneto?', level: 2,
    options: ['Catorce', 'Ocho', 'Diez', 'Veinte'], answer: 0,
    explain: 'Catorce endecasílabos: dos cuartetos y dos tercetos.' }),
  // El Siglo de Oro
  r({ id: 'cv_so_1', concept: 'siglo_oro', kind: 'opcion', prompt: '¿Dónde se representaban las comedias en el Madrid de 1605?',
    options: ['En los corrales de comedias, patios entre casas', 'En la catedral, los domingos', 'Solo en el Alcázar, para el rey', 'En la plaza de toros'], answer: 0,
    explain: 'El corral de la Cruz y el del Príncipe: patios con el escenario al fondo y el público de pie o en las ventanas.' }),
  r({ id: 'cv_so_2', concept: 'siglo_oro', kind: 'vf', prompt: 'En los teatros de España, a diferencia de los de Inglaterra, ya actuaban mujeres.', answer: true,
    explain: 'Verdadero: desde 1587 tenían licencia para actuar. En Londres, los papeles de mujer los hacían muchachos.' }),
  r({ id: 'cv_so_3', concept: 'siglo_oro', kind: 'opcion', prompt: '¿A quién llamó Cervantes «monstruo de naturaleza» por lo mucho que escribía?', level: 2,
    options: ['A Lope de Vega', 'A Shakespeare', 'A Garcilaso', 'A su librero'], answer: 0,
    explain: 'Lope escribió cientos de comedias; él decía que más de mil. Era el rey de los corrales.' }),
  r({ id: 'cv_so_4', concept: 'siglo_oro', kind: 'opcion', prompt: '¿En qué ciudad estaba la Corte del rey en 1605?', level: 3,
    options: ['En Valladolid', 'En Madrid', 'En Toledo', 'En Sevilla'], answer: 0,
    explain: 'De 1601 a 1606 la Corte estuvo en Valladolid; después volvió a Madrid para siempre. Por eso Cervantes vivía allá cuando salió su libro.' }),
  // Cervantes
  r({ id: 'cv_vi_1', concept: 'vida_cervantes', kind: 'opcion', prompt: '¿Dónde nació Cervantes?',
    options: ['En Alcalá de Henares', 'En Sevilla', 'En La Mancha', 'En Lepanto'], answer: 0,
    explain: 'En Alcalá de Henares, cerca de Madrid, en 1547. Lepanto es donde peleó; La Mancha, donde vive su personaje.' }),
  r({ id: 'cv_vi_2', concept: 'vida_cervantes', kind: 'opcion', prompt: '¿Qué le pasó a Cervantes en la batalla de Lepanto (1571)?',
    options: ['Perdió el uso de la mano izquierda', 'Ganó una corona', 'Escribió el Quijote', 'Se hizo rico'], answer: 0,
    explain: 'Por eso le dicen el Manco de Lepanto. Estaba con fiebre y pidió pelear igual.' }),
  r({ id: 'cv_vi_3', concept: 'vida_cervantes', kind: 'vf', prompt: 'Cervantes estuvo cinco años cautivo en Argel.', answer: true, level: 2,
    explain: 'Verdadero: lo capturaron unos piratas en 1575. Intentó escaparse cuatro veces, y en 1580 lo rescataron los frailes trinitarios.' }),
  r({ id: 'cv_vi_4', concept: 'vida_cervantes', kind: 'opcion', prompt: 'Según el prólogo, ¿dónde se le ocurrió a Cervantes el Quijote?', level: 2,
    options: ['En una cárcel', 'En un barco', 'En un palacio', 'En la universidad'], answer: 0,
    explain: 'Dice que nació «en una cárcel». Estuvo preso en Sevilla en 1597 por unas cuentas de impuestos que no cuadraban.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'imprenta_cuesta_lm', field: 'arte', name: 'La imprenta de Juan de la Cuesta', where: 'Madrid, 1605',
    text: 'En la calle de Atocha, número 87, se imprimió en 1604 la primera parte del Quijote, que salió a la venta en enero de 1605. El edificio todavía existe y tiene una placa; hoy es la sede de la Sociedad Cervantina.' },
  { id: 'corral_principe', field: 'arte', name: 'El corral del Príncipe', where: 'Madrid, 1583',
    text: 'Uno de los dos corrales de comedias de Madrid, abierto en 1583 en un patio entre casas. Ahí se estrenaron muchas comedias de Lope de Vega y de Calderón. En el mismo lugar está hoy el Teatro Español.' },
];

// ----- Madrid, enero de 1605: el Alcázar de los reyes al oeste, sobre el río Manzanares; la calle Mayor hasta la
// Puerta del Sol con su fuente y la iglesia del Buen Suceso; la plaza del Arrabal con el mercado; la calle de Atocha
// con la imprenta de Juan de la Cuesta; el corral del Príncipe, y al sur, el camino de Toledo hacia La Mancha -----
const madrid: MapDef = {
  id: 'madrid', name: 'Madrid, 1605',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'T.....fffffZZZfZZZZfZZZfZZZfffffffZZZZZfZZZT',
    'TZZZZZZZZffZZZfZZZZfZZZfZZZfffffffZZZZZfZZZT',
    'TZZZZZZZZffffffffffffffffffffffffffffffffffT',
    'TZZZZZZZZffZZZfZZZZfZZZfZZZfZZZZfffffffffffT',
    'TZZZZZZZZffZZZfZZZZfZZZfZZZfZZZZfffffffffffT',
    'TZZZZZZZZffZZZfZZZZfZZZfZZZfZZZZfffffffffffT',
    'TffffffffffffffffffffffffffffffffffffZZffffT',
    'TfffffpppppppppppppppppppppppppppffffZZffffT',
    'TfffffpppppppppppppppppppppppppppffffffffffT',
    'TpppppfffffffffffffffffffffffffffffffffffffT',
    'TpppppfZZZfZZZffffffffffffZZZfZZfffffffffffT',
    'T,..,TfZZZfZZZffZZfZZfZZffZZZfZZfffffffffffT',
    'T~~~..fZZZfZZZffffffffffffZZZfZZfffffffffffT',
    'T~~~.,fZZZffffffffffffffffffffZZZZfZZZfZZZfT',
    'T~~~,.fZZZffffffZZffffZZffffffZZZZfZZZfZZZfT',
    'T~~~..fZZZffffffffffffffffffffZZZZfZZZfZZZfT',
    'T~~~..fffffffffffffffffffffffffffffffffffffT',
    'T~~~..ffffffffffffffffffpppppppppppppppppppT',
    'T~~~..fZZZffffffffffffffpppppppppppppppppppT',
    'T~~~,.fZZZffffZZZZZZZffffffffffppffffffffffT',
    'T~~~.,fZZZffffZZZZZZZfffZZZfZZZppffZZZfZZZfT',
    'T~~~..ffffffffZZZZZZZfffZZZfZZZppffZZZfZZZfT',
    'T~~~..ffffffffZZZZZZZfffZZZfZZZppffZZZfZZZfT',
    'T~~~.,ffffffffZZZZZZZffffffffffppffffffffffT',
    'T~~~,...,.,..,....,...,,,...,.,pp,,,.,..,..T',
    'T~~~..,.T...,...,......,T,.,...pp...T..,...T',
    'T~~~,...,.,.T......,,..........pp...,..,T..T',
    'T~~~,.,,....,.....T...,...,T.,.pp.,,..,..,.T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [2, 10],
  structures: [
    { kind: 'alcazar_madrid', x: 1, z: 2, w: 8, d: 5 },
    { kind: 'casa_madrid', x: 11, z: 4, w: 3, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 15, z: 4, w: 4, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 20, z: 4, w: 3, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 24, z: 4, w: 3, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 28, z: 4, w: 4, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 11, z: 1, w: 3, d: 2, h: 2 },
    { kind: 'casa_madrid', x: 15, z: 1, w: 4, d: 2, h: 2 },
    { kind: 'casa_madrid', x: 20, z: 1, w: 3, d: 2, h: 2 },
    { kind: 'casa_madrid', x: 24, z: 1, w: 3, d: 2, h: 2 },
    { kind: 'fuente_piedra', x: 37, z: 7, w: 2, d: 2 },
    { kind: 'iglesia_gotica', x: 34, z: 1, w: 5, d: 2 },
    { kind: 'casa_madrid', x: 40, z: 1, w: 3, d: 2, h: 2 },
    { kind: 'casa_madrid', x: 7, z: 11, w: 3, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 11, z: 11, w: 3, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 26, z: 11, w: 3, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 30, z: 11, w: 2, d: 3, h: 2 },
    { kind: 'puesto_mercado', x: 16, z: 12, w: 2, d: 1 },
    { kind: 'puesto_mercado', x: 19, z: 12, w: 2, d: 1 },
    { kind: 'puesto_mercado', x: 22, z: 12, w: 2, d: 1 },
    { kind: 'puesto_mercado', x: 16, z: 15, w: 2, d: 1 },
    { kind: 'puesto_mercado', x: 22, z: 15, w: 2, d: 1 },
    { kind: 'imprenta_cuesta', x: 30, z: 14, w: 4, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 35, z: 14, w: 3, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 39, z: 14, w: 3, d: 3, h: 2 },
    { kind: 'corral_comedias', x: 14, z: 20, w: 7, d: 5 },
    { kind: 'casa_madrid', x: 24, z: 21, w: 3, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 28, z: 21, w: 3, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 35, z: 21, w: 3, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 39, z: 21, w: 3, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 7, z: 19, w: 3, d: 3, h: 2 },
    { kind: 'casa_madrid', x: 7, z: 14, w: 3, d: 3, h: 2 },
  ],
  theme: {
    sky: '#b8d0e8', fog: '#e0dcd0', fogDensity: 0.011, ambient: '#e0d8c8', sun: '#fff4dc',
    tiles: { '.': '#a8a070', ',': '#b8ae7a', f: '#c8b898', p: '#b8a07a', '~': '#6a8a98', Z: '#c8b898' },
    props: { tree: '#6a7a4a', trunk: '#5a4030', rock: '#b8ac98', building: '#f0e6d0', roof: '#b85a44' },
  },
  places: [
    { id: 'alcazar', name: 'El Alcázar', text: 'El palacio de los reyes, sobre el barranco del río. Pero el rey no está: este año la Corte vive en Valladolid.', x: 5, z: 8, r: 4 },
    { id: 'calle_mayor', name: 'La calle Mayor', text: 'La calle más concurrida de Madrid: coches, mulas, caballeros con capa, mendigos y vendedores que gritan su mercancía.', x: 20, z: 9, r: 5 },
    { id: 'puerta_sol', name: 'La Puerta del Sol', text: 'Una plaza donde se juntan las calles. Los aguadores hacen fila en la fuente y en las gradas de la iglesia se cuentan los chismes de la ciudad.', x: 38, z: 6, r: 4 },
    { id: 'arrabal', name: 'La plaza del Arrabal', text: 'El mercado de Madrid. Dentro de unos años la cerrarán con casas iguales y será la Plaza Mayor.', x: 19, z: 14, r: 4 },
    { id: 'atocha', name: 'La calle de Atocha', text: 'Una calle larga que baja hacia el sureste. Se oye el golpe de las prensas de una imprenta.', x: 33, z: 18, r: 4 },
    { id: 'corral', name: 'El corral del Príncipe', text: 'Un patio entre casas con un escenario al fondo. Esta tarde dan una comedia de Lope.', x: 17, z: 25, r: 3 },
    { id: 'manzanares', name: 'El Manzanares', text: 'Un río tan flaco que los poetas se burlan de él: dicen que tiene un puente demasiado grande para tan poca agua.', x: 3, z: 20, r: 4 },
  ],
  wanderers: [
    { unit: 'aguador', lines: ['¡Agua fresca de la fuente! Dos maravedís el cántaro.', '¿Vio el libro nuevo? Uno del hidalgo que pelea con molinos. Mi amo se ríe tan fuerte leyéndolo que se oye desde la calle.', 'Desde que llegó la luz violeta, en la fuente flotan libros con alas. ¡Y muerden!'] },
    { unit: 'comica', lines: ['Esta tarde hago de dama en una comedia de Lope. Tres actos, mucho amor y un gracioso que hace reír a todos.', 'En Inglaterra, me dicen, los papeles de mujer los hacen muchachos. ¡Qué desperdicio!', 'El que manda en el corral es el público de a pie: si no les gusta, silban y tiran lo que tengan a mano.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_cervantes', x: 30, z: 17, unit: 'cervantes_1605', facing: 0,
      talks: [
        { if: { notFlag: 'cervantes_hablo' }, lines: [
          { who: 'cervantes_1605', text: '¡Huele a tinta fresca! Vine desde Valladolid, donde está la Corte, para ver salir mi libro de la prensa. El ingenioso hidalgo don Quijote de la Mancha.' },
          { who: 'yo', text: '¿Usted es Cervantes?' },
          { who: 'cervantes_1605', text: 'Miguel, de Alcalá. Soldado en Lepanto, cautivo en Argel, cobrador de impuestos y, desde hoy, novelista. Tarde, pero llegué.' },
          { who: 'cervantes_1605', text: 'Aunque algo anda mal: una luz violeta salió de las páginas. Los libros de caballerías que mi hidalgo leía están volando por la ciudad, y una bacía de barbero se cree yelmo y camina sola. Y los versos… nadie sabe medirlos.' },
          { who: 'cervantes_1605', text: 'Tenga: así se junta lo que está pegado. Y ayúdeme con tres cosas: el libro, el teatro y el autor. Después, mediremos versos.' },
        ], actions: [{ learn: 'carta_sinalefa' }, { codex: 'concepto:metrica' }, { codex: 'celebre:cervantes' }, { flag: 'cervantes_hablo' }, { toast: 'Nueva carta: Sinalefa (lleva el ritmo del verso)' }] },
        { if: { all: [{ flag: 'cervantes_libre' }, { notFlag: 'cervantes_final' }] }, lines: [
          { who: 'cervantes_1605', text: 'Los molinos vuelven a ser molinos. Aunque, entre nosotros, me gustaba un poco más cuando eran gigantes.' },
          { who: 'cervantes_1605', text: 'Mi hidalgo está loco, sí. Pero sale al camino a defender a los débiles cuando todos los cuerdos se quedan en casa. Mire siempre dos veces: una con los ojos de Sancho y otra con los de don Quijote.' },
          { who: 'cervantes_1605', text: 'Tenga uno de los primeros ejemplares. Tiene erratas: al pobre Sancho le roban el burro y en el capítulo siguiente aparece montado en él. Ya lo arreglaré.' },
        ], actions: [{ give: 'ejemplar_1605' }, { give: 'duelos_quebrantos', qty: 2 }, { codex: 'concepto:vida_cervantes' }, { codex: 'lugar:imprenta_cuesta_lm' }, { flag: 'cervantes_final' }] },
        { if: { all: [{ flagsCount: ['exp_libro', 'exp_corral', 'exp_autor'], min: 3 }, { notFlag: 'exp_verso_cv' }] }, lines: [
          { who: 'cervantes_1605', text: 'El libro, el teatro y el autor. Ahora lo difícil: los versos del principio del libro se desordenaron.' },
          { who: 'cervantes_1605', text: 'Las galeradas están en la mesa del taller. Mida los versos y busque las rimas; a mí nunca me salieron tan bien como a Lope, pero sé contar.' },
        ] },
        { if: { flag: 'exp_verso_cv' }, lines: [{ who: 'cervantes_1605', text: 'El eco se fue por el camino de Toledo, hacia La Mancha, donde están los molinos. Si se vuelve gigante, no cargue de frente como mi hidalgo: muévase. Y cuando giren todos los molinos… mire dos veces.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'cervantes_1605', text: 'Siéntese. Le leo un capítulo.' }], actions: [{ heal: true }, { toast: 'Cervantes te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_cuesta', x: 33, z: 17, unit: 'juan_cuesta', facing: 0,
      talks: [
        { if: { notFlag: 'cuesta_hablo' }, lines: [
          { who: 'juan_cuesta', text: 'Cuidado con la tinta, que no sale. Mil quinientos ejemplares, más o menos, de la novela del hidalgo. Los cajistas trabajaron hasta en Navidad.' },
          { who: 'juan_cuesta', text: 'Salió con erratas, claro. Siempre salen. Pero si se vende, Robles me encarga otra tirada antes del verano, y ya oí que en Lisboa y en Valencia lo están copiando sin permiso.' },
        ], actions: [{ flag: 'cuesta_hablo' }, { codex: 'concepto:quijote' }] },
        { lines: [{ who: 'juan_cuesta', text: 'Tome, pan con queso de La Mancha. Para el camino.' }], actions: [{ heal: true }, { toast: 'Juan de la Cuesta te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_robles', x: 36, z: 10, unit: 'francisco_robles', facing: 0,
      talks: [
        { if: { notFlag: 'robles_hablo' }, lines: [
          { who: 'francisco_robles', text: 'Francisco de Robles, librero del rey. Le compré a Cervantes el privilegio de su novela. Si gusta, el negocio es mío; si no, pierdo yo.' },
          { who: 'francisco_robles', text: 'Y está gustando: la gente se para en la calle a leerla en voz alta, y los que no saben leer se juntan a escuchar.' },
        ], actions: [{ flag: 'robles_hablo' }] },
        { lines: [{ who: 'francisco_robles', text: '¿Busca un libro? Tengo sermones, comedias y una novela de un loco que es lo que más se vende.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_libro', x: 39, z: 10, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_libro' }, lines: [{ who: 'narrador', text: 'El puesto de libros de Robles. Los ejemplares del Quijote tienen las páginas cambiadas: Sancho monta a Rocinante y Dulcinea pelea con los molinos.' }],
          actions: [{ reto: { concepts: ['quijote'], count: 2, pass: 2, title: 'El libro' }, onPass: [{ flag: 'exp_libro' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'Las páginas siguen mezcladas. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Cada página en su lugar. Don Quijote vuelve a cargar contra los molinos.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_corral', x: 17, z: 25, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_corral' }, lines: [{ who: 'narrador', text: 'El cartel del corral del Príncipe, pegado en la puerta. Las letras se corrieron con la luz violeta y ya no se sabe qué comedia dan, ni de quién.' }],
          actions: [{ reto: { concepts: ['siglo_oro'], count: 2, pass: 2, title: 'El teatro' }, onPass: [{ flag: 'exp_corral' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'El público silba. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: '«Esta tarde, comedia nueva de Lope de Vega». Se oyen aplausos desde el patio.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_autor', x: 7, z: 8, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_autor' }, lines: [{ who: 'narrador', text: 'Frente al Alcázar, un memorial que Cervantes le escribió al rey pidiendo un cargo en América, para que le paguen sus años de soldado. Alguien borró la mitad de su vida.' }],
          actions: [{ reto: { concepts: ['vida_cervantes'], count: 2, pass: 2, title: 'El autor' }, onPass: [{ flag: 'exp_autor' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'El memorial sigue en blanco. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El memorial completo. Al margen, un secretario escribió: «Busque por acá en qué se le haga merced». No le dieron nada.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_verso', x: 35, z: 18, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_libro', 'exp_corral', 'exp_autor'], min: 3 }, { notFlag: 'exp_verso_cv' }] },
          lines: [{ who: 'narrador', text: 'Las galeradas de los poemas del principio del Quijote, en la mesa del corrector. La Entropía desordenó las sílabas: ningún verso mide lo que tiene que medir.' }],
          actions: [{ minijuego: { tipo: 'verso', concepts: ['metrica', 'rima_esquema'], title: 'Las galeradas' },
            onWin: [{ flag: 'exp_verso_cv' }, { give: 'duelos_quebrantos' }, { toast: '¡Cada verso con su medida! El eco escapa hacia La Mancha' }], onLose: [{ toast: 'Junta las vocales entre palabras y mira cómo termina el verso. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_verso_cv' }, lines: [{ who: 'narrador', text: 'Las galeradas, corregidas. ¿Medir otros versos?' }],
          actions: [{ minijuego: { tipo: 'verso', concepts: ['metrica', 'rima_esquema'], title: 'Otros versos' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'La mesa del corrector, llena de pliegos. Juan de la Cuesta dice que Cervantes quiere primero tus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_manzanares', x: 4, z: 27, items: [{ id: 'duelos_quebrantos', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_manzanares' },
    { kind: 'chest', id: 'cofre_toledo', x: 42, z: 28, items: [{ id: 'duelos_quebrantos' }], coins: 20 },
    { kind: 'enemy', id: 'libros_arrabal', x: 19, z: 14, group: ['libro_caballerias', 'libro_caballerias'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_sol', x: 39, z: 5, group: ['libro_caballerias', 'yelmo_mambrino', 'libro_caballerias'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'yelmos_campo', x: 14, z: 26, group: ['yelmo_mambrino', 'yelmo_mambrino'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'libros_campo', x: 38, z: 26, group: ['libro_caballerias', 'libro_caballerias', 'libro_caballerias'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_toledo', x: 25, z: 27, group: ['yelmo_mambrino', 'libro_caballerias', 'yelmo_mambrino'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'camino_mancha', x: 31, z: 28, zone: 'campo_molinos', to: [10, 17], label: 'Camino de La Mancha',
      lockedUnless: { flag: 'exp_verso_cv' }, locked: 'Un yelmo encantado cierra el camino de Toledo. Primero, ayuda a Cervantes con sus versos.',
    },
    { kind: 'exit', id: 'salida_archivo_cv', x: 1, z: 10, field: 'archivo', zone: 'vestibulo', to: [24, 13], label: 'Volver al Archivo' },
  ],
};

// ----- Los campos de La Mancha (arena): llanura de tierra ocre con rastrojos, un camino, y los molinos de viento en
// fila sobre la loma, como los de Campo de Criptana -----
const campo: MapDef = {
  id: 'campo_molinos', name: 'Los campos de La Mancha', music: 'combate',
  rows: [
    '#####################',
    '#ZZ,,,ZZ,,,,,ZZ,,,ZZ#',
    '#ZZ.,.ZZ...,.ZZ..,ZZ#',
    '#.,......,......,...#',
    '#...,.......,.......#',
    '#.,....,......,...,.#',
    '#....,.....,.....,..#',
    '#..,......,.........#',
    '#......,.......,....#',
    '#.,.......p.......,.#',
    '#....,....p....,....#',
    '#..,......p.........#',
    '#......,..p..,....,.#',
    '#.,.......p.........#',
    '#....,....p.....,...#',
    '#..,......p.......,.#',
    '#.....,...p..,......#',
    '#.,.......p.........#',
    '#....,....p.....,...#',
    '#.........p.........#',
    '#####################',
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'molino_viento', x: 1, z: 1, w: 2, d: 2 },
    { kind: 'molino_viento', x: 6, z: 1, w: 2, d: 2 },
    { kind: 'molino_viento', x: 13, z: 1, w: 2, d: 2 },
    { kind: 'molino_viento', x: 18, z: 1, w: 2, d: 2 },
  ],
  theme: {
    sky: '#a8c8e8', fog: '#e8dcc0', fogDensity: 0.01, ambient: '#f0e0c0', sun: '#fff4d0',
    tiles: { '.': '#c8a860', ',': '#b89850', p: '#d8c090', '#': '#a89070', Z: '#c8a860' },
    props: { tree: '#8a8a4a', trunk: '#6a5a4a', rock: '#b8a888', building: '#f4f0e6', roof: '#6a4a2a' },
  },
  places: [{ id: 'llanura', name: 'La llanura de La Mancha', text: 'Tierra ocre hasta el horizonte, rastrojos de trigo y, en la loma, los molinos de viento en fila. Sopla un viento seco.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_cervantes', x: 10, z: 9, group: ['eco_cervantes_1605'], level: 5, boss: true,
      intro: [
        { who: 'eco_cervantes_1605', text: '¿Los ves? ¡Treinta o más desaforados gigantes! Que nadie vuelva a decir que son molinos. Que los gigantes sean gigantes para siempre.' },
        { who: 'yo', text: 'Son molinos. Pero entiendo por qué alguien querría ver gigantes.' },
        { who: 'eco_cervantes_1605', text: '¡Entonces non fuyades, cobarde! ¡Que te lleve el viento!' },
        { who: 'cervantes_1605', text: '(Desde el camino) ¡Si se mete en el molino, no cargue de frente: las aspas giran! ¡Y cuando giren todos, mire dos veces!' },
      ],
      onWin: [{ flag: 'cervantes_libre' }, { celebre: 'cervantes' }, { fichas: 2 }, { toast: '¡El eco se calma: Cervantes queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_cervantes_libre', x: 10, z: 11, unit: 'c_cervantes', if: { flag: 'cervantes_libre' },
      talks: [
        { if: { notFlag: 'cervantes_libre_hablo' }, lines: [
          { who: 'c_cervantes', text: 'Gracias. La Entropía quería que solo se pudiera mirar de una manera: o todo gigantes, o todo molinos.' },
          { who: 'c_cervantes', text: 'A veces los gigantes son molinos. Y a veces hace falta un loco que se anime a pelear con ellos.' },
          { who: 'c_cervantes', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'cervantes_libre_hablo' }] },
        { lines: [{ who: 'c_cervantes', text: 'El que lee mucho y anda mucho, ve mucho y sabe mucho.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_campo', x: 10, z: 19, zone: 'madrid', to: [31, 27], label: 'Volver a Madrid', lockedUnless: { flag: 'cervantes_libre' }, locked: 'Una polvareda tapa el camino: no te deja volver.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'arte_cervantes', name: 'Arte: mirar dos veces', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz dorada hacia Madrid, 1605', done: { flag: 'zona:madrid' }, target: 'portal_cervantes', zone: 'vestibulo' },
      { text: 'Encuentra a Cervantes frente a la imprenta', done: { flag: 'cervantes_hablo' }, target: 'npc_cervantes', zone: 'madrid' },
      { text: 'Haz las tres pruebas: el libro, el teatro y el autor', done: { flagsCount: ['exp_libro', 'exp_corral', 'exp_autor'], min: 3 } },
      { text: 'Corrige los versos en la mesa de la imprenta', done: { flag: 'exp_verso_cv' }, target: 'mesa_verso', zone: 'madrid' },
      { text: 'Vence al eco de Cervantes en los campos de La Mancha', done: { flag: 'cervantes_libre' }, target: 'camino_mancha', zone: 'madrid' },
      { text: 'Habla con Cervantes, ya libre', done: { flag: 'cervantes_libre_hablo' }, target: 'npc_cervantes_libre', zone: 'campo_molinos' },
      { text: 'Vuelve con Cervantes, frente a la imprenta', done: { flag: 'cervantes_final' }, target: 'npc_cervantes', zone: 'madrid' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_cervantes' }, { toast: 'Época completa: Madrid, 1605. Cervantes se une a tus célebres.' }],
  },
  {
    id: 'manzanares_escondido', name: 'A la orilla del Manzanares', startIf: { flag: 'cervantes_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido a la orilla del Manzanares', done: { flag: 'secreto_manzanares' } }],
    reward: [{ coins: 20 }],
  },
];

export const CERVANTES = { units, abilities, items, maps: [madrid, campo], concepts, challenges, celebrities: [], landmarks, quests };
