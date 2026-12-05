// Ciencia, época 5: Berna, 1905. Albert Einstein, de 26 años, trabaja de «experto técnico de tercera clase» en la
// Oficina Federal de Patentes. En sus ratos libres escribe cuatro artículos que cambian la física: la luz viene en
// paquetes, los átomos existen, el tiempo depende de cómo te muevas y E = mc². La Entropía soltó aquí al eco de
// Einstein: los relojes de la ciudad marcan cada uno otra hora y paquetes de luz andan sueltos. Hay que hacer tres
// pruebas, leer los relojes del andén (minijuego) y vencer al eco en la oficina de patentes, donde se transforma en
// la locomotora de luz. Rigor: escolar, con los números de verdad (la libreta trae los factores redondeados).
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Einstein)
  { id: 'carta_emc2', name: 'E = mc²', icon: 'estallido', field: 'ciencia', description: 'Un poquito de masa se vuelve muchísima energía: estalla en un área. En el QTE, carga hasta el punto justo.', element: 'ingenio', kind: 'attack', shape: 'area', range: 5, area: 1.6, power: 8, cost: 4, cooldown: 3, fx: 'blast', qte: 'cargar', color: '#ffd23d', concept: 'masa_energia' },
  // Enemigos
  { id: 'tic_tac', name: 'Tic tac', field: 'ciencia', description: 'Te contagia su hora atrasada: te pone lento.', element: 'ingenio', kind: 'attack', shape: 'single', range: 3, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#d8a830', status: [{ id: 'ralentizado', turns: 1, chance: 0.3 }] },
  { id: 'destello', name: 'Destello', field: 'ciencia', description: 'Un rayo de luz en línea recta: nada va más rápido.', element: 'ingenio', kind: 'attack', shape: 'line', range: 5, power: 4, cost: 2, cooldown: 2, fx: 'beam', color: '#fff6c0' },
];

const items: ItemDef[] = [
  { id: 'articulos_1905', name: 'Los artículos de 1905', field: 'ciencia', kind: 'reliquia', rarity: 'historico', color: '#ffd23d', perks: { xp: 0.06, killHeal: 2 },
    description: 'Cuatro artículos de una revista de física alemana, firmados por un empleado de patentes.',
    lore: 'En 1905, Einstein publicó cuatro artículos en la revista Annalen der Physik: el efecto fotoeléctrico, el movimiento browniano, la relatividad especial y E = mc². Por eso lo llaman su «año milagroso».' },
  { id: 'chocolate_suizo', name: 'Chocolate suizo', field: 'ciencia', kind: 'consumible', description: 'Una barra de chocolate con leche de Berna. Recupera 25 de vida.', heal: 25, color: '#8a5a3a' },
];

const EINSTEIN_MODEL: UnitDef['model'] = { skin: '#f0c8a8', body: '#4a4a52', legs: '#3a3a42', accent: '#8a8a92', hair: { style: 'wavy', color: '#2a1e18' }, top: 'suit', accessories: ['mustache', 'bowtie'], accessoryColor: '#2a1e18', mouth: 'smile', brow: 'thick', eyeShape: 'tired', height: 1.02, gear: { main: { shape: 'chalk', color: '#ffffff' } } };

