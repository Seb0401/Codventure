// Historia, época 3: Maguncia, hacia 1450. Johannes Gutenberg, orfebre, volvió a su ciudad después de años en
// Estrasburgo y, con el dinero que le presta el comerciante Johann Fust, monta un taller en el Hof zum Humbrecht: letras
// de metal que se funden de a miles, una tinta al aceite que se pega al metal y una prensa sacada de las de vino. De
// ahí saldrá, hacia 1455, la Biblia de 42 líneas. La ciudad es la del arzobispo, con el Dom de arenisca roja, la plaza
// del mercado, casas de entramado, las viñas de la cuesta y el Rin con sus barcos y sus molinos flotantes. En los
// conventos, los copistas todavía escriben cada libro a mano. La Entropía soltó aquí al eco de Gutenberg, que quiere
// que los libros vuelvan a ser de unos pocos: dio vuelta la cara de las letras, y todo sale en espejo. Hay tres
// pruebas (la fundición, el lagar y los copistas), el minijuego La caja de tipos y el eco en el taller, donde se
// transforma en la prensa viva e invoca la imprenta. Rigor: escolar. Gutenberg no fue el primero en imprimir con tipos
// móviles (China y Corea lo hicieron antes) y se dice así.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Gutenberg)
  { id: 'carta_forma', name: 'Forma entintada', icon: 'libro', field: 'historia', description: 'La forma, con todas sus letras entintadas, baja con la platina sobre un área. En el QTE, repite la secuencia en orden, como el cajista.', element: 'ingenio', kind: 'attack', shape: 'area', area: 1.3, range: 4, power: 7, cost: 3, cooldown: 2, fx: 'blast', qte: 'secuencia', color: '#3a6ae8', concept: 'tipos_moviles' },
  // Enemigos
  { id: 'letra_suelta', name: 'Letra suelta', field: 'historia', description: 'Se lanza de cabeza, con la letra por delante.', element: 'fisico', kind: 'attack', shape: 'single', range: 1, power: 6, cost: 2, cooldown: 1, fx: 'slash', color: '#8a8a94', status: [{ id: 'aturdido', turns: 1, chance: 0.2 }] },
  { id: 'tinta_ojos', name: 'Tinta en los ojos', field: 'historia', description: 'Sacude la tinta fresca: manchas negras que no dejan leer.', element: 'caos', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#2a2420', status: [{ id: 'confundido', turns: 1, chance: 0.3 }] },
];

const items: ItemDef[] = [
  { id: 'hoja_biblia', name: 'Una hoja de la Biblia de 42 líneas', field: 'historia', kind: 'reliquia', rarity: 'historico', color: '#f4ead0', perks: { xp: 0.08, coins: 0.06 },
    description: 'Dos columnas de letras góticas negras, parejas como un muro, y una inicial pintada a mano en rojo y azul.',
    lore: 'Hacia 1455 salieron del taller de Maguncia unas 180 Biblias, en papel y en pergamino. En 1454, un enviado del emperador, Eneas Silvio Piccolomini (después papa Pío II), vio unos pliegos en Fráncfort y escribió que se leían sin anteojos. Hoy quedan unas 49, algunas incompletas.' },
  { id: 'brezel', name: 'Brezel', field: 'historia', kind: 'consumible', description: 'Un pan con forma de lazo, tostado y con sal gruesa, como los que hacían los panaderos del Rin. Recupera 25 de vida.', heal: 25, color: '#a8683a' },
];

const GUTENBERG_MODEL: UnitDef['model'] = { skin: '#f0c8a8', body: '#6a2a2a', legs: '#3a2420', accent: '#c8a050', hair: { style: 'long', color: '#5a3a24' }, top: 'robe', accessories: ['long_beard', 'hat'], accessoryColor: '#5a3a24', boots: '#3a2a20', mouth: 'neutral', brow: 'thick', gear: { main: { shape: 'book', color: '#8a5a32' } } };

