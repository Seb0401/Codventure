// Arte, época 2: Florencia, 1503. Leonardo da Vinci, de 51 años, volvió a su ciudad después de casi veinte años en
// Milán (donde pintó La última cena). Ese año empieza el retrato de Lisa Gherardini, la esposa de un mercader de
// sedas: la Mona Lisa, que no terminará nunca de retocar. La Señoría le encarga además una pintura enorme para el
// Salón del Gran Consejo, en el Palazzo Vecchio: la Batalla de Anghiari. Florencia es la ciudad donde Brunelleschi,
// casi un siglo antes, descubrió cómo dibujar la perspectiva, frente al baptisterio. La Entropía soltó aquí al eco de
// Leonardo, que quiere el mundo chato y sin sombras: bocetos que se despegan del papel y carros blindados de madera
// por las calles. Hay tres pruebas (las proporciones, el sfumato y el cuaderno), el minijuego La perspectiva y el eco
// en el Salón de los Quinientos, donde se transforma en la máquina voladora e invoca su vuelo. Rigor: escolar.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Leonardo)
  { id: 'carta_punto_fuga', name: 'Punto de fuga', icon: 'lanza', field: 'arte', description: 'Todas las líneas van a un mismo punto: un rayo largo y recto que atraviesa. En el QTE, traza la línea.', element: 'ingenio', kind: 'attack', shape: 'line', range: 6, power: 7, cost: 3, cooldown: 2, fx: 'beam', qte: 'trazar', color: '#c8a070', concept: 'perspectiva' },
  // Enemigos
  { id: 'trazo_suelto', name: 'Trazo suelto', field: 'arte', description: 'Lanza una línea de sanguina, filosa como un cuchillo.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#9a4a2a' },
  { id: 'canones_carro', name: 'Cañoncitos', field: 'arte', description: 'Dispara todos sus cañoncitos a la vez, alrededor.', element: 'ingenio', kind: 'attack', shape: 'around', range: 0, area: 1.3, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#7a7a82', status: [{ id: 'aturdido', turns: 1, chance: 0.25 }] },
];

const items: ItemDef[] = [
  { id: 'espejo_leonardo', name: 'El espejo del cuaderno', field: 'arte', kind: 'reliquia', rarity: 'historico', color: '#c8a070', perks: { energy: 0.08, crit: 0.05 },
    description: 'Un espejito de mano, para leer las notas de Leonardo, escritas al revés, de derecha a izquierda.',
    lore: 'Leonardo era zurdo y escribía en espejo: para leer sus cuadernos hay que ponerlos frente a un espejo. Llenó miles de páginas con máquinas, pájaros, agua, plantas y el cuerpo humano. Muchas de sus ideas no se pudieron construir hasta siglos después.' },
  { id: 'schiacciata', name: 'Schiacciata', field: 'arte', kind: 'consumible', description: 'Pan chato de Florencia, con aceite de oliva y sal gruesa. Recupera 25 de vida.', heal: 25, color: '#e8c070' },
];

const LEONARDO_MODEL: UnitDef['model'] = { skin: '#e8b890', body: '#c86a7a', legs: '#3a2a20', accent: '#e8c070', hair: { style: 'flowing', color: '#8a7a68' }, top: 'robe', accessories: ['full_beard', 'beret'], accessoryColor: '#2a2228', mouth: 'neutral', eyeShape: 'narrow', brow: 'thick', gear: { main: { shape: 'brush', color: '#c87a3a' }, off: { shape: 'book', color: '#8a5a32' } } };

