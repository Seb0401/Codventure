// Historia, época 1: el Cusco, hacia 1450. Pachacútec lleva unos doce años como Inca. De joven se llamaba Cusi
// Yupanqui: cuando los chancas atacaron el Cusco, su padre huyó y él se quedó a defender la ciudad. Desde entonces
// convierte un reino de valle en el Tahuantinsuyo, «las cuatro regiones juntas»: rehace el Cusco con forma de puma,
// agranda el Coricancha, empieza las murallas de Sacsayhuamán y ordena caminos, depósitos y cuentas. Todo se cuenta
// con quipus, cuerdas de nudos que leen los quipucamayoc. La Entropía soltó aquí al eco de Pachacútec, que quiere el
// mundo dado vuelta para siempre: los quipus se enredan (nadie sabe cuánto hay en las colcas) y las piedras de los
// muros se sueltan y caminan. Hay tres pruebas (los andenes, la piedra y los caminos), el minijuego El quipu y el eco
// en la explanada de Sacsayhuamán, donde se transforma en el puma de piedra e invoca los andenes. Rigor: escolar.
// La expansión fue también por la guerra, y se dice así, sin gloria ni desprecio; la conquista española (1532) se
// menciona como lo que vino después, sin escenas.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña el quipucamayoc, por encargo de Pachacútec)
  { id: 'carta_quipu', name: 'Nudo del quipu', icon: 'triple', field: 'historia', description: 'Unidades, decenas y centenas: tres nudos que golpean un área, cada uno más fuerte. En el QTE, repite la cuenta.', element: 'ingenio', kind: 'attack', shape: 'area', range: 5, area: 1.3, power: 3, hits: 3, cost: 3, cooldown: 2, fx: 'blast', qte: 'secuencia', color: '#c8302a', concept: 'quipu' },
  // Enemigos
  { id: 'latigo_cuerdas', name: 'Cuerdas sueltas', field: 'historia', description: 'Azota con sus cuerdas de nudos, que se enredan en las piernas.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#c8402a', status: [{ id: 'ralentizado', turns: 1, chance: 0.3 }] },
  { id: 'rodada_sillar', name: 'Rodada', field: 'historia', description: 'Se echa a rodar en línea recta, como una piedra cuesta abajo.', element: 'fisico', kind: 'attack', shape: 'line', range: 3, power: 6, cost: 2, cooldown: 2, fx: 'slash', color: '#8a8478', status: [{ id: 'aturdido', turns: 1, chance: 0.25 }] },
];

const items: ItemDef[] = [
  { id: 'pututu', name: 'El pututu del chasqui', field: 'historia', kind: 'reliquia', rarity: 'historico', color: '#f0e0c8', perks: { xp: 0.06, coins: 0.1 },
    description: 'Una caracola marina que suena como una trompeta. El chasqui la tocaba al llegar al relevo.',
    lore: 'Los chasquis corrían por el Qhapaq Ñan llevando mensajes y quipus. Al acercarse al siguiente puesto tocaban el pututu para que el relevo saliera a su encuentro, y le pasaban el mensaje corriendo. Las caracolas venían del mar, a cientos de kilómetros.' },
  { id: 'cancha_maiz', name: 'Cancha', field: 'historia', kind: 'consumible', description: 'Maíz tostado en una olla de barro, crocante y con sal. Lo llevaban los caminantes. Recupera 25 de vida.', heal: 25, color: '#e8b040' },
];

const PACHACUTEC_MODEL: UnitDef['model'] = { skin: '#a87050', body: '#c23c3a', legs: '#a87050', accent: '#e8c040', hair: { style: 'pageboy', color: '#1a120c' }, top: 'tunic', cape: '#2a4a8a', accessories: ['mascaypacha', 'earrings'], accessoryColor: '#c23c3a', boots: '#8a6a4a', mouth: 'serious', brow: 'thick', build: 'broad', gear: { main: { shape: 'staff', color: '#e8c040' } } };

