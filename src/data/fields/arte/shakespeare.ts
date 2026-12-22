// Arte, época 5: Londres, 1599. William Shakespeare tiene 35 años y es actor, poeta y socio de la compañía del Lord
// Chamberlain. Ese invierno, los actores desarmaron su viejo teatro, The Theatre, cruzaron las vigas por el Támesis
// congelado y, con ellas, levantaron en Bankside, al sur del río, un teatro nuevo: el Globo. Ahí se estrena este año
// Julio César, y Shakespeare escribe Enrique V, Como gustéis y, pronto, Hamlet. Al norte, la City con la vieja catedral
// de San Pablo (donde se venden los libros); en medio, el Puente de Londres con casas encima. La Entropía soltó aquí
// al eco de Shakespeare, que quiere que nadie sea nadie: calaveras que se ríen solas, árboles de utilería que caminan
// y una compañía que ya no sabe quién hace cada papel. Hay tres pruebas (el teatro, las obras y las palabras), el
// minijuego El reparto y el eco en el Globo, donde se transforma en la O de madera e invoca el Globo. Rigor: escolar.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import type { RepartoDef } from '../../../game/reparto';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Shakespeare)
  { id: 'carta_doble_papel', name: 'Doble papel', icon: 'triple', field: 'arte', description: 'Sale de escena por una puerta y entra por la otra con otro disfraz: dos golpes desde dos lados. En el QTE, recuerda el orden de las entradas.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 5, hits: 2, cost: 3, cooldown: 2, fx: 'slash', qte: 'memoria', color: '#b07aff', concept: 'reparto' },
  // Enemigos
  { id: 'risa_hueca', name: 'Risa hueca', field: 'arte', description: 'Una carcajada de calavera, de lejos, que da escalofríos.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#ece4cc' },
  { id: 'ramazo', name: 'Ramazo de utilería', field: 'arte', description: 'Gira con sus ramas de tabla y golpea alrededor.', element: 'fisico', kind: 'attack', shape: 'around', range: 0, area: 1.3, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#3a7a3a', status: [{ id: 'ralentizado', turns: 1, chance: 0.25 }] },
];

const items: ItemDef[] = [
  { id: 'tabla_entradas', name: 'La tabla de entradas', field: 'arte', kind: 'reliquia', rarity: 'historico', color: '#b07aff', perks: { energy: 0.06, killHeal: 2 },
    description: 'Una tabla de madera con un papel clavado: cada escena, quién entra y por qué puerta.',
    lore: 'Detrás del escenario de los teatros isabelinos se colgaba un «plot»: un papel grande con la lista de escenas y los actores que entraban en cada una. Así, con pocos actores y muchos papeles, nadie se equivocaba de disfraz.' },
  { id: 'avellanas', name: 'Avellanas tostadas', field: 'arte', kind: 'consumible', description: 'Un puñado de avellanas, lo que comía el público de pie en el patio del Globo. Recupera 25 de vida.', heal: 25, color: '#a8784a' },
];

const SHAKE_MODEL: UnitDef['model'] = { skin: '#f0c8a8', body: '#2a1e18', legs: '#2a1e18', accent: '#5a3a28', hair: { style: 'bardo', color: '#5a3a20' }, top: 'doublet', accessories: ['collar', 'goatee', 'earrings'], accessoryColor: '#f4f0e8', head: 'egg', mouth: 'smile', gear: { main: { shape: 'quill', color: '#f4f0e8' } } };

const units: UnitDef[] = [
  {
    id: 'shakespeare_1599', name: 'Shakespeare', title: 'Actor y poeta, 35 años', field: 'arte',
    model: SHAKE_MODEL,
    stats: { hp: 26, atk: 5, def: 3, mov: 3, spd: 6, energy: 7 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Stratford-upon-Avon, hijo de un guantero. Llegó a Londres sin nombre ni dinero, y hoy es el poeta más famoso de la ciudad. Actúa en papeles chicos, escribe dos obras por año y es socio del teatro nuevo.',
  },
  {
    id: 'richard_burbage', name: 'Richard Burbage', title: 'El primer actor', field: 'arte',
    model: { skin: '#f0c8a8', body: '#5a1e2a', legs: '#2a1e18', accent: '#e8c040', hair: { style: 'wavy', color: '#3a2418' }, top: 'doublet', accessories: ['collar', 'beard'], accessoryColor: '#f4f0e8', mouth: 'smirk', brow: 'thick', build: 'broad', gear: { main: { shape: 'sword', color: '#c8c8d0' } } },
    stats: { hp: 24, atk: 5, def: 3, mov: 3, spd: 5, energy: 5 }, element: 'fisico', abilities: [],
    bio: 'El actor estrella de la compañía. Hará los grandes papeles que escribe Shakespeare: Hamlet, Otelo, el rey Lear. Su padre construyó The Theatre, el teatro que acaban de desarmar y cruzar por el río.',
  },
  {
    id: 'aprendiz_dama', name: 'Aprendiz de la compañía', title: 'Hace los papeles de mujer', field: 'arte',
    model: { skin: '#f4d0b8', body: '#c8a0c8', legs: '#c8a0c8', accent: '#f4f0e8', hair: { style: 'ringlets', color: '#c8862a' }, top: 'dress', accessories: ['collar'], accessoryColor: '#f4f0e8', mouth: 'smile', build: 'kid' },
    stats: { hp: 18, atk: 3, def: 2, mov: 3, spd: 6, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Un chico de trece años que vive con un actor de la compañía y aprende el oficio. En 1599 las mujeres no podían actuar en Inglaterra: Julieta, Rosalinda y Lady Macbeth las hacían muchachos como él.',
  },
  {
    id: 'apuntador', name: 'Apuntador', title: 'Guarda el libro de la obra', field: 'arte',
    model: { skin: '#e8b890', body: '#3a3a42', legs: '#2a2a30', accent: '#f0e8d8', hair: { style: 'receding', color: '#8a7a68' }, top: 'doublet', accessories: ['collar'], accessoryColor: '#f0e8d8', mouth: 'serious', build: 'slim', gear: { main: { shape: 'scroll', color: '#f0e8d8' } } },
    stats: { hp: 18, atk: 3, def: 2, mov: 3, spd: 4, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Guarda la única copia completa de cada obra (los actores solo tienen su parte) y cuelga detrás del escenario la tabla de entradas: quién sale en cada escena.',
  },
  {
    id: 'barquero', name: 'Barquero del Támesis', title: 'Lleva al público a los teatros', field: 'arte',
    model: { skin: '#d8a882', body: '#4a5a3a', legs: '#3a3028', accent: '#c8a070', hair: { style: 'messy', color: '#5a3a22' }, accessories: ['cap', 'stubble'], accessoryColor: '#3a3a3a', top: 'shirt', mouth: 'smile', build: 'broad' },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Rema un bote entre las escaleras de la City y las de Bankside. Los días de teatro cruza cientos de personas; los días sin teatro, casi nadie.',
  },
  {
    id: 'avellanera', name: 'Avellanera', title: 'Vende avellanas en el patio', field: 'arte',
    model: { skin: '#e8b890', body: '#6a4a3a', legs: '#4a3a30', accent: '#f0e8d8', hair: { style: 'updo', color: '#7a4a2a' }, accessories: ['headscarf'], accessoryColor: '#f0e8d8', top: 'dress', mouth: 'smile' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Vende avellanas y manzanas entre el público de a pie. Al final de cada función, el patio queda alfombrado de cáscaras.',
  },
  {
    id: 'calavera_yorick', name: 'Calavera de Yorick', title: 'Se ríe sola', field: 'arte',
    model: { shape: 'monster', monster: 'yorick', skin: '#ece4cc', body: '#ece4cc', accent: '#c8302a', eyes: '#c23cff', scale: 0.85 },
    stats: { hp: 14, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['risa_hueca'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'avellanas', chance: 0.2 }],
    bio: 'La calavera de utilería de la compañía, de yeso pintado. La Entropía le puso un gorro de bufón y ahora se ríe de todo, y de nada.',
    lesson: 'En Hamlet, el príncipe levanta en el cementerio la calavera de Yorick, el bufón que lo hacía reír de niño, y piensa en lo que queda de las personas. Es una de las escenas más famosas del teatro.',
  },
  {
    id: 'arbol_utileria', name: 'Árbol de utilería', title: 'El bosque que camina', field: 'arte',
    model: { shape: 'monster', monster: 'utileria', skin: '#3a7a3a', body: '#3a7a3a', accent: '#8a5a32', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['ramazo'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Un árbol de tablas pintadas, de los que se sacan al escenario para decir «esto es un bosque». La Entropía le dio ruedas y ganas de caminar.',
    lesson: 'El teatro isabelino casi no tenía decorados: lo que no se veía, lo decían las palabras. En Macbeth, el bosque de Birnam «camina» hacia el castillo: son soldados escondidos detrás de ramas.',
  },
  {
    id: 'eco_shakespeare_1599', name: 'El eco de Shakespeare', title: 'Que nadie sea nadie', field: 'arte',
    model: { ...SHAKE_MODEL, mouth: 'frown', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'quill', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 76, atk: 7, def: 4, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['ser_o_no_ser', 'risa_hueca', 'ramazo'],
    special: { name: 'No ser', shout: '¡No ser! ¡Esa es la respuesta!', color: '#b07aff', every: 13, steps: [
      { kind: 'summon', ids: ['calavera_yorick'] }, { kind: 'zones', at: 0.4, pattern: 'anillos', power: 5, color: '#b07aff' } ] },
    boss: true, xp: 120, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'La O de madera', text: 'El eco abre los brazos y el teatro entero se le pega al cuerpo: las galerías, la paja del techo, la bandera. Se levanta el Globo vivo, con dos ventanas por ojos.', minijuego: 'reparto',
        arena: { sky: '#1a1424', fog: '#2a2034', light: '#e8c070' },
        model: { shape: 'monster', monster: 'o_madera', skin: '#f0e8d4', body: '#f0e8d4', accent: '#c8a060', eyes: '#c23cff', scale: 1.3 },
        summon: ['arbol_utileria', 'calavera_yorick'] },
      { atHp: 0.3, name: 'El Globo', text: 'Todo el teatro se vuelve un escenario, y el escenario, el mundo entero.', haste: 1.15, special: INVOCACIONES.shakespeare,
        hazard: { name: 'Truenos de utilería', every: 4, count: 3, power: 5, color: '#c8c8ff', status: [{ id: 'confundido', turns: 1, chance: 0.25 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Shakespeare. Quiere que nadie sea nadie: actores sin papel, papeles sin actor, palabras que no dicen nada.',
    lesson: 'Shakespeare era actor además de autor, y en sus obras cada personaje tiene su propia voz, desde los reyes hasta los sepultureros. Ponerse en el lugar de otro es lo que hace un actor, y también lo que hace una buena persona.',
    exam: ['reparto', 'vida_shakespeare'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'globo', field: 'arte', name: 'El teatro del Globo', topic: 'shakespeare',
    summary: 'En diciembre de 1598, la compañía de Shakespeare desarmó su viejo teatro, The Theatre, al norte de Londres, porque el dueño del terreno no les renovaba el contrato. Cruzaron las vigas por el Támesis y en 1599 levantaron con ellas el Globo, en Bankside, al sur del río. Era un anillo de madera de unos veinte lados y tres pisos de galerías, con techo de paja y el patio al aire libre. El público pobre pagaba un penique y miraba de pie alrededor del escenario; por más, se sentaba en las galerías. Las funciones eran de día, con la luz del sol, y una bandera en lo alto avisaba que había obra. Cabían unas 3000 personas.',
    example: ['En 1613 un cañonazo de utilería prendió el techo de paja y el Globo se quemó entero en una hora. Lo reconstruyeron al año siguiente.', 'El Globo de hoy, en Londres, es una reconstrucción de 1997, cerca de donde estaba el original.'] },
  { id: 'reparto', field: 'arte', name: 'El reparto y los papeles dobles', topic: 'shakespeare', ability: 'carta_doble_papel',
    summary: 'Una compañía isabelina tenía unos doce a quince actores, y una obra podía tener treinta personajes o más. Por eso casi todos hacían varios papeles: doblaban. La regla es sencilla: un actor no puede hacer dos personajes que están juntos en escena al mismo tiempo. El que moría en el tercer acto volvía en el quinto como otro, con otra ropa y otra barba. Detrás del escenario se colgaba una tabla con las escenas y quién entraba en cada una. Los papeles de mujer los hacían muchachos aprendices, porque las mujeres no podían actuar en el teatro inglés hasta 1660. En los ejercicios, las obras están simplificadas: pocas escenas y pocos personajes.',
    example: ['En Julio César, el actor de César, que muere a mitad de la obra, puede volver como Octavio.', 'Dice la tradición que el propio Shakespeare hacía de Fantasma en Hamlet.'] },
  { id: 'obras_shakespeare', field: 'arte', name: 'Las obras de Shakespeare', topic: 'shakespeare',
    summary: 'Shakespeare escribió unas 37 obras de teatro, de tres tipos: tragedias, donde el héroe cae por sus errores (Romeo y Julieta, Hamlet, Otelo, Macbeth, El rey Lear); comedias, con enredos, disfraces y bodas al final (Sueño de una noche de verano, Como gustéis, Noche de reyes); e historias, sobre los reyes de Inglaterra (Ricardo III, Enrique V). Además escribió 154 sonetos. Mezclaba reyes y bufones, risa y tristeza en la misma obra. En 1599 se estrenó Julio César en el Globo, y ese año escribió también Enrique V y Como gustéis.',
    example: ['Romeo y Julieta pasa en Verona, Hamlet en Dinamarca y Julio César en Roma: casi nunca escribía sobre Londres.', 'Sus obras se juntaron en un libro, el Primer Folio, en 1623, siete años después de su muerte, gracias a dos compañeros de su compañía.'] },
  { id: 'palabras_verso', field: 'arte', name: 'El verso y las palabras', topic: 'shakespeare',
    summary: 'Shakespeare escribía casi todo en verso: líneas de diez sílabas donde una débil y una fuerte se alternan, como un latido (da-DUM, da-DUM, da-DUM, da-DUM, da-DUM), el pentámetro yámbico. Los nobles suelen hablar en verso y los criados y bufones en prosa, sin medida. Para lo que no había palabra, inventaba o estrenaba una: se le atribuyen cientos de palabras y frases del inglés que se usan todavía. Sus frases famosas se citan en todos los idiomas: «Ser o no ser, esa es la cuestión» (Hamlet) o «El mundo entero es un escenario» (Como gustéis, de 1599).',
    example: ['«Algo huele a podrido en Dinamarca» y «Mucho ruido y pocas nueces» se dicen en castellano sin saber que vienen de él.', 'Un soneto tiene 14 versos; los de Shakespeare terminan con dos versos que riman entre sí.'] },
  { id: 'vida_shakespeare', field: 'arte', name: 'Shakespeare, el de Stratford', topic: 'shakespeare',
    summary: 'William Shakespeare (1564-1616) nació en Stratford-upon-Avon, hijo de un guantero. Fue a la escuela del pueblo, donde aprendió latín, y a los 18 se casó con Anne Hathaway; tuvieron tres hijos. Hacia 1590 ya estaba en Londres como actor y autor. Fue socio de la compañía del Lord Chamberlain (después, los Hombres del Rey) y del teatro del Globo, y con eso se hizo rico. Escribió unas 37 obras y 154 sonetos. Hacia 1613 volvió a Stratford, donde murió en 1616, el mismo año que Cervantes. De su vida se sabe poco; de sus obras, casi todo.',
    example: ['Su único hijo varón, Hamnet, murió a los 11 años, en 1596. Pocos años después escribió Hamlet.', 'Se conservan solo seis firmas suyas, y las escribía de formas distintas.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'arte' } as ChallengeDef);
const rp = (x: RepartoDef) => x;
const challenges: ChallengeDef[] = [
  // El reparto: qué papel puede doblar
  r({ id: 'sh_rd_1', concept: 'reparto', kind: 'reparto', prompt: 'Julio César. El actor de César muere a mitad de la obra. ¿Qué papel puede hacer después?',
    reparto: rp({ modo: 'doblar', obra: 'Julio César', doble: 'César', escenas: [['César', 'Antonio', 'Calpurnia', 'Adivino', 'Bruto', 'Casio'], ['Bruto', 'Casio'], ['César', 'Bruto', 'Casio', 'Antonio'], ['Antonio', 'Octavio'], ['Bruto', 'Casio', 'Octavio', 'Antonio']] }),
    explain: 'Octavio entra después de que César muere y nunca está con él: el mismo actor vuelve con otra ropa.' }),
  r({ id: 'sh_rd_2', concept: 'reparto', kind: 'reparto', prompt: 'Hamlet. El actor del Fantasma (dicen que era Shakespeare) busca otro papel. ¿Cuál puede hacer?', level: 2,
    reparto: rp({ modo: 'doblar', obra: 'Hamlet', doble: 'Fantasma', escenas: [['Horacio', 'Fantasma'], ['Claudio', 'Gertrudis', 'Hamlet', 'Polonio'], ['Hamlet', 'Fantasma', 'Horacio'], ['Hamlet', 'Gertrudis', 'Polonio', 'Fantasma'], ['Hamlet', 'Horacio', 'Claudio', 'Gertrudis']] }),
    explain: 'Claudio: el Fantasma y Claudio nunca están juntos. El rey muerto y el hermano que lo mató, en el mismo actor.' }),
  r({ id: 'sh_rd_3', concept: 'reparto', kind: 'reparto', prompt: 'Romeo y Julieta. Mercucio muere en el tercer acto. ¿Qué papel puede hacer su actor?', level: 2,
    reparto: rp({ modo: 'doblar', obra: 'Romeo y Julieta', doble: 'Mercucio', escenas: [['Romeo', 'Mercucio', 'Teobaldo'], ['Julieta', 'Nodriza', 'Romeo', 'Mercucio', 'Teobaldo', 'Paris'], ['Romeo', 'Julieta'], ['Romeo', 'Fray Lorenzo'], ['Julieta', 'Fray Lorenzo', 'Paris']] }),
    explain: 'Fray Lorenzo: es el único que nunca está en escena con Mercucio. En la fiesta de los Capuleto están casi todos.' }),
  r({ id: 'sh_rd_4', concept: 'reparto', kind: 'reparto', prompt: 'Sueño de una noche de verano. El actor de Teseo, el duque, busca otro papel.', level: 3,
    reparto: rp({ modo: 'doblar', obra: 'Sueño de una noche de verano', doble: 'Teseo', escenas: [['Teseo', 'Hipólita', 'Egeo', 'Hermia', 'Lisandro'], ['Lanzadera'], ['Oberón', 'Lisandro', 'Hermia'], ['Oberón', 'Lanzadera'], ['Teseo', 'Hipólita', 'Lanzadera', 'Hermia', 'Lisandro']] }),
    explain: 'Oberón, el rey de las hadas. El duque de día y el rey del bosque de noche: un doble que muchas compañías siguen haciendo.' }),
  // Cuántos actores hacen falta
  r({ id: 'sh_rm_1', concept: 'reparto', kind: 'reparto', prompt: 'Julio César. ¿Cuántos actores hacen falta como mínimo?',
    reparto: rp({ modo: 'minimo', obra: 'Julio César', escenas: [['César', 'Antonio', 'Calpurnia', 'Adivino', 'Bruto', 'Casio'], ['Bruto', 'Casio'], ['César', 'Bruto', 'Casio', 'Antonio'], ['Antonio', 'Octavio'], ['Bruto', 'Casio', 'Octavio', 'Antonio']] }),
    explain: 'Seis: en la primera escena hay seis personajes juntos, así que menos no alcanza. Y con seis basta, porque el actor de César vuelve como Octavio.' }),
  r({ id: 'sh_rm_2', concept: 'reparto', kind: 'reparto', prompt: 'Macbeth. ¿Cuántos actores hacen falta como mínimo?', level: 2,
    reparto: rp({ modo: 'minimo', obra: 'Macbeth', escenas: [['Macbeth', 'Banquo', 'Bruja 1', 'Bruja 2', 'Bruja 3'], ['Macbeth', 'Lady Macbeth'], ['Macbeth', 'Lady Macbeth', 'Banquo'], ['Macduff', 'Malcolm'], ['Macbeth', 'Macduff']] }),
    explain: 'Cinco: las tres brujas, Macbeth y Banquo están juntos al principio. Después, las brujas pueden volver como Lady Macbeth, Macduff o Malcolm.' }),
  r({ id: 'sh_rm_3', concept: 'reparto', kind: 'reparto', prompt: 'Como gustéis, la comedia de 1599. ¿Cuántos actores hacen falta?', level: 2,
    reparto: rp({ modo: 'minimo', obra: 'Como gustéis', escenas: [['Rosalinda', 'Celia', 'Toque'], ['Orlando', 'Duque', 'Jaques'], ['Rosalinda', 'Orlando'], ['Jaques', 'Toque'], ['Rosalinda', 'Celia', 'Orlando', 'Duque']] }),
    explain: 'Cuatro: la última escena junta a cuatro, y con cuatro alcanza. El actor de Toque puede hacer también de Orlando, y el de Jaques, de Rosalinda: nunca coinciden.' }),
  r({ id: 'sh_rm_4', concept: 'reparto', kind: 'reparto', prompt: 'Enrique V, también de 1599. ¿Cuántos actores hacen falta como mínimo?', level: 3,
    reparto: rp({ modo: 'minimo', obra: 'Enrique V', escenas: [['Coro'], ['Enrique', 'Exeter', 'Canterbury'], ['Pistol', 'Nym', 'Bardolph'], ['Enrique', 'Pistol'], ['Catalina', 'Alicia'], ['Enrique', 'Catalina', 'Alicia', 'Exeter']] }),
    explain: 'Cuatro: la última escena junta a cuatro. El Coro, que habla solo, puede volver como Enrique, y los soldados de taberna como cortesanos o como Catalina.' }),
  // Repartir sin choques
  r({ id: 'sh_rr_1', concept: 'reparto', kind: 'reparto', prompt: 'Una escena de Julio César con pocos actores. Reparte los papeles sin choques.',
    reparto: rp({ modo: 'repartir', obra: 'Julio César', escenas: [['César', 'Bruto', 'Casio'], ['Bruto', 'Porcia'], ['Casio', 'Antonio'], ['Antonio', 'Octavio']] }),
    explain: 'Por ejemplo: un actor hace César, Porcia y Antonio (nunca coinciden); otro, Bruto y Octavio; y el tercero, Casio.' }),
  r({ id: 'sh_rr_2', concept: 'reparto', kind: 'reparto', prompt: 'Hamlet, para una compañía de pueblo. Reparte los papeles.', level: 2,
    reparto: rp({ modo: 'repartir', obra: 'Hamlet', escenas: [['Hamlet', 'Fantasma'], ['Hamlet', 'Ofelia', 'Polonio'], ['Claudio', 'Gertrudis'], ['Hamlet', 'Gertrudis', 'Polonio']] }),
    explain: 'Por ejemplo: Hamlet y Claudio para uno; el Fantasma, Ofelia y Gertrudis para otro (un aprendiz con buena voz); y Polonio para el tercero.' }),
  r({ id: 'sh_rr_3', concept: 'reparto', kind: 'reparto', prompt: 'Mucho ruido y pocas nueces. Reparte los papeles.', level: 2,
    reparto: rp({ modo: 'repartir', obra: 'Mucho ruido y pocas nueces', escenas: [['Benedicto', 'Beatriz'], ['Claudio', 'Hero', 'Don Juan'], ['Benedicto', 'Claudio'], ['Beatriz', 'Hero'], ['Don Juan', 'Dogberry']] }),
    explain: 'Por ejemplo: Benedicto, Hero y Dogberry para uno; Beatriz y Claudio para otro; y Don Juan para el tercero.' }),
  r({ id: 'sh_rr_4', concept: 'reparto', kind: 'reparto', prompt: 'Macbeth con tres actores. ¿Quién hace de quién?', level: 3,
    reparto: rp({ modo: 'repartir', obra: 'Macbeth', escenas: [['Bruja 1', 'Bruja 2', 'Bruja 3'], ['Macbeth', 'Banquo'], ['Macbeth', 'Lady Macbeth'], ['Macduff', 'Malcolm'], ['Macbeth', 'Macduff']] }),
    explain: 'Las tres brujas están juntas, así que son tres actores distintos. Después, cada bruja vuelve como otro: por ejemplo, la 1 como Macbeth y Malcolm, la 2 como Banquo, Lady Macbeth y Macduff.' }),
  r({ id: 'sh_rr_5', concept: 'reparto', kind: 'reparto', prompt: 'Romeo y Julieta, en corto. Reparte los papeles.', level: 3,
    reparto: rp({ modo: 'repartir', obra: 'Romeo y Julieta', escenas: [['Romeo', 'Mercucio', 'Teobaldo'], ['Julieta', 'Nodriza'], ['Romeo', 'Julieta'], ['Romeo', 'Fray Lorenzo'], ['Julieta', 'Paris']] }),
    explain: 'Romeo, Mercucio y Teobaldo empiezan juntos: hacen falta tres. Por ejemplo: Romeo, la Nodriza y Paris para uno; Mercucio, Julieta y Fray Lorenzo para otro; y Teobaldo para el tercero.' }),
  // El reparto (preguntas)
  r({ id: 'sh_re_1', concept: 'reparto', kind: 'opcion', prompt: '¿Quién hacía los papeles de mujer en el teatro de Shakespeare?',
    options: ['Muchachos aprendices', 'Actrices', 'Nadie: no había personajes mujeres', 'Marionetas'], answer: 0,
    explain: 'Las mujeres no podían actuar en el teatro inglés hasta 1660. Julieta y Lady Macbeth las hacían chicos.' }),
  r({ id: 'sh_re_2', concept: 'reparto', kind: 'vf', prompt: 'Un actor puede hacer dos personajes que están juntos en la misma escena.', answer: false,
    explain: 'Falso: no puede estar dos veces en el escenario. Solo dobla papeles que nunca coinciden.' }),
  r({ id: 'sh_re_3', concept: 'reparto', kind: 'opcion', prompt: '¿Cuántos actores tenía, más o menos, una compañía como la de Shakespeare?', level: 2,
    options: ['Unos doce a quince', 'Dos o tres', 'Más de cien', 'Uno por personaje, siempre'], answer: 0,
    explain: 'Y las obras tenían treinta personajes o más: por eso doblaban.' }),
  // El Globo
  r({ id: 'sh_gl_1', concept: 'globo', kind: 'opcion', prompt: '¿Con qué construyeron el Globo, en 1599?',
    options: ['Con las vigas de su viejo teatro, cruzadas por el río', 'Con piedra de una catedral', 'Con ladrillos nuevos', 'Con barcos viejos'], answer: 0,
    explain: 'Desarmaron The Theatre, al norte de Londres, y lo volvieron a armar en Bankside, al sur del Támesis.' }),
  r({ id: 'sh_gl_2', concept: 'globo', kind: 'vf', prompt: 'En el Globo las funciones eran de noche, con velas.', answer: false,
    explain: 'Falso: eran de día, con el patio al aire libre. La luz era la del sol.' }),
  r({ id: 'sh_gl_3', concept: 'globo', kind: 'opcion', prompt: '¿Qué avisaba que ese día había función en el Globo?', level: 2,
    options: ['Una bandera en lo alto del teatro', 'Un cañonazo', 'Las campanas de San Pablo', 'Un pregonero en cada calle'], answer: 0,
    explain: 'Desde la City, del otro lado del río, se veía la bandera y la gente tomaba un bote.' }),
  r({ id: 'sh_gl_4', concept: 'globo', kind: 'opcion', prompt: '¿Cuánto pagaba el público que miraba de pie en el patio?', level: 2,
    options: ['Un penique', 'Una libra', 'Nada', 'Un caballo'], answer: 0,
    explain: 'Un penique, lo que costaba un pan. Por más, uno se sentaba en las galerías, bajo techo.' }),
  // Las obras
  r({ id: 'sh_ob_1', concept: 'obras_shakespeare', kind: 'opcion', prompt: '¿Cuál de estas obras es una tragedia de Shakespeare?',
    options: ['Romeo y Julieta', 'Sueño de una noche de verano', 'Como gustéis', 'El Quijote'], answer: 0,
    explain: 'Termina mal para los dos jóvenes. Las otras dos son comedias, y el Quijote es una novela de Cervantes.' }),
  r({ id: 'sh_ob_2', concept: 'obras_shakespeare', kind: 'opcion', prompt: '¿Qué obra de Shakespeare se estrenó en el Globo en 1599?', level: 2,
    options: ['Julio César', 'Hamlet', 'La tempestad', 'Don Juan Tenorio'], answer: 0,
    explain: 'Un viajero suizo, Thomas Platter, la vio en septiembre de 1599 y lo dejó escrito.' }),
  r({ id: 'sh_ob_3', concept: 'obras_shakespeare', kind: 'vf', prompt: 'Shakespeare escribió tragedias, comedias e historias de los reyes de Inglaterra.', answer: true,
    explain: 'Verdadero: tres tipos de obras, unas 37 en total, y además 154 sonetos.' }),
  // El verso y las palabras
  r({ id: 'sh_ve_1', concept: 'palabras_verso', kind: 'opcion', prompt: '¿De qué obra es «Ser o no ser, esa es la cuestión»?',
    options: ['Hamlet', 'Macbeth', 'Romeo y Julieta', 'Julio César'], answer: 0,
    explain: 'Lo dice el príncipe Hamlet, dudando entre actuar o no.' }),
  r({ id: 'sh_ve_2', concept: 'palabras_verso', kind: 'opcion', prompt: '¿Cómo suena el verso de Shakespeare, el pentámetro yámbico?', level: 2,
    options: ['Débil-fuerte cinco veces: da-DUM, da-DUM…', 'Fuerte-fuerte-fuerte', 'Sin ningún ritmo', 'Una sola sílaba larga'], answer: 0,
    explain: 'Diez sílabas que alternan débil y fuerte, como un latido.' }),
  r({ id: 'sh_ve_3', concept: 'palabras_verso', kind: 'vf', prompt: 'Muchas palabras y frases del inglés de hoy aparecen escritas por primera vez en Shakespeare.', answer: true, level: 2,
    explain: 'Verdadero: se le atribuyen cientos. Inventaba o estrenaba palabras cuando no había una que le sirviera.' }),
  // Shakespeare
  r({ id: 'sh_vi_1', concept: 'vida_shakespeare', kind: 'opcion', prompt: '¿Dónde nació Shakespeare?',
    options: ['En Stratford-upon-Avon', 'En Londres', 'En Verona', 'En Dinamarca'], answer: 0,
    explain: 'Un pueblo a unos 150 km de Londres. Verona y Dinamarca son lugares de sus obras.' }),
  r({ id: 'sh_vi_2', concept: 'vida_shakespeare', kind: 'vf', prompt: 'Shakespeare, además de escribir, era actor y socio de su teatro.', answer: true,
    explain: 'Verdadero: actuaba en papeles chicos y era dueño de una parte del Globo. Así se hizo rico.' }),
  r({ id: 'sh_vi_3', concept: 'vida_shakespeare', kind: 'opcion', prompt: '¿Qué otro gran escritor murió el mismo año que Shakespeare, 1616?', level: 2,
    options: ['Miguel de Cervantes', 'Dante', 'Homero', 'Victor Hugo'], answer: 0,
    explain: 'Cervantes murió en abril de 1616, igual que Shakespeare. Por eso el 23 de abril es el Día del Libro.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'globe_theatre', field: 'arte', name: 'El teatro del Globo', where: 'Londres, 1599',
    text: 'Construido en 1599 en Bankside, al sur del Támesis, con las vigas del viejo teatro de la compañía. Un anillo de madera con techo de paja y el patio al aire libre, para unas 3000 personas. Se quemó en 1613 durante una función de Enrique VIII, lo reconstruyeron y lo cerraron en 1642. El de hoy es una reconstrucción de 1997.' },
  { id: 'old_st_pauls', field: 'arte', name: 'La vieja catedral de San Pablo', where: 'Londres, 1599',
    text: 'La catedral gótica de la City, una de las más largas de Europa. Su aguja se quemó por un rayo en 1561. En su patio estaban las librerías de Londres: ahí se vendían las obras de Shakespeare impresas en cuadernillos. Se quemó en el gran incendio de 1666, y en su lugar se levantó la de la cúpula.' },
];

// ----- Londres, 1599: al norte del Támesis, la City con la vieja San Pablo sin aguja y sus calles de casas de
// entramado; el río con botes y el Puente de Londres, con casas encima; al sur, Bankside, con el Globo y el Rose,
// una posada, la iglesia de San Salvador y los barrios de Southwark, y los jardines y los estanques del oeste -----
const londres: MapDef = {
  id: 'londres', name: 'Londres, 1599',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TffffffffffffffffZZZfZZZfZZZZfZZZfZZZfZZZZfT',
    'TffZZZZZZZZZZZZffZZZfZZZfZZZZfZZZfZZZfZZZZfT',
    'TffZZZZZZZZZZZZffZZZfZZZfZZZZfZZZfZZZfZZZZfT',
    'TffZZZZZZZZZZZZffffffffffffffffffffffffffffT',
    'TffZZZZZZZZZZZZffZZZfZZZZffZZZfZZZZfffZZZZfT',
    'TffffffffffffffffZZZfZZZZffZZZfZZZZfffZZZZfT',
    'TffffffffffffffffffffffffffffffffffffffffffT',
    'TppppppppppppppppppppppppppppppppppppppppppT',
    'T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ZbbZ~~~T',
    'T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ZbbZ~~~T',
    'T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ZbbZ~~~T',
    'T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ZbbZ~~~T',
    'T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ZbbZ~~~T',
    'T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ZbbZ~~~T',
    'TppppppppppppppppppppppppppppppppppppppppppT',
    'TppppppppppppppppppppppppppppppppppppppppppT',
    'T,..fffffffff,.,.,..,.,,.,..,...,....pp,...T',
    'T.,..ZZZZZZZ....fffffff.ZZZZ...ZZZZ..pp.ZZZT',
    'T.,..ZZZZZZZ....,ZZZZZ,.ZZZZ...ZZZZ,.pp.ZZZT',
    'T.T.,ZZZZZZZ.,.,.ZZZZZ..ZZZZ,..ZZZZ,.pp.ZZZT',
    'T,..,ZZZZZZZ.,T..ZZZZZ....,.,,.ZZZZZ.pp....T',
    'T..,.ZZZZZZZ....,ZZZZZ...,.,T..ZZZZZ.pp....T',
    'T...,ZZZZZZZ,.,,.ZZZZZ.....,,.,,.....pp,ZZZT',
    'TT...ZZZZZZZ.......,....,..,...ZZZZ,,pp.ZZZT',
    'T..,......,.T,..,,,,.,.T~~~.,..ZZZZ.,pp.ZZZT',
    'T.T.,.,.....,.T........,~~~...,ZZZZ,.pp..,.T',
    'T...T,...T.,..,.....T...,.T,....,....pp....T',
    'T,,...,.,...,..,T...,.,.....,,,..,...pp....T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [2, 16],
  structures: [
    { kind: 'casa_entramado', x: 17, z: 1, w: 3, d: 3, h: 2 },
    { kind: 'casa_entramado', x: 21, z: 1, w: 3, d: 3, h: 2 },
    { kind: 'casa_entramado', x: 25, z: 1, w: 4, d: 3, h: 2 },
    { kind: 'casa_entramado', x: 30, z: 1, w: 3, d: 3, h: 2 },
    { kind: 'casa_entramado', x: 34, z: 1, w: 3, d: 3, h: 2 },
    { kind: 'casa_entramado', x: 38, z: 1, w: 4, d: 3, h: 2 },
    { kind: 'casa_entramado', x: 17, z: 5, w: 3, d: 2, h: 2 },
    { kind: 'casa_entramado', x: 21, z: 5, w: 4, d: 2, h: 2 },
    { kind: 'casa_entramado', x: 27, z: 5, w: 3, d: 2, h: 2 },
    { kind: 'casa_entramado', x: 31, z: 5, w: 4, d: 2, h: 2 },
    { kind: 'casa_entramado', x: 38, z: 5, w: 4, d: 2, h: 2 },
    { kind: 'casa_entramado', x: 36, z: 9, w: 1, d: 3, h: 2 },
    { kind: 'casa_entramado', x: 39, z: 9, w: 1, d: 3, h: 2 },
    { kind: 'casa_entramado', x: 36, z: 12, w: 1, d: 3, h: 2 },
    { kind: 'casa_entramado', x: 39, z: 12, w: 1, d: 3, h: 2 },
    { kind: 'casa_entramado', x: 31, z: 18, w: 4, d: 3, h: 2 },
    { kind: 'casa_entramado', x: 40, z: 18, w: 3, d: 3, h: 2 },
    { kind: 'casa_entramado', x: 40, z: 23, w: 3, d: 3, h: 2 },
    { kind: 'casa_entramado', x: 31, z: 24, w: 4, d: 3, h: 2 },
    { kind: 'casa_entramado', x: 24, z: 18, w: 4, d: 3, h: 2 },
    { kind: 'san_pablo_viejo', x: 3, z: 2, w: 12, d: 4 },
    { kind: 'globo_teatro', x: 5, z: 18, w: 7, d: 7 },
    { kind: 'globo_teatro', x: 17, z: 19, w: 5, d: 5, color: '#e8d4b8' },
    { kind: 'iglesia_gotica', x: 31, z: 21, w: 5, d: 2 },
    { kind: 'wherry', x: 10, z: 10, w: 1, d: 2 },
    { kind: 'wherry', x: 22, z: 11, w: 1, d: 2 },
    { kind: 'wherry', x: 30, z: 9, w: 1, d: 2, rot: 2 },
  ],
  theme: {
    sky: '#a8c0d8', fog: '#d8dce0', fogDensity: 0.012, ambient: '#d0ccc0', sun: '#fff0d8',
    tiles: { '.': '#7a9a58', ',': '#8aa866', f: '#b8ac98', p: '#a89878', '~': '#5a7a8a', b: '#9a8a70', Z: '#b8ac98' },
    props: { tree: '#4a6a3a', trunk: '#5a4030', rock: '#a8a090', building: '#e8dcc0', roof: '#5a4a3a' },
  },
  places: [
    { id: 'san_pablo', name: 'La vieja San Pablo', text: 'Una catedral larguísima, con una torre cuadrada a la que le falta la punta. En el patio, puestos de libros: obras de teatro, sermones, almanaques.', x: 9, z: 7, r: 5 },
    { id: 'city', name: 'La City', text: 'Calles angostas de casas de madera que se asoman unas sobre otras. Huele a humo, a pescado y a cerveza.', x: 28, z: 4, r: 7 },
    { id: 'tamesis', name: 'El Támesis', text: 'El río ancho y gris, lleno de botes. Los barqueros gritan «¡Al oeste!» o «¡Al este!» para buscar pasajeros.', x: 20, z: 11, r: 6 },
    { id: 'puente', name: 'El Puente de Londres', text: 'El único puente de la ciudad, con casas y tiendas encima, de lado a lado. El agua corre fuerte entre sus arcos.', x: 37, z: 12, r: 3 },
    { id: 'globo', name: 'El Globo', text: 'Un anillo de madera blanca y vigas oscuras, con techo de paja. La bandera está arriba: hoy hay función.', x: 8, z: 17, r: 4 },
    { id: 'bankside', name: 'Bankside', text: 'La orilla sur, fuera de la ley de la City: teatros, posadas, jardines y mucha gente que viene a divertirse.', x: 22, z: 22, r: 6 },
  ],
  wanderers: [
    { unit: 'barquero', lines: ['¡Al oeste! ¿Va al teatro? Cruzar le sale un penique, lo mismo que la entrada.', 'Este invierno el río se congeló y los actores cruzaron las vigas de su teatro viejo por el hielo. Nunca vi nada igual.', 'Desde que llegó la luz violeta, en el agua flotan árboles de tablas. ¡Y caminan cuando tocan la orilla!'] },
    { unit: 'avellanera', lines: ['¡Avellanas, manzanas! Para ver una tragedia hace falta comer algo.', 'Los de a pie gritan, se ríen, lloran y tiran cáscaras al escenario si la obra es mala. Hoy dicen que es buena.', 'Una calavera de la compañía se escapó del cementerio de Hamlet. ¡Se ríe sola, la condenada!'] },
    { unit: 'aprendiz_dama', lines: ['Hoy hago de Calpurnia, la esposa de César. Mañana, de Rosalinda. Tengo que acordarme de no caminar como chico.', 'El apuntador colgó la tabla de entradas, pero la Entropía la borró. Nadie sabe quién sale en cada escena.', 'Cuando me cambie la voz, voy a hacer de hombre. Ojalá me toque un rey.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_shakespeare', x: 11, z: 17, unit: 'shakespeare_1599', facing: 0,
      talks: [
        { if: { notFlag: 'shakespeare_hablo' }, lines: [
          { who: 'shakespeare_1599', text: '¡Un espectador temprano! La función empieza a las dos, cuando suba la bandera. Hoy damos Julio César, en el teatro más nuevo de Londres.' },
          { who: 'yo', text: '¿Usted es Shakespeare?' },
          { who: 'shakespeare_1599', text: 'William, de Stratford. Actor, poeta y dueño de una décima parte de este anillo de madera. Lo armamos con las vigas de nuestro teatro viejo, cruzadas por el río helado.' },
          { who: 'shakespeare_1599', text: 'Pero desde que bajó esa luz violeta, nadie sabe quién es quién: la tabla de entradas está en blanco, una calavera de utilería se ríe sola y los árboles del bosque de Birnam salieron a pasear.' },
          { who: 'shakespeare_1599', text: 'Tenga: así se hace un doble papel. Y ayúdeme con tres cosas: el teatro, las obras y las palabras.' },
        ], actions: [{ learn: 'carta_doble_papel' }, { codex: 'concepto:reparto' }, { codex: 'celebre:shakespeare' }, { flag: 'shakespeare_hablo' }, { toast: 'Nueva carta: Doble papel (recuerda el orden de las entradas)' }] },
        { if: { all: [{ flag: 'shakespeare_libre' }, { notFlag: 'shakespeare_final' }] }, lines: [
          { who: 'shakespeare_1599', text: 'Cada actor con su papel, y cada papel con su actor. La bandera ya está arriba.' },
          { who: 'shakespeare_1599', text: 'El mundo entero es un escenario, y todos hacemos muchos papeles en la vida: hijo, amigo, aprendiz, maestro. Lo que importa es hacer bien el que te toca ahora.' },
          { who: 'shakespeare_1599', text: 'Tenga la tabla de entradas, que ya volvió a escribirse sola. Que nunca le falte a quién llamar a escena.' },
        ], actions: [{ give: 'tabla_entradas' }, { give: 'avellanas', qty: 2 }, { codex: 'concepto:vida_shakespeare' }, { codex: 'lugar:globe_theatre' }, { flag: 'shakespeare_final' }] },
        { if: { all: [{ flagsCount: ['exp_teatro', 'exp_obras', 'exp_verso'], min: 3 }, { notFlag: 'exp_reparto' }] }, lines: [
          { who: 'shakespeare_1599', text: 'El teatro, las obras y las palabras. Ahora lo urgente: la compañía no sabe quién hace cada papel.' },
          { who: 'shakespeare_1599', text: 'La tabla de entradas está ahí, junto a la puerta. Reparta los papeles sin que nadie tenga que estar dos veces en escena.' },
        ] },
        { if: { flag: 'exp_reparto' }, lines: [{ who: 'shakespeare_1599', text: 'El eco está adentro, en mi escenario. Si se vuelve teatro, no se quede bajo el techo de paja. Y cuando el mundo entero sea un escenario… actúe.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'shakespeare_1599', text: 'Siéntese en la galería. Hoy invita la casa.' }], actions: [{ heal: true }, { toast: 'Shakespeare te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_burbage', x: 6, z: 17, unit: 'richard_burbage', facing: 0,
      talks: [
        { if: { notFlag: 'burbage_hablo' }, lines: [
          { who: 'richard_burbage', text: 'Yo hago de Bruto. Will escribe y yo hago llorar a tres mil personas: así funciona esta compañía.' },
          { who: 'richard_burbage', text: 'Mi padre construyó The Theatre, el primero de Londres. Cuando el dueño del terreno quiso quedárselo, lo desarmamos de noche, en Navidad, y nos llevamos las vigas. ¡Que se quede con el pasto!' },
        ], actions: [{ flag: 'burbage_hablo' }, { codex: 'concepto:globo' }] },
        { lines: [{ who: 'richard_burbage', text: 'Tome, un trago de cerveza tibia. Bueno, de sidra. Para el frío.' }], actions: [{ heal: true }, { toast: 'Burbage te cura' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_teatro', x: 13, z: 17, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_teatro' }, lines: [{ who: 'narrador', text: 'Un carpintero dejó aquí el plano del teatro: el anillo de veinte lados, las galerías, el escenario y la marca de cada viga vieja con su número. Alguien mezcló los números.' }],
          actions: [{ reto: { concepts: ['globo'], count: 2, pass: 2, title: 'El teatro' }, onPass: [{ flag: 'exp_teatro' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'Se cayó una viga. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El plano del Globo, con cada viga en su lugar.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_obras', x: 16, z: 4, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_obras' }, lines: [{ who: 'narrador', text: 'Un puesto de libros en el patio de San Pablo: cuadernillos de obras de teatro a seis peniques. Las tapas están todas cambiadas.' }],
          actions: [{ reto: { concepts: ['obras_shakespeare'], count: 2, pass: 2, title: 'Las obras' }, onPass: [{ flag: 'exp_obras' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'El librero frunce el ceño. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Cada obra con su tapa: tragedias, comedias e historias.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_verso', x: 26, z: 21, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_verso' }, lines: [{ who: 'narrador', text: 'En la puerta de la posada, una pizarra con versos escritos con tiza por los poetas que beben adentro. Algunos ya no riman ni suenan.' }],
          actions: [{ reto: { concepts: ['palabras_verso'], count: 2, pass: 2, title: 'Las palabras' }, onPass: [{ flag: 'exp_verso' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'El verso cojea. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Da-DUM, da-DUM, da-DUM, da-DUM, da-DUM. Los versos vuelven a latir.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_reparto', x: 4, z: 17, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_teatro', 'exp_obras', 'exp_verso'], min: 3 }, { notFlag: 'exp_reparto' }] },
          lines: [{ who: 'narrador', text: 'La tabla de entradas, clavada junto a la puerta de los actores. La Entropía borró quién hace cada papel. Sin ella, la función no puede empezar.' }],
          actions: [{ minijuego: { tipo: 'reparto', concepts: ['reparto'], title: 'La tabla de entradas' },
            onWin: [{ flag: 'exp_reparto' }, { give: 'avellanas' }, { toast: '¡Cada papel con su actor! Suben la bandera del Globo' }], onLose: [{ toast: 'Dos papeles que están juntos en una escena no pueden ser del mismo actor. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_reparto' }, lines: [{ who: 'narrador', text: 'La tabla de entradas, completa. ¿Repartir otra obra?' }],
          actions: [{ minijuego: { tipo: 'reparto', concepts: ['reparto'], title: 'Otra obra' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Una tabla tapada con un paño. El apuntador dice que Shakespeare quiere primero tus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_puente', x: 42, z: 8, items: [{ id: 'avellanas', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_puente' },
    { kind: 'chest', id: 'cofre_jardin', x: 42, z: 28, items: [{ id: 'avellanas' }], coins: 20 },
    { kind: 'enemy', id: 'calaveras_bankside', x: 14, z: 23, group: ['calavera_yorick', 'calavera_yorick'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'arboles_jardin', x: 6, z: 27, group: ['arbol_utileria', 'arbol_utileria'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'calaveras_rose', x: 24, z: 22, group: ['calavera_yorick', 'calavera_yorick', 'calavera_yorick'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_estanque', x: 29, z: 27, group: ['calavera_yorick', 'arbol_utileria', 'calavera_yorick'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_southwark', x: 41, z: 27, group: ['arbol_utileria', 'calavera_yorick', 'arbol_utileria'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'calaveras_oeste', x: 2, z: 23, group: ['calavera_yorick', 'calavera_yorick', 'calavera_yorick'], level: 3, spread: 2 },
    {
      kind: 'exit', id: 'puerta_globo', x: 8, z: 17, zone: 'globo_interior', to: [10, 17], label: 'Entrar al Globo',
      lockedUnless: { flag: 'exp_reparto' }, locked: 'El portero cobra un penique… y además no deja pasar a nadie: la compañía todavía no sabe quién hace cada papel.',
    },
    { kind: 'exit', id: 'salida_archivo_sh', x: 1, z: 16, field: 'archivo', zone: 'vestibulo', to: [19, 13], label: 'Volver al Archivo' },
  ],
};

// ----- El Globo por dentro (arena): el escenario con sus columnas y «el cielo», las puertas de los actores y la
// galería de los músicos; el patio de tierra donde mira el público de a pie, lleno de cáscaras de avellana -----
const globo: MapDef = {
  id: 'globo_interior', name: 'El Globo por dentro', music: 'combate',
  rows: [
    '#####################',
    '#ffffZZZZZZZZZZZffff#',
    '#ffffZZZZZZZZZZZffff#',
    '#ffffZZZZZZZZZZZffff#',
    '#ffffZZZZZZZZZZZffff#',
    '#ffffZZZZZZZZZZZffff#',
    '#ffffZZZZZZZZZZZffff#',
    '#fffffffffffffffffff#',
    '#ffffffpfffffpffffff#',
    '#fffffffffffffffffff#',
    '#fffpfffffffffffpfff#',
    '#fffffffffffffffffff#',
    '#ffffffffpffffffffff#',
    '#fffffffffffffffffff#',
    '#ffpffffffffffffpfff#',
    '#fffffffffffffffffff#',
    '#ffffffpffffffpfffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#####################',
  ],
  spawn: [10, 17],
  structures: [{ kind: 'escena_globo', x: 5, z: 1, w: 11, d: 6 }],
  theme: {
    sky: '#9ab8d8', fog: '#c8c0b0', fogDensity: 0.012, ambient: '#e0d0b0', sun: '#fff0d0',
    tiles: { f: '#8a7058', p: '#a8845a', '#': '#f0e8d4', Z: '#8a7058' },
    props: { tree: '#6a8a4a', trunk: '#6a5a4a', rock: '#b8a888', building: '#f0e8d4', roof: '#c8a060' },
  },
  places: [{ id: 'patio', name: 'El patio del Globo', text: 'Arriba, el cielo de verdad; alrededor, tres pisos de galerías vacías. El piso de tierra cruje de cáscaras de avellana.', x: 10, z: 12, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_shakespeare', x: 10, z: 9, group: ['eco_shakespeare_1599'], level: 5, boss: true,
      intro: [
        { who: 'eco_shakespeare_1599', text: '¿Ser o no ser? No ser. Que los actores no sean nadie, que los papeles no tengan quién los diga, que las palabras no signifiquen nada.' },
        { who: 'yo', text: 'Un actor puede ser muchos. Eso no lo hace nadie: lo hace capaz de ponerse en el lugar de otros.' },
        { who: 'eco_shakespeare_1599', text: '¡Entonces que te trague el escenario!' },
        { who: 'shakespeare_1599', text: '(Desde la puerta) ¡Si se vuelve teatro, cuidado con la paja! ¡Y cuando el mundo entero sea un escenario, no se quede quieto!' },
      ],
      onWin: [{ flag: 'shakespeare_libre' }, { celebre: 'shakespeare' }, { fichas: 2 }, { toast: '¡El eco se calma: Shakespeare queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_shakespeare_libre', x: 10, z: 11, unit: 'c_shakespeare', if: { flag: 'shakespeare_libre' },
      talks: [
        { if: { notFlag: 'shakespeare_libre_hablo' }, lines: [
          { who: 'c_shakespeare', text: 'Gracias. La Entropía quería que nadie fuera nadie: actores sin papel y palabras vacías.' },
          { who: 'c_shakespeare', text: 'Todos tenemos un papel. Elige bien el tuyo… y no tengas miedo de hacer varios.' },
          { who: 'c_shakespeare', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'shakespeare_libre_hablo' }] },
        { lines: [{ who: 'c_shakespeare', text: 'El mundo entero es un escenario.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_globo', x: 10, z: 19, zone: 'londres', to: [8, 16], label: 'Volver a Londres', lockedUnless: { flag: 'shakespeare_libre' }, locked: 'Un árbol de utilería tapa la puerta: no te deja salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'arte_shakespeare', name: 'Arte: el mundo entero es un escenario', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz lila hacia Londres, 1599', done: { flag: 'zona:londres' }, target: 'portal_shakespeare', zone: 'vestibulo' },
      { text: 'Encuentra a Shakespeare frente al Globo', done: { flag: 'shakespeare_hablo' }, target: 'npc_shakespeare', zone: 'londres' },
      { text: 'Haz las tres pruebas: el teatro, las obras y las palabras', done: { flagsCount: ['exp_teatro', 'exp_obras', 'exp_verso'], min: 3 } },
      { text: 'Completa la tabla de entradas junto a la puerta del Globo', done: { flag: 'exp_reparto' }, target: 'mesa_reparto', zone: 'londres' },
      { text: 'Vence al eco de Shakespeare dentro del Globo', done: { flag: 'shakespeare_libre' }, target: 'puerta_globo', zone: 'londres' },
      { text: 'Habla con Shakespeare, ya libre', done: { flag: 'shakespeare_libre_hablo' }, target: 'npc_shakespeare_libre', zone: 'globo_interior' },
      { text: 'Vuelve con Shakespeare, frente al Globo', done: { flag: 'shakespeare_final' }, target: 'npc_shakespeare', zone: 'londres' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_shakespeare' }, { toast: 'Época completa: Londres, 1599. Shakespeare se une a tus célebres.' }],
  },
  {
    id: 'puente_escondido', name: 'Al pie del puente', startIf: { flag: 'shakespeare_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido al pie del Puente de Londres', done: { flag: 'secreto_puente' } }],
    reward: [{ coins: 20 }],
  },
];

export const SHAKESPEARE = { units, abilities, items, maps: [londres, globo], concepts, challenges, celebrities: [], landmarks, quests };
