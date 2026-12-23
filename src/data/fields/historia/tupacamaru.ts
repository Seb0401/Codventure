// Historia, época 6: Tinta, octubre de 1780. José Gabriel Condorcanqui tiene 42 años: es cacique de Pampamarca,
// Tungasuca y Surimana, y arriero, con cientos de mulas que cargan mercadería por el Camino Real, del Cusco a Potosí.
// Desciende de Túpac Amaru, el último inca de Vilcabamba, y por eso se hace llamar Túpac Amaru. Ve todos los días lo que
// sufre su gente: la mita, que lleva a los hombres por turnos a las minas de Potosí; el reparto, con el que el
// corregidor los obliga a comprarle mercadería cara; los obrajes, donde se teje sin descanso. Lleva años reclamando
// con papeles, en el Cusco y en Lima, y nadie lo escucha. Un mes después, el 4 de noviembre, empezará la mayor
// rebelión de la América colonial. La Entropía soltó aquí al eco de Túpac Amaru, que ya no cree en la justicia, solo
// en el fuego («Solo queda el fuego»). Hay tres pruebas (la mita, el reparto y el cacique), el minijuego La recua y el
// eco en el abra de La Raya, donde se transforma en el Cerro Rico de Potosí e invoca el vuelo del cóndor. Rigor:
// escolar. La rebelión y su final (la ejecución en el Cusco, en 1781) se cuentan como hechos, sin escenas de violencia.
// Las leguas de los retos están redondeadas.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Túpac Amaru)
  { id: 'carta_recua', name: 'La recua', icon: 'triple', field: 'historia', description: 'Una recua de mulas pasa al trote, en fila, y atropella a los enemigos de una línea, tres veces. En el QTE, sigue el paso de las mulas.', element: 'fisico', kind: 'attack', shape: 'line', range: 5, power: 3, hits: 3, cost: 3, cooldown: 2, fx: 'beam', qte: 'ritmo', color: '#c8a868', concept: 'arrieria' },
  // Enemigos
  { id: 'cobro_reparto', name: 'Cobro del reparto', field: 'historia', description: 'Te encaja una mercadería que no pediste, y te la cobra el doble: pesa y debilita.', element: 'fisico', kind: 'attack', shape: 'single', range: 1, power: 6, cost: 1, cooldown: 1, fx: 'slash', color: '#b8a078', status: [{ id: 'ralentizado', turns: 1, chance: 0.25 }] },
  { id: 'varazo', name: 'Varazo', field: 'historia', description: 'Un golpe de vara desde lejos, con la lista de precios que nadie puede discutir.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#c8c8d0', status: [{ id: 'confundido', turns: 1, chance: 0.2 }] },
  { id: 'turno_mita', name: 'Turno de mita', field: 'historia', description: 'La montaña llama: un golpe que arrastra hacia la mina.', element: 'fisico', kind: 'attack', shape: 'single', range: 2, power: 7, cost: 1, cooldown: 1, fx: 'slash', color: '#a85a3a', status: [{ id: 'aturdido', turns: 1, chance: 0.2 }] },
];

const items: ItemDef[] = [
  { id: 'cencerro_madrina', name: 'El cencerro de la mula madrina', field: 'historia', kind: 'reliquia', rarity: 'historico', color: '#c8a040', perks: { coins: 0.06, energy: 0.04 },
    description: 'Un cencerro de bronce gastado, con una cinta roja. Lo lleva la mula madrina, la que va adelante: las demás siguen su sonido, de día y de noche.',
    lore: 'Las recuas de la colonia llevaban adelante una mula madrina, a veces una yegua, con un cencerro. Las mulas la seguían sin que nadie las arreara. La recua de Túpac Amaru llegó a tener unas trescientas cincuenta mulas, y con ellas conoció todos los pueblos del camino y a su gente.' },
  { id: 'pan_chuta', name: 'Pan chuta', field: 'historia', kind: 'consumible', description: 'Un pan grande y redondo, de los hornos de Oropesa, en el camino al Cusco, con anís. Recupera 25 de vida.', heal: 25, color: '#d8a860' },
];

const TUPAC_MODEL: UnitDef['model'] = { skin: '#a8724a', body: '#1e1e24', legs: '#2a2a30', accent: '#c23c3a', hair: { style: 'long', color: '#1a120c' }, top: 'coat', accessories: ['hat'], accessoryColor: '#16161c', boots: '#16161c', mouth: 'serious', gear: { main: { shape: 'staff', color: '#2a2024' } } };