const units: UnitDef[] = [
  {
    id: 'gutenberg_1450', name: 'Johannes Gutenberg', title: 'Orfebre de Maguncia', field: 'historia',
    model: GUTENBERG_MODEL,
    stats: { hp: 30, atk: 4, def: 5, mov: 3, spd: 4, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Orfebre: sabe tallar, fundir y pulir metal. Pasó años en Estrasburgo haciendo espejitos para peregrinos; ahora, en su ciudad, junta letras de metal, tinta y una prensa para hacer libros sin copiarlos a mano.',
  },
  {
    id: 'fust', name: 'Johann Fust', title: 'Comerciante y prestamista', field: 'historia',
    model: { skin: '#f0c8a8', body: '#2a3a5a', legs: '#2a2a30', accent: '#c8a050', hair: { style: 'receding', color: '#8a7a6a' }, top: 'coat', accessories: ['hat'], accessoryColor: '#1a1a20', boots: '#2a1e16', mouth: 'smirk', build: 'fat', gear: { main: { shape: 'scroll', color: '#efe2b8' } } },
    stats: { hp: 22, atk: 3, def: 4, mov: 3, spd: 4, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Un rico comerciante de Maguncia. Le prestó a Gutenberg 800 florines para el taller, y después otros 800. Quiere ver libros, y quiere ver su dinero de vuelta.',
  },
  {
    id: 'schoffer', name: 'Peter Schöffer', title: 'Ayudante del taller', field: 'historia',
    model: { skin: '#f0c8a8', body: '#5a6a3a', legs: '#3a3020', accent: '#e8d8b0', hair: { style: 'bob', color: '#a87a4a' }, top: 'tunic', boots: '#3a2a20', mouth: 'smile', build: 'slim', gear: { main: { shape: 'quill', color: '#f4f0e8' } } },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Un joven que estudió en París y trabajaba de copista. Tiene la mejor letra del taller: dibuja las letras que después se tallan en los punzones.',
  },
  {
    id: 'copista', name: 'Hermano copista', title: 'Del scriptorium del convento', field: 'historia',
    model: { skin: '#f0c8a8', body: '#3a3028', legs: '#3a3028', accent: '#e8d8b0', hair: { style: 'horseshoe', color: '#6a5a4a' }, top: 'robe', accessories: ['hood'], accessoryColor: '#3a3028', boots: '#2a1e16', mouth: 'serious', gear: { main: { shape: 'quill', color: '#f4f0e8' } } },
    stats: { hp: 20, atk: 2, def: 3, mov: 3, spd: 4, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Lleva años copiando libros a mano en el convento, con pluma de ganso y tinta de agallas. Una Biblia le cuesta más de un año.',
  },
  {
    id: 'vinatera', name: 'Vinatera de la cuesta', title: 'Cuida las viñas y el lagar', field: 'historia',
    model: { skin: '#e8b890', body: '#8a3a4a', legs: '#4a3a2a', accent: '#f0e6d0', hair: { style: 'bun', color: '#6a4a2a' }, top: 'dress', accessories: ['headband'], accessoryColor: '#f0e6d0', lashes: true, mouth: 'smile' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Sus viñas están en la cuesta sobre el Rin. En la vendimia, el lagar aprieta las uvas con un tornillo de madera tan grande como un árbol.',
  },
  {
    id: 'tipo_reves', name: 'Tipo al revés', title: 'Una letra con la cara al derecho', field: 'historia',
    model: { shape: 'monster', monster: 'tipo', skin: '#8a8a94', body: '#8a8a94', accent: '#8a3aff', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['letra_suelta'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5, drops: [{ item: 'brezel', chance: 0.2 }],
    bio: 'Una letra de metal, del alto de un dedo. La Entropía le dio vuelta la cara: ahora está al derecho, y todo lo que imprime sale en espejo.',
    lesson: 'En la pieza de metal la letra está al revés, como en un sello: al apretarla contra el papel, sale al derecho. Por eso la forma se lee de derecha a izquierda, y la b se confunde con la d, y la p con la q.',
  },
  {
    id: 'pliego_volador', name: 'Pliego volador', title: 'Se escapó de la cuerda de secar', field: 'historia',
    model: { shape: 'monster', monster: 'pliego', skin: '#f4ead0', body: '#f4ead0', accent: '#8a3aff', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 14, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['tinta_ojos'], kind: 'tirador',
    xp: 15, coins: 5,
    bio: 'Una hoja recién impresa, todavía húmeda, que se soltó de la cuerda donde secaba. Aletea por el taller y salpica tinta fresca.',
    lesson: 'El papel se mojaba un poco antes de imprimir, para que tomara mejor la tinta, y después se colgaba a secar. Cada pliego llevaba varias páginas: se imprimía de un lado, se secaba y se imprimía del otro.',
  },
  {
    id: 'eco_gutenberg_1450', name: 'El eco de Gutenberg', title: 'Que solo lean unos pocos', field: 'historia',
    model: { ...GUTENBERG_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', accent: '#8a3aff', accessoryColor: '#3a2a4a', gear: { main: { shape: 'book', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 74, atk: 7, def: 4, mov: 3, spd: 5, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['prensa', 'letra_suelta', 'tinta_ojos'],
    special: { name: 'Todo en espejo', shout: '¡Que nadie pueda leer lo que sale!', color: '#3a6ae8', every: 13, steps: [
      { kind: 'summon', ids: ['pliego_volador'] }, { kind: 'zones', at: 0.4, pattern: 'lineas', power: 5, color: '#2a2420' } ] },
    boss: true, xp: 115, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'La prensa viva', text: 'El eco apoya la mano en la prensa y el roble cruje: la prensa se levanta sobre sus patas, abre la platina como una boca y mira con dos ojos desde el puente.', minijuego: 'tipos',
        arena: { sky: '#1a1820', fog: '#2a2430', light: '#ffd890' },
        model: { shape: 'monster', monster: 'prensa', body: '#7a5030', accent: '#8a3aff', eyes: '#c23cff', scale: 1.3 },
        summon: ['tipo_reves', 'pliego_volador'] },
      { atHp: 0.3, name: 'La imprenta', text: 'La prensa gira el tornillo sin parar y los pliegos llenan el aire: miles de páginas, todas iguales, salen volando por la ventana hacia la ciudad.', haste: 1.15, special: INVOCACIONES.gutenberg,
        hazard: { name: 'Lluvia de tipos', every: 4, count: 3, power: 5, color: '#a8a8b0', status: [{ id: 'aturdido', turns: 1, chance: 0.2 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Gutenberg. Quiere que cada libro se vuelva a copiar a mano y que solo lean unos pocos: dio vuelta la cara de las letras para que todo salga en espejo.',
    lesson: 'La imprenta no fue una sola idea: fue juntar letras de metal que se funden de a miles, una tinta que se pega al metal, papel y una prensa de vino. Después de ella, los libros se volvieron baratos, las ideas viajaron rápido y mucha más gente aprendió a leer.',
    exam: ['tipos_moviles', 'vida_gutenberg'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'tipos_moviles', field: 'historia', name: 'Los tipos móviles', topic: 'gutenberg', ability: 'carta_forma',
    summary: 'En vez de tallar una página entera en madera, cada letra es una pieza suelta de metal, un tipo, que se ordena para formar las líneas y después se desarma para usarla otra vez. Para hacerla, se talla la letra en la punta de un punzón de acero, se golpea contra un bloque de cobre (la matriz), se pone la matriz en un molde de mano y se echa metal fundido: plomo, estaño y antimonio, que funde fácil y se endurece rápido. Así salen miles de letras iguales. La cara de cada tipo está al revés, como en un espejo: al apretarla contra el papel, sale al derecho. Por eso la forma (las líneas ya armadas) se lee de derecha a izquierda, y los cajistas cuidaban de no confundir la b con la d ni la p con la q. Las letras se guardaban en cajas con casillas: arriba la «caja alta» (mayúsculas) y abajo la «caja baja» (minúsculas).',
    example: ['Para imprimir «lux», en la forma va x, u, l de izquierda a derecha, cada letra al revés.', 'La Biblia de Gutenberg usó unas 290 piezas distintas: mayúsculas, minúsculas, ligaduras y abreviaturas.'] },
  { id: 'prensa', field: 'historia', name: 'La prensa y la tinta', topic: 'gutenberg',
    summary: 'Gutenberg adaptó las prensas de tornillo que se usaban para el vino y el aceite: un tornillo de madera baja una tabla plana (la platina) y aprieta el papel contra la forma, parejo y fuerte. La tinta de los copistas, hecha con agua, resbalaba sobre el metal, así que hizo una tinta espesa al aceite, con hollín, que se pegaba a las letras. Se ponía con dos balas de cuero rellenas de lana. El papel se mojaba un poco antes para que tomara mejor la tinta, y después se colgaba a secar. Con dos personas, una prensa podía sacar cientos de pliegos por día.',
    example: ['Las prensas de vino del Rin apretaban las uvas con un tornillo enorme: la misma idea, para el papel.', 'En inglés, a los periódicos todavía se les llama «the press», la prensa.'] },
  { id: 'copistas', field: 'historia', name: 'Antes de la imprenta', topic: 'gutenberg',
    summary: 'Antes, cada libro se copiaba a mano. Lo hacían monjes en los scriptoria de los conventos y, más tarde, copistas que cobraban por página: una Biblia podía tomar más de un año. Por eso los libros eran carísimos y pocos sabían leer. El papel llegó de China, a través del mundo islámico, y ya se hacía en Europa. Imprimir tampoco era nuevo: en China se imprimía con planchas de madera talladas, Bi Sheng hizo tipos móviles de barro hacia 1040, y en Corea se imprimió con tipos de metal en 1377 (el Jikji). Lo de Gutenberg fue juntar todo de una manera rápida y barata, con un alfabeto de pocas letras, y por eso se esparció por Europa.',
    example: ['Un copista escribía con pluma de ganso y tinta de agallas de roble.', 'El Jikji, impreso en Corea en 1377, es el libro más antiguo que se conserva hecho con tipos de metal.'] },
  { id: 'biblia', field: 'historia', name: 'La Biblia de 42 líneas', topic: 'gutenberg',
    summary: 'El gran trabajo del taller, terminado hacia 1455: una Biblia en latín, en dos tomos de unas 1280 páginas, a dos columnas de 42 líneas casi siempre (por eso su nombre). Se hicieron unas 180: la mayoría en papel y unas 45 en pergamino, que es piel de ternero. La letra imita a la de los mejores copistas, y las líneas terminan todas parejas, como un muro. Las iniciales en rojo y azul y los adornos se pintaban a mano después, así que no hay dos iguales. Hoy se conservan unas 49.',
    example: ['Las primeras páginas tienen 40 líneas; después subieron a 42 para ahorrar papel.', 'Comienza con el Génesis: «In principio creavit Deus caelum et terram».'] },
  { id: 'vida_gutenberg', field: 'historia', name: 'Gutenberg y su imprenta', topic: 'gutenberg',
    summary: 'Johannes Gensfleisch zur Laden zum Gutenberg nació en Maguncia hacia 1400. Era orfebre. En Estrasburgo hizo espejitos para peregrinos y empezó a probar su invento en secreto. Hacia 1448 volvió a Maguncia; Johann Fust le prestó dinero dos veces, y en 1455 lo llevó a juicio y se quedó con buena parte del taller y con las Biblias. Fust siguió imprimiendo con Peter Schöffer, el ayudante de Gutenberg. En 1462 saquearon Maguncia y los impresores llevaron el oficio a otras ciudades. En 1465 el arzobispo le dio a Gutenberg una pensión de grano, vino y ropa; murió en 1468. Para 1500 había imprentas en más de 250 ciudades de Europa y se habían impreso unos 30 000 títulos: libros de ciencia, mapas, gramáticas, panfletos. Las ideas empezaron a viajar más rápido que nunca.',
    example: ['A los libros impresos antes de 1501 se les llama incunables, «de la cuna».', 'Gutenberg no se hizo rico: casi todo lo que ganó se lo llevaron las deudas.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'historia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // Los tipos móviles
  r({ id: 'mz_tm_1', concept: 'tipos_moviles', kind: 'opcion', prompt: '¿Qué tenían de nuevo los tipos móviles?',
    options: ['Cada letra era una pieza suelta que se ordena y se vuelve a usar', 'Cada página se tallaba entera en madera', 'Las letras se pintaban a mano', 'Se escribía con pluma de ganso'], answer: 0,
    explain: 'Con las mismas piezas se arma una página, se imprime, se desarma y se arma la siguiente.' }),
  r({ id: 'mz_tm_2', concept: 'tipos_moviles', kind: 'vf', prompt: 'En la pieza de metal, la letra está al revés, como en un espejo.', answer: true,
    explain: 'Verdadero: como un sello. Al apretarla contra el papel, sale al derecho.' }),
  r({ id: 'mz_tm_3', concept: 'tipos_moviles', kind: 'ordenar', prompt: 'Ordena cómo se hacía una letra de metal.', level: 2,
    steps: ['Tallar la letra en la punta de un punzón de acero', 'Golpear el punzón contra un bloque de cobre: la matriz', 'Poner la matriz en el molde de mano', 'Echar el metal fundido', 'Sacar la letra ya fría y limarla'],
    explain: 'Con un solo punzón salen miles de letras iguales: esa es la gracia. El metal era plomo, estaño y antimonio.' }),
  // La caja de tipos: componer
  r({ id: 'mz_tc_1', concept: 'tipos_moviles', kind: 'tipos', prompt: 'Una palabra en latín, para probar: lux, «luz». Compón la forma.',
    tipos: { modo: 'componer', texto: 'lux', que: 'una prueba' },
    explain: 'En la forma va x, u, l de izquierda a derecha. Al imprimir se da vuelta y sale «lux».' }),
  r({ id: 'mz_tc_2', concept: 'tipos_moviles', kind: 'tipos', prompt: 'Compón la forma para que salga «libro».',
    tipos: { modo: 'componer', texto: 'libro', que: 'el título' },
    explain: 'o, r, b, i, l: la primera letra del papel queda a la derecha de la forma. Y la b, en el metal, parece una d.' }),
  r({ id: 'mz_tc_3', concept: 'tipos_moviles', kind: 'tipos', prompt: 'Compón la forma para que salga «tinta».',
    tipos: { modo: 'componer', texto: 'tinta', que: 'una etiqueta del taller' },
    explain: 'a, t, n, i, t. Se compone de derecha a izquierda, como si leyeras en un espejo.' }),
  r({ id: 'mz_tc_4', concept: 'tipos_moviles', kind: 'tipos', prompt: 'Compón la forma para que salga «papel». Cuidado con la p.', level: 2,
    tipos: { modo: 'componer', texto: 'papel', que: 'una etiqueta' },
    explain: 'l, e, p, a, p. En el metal la p se ve como una q: hay que elegir la pieza que en espejo dice p.' }),
  r({ id: 'mz_tc_5', concept: 'tipos_moviles', kind: 'tipos', prompt: 'Compón la forma para que salga «prensa».', level: 2,
    tipos: { modo: 'componer', texto: 'prensa', que: 'el cartel del taller' },
    explain: 'a, s, n, e, r, p. La p va al final de la forma: es la primera letra del papel.' }),
  r({ id: 'mz_tc_6', concept: 'tipos_moviles', kind: 'tipos', prompt: 'Compón la forma para que salga «biblia». La b y la d se parecen mucho.', level: 2,
    tipos: { modo: 'componer', texto: 'biblia', que: 'el lomo del libro' },
    explain: 'a, i, l, b, i, b. Cada b del metal se ve como una d: por eso los cajistas miraban cada pieza dos veces.' }),
  r({ id: 'mz_tc_7', concept: 'tipos_moviles', kind: 'tipos', prompt: 'Compón la forma para el lagar del convento: «bodega».', level: 2,
    tipos: { modo: 'componer', texto: 'bodega', que: 'un letrero' },
    explain: 'a, g, e, d, o, b. Aquí están la b y la d juntas: en el metal, cada una parece la otra.' }),
  r({ id: 'mz_tc_8', concept: 'tipos_moviles', kind: 'tipos', prompt: 'Las primeras palabras de la Biblia: «in principio». Compón la forma, con su espacio.', level: 3,
    tipos: { modo: 'componer', texto: 'in principio', que: 'el comienzo del Génesis' },
    explain: 'o, i, p, i, c, n, i, r, p, (espacio), n, i. Hasta el espacio es una pieza de metal: más baja, para que no se entinte.' }),
  // La caja de tipos: leer
  r({ id: 'mz_tl_1', concept: 'tipos_moviles', kind: 'tipos', prompt: 'El cajista dejó esta forma. ¿Qué palabra saldrá en el papel?',
    tipos: { modo: 'leer', texto: 'gloria', que: 'un himno' },
    explain: 'Se lee de derecha a izquierda, dando vuelta cada letra: «gloria».' }),
  r({ id: 'mz_tl_2', concept: 'tipos_moviles', kind: 'tipos', prompt: 'Una forma del taller. ¿Qué saldrá impreso?',
    tipos: { modo: 'leer', texto: 'verbum', que: 'del Evangelio' },
    explain: '«Verbum», «la palabra» en latín. La letra que parece una d, en el papel es una b.' }),
  r({ id: 'mz_tl_3', concept: 'tipos_moviles', kind: 'tipos', prompt: 'Una forma con dos palabras. ¿Qué saldrá?', level: 2,
    tipos: { modo: 'leer', texto: 'pan y vino', que: 'la cuenta de la taberna' },
    explain: '«Pan y vino». La pieza que parece una q, en el papel es una p.' }),
  r({ id: 'mz_tl_4', concept: 'tipos_moviles', kind: 'tipos', prompt: 'Una palabra latina muy corta. ¿Qué saldrá?', level: 2,
    tipos: { modo: 'leer', texto: 'quod', que: 'una gramática latina' },
    explain: '«Quod», «que» en latín. Tiene las cuatro trampas: la q y la p, la b y la d.' }),
  r({ id: 'mz_tl_5', concept: 'tipos_moviles', kind: 'tipos', prompt: 'Una forma larga para una cartilla de leer. ¿Qué saldrá?', level: 3,
    tipos: { modo: 'leer', texto: 'abecedario', que: 'una cartilla para aprender a leer' },
    explain: '«Abecedario». Con la imprenta, las cartillas se volvieron baratas, y más niños aprendieron a leer.' }),
  // La prensa
  r({ id: 'mz_pr_1', concept: 'prensa', kind: 'opcion', prompt: '¿De dónde sacó Gutenberg la idea de su prensa?',
    options: ['De las prensas de tornillo del vino y del aceite', 'De los molinos de viento', 'De los telares', 'De las ruedas de agua'], answer: 0,
    explain: 'Un tornillo baja una tabla y aprieta parejo: sirve igual para las uvas que para el papel.' }),
  r({ id: 'mz_pr_2', concept: 'prensa', kind: 'opcion', prompt: '¿Por qué hizo falta una tinta nueva?', level: 2,
    options: ['La tinta de agua resbalaba sobre el metal; hacía falta una espesa, al aceite', 'Para que fuera de colores', 'Porque la otra era muy cara', 'Para escribir más rápido'], answer: 0,
    explain: 'La tinta de los copistas era para pluma y pergamino. Sobre el metal se corría; la de aceite y hollín se pegaba.' }),
  r({ id: 'mz_pr_3', concept: 'prensa', kind: 'vf', prompt: 'El papel se mojaba un poco antes de imprimir.', answer: true,
    explain: 'Verdadero: húmedo toma mejor la tinta. Después se colgaba a secar.' }),
  // Antes de la imprenta
  r({ id: 'mz_co_1', concept: 'copistas', kind: 'opcion', prompt: 'Antes de la imprenta, ¿cómo se hacía la copia de un libro?',
    options: ['La escribía a mano un copista, página por página', 'Con una fotocopiadora', 'Con una máquina de escribir', 'No se copiaban'], answer: 0,
    explain: 'Monjes en los conventos o copistas que cobraban por página. Por eso los libros eran carísimos.' }),
  r({ id: 'mz_co_2', concept: 'copistas', kind: 'vf', prompt: 'Gutenberg fue el primero del mundo en imprimir con tipos móviles.', answer: false, level: 2,
    explain: 'Falso: en China, Bi Sheng hizo tipos de barro hacia 1040, y en Corea se imprimió con tipos de metal en 1377. Lo de Gutenberg fue juntarlo todo, rápido y barato, y eso se esparció por Europa.' }),
  r({ id: 'mz_co_3', concept: 'copistas', kind: 'opcion', prompt: '¿Cuánto podía tardar un copista en escribir una Biblia entera?', level: 2,
    options: ['Más de un año', 'Un día', 'Una semana', 'Una hora'], answer: 0,
    explain: 'Más de un año de trabajo. En ese tiempo, el taller de Gutenberg imprimía decenas.' }),
  // La Biblia
  r({ id: 'mz_bi_1', concept: 'biblia', kind: 'opcion', prompt: '¿Cuántas líneas tiene casi cada columna de la Biblia de Gutenberg?',
    options: ['42', '12', '100', '7'], answer: 0,
    explain: 'Por eso se la llama la Biblia de 42 líneas. Las primeras páginas tienen 40.' }),
  r({ id: 'mz_bi_2', concept: 'biblia', kind: 'vf', prompt: 'Las iniciales rojas y azules se pintaban a mano, después de imprimir.', answer: true,
    explain: 'Verdadero: por eso no hay dos Biblias de Gutenberg iguales.' }),
  r({ id: 'mz_bi_3', concept: 'biblia', kind: 'opcion', prompt: '¿Cuántas Biblias salieron del taller, más o menos?', level: 2,
    options: ['Unas 180', 'Una sola', 'Un millón', 'Unas 10'], answer: 0,
    explain: 'Unas 180, en papel y en pergamino. Hoy quedan unas 49.' }),
  // Gutenberg
  r({ id: 'mz_vi_1', concept: 'vida_gutenberg', kind: 'opcion', prompt: '¿Cuál era el oficio de Gutenberg?',
    options: ['Orfebre: trabajaba los metales', 'Panadero', 'Marinero', 'Pintor'], answer: 0,
    explain: 'Sabía tallar y fundir metal: justo lo que hacía falta para las letras.' }),
  r({ id: 'mz_vi_2', concept: 'vida_gutenberg', kind: 'vf', prompt: 'Gutenberg se hizo rico con la imprenta.', answer: false, level: 2,
    explain: 'Falso: Fust le ganó un juicio en 1455 y se quedó con buena parte del taller. Al final, el arzobispo le dio una pensión de grano, vino y ropa.' }),
  r({ id: 'mz_vi_3', concept: 'vida_gutenberg', kind: 'opcion', prompt: '¿Qué pasó con la imprenta en los cincuenta años siguientes?', level: 2,
    options: ['Se abrieron imprentas en más de 250 ciudades de Europa', 'Se prohibió para siempre', 'Solo la usó Gutenberg', 'Se olvidó'], answer: 0,
    explain: 'Cuando saquearon Maguncia, en 1462, los impresores se fueron a otras ciudades. Para 1500 se habían impreso unos 30 000 títulos.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'taller_gutenberg', field: 'historia', name: 'El taller de Gutenberg', where: 'Maguncia, hacia 1450',
    text: 'En el Hof zum Humbrecht, una casa de Maguncia, Gutenberg juntó letras de metal fundidas de a miles, una tinta al aceite y una prensa sacada de las de vino. De ahí salió, hacia 1455, la Biblia de 42 líneas. Hoy, en Maguncia, el Museo Gutenberg guarda dos de ellas.' },
  { id: 'dom_maguncia', field: 'historia', name: 'El Dom de Maguncia', where: 'Maguncia, hacia 1450',
    text: 'La catedral de San Martín, de arenisca roja, empezada hacia el año 975 por el arzobispo Willigis, que mandó hacer sus puertas de bronce. Los arzobispos de Maguncia estaban entre los príncipes que elegían al emperador.' },
];

// ----- Maguncia, hacia 1450: el Dom con la plaza del mercado y su pozo, las casas de entramado, el taller de Gutenberg
// con su patio y la fragua, el convento de los copistas, las viñas con el lagar, la muralla y el Rin con sus barcos y
// sus molinos flotantes -----
const maguncia: MapDef = {
  id: 'maguncia', name: 'Maguncia, hacia 1450',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'T....,.,..,.,.............,....,..#rr~~~~~~T',
    'T.ZZZZ,ZZZZ,,,,ZZZZZZZZZZZ.ZZZZZZ.#rr~~~~~~T',
    'TTZZZZ,ZZZZ.T.,ZZZZZZZZZZZ.ZZZZZZ.#rr~~~~~~T',
    'T..,,,,.......,ZZZZZZZZZZZ.ZZZZZZ.#rr~~~~~~T',
    'T.ZZZZ,ZZZZ....ZZZZZZZZZZZ.......ZZrr~~~~~~T',
    'T.ZZZZ.ZZZZ..T.ZZZZZZZZZZZ.,ZZZ,,ZZrr~~~~~~T',
    'T...,...,..,..,ZZZZZZZZZZZ,,ZZZ,,.#rr~~~~~~T',
    'T.,..ZZ.,,.,,,,ZZZZZZZZZZZ..ZZZ,..#rr~~~~~~T',
    'T.,,,ZZ,,...ppppppppppppppppp.,.,,#rr~~~~~~T',
    'T.pppppppppppppppppppppppppppZZZZ.#rr~~~~~~T',
    'T,.,.......ppZZpppppZpppppZZpZZZZ.#rr~~~~~~T',
    'T..,....,..ppppppppppppppppppZZZZ.#rr~~~~~~T',
    'T.T......,.pppppppppppppppppp,,..,#rr~~~~~~T',
    'T.......,,.p...,,,.....,,..T.,.T..#rr~~~~~~T',
    'Tpppppppppppppppppppppppppppppppppppp~~~~~~T',
    'T..,.p.,,.,..,,.p.,.,.p,,.......,.#rr~~~~~~T',
    'T,.ZZZZZ,...,ZZZZZZ,,,pZZZZZZZZZ.,#rr~~~~~~T',
    'T,.ZZZZZ.....ZZZZZZ,,.pZZZZZZZZZ,.#rr~~~~~~T',
    'T,,ZZZZZ..T,.ZZZZZZ.,,pZZZZZZZZZ.,#rr~~~~~~T',
    'T..ZZZZZ,,...ZZZZZZ...ppppppppppp.#rr~~~~~~T',
    'T.,ZZZZZ..,ppppppppZZ,pZZZZZZ...,,#rr~~~~~~T',
    'T..ZZZZZ,..pppppppppp.pZZZZZZ,..T,#rr~~~~~~T',
    'T.,..p.,.,.pppppppppp.pZZZZZZ...,ZZrr~~~~~~T',
    'T,.,.p...,,pppppppppp.pppppppppppZZrr~~~~~~T',
    'T.pppppppp,.,..,,....,pZZZZZZZZZ..#rr~~~~~~T',
    'T...,..,.,,,......,...pZZZZZZZZZ,.#rr~~~~~~T',
    'T...,....T,..T,,,,.T..pZZZZZZZZZ,.#rr~~~~~~T',
    'T..,.,.,,,..,...,...,.p,..,.,.....#rr~~~~~~T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [2, 15],
  structures: [
    { kind: 'dom_maguncia', x: 15, z: 2, w: 11, d: 7 },
    { kind: 'pozo', x: 20, z: 11, w: 1, d: 1 },
    { kind: 'puesto_mercado', x: 13, z: 11, w: 2, d: 1 },
    { kind: 'puesto_mercado', x: 26, z: 11, w: 2, d: 1, color: '#2a5aa8' },
    { kind: 'casa_entramado', x: 27, z: 2, w: 3, d: 3 },
    { kind: 'casa_entramado', x: 30, z: 2, w: 3, d: 3 },
    { kind: 'casa_entramado', x: 28, z: 6, w: 3, d: 3 },
    { kind: 'casa_entramado', x: 29, z: 10, w: 4, d: 3, h: 2, color: '#e8c8a8' },
    { kind: 'casa_entramado', x: 23, z: 17, w: 3, d: 3 },
    { kind: 'casa_entramado', x: 26, z: 17, w: 3, d: 3 },
    { kind: 'casa_entramado', x: 29, z: 17, w: 3, d: 3 },
    { kind: 'casa_entramado', x: 23, z: 21, w: 3, d: 3 },
    { kind: 'casa_entramado', x: 26, z: 21, w: 3, d: 3 },
    { kind: 'casa_entramado', x: 23, z: 25, w: 3, d: 3 },
    { kind: 'casa_entramado', x: 26, z: 25, w: 3, d: 3 },
    { kind: 'casa_entramado', x: 29, z: 25, w: 3, d: 3 },
    { kind: 'taller_imprenta', x: 13, z: 17, w: 6, d: 4 },
    { kind: 'fragua', x: 19, z: 21, w: 2, d: 1 },
    { kind: 'caja_tipos', x: 11, z: 20, w: 2, d: 1, solid: true },
    { kind: 'iglesia_gotica', x: 3, z: 17, w: 5, d: 6 },
    { kind: 'vinedo', x: 2, z: 2, w: 4, d: 2 },
    { kind: 'vinedo', x: 7, z: 2, w: 4, d: 2 },
    { kind: 'vinedo', x: 2, z: 5, w: 4, d: 2 },
    { kind: 'vinedo', x: 7, z: 5, w: 4, d: 2 },
    { kind: 'lagar', x: 5, z: 8, w: 2, d: 2 },
    { kind: 'torre_muralla', x: 33, z: 5, w: 2, d: 2 },
    { kind: 'torre_muralla', x: 33, z: 23, w: 2, d: 2 },
    { kind: 'barco_rin', x: 40, z: 3, w: 1, d: 3 },
    { kind: 'barco_rin', x: 41, z: 18, w: 1, d: 3 },
    { kind: 'molino_barco', x: 38, z: 9, w: 2, d: 3 },
    { kind: 'molino_barco', x: 38, z: 24, w: 2, d: 3 },
  ],
  theme: {
    sky: '#a8c8e8', fog: '#d8dce0', fogDensity: 0.009, ambient: '#e8e4dc', sun: '#fff4e0',
    tiles: { '.': '#7ab05a', ',': '#88bc66', p: '#a89c8c', r: '#8a8478', '~': '#4a7a9a', '#': '#b8806a', Z: '#a89c8c' },
    props: { tree: '#4a8a3a', trunk: '#6a4a2a', rock: '#a89a88', building: '#e8dcc8', roof: '#9a4a32' },
  },
  places: [
    { id: 'dom', name: 'El Dom de San Martín', text: 'La catedral de arenisca roja, con sus torres. Los arzobispos de Maguncia eligen al emperador junto con otros seis príncipes.', x: 20, z: 6, r: 5 },
    { id: 'mercado', name: 'La plaza del mercado', text: 'Panes, coles, quesos y barriles de vino del Rin, al pie del Dom. Alrededor del pozo se cuentan las noticias.', x: 20, z: 11, r: 4 },
    { id: 'taller', name: 'El Hof zum Humbrecht', text: 'Del patio sale olor a metal caliente y a tinta. Adentro, dicen, Gutenberg hace libros sin pluma.', x: 16, z: 21, r: 3 },
    { id: 'convento', name: 'El convento', text: 'En el scriptorium, los copistas escriben a mano, letra por letra, junto a la ventana.', x: 5, z: 21, r: 3 },
    { id: 'vinas', name: 'Las viñas de la cuesta', text: 'Hileras de cepas atadas a sus estacas y, abajo, el lagar con su tornillo enorme.', x: 6, z: 5, r: 4 },
    { id: 'rin', name: 'El Rin', text: 'Barcos con vino y madera bajan hacia Colonia. En la corriente, los molinos flotantes muelen el grano.', x: 39, z: 15, r: 5 },
  ],
  wanderers: [
    { unit: 'schoffer', lines: ['Yo dibujo las letras y el maestro las talla en los punzones. Tienen que ser tan lindas como las de un copista.', 'Una línea mal justificada y toda la columna queda torcida. Por eso usamos abreviaturas: para que las líneas terminen parejas.', 'Desde que bajó la luz morada, las letras salen al revés del molde. ¡Todo lo que imprimimos se lee en espejo!'] },
    { unit: 'vinatera', lines: ['Este año la vendimia viene buena. El lagar aprieta y aprieta, y el mosto corre solo.', '¿El orfebre Gutenberg? Vino a mirar el lagar tres veces. Le interesaba el tornillo, no el vino.', 'Un pliego volador se metió en mi bodega y me manchó un barril entero de tinta.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_gutenberg', x: 13, z: 23, unit: 'gutenberg_1450', facing: 0,
      talks: [
        { if: { notFlag: 'gutenberg_hablo' }, lines: [
          { who: 'gutenberg_1450', text: 'Cierra el portón, por favor. Aquí adentro hay un secreto que vale más que todo el oro del arzobispo.' },
          { who: 'yo', text: '¿Usted es Gutenberg?' },
          { who: 'gutenberg_1450', text: 'Johannes Gensfleisch, de la casa Zum Gutenberg. Orfebre. Y desde hace unos años, otra cosa que todavía no tiene nombre.' },
          { who: 'gutenberg_1450', text: 'Hago libros sin pluma: letras de metal que se ordenan, se entintan y se aprietan contra el papel. Doscientas páginas iguales en lo que un copista escribe una.' },
          { who: 'gutenberg_1450', text: 'Pero desde hace días las letras salen del molde con la cara al derecho, y todo lo que imprimo se lee en espejo. Te enseñaré a componer una forma. Antes, haz tres pruebas: la fundición, el lagar y los copistas.' },
        ], actions: [{ learn: 'carta_forma' }, { codex: 'concepto:tipos_moviles' }, { codex: 'celebre:gutenberg' }, { flag: 'gutenberg_hablo' }, { toast: 'Nueva carta: Forma entintada (repite la secuencia en orden)' }] },
        { if: { all: [{ flag: 'gutenberg_libre' }, { notFlag: 'gutenberg_final' }] }, lines: [
          { who: 'gutenberg_1450', text: 'Las letras vuelven a salir al revés, como tienen que salir, y en el papel se lee derecho. Ya terminamos el Génesis.' },
          { who: 'gutenberg_1450', text: 'Fust dice que el negocio es suyo. Puede ser. Pero la idea ya salió por la ventana, y nadie la va a poder encerrar.' },
          { who: 'gutenberg_1450', text: 'Toma una hoja de la Biblia. Que alguien la lea donde nunca llegó un libro.' },
        ], actions: [{ give: 'hoja_biblia' }, { give: 'brezel', qty: 2 }, { codex: 'concepto:vida_gutenberg' }, { codex: 'lugar:taller_gutenberg' }, { flag: 'gutenberg_final' }] },
        { if: { all: [{ flagsCount: ['exp_fundicion', 'exp_lagar', 'exp_copistas'], min: 3 }, { notFlag: 'exp_tipos' }] }, lines: [
          { who: 'gutenberg_1450', text: 'Metal, prensa y copistas. Ahora, componer.' },
          { who: 'gutenberg_1450', text: 'La caja de tipos está ahí, junto a la pared. Si compones bien unas líneas, te dejo entrar al taller.' },
        ] },
        { if: { flag: 'exp_tipos' }, lines: [{ who: 'gutenberg_1450', text: 'Mi eco está adentro, junto a la prensa. Si la prensa se levanta, no te quedes bajo la platina. Y cuando lluevan las letras, muévete.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'gutenberg_1450', text: 'Siéntate. Toma un brezel y un poco de vino aguado.' }], actions: [{ heal: true }, { toast: 'Gutenberg te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_fust', x: 30, z: 13, unit: 'fust', facing: 0,
      talks: [
        { if: { notFlag: 'fust_hablo' }, lines: [
          { who: 'fust', text: 'Ochocientos florines le presté a ese orfebre. Y ahora me pide otros ochocientos. ¿Sabes cuánto es eso? Una casa entera. Dos.' },
          { who: 'fust', text: 'Si de verdad hace un libro en lo que un copista hace una página, los dos seremos ricos. Si no, el taller será mío. Así son los negocios.' },
        ], actions: [{ flag: 'fust_hablo' }, { codex: 'concepto:biblia' }] },
        { lines: [{ who: 'fust', text: 'Toma, un brezel. No digas que Fust es tacaño.' }], actions: [{ heal: true }, { toast: 'Fust te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_copista', x: 4, z: 24, unit: 'copista', facing: 0,
      talks: [
        { if: { notFlag: 'copista_hablo' }, lines: [
          { who: 'copista', text: 'Llevo catorce meses con esta Biblia. Me quedan los profetas, los Evangelios y las cartas. Si Dios quiere, la termino antes del invierno que viene.' },
          { who: 'copista', text: 'Dicen que el orfebre de la calle de abajo hace doscientas en ese tiempo. No sé si alegrarme o preocuparme.' },
        ], actions: [{ flag: 'copista_hablo' }, { codex: 'concepto:copistas' }] },
        { lines: [{ who: 'copista', text: 'Descansa un poco en el claustro. Aquí siempre hay silencio.' }], actions: [{ heal: true }, { toast: 'El copista te cura' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_fundicion', x: 19, z: 22, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_fundicion' }, lines: [{ who: 'narrador', text: 'La fragua del orfebre. En la mesita, moldes de mano abiertos y letras recién fundidas, todavía tibias, con la cara al derecho. Ahí está el error.' }],
          actions: [{ reto: { concepts: ['tipos_moviles'], count: 2, pass: 2, title: 'La fundición' }, onPass: [{ flag: 'exp_fundicion' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'El metal se enfría mal. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Las letras salen otra vez con la cara al revés, como en un sello.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_lagar', x: 7, z: 9, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_lagar' }, lines: [{ who: 'narrador', text: 'El lagar de la cuesta. La viga está atascada y el tornillo de madera no gira. Alguien dejó al lado un dibujo: el mismo tornillo, apretando una hoja de papel.' }],
          actions: [{ reto: { concepts: ['prensa'], count: 2, pass: 2, title: 'El lagar' }, onPass: [{ flag: 'exp_lagar' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'El tornillo no baja. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El tornillo gira y la viga baja pareja. Igual que una platina.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_copistas', x: 6, z: 23, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_copistas' }, lines: [{ who: 'narrador', text: 'La puerta del scriptorium. Adentro, un atril con una Biblia a medio copiar, un tintero volcado y una pluma de ganso partida.' }],
          actions: [{ reto: { concepts: ['copistas'], count: 2, pass: 2, title: 'Los copistas' }, onPass: [{ flag: 'exp_copistas' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'La tinta se corre. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El copista sigue con su Biblia, letra por letra.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_tipos', x: 12, z: 21, model: 'oculto',
      talks: [
        { if: { all: [{ flagsCount: ['exp_fundicion', 'exp_lagar', 'exp_copistas'], min: 3 }, { notFlag: 'exp_tipos' }] },
          lines: [{ who: 'narrador', text: 'La caja de tipos, con sus casillas llenas de letras de metal, y un componedor de latón. Hay que componer unas líneas de prueba sin que salgan en espejo.' }],
          actions: [{ minijuego: { tipo: 'tipos', concepts: ['tipos_moviles'], title: 'La caja de Gutenberg' },
            onWin: [{ flag: 'exp_tipos' }, { give: 'brezel' }, { toast: '¡Las líneas salen derechas! Gutenberg te abre el portón del taller' }], onLose: [{ toast: 'La forma se compone de derecha a izquierda. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_tipos' }, lines: [{ who: 'narrador', text: 'La caja de tipos de Gutenberg. ¿Componer otra línea?' }],
          actions: [{ minijuego: { tipo: 'tipos', concepts: ['tipos_moviles'], title: 'Otra línea' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'La caja de tipos, cubierta con un paño. Gutenberg quiere primero tus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_claustro', x: 2, z: 22, items: [{ id: 'brezel', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_claustro' },
    { kind: 'chest', id: 'cofre_muelle', x: 33, z: 28, items: [{ id: 'brezel' }], coins: 20 },
    { kind: 'enemy', id: 'tipos_vinas', x: 8, z: 12, group: ['tipo_reves', 'pliego_volador'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'tipos_plaza', x: 25, z: 14, group: ['tipo_reves', 'tipo_reves'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'pliegos_norte', x: 12, z: 7, group: ['pliego_volador', 'pliego_volador'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_casas', x: 30, z: 22, group: ['pliego_volador', 'tipo_reves'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_sur', x: 4, z: 27, group: ['pliego_volador', 'tipo_reves', 'pliego_volador'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_muelle', x: 18, z: 27, group: ['tipo_reves', 'pliego_volador', 'pliego_volador'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'porton_taller', x: 16, z: 21, zone: 'taller_humbrecht', to: [10, 17], label: 'Entrar al taller',
      lockedUnless: { flag: 'exp_tipos' }, locked: 'El portón del taller está cerrado con llave. Gutenberg dijo que primero hicieras sus pruebas.',
    },
    { kind: 'exit', id: 'salida_archivo_mz', x: 1, z: 15, field: 'archivo', zone: 'vestibulo', to: [21, 13], label: 'Volver al Archivo' },
  ],
};

// ----- El taller del Hof zum Humbrecht (arena): la caja de tipos contra la pared del norte, dos prensas, las cuerdas
// con pliegos secándose y la mesa del medio libre para pelear -----
const taller: MapDef = {
  id: 'taller_humbrecht', name: 'El taller de Gutenberg', music: 'combate',
  rows: [
    '#####################',
    '#ZZZZZZZZZZZZZZZZZZZ#',
    '#fffffffffffffffffff#',
    '#ZZfffffffffffffffZZ#',
    '#ZZfffffffffffffffZZ#',
    '#fffffffffffffffffff#',
    '#ffffffpfffffpffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#ffffffpfffffpffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#ffffffpfffffpffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#####################',
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'caja_tipos', x: 1, z: 1, w: 19, d: 1 },
    { kind: 'prensa_imprenta', x: 1, z: 3, w: 2, d: 2 },
    { kind: 'prensa_imprenta', x: 18, z: 3, w: 2, d: 2 },
    { kind: 'pliegos_secando', x: 1, z: 18, w: 8, d: 1 },
    { kind: 'pliegos_secando', x: 12, z: 18, w: 8, d: 1 },
  ],
  theme: {
    sky: '#2a2420', fog: '#3a3028', fogDensity: 0.013, ambient: '#e8d8b8', sun: '#fff0d0',
    tiles: { f: '#8a6a4a', p: '#5a4a3a', '#': '#c8b8a0', Z: '#8a6a4a' },
    props: { tree: '#6a8a4a', trunk: '#6a5a4a', rock: '#b8a888', building: '#c8b898', roof: '#8a6a4a' },
  },
  places: [{ id: 'taller', name: 'El taller de Gutenberg', text: 'Huele a aceite de linaza, a metal y a papel mojado. Contra la pared, la caja de tipos; a los lados, las prensas.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_gutenberg', x: 10, z: 8, group: ['eco_gutenberg_1450'], level: 5, boss: true,
      intro: [
        { who: 'eco_gutenberg_1450', text: '¿Para qué mil libros, si nadie sabe leer? Que cada libro vuelva a copiarse a mano, y que solo lean los que ya leen.' },
        { who: 'yo', text: 'Por eso: con libros baratos, más gente va a aprender. Y lo que uno piensa va a llegar más lejos.' },
        { who: 'eco_gutenberg_1450', text: '¡Entonces que todo te salga en espejo!' },
        { who: 'gutenberg_1450', text: '(Desde el portón) ¡Si la prensa se levanta, no te quedes bajo la platina! ¡Y cuando lluevan las letras, muévete!' },
      ],
      onWin: [{ flag: 'gutenberg_libre' }, { celebre: 'gutenberg' }, { fichas: 2 }, { toast: '¡El eco se calma: Gutenberg queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_gutenberg_libre', x: 10, z: 11, unit: 'c_gutenberg', if: { flag: 'gutenberg_libre' },
      talks: [
        { if: { notFlag: 'gutenberg_libre_hablo' }, lines: [
          { who: 'c_gutenberg', text: 'Gracias. La Entropía quería que los libros volvieran a ser de unos pocos, y las ideas se quedaran quietas.' },
          { who: 'c_gutenberg', text: 'Una letra sola no dice nada. Juntas, en orden, dicen cualquier cosa. Y lo que se imprime ya no se puede encerrar.' },
          { who: 'c_gutenberg', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'gutenberg_libre_hablo' }] },
        { lines: [{ who: 'c_gutenberg', text: 'Letra por letra, cualquier libro.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_taller', x: 10, z: 19, zone: 'maguncia', to: [16, 22], label: 'Salir al patio', lockedUnless: { flag: 'gutenberg_libre' }, locked: 'Un tipo al revés atranca el portón: no te deja salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'historia_gutenberg', name: 'Historia: letra por letra', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz azul hacia Maguncia, hacia 1450', done: { flag: 'zona:maguncia' }, target: 'portal_gutenberg', zone: 'vestibulo' },
      { text: 'Encuentra a Gutenberg en el patio de su taller', done: { flag: 'gutenberg_hablo' }, target: 'npc_gutenberg', zone: 'maguncia' },
      { text: 'Haz las tres pruebas: la fundición, el lagar y los copistas', done: { flagsCount: ['exp_fundicion', 'exp_lagar', 'exp_copistas'], min: 3 } },
      { text: 'Compón unas líneas en la caja de tipos', done: { flag: 'exp_tipos' }, target: 'mesa_tipos', zone: 'maguncia' },
      { text: 'Vence al eco de Gutenberg en el taller', done: { flag: 'gutenberg_libre' }, target: 'porton_taller', zone: 'maguncia' },
      { text: 'Habla con Gutenberg, ya libre', done: { flag: 'gutenberg_libre_hablo' }, target: 'npc_gutenberg_libre', zone: 'taller_humbrecht' },
      { text: 'Vuelve con Gutenberg al patio', done: { flag: 'gutenberg_final' }, target: 'npc_gutenberg', zone: 'maguncia' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_gutenberg' }, { toast: 'Época completa: Maguncia, hacia 1450. Gutenberg se une a tus célebres.' }],
  },
  {
    id: 'claustro', name: 'Detrás del claustro', startIf: { flag: 'gutenberg_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido detrás del convento', done: { flag: 'secreto_claustro' } }],
    reward: [{ coins: 20 }],
  },
];

export const GUTENBERG = { units, abilities, items, maps: [maguncia, taller], concepts, challenges, celebrities: [], landmarks, quests };