const units: UnitDef[] = [
  {
    id: 'einstein_1905', name: 'Albert Einstein', title: 'Experto técnico de tercera clase, 26 años', field: 'ciencia',
    model: EINSTEIN_MODEL,
    stats: { hp: 30, atk: 5, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Ulm, Alemania. Ninguna universidad le dio trabajo, así que revisa inventos ajenos en la oficina de patentes. Termina rápido y, en el tiempo que le sobra, piensa en la luz.',
  },
  {
    id: 'besso', name: 'Michele Besso', title: 'Su mejor amigo, también de la oficina', field: 'ciencia',
    model: { skin: '#e8c0a0', body: '#5a4a3a', legs: '#3a3a3a', accent: '#c8b890', hair: { style: 'receding', color: '#3a2a20' }, top: 'suit', accessories: ['full_beard', 'glasses'], accessoryColor: '#3a2a20', mouth: 'smile', gear: { main: { shape: 'book', color: '#6a4a2a' } } },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Ingeniero y compañero de caminatas. Einstein le agradeció solo a él en su artículo de la relatividad: «por muchas sugerencias valiosas».',
  },
  {
    id: 'mileva', name: 'Mileva Marić', title: 'Física y matemática', field: 'ciencia',
    model: { skin: '#ecc4a4', body: '#3a4a6a', legs: '#2a2a3a', accent: '#e8e0d0', hair: { style: 'updo', color: '#2a1e18' }, top: 'dress', accessories: ['earrings'], mouth: 'serious', lashes: true, gear: { main: { shape: 'book', color: '#3a4a6a' } } },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Serbia y fue una de las primeras mujeres en estudiar física en el Politécnico de Zúrich, donde conoció a Einstein. Discuten de física en la mesa del café.',
  },
  {
    id: 'relojero_berna', name: 'Relojero de la Kramgasse', title: 'Arregla relojes desde hace cuarenta años', field: 'ciencia',
    model: { skin: '#e8c0a0', body: '#4a3a2a', legs: '#2a2a2a', accent: '#c8b890', hair: { style: 'horseshoe', color: '#c8c8c8' }, top: 'vest', accessories: ['glasses', 'walrus'], accessoryColor: '#c8c8c8', mouth: 'frown', brow: 'angry' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Cuarenta años poniendo en hora los relojes de Berna. Esta semana, ninguno le hace caso.',
  },
  {
    id: 'jefe_estacion', name: 'Jefe de estación', title: 'Estación de Berna', field: 'ciencia',
    model: { skin: '#e0b090', body: '#2a3a5a', legs: '#1e2a40', accent: '#c8a040', hair: { style: 'flat', color: '#4a3a2a' }, top: 'coat', accessories: ['cap', 'mustache'], accessoryColor: '#2a3a5a', mouth: 'serious' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Los trenes suizos llegan a la hora. Siempre. Bueno, siempre hasta esta semana.',
  },
  {
    id: 'reloj_desfasado', name: 'Reloj desfasado', title: 'Marca una hora que no es', field: 'ciencia',
    model: { shape: 'monster', monster: 'reloj', skin: '#f8f4ea', body: '#d8a830', eyes: '#c23cff' },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['tic_tac'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5, drops: [{ item: 'chocolate_suizo', chance: 0.2 }],
    bio: 'Un reloj de bolsillo que se cayó de un chaleco y se quedó con la hora de otro lado. Camina con prisa, pero llega tarde.',
    lesson: 'Antes de 1905, todos creían que el tiempo pasa igual para todos. Einstein mostró que no: un reloj que se mueve muy rápido marca menos tiempo que uno quieto. A velocidades normales la diferencia es tan chica que no se nota.',
  },
  {
    id: 'foton_suelto', name: 'Fotón suelto', title: 'Un paquete de luz que se escapó', field: 'ciencia',
    model: { shape: 'monster', monster: 'foton', skin: '#fff6c0', body: '#fff6c0', accent: '#ffd23d', eyes: '#2a2a4a', scale: 0.85 },
    stats: { hp: 14, atk: 7, def: 1, mov: 4, spd: 7, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['destello'], kind: 'tirador',
    xp: 15, coins: 5,
    bio: 'Un granito de luz con su onda alrededor. Va siempre derecho y siempre a la misma velocidad: la más alta que existe.',
    lesson: 'Einstein propuso que la luz viene en paquetes de energía, los fotones. La luz azul trae paquetes con más energía que la roja. Por eso la luz azul o ultravioleta puede arrancar electrones de un metal, y la roja no, por más fuerte que brille.',
  },
  {
    id: 'eco_einstein_1905', name: 'El eco de Einstein', title: 'El tiempo, solo para él', field: 'ciencia',
    model: { ...EINSTEIN_MODEL, mouth: 'frown', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'chalk', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 72, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { ingenio: 1.2, caos: 0.5 }, abilities: ['relatividad', 'tic_tac', 'destello'],
    special: { name: 'E = mc²', shout: '¡Un gramo de masa… y todo explota!', color: '#ffd23d', every: 13, steps: [
      { kind: 'summon', ids: ['foton_suelto'] }, { kind: 'ring', at: 0.4, count: 10, power: 5, color: '#ffd23d' } ] },
    boss: true, xp: 115, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'La locomotora de luz', text: 'El eco salta a un tren que pasa casi a la velocidad de la luz: la locomotora se aplasta, abre los ojos y deja estelas brillantes.', minijuego: 'relojes',
        arena: { sky: '#181428', fog: '#221a38', light: '#ffe6a0' },
        model: { shape: 'monster', monster: 'locomotora', body: '#2a2a32', skin: '#d8a830', accent: '#c23c3a', eyes: '#c23cff', scale: 1.6 },
        summon: ['foton_suelto', 'foton_suelto'] },
      { atHp: 0.3, name: 'Tiempo estirado', special: INVOCACIONES.einstein, text: 'Los relojes de la oficina se detienen y vuelven a andar a saltos.', haste: 1.15,
        hazard: { name: 'Segundos que caen', every: 3.5, count: 3, power: 5, color: '#ffd23d', status: [{ id: 'ralentizado', turns: 1, chance: 0.25 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Einstein. Quiere que el tiempo corra lento para los demás y rápido solo para él.',
    lesson: 'La relatividad no es una idea rara de laboratorio: los satélites del GPS tienen que corregir sus relojes por ella todos los días. Sin esa corrección, el mapa de tu celular se equivocaría por kilómetros.',
    exam: ['tiempo_relativo', 'masa_energia'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'velocidad_luz', field: 'ciencia', name: 'La velocidad de la luz', topic: 'einstein',
    summary: 'La luz viaja a unos 300 000 kilómetros por segundo: en un segundo le da siete vueltas y media a la Tierra. Es lo más rápido que existe; nada con masa puede alcanzarla. Y lo más raro: todos la miden igual, aunque vayan corriendo hacia ella o alejándose. Einstein partió de esa idea para todo lo demás.',
    example: ['La luz del Sol tarda unos 8 minutos en llegar a la Tierra.', 'Si ves un relámpago y cuentas hasta el trueno, el sonido tardó; la luz llegó casi al instante.'] },
  { id: 'tiempo_relativo', field: 'ciencia', name: 'El tiempo es relativo', topic: 'einstein',
    summary: 'Si la luz va igual de rápido para todos, el tiempo no puede pasar igual para todos. Un reloj que se mueve muy rápido marca menos tiempo que uno quieto (se llama dilatación del tiempo). Al 60 % de la velocidad de la luz, el reloj del tren da 8 tics por cada 10 del andén; al 87 %, solo 5. A la velocidad de un tren de verdad, la diferencia es de milmillonésimas de segundo.',
    example: ['Los relojes de los satélites del GPS se corrigen todos los días por la relatividad.', 'Unas partículas que llegan del espacio (los muones) viven tan poco que no deberían llegar al suelo, pero llegan: su tiempo va más lento porque viajan casi a la velocidad de la luz.'] },
  { id: 'masa_energia', field: 'ciencia', name: 'E = mc²', topic: 'einstein', ability: 'carta_emc2',
    summary: 'La masa y la energía son dos formas de lo mismo. E es la energía, m la masa y c la velocidad de la luz. Como c es un número enorme (y encima va al cuadrado), un poquito de masa equivale a muchísima energía. Así brilla el Sol: cada segundo, convierte millones de toneladas de su masa en luz y calor.',
    example: ['En el Sol, los núcleos de hidrógeno se unen y pierden un poquito de masa, que sale como energía.', 'Las centrales nucleares sacan energía de una pequeña parte de la masa del uranio.'] },
  { id: 'fotoelectrico', field: 'ciencia', name: 'La luz en paquetes', topic: 'einstein',
    summary: 'Cuando la luz le pega a un metal, a veces arranca electrones: es el efecto fotoeléctrico. Lo raro era que la luz roja, por más fuerte que brille, no arranca ninguno, y una luz ultravioleta débil sí. Einstein lo explicó: la luz viene en paquetes (fotones), y la energía de cada paquete depende del color, no del brillo. Por esto le dieron el Nobel en 1921.',
    example: ['Los paneles solares convierten la luz en electricidad gracias a los fotones.', 'Las puertas automáticas y la cámara de tu celular usan sensores de luz que funcionan igual.'] },
  { id: 'atomos_brownianos', field: 'ciencia', name: 'Los átomos existen', topic: 'einstein',
    summary: 'En 1827, el botánico Robert Brown vio que los granitos de polen en el agua se mueven a saltitos, sin parar. Einstein explicó por qué: millones de moléculas de agua, demasiado chicas para verlas, los empujan sin parar desde todos los lados. Hizo las cuentas, y en 1908 Jean Perrin las comprobó. Fue la prueba de que los átomos y las moléculas son reales.',
    example: ['El polvo que flota en un rayo de sol se mueve así, a saltitos.', 'Una gota de tinta se reparte sola en el agua quieta: las moléculas la van empujando.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'ciencia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // La velocidad de la luz
  r({ id: 'ei_vl_1', concept: 'velocidad_luz', kind: 'opcion', prompt: '¿Más o menos a qué velocidad viaja la luz?',
    options: ['300 000 kilómetros por segundo', '300 kilómetros por hora', 'Igual que el sonido', 'Es instantánea, no tarda nada'], answer: 0,
    explain: 'Es muy rápida, pero no instantánea: a la luz del Sol le toma unos 8 minutos llegar hasta aquí.' }),
  r({ id: 'ei_vl_2', concept: 'velocidad_luz', kind: 'vf', prompt: 'Un cohete muy potente podría, algún día, ir más rápido que la luz.', answer: false,
    explain: 'Falso: mientras más rápido va algo con masa, más energía hace falta para acelerarlo un poquito más. Para llegar a la velocidad de la luz haría falta una energía infinita.' }),
  r({ id: 'ei_vl_3', concept: 'velocidad_luz', kind: 'opcion', prompt: 'Vas en un tren y prendes una linterna hacia adelante. Para alguien en el andén, ¿a qué velocidad va esa luz?', level: 2,
    options: ['A la de siempre: la luz va igual para todos', 'A la de la luz más la del tren', 'A la de la luz menos la del tren', 'Se queda quieta'], answer: 0,
    explain: 'Con una pelota se suman las velocidades, pero con la luz no: todos la miden igual. De esa idea, tan rara, sale toda la relatividad.' }),
  // El tiempo es relativo
  r({ id: 'ei_tr_1', concept: 'tiempo_relativo', kind: 'opcion', prompt: 'Visto desde el andén, ¿cómo va el reloj de un tren que pasa casi a la velocidad de la luz?',
    options: ['Más lento que el del andén', 'Más rápido', 'Igual', 'Hacia atrás'], answer: 0,
    explain: 'Es la dilatación del tiempo: el reloj que se mueve marca menos. Mientras más se acerca a la velocidad de la luz, más lento va.' }),
  r({ id: 'ei_tr_2', concept: 'tiempo_relativo', kind: 'vf', prompt: 'Los satélites del GPS tienen que corregir sus relojes por la relatividad.', answer: true,
    explain: 'Verdadero: sin esa corrección, la ubicación de tu celular se equivocaría unos 10 kilómetros por día.' }),
  r({ id: 'ei_rl_1', concept: 'tiempo_relativo', kind: 'relojes', prompt: 'El tren pasa al 87 % de la velocidad de la luz. El reloj del andén marcó 10 segundos. ¿Cuánto marcó el del tren?',
    reloj: { v: 0.866, t: 10, ask: 'tren' },
    explain: 'La libreta dice 5 de cada 10: a esa velocidad, el reloj del tren va a la mitad. 10 segundos del andén son 5 del tren.' }),
  r({ id: 'ei_rl_2', concept: 'tiempo_relativo', kind: 'relojes', prompt: 'Ahora el tren va al 60 %. En el andén pasaron 10 segundos. ¿Y en el tren?',
    reloj: { v: 0.6, t: 10, ask: 'tren' },
    explain: 'Al 60 %, el reloj del tren da 8 tics por cada 10 del andén.' }),
  r({ id: 'ei_rl_3', concept: 'tiempo_relativo', kind: 'relojes', prompt: 'Un tren normal, al 10 %. El andén marcó 10 segundos. ¿Y el tren?',
    reloj: { v: 0.1, t: 10, ask: 'tren' },
    explain: 'A velocidades «lentas», la diferencia es tan chica que no se ve: casi 10. Por eso nadie lo había notado antes de Einstein (y un tren de verdad va muchísimo más lento que esto).' }),
  r({ id: 'ei_rl_4', concept: 'tiempo_relativo', kind: 'relojes', prompt: 'Al 80 % de la velocidad de la luz, el andén marcó 30 segundos. ¿Cuánto el tren?', level: 2,
    reloj: { v: 0.8, t: 30, ask: 'tren' },
    explain: '6 de cada 10: 30 segundos del andén son 18 del tren (30 ÷ 10 × 6).' }),
  r({ id: 'ei_rl_5', concept: 'tiempo_relativo', kind: 'relojes', prompt: 'Al revés: el reloj del tren marcó 6 segundos al 87 %. ¿Cuánto pasó en el andén?', level: 2,
    reloj: { v: 0.866, t: 6, ask: 'anden' },
    explain: 'El tren va a la mitad: por cada segundo suyo pasan 2 en el andén. 6 del tren son 12 del andén.' }),
  r({ id: 'ei_rl_6', concept: 'tiempo_relativo', kind: 'relojes', prompt: 'Al 60 %, el reloj del tren marcó 8 segundos. ¿Cuánto marcó el del andén?', level: 2,
    reloj: { v: 0.6, t: 8, ask: 'anden' },
    explain: '8 del tren por cada 10 del andén: si el tren marcó 8, el andén marcó 10.' }),
  r({ id: 'ei_rl_7', concept: 'tiempo_relativo', kind: 'relojes', prompt: 'Un tren rapidísimo, al 98 %. En el andén pasaron 20 segundos. ¿Y en el tren?', level: 3,
    reloj: { v: 0.98, t: 20, ask: 'tren' },
    explain: '2 de cada 10: 20 segundos del andén son apenas 4 en el tren. Mientras más cerca de la velocidad de la luz, más se estira el tiempo.' }),
  r({ id: 'ei_rl_8', concept: 'tiempo_relativo', kind: 'relojes', prompt: 'Al 80 %, el reloj del tren marcó 12 segundos. ¿Cuántos pasaron en el andén?', level: 3,
    reloj: { v: 0.8, t: 12, ask: 'anden' },
    explain: '6 tics del tren por cada 10 del andén: 12 del tren (dos veces 6) son 20 del andén (dos veces 10).' }),
  // E = mc²
  r({ id: 'ei_mc_1', concept: 'masa_energia', kind: 'opcion', prompt: 'En E = mc², ¿qué es la c?',
    options: ['La velocidad de la luz', 'El calor', 'El carbono', 'Una constante cualquiera'], answer: 0,
    explain: 'c viene del latín «celeritas», rapidez. Como es enorme y va al cuadrado, un poquito de masa da muchísima energía.' }),
  r({ id: 'ei_mc_2', concept: 'masa_energia', kind: 'vf', prompt: 'El Sol brilla porque convierte una parte de su masa en energía.', answer: true,
    explain: 'Verdadero: en su centro, el hidrógeno se une para formar helio, y en cada unión se pierde un poquito de masa que sale como luz y calor.' }),
  r({ id: 'ei_mc_3', concept: 'masa_energia', kind: 'opcion', prompt: 'Según E = mc², ¿qué tiene más energía guardada?', level: 2,
    options: ['Una piedra de 2 kilos', 'Una piedra de 1 kilo', 'Las dos igual', 'Ninguna: las piedras no tienen energía'], answer: 0,
    explain: 'La energía es proporcional a la masa: el doble de masa, el doble de energía. Toda masa guarda energía, aunque esté quieta.' }),
  // La luz en paquetes
  r({ id: 'ei_fe_1', concept: 'fotoelectrico', kind: 'opcion', prompt: '¿Por qué le dieron el Nobel de Física a Einstein?',
    options: ['Por explicar el efecto fotoeléctrico', 'Por la relatividad', 'Por la bomba atómica', 'Por inventar el foco'], answer: 0,
    explain: 'La relatividad todavía se discutía en 1921. El premio fue por explicar que la luz viene en paquetes (fotones).' }),
  r({ id: 'ei_fe_2', concept: 'fotoelectrico', kind: 'vf', prompt: 'Una luz roja muy brillante arranca electrones de un metal que la luz ultravioleta débil no puede.', answer: false,
    explain: 'Falso, es al revés: lo que importa es la energía de cada paquete, que depende del color. El ultravioleta trae paquetes con más energía que el rojo.' }),
  r({ id: 'ei_fe_3', concept: 'fotoelectrico', kind: 'opcion', prompt: '¿Qué aparato de hoy funciona gracias al efecto fotoeléctrico?', level: 2,
    options: ['Un panel solar', 'Un ventilador', 'Una brújula', 'Un termómetro de mercurio'], answer: 0,
    explain: 'Los fotones le pegan al material del panel, sueltan electrones y esos electrones en movimiento son corriente eléctrica.' }),
  // Los átomos existen
  r({ id: 'ei_at_1', concept: 'atomos_brownianos', kind: 'opcion', prompt: '¿Por qué un granito de polen se mueve a saltitos en el agua quieta?',
    options: ['Lo empujan moléculas de agua que no se ven', 'Está vivo y nada', 'Lo mueve el viento', 'Lo atrae la luz'], answer: 0,
    explain: 'Millones de moléculas de agua lo golpean desde todos los lados, y nunca exactamente igual. Por eso salta para un lado y para el otro.' }),
  r({ id: 'ei_at_2', concept: 'atomos_brownianos', kind: 'vf', prompt: 'En 1905, todos los científicos estaban seguros de que los átomos existían.', answer: false,
    explain: 'Falso: varios físicos importantes pensaban que eran solo una idea útil. Las cuentas de Einstein, y los experimentos de Perrin en 1908, los convencieron.' }),
  r({ id: 'ei_at_3', concept: 'atomos_brownianos', kind: 'ordenar', prompt: 'Ordena la historia de cómo se probó que los átomos existen.', level: 2,
    steps: ['Brown ve bailar el polen en el agua (1827)', 'Nadie sabe explicar por qué se mueve', 'Einstein calcula cuánto lo empujarían las moléculas (1905)', 'Perrin mide el baile y coincide con las cuentas (1908)'],
    explain: 'Una observación sin explicar, una teoría con números y un experimento que los confirma: así avanza la ciencia.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'zytglogge', field: 'ciencia', name: 'La Torre del Reloj de Berna', where: 'Berna, Suiza, 1905',
    text: 'La Zytglogge, una torre del siglo XIII en el centro del casco antiguo, con un gran reloj y un reloj astronómico. Einstein vivía a pocas cuadras, en la Kramgasse. Contaba que pensó en la relatividad imaginando qué vería si se alejara de esa torre a la velocidad de la luz.' },
  { id: 'oficina_patentes_berna', field: 'ciencia', name: 'La Oficina de Patentes', where: 'Berna, Suiza, 1902-1909',
    text: 'Einstein trabajó siete años revisando solicitudes de inventos (muchas, de relojes sincronizados por electricidad). Decía que era su «claustro mundano», donde se le ocurrieron sus mejores ideas.' },
];

// ----- Berna, 1905: el casco antiguo en la curva del río Aare (la Kramgasse con arcadas, la Torre del Reloj, la
// estación al oeste y la oficina de patentes al noroeste) -----
const berna: MapDef = {
  id: 'berna', name: 'Berna, 1905',
  rows: [
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    'T,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,~~~',
    'T.........p.,........,...,......,.......,.,~~~',
    'T,.ZZZZZZ.p.,,.,T...,,.,T.,,....T..,.,,..,,~~~',
    'T..ZZZZZZ.p.......................,...T,.,,~~~',
    'T,.ZZZZZZ,p....................,.......,..,~~~',
    'T..ZZZZZZ,pppppppppppppppppppppppppppppppp,~~~',
    'T,...,...,p.,....,....,,,,...,,....,,.....,~~~',
    'T.,...,,.,p.......ZZZZZZZZZZZZZZZZZZZZZZZZ,~~~',
    'T......,..p.,ZZZ..ZZZZZZZZZZZZZZZZZZZZZZZZ,~~~',
    'T,.,,....,p.,ZZZ..ZZZZZZZZZZZZZZZZZZZZZZZZ,~~~',
    'T........,p..ZZZ..ZZZZZZZZZZZZZZZZZZZZZZZZ,~~~',
    'Tppppppppppppppppppppppppppppppppppppppppp,~~~',
    'Tppppppppppppppppppppppppppppppppppppppppp,~~~',
    'T........,p..,ZZZZZZZZZZZZZZZZZZZZZZZZZZZZ,~~~',
    'T.....,...p...ZZZZZZZZZZZZZZZZZZZZZZZZZZZZ,~~~',
    'T.ZZZZZZZZp...ZZZZZZZZZZZZZZZZZZZZZZZZZZZZ,~~~',
    'T.ZZZZZZZZp.,.ZZZZZZZZZZZZZZZZZZZZZZZZZZZZ,~~~',
    'T.ZZZZZZZZpppppppppppppppppppppppppppppppp,~~~',
    'Tfffffffffp..,,.,..,.....,.,..............,~~~',
    'Tfffffffffp,,...,......,.........T,.,..,T.,~~~',
    'TZZZZZZZZZp...T,...,..T.,.,,.....,...,...,,~~~',
    'TZZZZZZZZZp.T..,..T.,.....T..,.....,.T....,~~~',
    'T,.,......p....,....,,,.....,.....,.,.....,~~~',
    'T,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~'
  ],
  spawn: [2, 15],
  structures: [
    { kind: 'casa_berna', x: 18, z: 10, w: 4, d: 4, color: '#b8b498' },
    { kind: 'casa_berna', x: 22, z: 10, w: 4, d: 4, color: '#c0b89a' },
    { kind: 'casa_berna', x: 26, z: 10, w: 4, d: 4, color: '#aeb096' },
    { kind: 'casa_berna', x: 30, z: 10, w: 4, d: 4, color: '#c4bca0' },
    { kind: 'casa_berna', x: 34, z: 10, w: 4, d: 4, color: '#b4ae90' },
    { kind: 'casa_berna', x: 38, z: 10, w: 4, d: 4, color: '#b8b498' },
    { kind: 'casa_berna', x: 14, z: 16, w: 4, d: 4, rot: 2, color: '#c0b89a' },
    { kind: 'casa_berna', x: 18, z: 16, w: 4, d: 4, rot: 2, color: '#aeb096' },
    { kind: 'casa_berna', x: 22, z: 16, w: 4, d: 4, rot: 2, color: '#c4bca0' },
    { kind: 'casa_berna', x: 26, z: 16, w: 4, d: 4, rot: 2, color: '#b4ae90' },
    { kind: 'casa_berna', x: 30, z: 16, w: 4, d: 4, rot: 2, color: '#b8b498' },
    { kind: 'casa_berna', x: 34, z: 16, w: 4, d: 4, rot: 2, color: '#c0b89a' },
    { kind: 'casa_berna', x: 38, z: 16, w: 4, d: 4, rot: 2, color: '#aeb096' },
    { kind: 'zytglogge', x: 13, z: 11, w: 3, d: 3 },
    { kind: 'oficina_patentes', x: 3, z: 5, w: 6, d: 4 },
    { kind: 'estacion', x: 2, z: 18, w: 8, d: 3 },
    { kind: 'vias', x: 1, z: 23, w: 9, d: 2, color: '#2a6a4a' },  ],
  theme: {
    sky: '#b8d0e8', fog: '#d8e4ee', fogDensity: 0.01, ambient: '#b8b8b0', sun: '#fff8e8',
    tiles: { '.': '#7ab860', ',': '#88c26c', p: '#a8a49a', f: '#9a9690', '~': '#4ab8a8' },
    props: { tree: '#3a7a3a', trunk: '#5a4a3a', rock: '#9a9688', building: '#b8b498', roof: '#98502e' },
  },
  places: [
    { id: 'kramgasse', name: 'La Kramgasse', text: 'La calle principal del casco antiguo, con arcadas de piedra a los dos lados para caminar bajo techo. Einstein vive en el número 49.', x: 26, z: 15, r: 6 },
    { id: 'zytglogge', name: 'La Torre del Reloj', text: 'El gran reloj dorado marca una hora; el astronómico, otra. Los dos están mal.', x: 14, z: 14, r: 3 },
    { id: 'estacion', name: 'La estación', text: 'Trenes a Zúrich, a Ginebra y a Lucerna. En el andén, el reloj de la estación hace tic tac… al revés.', x: 5, z: 21, r: 4 },
    { id: 'patentes', name: 'La Oficina Federal de Patentes', text: 'Un edificio serio de piedra con el escudo suizo sobre la puerta. Adentro, cientos de inventos esperan que alguien los revise.', x: 6, z: 9, r: 3 },
    { id: 'aare', name: 'Las orillas del Aare', text: 'El río rodea la ciudad casi por completo. Su agua es verde turquesa, de los glaciares.', x: 30, z: 24, r: 6 },
  ],
  wanderers: [
    { unit: 'relojero_berna', lines: ['Cuarenta años poniendo en hora los relojes de Berna. ¡Y esta semana ninguno me hace caso!', 'El reloj de la torre adelanta, el de la estación atrasa y el de mi tienda camina solo por la calle.', 'Dicen que el joven Einstein, el de la oficina de patentes, anda preguntando qué significa «al mismo tiempo». ¡Pues lo que marca el reloj, hombre!'] },
    { unit: 'jefe_estacion', lines: ['Los trenes suizos llegan a la hora. Siempre. Bueno, siempre hasta esta semana.', 'Un tren pasó tan rápido que su reloj se quedó atrás. Yo lo vi. Nadie me cree.', 'En el andén hay un tablero con dos relojes. Si sabes leerlos, el de la oficina te deja pasar.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_besso', x: 6, z: 10, unit: 'besso', facing: 0,
      talks: [
        { if: { notFlag: 'besso_hablo' }, lines: [
          { who: 'besso', text: 'Buenos días. ¿Viene a registrar un invento? La oficina está… complicada esta semana.' },
          { who: 'besso', text: 'Michele Besso, ingeniero. Desde que llegó esa luz morada, los relojes de la ciudad marcan cada uno otra hora, y unos granitos de luz andan sueltos por las calles.' },
          { who: 'besso', text: 'Mi amigo Albert entiende de esto más que nadie. Está en la Kramgasse, junto a la Torre del Reloj, mirándola fijo.' },
        ], actions: [{ codex: 'lugar:oficina_patentes_berna' }, { flag: 'besso_hablo' }] },
        { if: { flag: 'einstein_final' }, lines: [{ who: 'besso', text: 'Albert y yo volvimos a nuestras caminatas. Él habla de la luz, yo hago preguntas. Así funciona.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'besso', text: 'Tome asiento en este banco. Un descanso no le hace mal a nadie.' }], actions: [{ heal: true }, { toast: 'Besso te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_einstein', x: 12, z: 16, unit: 'einstein_1905', facing: 0,
      talks: [
        { if: { notFlag: 'einstein_hablo' }, lines: [
          { who: 'einstein_1905', text: 'Shh. Mira la torre. Si me alejara de ella a la velocidad de la luz, ¿qué hora vería en su reloj?' },
          { who: 'yo', text: '¿La misma que ahora?' },
          { who: 'einstein_1905', text: '¡Exacto! La luz que sale del reloj nunca me alcanzaría: lo vería congelado. Eso me hizo pensar que el tiempo no es igual para todos.' },
          { who: 'einstein_1905', text: 'La Entropía quiere torcerlo: que el tiempo corra como a ella le convenga. Pero tiene reglas, y las reglas se pueden aprender.' },
          { who: 'einstein_1905', text: 'Toma la idea más corta que escribí este año: E = mc². Y ayúdame con tres pruebas: la torre, la luz de Mileva y los granitos del café.' },
        ], actions: [{ learn: 'carta_emc2' }, { codex: 'concepto:masa_energia' }, { codex: 'celebre:einstein' }, { codex: 'lugar:zytglogge' }, { flag: 'einstein_hablo' }, { toast: 'Nueva carta: E = mc² (carga hasta el punto justo)' }] },
        { if: { all: [{ flag: 'einstein_libre' }, { notFlag: 'einstein_final' }] }, lines: [
          { who: 'einstein_1905', text: 'Los relojes volvieron a ponerse de acuerdo. Bueno, cada uno con su manera de medir.' },
          { who: 'einstein_1905', text: 'Me tomó años que me creyeran, y todavía discuten. Está bien: una idea tiene que aguantar las preguntas.' },
          { who: 'einstein_1905', text: 'Toma mis artículos. No los escribí en una universidad, sino en los ratos libres de una oficina. Nunca dejes de hacerte preguntas.' },
        ], actions: [{ give: 'articulos_1905' }, { give: 'chocolate_suizo', qty: 2 }, { codex: 'concepto:atomos_brownianos' }, { flag: 'einstein_final' }] },
        { if: { all: [{ flagsCount: ['exp_torre', 'exp_luz_berna', 'exp_academia'], min: 3 }, { notFlag: 'exp_relojes' }] }, lines: [
          { who: 'einstein_1905', text: 'Tres pruebas listas. Falta el tablero del andén: dos relojes, un tren que pasa y la pregunta de cuánto marca cada uno.' },
          { who: 'einstein_1905', text: 'Usa mi libreta: busca la velocidad del tren y multiplica. El reloj que se mueve siempre marca menos.' },
        ] },
        { if: { flag: 'exp_relojes' }, lines: [{ who: 'einstein_1905', text: 'El eco se metió en la oficina de patentes. Si salta a un tren, lee los relojes y no le creas su hora.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'einstein_1905', text: 'Descansa un poco. Yo pienso mejor tocando el violín, pero aquí no lo traje.' }], actions: [{ heal: true }, { toast: 'Einstein te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_mileva', x: 35, z: 23, unit: 'mileva', facing: 0, if: { flag: 'einstein_hablo' },
      talks: [
        { if: { notFlag: 'mileva_hablo' }, lines: [
          { who: 'mileva', text: 'Mileva Marić. Estudié física en Zúrich, con Albert. Ahora él escribe y yo reviso las cuentas.' },
          { who: 'mileva', text: 'Aquí, junto al río, pongo una placa de metal al sol: a veces la luz le arranca electrones. La Entropía la tiene loca. Y en la mesa del café, los granitos de polen del vaso no paran de saltar.' },
        ], actions: [{ flag: 'mileva_hablo' }] },
        { lines: [{ who: 'mileva', text: 'Revisa siempre las cuentas, aunque el resultado te guste.' }], actions: [{ heal: true }, { toast: 'Mileva te cura' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_torre', x: 16, z: 13, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_torre' }, lines: [{ who: 'narrador', text: 'Al pie de la Torre del Reloj, una nota de Einstein: «Si la luz va igual de rápido para todos… ¿el tiempo también?».' }],
          actions: [{ reto: { concepts: ['velocidad_luz', 'tiempo_relativo'], count: 2, pass: 2, title: 'La Torre del Reloj' }, onPass: [{ flag: 'exp_torre' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'El reloj de la torre da un salto hacia atrás. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El gran reloj vuelve a marcar la hora. Las figuritas de la torre bailan cuando dan las campanadas.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_luz', x: 29, z: 23, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_luz_berna' }, lines: [{ who: 'narrador', text: 'La placa de metal de Mileva, al sol, con vidrios de colores para tapar la luz. Una nota: «¿Por qué el rojo no arranca nada y el violeta sí?».' }],
          actions: [{ reto: { concepts: ['fotoelectrico'], count: 2, pass: 2, title: 'La luz en paquetes' }, onPass: [{ flag: 'exp_luz_berna' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'La placa no suelta ni un electrón. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Con el vidrio violeta, la placa chispea apenas. Con el rojo, nada.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_academia', x: 37, z: 22, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_academia' }, lines: [{ who: 'narrador', text: 'La mesa de la «Academia Olimpia», el club de lectura de Einstein y sus amigos: salchichas, té y un vaso de agua con polen que salta sin parar.' }],
          actions: [{ reto: { concepts: ['atomos_brownianos', 'masa_energia'], count: 2, pass: 2, title: 'La mesa de la Academia Olimpia' }, onPass: [{ flag: 'exp_academia' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'El polen salta y te confunde. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El polen sigue bailando: ahora sabes quién lo empuja.' }] },
      ],
    },
    {
      kind: 'sign', id: 'reloj_estacion', x: 5, z: 21, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_torre', 'exp_luz_berna', 'exp_academia'], min: 3 }, { notFlag: 'exp_relojes' }] },
          lines: [{ who: 'narrador', text: 'El tablero del andén: un reloj de la estación, otro colgado de un tren y la libreta de Einstein. Para abrir la oficina, hay que leer los relojes.' }],
          actions: [{ minijuego: { tipo: 'relojes', concepts: ['tiempo_relativo'], title: 'Los relojes del andén' },
            onWin: [{ flag: 'exp_relojes' }, { give: 'chocolate_suizo' }, { toast: '¡Relojes leídos! La puerta de la oficina de patentes se abre' }], onLose: [{ toast: 'El reloj que se mueve marca menos. Usa la libreta y vuelve a probar.' }] }] },
        { if: { flag: 'exp_relojes' }, lines: [{ who: 'narrador', text: 'El tablero del andén. ¿Leer otro tren?' }],
          actions: [{ minijuego: { tipo: 'relojes', concepts: ['tiempo_relativo'], title: 'Otro tren' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Dos relojes que no se ponen de acuerdo. Einstein quiere primero sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_aare', x: 2, z: 25, items: [{ id: 'chocolate_suizo', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_aare' },
    { kind: 'chest', id: 'cofre_puente', x: 41, z: 4, items: [{ id: 'chocolate_suizo' }], coins: 20 },
    { kind: 'enemy', id: 'relojes_norte', x: 25, z: 5, group: ['reloj_desfasado', 'foton_suelto'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'fotones_norte', x: 35, z: 6, group: ['foton_suelto', 'foton_suelto'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'relojes_rio', x: 28, z: 24, group: ['reloj_desfasado', 'reloj_desfasado'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'fotones_jardin', x: 20, z: 24, group: ['foton_suelto', 'foton_suelto', 'foton_suelto'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_calle', x: 30, z: 20, group: ['foton_suelto', 'foton_suelto', 'reloj_desfasado'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'guardia_puente', x: 40, z: 24, group: ['reloj_desfasado', 'foton_suelto', 'foton_suelto'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'puerta_patentes', x: 6, z: 9, zone: 'patentes', to: [10, 17], label: 'Entrar a la oficina de patentes',
      lockedUnless: { flag: 'exp_relojes' }, locked: 'La puerta está cerrada y el reloj de la entrada gira como loco. Einstein dijo que primero hicieras sus pruebas.',
    },
    { kind: 'exit', id: 'salida_archivo_ei', x: 1, z: 14, field: 'archivo', zone: 'vestibulo', to: [12, 12], label: 'Volver al Archivo' },
  ],
};

// ----- La oficina de patentes (arena): piso de madera, escritorios en fila y relojes en la pared -----
const patentes: MapDef = {
  id: 'patentes', name: 'La Oficina de Patentes', music: 'combate',
  rows: [
    '#####################',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#ffXfffffffffffffXff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#ffXfffffffffffffXff#',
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
  theme: {
    sky: '#181428', fog: '#221e30', fogDensity: 0.02, ambient: '#9a8a7a', sun: '#ffe8c8',
    tiles: { f: '#8a6a4a', '#': '#c8c0a8', X: '#5a4030' },
    props: { tree: '#4a8a3a', trunk: '#6a4a2a', rock: '#6a4a32', building: '#c8c0a8', roof: '#5a9a88' },
  },
  places: [{ id: 'oficina', name: 'La sala de los expertos', text: 'Escritorios con montañas de solicitudes de inventos. Todos los relojes de la pared marcan una hora distinta.', x: 10, z: 13, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_einstein', x: 10, z: 4, group: ['eco_einstein_1905'], level: 5, boss: true,
      intro: [
        { who: 'eco_einstein_1905', text: 'El tiempo es relativo… y yo decido para quién corre.' },
        { who: 'yo', text: 'Einstein encontró reglas, no un truco para hacer trampa.' },
        { who: 'eco_einstein_1905', text: '¿Reglas? Para ti, un minuto. Para mí, una hora. ¿Quién va a ganar?' },
        { who: 'einstein_1905', text: '(Desde la puerta) ¡Si salta a un tren, lee los relojes! El que se mueve siempre marca menos.' },
      ],
      onWin: [{ flag: 'einstein_libre' }, { celebre: 'einstein' }, { fichas: 2 }, { give: 'tiza_einstein' }, { toast: '¡El eco se calma: Einstein queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_einstein_libre', x: 10, z: 13, unit: 'c_einstein', if: { flag: 'einstein_libre' },
      talks: [
        { if: { notFlag: 'einstein_libre_hablo' }, lines: [
          { who: 'c_einstein', text: 'Gracias. La Entropía quería un tiempo con dueño, pero el tiempo tiene reglas, y las reglas son para todos.' },
          { who: 'c_einstein', text: 'Lo importante es no dejar de hacerse preguntas. La curiosidad tiene su propia razón de existir.' },
          { who: 'c_einstein', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'einstein_libre_hablo' }] },
        { lines: [{ who: 'c_einstein', text: 'La imaginación es más importante que el conocimiento.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_patentes', x: 10, z: 18, zone: 'berna', to: [6, 10], label: 'Salir de la oficina', lockedUnless: { flag: 'einstein_libre' }, locked: 'Los relojes de la pared tapan la puerta: no te dejan salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'ciencia_einstein', name: 'Ciencia: el año milagroso de Einstein', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz violeta hacia Berna, 1905', done: { flag: 'zona:berna' }, target: 'portal_einstein', zone: 'vestibulo' },
      { text: 'Habla con Besso frente a la oficina de patentes', done: { flag: 'besso_hablo' }, target: 'npc_besso', zone: 'berna' },
      { text: 'Encuentra a Albert Einstein junto a la Torre del Reloj', done: { flag: 'einstein_hablo' }, target: 'npc_einstein', zone: 'berna' },
      { text: 'Haz las tres pruebas: la torre, la luz de Mileva y la mesa del café', done: { flagsCount: ['exp_torre', 'exp_luz_berna', 'exp_academia'], min: 3 } },
      { text: 'Lee los relojes del andén', done: { flag: 'exp_relojes' }, target: 'reloj_estacion', zone: 'berna' },
      { text: 'Vence al eco de Einstein en la oficina de patentes', done: { flag: 'einstein_libre' }, target: 'puerta_patentes', zone: 'berna' },
      { text: 'Habla con Einstein, ya libre', done: { flag: 'einstein_libre_hablo' }, target: 'npc_einstein_libre', zone: 'patentes' },
      { text: 'Vuelve con Einstein junto a la torre', done: { flag: 'einstein_final' }, target: 'npc_einstein', zone: 'berna' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_einstein' }, { toast: 'Época completa: Berna, 1905. Einstein se une a tus célebres.' }],
  },
  {
    id: 'orillas_aare', name: 'A orillas del Aare', startIf: { flag: 'besso_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido entre los árboles, junto al río, al suroeste', done: { flag: 'secreto_aare' } }],
    reward: [{ coins: 20 }],
  },
];

export const EINSTEIN = { units, abilities, items, maps: [berna, patentes], concepts, challenges, celebrities: [], landmarks, quests };