const units: UnitDef[] = [
  {
    id: 'pachacutec_1450', name: 'Pachacútec', title: 'Sapa Inca, hacia 1450', field: 'historia',
    model: PACHACUTEC_MODEL,
    stats: { hp: 30, atk: 6, def: 5, mov: 3, spd: 5, energy: 6 }, element: 'fisico', abilities: [],
    bio: 'De joven se llamaba Cusi Yupanqui. Defendió el Cusco cuando su padre lo dejó solo frente a los chancas, y desde entonces gobierna. Rehace la ciudad, ordena los caminos y los depósitos, y quiere que todo se cuente.',
  },
  {
    id: 'mama_anahuarque', name: 'Mama Anahuarque', title: 'La Coya, esposa del Inca', field: 'historia',
    model: { skin: '#b07858', body: '#2a5a8a', legs: '#c23c3a', accent: '#e8c040', hair: { style: 'long', color: '#1a120c' }, top: 'dress', accessories: ['headscarf'], accessoryColor: '#c23c3a', lashes: true, mouth: 'smile' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Nació en Choco, cerca del Cusco. Es la Coya, la esposa principal de Pachacútec, y madre de Túpac Yupanqui, el que seguirá agrandando el Tahuantinsuyo.',
  },
  {
    id: 'quipucamayoc', name: 'Quipucamayoc', title: 'El que guarda las cuentas', field: 'historia',
    model: { skin: '#a87050', body: '#f0e8d8', legs: '#a87050', accent: '#c8402a', hair: { style: 'pageboy', color: '#2a1a10' }, top: 'tunic', accessories: ['earrings'], accessoryColor: '#e8c040', boots: '#8a6a4a', mouth: 'neutral', build: 'slim', gear: { main: { shape: 'chain', color: '#c8402a' } } },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Lee y anuda los quipus: cuántas llamas hay, cuánto maíz en las colcas, cuánta gente en cada pueblo. Aprendió de su padre, y su padre del suyo.',
  },
  {
    id: 'chasqui', name: 'Chasqui', title: 'Corre los caminos del Inca', field: 'historia',
    model: { skin: '#a87050', body: '#e8e0d0', legs: '#a87050', accent: '#c8402a', hair: { style: 'pageboy', color: '#1a120c' }, top: 'tunic', accessories: ['headband'], accessoryColor: '#f0f0f0', boots: '#8a6a4a', mouth: 'smile', build: 'slim' },
    stats: { hp: 20, atk: 4, def: 2, mov: 4, spd: 7, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Un corredor joven. Lleva mensajes y quipus de un puesto al siguiente, a pocos kilómetros, y se los pasa al relevo sin dejar de correr.',
  },
  {
    id: 'campesina_andenes', name: 'Campesina de los andenes', title: 'Siembra en las terrazas', field: 'historia',
    model: { skin: '#b07858', body: '#8a2a4a', legs: '#2a4a6a', accent: '#e8c040', hair: { style: 'braids', color: '#1a1410' }, top: 'dress', accessories: ['headscarf'], accessoryColor: '#e8c040', lashes: true, mouth: 'smile' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Siembra maíz en los andenes bajos y papa en los altos. Su ayllu trabaja junto: hoy en su chacra, mañana en la del vecino.',
  },
  {
    id: 'quipu_enredado', name: 'Quipu enredado', title: 'Una cuenta que nadie puede leer', field: 'historia',
    model: { shape: 'monster', monster: 'enredo', skin: '#8a6a3a', body: '#8a6a3a', accent: '#c8402a', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 14, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['latigo_cuerdas'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'cancha_maiz', chance: 0.2 }],
    bio: 'Un quipu de las colcas que la Entropía hizo un ovillo. Ya nadie sabe cuánto maíz hay guardado, ni para cuántos años malos alcanza.',
    lesson: 'Un quipu guarda números en base diez: la posición del nudo en la cuerda dice si vale unidades, decenas o centenas. Si se enreda, se pierde la cuenta: por eso los quipucamayoc los cuidaban y los copiaban.',
  },
  {
    id: 'piedra_doce', name: 'Piedra de doce ángulos', title: 'Se soltó del muro', field: 'historia',
    model: { shape: 'monster', monster: 'piedra12', skin: '#6a6a68', body: '#6a6a68', accent: '#8a3aff', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['rodada_sillar'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Un sillar de un muro inca, tallado con doce esquinas para encajar con sus vecinas. La Entropía lo arrancó y lo puso a caminar.',
    lesson: 'Los canteros incas tallaban cada piedra para que encajara con las de al lado, sin mezcla. Por eso sus muros aguantan los terremotos: las piedras se mueven un poquito y vuelven a su sitio.',
  },
  {
    id: 'eco_pachacutec_1450', name: 'El eco de Pachacútec', title: 'El mundo dado vuelta', field: 'historia',
    model: { ...PACHACUTEC_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', cape: '#3a1a5a', gear: { main: { shape: 'staff', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 74, atk: 7, def: 4, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['terremoto', 'latigo_cuerdas', 'rodada_sillar'],
    special: { name: 'El mundo al revés', shout: '¡Que la tierra dé la vuelta!', color: '#c8a050', every: 13, steps: [
      { kind: 'summon', ids: ['quipu_enredado'] }, { kind: 'zones', at: 0.4, pattern: 'anillos', power: 5, color: '#c8a050' } ] },
    boss: true, xp: 115, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El puma de piedra', text: 'El eco golpea el suelo con su vara y la ciudad entera se levanta con él: las piedras de los muros se juntan en un puma enorme, con el lomo en zigzag como las murallas y la cola larga de los dos ríos.', minijuego: 'quipu',
        arena: { sky: '#4a2a3a', fog: '#6a4a4a', light: '#ffc890' },
        model: { shape: 'monster', monster: 'puma', body: '#8a8478', accent: '#e8c040', eyes: '#c23cff', scale: 1.4 },
        summon: ['piedra_doce', 'quipu_enredado'] },
      { atHp: 0.3, name: 'Los andenes', text: 'El puma ruge y la tierra se dobla en terrazas que suben y bajan bajo tus pies.', haste: 1.15, special: INVOCACIONES.pachacutec,
        hazard: { name: 'Piedras que ruedan', every: 4, count: 3, power: 5, color: '#8a8478', status: [{ id: 'aturdido', turns: 1, chance: 0.2 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Pachacútec. Pachacuti quiere decir «el mundo da la vuelta», y el eco quiere que dé vueltas para siempre: sin cuentas, sin caminos, sin muros que encajen.',
    lesson: 'Pachacútec transformó el mundo andino, pero no lo hizo solo ni de un día para otro: lo sostuvieron miles de personas que contaban, construían, sembraban y corrían los caminos. Un cambio grande dura si se ordena y se cuida.',
    exam: ['quipu', 'vida_pachacutec'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'quipu', field: 'historia', name: 'El quipu', topic: 'pachacutec', ability: 'carta_quipu',
    summary: 'Los incas no escribían con letras: llevaban sus cuentas en quipus, cuerdas de algodón o de lana con nudos. De una cuerda principal cuelgan muchas cuerdas, y cada una guarda un número en base diez, como el que usamos hoy. Arriba van los millares, luego las centenas y las decenas, con nudos simples; abajo las unidades, con un nudo largo de tantas vueltas como el número (el 1 es un nudo en forma de ocho). Si en una posición no hay nudos, ahí hay un cero. Los colores decían qué se contaba, y una cuerda podía guardar la suma de otras. Los leían los quipucamayoc.',
    example: ['Una cuerda con 3 nudos arriba, ninguno al medio y un nudo largo de 4 vueltas abajo guarda el 304.', 'Si tres pueblos mandan 120, 45 y 30 llamas, el quipucamayoc anuda otra cuerda con el total: 195.'] },
  { id: 'qhapaq_nan', field: 'historia', name: 'El Qhapaq Ñan y los chasquis', topic: 'pachacutec',
    summary: 'El Qhapaq Ñan, «el camino principal», unía el Tahuantinsuyo de norte a sur, desde lo que hoy es Colombia hasta Chile y Argentina: unos 30 000 kilómetros de caminos, con escalinatas, puentes colgantes de fibra y tambos (posadas con comida y depósitos) cada día de camino. Por ellos corrían los chasquis: cada uno llevaba el mensaje unos pocos kilómetros y se lo pasaba al siguiente. Así, una noticia viajaba unos 250 kilómetros en un día. Desde el Cusco salían los caminos a las cuatro regiones (suyos): Chinchaysuyo, Antisuyo, Collasuyo y Contisuyo.',
    example: ['El puente de Q\'eswachaka, en Cusco, se sigue rehaciendo cada año con fibra trenzada, como en tiempos del Inca.', 'Tahuantinsuyo quiere decir «las cuatro regiones juntas»: el Cusco estaba en el centro.'] },
  { id: 'andenes', field: 'historia', name: 'Los andenes y los pisos', topic: 'pachacutec',
    summary: 'En los Andes casi no hay tierra plana. Los andinos construyeron andenes: terrazas en las laderas, como escalones gigantes, con muros de piedra y tierra fértil encima. Así no se lava el suelo con las lluvias, el agua se reparte de a poco y la piedra guarda el calor del día para las noches frías. Además se aprovechaban los pisos de altura: maíz en los valles, papa más arriba, y llamas y alpacas en la puna. La papa se congelaba y secaba en las heladas para hacer chuño, que dura años. Lo que sobraba se guardaba en colcas, depósitos de piedra.',
    example: ['En Moray, cerca del Cusco, hay andenes en círculos: abajo hace más calor que arriba, como si fueran pisos distintos.', 'El chuño se pisa para sacarle el agua, y se deja helar y secar al sol varios días.'] },
  { id: 'piedra_inca', field: 'historia', name: 'Los muros de piedra', topic: 'pachacutec',
    summary: 'Los canteros incas tallaban cada piedra con otras piedras más duras y arena, hasta que encajaba con sus vecinas sin mezcla: entre dos piedras no entra ni una hoja. Los muros se inclinan un poco hacia adentro, y las puertas, ventanas y hornacinas son trapezoidales, más angostas arriba. Así aguantan los terremotos: las piedras bailan un poco y vuelven a su sitio. En el Cusco, la piedra de los doce ángulos encaja con todas las que la rodean, y en Sacsayhuamán hay piedras más pesadas que un camión.',
    example: ['El Coricancha, el templo del Sol, tenía los muros cubiertos con láminas de oro.', 'Muchos edificios coloniales del Cusco se construyeron sobre muros incas: en los terremotos se cayó lo de arriba y quedó lo inca.'] },
  { id: 'vida_pachacutec', field: 'historia', name: 'Pachacútec y el Tahuantinsuyo', topic: 'pachacutec',
    summary: 'Pachacútec gobernó desde 1438 hasta cerca de 1471. De joven, cuando los chancas atacaron el Cusco y su padre, el Inca Viracocha, huyó, él se quedó a defender la ciudad y ganó. Tomó el nombre de Pachacútec, «el que transforma el mundo». Rehízo el Cusco con forma de puma, agrandó el Coricancha y empezó Sacsayhuamán; Machu Picchu fue una de sus residencias. Agrandó el Tahuantinsuyo con alianzas y con guerras, y a veces trasladó pueblos enteros (los mitimaes). Lo sostenía la reciprocidad: el ayni entre vecinos y la mita, turnos de trabajo para el Estado, que a cambio guardaba comida para los años malos. Su hijo Túpac Yupanqui y su nieto Huayna Cápac lo agrandaron más, hasta que llegaron los españoles en 1532.',
    example: ['El Cusco era «el ombligo del mundo»: de su plaza, Huacaypata, salían los caminos a las cuatro regiones.', 'El Tahuantinsuyo llegó a ser el imperio más grande de la América antigua, en menos de cien años.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'historia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // El quipu
  r({ id: 'pa_qu_1', concept: 'quipu', kind: 'opcion', prompt: '¿Para qué usaban los incas los quipus?',
    options: ['Para llevar cuentas con nudos', 'Para pescar', 'Para tejer ropa de fiesta', 'Para atar a las llamas'], answer: 0,
    explain: 'Cosechas, llamas, tributos, gente: todo se contaba con nudos en cuerdas de colores.' }),
  r({ id: 'pa_qu_2', concept: 'quipu', kind: 'vf', prompt: 'En un quipu, una posición sin nudos significa un cero.', answer: true,
    explain: 'Verdadero: el espacio vacío es el cero. Los incas usaban el valor posicional, como nosotros.' }),
  r({ id: 'pa_qu_3', concept: 'quipu', kind: 'opcion', prompt: 'En una cuerda del quipu, ¿dónde van las unidades?', level: 2,
    options: ['Abajo, con un nudo largo', 'Arriba, junto a la cuerda principal', 'En el medio', 'En otra cuerda aparte'], answer: 0,
    explain: 'Las posiciones más altas (millares, centenas) van arriba; las unidades, al final, con un nudo largo de tantas vueltas como el número.' }),
  r({ id: 'pa_ql_1', concept: 'quipu', kind: 'quipu', prompt: 'Una cuerda del corral del Inca. ¿Cuántas llamas guarda?',
    quipu: { modo: 'leer', n: 213, que: 'llamas' },
    explain: '2 nudos en las centenas, 1 en las decenas y un nudo largo de 3 vueltas: 213.' }),
  r({ id: 'pa_ql_2', concept: 'quipu', kind: 'quipu', prompt: 'La cuenta de una colca de maíz. Fíjate en el hueco.',
    quipu: { modo: 'leer', n: 405, que: 'costales de maíz' },
    explain: '4 centenas, ninguna decena (el hueco es un cero) y 5 unidades: 405.' }),
  r({ id: 'pa_ql_3', concept: 'quipu', kind: 'quipu', prompt: 'Los tejidos guardados en el Coricancha. ¿Qué número es?', level: 2,
    quipu: { modo: 'leer', n: 1031, que: 'tejidos' },
    explain: '1 millar, 0 centenas, 3 decenas y el nudo en ocho, que es el 1: 1031.' }),
  r({ id: 'pa_ql_4', concept: 'quipu', kind: 'quipu', prompt: 'Una cuerda sin nudo largo abajo. ¿Qué número guarda?', level: 3,
    quipu: { modo: 'leer', n: 760, que: 'personas del ayllu' },
    explain: 'Sin nudo largo no hay unidades: es un cero. 7 centenas y 6 decenas: 760.' }),
  r({ id: 'pa_qa_1', concept: 'quipu', kind: 'quipu', prompt: 'El ayllu de Choco mandó su cuenta. Anúdala en la cuerda.',
    quipu: { modo: 'anudar', n: 124, que: 'personas' },
    explain: '1 nudo en las centenas, 2 en las decenas y un nudo largo de 4 vueltas.' }),
  r({ id: 'pa_qa_2', concept: 'quipu', kind: 'quipu', prompt: 'Llegaron ollas de barro para la fiesta del Sol. Anúdalas.', level: 2,
    quipu: { modo: 'anudar', n: 308, que: 'ollas' },
    explain: '3 centenas, nada en las decenas (el cero) y 8 vueltas abajo.' }),
  r({ id: 'pa_qa_3', concept: 'quipu', kind: 'quipu', prompt: 'Las llamas del Sol, en los pastos de la puna. Anuda el número.', level: 3,
    quipu: { modo: 'anudar', n: 2050, que: 'llamas' },
    explain: '2 millares, 0 centenas, 5 decenas y 0 unidades: dos huecos que también cuentan.' }),
  r({ id: 'pa_qs_1', concept: 'quipu', kind: 'quipu', prompt: 'Dos colcas guardan papa. Anuda arriba la cuerda con el total.',
    quipu: { modo: 'sumar', cuerdas: [120, 35], que: 'costales de papa' },
    explain: '120 + 35 = 155. Se suma posición por posición: 1 centena, 2 + 3 decenas y 0 + 5 unidades.' }),
  r({ id: 'pa_qs_2', concept: 'quipu', kind: 'quipu', prompt: 'Tres pueblos mandan llamas para el camino. ¿Cuántas en total?', level: 2,
    quipu: { modo: 'sumar', cuerdas: [214, 103, 52], que: 'llamas' },
    explain: '214 + 103 + 52 = 369.' }),
  r({ id: 'pa_qs_3', concept: 'quipu', kind: 'quipu', prompt: 'Las colcas de tres valles. Anuda la cuerda que suma.', level: 3,
    quipu: { modo: 'sumar', cuerdas: [1250, 836, 407], que: 'costales de chuño' },
    explain: '1250 + 836 + 407 = 2493. Cuando las unidades pasan de 9 (0 + 6 + 7 = 13), una decena sube a su posición.' }),
  // El Qhapaq Ñan
  r({ id: 'pa_ca_1', concept: 'qhapaq_nan', kind: 'opcion', prompt: '¿Qué hacían los chasquis?',
    options: ['Llevaban mensajes corriendo por relevos', 'Construían puentes de piedra', 'Cuidaban las llamas', 'Tejían los quipus'], answer: 0,
    explain: 'Cada chasqui corría unos pocos kilómetros y le pasaba el mensaje al siguiente, sin parar.' }),
  r({ id: 'pa_ca_2', concept: 'qhapaq_nan', kind: 'opcion', prompt: '¿Qué quiere decir Tahuantinsuyo?', level: 2,
    options: ['Las cuatro regiones juntas', 'El camino del Sol', 'La ciudad de piedra', 'El ombligo del mundo'], answer: 0,
    explain: 'Chinchaysuyo, Antisuyo, Collasuyo y Contisuyo, con el Cusco al centro. «Ombligo del mundo» es lo que dicen que significa Cusco.' }),
  r({ id: 'pa_ca_3', concept: 'qhapaq_nan', kind: 'vf', prompt: 'En los tambos del camino había comida y depósitos para los viajeros.', answer: true,
    explain: 'Verdadero: cada día de camino había un tambo, con colcas llenas para quien viajaba por encargo del Inca.' }),
  // Los andenes
  r({ id: 'pa_an_1', concept: 'andenes', kind: 'opcion', prompt: '¿Para qué servían los andenes?',
    options: ['Para sembrar en las laderas sin que la lluvia se lleve la tierra', 'Para que bajaran los ríos', 'Para que corrieran los chasquis', 'Para adornar los templos'], answer: 0,
    explain: 'Terrazas con muros de piedra: tierra fértil en escalones, el agua bajando de a poco.' }),
  r({ id: 'pa_an_2', concept: 'andenes', kind: 'opcion', prompt: '¿Qué es el chuño?', level: 2,
    options: ['Papa helada y secada, que dura años', 'Maíz tostado', 'Una bebida de quinua', 'Lana de alpaca'], answer: 0,
    explain: 'Se aprovechan las heladas de la puna: la papa se congela de noche, se seca de día y se pisa.' }),
  r({ id: 'pa_an_3', concept: 'andenes', kind: 'ordenar', prompt: 'Ordena los pisos, del más bajo al más alto.', level: 2,
    steps: ['El valle tibio, con maíz', 'La ladera, con papa', 'La puna, con llamas y alpacas', 'Las cumbres nevadas, los apus'],
    explain: 'Cada altura da algo distinto. Un ayllu con chacras en varios pisos tenía de todo.' }),
  // Los muros de piedra
  r({ id: 'pa_pi_1', concept: 'piedra_inca', kind: 'opcion', prompt: '¿Qué forma tienen las puertas incas?',
    options: ['Trapezoidal: más angostas arriba', 'Redonda', 'Cuadrada', 'De arco, como las romanas'], answer: 0,
    explain: 'Más angostas arriba y con muros inclinados hacia adentro: así resisten los temblores.' }),
  r({ id: 'pa_pi_2', concept: 'piedra_inca', kind: 'vf', prompt: 'Los muros incas más finos se hicieron sin mezcla entre las piedras.', answer: true,
    explain: 'Verdadero: cada piedra se tallaba para encajar con sus vecinas. Entre ellas no entra ni una hoja.' }),
  r({ id: 'pa_pi_3', concept: 'piedra_inca', kind: 'opcion', prompt: '¿Por qué los muros incas aguantan los terremotos?', level: 2,
    options: ['Las piedras encajadas se mueven un poco y vuelven a su sitio', 'Tienen hierro adentro', 'Son de madera', 'Nunca tiembla en el Cusco'], answer: 0,
    explain: 'Bailan y se reacomodan. En varios terremotos se cayó lo que estaba encima, y lo inca quedó.' }),
  // Pachacútec
  r({ id: 'pa_vi_1', concept: 'vida_pachacutec', kind: 'opcion', prompt: '¿Qué quiere decir Pachacútec?',
    options: ['El que transforma el mundo', 'El hijo del Sol', 'El gran guerrero', 'El que cuenta'], answer: 0,
    explain: 'Pacha es mundo o tiempo; cutec, el que lo da vuelta. Tomó ese nombre después de defender el Cusco.' }),
  r({ id: 'pa_vi_2', concept: 'vida_pachacutec', kind: 'opcion', prompt: '¿Contra quiénes defendió el Cusco el joven Cusi Yupanqui?', level: 2,
    options: ['Los chancas', 'Los españoles', 'Los aztecas', 'Los mapuches'], answer: 0,
    explain: 'Hacia 1438. Su padre, el Inca Viracocha, había dejado la ciudad. Los españoles llegarían casi cien años después.' }),
  r({ id: 'pa_vi_3', concept: 'vida_pachacutec', kind: 'vf', prompt: 'El Tahuantinsuyo creció solo con alianzas, sin guerras.', answer: false, level: 2,
    explain: 'Falso: hubo alianzas y regalos, pero también guerras, y pueblos enteros trasladados (los mitimaes). La historia se cuenta entera.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'coricancha', field: 'historia', name: 'El Coricancha', where: 'Cusco, hacia 1450',
    text: 'El templo del Sol, el más importante del Tahuantinsuyo. Sus muros de piedra perfecta estaban cubiertos de láminas de oro, y en su jardín había plantas y animales de oro y plata. Pachacútec lo agrandó. Hoy, sobre sus muros, está el convento de Santo Domingo; el muro curvo sigue en pie.' },
  { id: 'sacsayhuaman', field: 'historia', name: 'Sacsayhuamán', where: 'Cusco, hacia 1450',
    text: 'Sobre el cerro al norte del Cusco, tres murallas en zigzag de piedras enormes que encajan sin mezcla. Pachacútec la empezó y tardó décadas en terminarse. Si el Cusco tiene forma de puma, Sacsayhuamán es su cabeza.' },
];

// ----- El Cusco, hacia 1450: Sacsayhuamán en el cerro del norte, la plaza de Huacaypata con su ushnu al centro, las
// kanchas de piedra con techos de paja, los ríos Saphy (oeste) y Tullumayu (este) encauzados, el Coricancha al sur,
// los andenes en las laderas y, al este, el Qhapaq Ñan con sus colcas -----
const cusco: MapDef = {
  id: 'cusco', name: 'El Cusco, hacia 1450',
  rows: [
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'm333333,~,,,,,,,,,,,,,,,,,,,,,,,,,,~,333333m',
    'm333333,~,,,,,ZZZZZZZZZZZZZZZ,,,,,,~,333333m',
    'm222222,~,,,,,ZZZZZZZZZZZZZZZ,,,,,,~,222222m',
    'm222222,~,,,,,ZZZZZZZZZZZZZZZ,,,,,,~,222222m',
    'm111111,~,,,,,ZZZZZZZZZZZZZZZ,,,,,,~,111111m',
    'm111111,~,,,,,,,,,,,,p,,,,,,,,,,,,,~,111111m',
    'm111111.~..,.ZZZZZZ..p,ZZZZZZ...,..~.111111m',
    'm,,.....~,,..ZZZZZZ..p,ZZZZZZ.,....~.......m',
    'm,,....,~pppppppppppppppppppppppppp~,.,..,.m',
    'm.,...,.~ZZZpfffffffffffffffpZZZZZZ~....,..m',
    'm,......~ZZZpffffffZZZffffffpZZZZZZ~.....,.m',
    'm.,.....~ZZZpffffffZZZffffffpZZZZZZ~......,m',
    'm,,.....~...pffffffZZZffffffpppppppbpppppppm',
    'm,.,..,,~,..pfffffffffffffffpZZZZZZ~.,...,,m',
    'mppppppppppppfffffffffffffffpZZZZZZ~....,..m',
    'm,,.,,,.~ZZZpfffffffffffffffpZZZZZZ~...,...m',
    'm..,..,.~ZZZpfffffffffffffffp......~,.,,.T.m',
    'm.,...T,~pppppppppppppppppppppppppp~.,,,...m',
    'm,T,..,.~ZZZpZZZZZZ.ZZZZZZZ,pZZZZZZ~....,,.m',
    'm......,~ZZZpZZZZZZ,ZZZZZZZ.pZZZZZZ~....,,,m',
    'm,,,Z...~ZZZpZZZZZZ.ZZZZZZZ,pZZZZZZ~.,Z.Z,,m',
    'm.,,...,~...p,......ZZZZZZZ,p.,,,,.~.,,....m',
    'm,..,...~...p...,.,fffffffffp.....,~..,....m',
    'm.......bppppppppppppppppppppppppppppppppppm',
    'm,,Z....~,..pZZZ,,........,.pZZZ..,~...,...m',
    'm.,.....~.,,pZZZ,..,..,,,...pZZZ,,,~.Z,Z.Z.m',
    'm.,..Z..~,..p.,..T.....,.T..p....T.~..,,Z..m',
    'm....,,.~...,...,...,.,..,,.,.,,...~.,,..,.m',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm',
  ],
  spawn: [2, 15],
  structures: [
    { kind: 'sacsayhuaman', x: 14, z: 2, w: 15, d: 4 },
    { kind: 'ushnu', x: 19, z: 11, w: 3, d: 3 },
    { kind: 'coricancha', x: 20, z: 19, w: 7, d: 4 },
    { kind: 'casa_inca', x: 13, z: 7, w: 3, d: 2 },
    { kind: 'casa_inca', x: 16, z: 7, w: 3, d: 2 },
    { kind: 'casa_inca', x: 23, z: 7, w: 3, d: 2 },
    { kind: 'casa_inca', x: 26, z: 7, w: 3, d: 2 },
    { kind: 'casa_inca', x: 9, z: 10, w: 3, d: 3 },
    { kind: 'casa_inca', x: 9, z: 16, w: 3, d: 2 },
    { kind: 'casa_inca', x: 9, z: 19, w: 3, d: 3 },
    { kind: 'casa_inca', x: 29, z: 10, w: 3, d: 3 },
    { kind: 'casa_inca', x: 32, z: 10, w: 3, d: 3 },
    { kind: 'casa_inca', x: 29, z: 14, w: 3, d: 3 },
    { kind: 'casa_inca', x: 32, z: 14, w: 3, d: 3 },
    { kind: 'casa_inca', x: 13, z: 19, w: 3, d: 3 },
    { kind: 'casa_inca', x: 16, z: 19, w: 3, d: 3 },
    { kind: 'casa_inca', x: 29, z: 19, w: 3, d: 3 },
    { kind: 'casa_inca', x: 32, z: 19, w: 3, d: 3 },
    { kind: 'casa_inca', x: 13, z: 25, w: 3, d: 2 },
    { kind: 'casa_inca', x: 29, z: 25, w: 3, d: 2 },
    { kind: 'colca', x: 37, z: 26, w: 1, d: 1 },
    { kind: 'colca', x: 39, z: 26, w: 1, d: 1 },
    { kind: 'colca', x: 41, z: 26, w: 1, d: 1 },
    { kind: 'colca', x: 38, z: 21, w: 1, d: 1 },
    { kind: 'colca', x: 40, z: 21, w: 1, d: 1 },
    { kind: 'llama', x: 3, z: 25, w: 1, d: 1 },
    { kind: 'llama', x: 5, z: 27, w: 1, d: 1, color: '#8a5a3a' },
    { kind: 'llama', x: 4, z: 21, w: 1, d: 1, color: '#2a2018' },
    { kind: 'llama', x: 40, z: 27, w: 1, d: 1 },
  ],
  theme: {
    sky: '#7ab8f0', fog: '#c8d8e8', fogDensity: 0.009, ambient: '#d8d0c0', sun: '#fff8e8',
    tiles: { '.': '#8aa050', ',': '#9aac5a', p: '#a89c88', f: '#d8c8a0', '~': '#4a88b8', b: '#8a7a62', m: '#7a6a5a', '1': '#7a9a48', '2': '#88a452', '3': '#96ae5c', Z: '#8a8478' },
    props: { tree: '#4a7a3a', trunk: '#5a4a3a', rock: '#8a8478', building: '#a09a8c', roof: '#c8a858' },
  },
  places: [
    { id: 'huacaypata', name: 'La plaza de Huacaypata', text: 'La gran plaza del Cusco, cubierta de arena traída desde el mar. Al centro, el ushnu, donde se sienta el Inca. De aquí salen los caminos a las cuatro regiones.', x: 20, z: 15, r: 5 },
    { id: 'coricancha', name: 'El Coricancha', text: 'El templo del Sol. Los muros brillan: están cubiertos de láminas de oro.', x: 23, z: 23, r: 3 },
    { id: 'sacsayhuaman', name: 'Sacsayhuamán', text: 'Tres murallas en zigzag, de piedras más grandes que una casa. Todavía se construye: se oyen los golpes de los canteros.', x: 21, z: 6, r: 4 },
    { id: 'andenes', name: 'Los andenes', text: 'Escalones de piedra y tierra sobre la ladera, con maíz abajo y papa arriba.', x: 4, z: 4, r: 4 },
    { id: 'qhapaq_nan', name: 'El Qhapaq Ñan', text: 'El camino principal sale hacia el Collasuyo, al sur. Junto a él, las colcas guardan maíz, papa y chuño.', x: 39, z: 24, r: 4 },
  ],
  wanderers: [
    { unit: 'chasqui', lines: ['Vengo del puesto de Huacarpay. Me pasaron un quipu y aquí lo dejo. ¡El siguiente ya está corriendo!', 'Si oyes un pututu en el camino, hazte a un lado: viene un chasqui.', 'Desde que bajó la luz morada, los quipus llegan enredados. El quipucamayoc no puede leerlos.'] },
    { unit: 'campesina_andenes', lines: ['Hoy trabajamos en la chacra de mi vecina; mañana ella viene a la mía. Eso es el ayni.', 'Abajo el maíz, arriba la papa. Cada escalón tiene su clima.', 'Las piedras de los muros se están soltando solas. ¡Una pasó rodando junto a mis papas!'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_pachacutec', x: 20, z: 15, unit: 'pachacutec_1450', facing: 0,
      talks: [
        { if: { notFlag: 'pachacutec_hablo' }, lines: [
          { who: 'pachacutec_1450', text: 'Te vi llegar por el camino del oeste, sin llama y sin carga. Nadie entra al Cusco sin que yo lo sepa.' },
          { who: 'yo', text: '¿Usted es Pachacútec?' },
          { who: 'pachacutec_1450', text: 'Así me llaman desde que defendí esta ciudad. Antes era Cusi Yupanqui. Pachacuti es cuando el mundo da la vuelta… y yo lo di vuelta.' },
          { who: 'pachacutec_1450', text: 'Pero ahora gira solo. Los quipus llegan enredados y nadie sabe cuánto hay en las colcas. Las piedras de los muros se sueltan y caminan. Los chasquis se pierden.' },
          { who: 'pachacutec_1450', text: 'Un imperio que no sabe contar se cae. Mi quipucamayoc te enseñará a anudar. Y antes, haz tres pruebas: los andenes, la piedra y los caminos.' },
        ], actions: [{ learn: 'carta_quipu' }, { codex: 'concepto:quipu' }, { codex: 'celebre:pachacutec' }, { flag: 'pachacutec_hablo' }, { toast: 'Nueva carta: Nudo del quipu (repite la cuenta)' }] },
        { if: { all: [{ flag: 'pachacutec_libre' }, { notFlag: 'pachacutec_final' }] }, lines: [
          { who: 'pachacutec_1450', text: 'Las cuentas cuadran y las piedras volvieron a su sitio. El mundo da vuelta cuando tiene que darla, no antes.' },
          { who: 'pachacutec_1450', text: 'Mi hijo Túpac Yupanqui llevará los caminos más lejos de lo que yo vi. Y algún día vendrán otros, de más allá del mar, y el mundo volverá a dar vuelta.' },
          { who: 'pachacutec_1450', text: 'Lo que hicimos con piedra, con nudos y con caminos sigue ahí. Toma este pututu: que te oigan llegar.' },
        ], actions: [{ give: 'pututu' }, { give: 'cancha_maiz', qty: 2 }, { codex: 'concepto:vida_pachacutec' }, { codex: 'lugar:sacsayhuaman' }, { flag: 'pachacutec_final' }] },
        { if: { all: [{ flagsCount: ['exp_andenes', 'exp_piedra', 'exp_caminos'], min: 3 }, { notFlag: 'exp_quipu' }] }, lines: [
          { who: 'pachacutec_1450', text: 'Tierra, piedra y camino. Ahora, la cuenta.' },
          { who: 'pachacutec_1450', text: 'El quipucamayoc está en la plaza con los quipus enredados. Desanúdalos con él y te dejarán subir a Sacsayhuamán.' },
        ] },
        { if: { flag: 'exp_quipu' }, lines: [{ who: 'pachacutec_1450', text: 'Mi eco está arriba, en Sacsayhuamán. Si se hace puma, no te quedes donde caen las piedras. Y cuando la tierra se doble en andenes, busca el escalón firme.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'pachacutec_1450', text: 'Descansa. Que te traigan mazamorra y cancha.' }], actions: [{ heal: true }, { toast: 'Pachacútec te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_anahuarque', x: 18, z: 15, unit: 'mama_anahuarque', facing: 0,
      talks: [
        { if: { notFlag: 'anahuarque_hablo' }, lines: [
          { who: 'mama_anahuarque', text: 'Vienes de lejos. Mi esposo ordena el mundo, pero el mundo lo sostienen los ayllus: la gente que siembra, teje y carga piedras por turnos.' },
          { who: 'mama_anahuarque', text: 'Mira el templo del Sol, al sur: hasta el oro de sus muros lo trajeron manos de las cuatro regiones.' },
        ], actions: [{ flag: 'anahuarque_hablo' }, { codex: 'lugar:coricancha' }] },
        { lines: [{ who: 'mama_anahuarque', text: 'Toma, un poco de cancha y agua fresca del Saphy.' }], actions: [{ heal: true }, { toast: 'Mama Anahuarque te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_quipucamayoc', x: 15, z: 16, unit: 'quipucamayoc', facing: 0,
      talks: [
        { lines: [
          { who: 'quipucamayoc', text: 'Mira esta cuerda: arriba, nudos simples para las centenas y las decenas; abajo, un nudo largo para las unidades. Donde no hay nudo, hay un cero.' },
          { who: 'quipucamayoc', text: 'Los colores dicen qué contamos: llamas, maíz, gente. Y la cuerda de arriba, la que cuelga hacia el otro lado, guarda la suma de todas.' },
        ] },
      ],
    },
    {
      kind: 'sign', id: 'exp_andenes', x: 4, z: 6, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_andenes' }, lines: [{ who: 'narrador', text: 'Un andén con el muro caído: la tierra se derramó por la ladera. Al lado, una chaquitaclla (el arado de pie) y un costal de semillas de papa.' }],
          actions: [{ reto: { concepts: ['andenes'], count: 2, pass: 2, title: 'Los andenes' }, onPass: [{ flag: 'exp_andenes' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'La tierra se vuelve a derramar. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El muro del andén está otra vez en pie, y la tierra quieta encima.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_piedra', x: 31, z: 6, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_piedra' }, lines: [{ who: 'narrador', text: 'La obra de Sacsayhuamán. Un hueco en el muro con forma rara, y al lado tres piedras talladas. Solo una encaja. Hay martillos de piedra dura y un montón de arena.' }],
          actions: [{ reto: { concepts: ['piedra_inca'], count: 2, pass: 2, title: 'La piedra' }, onPass: [{ flag: 'exp_piedra' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'La piedra no encaja. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La piedra encaja tan justo que no entra ni una hoja.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_caminos', x: 40, z: 23, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_caminos' }, lines: [{ who: 'narrador', text: 'Un puesto de chasquis junto al camino, vacío. Un pututu y un quipu tirados en el suelo: el mensaje se quedó a medio camino.' }],
          actions: [{ reto: { concepts: ['qhapaq_nan'], count: 2, pass: 2, title: 'Los caminos' }, onPass: [{ flag: 'exp_caminos' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'El mensaje no llega. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'A lo lejos suena un pututu. El mensaje sigue su camino.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_quipu', x: 16, z: 16, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_andenes', 'exp_piedra', 'exp_caminos'], min: 3 }, { notFlag: 'exp_quipu' }] },
          lines: [{ who: 'narrador', text: 'Una manta en el suelo de la plaza, con quipus enredados por la Entropía. Nadie sabe cuánto hay en las colcas. Para subir a Sacsayhuamán, hay que volver a contarlos.' }],
          actions: [{ minijuego: { tipo: 'quipu', concepts: ['quipu'], title: 'Los quipus enredados' },
            onWin: [{ flag: 'exp_quipu' }, { give: 'cancha_maiz' }, { toast: '¡Las cuentas cuadran otra vez! El camino a Sacsayhuamán se abre' }], onLose: [{ toast: 'Arriba las centenas, al medio las decenas, abajo el nudo largo. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_quipu' }, lines: [{ who: 'narrador', text: 'Los quipus de las colcas. ¿Contar otro?' }],
          actions: [{ minijuego: { tipo: 'quipu', concepts: ['quipu'], title: 'Otro quipu' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Una manta con quipus enredados. El quipucamayoc dice que Pachacútec quiere primero tus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_andenes', x: 42, z: 1, items: [{ id: 'cancha_maiz', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_andenes' },
    { kind: 'chest', id: 'cofre_chacras', x: 2, z: 28, items: [{ id: 'cancha_maiz' }], coins: 20 },
    { kind: 'enemy', id: 'enredos_plaza', x: 25, z: 11, group: ['quipu_enredado', 'quipu_enredado'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'piedras_obra', x: 31, z: 3, group: ['piedra_doce', 'piedra_doce'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_andenes', x: 4, z: 10, group: ['piedra_doce', 'quipu_enredado'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'enredos_colcas', x: 38, z: 16, group: ['quipu_enredado', 'piedra_doce'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_sur', x: 21, z: 27, group: ['quipu_enredado', 'piedra_doce', 'quipu_enredado'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_este', x: 39, z: 10, group: ['piedra_doce', 'quipu_enredado', 'quipu_enredado'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'puerta_sacsay', x: 21, z: 6, zone: 'sacsayhuaman', to: [10, 17], label: 'Subir a Sacsayhuamán',
      lockedUnless: { flag: 'exp_quipu' }, locked: 'Los guardias de la muralla no te dejan pasar. Pachacútec dijo que primero hicieras sus pruebas.',
    },
    { kind: 'exit', id: 'salida_archivo_pa', x: 1, z: 15, field: 'archivo', zone: 'vestibulo', to: [22, 13], label: 'Volver al Archivo' },
  ],
};

// ----- La explanada de Sacsayhuamán (arena): el pasto frente a las murallas en zigzag, al atardecer -----
const sacsayhuaman: MapDef = {
  id: 'sacsayhuaman', name: 'La explanada de Sacsayhuamán', music: 'combate',
  rows: [
    'mmmmmmmmmmmmmmmmmmmmm',
    'mZZZZZZZZZZZZZZZZZZZm',
    'mZZZZZZZZZZZZZZZZZZZm',
    'mZZZZZZZZZZZZZZZZZZZm',
    'm,..,...,....,..,..,m',
    'm...................m',
    'm..,......,.....,...m',
    'm...................m',
    'm.....,......,......m',
    'm...................m',
    'm,..................m',
    'm.......,......,....m',
    'm...................m',
    'm...,...............m',
    'm.............,.....m',
    'm...................m',
    'm..,......,.........m',
    'm...................m',
    'm.......,.......,...m',
    'm...................m',
    'mmmmmmmmmmmmmmmmmmmmm',
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'sacsayhuaman', x: 1, z: 1, w: 19, d: 3 },
  ],
  theme: {
    sky: '#e89a6a', fog: '#c88a7a', fogDensity: 0.012, ambient: '#e8c8a8', sun: '#ffd8a0',
    tiles: { '.': '#8a9a50', ',': '#9aa85a', m: '#7a6a5a', Z: '#8a8478' },
    props: { tree: '#4a7a3a', trunk: '#5a4a3a', rock: '#8a8478', building: '#a09a8c', roof: '#c8a858' },
  },
  places: [{ id: 'explanada', name: 'La explanada', text: 'El pasto frente a las murallas, donde se celebra la fiesta del Sol. Al sur se ve todo el Cusco, con forma de puma.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_pachacutec', x: 10, z: 8, group: ['eco_pachacutec_1450'], level: 5, boss: true,
      intro: [
        { who: 'eco_pachacutec_1450', text: '¿Para qué contar, si todo se acaba? ¿Para qué caminos, si nadie llega? Que el mundo dé la vuelta… y no pare nunca.' },
        { who: 'yo', text: 'Pachacútec dio vuelta el mundo para ordenarlo, no para tirarlo. Y lo hizo con miles de personas.' },
        { who: 'eco_pachacutec_1450', text: '¡Entonces que las piedras se levanten otra vez, como en la guerra de los chancas… pero contra ti!' },
        { who: 'pachacutec_1450', text: '(Desde la muralla) ¡Si se hace puma, mira dónde caen las piedras y sal de ahí! ¡Y cuando la tierra se doble, busca el escalón firme!' },
      ],
      onWin: [{ flag: 'pachacutec_libre' }, { celebre: 'pachacutec' }, { fichas: 2 }, { toast: '¡El eco se calma: Pachacútec queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_pachacutec_libre', x: 10, z: 11, unit: 'c_pachacutec', if: { flag: 'pachacutec_libre' },
      talks: [
        { if: { notFlag: 'pachacutec_libre_hablo' }, lines: [
          { who: 'c_pachacutec', text: 'Gracias. La Entropía quería un mundo que gire sin parar: sin cuentas, sin caminos, sin muros que encajen.' },
          { who: 'c_pachacutec', text: 'Cuenta lo que tienes, cuida lo que guardas y une lo que está lejos. Así se sostiene cualquier cosa grande.' },
          { who: 'c_pachacutec', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'pachacutec_libre_hablo' }] },
        { lines: [{ who: 'c_pachacutec', text: 'Ordenar la tierra es cuidar a su gente.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_sacsay', x: 10, z: 19, zone: 'cusco', to: [21, 7], label: 'Bajar al Cusco', lockedUnless: { flag: 'pachacutec_libre' }, locked: 'Una piedra de doce ángulos tapa la bajada: no te deja salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'historia_pachacutec', name: 'Historia: el mundo que da la vuelta', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz carmesí hacia el Cusco, hacia 1450', done: { flag: 'zona:cusco' }, target: 'portal_pachacutec', zone: 'vestibulo' },
      { text: 'Encuentra a Pachacútec en la plaza de Huacaypata', done: { flag: 'pachacutec_hablo' }, target: 'npc_pachacutec', zone: 'cusco' },
      { text: 'Haz las tres pruebas: los andenes, la piedra y los caminos', done: { flagsCount: ['exp_andenes', 'exp_piedra', 'exp_caminos'], min: 3 } },
      { text: 'Desenreda los quipus con el quipucamayoc', done: { flag: 'exp_quipu' }, target: 'mesa_quipu', zone: 'cusco' },
      { text: 'Vence al eco de Pachacútec en Sacsayhuamán', done: { flag: 'pachacutec_libre' }, target: 'puerta_sacsay', zone: 'cusco' },
      { text: 'Habla con Pachacútec, ya libre', done: { flag: 'pachacutec_libre_hablo' }, target: 'npc_pachacutec_libre', zone: 'sacsayhuaman' },
      { text: 'Vuelve con Pachacútec a la plaza', done: { flag: 'pachacutec_final' }, target: 'npc_pachacutec', zone: 'cusco' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_pachacutec' }, { toast: 'Época completa: el Cusco, hacia 1450. Pachacútec se une a tus célebres.' }],
  },
  {
    id: 'andenes_escondidos', name: 'Lo que guardan los andenes altos', startIf: { flag: 'pachacutec_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido en el andén más alto del este', done: { flag: 'secreto_andenes' } }],
    reward: [{ coins: 20 }],
  },
];

export const PACHACUTEC = { units, abilities, items, maps: [cusco, sacsayhuaman], concepts, challenges, celebrities: [], landmarks, quests };