const units: UnitDef[] = [
  {
    id: 'leonardo_1503', name: 'Leonardo da Vinci', title: 'Pintor e ingeniero, 51 años', field: 'arte',
    model: LEONARDO_MODEL,
    stats: { hp: 30, atk: 5, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Vinci, un pueblito cerca de Florencia, y aprendió a pintar en el taller de Verrocchio. Pinta, inventa máquinas, estudia el agua, los pájaros y el cuerpo humano. Lleva siempre un cuaderno colgado del cinturón.',
  },
  {
    id: 'lisa_gherardini', name: 'Lisa Gherardini', title: 'Posa para un retrato', field: 'arte',
    model: { skin: '#f0c8a0', body: '#3a3428', legs: '#2a2420', accent: '#c8a070', hair: { style: 'long', color: '#3a2618' }, top: 'dress', accessories: ['headscarf'], accessoryColor: '#2a2420', lashes: true, mouth: 'smile' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Tiene 24 años y está casada con Francesco del Giocondo, un mercader de sedas que le encargó su retrato a Leonardo. Por eso al cuadro también se le llama La Gioconda.',
  },
  {
    id: 'salai', name: 'Salaì', title: 'El aprendiz de Leonardo', field: 'arte',
    model: { skin: '#e8b890', body: '#4a7a5a', legs: '#c8a070', accent: '#e8c070', hair: { style: 'curly', color: '#8a5a2a' }, top: 'doublet', mouth: 'smile', build: 'slim' },
    stats: { hp: 20, atk: 4, def: 2, mov: 3, spd: 6, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Gian Giacomo Caprotti entró al taller de Leonardo de niño. Le dicen Salaì, «diablillo», porque se come las golosinas y pierde los pinceles. Lleva más de diez años con el maestro.',
  },
  {
    id: 'carnicero_ponte', name: 'Carnicero del Ponte Vecchio', title: 'Tiene su tienda sobre el puente', field: 'arte',
    model: { skin: '#e8b890', body: '#f0ece0', legs: '#5a4a3a', accent: '#a83a2a', hair: { style: 'buzz', color: '#3a2a1a' }, top: 'shirt', accessories: ['mustache'], mouth: 'smile', build: 'broad' },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'En 1503 las tiendas del Ponte Vecchio son de carniceros: tiran los restos al río. Los orfebres llegarán casi cien años después.',
  },
  {
    id: 'boceto_vivo', name: 'Boceto vivo', title: 'Se despegó del papel', field: 'arte',
    model: { shape: 'monster', monster: 'boceto', skin: '#e8d8b0', body: '#e8d8b0', accent: '#9a4a2a', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 14, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['trazo_suelto'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'schiacciata', chance: 0.2 }],
    bio: 'Un dibujo a sanguina de un cuaderno de Leonardo, que la Entropía arrancó y puso de pie. Tiene las proporciones al revés.',
    lesson: 'Antes de pintar, Leonardo dibujaba: estudios de manos, de caras, de pliegues de tela. La sanguina es un lápiz de tierra roja; con ella se dibujaba la piel y la carne.',
  },
  {
    id: 'carro_blindado', name: 'Carro blindado', title: 'Una tortuga de madera con cañones', field: 'arte',
    model: { shape: 'monster', monster: 'carro', skin: '#8a6a3a', body: '#8a6a3a', accent: '#7a7a82', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['canones_carro'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'El carro de combate que Leonardo dibujó en Milán: un cono de madera reforzado, con cañones alrededor, movido por hombres adentro. Nunca se construyó… hasta que la Entropía lo armó.',
    lesson: 'Leonardo diseñó máquinas de guerra para ganarse la vida, pero escribió que la guerra era una «locura bestial». Muchos de sus inventos (el tanque, el paracaídas, el traje de buzo) se hicieron siglos después.',
  },
  {
    id: 'eco_leonardo_1503', name: 'El eco de Leonardo', title: 'El mundo chato y sin sombras', field: 'arte',
    model: { ...LEONARDO_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'brush', color: '#c23cff' }, off: { shape: 'book', color: '#5a2a8a' } }, scale: 1.15 },
    stats: { hp: 72, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { ingenio: 1.2, caos: 0.5 }, abilities: ['sfumato', 'trazo_suelto', 'canones_carro'],
    special: { name: 'Todo a medias', shout: '¡Nada se termina!', color: '#c8a070', every: 13, steps: [
      { kind: 'summon', ids: ['boceto_vivo'] }, { kind: 'zones', at: 0.4, pattern: 'lineas', power: 5, color: '#c8a070' } ] },
    boss: true, xp: 115, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'La máquina voladora', text: 'El eco arranca una página del cuaderno y se sube a ella: se transforma en el ornitóptero, con alas de murciélago de varillas y lienzo, y levanta vuelo sobre el salón.', minijuego: 'perspectiva',
        arena: { sky: '#3a3028', fog: '#5a4a38', light: '#ffe0a8' },
        model: { shape: 'monster', monster: 'ornitoptero', body: '#8a6a3a', accent: '#e8d8b0', eyes: '#c23cff', scale: 1.4 },
        summon: ['carro_blindado', 'boceto_vivo'] },
      { atHp: 0.3, name: 'El vuelo', text: 'El eco se lanza en picada desde lo alto del salón, una y otra vez.', haste: 1.15, special: INVOCACIONES.davinci,
        hazard: { name: 'Pintura que chorrea', every: 4, count: 3, power: 5, color: '#a85a32', status: [{ id: 'ralentizado', turns: 1, chance: 0.25 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Leonardo. Quiere el mundo chato y sin sombras, todo a medias: cuadros sin profundidad, máquinas que no vuelan, ideas que nadie termina.',
    lesson: 'Leonardo dejó muchas obras sin terminar, pero no por flojera: siempre quería entender más antes de dar algo por hecho. Lo que sí nos dejó completo fue su manera de mirar: con curiosidad, paciencia y cuadernos llenos.',
    exam: ['perspectiva', 'vida_leonardo'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'perspectiva', field: 'arte', name: 'La perspectiva', topic: 'leonardo', ability: 'carta_punto_fuga',
    summary: 'Para que un dibujo plano parezca profundo, las líneas que en la realidad son paralelas y se alejan (los bordes de una calle, las baldosas del piso) se dibujan juntándose en un punto: el punto de fuga. Ese punto está en la línea del horizonte, a la altura de los ojos del que mira. Lo que está más lejos se dibuja más chico y más cerca del horizonte. Brunelleschi lo descubrió en Florencia hacia 1415, frente al baptisterio, y Alberti lo explicó en un libro en 1435.',
    example: ['Si miras una vía de tren, los rieles parecen juntarse a lo lejos: ese es el punto de fuga.', 'Si tus ojos están a la altura del horizonte, la cabeza de cada persona de tu tamaño, cerca o lejos, toca el horizonte.'] },
  { id: 'sfumato_luz', field: 'arte', name: 'Claroscuro y sfumato', topic: 'leonardo',
    summary: 'La luz y la sombra dan volumen: el lado que mira a la luz se aclara, el otro se oscurece, y la sombra cae del lado contrario a la luz (claroscuro). Leonardo fue más allá con el sfumato («ahumado»): pasa de la luz a la sombra tan suave, con capas finísimas de pintura, que no se ven bordes ni líneas. Así pintó la sonrisa de la Mona Lisa: las comisuras se pierden en la sombra y parece que cambia según cómo la mires.',
    example: ['Una pelota con la luz arriba a la derecha: brilla arriba a la derecha, se oscurece abajo a la izquierda, y su sombra cae hacia abajo a la izquierda.', 'Leonardo también pintaba lo lejano más azulado y borroso, como se ve en las montañas: es la perspectiva del aire.'] },
  { id: 'proporciones', field: 'arte', name: 'Las proporciones', topic: 'leonardo',
    summary: 'Hacia 1490 Leonardo dibujó el Hombre de Vitruvio: un hombre con los brazos abiertos dentro de un círculo y un cuadrado. Mostraba las medidas del cuerpo que había escrito el arquitecto romano Vitruvio: con los brazos abiertos, de punta a punta, se mide lo mismo que de alto; y el cuerpo mide unas ocho cabezas. Leonardo las comprobó midiendo a personas de verdad.',
    example: ['Mide tu envergadura (de punta a punta de los dedos, con los brazos abiertos): es casi igual a tu estatura.', 'Para un adulto, la cabeza entra unas siete u ocho veces en el cuerpo; en un bebé, solo unas cuatro.'] },
  { id: 'cuaderno_leonardo', field: 'arte', name: 'El cuaderno de Leonardo', topic: 'leonardo',
    summary: 'Leonardo llevaba siempre un cuaderno. Anotaba y dibujaba todo: cómo vuelan los pájaros, cómo se arremolina el agua, cómo se mueven los músculos, máquinas para volar, para levantar pesos o para respirar bajo el agua. Era zurdo y escribía en espejo, de derecha a izquierda. Se conservan unas siete mil páginas. Su método era observar con paciencia, preguntar por qué y probar.',
    example: ['Su máquina voladora, el ornitóptero, copiaba las alas de los murciélagos; nunca voló, pero sus estudios de pájaros sirvieron siglos después.', 'Para leer su letra hay que poner la página frente a un espejo.'] },
  { id: 'vida_leonardo', field: 'arte', name: 'Leonardo, el curioso', topic: 'leonardo',
    summary: 'Leonardo da Vinci (1452-1519) nació en Vinci, cerca de Florencia. Aprendió en el taller de Verrocchio, trabajó casi veinte años en Milán (allí pintó La última cena) y volvió a Florencia en 1500. En 1503 empezó la Mona Lisa, que siguió retocando hasta su muerte, y la Batalla de Anghiari, que quedó sin terminar porque la pintura se le corrió en la pared. Murió en Francia, invitado por el rey. Fue pintor, ingeniero, anatomista e inventor: el ejemplo del «hombre del Renacimiento».',
    example: ['La Mona Lisa mide apenas 77 × 53 cm y hoy está en el Museo del Louvre, en París.', 'Leonardo diseccionó cuerpos para entender los músculos y el corazón, y los dibujó con un detalle que nadie había logrado.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'arte' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // La perspectiva
  r({ id: 'le_pe_1', concept: 'perspectiva', kind: 'opcion', prompt: 'En un dibujo con perspectiva, ¿dónde se juntan las líneas que se alejan?',
    options: ['En el punto de fuga, sobre el horizonte', 'En una esquina del cuadro', 'En el centro de la tierra', 'No se juntan nunca'], answer: 0,
    explain: 'Como los rieles del tren a lo lejos: todas van al mismo punto, a la altura de tus ojos.' }),
  r({ id: 'le_pe_2', concept: 'perspectiva', kind: 'vf', prompt: 'En perspectiva, lo que está más lejos se dibuja más chico.', answer: true,
    explain: 'Verdadero: un árbol lejano ocupa menos en tu vista que uno cercano, aunque midan lo mismo.' }),
  r({ id: 'le_pe_3', concept: 'perspectiva', kind: 'opcion', prompt: '¿Quién descubrió la perspectiva, en Florencia, hacia 1415?', level: 2,
    options: ['Filippo Brunelleschi', 'Leonardo da Vinci', 'Miguel Ángel', 'Galileo Galilei'], answer: 0,
    explain: 'El mismo arquitecto que hizo la cúpula del Duomo. Pintó el baptisterio en una tablilla y lo comparó con el real en un espejo.' }),
  r({ id: 'le_pf_1', concept: 'perspectiva', kind: 'perspectiva', prompt: 'Un pasillo: los bordes del piso y del techo se alejan. Marca el punto de fuga.',
    perspectiva: { modo: 'fuga', fuga: [6, 3], lineas: [[0, 8], [12, 8], [0, 0], [12, 0]] },
    explain: 'Las cuatro líneas se juntan en (6, 3): ahí está el horizonte, a la altura de tus ojos.' }),
  r({ id: 'le_pf_2', concept: 'perspectiva', kind: 'perspectiva', prompt: 'Una calle de Florencia que dobla hacia la derecha. ¿Dónde se juntan los bordes de las casas?',
    perspectiva: { modo: 'fuga', fuga: [9, 4], lineas: [[0, 8], [0, 1], [3, 8]] },
    explain: 'El punto de fuga no tiene que estar al medio: está donde miras. Aquí, en (9, 4).' }),
  r({ id: 'le_pf_3', concept: 'perspectiva', kind: 'perspectiva', prompt: 'Las baldosas del piso del taller. Marca el punto de fuga.', level: 2,
    perspectiva: { modo: 'fuga', fuga: [3, 3], lineas: [[12, 8], [12, 0], [8, 8]] },
    explain: 'Prolongando las líneas, se cruzan en (3, 3).' }),
  r({ id: 'le_pf_4', concept: 'perspectiva', kind: 'perspectiva', prompt: 'Un salón grande visto desde abajo y a un costado. ¿Dónde se juntan las líneas?', level: 3,
    perspectiva: { modo: 'fuga', fuga: [7, 2], lineas: [[0, 6], [12, 7], [2, 8], [12, 0]] },
    explain: 'Se cruzan en (7, 2): un horizonte alto, como si miraras desde una escalera.' }),
  r({ id: 'le_pt_1', concept: 'perspectiva', kind: 'perspectiva', prompt: 'Dos personas del mismo tamaño. ¿Qué alto tiene que tener la lejana?',
    perspectiva: { modo: 'tamano', horizonte: 2, cerca: { y: 8, h: 6 }, lejos: 5 },
    explain: 'La cercana tiene los pies 6 casillas bajo el horizonte y mide 6; la lejana, 3 bajo el horizonte: mide 3. Las dos cabezas tocan el horizonte.' }),
  r({ id: 'le_pt_2', concept: 'perspectiva', kind: 'perspectiva', prompt: 'Dos columnas iguales en la plaza. ¿Qué alto tiene la lejana?', level: 2,
    perspectiva: { modo: 'tamano', horizonte: 1, cerca: { y: 8, h: 7 }, lejos: 3 },
    explain: 'La cercana está 7 casillas bajo el horizonte y mide 7; la lejana, 2: mide 2.' }),
  r({ id: 'le_pt_3', concept: 'perspectiva', kind: 'perspectiva', prompt: 'Dos niños iguales, más bajos que tus ojos. ¿Qué alto tiene el lejano?', level: 3,
    perspectiva: { modo: 'tamano', horizonte: 2, cerca: { y: 8, h: 3 }, lejos: 4 },
    explain: 'El cercano mide la mitad de su distancia al horizonte (3 de 6); el lejano está a 2 del horizonte: mide 1.' }),
  // Claroscuro y sfumato
  r({ id: 'le_sf_1', concept: 'sfumato_luz', kind: 'opcion', prompt: '¿Qué es el sfumato de Leonardo?',
    options: ['Pasar de la luz a la sombra tan suave que no se ven bordes', 'Pintar con humo de verdad', 'Dibujar todo con líneas negras', 'Usar solo colores fuertes'], answer: 0,
    explain: 'Capas finísimas de pintura, una sobre otra. Por eso la sonrisa de la Mona Lisa parece moverse.' }),
  r({ id: 'le_sf_2', concept: 'sfumato_luz', kind: 'vf', prompt: 'La sombra de un objeto cae del lado contrario a la luz.', answer: true,
    explain: 'Verdadero: el objeto tapa la luz, y la sombra queda detrás, del otro lado.' }),
  r({ id: 'le_sf_3', concept: 'sfumato_luz', kind: 'opcion', prompt: '¿Cómo pintaba Leonardo las montañas lejanas?', level: 2,
    options: ['Más azuladas y borrosas', 'Más rojas y nítidas', 'Negras', 'Iguales a las cercanas'], answer: 0,
    explain: 'El aire entre tú y lo lejano lo vuelve azulado y suave: la perspectiva del aire.' }),
  r({ id: 'le_so_1', concept: 'sfumato_luz', kind: 'perspectiva', prompt: 'La luz entra por la ventana, arriba a la derecha. ¿Hacia dónde cae la sombra de la esfera?',
    perspectiva: { modo: 'sombra', luz: 1 },
    explain: 'Al lado contrario: abajo a la izquierda. Y la esfera brilla arriba a la derecha.' }),
  r({ id: 'le_so_2', concept: 'sfumato_luz', kind: 'perspectiva', prompt: 'Una vela a la izquierda de la esfera. ¿Hacia dónde cae la sombra?',
    perspectiva: { modo: 'sombra', luz: 6 },
    explain: 'Luz a la izquierda, sombra a la derecha.' }),
  r({ id: 'le_so_3', concept: 'sfumato_luz', kind: 'perspectiva', prompt: 'El sol de la tarde viene de arriba a la izquierda. ¿Hacia dónde cae la sombra?', level: 2,
    perspectiva: { modo: 'sombra', luz: 7 },
    explain: 'Abajo a la derecha: siempre en la dirección opuesta a la luz.' }),
  // Las proporciones
  r({ id: 'le_pr_1', concept: 'proporciones', kind: 'opcion', prompt: 'Según el Hombre de Vitruvio, la distancia de punta a punta de los brazos abiertos es…',
    options: ['Casi igual a la estatura', 'El doble de la estatura', 'La mitad de la estatura', 'Igual al largo de una pierna'], answer: 0,
    explain: 'Por eso el hombre entra justo en un cuadrado: tan ancho como alto.' }),
  r({ id: 'le_pr_2', concept: 'proporciones', kind: 'opcion', prompt: '¿Cuántas cabezas mide, más o menos, el cuerpo de un adulto?', level: 2,
    options: ['Unas ocho', 'Unas tres', 'Unas quince', 'Una'], answer: 0,
    explain: 'Entre siete y ocho. En un bebé, solo unas cuatro: la cabeza es grande para el cuerpo.' }),
  r({ id: 'le_pr_3', concept: 'proporciones', kind: 'vf', prompt: 'Leonardo comprobó las medidas de Vitruvio midiendo a personas de verdad.', answer: true,
    explain: 'Verdadero: no le bastaba con leerlo. Medía, comparaba y anotaba.' }),
  // El cuaderno
  r({ id: 'le_cu_1', concept: 'cuaderno_leonardo', kind: 'opcion', prompt: '¿Por qué hay que usar un espejo para leer los cuadernos de Leonardo?',
    options: ['Escribía al revés, de derecha a izquierda', 'Usaba tinta invisible', 'Escribía en chino', 'Porque son muy chicos'], answer: 0,
    explain: 'Era zurdo: así no manchaba la tinta fresca con la mano.' }),
  r({ id: 'le_cu_2', concept: 'cuaderno_leonardo', kind: 'ordenar', prompt: 'Ordena cómo estudiaba Leonardo el vuelo de los pájaros.', level: 2,
    steps: ['Mirar a los pájaros volar, una y otra vez', 'Dibujar las alas en cada momento', 'Preguntarse por qué suben y bajan', 'Diseñar una máquina que copie las alas', 'Probarla y anotar qué falló'],
    explain: 'Observar, dibujar, preguntar, inventar y probar: un método que sirve para cualquier cosa.' }),
  r({ id: 'le_cu_3', concept: 'cuaderno_leonardo', kind: 'vf', prompt: 'Todas las máquinas que Leonardo dibujó se construyeron en su época.', answer: false,
    explain: 'Falso: la mayoría quedó en papel. Algunas se construyeron siglos después para probarlas.' }),
  // Leonardo, el curioso
  r({ id: 'le_vi_1', concept: 'vida_leonardo', kind: 'opcion', prompt: '¿Qué cuadro empezó Leonardo en Florencia en 1503?',
    options: ['La Mona Lisa', 'La noche estrellada', 'Los girasoles', 'Las meninas'], answer: 0,
    explain: 'El retrato de Lisa Gherardini. Lo siguió retocando hasta su muerte, en 1519.' }),
  r({ id: 'le_vi_2', concept: 'vida_leonardo', kind: 'opcion', prompt: '¿Por qué quedó sin terminar la Batalla de Anghiari?', level: 2,
    options: ['Probó una técnica nueva y la pintura se corrió en la pared', 'Se le acabó la pintura roja', 'Se perdió el muro en un incendio', 'Nunca empezó'], answer: 0,
    explain: 'Leonardo experimentaba siempre. Esa vez el experimento falló, y dejó la obra.' }),
  r({ id: 'le_vi_3', concept: 'vida_leonardo', kind: 'vf', prompt: 'Leonardo fue pintor, pero también ingeniero, inventor y anatomista.', answer: true,
    explain: 'Verdadero: para él todo estaba conectado. Para pintar bien un brazo, estudiaba sus músculos.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'duomo_florencia', field: 'arte', name: 'El Duomo de Florencia', where: 'Florencia, 1503',
    text: 'La catedral de Santa María del Fiore, de mármol blanco, verde y rosado. Su cúpula de ladrillo, de Filippo Brunelleschi (terminada en 1436), fue la más grande del mundo y se construyó sin andamios desde el suelo. Brunelleschi también descubrió la perspectiva, frente al baptisterio.' },
  { id: 'palazzo_vecchio', field: 'arte', name: 'El Palazzo Vecchio', where: 'Florencia, 1503',
    text: 'El palacio de gobierno de Florencia, con su torre alta. En su Salón del Gran Consejo, Leonardo empezó la Batalla de Anghiari y Miguel Ángel debía pintar otra batalla en la pared de enfrente. Ninguna de las dos se terminó.' },
];

// ----- Florencia, 1503: el Duomo con la cúpula y el baptisterio al centro; el taller de Leonardo al oeste; la Plaza
// de la Señoría con el Palazzo Vecchio al este; el río Arno con el Ponte Vecchio, y del otro lado, los cipreses -----
const florencia: MapDef = {
  id: 'florencia', name: 'Florencia, 1503',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TfffffffffffpffZZZZZZZZpffffffffffffpffffffT',
    'TffffffffZZZpffZZZZZZZZpZZZZZZZZZZZZpZZZZZfT',
    'TffZZZZZfZZZpffZZZZZZZZpZZZZZZZZZZZZpZZZZZfT',
    'TffZZZZZfZZZpffZZZZZZZZpZZZZZZZZZZZZpZZZZZfT',
    'TffZZZZZffffpffZZZZZZZZpffffffffffffpffffffT',
    'TffZZZZZffffpffZZZZZZZZpffZZZfffffffpfZZZffT',
    'TfffffffffffpffZZZZZZZZpffZZZfffffffpfZZZffT',
    'TfffffffffffpffZZZZZZZZppppppppppppppffffffT',
    'TfffffffffffpffZZZZZZZZpffffffffffffpffffffT',
    'TppppppppppppppZZZZZZZZpfffffZZZZZZfpZZZZZZT',
    'TfffffffffffpffffffffffpfffffZZZZZZfpZZZZZZT',
    'TffZZZZZZZZZpffffffffffpfffffZZZZZZfpZZZZZZT',
    'TffZZZZZZZZZpffffffffffpZZZffZZZZZZfpffffffT',
    'TffZZZZZZZZZpffffZZZfffpZZZffZZZZZZfpffffffT',
    'TfffffffffffpffffZZZfffpZZZfffffffffpZZZZZZT',
    'TffZZZZZZZZZpZZffZZZfffpZZZfffffffffpZZZZZZT',
    'TffZZZZZZZZZpZZffffffffpZZZfffffffffpZZZZZZT',
    'TppppppppppppppppppppppppppppppppppppppppppT',
    'TffffffffffffffffffffffffffffffffffffffffffT',
    '~wwwwwwwwwwwwwwwwwww~b~wwwwwwwwwwwwwwwwwwww~',
    '~~~~~~~~~~~~~~~~~~~~~b~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~b~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~b~~~~~~~~~~~~~~~~~~~~~~',
    '~wwwwwwwwwwwwwwwwwww~b~wwwwwwwwwwwwwwwwwwww~',
    'TppppppppppppppppppppppppppppppppppppppppppT',
    'T,.Z..,..T.,Z...,....p....,....,.T..Z....T.T',
    'T.,..T.,....,.T..Z...p,..Z.,T..Z,....,T...,T',
    'T..,....,....,....,..p.,....,....,....,.Z..T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [2, 19],
  structures: [
    { kind: 'ponte_vecchio', x: 20, z: 20, w: 3, d: 5 },
    { kind: 'duomo', x: 15, z: 1, w: 8, d: 10 },
    { kind: 'baptisterio', x: 17, z: 14, w: 3, d: 3 },
    { kind: 'taller_leonardo', x: 3, z: 3, w: 5, d: 4 },
    { kind: 'palazzo_vecchio', x: 29, z: 10, w: 6, d: 5 },
    { kind: 'casa_florencia', x: 9, z: 2, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 24, z: 2, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 27, z: 2, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 30, z: 2, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 33, z: 2, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 36, z: 2, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 39, z: 2, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 3, z: 12, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 6, z: 12, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 9, z: 12, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 3, z: 16, w: 3, d: 2 },
    { kind: 'casa_florencia', x: 6, z: 16, w: 3, d: 2 },
    { kind: 'casa_florencia', x: 9, z: 16, w: 3, d: 2 },
    { kind: 'casa_florencia', x: 12, z: 16, w: 3, d: 2 },
    { kind: 'casa_florencia', x: 24, z: 13, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 24, z: 16, w: 3, d: 2 },
    { kind: 'casa_florencia', x: 37, z: 10, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 40, z: 10, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 37, z: 15, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 40, z: 15, w: 3, d: 3 },
    { kind: 'casa_florencia', x: 26, z: 6, w: 3, d: 2 },
    { kind: 'casa_florencia', x: 38, z: 6, w: 3, d: 2 },
    { kind: 'cipres', x: 3, z: 26, w: 1, d: 1, h: 4.5 },
    { kind: 'cipres', x: 12, z: 26, w: 1, d: 1, h: 5 },
    { kind: 'cipres', x: 17, z: 27, w: 1, d: 1, h: 4 },
    { kind: 'cipres', x: 25, z: 27, w: 1, d: 1, h: 4.5 },
    { kind: 'cipres', x: 31, z: 27, w: 1, d: 1, h: 5 },
    { kind: 'cipres', x: 36, z: 26, w: 1, d: 1, h: 4 },
    { kind: 'cipres', x: 40, z: 28, w: 1, d: 1, h: 4.5 },
  ],
  theme: {
    sky: '#b8d0e8', fog: '#e0d8c8', fogDensity: 0.011, ambient: '#d0c0a0', sun: '#fff0d0',
    tiles: { '.': '#a8b060', ',': '#b8bc6a', p: '#c8b08a', f: '#c8b898', w: '#7aa8a0', '~': '#5a8a8a', b: '#c8b088', m: '#8a7a62' },
    props: { tree: '#6a8a4a', trunk: '#6a5a4a', rock: '#a89878', building: '#e0c898', roof: '#b85a32' },
  },
  places: [
    { id: 'taller', name: 'El taller de Leonardo', text: 'Una logia con arcos. Huele a aceite de linaza y a papel. Del techo cuelga una máquina con alas.', x: 6, z: 8, r: 4 },
    { id: 'duomo', name: 'La plaza del Duomo', text: 'La cúpula roja de Brunelleschi tapa medio cielo. Frente a ella, el baptisterio octogonal.', x: 18, z: 13, r: 5 },
    { id: 'signoria', name: 'La Plaza de la Señoría', text: 'El Palazzo Vecchio, con su torre. Aquí se reúne el gobierno de la república de Florencia.', x: 31, z: 17, r: 5 },
    { id: 'arno', name: 'El Ponte Vecchio', text: 'El puente viejo sobre el Arno, con tiendas a los dos lados. Huele a carnicería.', x: 21, z: 22, r: 3 },
    { id: 'oltrarno', name: 'Al otro lado del Arno', text: 'Huertos, olivos y cipreses. Desde aquí se ve toda la ciudad.', x: 21, z: 27, r: 6 },
  ],
  wanderers: [
    { unit: 'salai', lines: ['El maestro empieza diez cosas y termina una. Pero esa una… ¡ay, esa una!', 'Me dice que anote lo que veo. Yo anoto lo que como. También es ciencia, ¿no?', 'Desde que bajó la luz morada, los bocetos del maestro se escapan del cuaderno. ¡Uno me tiró un trazo!'] },
    { unit: 'carnicero_ponte', lines: ['¿Que el puente huele? ¡Es un puente de carniceros, joven! Los restos van al Arno.', 'El pintor ese, el de la barba, compró una vez un pájaro en jaula solo para soltarlo. ¡Pagó y lo soltó!', 'Anoche vi una tortuga de madera con cañones cruzando el puente. Y no, no había tomado vino.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_leonardo', x: 6, z: 8, unit: 'leonardo_1503', facing: 0,
      talks: [
        { if: { notFlag: 'leonardo_hablo' }, lines: [
          { who: 'leonardo_1503', text: 'Quieto. No te muevas… Mira cómo te cae la luz en la cara: clara de un lado, y del otro se pierde en sombra, sin borde. Eso es lo que quiero pintar.' },
          { who: 'yo', text: '¿Usted es Leonardo da Vinci?' },
          { who: 'leonardo_1503', text: 'El mismo, de Vinci, ese pueblito de allá. Y tú vienes de muy lejos: se te nota en los zapatos.' },
          { who: 'leonardo_1503', text: 'La Entropía me quiere robar la profundidad del mundo. Mis bocetos se despegan del papel, mis máquinas caminan solas, y las líneas de mi cuadro ya no se juntan donde deben. Todo se vuelve chato.' },
          { who: 'leonardo_1503', text: 'Toma: así corre una línea hacia su punto de fuga. Y ayúdame con tres pruebas: las proporciones, el sfumato y mi cuaderno.' },
        ], actions: [{ learn: 'carta_punto_fuga' }, { codex: 'concepto:perspectiva' }, { codex: 'celebre:davinci' }, { flag: 'leonardo_hablo' }, { toast: 'Nueva carta: Punto de fuga (traza la línea)' }] },
        { if: { all: [{ flag: 'davinci_libre' }, { notFlag: 'leonardo_final' }] }, lines: [
          { who: 'leonardo_1503', text: 'La ciudad vuelve a tener fondo, y las sombras vuelven a su lugar.' },
          { who: 'leonardo_1503', text: 'La batalla del Palazzo… no sé si la terminaré. Y el retrato de la señora Lisa lo voy a seguir retocando años. Una obra nunca se termina: se abandona.' },
          { who: 'leonardo_1503', text: 'Toma este espejito: con él se leen mis notas. Y lleva siempre un cuaderno.' },
        ], actions: [{ give: 'espejo_leonardo' }, { give: 'schiacciata', qty: 2 }, { codex: 'concepto:vida_leonardo' }, { codex: 'lugar:palazzo_vecchio' }, { flag: 'leonardo_final' }] },
        { if: { all: [{ flagsCount: ['exp_proporciones', 'exp_sfumato', 'exp_cuaderno'], min: 3 }, { notFlag: 'exp_perspectiva' }] }, lines: [
          { who: 'leonardo_1503', text: 'Medida, luz y observación. Ahora falta la profundidad.' },
          { who: 'leonardo_1503', text: 'Ve frente al baptisterio, donde Brunelleschi hizo su experimento. Dejé ahí mis bocetos: hay que rehacerles la perspectiva.' },
        ] },
        { if: { flag: 'exp_perspectiva' }, lines: [{ who: 'leonardo_1503', text: 'El eco entró al Palazzo Vecchio, al salón de mi batalla. Si sube a la máquina voladora, no te quedes donde cae su sombra. Y cuando se lance en picada, muévete.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'leonardo_1503', text: 'Siéntate. Mientras descansas, mira cómo se mueve el agua del Arno: nunca dibuja dos veces el mismo remolino.' }], actions: [{ heal: true }, { toast: 'Leonardo te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_lisa', x: 4, z: 8, unit: 'lisa_gherardini', facing: 0,
      talks: [
        { if: { notFlag: 'lisa_hablo' }, lines: [
          { who: 'lisa_gherardini', text: 'Buenos días. Estoy posando para el maestro… o lo estaba, hasta que sus bocetos salieron corriendo.' },
          { who: 'lisa_gherardini', text: 'Me pide que no sonría tanto. «Apenas», dice. Que la sonrisa se tiene que perder en la sombra.' },
        ], actions: [{ flag: 'lisa_hablo' }, { codex: 'lugar:duomo_florencia' }] },
        { lines: [{ who: 'lisa_gherardini', text: 'Tome, un pedazo de schiacciata. Posar da hambre.' }], actions: [{ heal: true }, { toast: 'Lisa te cura' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_proporciones', x: 9, z: 8, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_proporciones' }, lines: [{ who: 'narrador', text: 'Un dibujo grande: un hombre con los brazos abiertos, dentro de un círculo y un cuadrado. Al lado, una regla y una cuerda con nudos. Una nota escrita al revés: «sarim sartneim ediM».' }],
          actions: [{ reto: { concepts: ['proporciones'], count: 2, pass: 2, title: 'Las proporciones' }, onPass: [{ flag: 'exp_proporciones' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'Las medidas no cuadran. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Tan ancho como alto, y ocho cabezas. Así mide el hombre de Vitruvio.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_sfumato', x: 30, z: 26, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_sfumato' }, lines: [{ who: 'narrador', text: 'Una silla frente al paisaje del Arno, con un velo tendido para suavizar la luz. Las colinas, a lo lejos, se ven azuladas.' }],
          actions: [{ reto: { concepts: ['sfumato_luz'], count: 2, pass: 2, title: 'El sfumato' }, onPass: [{ flag: 'exp_sfumato' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'Se marcó un borde. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La luz pasa por el velo y se vuelve humo. Sin bordes.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_cuaderno', x: 26, z: 19, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_cuaderno' }, lines: [{ who: 'narrador', text: 'Un cuaderno abierto en el borde del río, con dibujos de remolinos de agua y alas de pájaro. La letra está al revés.' }],
          actions: [{ reto: { concepts: ['cuaderno_leonardo'], count: 2, pass: 2, title: 'El cuaderno' }, onPass: [{ flag: 'exp_cuaderno' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'La letra se te dio vuelta. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Un vencejo pasa rozando el agua. Alguien ya lo dibujó.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_perspectiva', x: 16, z: 15, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_proporciones', 'exp_sfumato', 'exp_cuaderno'], min: 3 }, { notFlag: 'exp_perspectiva' }] },
          lines: [{ who: 'narrador', text: 'Un atril frente al baptisterio, con los bocetos de Leonardo. La Entropía les borró la profundidad: líneas sueltas, figuras de cualquier tamaño, sombras al revés. Para entrar al Palazzo Vecchio, hay que rehacerlos.' }],
          actions: [{ minijuego: { tipo: 'perspectiva', concepts: ['perspectiva', 'sfumato_luz'], title: 'Los bocetos de Leonardo' },
            onWin: [{ flag: 'exp_perspectiva' }, { give: 'schiacciata' }, { toast: '¡La ciudad vuelve a tener fondo! El Palazzo Vecchio se abre' }], onLose: [{ toast: 'Las líneas que se alejan se juntan en un punto del horizonte. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_perspectiva' }, lines: [{ who: 'narrador', text: 'Los bocetos. ¿Rehacer otro?' }],
          actions: [{ minijuego: { tipo: 'perspectiva', concepts: ['perspectiva', 'sfumato_luz'], title: 'Otro boceto' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Un atril vacío frente al baptisterio. Leonardo quiere primero sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_oltrarno', x: 42, z: 26, items: [{ id: 'schiacciata', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_oltrarno' },
    { kind: 'chest', id: 'cofre_lungarno', x: 19, z: 28, items: [{ id: 'schiacciata' }], coins: 20 },
    { kind: 'enemy', id: 'bocetos_taller', x: 10, z: 6, group: ['boceto_vivo', 'boceto_vivo'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'bocetos_duomo', x: 26, z: 11, group: ['boceto_vivo', 'boceto_vivo', 'boceto_vivo'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'carros_signoria', x: 30, z: 17, group: ['carro_blindado', 'boceto_vivo'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'carros_oltrarno', x: 35, z: 27, group: ['carro_blindado', 'carro_blindado'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_lungarno', x: 38, z: 19, group: ['boceto_vivo', 'carro_blindado', 'boceto_vivo'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_oltrarno', x: 8, z: 27, group: ['carro_blindado', 'boceto_vivo', 'boceto_vivo'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'puerta_palazzo', x: 32, z: 15, zone: 'salon_quinientos', to: [10, 17], label: 'Entrar al Palazzo Vecchio',
      lockedUnless: { flag: 'exp_perspectiva' }, locked: 'Los guardias de la Señoría no te dejan pasar. Leonardo dijo que primero hicieras sus pruebas.',
    },
    { kind: 'exit', id: 'salida_archivo_le', x: 1, z: 19, field: 'archivo', zone: 'vestibulo', to: [12, 12], label: 'Volver al Archivo' },
  ],
};

// ----- El Salón de los Quinientos (arena): el gran salón del Palazzo Vecchio, con el muro de la Batalla de Anghiari
// a medio pintar al fondo y bancas de madera a los costados -----
const salon: MapDef = {
  id: 'salon_quinientos', name: 'El Salón de los Quinientos', music: 'combate',
  rows: [
    '#####################',
    '#fffffZZZZZZZZZfffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#ZZfffffffffffffffZZ#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#ZZfffffffffffffffZZ#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#ZZfffffffffffffffZZ#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#####################',
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'mural_anghiari', x: 6, z: 1, w: 9, d: 1 },
    { kind: 'banca', x: 1, z: 5, w: 2, d: 1 },
    { kind: 'banca', x: 18, z: 5, w: 2, d: 1 },
    { kind: 'banca', x: 1, z: 9, w: 2, d: 1 },
    { kind: 'banca', x: 18, z: 9, w: 2, d: 1 },
    { kind: 'banca', x: 1, z: 13, w: 2, d: 1 },
    { kind: 'banca', x: 18, z: 13, w: 2, d: 1 },
  ],
  theme: {
    sky: '#2a2420', fog: '#4a3a2a', fogDensity: 0.014, ambient: '#d0b890', sun: '#ffe8c0',
    tiles: { f: '#b8784a', '#': '#e0d4b8', Z: '#b8784a' },
    props: { tree: '#6a8a4a', trunk: '#6a5a4a', rock: '#a89878', building: '#e0d4b8', roof: '#8a6a4a' },
  },
  places: [{ id: 'salon', name: 'El Salón del Gran Consejo', text: 'Un salón enorme, con piso de ladrillo. En el muro del fondo, jinetes y caballos a medio pintar pelean por un estandarte.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_leonardo', x: 10, z: 7, group: ['eco_leonardo_1503'], level: 5, boss: true,
      intro: [
        { who: 'eco_leonardo_1503', text: '¿Para qué el fondo, la sombra, el punto de fuga? Que todo quede chato, a medias. Nada se termina, nada se entiende.' },
        { who: 'yo', text: 'Leonardo no termina las cosas porque siempre quiere entender más. Eso no es lo mismo que rendirse.' },
        { who: 'eco_leonardo_1503', text: '¡Entonces que nadie entienda nada! ¡Que mis máquinas vuelen solo para mí!' },
        { who: 'leonardo_1503', text: '(Desde la puerta) ¡Si sube a la máquina voladora, mira su sombra en el piso: cae donde va a caer él! ¡Y aléjate cuando se lance en picada!' },
      ],
      onWin: [{ flag: 'davinci_libre' }, { celebre: 'davinci' }, { fichas: 2 }, { toast: '¡El eco se calma: Leonardo queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_leonardo_libre', x: 10, z: 11, unit: 'c_davinci', if: { flag: 'davinci_libre' },
      talks: [
        { if: { notFlag: 'leonardo_libre_hablo' }, lines: [
          { who: 'c_davinci', text: 'Gracias. La Entropía quería un mundo sin fondo y sin sombras, y ideas que nadie termina de mirar.' },
          { who: 'c_davinci', text: 'Mira bien, pregunta por qué y anótalo todo. Todo está conectado con todo: el agua con el pelo, el pájaro con la máquina, la luz con la sonrisa.' },
          { who: 'c_davinci', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'leonardo_libre_hablo' }] },
        { lines: [{ who: 'c_davinci', text: 'El aprendizaje nunca cansa a la mente.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_salon_le', x: 10, z: 19, zone: 'florencia', to: [32, 16], label: 'Volver a Florencia', lockedUnless: { flag: 'davinci_libre' }, locked: 'Un carro blindado tapa la puerta: no te deja salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'arte_leonardo', name: 'Arte: la profundidad del mundo', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz color sanguina hacia Florencia, 1503', done: { flag: 'zona:florencia' }, target: 'portal_leonardo', zone: 'vestibulo' },
      { text: 'Encuentra a Leonardo frente a su taller', done: { flag: 'leonardo_hablo' }, target: 'npc_leonardo', zone: 'florencia' },
      { text: 'Haz las tres pruebas: las proporciones, el sfumato y el cuaderno', done: { flagsCount: ['exp_proporciones', 'exp_sfumato', 'exp_cuaderno'], min: 3 } },
      { text: 'Rehaz los bocetos frente al baptisterio', done: { flag: 'exp_perspectiva' }, target: 'mesa_perspectiva', zone: 'florencia' },
      { text: 'Vence al eco de Leonardo en el Palazzo Vecchio', done: { flag: 'davinci_libre' }, target: 'puerta_palazzo', zone: 'florencia' },
      { text: 'Habla con Leonardo, ya libre', done: { flag: 'leonardo_libre_hablo' }, target: 'npc_leonardo_libre', zone: 'salon_quinientos' },
      { text: 'Vuelve con Leonardo a su taller', done: { flag: 'leonardo_final' }, target: 'npc_leonardo', zone: 'florencia' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_leonardo' }, { toast: 'Época completa: Florencia, 1503. Leonardo se une a tus célebres.' }],
  },
  {
    id: 'oltrarno_escondido', name: 'Lo que se ve desde la otra orilla', startIf: { flag: 'leonardo_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido en la esquina este, al otro lado del Arno', done: { flag: 'secreto_oltrarno' } }],
    reward: [{ coins: 20 }],
  },
];

export const LEONARDO = { units, abilities, items, maps: [florencia, salon], concepts, challenges, celebrities: [], landmarks, quests };
