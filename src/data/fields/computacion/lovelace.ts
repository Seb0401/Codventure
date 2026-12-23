// Computación, época 1: Londres, verano de 1843. Ada Lovelace tiene 27 años, es condesa de Lovelace, madre de tres
// hijos, y pasa las noches escribiendo las notas de su traducción del artículo de Luigi Menabrea sobre la Máquina
// Analítica de Charles Babbage: una calculadora de engranajes que nunca se construyó, con un Almacén (la memoria), un
// Molino (donde se hacen las cuentas) y tarjetas perforadas como las del telar de Jacquard. Sus notas son el triple de
// largas que el artículo; en la última, la Nota G, arma con las tarjetas el cálculo de los números de Bernoulli: el
// primer programa publicado. Y ve más lejos que Babbage: la máquina podría trabajar con cualquier símbolo, hasta con
// música. La Entropía soltó al eco de Ada, que quedó atrapado en un ciclo: «Mi programa no termina. Nunca». Tres pruebas
// (la máquina, el telar y la ciencia poética), el minijuego La máquina analítica y el eco en el taller de Babbage, donde
// se transforma en el telar sin fin e invoca la máquina analítica. Rigor: escolar. Licencias: Londres se junta en un
// solo mapa (la casa de Babbage en Marylebone, la plaza frente a la casa de Ada, los tejedores de Spitalfields, Covent
// Garden y el Támesis); Augustus De Morgan, que le enseñó cálculo por cartas, pasea por la calle.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import type { MaquinaDef } from '../../../game/maquina';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Ada)
  { id: 'carta_tarjetas', name: 'Tarjetas perforadas', icon: 'triple', field: 'computacion', description: 'Un grupo de tarjetas que se repite: el mismo disparo, tres veces seguidas. En el QTE, pon las tarjetas en orden.', element: 'ingenio', kind: 'attack', shape: 'single', range: 5, power: 3, hits: 3, cost: 3, cooldown: 2, fx: 'bolt', qte: 'secuencia', color: '#8a8aff', concept: 'ciclos' },
  // Enemigos
  { id: 'agujero_de_mas', name: 'Agujero de más', field: 'computacion', description: 'Una tarjeta con un agujero donde no va: la orden sale torcida y marea.', element: 'ingenio', kind: 'attack', shape: 'single', range: 5, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#efe4c8', status: [{ id: 'confundido', turns: 1, chance: 0.2 }] },
  { id: 'cifra_errada', name: 'Cifra errada', field: 'computacion', description: 'Las ruedas giran de golpe y lanzan números equivocados alrededor.', element: 'caos', kind: 'attack', shape: 'area', range: 2, area: 1.2, power: 5, cost: 1, cooldown: 2, fx: 'blast', color: '#c8a050', status: [{ id: 'ralentizado', turns: 1, chance: 0.2 }] },
  { id: 'ciclo_eterno', name: 'Ciclo eterno', field: 'computacion', description: 'Una orden que se repite sin parar: un golpe que no termina.', element: 'caos', kind: 'attack', shape: 'single', range: 2, power: 7, cost: 1, cooldown: 1, fx: 'slash', color: '#6a2a9a', status: [{ id: 'aturdido', turns: 1, chance: 0.2 }] },
];

const items: ItemDef[] = [
  { id: 'carta_babbage', name: 'La carta de Babbage', field: 'computacion', kind: 'reliquia', rarity: 'historico', color: '#e8dcc0', perks: { crit: 0.05, energy: 0.05 },
    description: 'Una carta de Babbage a Ada, de 1843, sobre las notas. La llama «la Encantadora de los Números».',
    lore: 'Ada y Babbage se escribieron decenas de cartas mientras ella preparaba las notas: él le mandaba datos y ella le discutía, le corregía y no le dejaba cambiar ni una coma sin preguntarle. Babbage la admiraba. Las cartas se guardan todavía, y muestran que las ideas de la Nota G eran de los dos, pero la idea de que la máquina podía ir más allá de los números era de ella.' },
  { id: 'te_bollos', name: 'Té con bollos', field: 'computacion', kind: 'consumible', description: 'Una taza de té con leche y un bollo con pasas. Recupera 25 de vida.', heal: 25, color: '#c8905a' },
];

const ADA_MODEL: UnitDef['model'] = { skin: '#f0c8a8', body: '#2a3a6a', legs: '#2a3a6a', accent: '#e8e0d0', hair: { style: 'ringlets', color: '#2a1a12' }, top: 'dress', accessories: ['earrings'], mouth: 'smile', lashes: true, gear: { main: { shape: 'quill', color: '#f4f0e8' } } };