const units: UnitDef[] = [
  {
    id: 'tupacamaru_1780', name: 'Túpac Amaru II', title: 'Cacique y arriero, 42 años', field: 'historia',
    model: TUPAC_MODEL,
    stats: { hp: 30, atk: 5, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'fisico', abilities: [],
    bio: 'José Gabriel Condorcanqui nació en Surimana en 1738. Estudió en el colegio de los hijos de caciques del Cusco, habla quechua y castellano y lee latín. Es cacique de tres pueblos y arriero: conoce el Camino Real de punta a punta.',
  },
  {
    id: 'micaela_bastidas', name: 'Micaela Bastidas', title: 'Su esposa', field: 'historia',
    model: { skin: '#a8724a', body: '#2a4a8a', legs: '#3a2a3a', accent: '#c23c3a', hair: { style: 'braids', color: '#121216' }, top: 'dress', accessories: ['hat'], accessoryColor: '#f0e8d8', lashes: true, mouth: 'serious', gear: { main: { shape: 'quill', color: '#f4f0e8' } } },
    stats: { hp: 24, atk: 4, def: 4, mov: 3, spd: 5, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Pampamarca y se casó con José Gabriel en 1760. Lleva las cuentas de la recua, organiza a la gente y escribe las cartas. Cuando estalle la rebelión, será ella quien la sostenga desde Tungasuca.',
  },
  {
    id: 'fernando_tupac', name: 'Fernando', title: 'El hijo menor, 12 años', field: 'historia',
    model: { skin: '#a8724a', body: '#6a3a2a', legs: '#2a2a30', accent: '#c8a040', hair: { style: 'bangs', color: '#121216' }, top: 'tunic', accessories: ['cap'], accessoryColor: '#c23c3a', mouth: 'smile', build: 'kid' },
    stats: { hp: 16, atk: 2, def: 2, mov: 3, spd: 6, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'El menor de los tres hijos de José Gabriel y Micaela. Le encanta ir con la recua y aprenderse el nombre de cada mula.',
  },
  {
    id: 'mitayo_tinta', name: 'Mitayo de Tinta', title: 'Volvió de Potosí', field: 'historia',
    model: { skin: '#a8724a', body: '#5a4a3a', legs: '#3a3028', accent: '#8a3a2a', hair: { style: 'flat', color: '#1a1a1a' }, top: 'tunic', accessories: ['cap'], accessoryColor: '#8a3a2a', mouth: 'frown', build: 'slim' },
    stats: { hp: 18, atk: 3, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Le tocó su turno de mita y caminó dos meses hasta Potosí con su mujer y sus hijos. Trabajó un año dentro del cerro. Volvió flaco y con tos, pero volvió.',
  },
  {
    id: 'tejedora_obraje', name: 'Tejedora del obraje', title: 'Teje para pagar una deuda', field: 'historia',
    model: { skin: '#a8724a', body: '#c23c3a', legs: '#2a2a3a', accent: '#e8a030', hair: { style: 'braids', color: '#121216' }, top: 'dress', accessories: ['hat'], accessoryColor: '#5a3a2a', lashes: true, mouth: 'neutral' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Trabaja en el obraje desde que su padre no pudo pagar lo que le cobraron en el reparto. Teje bayeta de sol a sol, y la deuda nunca baja.',
  },
  {
    id: 'arriero_recua', name: 'Arriero de la recua', title: 'Trabaja para José Gabriel', field: 'historia',
    model: { skin: '#a8724a', body: '#3a5a3a', legs: '#3a3028', accent: '#c8a040', hair: { style: 'flat', color: '#1a1a1a' }, top: 'jacket', accessories: ['hat', 'scarf'], accessoryColor: '#c23c3a', mouth: 'smile', boots: '#3a2a1a', gear: { main: { shape: 'staff', color: '#7a5a3a' } } },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Arrea mulas desde chico. Sabe cargar un fardo para que no se caiga en la bajada, curar una pata y cruzar un río crecido.',
  },
  {
    id: 'fardo_reparto', name: 'Fardo del reparto', title: 'Lo que nadie pidió', field: 'historia',
    model: { shape: 'monster', monster: 'fardo_reparto', skin: '#b8a078', body: '#b8a078', accent: '#6a4a2a', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.8, fisico: 1.4 }, abilities: ['cobro_reparto'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5, drops: [{ item: 'pan_chuta', chance: 0.2 }],
    bio: 'Un bulto de mercadería del reparto, amarrado con sogas, que la Entropía echó a andar con patas de mula. Por las rendijas se asoman medias de seda, un espejo y paño caro.',
    lesson: 'El reparto de mercancías era una venta obligada: el corregidor compraba mercadería y la repartía entre los indígenas de su provincia, a precios mucho más altos, y ellos tenían que pagarla. A veces eran mulas o herramientas; a veces, cosas que no servían en un pueblo de la sierra. El que no podía pagar terminaba endeudado o trabajando en un obraje.',
  },
  {
    id: 'vara_corregidor', name: 'Vara del corregidor', title: 'Manda sin escuchar', field: 'historia',
    model: { shape: 'monster', monster: 'vara_corregidor', skin: '#1e1a1e', body: '#1e1a1e', accent: '#c8c8d0', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 14, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['varazo'], kind: 'tirador',
    xp: 15, coins: 5,
    bio: 'La vara negra con puño de plata, el signo del mando del corregidor, flotando sola con la lista de precios del reparto prendida.',
    lesson: 'El corregidor gobernaba una provincia en nombre del rey de España: cobraba el tributo, hacía justicia y organizaba la mita. Se compraba el cargo por unos años, y muchos querían recuperar lo que pagaron con el reparto. Después de la rebelión, en 1784, la Corona suprimió los corregimientos y los repartos.',
  },
  {
    id: 'eco_tupacamaru_1780', name: 'El eco de Túpac Amaru', title: 'Solo queda el fuego', field: 'historia',
    model: { ...TUPAC_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'staff', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 76, atk: 7, def: 4, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['turno_mita', 'cobro_reparto', 'varazo'],
    special: { name: 'El reparto forzoso', shout: '¡Que nadie se libre de la cuenta!', color: '#c8a868', every: 13, steps: [
      { kind: 'summon', ids: ['fardo_reparto'] }, { kind: 'zones', at: 0.4, pattern: 'cruz', power: 5, color: '#c8a868' } ] },
    boss: true, xp: 120, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El Cerro Rico', text: 'El eco se hunde en la tierra helada del abra. La puna tiembla, y al fondo se levanta una montaña roja, con las bocas de sus minas encendidas: el Cerro Rico de Potosí, el que se lleva a los hombres de la mita.', minijuego: 'recua',
        arena: { sky: '#1a1424', fog: '#2a2034', light: '#ffb080' },
        model: { shape: 'monster', monster: 'cerro_rico', skin: '#a85a3a', body: '#a85a3a', accent: '#7a3a2a', eyes: '#c23cff', scale: 1.2 },
        summon: ['fardo_reparto', 'vara_corregidor'] },
      { atHp: 0.3, name: 'El vuelo del cóndor', text: 'El cerro se agrieta y se apaga. Sobre el abra pasa una sombra enorme: un cóndor, el ave de los Andes, con las alas abiertas.', haste: 1.15, special: INVOCACIONES.tupacamaru,
        hazard: { name: 'Granizo de la puna', every: 4, count: 3, power: 5, color: '#e8f0ff', status: [{ id: 'ralentizado', turns: 1, chance: 0.25 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Túpac Amaru. Pidió justicia con papeles durante años y nadie lo escuchó; el eco se quedó con esa rabia y nada más. Ya no cree en las leyes ni en la gente: solo queda el fuego.',
    lesson: 'Túpac Amaru se rebeló contra los abusos: la mita, el reparto, los obrajes y los corregidores. Antes de levantarse, reclamó durante años por los caminos de la ley, y no lo escucharon. Su rebelión fue vencida, pero los abusos que denunció ya no se pudieron esconder, y su nombre quedó como símbolo de la lucha por la justicia en todo el continente.',
    exam: ['arrieria', 'vida_tupac'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'mita', field: 'historia', name: 'La mita de Potosí', topic: 'tupacamaru',
    summary: 'La mita era un trabajo por turnos. Los incas la usaban para construir caminos, andenes y templos. Los españoles la cambiaron: desde 1573, el virrey Toledo ordenó que dieciséis provincias del sur, entre ellas la de Tinta, mandaran cada año a uno de cada siete hombres adultos a trabajar en las minas de plata de Potosí, en el Cerro Rico. Caminaban unos dos meses, muchas veces con su familia, y trabajaban un año. Les pagaban muy poco, dentro de la mina el aire era malo y con el mercurio que se usaba para sacar la plata muchos se enfermaban. Muchos no volvían, y los pueblos se iban quedando sin hombres.',
    example: ['La plata de Potosí se volvió monedas que circularon por medio mundo, hasta China.', 'Para no ir a la mita, muchas familias dejaban su pueblo y se iban a otro lado, donde no los conocían.'] },
  { id: 'reparto', field: 'historia', name: 'El reparto', topic: 'tupacamaru',
    summary: 'El reparto de mercancías era una venta obligada. El corregidor de cada provincia compraba mercadería (mulas, telas, herramientas, a veces cosas que no servían en la sierra) y la repartía entre los indígenas, que tenían que pagarla a un precio mucho más alto, aunque no la quisieran. Desde 1751 hasta tuvo una lista de precios oficial. El que no pagaba podía terminar preso o trabajando en un obraje, un taller de tejidos donde se trabajaba de sol a sol. Además, en 1776 subió la alcabala, el impuesto a lo que se vendía, y se pusieron aduanas en los caminos: eso golpeó a los arrieros y a los comerciantes.',
    example: ['Un comunero que tenía que pagar una mula del reparto al triple de su precio podía pasar años endeudado.', 'El obraje de Pomacanchi, cerca de Tinta, era uno de los más grandes y más duros de la región.'] },
  { id: 'cacique', field: 'historia', name: 'El cacique y sus reclamos', topic: 'tupacamaru',
    summary: 'El cacique (o curaca) era la autoridad indígena de un pueblo: cobraba el tributo, organizaba los turnos de la mita y hablaba con las autoridades españolas por su gente. Estaba en el medio, entre su pueblo y el corregidor. José Gabriel Condorcanqui era cacique de Pampamarca, Tungasuca y Surimana. Antes de rebelarse, usó la ley: presentó papeles en el Cusco y viajó a Lima en 1777 para pedir que los hombres de su provincia no fueran a la mita de Potosí, y para que se reconociera que descendía de Túpac Amaru, el último inca de Vilcabamba. No consiguió nada.',
    example: ['Un cacique tenía que entregar el tributo completo aunque faltara gente en su pueblo: muchos ponían de su bolsillo.', 'En Lima esperó casi un año una respuesta que no llegó.'] },
  { id: 'arrieria', field: 'historia', name: 'La arriería', topic: 'tupacamaru', ability: 'carta_recua',
    summary: 'En la sierra no había carros ni caminos para ruedas: todo se llevaba a lomo de mula o de llama. Los arrieros llevaban recuas de muchas mulas, con una mula madrina adelante y su cencerro. Cada mula cargaba unas ocho a diez arrobas (una arroba son unos 11,5 kilos), en dos fardos a los costados. Si la carga no entraba justa, hacía falta una mula más: no se puede llevar media mula. Una recua caminaba unas cinco leguas por día (una legua es lo que se camina en una hora, unos cinco kilómetros) y descansaba cada tanto. Llevaban de todo: coca, aguardiente, telas, sal, el azogue (mercurio) de Huancavelica para las minas, y la plata de vuelta.',
    example: ['90 arrobas, a 8 por mula: 90 ÷ 8 = 11, y sobran 2. Esas 2 van en otra mula: 12 mulas.', 'Túpac Amaru llegó a tener unas 350 mulas: era uno de los arrieros más importantes del sur.'] },
  { id: 'camino_real', field: 'historia', name: 'El Camino Real', topic: 'tupacamaru',
    summary: 'El Camino Real del sur unía Lima, el Cusco y Potosí. En buena parte seguía el Qhapaq Ñan, el camino de los incas, con sus tambos para descansar. Del Cusco salía por Urcos, Quiquijana y Tinta, subía al abra de La Raya, a más de 4300 metros, bajaba al altiplano por Ayaviri y Juliaca, bordeaba el lago Titicaca y seguía hasta La Paz, Oruro y Potosí. De un pueblo a otro hay varios caminos posibles; para saber cuál es el más corto hay que sumar las leguas de cada tramo. A veces el camino que pasa por menos pueblos es más largo.',
    example: ['Del Cusco a Potosí hay más de doscientas leguas: una recua tardaba unos dos meses.', 'Por el camino viajaban también las noticias: un arriero sabía antes que nadie lo que pasaba en cada pueblo.'] },
  { id: 'vida_tupac', field: 'historia', name: 'Túpac Amaru II, el cacique rebelde', topic: 'tupacamaru',
    summary: 'José Gabriel Condorcanqui (1738-1781) nació en Surimana, en la provincia de Tinta. Fue cacique y arriero, y se casó con Micaela Bastidas, que fue su compañera en todo. Reclamó por la ley durante años sin respuesta. El 4 de noviembre de 1780 apresó al corregidor Antonio de Arriaga y empezó la rebelión: pedía acabar con la mita, el reparto, los obrajes y los corregidores, y en Tungasuca declaró libres a los esclavos. Ganó en Sangarará, pero no pudo tomar el Cusco. En 1781 fue capturado y ejecutado en la plaza del Cusco, junto a Micaela y parte de su familia. La lucha siguió con otros, como Túpac Katari y Bartolina Sisa en el Alto Perú. Hoy su nombre es símbolo de la lucha por la justicia.',
    example: ['En 1784, después de la rebelión, la Corona suprimió los corregimientos y los repartos.', 'Su hijo menor, Fernando, que tenía unos doce años, fue llevado preso a España, y vivió allá el resto de su vida.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'historia' } as ChallengeDef);
const N = (id: string, nombre: string, x: number, y: number) => ({ id, nombre, x, y });
const challenges: ChallengeDef[] = [
  // La mita de Potosí
  r({ id: 'tu_mi_1', concept: 'mita', kind: 'opcion', prompt: '¿Qué era la mita de Potosí?',
    options: ['Un turno de trabajo obligatorio en las minas de plata', 'Una fiesta de la cosecha', 'Un impuesto a la sal', 'Una escuela para caciques'], answer: 0,
    explain: 'Uno de cada siete hombres de dieciséis provincias, cada año, a trabajar en el Cerro Rico.' }),
  r({ id: 'tu_mi_2', concept: 'mita', kind: 'vf', prompt: 'La provincia de Tinta tenía que mandar mitayos a Potosí.', answer: true,
    explain: 'Verdadero: era una de las dieciséis provincias de la mita. Por eso Túpac Amaru reclamaba.' }),
  r({ id: 'tu_mi_3', concept: 'mita', kind: 'opcion', prompt: '¿Qué hacían los incas con la mita, antes de los españoles?', level: 2,
    options: ['Turnos para construir caminos, andenes y templos', 'Mandaban a todos a Potosí', 'No existía', 'La usaban para vender plata a Europa'], answer: 0,
    explain: 'Era trabajo por turnos para obras de todos. Los españoles la usaron sobre todo para las minas.' }),
  r({ id: 'tu_mi_4', concept: 'mita', kind: 'opcion', prompt: '¿Por qué muchos mitayos se enfermaban en Potosí?', level: 2,
    options: ['Por el aire malo de la mina y el mercurio que se usaba para la plata', 'Por el calor del desierto', 'Por comer mucho', 'Por el mar'], answer: 0,
    explain: 'El azogue (mercurio) se mezclaba con la plata molida, y es venenoso.' }),
  r({ id: 'tu_mi_5', concept: 'mita', kind: 'ordenar', prompt: 'Ordena del más antiguo al más reciente.', level: 3,
    steps: ['Pachacútec ordena el Tahuantinsuyo', 'El virrey Toledo organiza la mita de Potosí', 'Túpac Amaru viaja a Lima a reclamar', 'Empieza la rebelión de Túpac Amaru', 'La mita se suprime, después de la independencia'],
    explain: 'Hacia 1450; 1573; 1777; 1780. La mita se suprimió en 1812, y de nuevo después de la independencia, en 1825.' }),
  // El reparto
  r({ id: 'tu_re_1', concept: 'reparto', kind: 'opcion', prompt: '¿Qué era el reparto de mercancías?',
    options: ['Una venta obligada: el corregidor hacía comprar mercadería cara', 'Un regalo del rey', 'Una feria libre', 'Una forma de repartir la cosecha'], answer: 0,
    explain: 'Aunque no la quisieran, tenían que pagarla, y a precios mucho más altos.' }),
  r({ id: 'tu_re_2', concept: 'reparto', kind: 'vf', prompt: 'En un obraje se tejía con horarios cortos y buen pago.', answer: false,
    explain: 'Falso: se trabajaba de sol a sol, muchas veces para pagar deudas que no bajaban nunca.' }),
  r({ id: 'tu_re_3', concept: 'reparto', kind: 'opcion', prompt: '¿Quién hacía el reparto en cada provincia?', level: 2,
    options: ['El corregidor', 'El cacique', 'El cura', 'El arriero'], answer: 0,
    explain: 'El corregidor compraba el cargo por unos años y muchos querían recuperar el dinero con el reparto.' }),
  r({ id: 'tu_re_4', concept: 'reparto', kind: 'opcion', prompt: 'En 1776 subió la alcabala y se pusieron aduanas. ¿A quiénes golpeó eso, sobre todo?', level: 2,
    options: ['A los arrieros y comerciantes', 'A los mineros de Potosí', 'Al virrey', 'A nadie'], answer: 0,
    explain: 'La alcabala era un impuesto a lo que se vendía. Los arrieros, como Túpac Amaru, pagaban en cada aduana.' }),
  r({ id: 'tu_re_5', concept: 'reparto', kind: 'vf', prompt: 'Después de la rebelión, la Corona suprimió los corregimientos y los repartos.', answer: true, level: 3,
    explain: 'Verdadero: en 1784, con el sistema de intendencias. Los abusos que denunció Túpac Amaru ya no se podían esconder.' }),
  // El cacique y sus reclamos
  r({ id: 'tu_ca_1', concept: 'cacique', kind: 'opcion', prompt: '¿Qué hacía un cacique?',
    options: ['Era la autoridad indígena de su pueblo, entre su gente y los españoles', 'Era el rey de España', 'Era el dueño de las minas', 'Era un soldado del virrey'], answer: 0,
    explain: 'Cobraba el tributo, organizaba la mita y hablaba por su gente.' }),
  r({ id: 'tu_ca_2', concept: 'cacique', kind: 'vf', prompt: 'Antes de rebelarse, Túpac Amaru reclamó con papeles en el Cusco y en Lima.', answer: true,
    explain: 'Verdadero: viajó a Lima en 1777 a pedir que su gente no fuera a la mita. No le respondieron.' }),
  r({ id: 'tu_ca_3', concept: 'cacique', kind: 'opcion', prompt: '¿Por qué José Gabriel Condorcanqui se hacía llamar Túpac Amaru?', level: 2,
    options: ['Porque descendía de Túpac Amaru, el último inca de Vilcabamba', 'Porque se lo puso el virrey', 'Porque así se llamaba su mula', 'Porque era un apodo de la escuela'], answer: 0,
    explain: 'Túpac Amaru I fue ejecutado en el Cusco en 1572. Dos siglos después, su nombre volvió.' }),
  r({ id: 'tu_ca_4', concept: 'cacique', kind: 'opcion', prompt: '¿Dónde estudió José Gabriel de joven?', level: 3,
    options: ['En el colegio para hijos de caciques, en el Cusco', 'En Madrid', 'En Potosí', 'No fue a la escuela'], answer: 0,
    explain: 'El colegio de San Francisco de Borja, de los jesuitas. Ahí aprendió castellano, latín y leyes.' }),
  // La arriería
  r({ id: 'tu_ar_1', concept: 'arrieria', kind: 'opcion', prompt: '¿Por qué en la sierra todo se llevaba en mula o en llama?',
    options: ['Porque no había caminos para carros ni ruedas', 'Porque las mulas eran baratas', 'Porque estaba prohibido usar carros', 'Porque no había ríos'], answer: 0,
    explain: 'Cuestas, abras de más de cuatro mil metros y senderos angostos: solo pasaba una mula.' }),
  r({ id: 'tu_ar_2', concept: 'arrieria', kind: 'vf', prompt: 'La mula madrina va adelante con un cencerro, y las demás la siguen.', answer: true,
    explain: 'Verdadero: así la recua no se dispersa, ni de noche.' }),
  // El Camino Real
  r({ id: 'tu_cr_1', concept: 'camino_real', kind: 'opcion', prompt: '¿Qué ciudades unía el Camino Real del sur?',
    options: ['Lima, el Cusco y Potosí', 'Lima y Madrid', 'Quito y Bogotá', 'Arequipa y Santiago'], answer: 0,
    explain: 'Y en buena parte seguía el camino de los incas, el Qhapaq Ñan.' }),
  r({ id: 'tu_cr_2', concept: 'camino_real', kind: 'vf', prompt: 'El camino que pasa por menos pueblos es siempre el más corto.', answer: false, level: 2,
    explain: 'Falso: hay que sumar las leguas de cada tramo. Dos tramos largos pueden sumar más que cuatro cortos.' }),
  // La recua (minijuego): carga
  r({ id: 'tu_rc_1', concept: 'arrieria', kind: 'recua', prompt: 'Hay que llevar 80 arrobas de sal y cada mula carga 8. ¿Cuántas mulas hacen falta?',
    recua: { modo: 'carga', total: 80, porMula: 8, que: 'sal' },
    explain: '80 ÷ 8 = 10, justo: 10 mulas.' }),
  r({ id: 'tu_rc_2', concept: 'arrieria', kind: 'recua', prompt: 'Hay 100 arrobas de coca y cada mula carga 8. ¿Cuántas mulas hacen falta?',
    recua: { modo: 'carga', total: 100, porMula: 8, que: 'coca' },
    explain: '100 ÷ 8 = 12, y sobran 4 arrobas. Van en otra mula: 13.' }),
  r({ id: 'tu_rc_3', concept: 'arrieria', kind: 'recua', prompt: 'Un comerciante manda 250 arrobas de aguardiente de Moquegua. Cada mula carga 9. ¿Cuántas mulas?', level: 2,
    recua: { modo: 'carga', total: 250, porMula: 9, que: 'aguardiente' },
    explain: '250 ÷ 9 = 27, y sobran 7. Una mula más: 28.' }),
  r({ id: 'tu_rc_4', concept: 'arrieria', kind: 'recua', prompt: 'Para la feria hay 1000 arrobas de bayeta del obraje. Cada mula carga 12. ¿Cuántas mulas?', level: 2,
    recua: { modo: 'carga', total: 1000, porMula: 12, que: 'bayeta' },
    explain: '1000 ÷ 12 = 83, y sobran 4: 84 mulas.' }),
  r({ id: 'tu_rc_5', concept: 'arrieria', kind: 'recua', prompt: 'Las minas de Potosí piden 3500 arrobas de azogue de Huancavelica. Cada mula carga 8. ¿Cuántas mulas?', level: 3,
    recua: { modo: 'carga', total: 3500, porMula: 8, que: 'azogue' },
    explain: '3500 ÷ 8 = 437, y sobran 4: 438 mulas. Más que toda la recua de Túpac Amaru.' }),
  // La recua: jornadas
  r({ id: 'tu_jo_1', concept: 'arrieria', kind: 'recua', prompt: 'De Tinta al Cusco hay unas 20 leguas. La recua camina 5 por día. ¿Cuántos días tarda?',
    recua: { modo: 'jornadas', leguas: 20, porDia: 5 },
    explain: '20 ÷ 5 = 4 días.' }),
  r({ id: 'tu_jo_2', concept: 'arrieria', kind: 'recua', prompt: 'Son 22 leguas y la recua camina 5 por día. ¿Cuántos días tarda?',
    recua: { modo: 'jornadas', leguas: 22, porDia: 5 },
    explain: '22 ÷ 5 = 4, y faltan 2 leguas: un quinto día, más corto.' }),
  r({ id: 'tu_jo_3', concept: 'arrieria', kind: 'recua', prompt: 'Son 36 leguas por la puna. La recua camina 4 por día y descansa un día cada 3 días de camino. ¿Cuántos días tarda en total?', level: 2,
    recua: { modo: 'jornadas', leguas: 36, porDia: 4, descanso: 3 },
    explain: '36 ÷ 4 = 9 días de camino. Descansa después del día 3 y del 6 (después del 9 ya llegó): 9 + 2 = 11.' }),
  r({ id: 'tu_jo_4', concept: 'arrieria', kind: 'recua', prompt: 'Del Cusco a Potosí hay unas 200 leguas. La recua camina 5 por día y descansa un día cada 6. ¿Cuántos días tarda?', level: 3,
    recua: { modo: 'jornadas', leguas: 200, porDia: 5, descanso: 6 },
    explain: '200 ÷ 5 = 40 días de camino, y 6 descansos (después de los días 6, 12, 18, 24, 30 y 36): 46 días, más de mes y medio.' }),
  r({ id: 'tu_jo_5', concept: 'arrieria', kind: 'recua', prompt: 'Son 125 leguas. La recua camina 5 por día y descansa un día cada 5. ¿Cuántos días tarda?', level: 3,
    recua: { modo: 'jornadas', leguas: 125, porDia: 5, descanso: 5 },
    explain: '125 ÷ 5 = 25 días de camino. Descansos después de los días 5, 10, 15 y 20: 4. Total: 29.' }),
  // La recua: ruta
  r({ id: 'tu_ru_1', concept: 'camino_real', kind: 'recua', prompt: '¿Cuál es el camino más corto de Tinta a Pomacanchi? (leguas redondeadas)',
    recua: { modo: 'ruta', desde: 'tinta', hasta: 'pomacanchi',
      nodos: [N('tinta', 'Tinta', 80, 15), N('tungasuca', 'Tungasuca', 45, 35), N('combapata', 'Combapata', 90, 60), N('yanaoca', 'Yanaoca', 55, 85), N('pomacanchi', 'Pomacanchi', 10, 70)],
      tramos: [['tinta', 'tungasuca', 4], ['tungasuca', 'pomacanchi', 5], ['tinta', 'combapata', 3], ['combapata', 'yanaoca', 4], ['yanaoca', 'pomacanchi', 3], ['tungasuca', 'yanaoca', 4]] },
    explain: 'Por Tungasuca: 4 + 5 = 9. Por Combapata y Yanaoca son 10.' }),
  r({ id: 'tu_ru_2', concept: 'camino_real', kind: 'recua', prompt: 'Del Cusco a Sicuani, ¿por dónde es más corto? (leguas redondeadas)', level: 2,
    recua: { modo: 'ruta', desde: 'cusco', hasta: 'sicuani',
      nodos: [N('cusco', 'Cusco', 5, 10), N('urcos', 'Urcos', 30, 25), N('quiquijana', 'Quiquijana', 50, 40), N('acomayo', 'Acomayo', 25, 65), N('combapata', 'Combapata', 65, 55), N('tinta', 'Tinta', 75, 70), N('pomacanchi', 'Pomacanchi', 40, 90), N('sicuani', 'Sicuani', 95, 90)],
      tramos: [['cusco', 'urcos', 8], ['urcos', 'quiquijana', 4], ['quiquijana', 'combapata', 5], ['combapata', 'tinta', 2], ['tinta', 'sicuani', 4], ['urcos', 'acomayo', 6], ['acomayo', 'pomacanchi', 3], ['pomacanchi', 'sicuani', 9], ['quiquijana', 'acomayo', 5]] },
    explain: 'Por el valle (Urcos, Quiquijana, Combapata, Tinta): 8 + 4 + 5 + 2 + 4 = 23. Por Acomayo y Pomacanchi pasas por menos pueblos, pero son 26.' }),
  r({ id: 'tu_ru_3', concept: 'camino_real', kind: 'recua', prompt: 'De Sicuani a Juliaca, cruzando el abra de La Raya. ¿Cuál es el camino más corto? (leguas redondeadas)', level: 2,
    recua: { modo: 'ruta', desde: 'sicuani', hasta: 'juliaca',
      nodos: [N('sicuani', 'Sicuani', 5, 10), N('laraya', 'La Raya', 25, 25), N('ayaviri', 'Ayaviri', 45, 40), N('pucara', 'Pucará', 60, 60), N('lampa', 'Lampa', 50, 90), N('juliaca', 'Juliaca', 90, 85), N('azangaro', 'Azángaro', 90, 35)],
      tramos: [['sicuani', 'laraya', 7], ['laraya', 'ayaviri', 10], ['ayaviri', 'pucara', 7], ['pucara', 'juliaca', 12], ['pucara', 'lampa', 8], ['lampa', 'juliaca', 5], ['ayaviri', 'azangaro', 14], ['azangaro', 'juliaca', 13]] },
    explain: 'Sicuani, La Raya, Ayaviri, Pucará y Juliaca: 7 + 10 + 7 + 12 = 36. Por Lampa son 37, y por Azángaro, 44.' }),
  r({ id: 'tu_ru_4', concept: 'camino_real', kind: 'recua', prompt: 'De Tungasuca al Cusco hay tres caminos. ¿Cuál es el más corto? (leguas redondeadas)', level: 2,
    recua: { modo: 'ruta', desde: 'tungasuca', hasta: 'cusco',
      nodos: [N('tungasuca', 'Tungasuca', 85, 85), N('pampamarca', 'Pampamarca', 60, 95), N('yanaoca', 'Yanaoca', 90, 55), N('combapata', 'Combapata', 70, 35), N('acomayo', 'Acomayo', 45, 65), N('quiquijana', 'Quiquijana', 50, 25), N('urcos', 'Urcos', 25, 35), N('cusco', 'Cusco', 5, 5)],
      tramos: [['tungasuca', 'pampamarca', 2], ['pampamarca', 'acomayo', 7], ['tungasuca', 'combapata', 5], ['combapata', 'quiquijana', 5], ['quiquijana', 'urcos', 4], ['urcos', 'cusco', 8], ['acomayo', 'urcos', 6], ['tungasuca', 'yanaoca', 3], ['yanaoca', 'acomayo', 4]] },
    explain: 'Por Yanaoca y Acomayo: 3 + 4 + 6 + 8 = 21. Por Combapata son 22, y por Pampamarca, 23.' }),
  r({ id: 'tu_ru_5', concept: 'camino_real', kind: 'recua', prompt: 'El gran viaje: de Tinta a Potosí. ¿Cuál es el camino más corto? (leguas redondeadas)', level: 3,
    recua: { modo: 'ruta', desde: 'tinta', hasta: 'potosi',
      nodos: [N('tinta', 'Tinta', 5, 5), N('sicuani', 'Sicuani', 15, 15), N('juliaca', 'Juliaca', 30, 35), N('arequipa', 'Arequipa', 5, 60), N('puno', 'Puno', 40, 45), N('desaguadero', 'Desaguadero', 55, 55), N('lapaz', 'La Paz', 75, 50), N('oruro', 'Oruro', 75, 75), N('potosi', 'Potosí', 90, 95)],
      tramos: [['tinta', 'sicuani', 4], ['sicuani', 'juliaca', 36], ['juliaca', 'puno', 9], ['puno', 'desaguadero', 30], ['desaguadero', 'lapaz', 22], ['lapaz', 'oruro', 46], ['oruro', 'potosi', 60], ['desaguadero', 'oruro', 70], ['juliaca', 'arequipa', 55], ['arequipa', 'potosi', 120]] },
    explain: 'Por Juliaca, Puno, Desaguadero, La Paz y Oruro: 207 leguas. Cortando de Desaguadero a Oruro son 209, y por Arequipa, 215.' }),
  // Túpac Amaru II, el cacique rebelde
  r({ id: 'tu_vt_1', concept: 'vida_tupac', kind: 'opcion', prompt: '¿Cuál era el verdadero nombre de Túpac Amaru II?',
    options: ['José Gabriel Condorcanqui', 'Manco Inca', 'Juan Santos Atahualpa', 'Mateo Pumacahua'], answer: 0,
    explain: 'Tomó el nombre de su antepasado, Túpac Amaru, el último inca de Vilcabamba.' }),
  r({ id: 'tu_vt_2', concept: 'vida_tupac', kind: 'opcion', prompt: '¿Quién fue Micaela Bastidas?',
    options: ['Su esposa y compañera, que organizó la rebelión con él', 'Una reina de España', 'La esposa del corregidor', 'Una santa del Cusco'], answer: 0,
    explain: 'Llevaba las cuentas, escribía las cartas y dirigía desde Tungasuca.' }),
  r({ id: 'tu_vt_3', concept: 'vida_tupac', kind: 'vf', prompt: 'En Tungasuca, Túpac Amaru declaró libres a los esclavos.', answer: true, level: 2,
    explain: 'Verdadero: en noviembre de 1780, a los pocos días de empezar la rebelión.' }),
  r({ id: 'tu_vt_4', concept: 'vida_tupac', kind: 'ordenar', prompt: 'Ordena lo que pasó.', level: 2,
    steps: ['Túpac Amaru reclama en Lima', 'Apresa al corregidor Arriaga', 'Gana la batalla de Sangarará', 'No logra tomar el Cusco', 'Es capturado y ejecutado en el Cusco'],
    explain: '1777, noviembre de 1780, noviembre de 1780, enero de 1781 y mayo de 1781.' }),
  r({ id: 'tu_vt_5', concept: 'vida_tupac', kind: 'opcion', prompt: '¿Quiénes siguieron la lucha en el Alto Perú (hoy Bolivia)?', level: 3,
    options: ['Túpac Katari y Bartolina Sisa', 'Bolívar y Sucre', 'Pizarro y Almagro', 'Atahualpa y Huáscar'], answer: 0,
    explain: 'En 1781 cercaron La Paz durante meses.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'tinta_lm', field: 'historia', name: 'Tinta', where: 'Provincia de Canchis, Cusco',
    text: 'Un pueblo junto al río Vilcanota, en el Camino Real del Cusco a Potosí. En 1780 era la capital de la provincia de Tinta, donde vivía el corregidor. Muy cerca están Tungasuca, Pampamarca y Surimana, los pueblos del cacique José Gabriel Condorcanqui.' },
  { id: 'abra_la_raya_lm', field: 'historia', name: 'El abra de La Raya', where: 'Entre el Cusco y Puno, 4300 m',
    text: 'El punto más alto del camino entre el Cusco y el altiplano. De un lado nace el río Vilcanota, que baja hacia el Cusco y la selva; del otro, las aguas van al lago Titicaca. Los viajeros dejaban una piedra en la apacheta al pasar.' },
];

// ----- Tinta, 1780: el pueblo al norte, con la iglesia, la casa del corregidor y la plaza con su fuente y su feria; el
// Camino Real que cruza de oeste a este; al sur, el obraje, el tambo, el corral de la recua de Túpac Amaru con sus
// mulas, las chacras y el río Vilcanota con un puente de lajas. Al este, el camino sube hacia el abra de La Raya -----
const tinta: MapDef = {
  id: 'tinta', name: 'Tinta, 1780',
  rows: [
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'm,....,....,...ZZZZZ.,ZZZZZ....,....,....,mm',
    'mm,ZZZ.ZZZ.ZZZ.ZZZZZ..ZZZZZ,.ZZZ,ZZZ.ZZZ..,m',
    'mm.ZZZ.ZZZ.ZZZ.ZZZZZ..ZZZZZ.,ZZZ.ZZZ.ZZZT.mm',
    'm..ZZZ.ZZZ.ZZZ,ZZZZZ..ZZZZZ..ZZZ.ZZZ.ZZZ..mm',
    'mm...,....,...pppppppppppppp..,....,....,.mm',
    'mmpppppppppppppppppppppppppppppppppppppppp.m',
    'm.,....,....,.ppppppZppppppp....,....,....mm',
    'mm.,....,....,pZZpppppppZZpp,....,....,...mm',
    'mm.ZZZ.ZZZ.ZZZpppppppppppppp.ZZZ.ZZZ.ZZZ..mm',
    'm..ZZZ.ZZZ,ZZZpppppppppppppp.ZZZ.ZZZ.ZZZ,..m',
    'mm.ZZZ,ZZZ.ZZZ..,...p,....,..ZZZ.ZZZ,ZZZ.,mm',
    'm.,....,....,....,..p.,....,....,....,....,m',
    'mppppppppppppppppppppppppppppppppppppppppppm',
    'm...,.p..,....,....,....Z....,Z...,....,...m',
    'mm.ZZZZZZZ,....,....,....,ZZZ.,..ZZZZ...,.mm',
    'm,TZZZZZZZ.,T...,....,....ZZZ..Z.ZZZZ.Z..,mm',
    'mm,ZZZZZZZ..,....,Z...T...ZZZ...,ZZZZ,....mm',
    'mm.ppppppp...,....,....,....,.p..,....,....m',
    'm...,....,....T....,....,....,p...,....,..mm',
    'mm.cccccccccccccccccc....,....p....Z...T,.mm',
    'mm....,....,....,....,.T..,...p,....T....,mm',
    'm.Tcccccccccccccccccc.,....,..p.,....,...T,m',
    'mm.,....,....,....,....,....,.p..,....,...mm',
    'mwwwwwwwwwwwwwwwwwwwwwwwwwwwwwbwwwwwwwwwwwwm',
    'm~~~~~~~~~~~~~~~~~~~~~~~~~~~~~b~~~~~~~~~~~~m',
    'm~~~~~~~~~~~~~~~~~~~~~~~~~~~~~b~~~~~~~~~~~~m',
    'mwwwwwwwwwwwwwwwwwwwwwwwwwwwwwbwwwwwwwwwwwwm',
    'm..........................................m',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm',
  ],
  spawn: [2, 13],
  structures: [
    { kind: 'puente_losas', x: 30, z: 24, w: 1, d: 4 },
    { kind: 'iglesia_andina', x: 15, z: 1, w: 5, d: 4 },
    { kind: 'casona_colonial', x: 22, z: 1, w: 5, d: 4 },
    { kind: 'casa_andina', x: 3, z: 2, w: 3, d: 3, color: '#c8a07a' },
    { kind: 'casa_andina', x: 7, z: 2, w: 3, d: 3, color: '#b89070' },
    { kind: 'casa_andina', x: 11, z: 2, w: 3, d: 3, color: '#d0aa84' },
    { kind: 'casa_andina', x: 29, z: 2, w: 3, d: 3, color: '#c09070' },
    { kind: 'casa_andina', x: 33, z: 2, w: 3, d: 3, color: '#c8a07a' },
    { kind: 'casa_andina', x: 37, z: 2, w: 3, d: 3, color: '#b89070' },
    { kind: 'casa_andina', x: 3, z: 9, w: 3, d: 3, rot: 2, color: '#d0aa84' },
    { kind: 'casa_andina', x: 7, z: 9, w: 3, d: 3, rot: 2, color: '#c09070' },
    { kind: 'casa_andina', x: 11, z: 9, w: 3, d: 3, rot: 2, color: '#c8a07a' },
    { kind: 'casa_andina', x: 29, z: 9, w: 3, d: 3, rot: 2, color: '#b89070' },
    { kind: 'casa_andina', x: 33, z: 9, w: 3, d: 3, rot: 2, color: '#d0aa84' },
    { kind: 'casa_andina', x: 37, z: 9, w: 3, d: 3, rot: 2, color: '#c8a07a' },
    { kind: 'fuente_piedra', x: 20, z: 7, w: 1, d: 1 },
    { kind: 'puesto_mercado', x: 15, z: 8, w: 2, d: 1, color: '#c8302a' },
    { kind: 'puesto_mercado', x: 24, z: 8, w: 2, d: 1, color: '#2a6ac8' },
    { kind: 'obraje', x: 3, z: 15, w: 7, d: 3 },
    { kind: 'casa_andina', x: 26, z: 15, w: 3, d: 3, color: '#c8a07a' },
    { kind: 'corral_piedra', x: 33, z: 15, w: 4, d: 3 },
    { kind: 'mula_carga', x: 30, z: 14, w: 1, d: 1 },
    { kind: 'mula_carga', x: 31, z: 16, w: 1, d: 1 },
    { kind: 'mula_carga', x: 38, z: 16, w: 1, d: 1 },
    { kind: 'mula_carga', x: 24, z: 14, w: 1, d: 1 },
    { kind: 'llama', x: 18, z: 17, w: 1, d: 1 },
    { kind: 'llama', x: 35, z: 20, w: 1, d: 1 },
  ],
  theme: {
    sky: '#8ab8e8', fog: '#c8d0d8', fogDensity: 0.011, ambient: '#c8b8a0', sun: '#fff4e0',
    tiles: { '.': '#a8b064', ',': '#b8b870', p: '#b8a080', c: '#7a5a3a', w: '#6aa8c8', '~': '#4a90b8', b: '#8a6a42', m: '#7a7062' },
    props: { tree: '#4a7a4a', trunk: '#6a5a4a', rock: '#8a8478', building: '#c8a07a', roof: '#a84e32' },
  },
  places: [
    { id: 'plaza_tinta', name: 'La plaza de Tinta', text: 'La iglesia, la casa del corregidor con su balcón de madera, una fuente y los puestos de la feria.', x: 20, z: 7, r: 5 },
    { id: 'camino_real', name: 'El Camino Real', text: 'El camino del Cusco a Potosí. Por aquí pasan recuas, mitayos, curas, soldados y noticias.', x: 20, z: 13, r: 3 },
    { id: 'obraje', name: 'El obraje', text: 'Un galpón largo de adobe. Se oye el golpe de los telares desde antes del amanecer.', x: 6, z: 17, r: 3 },
    { id: 'corral', name: 'El corral de la recua', text: 'Un corral de pirca lleno de mulas, fardos amontonados y el cencerro de la madrina.', x: 34, z: 16, r: 4 },
    { id: 'vilcanota', name: 'El río Vilcanota', text: 'Nace en el abra de La Raya y baja por el valle hacia el Cusco y la selva.', x: 20, z: 25, r: 4 },
  ],
  wanderers: [
    { unit: 'mitayo_tinta', lines: ['Un año dentro del cerro. Allá abajo no se sabe si es de día o de noche.', 'De los que salimos de mi pueblo, no volvimos todos.', 'Don José Gabriel fue hasta Lima a pedir que no nos mandaran más. Dicen que ni lo recibieron.'] },
    { unit: 'tejedora_obraje', lines: ['A mi papá le repartieron una mula que no pidió. No la pudo pagar, y aquí estoy, tejiendo.', 'Bayeta, bayeta, bayeta. Del amanecer hasta que no se ve el hilo.', 'Desde que bajó esa luz morada, los fardos del reparto caminan solos por el camino. Como si no fuera suficiente.'] },
    { unit: 'arriero_recua', lines: ['Ocho arrobas por mula, ni una más, que en la bajada se caen. Si sobra, se carga otra mula.', 'Cinco leguas por día, y a descansar cuando toca. Mula cansada no llega.', 'Don José Gabriel conoce a todos en el camino, de aquí a Potosí. Y todos le cuentan sus penas.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_micaela', x: 19, z: 9, unit: 'micaela_bastidas', facing: Math.PI,
      talks: [
        { if: { notFlag: 'micaela_hablo' }, lines: [
          { who: 'micaela_bastidas', text: 'Buenos días. ¿Buscas a José Gabriel? Está en el corral de la recua, al otro lado del camino, hacia el este.' },
          { who: 'micaela_bastidas', text: 'Venimos de Tungasuca por las cuentas de la feria. Yo llevo los números: cuántas mulas, cuántas arrobas, cuánto se debe. Él lleva el camino.' },
          { who: 'micaela_bastidas', text: 'Desde que bajó esa luz morada, la gente está peor que nunca. Los fardos del reparto andan solos y la vara del corregidor pega sin que nadie la sostenga. Ayúdalo.' },
        ], actions: [{ codex: 'lugar:tinta_lm' }, { flag: 'micaela_hablo' }] },
        { if: { flag: 'tupacamaru_final' }, lines: [{ who: 'micaela_bastidas', text: 'Lo que viene va a ser difícil. Pero no vamos a callarnos.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'micaela_bastidas', text: 'Siéntate. Toma un poco de pan chuta, que el camino es largo.' }], actions: [{ heal: true }, { toast: 'Micaela Bastidas te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_tupacamaru', x: 32, z: 14, unit: 'tupacamaru_1780', facing: Math.PI,
      talks: [
        { if: { notFlag: 'tupacamaru_hablo' }, lines: [
          { who: 'tupacamaru_1780', text: 'Allillanchu. Cuidado con la madrina, que patea a los que no conoce.' },
          { who: 'tupacamaru_1780', text: 'Llevo veinte años en este camino. En cada pueblo me paran y me cuentan lo mismo: la mita se lleva a los hombres, el reparto se lleva lo poco que queda, y en el obraje se tejen las deudas.' },
          { who: 'yo', text: '¿Y no se puede reclamar?' },
          { who: 'tupacamaru_1780', text: 'Reclamé. Con papeles, en el Cusco y en Lima. Esperé casi un año. Nada. Ahora la Entropía soltó a mi sombra, que ya no cree en nada más que en el fuego.' },
          { who: 'tupacamaru_1780', text: 'Toma: así se mueve una recua. Y ayúdame con tres pruebas: la mita, el reparto y el cacique. Hay que entender bien la injusticia antes de enfrentarla.' },
        ], actions: [{ learn: 'carta_recua' }, { codex: 'concepto:arrieria' }, { codex: 'celebre:tupacamaru' }, { flag: 'tupacamaru_hablo' }, { toast: 'Nueva carta: La recua (sigue el paso)' }] },
        { if: { all: [{ flag: 'tupacamaru_libre' }, { notFlag: 'tupacamaru_final' }] }, lines: [
          { who: 'tupacamaru_1780', text: 'Mi sombra se calmó. Tenía razón en estar furiosa, pero no en creer que nada sirve.' },
          { who: 'tupacamaru_1780', text: 'Lo que voy a hacer no lo hago solo. Lo hacen Micaela, mis hijos, los caciques que me acompañan y la gente de cada pueblo del camino.' },
          { who: 'tupacamaru_1780', text: 'Toma el cencerro de la madrina. Cuando todos van juntos, nadie se pierde.' },
        ], actions: [{ give: 'cencerro_madrina' }, { give: 'pan_chuta', qty: 2 }, { codex: 'concepto:vida_tupac' }, { codex: 'lugar:abra_la_raya_lm' }, { flag: 'tupacamaru_final' }] },
        { if: { all: [{ flagsCount: ['exp_mita', 'exp_reparto', 'exp_cacique'], min: 3 }, { notFlag: 'exp_recua' }] }, lines: [
          { who: 'tupacamaru_1780', text: 'La mita, el reparto y el cacique: ya ves lo que yo veo. Ahora, a preparar el viaje.' },
          { who: 'tupacamaru_1780', text: 'En los papeles de la recua, junto al corral, hay que saber cuántas mulas, cuántos días y por dónde. Mi sombra se fue al abra de La Raya, y no se llega sin saber viajar.' },
        ] },
        { if: { flag: 'exp_recua' }, lines: [{ who: 'tupacamaru_1780', text: 'El camino al abra sale por el este. Si mi sombra se vuelve montaña, cuenta antes de pegar. Y cuando pase el cóndor, cuídate del granizo.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'tupacamaru_1780', text: 'Descansa. Mula cansada no llega, y gente cansada tampoco.' }], actions: [{ heal: true }, { toast: 'Túpac Amaru te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_fernando', x: 35, z: 19, unit: 'fernando_tupac', facing: 0,
      talks: [
        { if: { notFlag: 'tupacamaru_final' }, lines: [
          { who: 'fernando_tupac', text: 'Esa es la Madrina, la del cencerro. Esa, la Pintada. Esa otra, la Terca: si no quiere, no camina.' },
          { who: 'fernando_tupac', text: 'Mi papá dice que cuando sea grande voy a ir con la recua hasta Potosí. ¡Dos meses de camino!' },
        ] },
        { lines: [{ who: 'fernando_tupac', text: 'Mi mamá dice que hay que aprender a contar bien, para que nadie nos engañe con las cuentas.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_mita', x: 12, z: 14, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_mita' }, lines: [{ who: 'narrador', text: 'Por el Camino Real se acerca una fila de familias con sus llamas: los mitayos que vuelven de Potosí. Son menos de los que salieron.' }],
          actions: [{ reto: { concepts: ['mita'], count: 2, pass: 2, title: 'La mita' }, onPass: [{ flag: 'exp_mita' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'El camino es largo. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Uno de cada siete hombres, cada año, a la montaña de plata.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_reparto', x: 24, z: 5, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_reparto' }, lines: [{ who: 'narrador', text: 'En la puerta de la casa del corregidor hay un papel clavado: la lista del reparto. Una mula, tantos pesos. Una vara de paño, tantos. Unas medias de seda, tantos. Debajo, la lista de los que deben.' }],
          actions: [{ reto: { concepts: ['reparto'], count: 2, pass: 2, title: 'El reparto' }, onPass: [{ flag: 'exp_reparto' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'Las cuentas no cuadran. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Comprar lo que no se pidió, al precio que dice otro.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_cacique', x: 17, z: 5, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_cacique' }, lines: [{ who: 'narrador', text: 'En la puerta de la iglesia, el escribano del pueblo guarda copias de los papeles del cacique: reclamos, firmas y la respuesta de Lima, que dice solo «Espere».' }],
          actions: [{ reto: { concepts: ['cacique'], count: 2, pass: 2, title: 'El cacique' }, onPass: [{ flag: 'exp_cacique' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'Los papeles se traspapelan. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Años de papeles, y una sola palabra de respuesta.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_recua', x: 37, z: 15, model: 'altar',
      talks: [
        { if: { all: [{ flagsCount: ['exp_mita', 'exp_reparto', 'exp_cacique'], min: 3 }, { notFlag: 'exp_recua' }] },
          lines: [{ who: 'narrador', text: 'Los papeles de la recua, sobre un fardo: listas de carga, las leguas de cada tramo y un mapa del Camino Real dibujado a mano. La Entropía los desordenó todos.' }],
          actions: [{ minijuego: { tipo: 'recua', concepts: ['arrieria', 'camino_real'], title: 'Los papeles de la recua' },
            onWin: [{ flag: 'exp_recua' }, { give: 'pan_chuta' }, { toast: '¡Viaje preparado! El camino al abra te espera' }], onLose: [{ toast: 'Si sobra carga, otra mula. Si sobra camino, otro día. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_recua' }, lines: [{ who: 'narrador', text: 'Los papeles de la recua, en orden. ¿Preparar otro viaje?' }],
          actions: [{ minijuego: { tipo: 'recua', concepts: ['arrieria', 'camino_real'], title: 'Otro viaje' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Papeles con números y un mapa del camino. Túpac Amaru quiere primero sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_vilcanota', x: 42, z: 28, items: [{ id: 'pan_chuta', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_vilcanota' },
    { kind: 'chest', id: 'cofre_pueblo_tinta', x: 41, z: 1, items: [{ id: 'pan_chuta' }], coins: 20 },
    { kind: 'enemy', id: 'fardos_camino', x: 16, z: 15, group: ['fardo_reparto', 'fardo_reparto'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'varas_calle', x: 35, z: 7, group: ['vara_corregidor', 'vara_corregidor', 'vara_corregidor'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_feria', x: 25, z: 19, group: ['fardo_reparto', 'vara_corregidor'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_chacras_t', x: 12, z: 21, group: ['fardo_reparto', 'vara_corregidor', 'fardo_reparto'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_vilcanota', x: 20, z: 21, group: ['vara_corregidor', 'fardo_reparto', 'vara_corregidor'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'camino_raya', x: 42, z: 13, zone: 'abra_la_raya', to: [10, 17], label: 'Subir al abra de La Raya',
      lockedUnless: { flag: 'exp_recua' }, locked: 'El camino al abra es largo y frío. Túpac Amaru dijo que primero prepararas el viaje.',
    },
    { kind: 'exit', id: 'salida_archivo_tu', x: 1, z: 13, field: 'archivo', zone: 'vestibulo', to: [25, 13], label: 'Volver al Archivo' },
  ],
};

// ----- El abra de La Raya (arena): la puna a más de 4300 metros, de tarde, con nieve en los cerros, el ichu amarillo,
// el camino que cruza y la apacheta donde los viajeros dejan su piedra -----
const abra: MapDef = {
  id: 'abra_la_raya', name: 'El abra de La Raya', music: 'combate',
  rows: [
    'mmmmmmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmmmmmmm',
    'mmg.g.g.g.g.g.g.g.gmm',
    'm..,...,..Z,...,...,m',
    'mmg.,...,...,...,.gmm',
    'mm...,...,...,...,.mm',
    'm.g...,...,...,...g.m',
    'mm.,...,...,...,...mm',
    'mmg.,...,...,...,.gmm',
    'm,...,...,...,...,..m',
    'mmg...,...,...,...gmm',
    'mm.,...,...,...,...mm',
    'm.g.,...,...,...,.g.m',
    'mm...,...,p..,...,.mm',
    'mmg...,...p...,...gmm',
    'm..,...,..p,...,...,m',
    'mmg.,...,.p.,...,.gmm',
    'mm...,...,p..,...,.mm',
    'm.g...,...p...,...g.m',
    'mm.,...,..p,...,...mm',
    'mmmmmmmmmmmmmmmmmmmmm',
  ],
  spawn: [10, 17],
  structures: [{ kind: 'apacheta', x: 10, z: 3, w: 1, d: 1 }],
  theme: {
    sky: '#c8a8c8', fog: '#d8c8d8', fogDensity: 0.016, ambient: '#c8b8c0', sun: '#ffd8b0',
    tiles: { '.': '#c8b068', ',': '#b8a058', p: '#a89070', g: '#f0f0f4', m: '#7a7062' },
    props: { tree: '#4a6a3a', trunk: '#5a4a3a', rock: '#8a8478', building: '#a89c86', roof: '#6a6052' },
  },
  places: [{ id: 'abra', name: 'El abra de La Raya', text: 'El viento corta, el aire es delgado y el ichu se dobla. De aquí nace el Vilcanota; del otro lado, el agua va al Titicaca.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_tupacamaru', x: 10, z: 8, group: ['eco_tupacamaru_1780'], level: 5, boss: true,
      intro: [
        { who: 'eco_tupacamaru_1780', text: 'Papeles. Años de papeles. En el Cusco me dijeron «espere», en Lima me dijeron «espere». ¿Y los mitayos? ¿Ellos también tienen que esperar?' },
        { who: 'yo', text: 'Túpac Amaru tampoco quiere esperar. Pero sabe que la justicia se defiende juntos, no solo con rabia.' },
        { who: 'eco_tupacamaru_1780', text: 'Juntos… ¿Y si nadie viene? Entonces solo queda el fuego.' },
        { who: 'tupacamaru_1780', text: '(Desde el camino) ¡Si se vuelve montaña, cuenta antes de pegar! Y cuando pase el cóndor, cuídate del granizo.' },
      ],
      onWin: [{ flag: 'tupacamaru_libre' }, { celebre: 'tupacamaru' }, { fichas: 2 }, { toast: '¡El eco se calma: Túpac Amaru queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_tupacamaru_libre', x: 10, z: 11, unit: 'c_tupacamaru', if: { flag: 'tupacamaru_libre' },
      talks: [
        { if: { notFlag: 'tupacamaru_libre_hablo' }, lines: [
          { who: 'c_tupacamaru', text: 'Gracias. La Entropía quería que la rabia se comiera todo, hasta las razones.' },
          { who: 'c_tupacamaru', text: 'La justicia no la defiende uno solo: la defienden juntos. Y hay que saber bien qué se pide, y por qué.' },
          { who: 'c_tupacamaru', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'tupacamaru_libre_hablo' }] },
        { lines: [{ who: 'c_tupacamaru', text: 'Deja una piedra en la apacheta. Así se agradece el camino.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_abra', x: 10, z: 19, zone: 'tinta', to: [41, 13], label: 'Bajar a Tinta', lockedUnless: { flag: 'tupacamaru_libre' }, locked: 'Una tormenta de granizo tapa el camino: no te deja bajar.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'historia_tupacamaru', name: 'Historia: la justicia, juntos', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz roja oscura hacia Tinta, 1780', done: { flag: 'zona:tinta' }, target: 'portal_tupacamaru', zone: 'vestibulo' },
      { text: 'Habla con Micaela Bastidas en la plaza de Tinta', done: { flag: 'micaela_hablo' }, target: 'npc_micaela', zone: 'tinta' },
      { text: 'Encuentra a Túpac Amaru en el corral de la recua', done: { flag: 'tupacamaru_hablo' }, target: 'npc_tupacamaru', zone: 'tinta' },
      { text: 'Haz las tres pruebas: la mita, el reparto y el cacique', done: { flagsCount: ['exp_mita', 'exp_reparto', 'exp_cacique'], min: 3 } },
      { text: 'Prepara el viaje con los papeles de la recua', done: { flag: 'exp_recua' }, target: 'mesa_recua', zone: 'tinta' },
      { text: 'Vence al eco de Túpac Amaru en el abra de La Raya', done: { flag: 'tupacamaru_libre' }, target: 'camino_raya', zone: 'tinta' },
      { text: 'Habla con Túpac Amaru, ya libre', done: { flag: 'tupacamaru_libre_hablo' }, target: 'npc_tupacamaru_libre', zone: 'abra_la_raya' },
      { text: 'Vuelve con Túpac Amaru al corral', done: { flag: 'tupacamaru_final' }, target: 'npc_tupacamaru', zone: 'tinta' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_tupacamaru' }, { toast: 'Época completa: Tinta, 1780. Túpac Amaru II se une a tus célebres.' }],
  },
  {
    id: 'orilla_vilcanota', name: 'Lo que guarda el Vilcanota', startIf: { flag: 'micaela_hablo' },
    steps: [{ text: 'Cruza el puente y encuentra el cofre escondido en la otra orilla del Vilcanota', done: { flag: 'secreto_vilcanota' } }],
    reward: [{ coins: 20 }],
  },
];

export const TUPACAMARU = { units, abilities, items, maps: [tinta, abra], concepts, challenges, celebrities: [], landmarks, quests };
