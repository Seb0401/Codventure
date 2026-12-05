// Ciencia, época 2: París, 1898. Marie Curie (30 años) y Pierre Curie trabajan en un cobertizo de tablas en el patio
// de la Escuela de Física y Química, en la calle Lhomond. La pechblenda brilla más que el uranio que tiene adentro:
// ahí se esconden elementos nuevos. Ese año descubren el polonio y el radio, y Marie inventa la palabra
// «radiactividad». La Entropía soltó aquí al eco de Curie: los átomos se desarman y los frascos hierven solos. Hay
// que hacer tres pruebas, balancear las ecuaciones de la mesa de reactivos (minijuego) y vencer al eco, que se
// transforma en un átomo inestable. Rigor: escolar con chispa. El peligro de la radiación se cuenta con cuidado: en
// esa época no se sabía, y hoy se trabaja con protección.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Curie)
  { id: 'rayos_radio', name: 'Ra · 226', icon: 'molecula', field: 'ciencia', description: 'Un rayo verde de radio que atraviesa a los enemigos en línea y los corroe. En el QTE, sigue el ritmo del contador: cada clic es un átomo que se desintegra.', element: 'fisico', kind: 'attack', shape: 'line', range: 5, power: 6, cost: 3, cooldown: 2, fx: 'beam', qte: 'ritmo', color: '#5aff8a', status: [{ id: 'corroido', turns: 2, chance: 0.35 }], concept: 'radiactividad' },
  // Enemigos
  { id: 'electron_veloz', name: 'Electrón veloz', field: 'ciencia', description: 'Un electrón que se escapó de su órbita.', element: 'fisico', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#3a8aff' },
  { id: 'burbuja_acida', name: 'Burbuja ácida', field: 'ciencia', description: 'Una burbuja que revienta y salpica: área que corroe.', element: 'caos', kind: 'attack', shape: 'area', range: 4, area: 1.1, power: 4, cost: 2, cooldown: 2, fx: 'blast', color: '#5ad88a', status: [{ id: 'corroido', turns: 2, chance: 0.4 }] },
  { id: 'emision_alfa', name: 'Emisión alfa', field: 'ciencia', description: 'El núcleo suelta pedazos de sí mismo: onda alrededor.', element: 'caos', kind: 'attack', shape: 'around', range: 0, area: 1.2, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#9affb0' },
];

const items: ItemDef[] = [
  { id: 'electrometro_curie', name: 'Electrómetro de cuarzo', field: 'ciencia', kind: 'reliquia', rarity: 'historico', color: '#c8b070', perks: { xp: 0.1, crit: 0.03 },
    description: 'El aparato de Pierre para medir corrientes pequeñísimas.',
    lore: 'Pierre Curie y su hermano Jacques descubrieron que un cristal de cuarzo apretado da electricidad (la piezoelectricidad). Con eso armaron un electrómetro tan fino que Marie pudo medir cuánta radiación soltaba cada muestra, y así encontrar los elementos nuevos.' },
  { id: 'croissant', name: 'Croissant', field: 'ciencia', kind: 'consumible', description: 'De la panadería de la esquina, todavía tibio. Recupera 25 de vida.', heal: 25, color: '#e0a850' },
];

const CURIE_MODEL: UnitDef['model'] = { skin: '#f2d8c4', body: '#1e1e24', legs: '#1e1e24', accent: '#e8e4dc', hair: { style: 'updo', color: '#8a6a4a' }, top: 'dress', mouth: 'smile', lashes: true, gear: { main: { shape: 'flask', color: '#5aff8a' } } };

const units: UnitDef[] = [
  {
    id: 'curie_joven', name: 'Marie Curie', title: 'Investigadora, 30 años', field: 'ciencia',
    model: CURIE_MODEL,
    stats: { hp: 30, atk: 5, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'fisico', abilities: [],
    bio: 'Llegó de Polonia a estudiar a París, donde las mujeres sí podían entrar a la universidad. Ahora busca qué hace brillar a la pechblenda.',
  },
  {
    id: 'pierre_curie', name: 'Pierre Curie', title: 'Físico, su esposo', field: 'ciencia',
    model: { skin: '#f0d0b8', body: '#2a2a30', legs: '#2a2a30', accent: '#e8e4dc', hair: { style: 'receding', color: '#5a4a3a' }, top: 'coat', accessories: ['full_beard'], accessoryColor: '#5a4a3a', mouth: 'neutral', eyeShape: 'tired' },
    stats: { hp: 24, atk: 4, def: 3, mov: 3, spd: 5, energy: 5 }, element: 'fisico', abilities: [],
    bio: 'Dejó sus propios estudios de cristales para ayudar a Marie: lo que ella encontró era más importante.',
  },
  {
    id: 'farolero_paris', name: 'Farolero', title: 'Enciende los faroles de gas', field: 'ciencia',
    model: { skin: '#e8b890', body: '#3a4a5a', legs: '#2a2a30', accent: '#c8a050', hair: { style: 'messy', color: '#4a3a2a' }, top: 'jacket', accessories: ['cap', 'mustache'], mouth: 'smile' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [], bio: 'Recorre la calle Lhomond con su vara larga cada tarde. Jura que el cobertizo brilla más que sus faroles.',
  },
  {
    id: 'atomo_inestable', name: 'Átomo inestable', title: 'Le sobra energía', field: 'ciencia',
    model: { shape: 'monster', monster: 'atomo', body: '#e8504a', skin: '#b8b4ac', accent: '#5aff8a', eyes: '#c23cff', scale: 0.75 },
    stats: { hp: 15, atk: 7, def: 1, mov: 4, spd: 7, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { fisico: 1.3, logica: 1.1 }, abilities: ['electron_veloz'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'croissant', chance: 0.2 }],
    bio: 'Un átomo que la Entropía sacudió hasta dejarlo temblando. Suelta electrones a quien se acerque.',
    lesson: 'Un átomo tiene en el centro un núcleo, con protones y neutrones, y alrededor sus electrones. Casi todos los núcleos son estables y duran para siempre; algunos tienen energía de sobra y, tarde o temprano, la sueltan.',
  },
  {
    id: 'matraz_burbujeante', name: 'Matraz burbujeante', title: 'Hierve sin fuego', field: 'ciencia',
    model: { shape: 'monster', monster: 'matraz', body: '#5ad88a', skin: '#d8eef0', eyes: '#c23cff' },
    stats: { hp: 22, atk: 6, def: 4, mov: 3, spd: 5, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { fisico: 0.7, logica: 1.4 }, abilities: ['burbuja_acida', 'emision_alfa'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Un matraz del laboratorio. Su reacción está desbalanceada: le sobran átomos de un lado y hierve de rabia.',
    lesson: 'En una reacción química los átomos no aparecen ni desaparecen: solo se reordenan. Por eso una ecuación tiene que tener los mismos átomos de cada elemento a los dos lados de la flecha.',
  },
  {
    id: 'eco_curie_1898', name: 'El eco de Curie', title: 'Todo brilla… hasta que se apaga', field: 'ciencia',
    model: { ...CURIE_MODEL, top: 'labcoat', body: '#e8f0e8', mouth: 'serious', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'flask', color: '#5aff8a' }, off: { shape: 'flask', color: '#9affb0' } }, scale: 1.15 },
    stats: { hp: 80, atk: 8, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['radio', 'polonio', 'emision_alfa'],
    special: { name: 'Lluvia radiactiva', shout: '¡Todo brilla en la oscuridad!', color: '#5aff8a', every: 10, steps: [
      { kind: 'rain', count: 8, power: 6, radius: 4, status: [{ id: 'corroido', turns: 2, chance: 0.5 }] }, { kind: 'zones', at: 0.8, pattern: 'ajedrez', power: 4, color: '#5aff8a' } ] },
    boss: true, xp: 115, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El átomo inestable', text: 'El eco se desarma en protones y neutrones… y se vuelve a juntar en un núcleo gigante que tiembla.', minijuego: 'ecuacion',
        arena: { sky: '#0e1a14', fog: '#163024', light: '#5aff8a' },
        model: { shape: 'monster', monster: 'atomo', body: '#e8504a', skin: '#b8b4ac', accent: '#5aff8a', eyes: '#c23cff', scale: 1.9 },
        summon: ['atomo_inestable', 'atomo_inestable'] },
      { atHp: 0.3, name: 'Desintegración', special: INVOCACIONES.curie, text: 'El núcleo empieza a soltar pedazos: el aire se llena de partículas.', haste: 1.15,
        hazard: { name: 'Aire radiactivo', every: 4, count: 3, power: 5, color: '#5aff8a', status: [{ id: 'corroido', turns: 2, chance: 0.5 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Curie. Quiere que todo brille, sin importar el precio.',
    lesson: 'Descubrir algo no lo vuelve tuyo, y tampoco lo vuelve seguro. Curie compartió lo que encontró sin patentarlo, y hoy sabemos usar la radiación con cuidado gracias a lo que ella y otros aprendieron.',
    exam: ['conservacion_masa', 'radiactividad'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'atomo', field: 'ciencia', name: 'El átomo', topic: 'curie',
    summary: 'Todo lo que existe está hecho de átomos, pedacitos tan chicos que no se ven ni con un microscopio común. En el centro tienen un núcleo con protones (carga positiva) y neutrones (sin carga), y alrededor se mueven los electrones (carga negativa). Un átomo entero tiene tantos electrones como protones: por eso no tiene carga.',
    example: ['En la punta de un lápiz caben más átomos que estrellas se ven en el cielo.', 'Si el átomo fuera un estadio, el núcleo sería una canica en el centro.'] },
  { id: 'elementos', field: 'ciencia', name: 'Los elementos', topic: 'curie',
    summary: 'Un elemento es un tipo de átomo: todos los átomos de un elemento tienen el mismo número de protones. Se conocen 118, ordenados en la tabla periódica, cada uno con su símbolo: H (hidrógeno), O (oxígeno), C (carbono)… Al unirse forman compuestos, como el agua (H₂O): dos de hidrógeno y uno de oxígeno.',
    example: ['El oro tiene 79 protones; si tuviera 80, sería mercurio.', 'La sal de mesa (NaCl) es sodio y cloro juntos.'] },
  { id: 'conservacion_masa', field: 'ciencia', name: 'Nada se pierde: balancear una reacción', topic: 'curie',
    summary: 'En una reacción química los átomos no se crean ni se destruyen: solo se separan y se vuelven a juntar de otra forma (lo mostró Lavoisier). Por eso la ecuación tiene que estar balanceada, con los mismos átomos de cada elemento a los dos lados. Se balancea con los números de adelante (coeficientes), nunca cambiando las fórmulas.',
    example: ['2 H₂ + O₂ → 2 H₂O: cuatro hidrógenos y dos oxígenos a cada lado.', 'Un papel quemado en un frasco cerrado pesa lo mismo antes y después.'] },
  { id: 'radiactividad', field: 'ciencia', name: 'La radiactividad', topic: 'curie', ability: 'rayos_radio',
    summary: 'Algunos átomos tienen un núcleo inestable: con el tiempo sueltan, solos, energía y partículas. Eso es la radiactividad (la palabra la inventó Marie Curie). Hay tres tipos principales: alfa, beta y gamma. Al soltarlas, el átomo puede convertirse en otro elemento: el radio, por ejemplo, se vuelve radón.',
    example: ['La radiación alfa la frena una hoja de papel; la gamma necesita plomo.', 'La pechblenda brillaba más que su uranio: tenía polonio y radio escondidos.'] },
  { id: 'radiacion_cuidado', field: 'ciencia', name: 'La radiación, con cuidado', topic: 'curie',
    summary: 'La radiación sirve: con ella se tratan algunos cánceres, se esterilizan instrumentos de hospital y se calcula la edad de los fósiles. Pero en exceso daña las células. En 1898 nadie lo sabía, y Marie y Pierre trabajaban sin protección. Hoy se cuida con tres reglas: poco tiempo cerca, mucha distancia y un blindaje (plomo o concreto).',
    example: ['Quien toma una radiografía se pone detrás de una pared o un mandil de plomo.', 'Los cuadernos de Curie todavía se guardan en cajas de plomo.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'ciencia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // El átomo
  r({ id: 'cu_at_1', concept: 'atomo', kind: 'opcion', prompt: '¿Qué hay en el centro de un átomo?',
    options: ['El núcleo, con protones y neutrones', 'Los electrones', 'Nada: está vacío', 'Una célula'], answer: 0,
    explain: 'En el centro está el núcleo, con protones y neutrones. Los electrones se mueven alrededor, bastante lejos para lo chico que es el núcleo.' }),
  r({ id: 'cu_at_2', concept: 'atomo', kind: 'opcion', prompt: 'Los electrones tienen carga…',
    options: ['Negativa', 'Positiva', 'Ninguna', 'A veces positiva y a veces negativa'], answer: 0,
    explain: 'Los electrones son negativos y los protones positivos. Los neutrones, como dice su nombre, son neutros.' }),
  r({ id: 'cu_at_3', concept: 'atomo', kind: 'vf', prompt: 'Un átomo entero tiene tantos electrones como protones, así que no tiene carga.', answer: true,
    explain: 'Verdadero: las cargas positivas y negativas se compensan. Si gana o pierde electrones, ya no es neutro: se llama ion.' }),
  r({ id: 'cu_at_4', concept: 'atomo', kind: 'ordenar', prompt: 'Ordena de lo más chico a lo más grande.',
    steps: ['El núcleo de un átomo', 'Un átomo', 'Una molécula de agua', 'Una célula', 'Un grano de arena'],
    explain: 'El núcleo está dentro del átomo; tres átomos forman una molécula de agua; una célula tiene billones de moléculas, y un grano de arena es mucho más grande que una célula.' }),
  // Los elementos
  r({ id: 'cu_el_1', concept: 'elementos', kind: 'opcion', prompt: 'Un elemento químico se reconoce por…',
    options: ['El número de protones de sus átomos', 'Su color', 'Lo que pesa en la balanza', 'El país donde se encontró'], answer: 0,
    explain: 'Todos los átomos de un elemento tienen el mismo número de protones: el hidrógeno 1, el oxígeno 8, el radio 88.' }),
  r({ id: 'cu_el_2', concept: 'elementos', kind: 'opcion', prompt: '¿Cuál es el símbolo del oxígeno?',
    options: ['O', 'Ox', 'Og', 'X'], answer: 0,
    explain: 'O. Los símbolos son una o dos letras, la primera en mayúscula: H, C, Na, Cl, Ra…' }),
  r({ id: 'cu_el_3', concept: 'elementos', kind: 'vf', prompt: 'El agua (H₂O) es un elemento.', answer: false,
    explain: 'Falso: es un compuesto, dos elementos unidos (hidrógeno y oxígeno). Un elemento tiene un solo tipo de átomo.' }),
  r({ id: 'cu_el_4', concept: 'elementos', kind: 'opcion', prompt: 'Marie Curie llamó «polonio» al primer elemento que descubrió. ¿Por qué ese nombre?',
    options: ['Por Polonia, su país', 'Por el polo norte', 'Por un amigo llamado Polo', 'Porque brillaba como el sol'], answer: 0,
    explain: 'Por Polonia, que en 1898 no existía como país: estaba repartida entre Rusia, Prusia y Austria. Ponerle ese nombre era hacerla visible.' }),
  // Nada se pierde
  r({ id: 'cu_cm_1', concept: 'conservacion_masa', kind: 'vf', prompt: 'En una reacción química los átomos se reordenan, pero no se crean ni se destruyen.', answer: true,
    explain: 'Verdadero: es la ley de conservación de la masa, de Lavoisier. Por eso hay que balancear las ecuaciones.' }),
  r({ id: 'cu_cm_2', concept: 'conservacion_masa', kind: 'opcion', prompt: 'En «2 H₂O», ¿cuántos átomos de hidrógeno hay?',
    options: ['4', '2', '3', '1'], answer: 0,
    explain: 'El 2 de adelante dice que hay dos moléculas, y cada una tiene 2 hidrógenos (el subíndice): 2 × 2 = 4.' }),
  r({ id: 'cu_cm_3', concept: 'conservacion_masa', kind: 'opcion', prompt: 'Quemas un papel dentro de un frasco bien cerrado, puesto sobre una balanza. Al final, la balanza marca…', level: 2,
    options: ['Lo mismo que al principio', 'Menos: el papel se hizo humo', 'Más: se formaron cenizas', 'Cero'], answer: 0,
    explain: 'Lo mismo: el humo y los gases siguen dentro del frasco. Si el frasco estuviera abierto, parecería que «se pierde», pero solo se escapa.' }),
  r({ id: 'cu_cm_4', concept: 'conservacion_masa', kind: 'vf', prompt: 'Para balancear una ecuación se pueden cambiar los subíndices de las fórmulas (H₂O por H₂O₂).', answer: false, level: 2,
    explain: 'Falso: cambiar un subíndice cambia la sustancia (H₂O es agua; H₂O₂ es agua oxigenada). Solo se cambian los números de adelante.' }),
  // Balancear (minijuego)
  r({ id: 'cu_ec_1', concept: 'conservacion_masa', kind: 'ecuacion', prompt: 'Hidrógeno y oxígeno forman agua. Hay dos oxígenos a la izquierda y uno a la derecha: empieza por ahí.',
    ecu: { left: ['H2', 'O2'], right: ['H2O'] },
    explain: '2 H₂ + O₂ → 2 H₂O. Al poner 2 en el agua, cuadran los oxígenos pero faltan hidrógenos: por eso también 2 H₂.' }),
  r({ id: 'cu_ec_2', concept: 'conservacion_masa', kind: 'ecuacion', prompt: 'El sodio y el cloro forman sal de mesa.',
    ecu: { left: ['Na', 'Cl2'], right: ['NaCl'] },
    explain: '2 Na + Cl₂ → 2 NaCl. El cloro viene en parejas (Cl₂), así que salen dos sales y hacen falta dos sodios.' }),
  r({ id: 'cu_ec_3', concept: 'conservacion_masa', kind: 'ecuacion', prompt: 'Nitrógeno e hidrógeno forman amoniaco.',
    ecu: { left: ['N2', 'H2'], right: ['NH3'] },
    explain: 'N₂ + 3 H₂ → 2 NH₃. Dos nitrógenos dan dos amoniacos, que necesitan seis hidrógenos: tres H₂.' }),
  r({ id: 'cu_ec_4', concept: 'conservacion_masa', kind: 'ecuacion', prompt: 'El magnesio arde con una luz blanca muy fuerte y se vuelve óxido de magnesio.',
    ecu: { left: ['Mg', 'O2'], right: ['MgO'] },
    explain: '2 Mg + O₂ → 2 MgO. Es la luz de los flashes antiguos de fotografía.' }),
  r({ id: 'cu_ec_5', concept: 'conservacion_masa', kind: 'ecuacion', prompt: 'El agua oxigenada se descompone en agua y oxígeno (por eso burbujea en una herida).',
    ecu: { left: ['H2O2'], right: ['H2O', 'O2'] },
    explain: '2 H₂O₂ → 2 H₂O + O₂. Las burbujas son el oxígeno que se escapa.' }),
  r({ id: 'cu_ec_6', concept: 'conservacion_masa', kind: 'ecuacion', prompt: 'El gas de la cocina (metano) se quema con oxígeno.', level: 2,
    ecu: { left: ['CH4', 'O2'], right: ['CO2', 'H2O'] },
    explain: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O. Primero el carbono, después el hidrógeno y al final el oxígeno, que aparece en dos productos.' }),
  r({ id: 'cu_ec_7', concept: 'conservacion_masa', kind: 'ecuacion', prompt: 'El hierro se oxida: así se forma el óxido rojo.', level: 2,
    ecu: { left: ['Fe', 'O2'], right: ['Fe2O3'] },
    explain: '4 Fe + 3 O₂ → 2 Fe₂O₃. Los oxígenos vienen de a dos y en el óxido van de a tres: el número que cuadra los dos es 6.' }),
  r({ id: 'cu_ec_8', concept: 'conservacion_masa', kind: 'ecuacion', prompt: 'Curie separaba el radio junto con el bario. Con ácido sulfúrico, el bario se vuelve un polvo blanco que se hunde.', level: 2,
    ecu: { left: ['BaCl2', 'H2SO4'], right: ['BaSO4', 'HCl'] },
    explain: 'BaCl₂ + H₂SO₄ → BaSO₄ + 2 HCl. El radio se comporta casi igual que el bario: por eso costó tanto separarlos.' }),
  r({ id: 'cu_ec_9', concept: 'conservacion_masa', kind: 'ecuacion', prompt: 'El clorato de potasio, al calentarse, suelta oxígeno.', level: 2,
    ecu: { left: ['KClO3'], right: ['KCl', 'O2'] },
    explain: '2 KClO₃ → 2 KCl + 3 O₂. Seis oxígenos a cada lado: tres en cada clorato y dos en cada O₂.' }),
  r({ id: 'cu_ec_10', concept: 'conservacion_masa', kind: 'ecuacion', prompt: 'El gas propano de un balón se quema con oxígeno.', level: 3,
    ecu: { left: ['C3H8', 'O2'], right: ['CO2', 'H2O'] },
    explain: 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. Tres carbonos dan 3 CO₂; ocho hidrógenos, 4 H₂O; y eso suma 10 oxígenos: cinco O₂.' }),
  r({ id: 'cu_ec_11', concept: 'conservacion_masa', kind: 'ecuacion', prompt: 'La cal apagada neutraliza al ácido clorhídrico. Ojo con el paréntesis: (OH)₂ son dos O y dos H.', level: 3,
    ecu: { left: ['Ca(OH)2', 'HCl'], right: ['CaCl2', 'H2O'] },
    explain: 'Ca(OH)₂ + 2 HCl → CaCl₂ + 2 H₂O. Un ácido y una base dan sal y agua: es una neutralización.' }),
  // La radiactividad
  r({ id: 'cu_ra_1', concept: 'radiactividad', kind: 'opcion', prompt: '¿Qué es la radiactividad?',
    options: ['Que algunos átomos inestables sueltan energía y partículas por sí solos', 'Que algo brilla porque está pintado', 'La luz que viene del sol', 'La electricidad de una pila'], answer: 0,
    explain: 'Es algo que pasa en el núcleo de ciertos átomos: sueltan energía solos, sin que nadie los toque ni los caliente.' }),
  r({ id: 'cu_ra_2', concept: 'radiactividad', kind: 'vf', prompt: 'Cuando un átomo de radio suelta radiación, puede convertirse en otro elemento.', answer: true,
    explain: 'Verdadero: al soltar una partícula alfa pierde dos protones y se vuelve radón. Los alquimistas soñaban con convertir un elemento en otro; la naturaleza lo hace sola.' }),
  r({ id: 'cu_ra_3', concept: 'radiactividad', kind: 'ordenar', prompt: 'Ordena las radiaciones de la que menos atraviesa a la que más.',
    steps: ['Alfa (la frena una hoja de papel)', 'Beta (la frena una lámina de aluminio)', 'Gamma (hace falta plomo o concreto grueso)'],
    explain: 'Alfa, beta y gamma, como las tres primeras letras griegas: se nombraron en el orden en que se descubrieron, y también van de menos a más penetrantes.' }),
  r({ id: 'cu_ra_4', concept: 'radiactividad', kind: 'opcion', prompt: 'La pechblenda soltaba más radiación que todo el uranio que tenía adentro. ¿Qué pensó Marie Curie?', level: 2,
    options: ['Que había otros elementos escondidos, más radiactivos', 'Que el aparato estaba malogrado', 'Que la pechblenda estaba embrujada', 'Que el uranio crecía'], answer: 0,
    explain: 'Si la radiación sobraba, algo más la producía. Con toneladas de pechblenda encontraron dos elementos nuevos: el polonio y el radio.' }),
  // Con cuidado
  r({ id: 'cu_cu_1', concept: 'radiacion_cuidado', kind: 'opcion', prompt: 'Para protegerte de la radiación, ¿qué ayuda?',
    options: ['Menos tiempo cerca, más distancia y un blindaje', 'Mirarla de frente', 'Llevarla en el bolsillo', 'Nada: no hace daño'], answer: 0,
    explain: 'Tiempo, distancia y blindaje: las tres reglas de quien trabaja con radiación, en un hospital o en un laboratorio.' }),
  r({ id: 'cu_cu_2', concept: 'radiacion_cuidado', kind: 'vf', prompt: 'En 1898 nadie sabía que la radiación era peligrosa: Pierre Curie llegó a llevar un frasco de radio en el bolsillo.', answer: true,
    explain: 'Verdadero. Se notaba que quemaba la piel, pero no se entendía el daño a largo plazo. Lo que ellos aprendieron, a su costo, protege hoy a todos.' }),
  r({ id: 'cu_cu_3', concept: 'radiacion_cuidado', kind: 'opcion', prompt: 'Hoy la radiación se usa, con cuidado, para…',
    options: ['Tratar algunos tipos de cáncer', 'Hacer que las plantas hablen', 'Cargar celulares', 'Que la comida sepa mejor'], answer: 0,
    explain: 'La radioterapia apunta la radiación a las células enfermas. También se usa para esterilizar instrumentos y para saber la edad de los fósiles.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'cobertizo_lhomond', field: 'ciencia', name: 'El cobertizo de la calle Lhomond', where: 'París, 1898',
    text: 'Un galpón de tablas con techo de vidrio en el patio de la Escuela de Física y Química de París. Ahí Marie y Pierre Curie procesaron toneladas de pechblenda y encontraron el polonio y el radio. Un químico que lo visitó dijo que parecía un establo.' },
];

// ----- París, 1898: el patio de la escuela con el cobertizo, la calle Lhomond y una placita -----
const paris: MapDef = {
  id: 'paris', name: 'París, 1898',
  rows: [
    'ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ',
    'Z#############################ZZZZZZZZZZZZZZ',
    'Z#,TfffffffffffffffffffffffT,#ZZZZZZZZZZZZZZ',
    'Z#,ffffffffffffffZZZZZZZZZZf,#ZZZZZZZZZZZZZZ',
    'Z#fffffffffffffffZZZZZZZZZZff#ZZZZZZZZZZZZZZ',
    'Z#fffffffffffffffZZZZZZZZZZff#ZZZZZZZZZZZZZZ',
    'Z#fffffffffffffffZZZZZZZZZZff#ZZZZZZZZZZZZZZ',
    'Z#fffffffffffffffZZZZZZZZZZff#ZZZZZZZZZZZZZZ',
    'Z#fffffffffffffffZZZZZZZZZZff#ZZZZZZZZZZZZZZ',
    'Z#fffffffffffffffffffffffffff#ZZZZZZZZZZZZZZ',
    'Z#fffffffffffffffffffffffffff#ZZZZZZZZZZZZZZ',
    'Z#fffffffffffffffffffffffffff#ZZZZZZZZZZZZZZ',
    'Z#,,ffffffffffffffffffffffff,#ZZZZZZZZZZZZZZ',
    'Z#############ff##############ZZZZZZZZZZZZZZ',
    'ppppppZpppppppppppZpppppppppppZpppppppppZppp',
    'rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr',
    'rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr',
    'ppppppppppppZpppppppppppZpppppppppppZppppppp',
    'ZZZZZZppZZZZZZ.......pp.......ZZZZZZZZZZZZZZ',
    'ZZZZZZppZZZZZZ.T.....pp.,...T.ZZZZZZZZZZZZZZ',
    'ZZZZZZppZZZZZZ...,...pp.......ZZZZZZZZZZZZZZ',
    'ZZZZZZppZZZZZZ.....T.pp..T....ZZZZZZZZZZZZZZ',
    'ZZZZZZppZZZZZZppppppp~~pppppppZZZZZZZZZZZZZZ',
    'ZZZZZZppZZZZZZ.......~~.......ZZZZZZZZZZZZZZ',
    'ZZZZZZppZZZZZZ.......pp...,...ZZZZZZZZZZZZZZ',
    'ZZZZZZppZZZZZZ....,..pp.......ZZZZZZZZZZZZZZ',
    'ZZZZZZpppZZZZZ.T.....pp.....T.ZZZZZZZZZZZZZZ',
    'ZZZZZZZZZZZZZZ.......pp.......ZZZZZZZZZZZZZZ',
    'ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ',
    'ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ'
  ],
  spawn: [3, 16],
  structures: [
    { kind: 'cobertizo', x: 17, z: 3, w: 10, d: 6 },
    // Edificios de París (fachadas de piedra, balcones de hierro y techos de pizarra)
    { kind: 'edificio_paris', x: 0, z: 0, w: 5, d: 1, color: '#e8dcc0' },
    { kind: 'edificio_paris', x: 5, z: 0, w: 5, d: 1, color: '#efe4cc' },
    { kind: 'edificio_paris', x: 10, z: 0, w: 5, d: 1, color: '#e0d2b4' },
    { kind: 'edificio_paris', x: 15, z: 0, w: 5, d: 1, color: '#ece0c6' },
    { kind: 'edificio_paris', x: 20, z: 0, w: 5, d: 1, color: '#e8dcc0' },
    { kind: 'edificio_paris', x: 25, z: 0, w: 5, d: 1, color: '#efe4cc' },
    { kind: 'edificio_paris', x: 30, z: 0, w: 5, d: 5, color: '#e0d2b4' },
    { kind: 'edificio_paris', x: 35, z: 0, w: 5, d: 5, color: '#ece0c6' },
    { kind: 'edificio_paris', x: 40, z: 0, w: 4, d: 5, color: '#e8dcc0' },
    { kind: 'edificio_paris', x: 0, z: 1, w: 1, d: 5, color: '#efe4cc' },
    { kind: 'edificio_paris', x: 30, z: 5, w: 5, d: 5, color: '#e0d2b4' },
    { kind: 'edificio_paris', x: 35, z: 5, w: 5, d: 5, color: '#ece0c6' },
    { kind: 'edificio_paris', x: 40, z: 5, w: 4, d: 5, color: '#e8dcc0' },
    { kind: 'edificio_paris', x: 0, z: 6, w: 1, d: 5, color: '#efe4cc' },
    { kind: 'edificio_paris', x: 30, z: 10, w: 5, d: 4, color: '#e0d2b4' },
    { kind: 'edificio_paris', x: 35, z: 10, w: 5, d: 4, color: '#ece0c6' },
    { kind: 'edificio_paris', x: 40, z: 10, w: 4, d: 4, color: '#e8dcc0' },
    { kind: 'edificio_paris', x: 0, z: 11, w: 1, d: 3, color: '#efe4cc' },
    { kind: 'edificio_paris', x: 0, z: 18, w: 5, d: 5, color: '#e0d2b4' },
    { kind: 'edificio_paris', x: 5, z: 18, w: 1, d: 5, color: '#ece0c6' },
    { kind: 'edificio_paris', x: 8, z: 18, w: 5, d: 5, color: '#e8dcc0' },
    { kind: 'edificio_paris', x: 13, z: 18, w: 1, d: 5, color: '#efe4cc' },
    { kind: 'edificio_paris', x: 30, z: 18, w: 5, d: 5, color: '#e0d2b4' },
    { kind: 'edificio_paris', x: 35, z: 18, w: 5, d: 5, color: '#ece0c6' },
    { kind: 'edificio_paris', x: 40, z: 18, w: 4, d: 5, color: '#e8dcc0' },
    { kind: 'edificio_paris', x: 0, z: 23, w: 5, d: 5, color: '#efe4cc' },
    { kind: 'edificio_paris', x: 5, z: 23, w: 1, d: 5, color: '#e0d2b4' },
    { kind: 'edificio_paris', x: 8, z: 23, w: 5, d: 3, color: '#ece0c6' },
    { kind: 'edificio_paris', x: 13, z: 23, w: 1, d: 5, color: '#e8dcc0' },
    { kind: 'edificio_paris', x: 30, z: 23, w: 5, d: 5, color: '#efe4cc' },
    { kind: 'edificio_paris', x: 35, z: 23, w: 5, d: 5, color: '#e0d2b4' },
    { kind: 'edificio_paris', x: 40, z: 23, w: 4, d: 5, color: '#ece0c6' },
    { kind: 'edificio_paris', x: 9, z: 26, w: 4, d: 4, color: '#e8dcc0' },
    { kind: 'edificio_paris', x: 6, z: 27, w: 3, d: 3, color: '#efe4cc' },
    { kind: 'edificio_paris', x: 0, z: 28, w: 5, d: 2, color: '#e0d2b4' },
    { kind: 'edificio_paris', x: 5, z: 28, w: 1, d: 2, color: '#ece0c6' },
    { kind: 'edificio_paris', x: 13, z: 28, w: 5, d: 2, color: '#e8dcc0' },
    { kind: 'edificio_paris', x: 18, z: 28, w: 5, d: 2, color: '#efe4cc' },
    { kind: 'edificio_paris', x: 23, z: 28, w: 5, d: 2, color: '#e0d2b4' },
    { kind: 'edificio_paris', x: 28, z: 28, w: 5, d: 2, color: '#ece0c6' },
    { kind: 'edificio_paris', x: 33, z: 28, w: 5, d: 2, color: '#e8dcc0' },
    { kind: 'edificio_paris', x: 38, z: 28, w: 5, d: 2, color: '#efe4cc' },
    { kind: 'edificio_paris', x: 43, z: 28, w: 1, d: 2, color: '#e0d2b4' },
    ...[6, 18, 30, 40].map((x) => ({ kind: 'farol', x, z: 14 })),
    ...[12, 24, 36].map((x) => ({ kind: 'farol', x, z: 17 })),
  ],
  theme: {
    sky: '#b8c4d0', fog: '#d0d4d8', fogDensity: 0.014, ambient: '#a8a8b0', sun: '#fff4e0',
    tiles: { '.': '#7aa060', ',': '#8ab06a', f: '#9a948a', p: '#b8b0a0', r: '#6a6a6e', '#': '#c8bca8', H: '#c8bca8', '~': '#5a8ab8' },
    props: { tree: '#5a8a4a', trunk: '#5a4a3a', rock: '#a8a090', building: '#e0d4bc', roof: '#5a6070' },
  },
  places: [
    { id: 'calle', name: 'Calle Lhomond', text: 'Faroles de gas, adoquines y el olor de la panadería de la esquina.', x: 8, z: 15, r: 5 },
    { id: 'patio', name: 'Patio de la Escuela de Física y Química', text: 'Aquí Marie Curie hierve pechblenda en grandes calderos, al aire libre.', x: 10, z: 8, r: 5 },
    { id: 'cobertizo', name: 'El cobertizo', text: 'Un galpón de tablas con techo de vidrio. Por las rendijas sale un brillo verde.', x: 21, z: 10, r: 3 },
    { id: 'plaza', name: 'La placita', text: 'Una pileta, unos castaños y bancas vacías: la gente esquiva el brillo.', x: 21, z: 23, r: 5 },
  ],
  wanderers: [
    { unit: 'pierre_curie', lines: ['Mi electrómetro mide corrientes de una billonésima de amperio. Con él, Marie puede medir cuánto brilla cada muestra.', 'Esa estática morada hace temblar los átomos. Nunca vi nada igual… y he visto cosas raras este año.', 'Marie no descansa. Yo tampoco, pero yo al menos me quejo del frío.'] },
    { unit: 'farolero_paris', lines: ['Enciendo los faroles cada tarde. Ese cobertizo brilla solo, sin gas. ¡Me quita el trabajo!', 'Dicen que la señora del cobertizo es polaca y más terca que una mula. Y más lista que todos en la escuela.', 'Hay frascos que hierven solos en la plaza. Yo no me acerco.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_curie', x: 11, z: 7, unit: 'curie_joven', facing: Math.PI / 2,
      talks: [
        { if: { notFlag: 'curie_hablo' }, lines: [
          { who: 'curie_joven', text: '¿Vienes de esa luz? No tengo tiempo de asombrarme: tengo ocho toneladas de pechblenda que revisar.' },
          { who: 'curie_joven', text: 'Mira: este mineral suelta más radiación que todo el uranio que tiene adentro. Eso quiere decir que hay algo más escondido. Algo nuevo.' },
          { who: 'yo', text: '¿Un elemento que nadie conoce?' },
          { who: 'curie_joven', text: 'Dos, creo. Al primero lo llamaré polonio, por mi país. Al segundo, radio, porque irradia. Y a lo que hacen… radiactividad.' },
          { who: 'curie_joven', text: 'Pero desde que llegó esa estática, los átomos del patio se desarman, los matraces hierven solos… y hay alguien con mi cara dentro del cobertizo.' },
          { who: 'curie_joven', text: 'Toma, aprende esto: el radio atraviesa lo que encuentra. Y ayúdame con tres cosas: el electrómetro, la pizarra de los elementos y los frascos del estante.' },
        ], actions: [{ learn: 'rayos_radio' }, { codex: 'concepto:radiactividad' }, { codex: 'celebre:curie' }, { codex: 'lugar:cobertizo_lhomond' }, { flag: 'curie_hablo' }, { toast: 'Nueva carta: Ra · 226 (sigue el ritmo del contador)' }] },
        { if: { all: [{ flag: 'curie_libre' }, { notFlag: 'curie_final' }] }, lines: [
          { who: 'curie_joven', text: 'Los átomos se calmaron. El cobertizo vuelve a brillar como siempre: despacio, en la oscuridad. A Pierre y a mí nos gusta verlo de noche.' },
          { who: 'curie_joven', text: 'Te digo algo que todavía nadie sabe: esta luz es hermosa, pero hace daño. Yo trabajaré años entre estos frascos sin protección, y mi salud lo pagará. Mis cuadernos todavía brillan.' },
          { who: 'curie_joven', text: 'Tú tienes lo que yo no tuve: saber. Tiempo, distancia y blindaje. Y nunca dejes de preguntar: nada en la vida debe ser temido, solo comprendido.' },
          { who: 'curie_joven', text: 'Toma el electrómetro de Pierre. Él dirá que es suyo, pero ya sabe que le gana la ciencia.' },
        ], actions: [{ give: 'electrometro_curie' }, { give: 'croissant', qty: 2 }, { codex: 'concepto:radiacion_cuidado' }, { flag: 'curie_final' }] },
        { if: { all: [{ flagsCount: ['exp_electrometro', 'exp_pizarra', 'exp_frascos'], min: 3 }, { notFlag: 'exp_ecuacion' }] }, lines: [
          { who: 'curie_joven', text: 'Tres pruebas superadas. Falta la mesa de reactivos, junto al cobertizo: las reacciones están desbalanceadas y así no se puede separar nada.' },
          { who: 'curie_joven', text: 'Cuenta los átomos a cada lado. Cambia solo los números de adelante: la fórmula es la sustancia, y esa no se toca.' },
        ] },
        { if: { flag: 'exp_ecuacion' }, lines: [{ who: 'curie_joven', text: 'El eco está en el cobertizo. Cuando se vuelva un átomo, balancea: los átomos no se pierden, ni siquiera los suyos.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'curie_joven', text: 'Descansa un momento. Yo no lo hago nunca, pero tú deberías.' }], actions: [{ heal: true }, { toast: 'Curie te cura' }] },
      ],
    },
    { kind: 'sign', id: 'cartel_lhomond', x: 4, z: 14, model: 'sign',
      talks: [{ lines: [{ who: 'narrador', text: '«Calle Lhomond. Escuela Municipal de Física y Química Industriales». Debajo, una nota de la portería: «Señora Curie: el cobertizo NO es un depósito de rocas».' }] }] },
    {
      kind: 'sign', id: 'exp_electrometro', x: 5, z: 4, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_electrometro' }, lines: [{ who: 'narrador', text: 'El electrómetro de Pierre: un cristal de cuarzo, una aguja y un cronómetro. La aguja salta como loca. Una nota: «¿Qué mide esto, exactamente?».' }],
          actions: [{ reto: { concepts: ['radiactividad'], count: 2, pass: 2, title: 'El electrómetro' }, onPass: [{ flag: 'exp_electrometro' }, { toast: '¡La aguja se calma! (1 de 3)' }], onFail: [{ toast: 'La aguja sigue saltando. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La aguja marca firme. Cada muestra, su número.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_pizarra', x: 8, z: 11, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_pizarra' }, lines: [{ who: 'narrador', text: 'Una pizarra con la tabla de Mendeléyev. Los símbolos se despegaron y flotan en desorden; hay dos huecos marcados con «¿?».' }],
          actions: [{ reto: { concepts: ['atomo', 'elementos'], count: 2, pass: 2, title: 'La pizarra de los elementos' }, onPass: [{ flag: 'exp_pizarra' }, { toast: '¡Los símbolos vuelven a su lugar! (2 de 3)' }], onFail: [{ toast: 'Los símbolos siguen flotando. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La tabla en orden. En los huecos, a tiza: «Po» y «Ra».' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_frascos', x: 27, z: 11, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_frascos' }, lines: [{ who: 'narrador', text: 'Un estante de frascos que brillan en verde, como luciérnagas. Una nota de Pierre: «Llevé uno en el bolsillo toda la tarde. ¿Por qué me arde la piel?».' }],
          actions: [{ reto: { concepts: ['radiacion_cuidado'], count: 2, pass: 2, title: 'Los frascos que brillan' }, onPass: [{ flag: 'exp_frascos' }, { toast: '¡Frascos guardados tras un blindaje! (3 de 3)' }], onFail: [{ toast: 'Mejor no tocarlos todavía. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Los frascos, detrás de una plancha de plomo. Se ven igual de bonitos desde lejos.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_reactivos', x: 16, z: 11, model: 'altar',
      talks: [
        { if: { all: [{ flagsCount: ['exp_electrometro', 'exp_pizarra', 'exp_frascos'], min: 3 }, { notFlag: 'exp_ecuacion' }] },
          lines: [{ who: 'narrador', text: 'La mesa de reactivos. Cada matraz tiene su ecuación pegada… y ninguna cuadra.' }],
          actions: [{ minijuego: { tipo: 'ecuacion', concepts: ['conservacion_masa'], title: 'La mesa de reactivos' },
            onWin: [{ flag: 'exp_ecuacion' }, { give: 'croissant' }, { toast: '¡Reacciones balanceadas! Se abre el cobertizo' }], onLose: [{ toast: 'Todavía no cuadra. Cuenta los átomos de cada color y prueba otra vez.' }] }] },
        { if: { flag: 'exp_ecuacion' }, lines: [{ who: 'narrador', text: 'La mesa de reactivos. ¿Balancear unas cuantas más?' }],
          actions: [{ minijuego: { tipo: 'ecuacion', concepts: ['conservacion_masa'], title: 'Más reacciones' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'La mesa de reactivos: matraces que hierven solos. Curie quiere primero sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_callejon', x: 8, z: 26, items: [{ id: 'croissant', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_callejon' },
    { kind: 'chest', id: 'cofre_plaza', x: 29, z: 27, items: [{ id: 'croissant' }], coins: 20 },
    { kind: 'enemy', id: 'atomos_calle', x: 16, z: 15, group: ['atomo_inestable', 'atomo_inestable'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'matraces_plaza', x: 17, z: 24, group: ['matraz_burbujeante', 'atomo_inestable'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'atomos_patio', x: 6, z: 8, group: ['atomo_inestable', 'atomo_inestable', 'atomo_inestable'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'matraces_fuente', x: 25, z: 24, group: ['matraz_burbujeante', 'matraz_burbujeante'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_calle', x: 34, z: 15, group: ['atomo_inestable', 'atomo_inestable', 'matraz_burbujeante'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'guardia_cobertizo', x: 28, z: 6, group: ['matraz_burbujeante', 'atomo_inestable', 'atomo_inestable'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'puerta_cobertizo', x: 21, z: 9, zone: 'cobertizo_curie', to: [10, 17], label: 'Entrar al cobertizo',
      lockedUnless: { flag: 'exp_ecuacion' }, locked: 'La puerta del cobertizo hierve de estática. Curie dijo que primero la ayudaras con sus pruebas.',
    },
    { kind: 'exit', id: 'salida_archivo_cu', x: 1, z: 16, field: 'archivo', zone: 'vestibulo', to: [9, 10], label: 'Volver al Archivo' },
  ],
};

// ----- Dentro del cobertizo (arena): tablas, mesas de trabajo y calderos que brillan -----
const cobertizo: MapDef = {
  id: 'cobertizo_curie', name: 'Dentro del cobertizo', music: 'combate',
  rows: [
    '#####################',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#ffZZfffffffffffZZff#',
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
    '#ffZZfffffffffffZZff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#####################'
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'mesa', x: 3, z: 3, w: 2 }, { kind: 'mesa', x: 16, z: 3, w: 2 },
    { kind: 'mesa', x: 3, z: 14, w: 2 }, { kind: 'mesa', x: 16, z: 14, w: 2 },
  ],
  theme: {
    sky: '#1a2420', fog: '#22302a', fogDensity: 0.02, ambient: '#7a9a88', sun: '#d8ffe0',
    tiles: { f: '#7a6450', '#': '#5a4a3a', Z: '#7a6450' },
    props: { tree: '#4a8a3a', trunk: '#6a4a2a', rock: '#a8a090', building: '#8a7058', roof: '#a8c8d0' },
  },
  places: [{ id: 'adentro', name: 'Dentro del cobertizo', text: 'Huele a ácido y a madera húmeda. Todo brilla en verde: los frascos, los calderos, el aire.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_curie', x: 10, z: 5, group: ['eco_curie_1898'], level: 5, boss: true,
      intro: [
        { who: 'eco_curie_1898', text: 'Mira cómo brilla todo. ¿No es hermoso? Más radio, más luz. ¿A quién le importa lo que cueste?' },
        { who: 'yo', text: 'A la Marie de verdad le importa. Comprende antes de usar.' },
        { who: 'eco_curie_1898', text: 'Comprender es lento. ¡Brillar es ahora!' },
        { who: 'curie_joven', text: '(Desde la puerta) ¡Su lluvia verde cae en cuadros: muévete! Y si se vuelve átomo… cuenta los átomos.' },
      ],
      onWin: [{ flag: 'curie_libre' }, { celebre: 'curie' }, { fichas: 2 }, { give: 'cuaderno_curie' }, { toast: '¡El eco se calma: Curie queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_curie_libre', x: 10, z: 8, unit: 'c_curie', if: { flag: 'curie_libre' },
      talks: [
        { if: { notFlag: 'curie_libre_hablo' }, lines: [
          { who: 'c_curie', text: 'Ahora entiendo lo que me pasó. Compréndelo tú también.' },
          { who: 'c_curie', text: 'La Entropía quería que la radiactividad fuera solo un brillo bonito, sin preguntas. Una idea sin cuidado es peligrosa; una idea comprendida salva vidas.' },
          { who: 'c_curie', text: 'Hay otras luces apagándose. Ve cuando estés listo. Yo estaré aquí… midiendo.' },
        ], actions: [{ flag: 'curie_libre_hablo' }] },
        { lines: [{ who: 'c_curie', text: 'Nada en la vida debe ser temido, solo comprendido. Ahora es tiempo de comprender más, para temer menos.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_cobertizo', x: 10, z: 18, zone: 'paris', to: [21, 10], label: 'Volver al patio', lockedUnless: { flag: 'curie_libre' }, locked: 'El brillo verde llena la puerta: no te deja salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'ciencia_curie', name: 'Ciencia: el brillo de Curie', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz verde hacia París, 1898', done: { flag: 'zona:paris' }, target: 'portal_curie', zone: 'vestibulo' },
      { text: 'Encuentra a Marie Curie en el patio de la escuela', done: { flag: 'curie_hablo' }, target: 'npc_curie', zone: 'paris' },
      { text: 'Ayúdala con el electrómetro, la pizarra y los frascos', done: { flagsCount: ['exp_electrometro', 'exp_pizarra', 'exp_frascos'], min: 3 } },
      { text: 'Balancea las reacciones de la mesa de reactivos', done: { flag: 'exp_ecuacion' }, target: 'mesa_reactivos', zone: 'paris' },
      { text: 'Vence al eco de Curie dentro del cobertizo', done: { flag: 'curie_libre' }, target: 'puerta_cobertizo', zone: 'paris' },
      { text: 'Habla con Curie, ya libre', done: { flag: 'curie_libre_hablo' }, target: 'npc_curie_libre', zone: 'cobertizo_curie' },
      { text: 'Vuelve con Marie al patio', done: { flag: 'curie_final' }, target: 'npc_curie', zone: 'paris' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_curie' }, { toast: 'Época completa: París, 1898. Curie se une a tus célebres.' }],
  },
  {
    id: 'callejon_escondido', name: 'El callejón', startIf: { flag: 'curie_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido al fondo del callejón', done: { flag: 'secreto_callejon' } }],
    reward: [{ coins: 20 }],
  },
];

export const CURIE = { units, abilities, items, maps: [paris, cobertizo], concepts, challenges, celebrities: [], landmarks, quests };