const units: UnitDef[] = [
  {
    id: 'lovelace_1843', name: 'Ada Lovelace', title: 'Condesa de Lovelace, 27 años', field: 'computacion',
    model: ADA_MODEL,
    stats: { hp: 26, atk: 5, def: 4, mov: 3, spd: 5, energy: 7 }, element: 'ingenio', abilities: [],
    bio: 'Hija del poeta Lord Byron, a quien nunca conoció, y de Annabella Milbanke, que la hizo estudiar matemáticas desde chica. Conoció a Babbage a los diecisiete años y quedó fascinada con su máquina. Ahora escribe las notas que la harán famosa.',
  },
  {
    id: 'babbage_1843', name: 'Charles Babbage', title: 'Matemático e inventor, 51 años', field: 'computacion',
    model: { skin: '#f0c8a8', body: '#2a2a32', legs: '#3a3a42', accent: '#4a3a30', hair: { style: 'receding', color: '#a8a098' }, top: 'coat', accessories: ['sideburns', 'cravat'], accessoryColor: '#16161c', build: 'broad', mouth: 'smile', brow: 'thick', gear: { main: { shape: 'gear', color: '#c8a050' } } },
    stats: { hp: 26, atk: 4, def: 5, mov: 2, spd: 3, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Diseñó la Máquina Diferencial, para calcular tablas sin errores, y después la Analítica, que podía hacer cualquier cuenta siguiendo tarjetas. El gobierno le dejó de dar dinero y ninguna de las dos se terminó. Los sábados recibe en su casa a lo mejor de Londres y les muestra un trozo de su máquina.',
  },
  {
    id: 'de_morgan', name: 'Augustus De Morgan', title: 'Profesor de matemáticas', field: 'computacion',
    model: { skin: '#f0c8a8', body: '#3a3028', legs: '#2a2a2a', accent: '#e8e0d0', hair: { style: 'messy', color: '#5a4a3a' }, top: 'coat', accessories: ['sideburns', 'cravat'], accessoryColor: '#16161c', mouth: 'smile', gear: { main: { shape: 'chalk', color: '#f0f0f0' } } },
    stats: { hp: 22, atk: 3, def: 3, mov: 3, spd: 4, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Profesor en el University College de Londres. Le enseñó cálculo a Ada por cartas, y dijo que ella pensaba con una fuerza que pocos tenían. Estudia la lógica: las reglas de «y», «o» y «no» llevan su nombre.',
  },
  {
    id: 'tejedor_spitalfields', name: 'Tejedor de Spitalfields', title: 'Teje seda con tarjetas', field: 'computacion',
    model: { skin: '#e0b090', body: '#6a5a4a', legs: '#3a3028', accent: '#8a2a4a', hair: { style: 'flat', color: '#3a2a1a' }, top: 'vest', accessories: ['cap'], accessoryColor: '#3a3028', mouth: 'smile', boots: '#2a1a12' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Su abuelo llegó de Francia y tejía a mano. Él teje en un telar de Jacquard: las tarjetas perforadas dicen qué hilos suben en cada pasada, y el dibujo sale solo.',
  },
  {
    id: 'cajista', name: 'Cajista de la imprenta', title: 'Compone las notas letra por letra', field: 'computacion',
    model: { skin: '#e8b898', body: '#e8e0d0', legs: '#3a3a42', accent: '#3a3a42', hair: { style: 'sidepart', color: '#5a3a1a' }, top: 'vest', accessories: ['glasses'], mouth: 'serious', build: 'slim' },
    stats: { hp: 18, atk: 3, def: 2, mov: 3, spd: 5, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Trabaja en la imprenta de Richard Taylor, que publica las memorias científicas. Le tocó componer las notas de la condesa: tablas llenas de V, de signos y de números.',
  },
  {
    id: 'florista', name: 'Florista de Covent Garden', title: 'Vende violetas', field: 'computacion',
    model: { skin: '#f0c0a0', body: '#8a5a7a', legs: '#4a3a4a', accent: '#e8d8f0', hair: { style: 'bun', color: '#6a3a1a' }, top: 'dress', accessories: ['headscarf'], accessoryColor: '#e8d8c8', lashes: true, mouth: 'smile' },
    stats: { hp: 18, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Compra flores de madrugada en el mercado de Covent Garden y las vende en ramitos por las calles.',
  },
  {
    id: 'tarjeta_perforada', name: 'Tarjeta loca', title: 'Tiene un agujero de más', field: 'computacion',
    model: { shape: 'monster', monster: 'tarjeta_perforada', skin: '#efe4c8', body: '#efe4c8', accent: '#a8946a', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 14, atk: 6, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.0 }, abilities: ['agujero_de_mas'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'te_bollos', chance: 0.2 }],
    bio: 'Una tarjeta de cartón de un telar, con los agujeros en fila. La Entropía le abrió agujeros donde no van, y ahora da órdenes equivocadas.',
    lesson: 'En el telar de Jacquard, cada tarjeta es una pasada: donde hay agujero, una aguja pasa y levanta su hilo; donde no, el hilo se queda abajo. Una cadena de tarjetas es el dibujo entero. Babbage tomó la idea: en su máquina, las tarjetas dicen qué cuenta hacer y con qué números. Un agujero mal hecho cambia todo el resultado.',
  },
  {
    id: 'rueda_cifras', name: 'Rueda de cifras', title: 'Gira sin parar', field: 'computacion',
    model: { shape: 'monster', monster: 'rueda_cifras', skin: '#c8a050', body: '#c8a050', accent: '#8a6a30', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 20, atk: 5, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.8, fisico: 1.3 }, abilities: ['cifra_errada'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Una columna de ruedas de bronce de la máquina diferencial, con las cifras del 0 al 9 grabadas. La Entropía la hizo girar sola, y cada vuelta escupe un número equivocado.',
    lesson: 'En las máquinas de Babbage, cada número se guarda en una columna de ruedas: una rueda por cifra, cada una con diez posiciones del 0 al 9. Cuando una rueda pasa del 9 al 0, empuja a la de arriba: es el «me llevo uno». Así, la Máquina Analítica guardaba mil números de cincuenta cifras en su Almacén: su memoria.',
  },
  {
    id: 'eco_lovelace_1843', name: 'El eco de Lovelace', title: 'Mi programa no termina', field: 'computacion',
    model: { ...ADA_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'quill', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 76, atk: 7, def: 5, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { ingenio: 1.2, caos: 0.5 }, abilities: ['ciclo_eterno', 'cifra_errada', 'agujero_de_mas'],
    special: { name: 'Otra vuelta', shout: '¡Otra vez! ¡Y otra! ¡Y otra!', color: '#6a2a9a', every: 13, steps: [
      { kind: 'summon', ids: ['tarjeta_perforada'] }, { kind: 'zones', at: 0.4, pattern: 'lineas', power: 5, color: '#6a2a9a' } ] },
    boss: true, xp: 120, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El telar sin fin', text: 'El eco abre los brazos y el taller cruje: un telar enorme, de madera negra, se arma solo. Su cadena de tarjetas sale por arriba, da la vuelta y vuelve a entrar, sin final, y teje una tela violeta que no termina nunca.', minijuego: 'maquina',
        arena: { sky: '#2a2030', fog: '#3a3040', light: '#ffd8a0' },
        model: { shape: 'monster', monster: 'telar_sin_fin', skin: '#4a3424', body: '#4a3424', accent: '#efe4c8', eyes: '#c23cff', scale: 1.15 },
        summon: ['tarjeta_perforada', 'rueda_cifras'] },
      { atHp: 0.3, name: 'La máquina analítica', text: 'La cadena se corta. Las tarjetas caen en orden, una tras otra, y del suelo sube la máquina que nadie construyó: columnas de ruedas, el Molino, el Almacén, todo girando a la vez.', haste: 1.15, special: INVOCACIONES.lovelace,
        hazard: { name: 'Lluvia de tarjetas', every: 4, count: 3, power: 5, color: '#efe4c8', status: [{ id: 'confundido', turns: 1, chance: 0.25 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Ada. Quedó atrapada en el ciclo de la Nota G, repitiéndolo sin la condición que lo hace terminar, y se olvidó de lo que la hizo grande: que la máquina sirve para lo que tú imagines.',
    lesson: 'Un ciclo necesita saber cuándo parar: cuántas vueltas, o hasta qué condición. Ada lo dejó escrito en la Nota G, donde un grupo de tarjetas se repite para cada número de Bernoulli. Sin esa cuenta, el programa no termina nunca: es el bucle infinito.',
    exam: ['ciclos', 'vida_lovelace'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'maquina_analitica', field: 'computacion', name: 'La Máquina Analítica', topic: 'lovelace',
    summary: 'Charles Babbage diseñó desde 1834 una máquina de engranajes, movida a vapor, que podía hacer cualquier cuenta siguiendo un programa. Tenía las mismas partes que una computadora: el Almacén, para guardar mil números (la memoria); el Molino, donde se sumaba, restaba, multiplicaba y dividía (el procesador); tarjetas perforadas para darle las órdenes y los datos (la entrada) y una impresora (la salida). Además podía elegir qué hacer según un resultado. Nunca se construyó: era carísima y muy difícil de fabricar. Antes había diseñado la Máquina Diferencial, que solo hacía tablas.',
    example: ['En 1991 el Museo de Ciencias de Londres construyó una Máquina Diferencial con los planos de Babbage: funcionó.', 'La primera computadora electrónica llegó casi cien años después.'] },
  { id: 'telar_jacquard', field: 'computacion', name: 'El telar de Jacquard', topic: 'lovelace',
    summary: 'En 1804, el francés Joseph-Marie Jacquard hizo un telar que tejía dibujos solo, siguiendo una cadena de tarjetas perforadas. Cada tarjeta es una pasada del hilo: donde hay agujero, una aguja levanta su hilo; donde no hay, el hilo queda abajo. Cambiando las tarjetas, el mismo telar teje otro dibujo: el telar es la máquina y las tarjetas son el programa. Babbage tomó esa idea para su Máquina Analítica. En Londres, los tejedores de seda del barrio de Spitalfields usaban telares de Jacquard.',
    example: ['Babbage tenía un retrato de Jacquard tejido en seda con unas 24 000 tarjetas: parecía un grabado.', 'Ada escribió que la máquina «teje patrones algebraicos como el telar de Jacquard teje flores y hojas».'] },
  { id: 'ciencia_poetica', field: 'computacion', name: 'La ciencia poética', topic: 'lovelace',
    summary: 'Babbage pensaba su máquina para hacer cuentas. Ada vio más: si la máquina maneja símbolos que siguen reglas, podría trabajar con cualquier cosa que se escriba con símbolos, no solo números. Escribió que podría componer música, si se le daban las reglas de la armonía. Esa es la idea de la computadora de hoy, que maneja textos, imágenes y sonidos. Pero también escribió que la máquina no inventa nada por sí sola: solo hace lo que le ordenamos. Cien años después, Alan Turing discutió esa idea y la llamó «la objeción de Lady Lovelace». Ada llamaba a su manera de pensar «ciencia poética»: imaginar y calcular a la vez.',
    example: ['Una computadora guarda una canción como una lista de números.', 'Turing escribió sobre ella en 1950, en su artículo sobre si las máquinas pueden pensar.'] },
  { id: 'almacen_tarjetas', field: 'computacion', name: 'El Almacén y las tarjetas', topic: 'lovelace',
    summary: 'En la Máquina Analítica, cada número vive en una variable del Almacén: V1, V2, V3… Una tarjeta de operación dice qué cuenta hacer, con qué dos variables y dónde guardar el resultado: «V1 × V2 → V3» multiplica lo que hay en V1 por lo que hay en V2 y lo guarda en V3. Lo que había antes en V3 se borra. Las tarjetas se siguen en orden, una por una. Es lo mismo que hoy escribimos «v3 = v1 * v2»: una asignación.',
    example: ['Si V1 = 3 y V2 = 4, la tarjeta V1 + V2 → V1 deja V1 = 7: el 3 se perdió.', 'Seguir un programa a mano, anotando cada variable, se llama hacer una traza.'] },
  { id: 'nota_g_programa', field: 'computacion', name: 'La Nota G', topic: 'lovelace',
    summary: 'La última nota de Ada, la G, explica paso a paso cómo la máquina calcularía los números de Bernoulli, unos números difíciles que aparecen en muchas fórmulas. Es una tabla con cada tarjeta: la operación, las variables que usa y dónde guarda el resultado, y cómo cambia el Almacén en cada paso. Por eso se la considera el primer programa de computadora publicado. Para que un programa dé lo que queremos, cada tarjeta tiene que estar en su lugar y con las variables en el orden correcto: V1 ÷ V2 no es lo mismo que V2 ÷ V1.',
    example: ['En la tabla de la Nota G hay una operación con dos variables cambiadas de lugar: uno de los primeros errores en un programa.', 'Las notas se publicaron en 1843 firmadas solo con las iniciales A. A. L.'] },
  { id: 'ciclos', field: 'computacion', name: 'Los ciclos', topic: 'lovelace', ability: 'carta_tarjetas',
    summary: 'Ada vio que en la Nota G un mismo grupo de tarjetas se usaba varias veces seguidas, cambiando solo los números. En vez de escribir las tarjetas otra vez, la máquina podía volver atrás y repetirlas: un ciclo. Hoy lo llamamos bucle (for, while). Un ciclo necesita saber cuántas veces repetir, o hasta cuándo; si no, no termina nunca. Para seguir un ciclo a mano, se anota cómo queda cada variable al final de cada vuelta.',
    example: ['Sumar V2 a V1 cuatro veces es multiplicar por cuatro.', 'Un ciclo que duplica un número cinco veces lo multiplica por 32.'] },
  { id: 'vida_lovelace', field: 'computacion', name: 'Ada Lovelace', topic: 'lovelace',
    summary: 'Augusta Ada Byron nació en Londres en 1815, hija del poeta Lord Byron, que dejó Inglaterra cuando ella era bebé y murió cuando tenía ocho años: nunca lo conoció. Su madre, Annabella Milbanke, la hizo estudiar matemáticas y ciencias. A los diecisiete conoció a Babbage y su máquina. Se casó con William King, que después fue conde de Lovelace, y tuvo tres hijos. En 1843 publicó la traducción del artículo de Menabrea con sus notas. Murió en 1852, a los 36 años, y la enterraron junto a su padre. Hoy se la recuerda como la primera programadora.',
    example: ['El lenguaje de programación Ada, de 1980, lleva su nombre.', 'El Día de Ada Lovelace, en octubre, celebra a las mujeres en la ciencia y la tecnología.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'computacion' } as ChallengeDef);
const mq = (x: MaquinaDef) => x;
const challenges: ChallengeDef[] = [
  // La Máquina Analítica
  r({ id: 'lo_ma_1', concept: 'maquina_analitica', kind: 'opcion', prompt: '¿Qué parte de la Máquina Analítica era como la memoria de una computadora?',
    options: ['El Almacén', 'El Molino', 'La impresora', 'La manivela'], answer: 0,
    explain: 'Guardaba los números en columnas de ruedas. El Molino hacía las cuentas.' }),
  r({ id: 'lo_ma_2', concept: 'maquina_analitica', kind: 'vf', prompt: 'Babbage terminó de construir la Máquina Analítica.', answer: false,
    explain: 'Falso: era carísima y muy difícil de fabricar. Solo quedaron planos y algunas piezas.' }),
  r({ id: 'lo_ma_3', concept: 'maquina_analitica', kind: 'opcion', prompt: '¿Cómo recibía la máquina sus órdenes?', level: 2,
    options: ['Con tarjetas perforadas', 'Por la voz', 'Con un teclado', 'Por cable'], answer: 0,
    explain: 'Como el telar de Jacquard: tarjetas para las operaciones, para las variables y para los números.' }),
  r({ id: 'lo_ma_4', concept: 'maquina_analitica', kind: 'opcion', prompt: '¿Qué hizo el Museo de Ciencias de Londres en 1991?', level: 3,
    options: ['Construyó una Máquina Diferencial con los planos de Babbage, y funcionó', 'Quemó los planos', 'Construyó una Máquina Analítica completa', 'Nada'], answer: 0,
    explain: 'Probó que los diseños de Babbage eran buenos: el problema era fabricarlos en 1840.' }),
  // El telar de Jacquard
  r({ id: 'lo_ja_1', concept: 'telar_jacquard', kind: 'opcion', prompt: 'En el telar de Jacquard, ¿qué hace un agujero en la tarjeta?',
    options: ['Deja pasar una aguja que levanta su hilo', 'Corta el hilo', 'Apaga el telar', 'Nada, es adorno'], answer: 0,
    explain: 'Donde hay agujero, el hilo sube; donde no, queda abajo. La cadena de tarjetas es el dibujo.' }),
  r({ id: 'lo_ja_2', concept: 'telar_jacquard', kind: 'vf', prompt: 'Con otras tarjetas, el mismo telar teje otro dibujo.', answer: true,
    explain: 'Verdadero: la máquina es la misma; cambia el programa.' }),
  r({ id: 'lo_ja_3', concept: 'telar_jacquard', kind: 'opcion', prompt: '¿Qué tomó Babbage del telar de Jacquard?', level: 2,
    options: ['La idea de dar órdenes con tarjetas perforadas', 'El vapor', 'La seda', 'Los colores'], answer: 0,
    explain: 'Ada lo dijo así: la máquina teje patrones algebraicos como el telar teje flores y hojas.' }),
  r({ id: 'lo_ja_4', concept: 'telar_jacquard', kind: 'ordenar', prompt: 'Ordena de lo más antiguo a lo más nuevo.', level: 3,
    steps: ['Telar de Jacquard', 'Babbage empieza la Máquina Analítica', 'Ada publica sus notas', 'Turing escribe sobre la objeción de Lovelace'],
    explain: '1804, 1834, 1843 y 1950.' }),
  // La ciencia poética
  r({ id: 'lo_cp_1', concept: 'ciencia_poetica', kind: 'opcion', prompt: '¿Qué vio Ada que Babbage no había dicho?',
    options: ['Que la máquina podría trabajar con cualquier símbolo, hasta con música', 'Que la máquina podía volar', 'Que la máquina no servía', 'Que había que hacerla de madera'], answer: 0,
    explain: 'Si algo se escribe con símbolos y reglas, la máquina puede manejarlo: es la idea de la computadora de hoy.' }),
  r({ id: 'lo_cp_2', concept: 'ciencia_poetica', kind: 'vf', prompt: 'Ada escribió que la máquina inventa cosas por sí sola.', answer: false,
    explain: 'Falso: escribió que solo hace lo que le ordenamos. Turing lo discutió en 1950.' }),
  r({ id: 'lo_cp_3', concept: 'ciencia_poetica', kind: 'opcion', prompt: '¿A qué llamaba Ada «ciencia poética»?', level: 2,
    options: ['A imaginar y calcular a la vez', 'A escribir poemas sobre ciencia', 'A la poesía de su padre', 'A las matemáticas sin números'], answer: 0,
    explain: 'Hija de un poeta y estudiante de matemáticas: decía que necesitaba las dos cosas.' }),
  r({ id: 'lo_cp_4', concept: 'ciencia_poetica', kind: 'opcion', prompt: '¿Cómo llamó Turing a la idea de Ada de que la máquina solo hace lo que se le ordena?', level: 3,
    options: ['La objeción de Lady Lovelace', 'El teorema de Ada', 'La ley de Babbage', 'El problema de la parada'], answer: 0,
    explain: 'En su artículo de 1950 sobre si las máquinas pueden pensar.' }),
  // La máquina analítica (minijuego): seguir las tarjetas
  r({ id: 'lo_al_1', concept: 'almacen_tarjetas', kind: 'maquina', prompt: 'Una sola tarjeta. ¿Cuánto queda en V3?',
    maquina: mq({ modo: 'ejecutar', vars: [3, 4, 0], cartas: [['×', 1, 2, 3]], pide: 3 }), explain: '3 × 4 = 12.' }),
  r({ id: 'lo_al_2', concept: 'almacen_tarjetas', kind: 'maquina', prompt: 'Dos tarjetas: la segunda usa lo que dejó la primera. ¿Cuánto queda en V4?',
    maquina: mq({ modo: 'ejecutar', vars: [5, 2, 0, 0], cartas: [['+', 1, 2, 3], ['×', 3, 2, 4]], pide: 4 }), explain: 'V3 = 5 + 2 = 7; V4 = 7 × 2 = 14.' }),
  r({ id: 'lo_al_3', concept: 'almacen_tarjetas', kind: 'maquina', prompt: 'Ojo: una tarjeta escribe encima de V1. ¿Cuánto queda en V3?', level: 2,
    maquina: mq({ modo: 'ejecutar', vars: [6, 3, 0], cartas: [['+', 1, 2, 3], ['-', 3, 2, 1], ['×', 1, 3, 3]], pide: 3 }), explain: 'V3 = 9; V1 = 9 − 3 = 6; V3 = 6 × 9 = 54.' }),
  r({ id: 'lo_al_4', concept: 'almacen_tarjetas', kind: 'maquina', prompt: 'Cuatro tarjetas. ¿Cuánto queda en V2?', level: 2,
    maquina: mq({ modo: 'ejecutar', vars: [8, 2, 0, 0], cartas: [['÷', 1, 2, 3], ['+', 3, 3, 4], ['-', 4, 2, 1], ['×', 1, 3, 2]], pide: 2 }), explain: 'V3 = 4; V4 = 8; V1 = 6; V2 = 6 × 4 = 24.' }),
  r({ id: 'lo_al_5', concept: 'almacen_tarjetas', kind: 'maquina', prompt: 'V4 se usa y se vuelve a usar. ¿Cuánto queda en V1?', level: 3,
    maquina: mq({ modo: 'ejecutar', vars: [1, 2, 3, 0], cartas: [['×', 2, 3, 4], ['-', 4, 1, 4], ['+', 4, 1, 4], ['÷', 4, 2, 1]], pide: 1 }), explain: 'V4 = 6, luego 5, luego 6; V1 = 6 ÷ 2 = 3.' }),
  r({ id: 'lo_al_6', concept: 'almacen_tarjetas', kind: 'maquina', prompt: 'La última tarjeta usa una variable que cambió. ¿Cuánto queda en V2?', level: 3,
    maquina: mq({ modo: 'ejecutar', vars: [10, 3, 2, 0], cartas: [['-', 1, 2, 4], ['×', 4, 3, 4], ['+', 4, 1, 1], ['÷', 1, 3, 2]], pide: 2 }), explain: 'V4 = 7, luego 14; V1 = 24; V2 = 24 ÷ 2 = 12.' }),
  // La Nota G: la tarjeta que falta
  r({ id: 'lo_ng_1', concept: 'nota_g_programa', kind: 'maquina', prompt: 'Falta la tarjeta. ¿Cuál deja 20 en V3?',
    maquina: mq({ modo: 'completar', vars: [4, 5, 0], cartas: [['×', 1, 2, 3]], falta: 0, opciones: [['+', 1, 2, 3], ['×', 1, 1, 3], ['×', 1, 2, 3], ['-', 2, 1, 3]], meta: 20, pide: 3 }),
    explain: '4 × 5 = 20. Las otras dan 9, 16 y 1.' }),
  r({ id: 'lo_ng_2', concept: 'nota_g_programa', kind: 'maquina', prompt: 'La primera tarjeta divide. ¿Cuál falta para que V4 termine en 9?',
    maquina: mq({ modo: 'completar', vars: [6, 2, 0, 0], cartas: [['÷', 1, 2, 3], ['+', 3, 1, 4]], falta: 1, opciones: [['×', 3, 2, 4], ['+', 3, 1, 4], ['-', 1, 3, 4], ['+', 3, 2, 4]], meta: 9, pide: 4 }),
    explain: 'V3 = 3; 3 + 6 = 9.' }),
  r({ id: 'lo_ng_3', concept: 'nota_g_programa', kind: 'maquina', prompt: 'Para calcular 3 × 4 + 5 en V4, ¿qué tarjeta va primero?', level: 2,
    maquina: mq({ modo: 'completar', vars: [3, 4, 5, 0], cartas: [['×', 1, 2, 4], ['+', 4, 3, 4]], falta: 0, opciones: [['+', 1, 2, 4], ['×', 2, 3, 4], ['×', 1, 2, 4], ['×', 1, 3, 4]], meta: 17, pide: 4 }),
    explain: 'Primero V1 × V2 = 12 en V4; después 12 + 5 = 17.' }),
  r({ id: 'lo_ng_4', concept: 'nota_g_programa', kind: 'maquina', prompt: 'Queremos (10 − 4) ÷ 2 en V4. ¿Qué tarjeta va primero?', level: 2,
    maquina: mq({ modo: 'completar', vars: [10, 4, 2, 0], cartas: [['-', 1, 2, 4], ['÷', 4, 3, 4]], falta: 0, opciones: [['-', 1, 3, 4], ['-', 1, 2, 4], ['×', 3, 3, 4], ['+', 1, 3, 4]], meta: 3, pide: 4 }),
    explain: '10 − 4 = 6, y 6 ÷ 2 = 3. El orden de las cuentas importa.' }),
  r({ id: 'lo_ng_5', concept: 'nota_g_programa', kind: 'maquina', prompt: 'Como en la Nota G: una tarjeta con las variables al revés no sirve. ¿Cuál deja 2 en V4?', level: 3,
    maquina: mq({ modo: 'completar', vars: [12, 4, 0, 0], cartas: [['-', 1, 2, 3], ['÷', 3, 2, 4]], falta: 1, opciones: [['÷', 2, 3, 4], ['-', 3, 2, 4], ['÷', 3, 2, 4], ['×', 3, 2, 4]], meta: 2, pide: 4 }),
    explain: 'V3 = 8; 8 ÷ 4 = 2. Al revés, 4 ÷ 8 ni siquiera da exacto: así de fácil se cuela un error.' }),
  r({ id: 'lo_ng_6', concept: 'nota_g_programa', kind: 'maquina', prompt: 'Cinco variables. ¿Qué tarjeta deja 20 en V5?', level: 3,
    maquina: mq({ modo: 'completar', vars: [2, 3, 4, 0, 0], cartas: [['+', 1, 2, 4], ['×', 4, 3, 5]], falta: 1, opciones: [['+', 4, 3, 5], ['×', 1, 3, 5], ['×', 4, 2, 5], ['×', 4, 3, 5]], meta: 20, pide: 5 }),
    explain: 'V4 = 2 + 3 = 5; 5 × 4 = 20.' }),
  // Los ciclos
  r({ id: 'lo_ci_1', concept: 'ciclos', kind: 'maquina', prompt: 'La tarjeta se repite cuatro veces. ¿Cuánto queda en V1?',
    maquina: mq({ modo: 'repetir', vars: [0, 3], cartas: [['+', 1, 2, 1]], ciclo: [0, 0], veces: 4, pide: 1 }), explain: 'Sumar 3 cuatro veces: 3 × 4 = 12.' }),
  r({ id: 'lo_ci_2', concept: 'ciclos', kind: 'maquina', prompt: 'Duplicar cinco veces. ¿Cuánto queda en V1?',
    maquina: mq({ modo: 'repetir', vars: [1, 2], cartas: [['×', 1, 2, 1]], ciclo: [0, 0], veces: 5, pide: 1 }), explain: '1, 2, 4, 8, 16, 32.' }),
  r({ id: 'lo_ci_3', concept: 'ciclos', kind: 'maquina', prompt: 'Cuenta regresiva: restar 3 seis veces. ¿Cuánto queda en V1?', level: 2,
    maquina: mq({ modo: 'repetir', vars: [20, 3], cartas: [['-', 1, 2, 1]], ciclo: [0, 0], veces: 6, pide: 1 }), explain: '20 − 3 × 6 = 2.' }),
  r({ id: 'lo_ci_4', concept: 'ciclos', kind: 'maquina', prompt: 'La primera tarjeta va una vez; la segunda, tres. ¿Cuánto queda en V3?', level: 2,
    maquina: mq({ modo: 'repetir', vars: [5, 2, 0], cartas: [['+', 1, 3, 3], ['×', 3, 2, 3]], ciclo: [1, 1], veces: 3, pide: 3 }), explain: 'V3 = 5; luego 10, 20 y 40.' }),
  r({ id: 'lo_ci_5', concept: 'ciclos', kind: 'maquina', prompt: 'Un contador y una suma, cuatro vueltas. ¿Cuánto queda en V1?', level: 2,
    maquina: mq({ modo: 'repetir', vars: [0, 1, 1], cartas: [['+', 1, 2, 1], ['+', 2, 3, 2]], ciclo: [0, 1], veces: 4, pide: 1 }), explain: 'V1 suma 1, 2, 3 y 4: queda 10. V2 cuenta las vueltas.' }),
  r({ id: 'lo_ci_6', concept: 'ciclos', kind: 'maquina', prompt: 'Dos tarjetas que se pasan la posta, tres vueltas. ¿Cuánto queda en V2?', level: 3,
    maquina: mq({ modo: 'repetir', vars: [1, 1], cartas: [['+', 1, 2, 1], ['+', 1, 2, 2]], ciclo: [0, 1], veces: 3, pide: 2 }), explain: '(2, 3), (5, 8), (13, 21): la sucesión de Fibonacci.' }),
  // Ada Lovelace
  r({ id: 'lo_vl_1', concept: 'vida_lovelace', kind: 'opcion', prompt: '¿Quién era el padre de Ada Lovelace?',
    options: ['El poeta Lord Byron', 'Charles Babbage', 'Isaac Newton', 'Un tejedor'], answer: 0,
    explain: 'Se fue de Inglaterra cuando ella era bebé; nunca lo conoció.' }),
  r({ id: 'lo_vl_2', concept: 'vida_lovelace', kind: 'vf', prompt: 'A Ada Lovelace se la recuerda como la primera programadora.', answer: true,
    explain: 'Verdadero: por la Nota G, el primer programa publicado.' }),
  r({ id: 'lo_vl_3', concept: 'vida_lovelace', kind: 'opcion', prompt: '¿Qué tradujo Ada en 1843?', level: 2,
    options: ['Un artículo de Menabrea sobre la Máquina Analítica, con sus notas', 'Un poema de su padre', 'La Biblia', 'Un libro de cocina'], answer: 0,
    explain: 'Menabrea lo escribió en francés; las notas de Ada fueron el triple de largas.' }),
  r({ id: 'lo_vl_4', concept: 'vida_lovelace', kind: 'opcion', prompt: '¿Qué lleva el nombre de Ada desde 1980?', level: 3,
    options: ['Un lenguaje de programación', 'Un barco', 'Un planeta', 'Una calle de París'], answer: 0,
    explain: 'El lenguaje Ada se usa en aviones, trenes y satélites, donde un error no se puede permitir.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'londres_1843_lm', field: 'computacion', name: 'Londres en 1843', where: 'Inglaterra, a orillas del Támesis',
    text: 'La ciudad más grande del mundo, con casi dos millones de personas, faroles de gas, carruajes, fábricas y el humo del carbón. Babbage vive en Marylebone; los tejedores de seda, en Spitalfields; las flores y las frutas se venden en Covent Garden.' },
  { id: 'museo_ciencias_lm', field: 'computacion', name: 'La Máquina Diferencial del Museo de Ciencias', where: 'Londres, hoy',
    text: 'En 1991, para los doscientos años de Babbage, el Museo de Ciencias de Londres construyó su Máquina Diferencial número 2 con los planos originales: unas ocho mil piezas y cinco toneladas. Funcionó a la primera vuelta de manivela. Al lado se guarda el trozo que Babbage mostraba en su salón.' },
];

// ----- Londres, verano de 1843: Regent's Park al norte, la casa de Babbage con su patio y la máquina diferencial, la
// plaza con jardín frente a la casa de Ada, las casas de los tejedores de Spitalfields con sus telares, Covent Garden
// con sus puestos, faroles de gas y, al sur, el Támesis -----
const londres_1843: MapDef = {
  id: 'londres_1843', name: 'Londres, 1843',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    ',,T,,,T,,T,,,,,T,,,,T,,,,,,T,,,,,T,,,,T,,,T,',
    ',,,p,,,,,,p,,,,,,p,,,,,,p,,,,,,p,,,,,,p,,,,,',
    ',,,,T,,,,,,,,T,,,,,,,,,T,,,,,T,,,,,,T,,,,,,,',
    'pppppppppppppppppppppppppppppppppppppppppppp',
    'pppppppppppppppppppppppppppppppppppppppppppp',
    '.ZZZZZZZZZppZZZZZZZZZZZZppZZZZZZZZZZppZZZZ..',
    '.ZZZZZZZZZppZZZZZZZZZZZZppZZZZZZZZZZppZZZZ..',
    '.ppppppppppppppppppppppppppppppppppppp......',
    '.pppppppppppppTggggggTpppppZZppZZppppp......',
    '.pppZZppppppppggggggggppppppppppppppppZZZZ..',
    '.pppppppppppppggggggggppppppppppppppppZZZZ..',
    '.ZZppppZZZppppTggggggTppppZZpppppZZZpp......',
    '.ZZ....ZZZppppppppppppppppZZpppppZZZpp......',
    'pppppppppppppppppppppppppppppppppppppppppppp',
    'pppppppppppppppppppppppppppppppppppppppppppp',
    '.ZZ.ZZ.ZZ.pppppppppppppppp.ZZ.ZZ.ZZ.pp.ZZZZ.',
    '.ZZ.ZZ.ZZ.pppZZpZZpZZppppp.ZZ.ZZ.ZZ.pp.ZZZZ.',
    '..........pppppppppppppppp..........pp......',
    '..........pppppppppppppppp..........pp......',
    '.ZZ.ZZ.ZZ.pppZZppppppppppp.ZZ.ZZ.ZZ.pp.ZZZZ.',
    '.ZZ.ZZ.ZZ.pppppppppppppppp.ZZ.ZZ.ZZ.pp.ZZZZ.',
    '..........pppppppppppppppp..........pp......',
    'pppppppppppppppppppppppppppppppppppppppppppp',
    'pppppppppppppppppppppppppppppppppppppppppppp',
    'ssssssssssssssssssssssssssssssssssssssssssss',
    'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
  ],
  spawn: [42, 14],
  structures: [
    { kind: 'casa_georgiana', x: 1, z: 6, w: 3, d: 2, color: '#d8c8a8' },
    { kind: 'casa_georgiana', x: 4, z: 6, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 6, z: 6, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 8, z: 6, w: 2, d: 2 },
    { kind: 'maquina_diferencial', x: 4, z: 10, w: 2, d: 1 },
    { kind: 'casa_georgiana', x: 1, z: 12, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 7, z: 12, w: 3, d: 2 },
    { kind: 'casa_georgiana', x: 12, z: 6, w: 3, d: 2, h: 4, color: '#ece6da' },
    { kind: 'casa_georgiana', x: 15, z: 6, w: 2, d: 2, h: 4, color: '#e0d8c8' },
    { kind: 'casa_georgiana', x: 17, z: 6, w: 2, d: 2, h: 4, color: '#ece6da' },
    { kind: 'casa_georgiana', x: 19, z: 6, w: 2, d: 2, h: 4, color: '#e0d8c8' },
    { kind: 'casa_georgiana', x: 21, z: 6, w: 3, d: 2, h: 4, color: '#ece6da' },
    { kind: 'casa_georgiana', x: 26, z: 6, w: 2, d: 2, h: 3, color: '#8a5a3a' },
    { kind: 'casa_georgiana', x: 28, z: 6, w: 2, d: 2, h: 3, color: '#9a4a3a' },
    { kind: 'casa_georgiana', x: 30, z: 6, w: 2, d: 2, h: 3, color: '#8a4a34' },
    { kind: 'casa_georgiana', x: 32, z: 6, w: 2, d: 2, h: 3, color: '#9a6a4a' },
    { kind: 'casa_georgiana', x: 34, z: 6, w: 2, d: 2, h: 3, color: '#a8543a' },
    { kind: 'telar_jacquard', x: 27, z: 9, w: 2, d: 1, color: '#8a2a4a' },
    { kind: 'telar_jacquard', x: 31, z: 9, w: 2, d: 1, color: '#2a4a8a' },
    { kind: 'casa_georgiana', x: 26, z: 12, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 33, z: 12, w: 3, d: 2 },
    { kind: 'casa_georgiana', x: 38, z: 6, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 38, z: 10, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 40, z: 6, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 40, z: 10, w: 2, d: 2 },
    { kind: 'puesto', x: 13, z: 17, w: 2, d: 1, color: '#2a6a3a' },
    { kind: 'puesto', x: 16, z: 17, w: 2, d: 1, color: '#c8963a' },
    { kind: 'puesto', x: 19, z: 17, w: 2, d: 1, color: '#8a2a3a' },
    { kind: 'puesto', x: 13, z: 20, w: 2, d: 1, color: '#3a5a8a' },
    { kind: 'casa_georgiana', x: 1, z: 16, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 1, z: 20, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 4, z: 16, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 4, z: 20, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 7, z: 16, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 7, z: 20, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 27, z: 16, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 27, z: 20, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 30, z: 16, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 30, z: 20, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 33, z: 16, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 33, z: 20, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 39, z: 16, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 39, z: 20, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 41, z: 16, w: 2, d: 2 },
    { kind: 'casa_georgiana', x: 41, z: 20, w: 2, d: 2 },
    { kind: 'farol', x: 10, z: 13, w: 1, d: 1 },
    { kind: 'farol', x: 12, z: 13, w: 1, d: 1 },
    { kind: 'farol', x: 23, z: 13, w: 1, d: 1 },
    { kind: 'farol', x: 25, z: 13, w: 1, d: 1 },
    { kind: 'farol', x: 36, z: 13, w: 1, d: 1 },
    { kind: 'farol', x: 12, z: 22, w: 1, d: 1 },
    { kind: 'farol', x: 23, z: 22, w: 1, d: 1 },
    { kind: 'farol', x: 3, z: 15, w: 1, d: 1 },
    { kind: 'farol', x: 40, z: 15, w: 1, d: 1 },
    { kind: 'farol', x: 18, z: 24, w: 1, d: 1 },
    { kind: 'wherry', x: 8, z: 27, w: 1, d: 2 },
    { kind: 'wherry', x: 30, z: 27, w: 1, d: 2 },
  ],
  theme: {
    sky: '#b8c0c8', fog: '#c8c8c0', fogDensity: 0.02, ambient: '#d0ccc0', sun: '#fff0d8',
    tiles: { '.': '#8a9a6a', ',': '#6a9a4a', p: '#9a948a', g: '#5a8a3a', s: '#a8987a', w: '#5a7a8a', '~': '#4a6a7a' },
    props: { tree: '#3a6a2a', trunk: '#5a4a3a', rock: '#8a8478', building: '#a8543a', roof: '#4a4e58' },
  },
  places: [
    { id: 'casa_babbage', name: 'La casa de Babbage', text: 'Los sábados se llena de gente: científicos, escritores, damas y lores. Todos quieren ver el trozo de la máquina diferencial.', x: 4, z: 10, r: 3 },
    { id: 'plaza_ada', name: 'La plaza frente a la casa de Ada', text: 'Un jardín con rejas y árboles, rodeado de casas blancas. Por la ventana del segundo piso, una lámpara encendida hasta tarde.', x: 17, z: 10, r: 4 },
    { id: 'spitalfields', name: 'Spitalfields', text: 'El barrio de los tejedores de seda. Por las ventanas grandes de los altillos se oye el golpe de los telares.', x: 30, z: 10, r: 4 },
    { id: 'covent_garden', name: 'Covent Garden', text: 'El mercado de flores, frutas y verduras. Se oye un organillo: un cilindro con púas que toca solo la melodía.', x: 17, z: 19, r: 4 },
    { id: 'tamesis', name: 'El Támesis', text: 'El río de Londres, lleno de botes, barcazas y barcos de vapor.', x: 20, z: 27, r: 5 },
  ],
  wanderers: [
    { unit: 'tejedor_spitalfields', lines: ['Cada tarjeta es una pasada: agujero, hilo arriba; sin agujero, hilo abajo. Mil tarjetas, mil pasadas, y sale una flor de seda.', 'Dicen que el señor Babbage quiere una máquina que haga cuentas con tarjetas, como mi telar. ¡Cuentas de seda!', 'Desde que bajó esa luz morada, a mis tarjetas les salen agujeros solos. El dibujo sale todo torcido.'] },
    { unit: 'cajista', lines: ['Compongo las notas de la condesa letra por letra. V1, V2, V3… ¡Nunca puse tantas V en mi vida!', 'Ella revisa cada prueba de imprenta. Si cambio un número de lugar, me lo devuelve marcado.', 'Una tabla mal compuesta y la máquina daría otro número. Hay que tener mucho cuidado.'] },
    { unit: 'florista', lines: ['¡Violetas, un penique el ramito! ¡Violetas de Covent Garden!', 'El organillero tiene un cilindro con púas: cada púa es una nota. Si cambia el cilindro, cambia la canción.', 'La dama de la plaza compra flores y se queda mirando el organillo. Dice que una máquina podría componer música.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_de_morgan', x: 24, z: 16, unit: 'de_morgan', facing: Math.PI,
      talks: [
        { if: { notFlag: 'de_morgan_hablo' }, lines: [
          { who: 'de_morgan', text: 'Buenos días. Soy De Morgan, profesor de matemáticas. ¿Busca a la condesa de Lovelace? Fue mi alumna, por cartas. Me mandaba unas preguntas que me dejaban pensando días.' },
          { who: 'de_morgan', text: 'Ahora escribe unas notas sobre la máquina de Babbage. Más largas que el artículo que traduce, y mucho más interesantes.' },
          { who: 'de_morgan', text: 'Pero desde que bajó esa luz morada, dicen que en el taller de Babbage hay una sombra suya que repite lo mismo sin parar. Vaya con ella: su casa da a la plaza del jardín, al otro lado de la calle.' },
        ], actions: [{ codex: 'lugar:londres_1843_lm' }, { flag: 'de_morgan_hablo' }] },
        { if: { flag: 'lovelace_final' }, lines: [{ who: 'de_morgan', text: 'Verdadero y falso, sí y no. Algún día las máquinas pensarán con eso, ya verá.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'de_morgan', text: 'Tome un té. Las matemáticas se piensan mejor con algo caliente.' }], actions: [{ heal: true }, { toast: 'De Morgan te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_lovelace', x: 17, z: 11, unit: 'lovelace_1843', facing: 0,
      talks: [
        { if: { notFlag: 'lovelace_hablo' }, lines: [
          { who: 'lovelace_1843', text: '¡Hola! Perdone el desorden: llevo semanas con estas notas. Mire esta tabla: cada fila es una tarjeta de la máquina, con su cuenta y sus variables.' },
          { who: 'lovelace_1843', text: 'La máquina de Babbage no piensa, pero obedece. Si le doy las tarjetas en el orden justo, calcula lo que sea. Y no solo números: cualquier cosa que se escriba con símbolos. Hasta música.' },
          { who: 'yo', text: '¿Y la sombra del taller?' },
          { who: 'lovelace_1843', text: 'Es mía. La Entropía la hizo con mi ciclo de la Nota G, pero le borró la cuenta de las vueltas. Ahora repite y repite: dice que su programa no termina nunca.' },
          { who: 'lovelace_1843', text: 'Tome: así se repite un grupo de tarjetas. Y ayúdeme con tres cosas: la máquina, el telar y lo que la máquina podría hacer. Hay que entenderlo todo antes de ir al taller.' },
        ], actions: [{ learn: 'carta_tarjetas' }, { codex: 'concepto:ciclos' }, { codex: 'celebre:lovelace' }, { flag: 'lovelace_hablo' }, { toast: 'Nueva carta: Tarjetas perforadas (pon las tarjetas en orden)' }] },
        { if: { all: [{ flag: 'lovelace_libre' }, { notFlag: 'lovelace_final' }] }, lines: [
          { who: 'lovelace_1843', text: 'Mi sombra se detuvo. Por fin sabe cuántas vueltas dar.' },
          { who: 'lovelace_1843', text: 'Una máquina hace lo que le ordenas. Ordénale algo hermoso.' },
          { who: 'lovelace_1843', text: 'Llévese esta carta de Babbage, la de la Encantadora de los Números. Y un té con bollos, que el taller da hambre.' },
        ], actions: [{ give: 'carta_babbage' }, { give: 'te_bollos', qty: 2 }, { codex: 'concepto:vida_lovelace' }, { codex: 'lugar:museo_ciencias_lm' }, { flag: 'lovelace_final' }] },
        { if: { all: [{ flagsCount: ['exp_maquina', 'exp_telar', 'exp_poetica'], min: 3 }, { notFlag: 'exp_notas' }] }, lines: [
          { who: 'lovelace_1843', text: 'Bien. Ahora las notas, en la mesa del jardín. La Entropía me desordenó las tablas: hay que seguir las tarjetas, encontrar las que faltan y contar bien los ciclos.' },
        ] },
        { if: { flag: 'exp_notas' }, lines: [{ who: 'lovelace_1843', text: 'Vaya al taller de Babbage, por la puerta de su casa. Si mi sombra se vuelve telar, siga las tarjetas una por una. Y cuente las vueltas.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'lovelace_1843', text: 'Descanse. Hasta la máquina de Babbage necesitaría aceite.' }], actions: [{ heal: true }, { toast: 'Ada te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_babbage', x: 3, z: 11, unit: 'babbage_1843', facing: 0,
      talks: [
        { if: { notFlag: 'tr_babbage' }, lines: [
          { who: 'babbage_1843', text: 'Pase, pase. Soy Babbage. Esto es un trozo de mi máquina diferencial: gire la manivela y las ruedas calculan una tabla sin un solo error.' },
          { who: 'babbage_1843', text: 'La Analítica será mucho más: un Almacén para mil números, un Molino para las cuentas y tarjetas como las de Jacquard. Si el gobierno me diera el dinero…' },
          { who: 'babbage_1843', text: 'La condesa entiende mi máquina mejor que yo mismo. Se lo digo en serio.' },
        ], actions: [{ flag: 'tr_babbage' }, { codex: 'celebre:babbage' }] },
        { lines: [{ who: 'babbage_1843', text: 'El taller está detrás de esa puerta. No toque nada sin preguntar.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_maquina', x: 6, z: 11, model: 'sign',
      talks: [
        { if: { notFlag: 'exp_maquina' }, lines: [{ who: 'narrador', text: 'Junto a la máquina diferencial, un plano enorme de la Analítica: el Almacén a un lado, el Molino al otro, y las tarjetas entrando por arriba.' }],
          actions: [{ reto: { concepts: ['maquina_analitica'], count: 2, pass: 2, title: 'La máquina' }, onPass: [{ flag: 'exp_maquina' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'Una rueda se traba. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Memoria, procesador, entrada y salida: todo de bronce.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_telar', x: 30, z: 11, model: 'sign',
      talks: [
        { if: { notFlag: 'exp_telar' }, lines: [{ who: 'narrador', text: 'En el patio de los tejedores, una cadena de tarjetas perforadas cuelga de un telar. En la tela, una flor de seda a medio tejer.' }],
          actions: [{ reto: { concepts: ['telar_jacquard'], count: 2, pass: 2, title: 'El telar' }, onPass: [{ flag: 'exp_telar' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'Se corta un hilo. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El telar es la máquina; las tarjetas, el programa.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_poetica', x: 21, z: 21, model: 'sign',
      talks: [
        { if: { notFlag: 'exp_poetica' }, lines: [{ who: 'narrador', text: 'Un organillo de Covent Garden: un cilindro con púas que, al girar la manivela, toca solo una melodía. Cada púa es una nota.' }],
          actions: [{ reto: { concepts: ['ciencia_poetica'], count: 2, pass: 2, title: 'La ciencia poética' }, onPass: [{ flag: 'exp_poetica' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'El organillo desafina. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Si se escribe con símbolos, la máquina lo puede manejar.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_notas', x: 18, z: 9, model: 'altar',
      talks: [
        { if: { all: [{ flagsCount: ['exp_maquina', 'exp_telar', 'exp_poetica'], min: 3 }, { notFlag: 'exp_notas' }] },
          lines: [{ who: 'narrador', text: 'Una mesa en el jardín, con las pruebas de imprenta de las notas, un tintero, una pluma y un montón de tarjetas sueltas. Todo revuelto.' }],
          actions: [{ minijuego: { tipo: 'maquina', concepts: ['almacen_tarjetas', 'nota_g_programa', 'ciclos'], title: 'Las notas de Ada' },
            onWin: [{ flag: 'exp_notas' }, { give: 'te_bollos' }, { toast: '¡Notas listas! Ya puedes entrar al taller de Babbage' }], onLose: [{ toast: 'Tarjeta por tarjeta, y anota cada variable. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_notas' }, lines: [{ who: 'narrador', text: 'Las notas, en orden. ¿Seguir otro programa?' }],
          actions: [{ minijuego: { tipo: 'maquina', concepts: ['almacen_tarjetas', 'nota_g_programa', 'ciclos'], title: 'Otro programa' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Pruebas de imprenta llenas de tablas. Ada quiere primero sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_tamesis', x: 1, z: 25, items: [{ id: 'te_bollos', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_tamesis' },
    { kind: 'chest', id: 'cofre_parque', x: 43, z: 1, items: [{ id: 'te_bollos' }], coins: 20 },
    { kind: 'enemy', id: 'tarjetas_parque', x: 12, z: 2, group: ['tarjeta_perforada', 'tarjeta_perforada', 'tarjeta_perforada'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'ruedas_parque', x: 30, z: 2, group: ['rueda_cifras', 'rueda_cifras'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_spitalfields', x: 31, z: 18, group: ['rueda_cifras', 'tarjeta_perforada'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_oeste', x: 6, z: 23, group: ['tarjeta_perforada', 'rueda_cifras', 'tarjeta_perforada'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_este', x: 34, z: 23, group: ['rueda_cifras', 'tarjeta_perforada', 'rueda_cifras'], level: 3, spread: 2 },
    {
      kind: 'exit', id: 'puerta_taller', x: 1, z: 8, zone: 'taller_babbage', to: [10, 17], label: 'Entrar al taller de Babbage',
      lockedUnless: { flag: 'exp_notas' }, locked: 'Babbage no te deja pasar: dice que la condesa quiere que primero ordenes sus notas.',
    },
    { kind: 'exit', id: 'salida_archivo_lo', x: 43, z: 14, field: 'archivo', zone: 'vestibulo', to: [5, 5], label: 'Volver al Archivo' },
  ],
};

// ----- El taller de Babbage (arena): un galpón con piso de piedra, la máquina diferencial grande al fondo, dos telares
// de Jacquard y mesas de trabajo -----
const taller_babbage: MapDef = {
  id: 'taller_babbage', name: 'El taller de Babbage', music: 'combate',
  rows: [
    '#####################',
    '#ppppppppppppppppppp#',
    '#pppppppZZZZpppppppp#',
    '#pZZppppZZZZpppppZZp#',
    '#ppppppppppppppppppp#',
    '#ppppppppppppppppppp#',
    '#ppppppppppppppppppp#',
    '#ppppppppppppppppppp#',
    '#ppppppppppppppppppp#',
    '#ppppppppppppppppppp#',
    '#ppppppppppppppppppp#',
    '#ppppppppppppppppppp#',
    '#ppppppppppppppppppp#',
    '#ppppppppppppppppppp#',
    '#pppZpppppppppppZppp#',
    '#ppppppppppppppppppp#',
    '#ppppppppppppppppppp#',
    '#ppppppppppppppppppp#',
    '#ppppppppppppppppppp#',
    '#ppppppppppppppppppp#',
    '##########p##########',
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'maquina_diferencial', x: 8, z: 2, w: 4, d: 2 },
    { kind: 'telar_jacquard', x: 2, z: 3, w: 2, d: 1, color: '#6a2a9a' },
    { kind: 'telar_jacquard', x: 17, z: 3, w: 2, d: 1, color: '#6a2a9a' },
    { kind: 'mesa', x: 4, z: 14, w: 1, d: 1 },
    { kind: 'mesa', x: 16, z: 14, w: 1, d: 1 },
  ],
  theme: {
    sky: '#3a3440', fog: '#4a4450', fogDensity: 0.016, ambient: '#c8b8a8', sun: '#ffe0b0',
    tiles: { p: '#8a8070', '#': '#5a3a2a' },
    props: { tree: '#3a5a2a', trunk: '#5a4a3a', rock: '#7a7068', building: '#6a4a3a', roof: '#4a4e58' },
  },
  places: [{ id: 'taller', name: 'El taller de Babbage', text: 'Tornos, limas, planos clavados en las paredes y, al fondo, columnas de ruedas de bronce: piezas de una máquina que todavía no existe.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_lovelace', x: 10, z: 8, group: ['eco_lovelace_1843'], level: 5, boss: true,
      intro: [
        { who: 'eco_lovelace_1843', text: 'Llegaste. Mira mi programa: tarjeta, tarjeta, tarjeta, y vuelta al principio. Otra vez. Y otra. Mi programa no termina. Nunca. Nunca.' },
        { who: 'yo', text: 'Un ciclo tiene que saber cuántas vueltas dar. Ada lo escribió en la Nota G.' },
        { who: 'eco_lovelace_1843', text: '¿Para qué parar, si puedo seguir?…' },
        { who: 'lovelace_1843', text: '(Desde la puerta) ¡Si se vuelve telar, sigue las tarjetas una por una! ¡Y cuenta las vueltas!' },
      ],
      onWin: [{ flag: 'lovelace_libre' }, { celebre: 'lovelace' }, { fichas: 2 }, { toast: '¡El eco se detiene: Ada Lovelace queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_lovelace_libre', x: 10, z: 11, unit: 'c_lovelace', if: { flag: 'lovelace_libre' },
      talks: [
        { if: { notFlag: 'lovelace_libre_hablo' }, lines: [
          { who: 'c_lovelace', text: 'Gracias. La Entropía me había dejado dando vueltas sin saber cuándo parar.' },
          { who: 'c_lovelace', text: 'Una máquina hace lo que le ordenas. Ordénale algo hermoso.' },
          { who: 'c_lovelace', text: 'Hay más luces en el Archivo. Y algún día, máquinas como esta. Ve.' },
        ], actions: [{ flag: 'lovelace_libre_hablo' }] },
        { lines: [{ who: 'c_lovelace', text: 'La Máquina Analítica teje patrones algebraicos como el telar teje flores.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_taller', x: 10, z: 20, zone: 'londres_1843', to: [2, 9], label: 'Volver a Londres', lockedUnless: { flag: 'lovelace_libre' }, locked: 'La puerta del taller no abre: una cadena de tarjetas la tiene trabada.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'computacion_lovelace', name: 'Computación: el primer programa', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz índigo hacia Londres, 1843', done: { flag: 'zona:londres_1843' }, target: 'portal_lovelace', zone: 'vestibulo' },
      { text: 'Habla con De Morgan en la calle', done: { flag: 'de_morgan_hablo' }, target: 'npc_de_morgan', zone: 'londres_1843' },
      { text: 'Encuentra a Ada Lovelace en la plaza del jardín', done: { flag: 'lovelace_hablo' }, target: 'npc_lovelace', zone: 'londres_1843' },
      { text: 'Haz las tres pruebas: la máquina, el telar y la ciencia poética', done: { flagsCount: ['exp_maquina', 'exp_telar', 'exp_poetica'], min: 3 } },
      { text: 'Ordena las notas de Ada en la mesa del jardín', done: { flag: 'exp_notas' }, target: 'mesa_notas', zone: 'londres_1843' },
      { text: 'Vence al eco de Lovelace en el taller de Babbage', done: { flag: 'lovelace_libre' }, target: 'puerta_taller', zone: 'londres_1843' },
      { text: 'Habla con Ada, ya libre', done: { flag: 'lovelace_libre_hablo' }, target: 'npc_lovelace_libre', zone: 'taller_babbage' },
      { text: 'Vuelve con Ada a la plaza', done: { flag: 'lovelace_final' }, target: 'npc_lovelace', zone: 'londres_1843' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_lovelace' }, { toast: 'Época completa: Londres, 1843. Ada Lovelace se une a tus célebres.' }],
  },
  {
    id: 'orilla_tamesis', name: 'A la orilla del Támesis', startIf: { flag: 'de_morgan_hablo' },
    steps: [{ text: 'Busca el cofre escondido en la orilla del Támesis', done: { flag: 'secreto_tamesis' } }],
    reward: [{ coins: 20 }],
  },
];

export const LOVELACE = { units, abilities, items, maps: [londres_1843, taller_babbage], concepts, challenges, celebrities: [], landmarks, quests };
