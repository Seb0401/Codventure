// Arte, época 4: Viena, 1808. Es el 22 de diciembre y hace un frío que congela el río Wien. Ludwig van Beethoven
// tiene 38 años y se está quedando sordo. Esta noche, en el Theater an der Wien, da un concierto suyo de cuatro horas,
// con obras que nadie oyó nunca: la Quinta y la Sexta sinfonía, el Cuarto concierto para piano (lo toca él), la
// Fantasía coral y partes de una misa. La orquesta casi no ensayó, la sala no tiene calefacción y Beethoven se peleó
// con los músicos. La Entropía soltó aquí al eco de Beethoven, que quiere silencio: notas que se escapan del
// pentagrama, un metrónomo que marca un tiempo imposible y compases que no cierran. Hay tres pruebas (las figuras, la
// orquesta y la Quinta), el minijuego El compás y el eco en la sala del teatro, donde se transforma en el Pianoforte e
// invoca la Novena. Rigor: escolar.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import type { CompasDef } from '../../../game/compas';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Beethoven)
  { id: 'carta_tiempo_fuerte', name: 'Tiempo fuerte', icon: 'triple', field: 'arte', description: 'Uno, dos, tres, cuatro: un golpe en cada tiempo del compás, y el primero más fuerte. En el QTE, sigue el ritmo.', element: 'ingenio', kind: 'attack', shape: 'single', range: 5, power: 3, hits: 4, cost: 3, cooldown: 2, fx: 'bolt', qte: 'ritmo', color: '#c8863a', concept: 'compas' },
  // Enemigos
  { id: 'nota_falsa', name: 'Nota falsa', field: 'arte', description: 'Una nota desafinada que duele en los oídos.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#c8302a' },
  { id: 'tic_tac_pendulo', name: 'Tic-tac', field: 'arte', description: 'El péndulo golpea a un lado y al otro, sin parar, alrededor.', element: 'fisico', kind: 'attack', shape: 'around', range: 0, area: 1.3, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#c8a040', status: [{ id: 'aturdido', turns: 1, chance: 0.25 }] },
];

const items: ItemDef[] = [
  { id: 'cuaderno_bocetos', name: 'Cuaderno de bocetos', field: 'arte', kind: 'reliquia', rarity: 'historico', color: '#c8863a', perks: { crit: 0.06, bossDmg: 0.05 },
    description: 'Un cuaderno manchado de tinta, lleno de tachones. En una página, cuatro notas repetidas muchas veces.',
    lore: 'Beethoven llevaba siempre un cuaderno de bocetos en el bolsillo y anotaba ideas caminando. Probaba cada tema muchas veces, tachaba y volvía a empezar: el comienzo de la Quinta aparece en sus cuadernos años antes del estreno.' },
  { id: 'castanas', name: 'Castañas asadas', field: 'arte', kind: 'consumible', description: 'Un cucurucho de papel lleno de castañas calientes, de las que venden en las calles de Viena en invierno. Recupera 25 de vida.', heal: 25, color: '#8a4a2a' },
];

const BEE_MODEL: UnitDef['model'] = { skin: '#f0c8a8', body: '#2a2a3a', legs: '#1e1e28', accent: '#3a3040', hair: { style: 'wild', color: '#3a3430' }, top: 'coat', accessories: ['scarf'], accessoryColor: '#c23c3a', mouth: 'frown', brow: 'angry', gear: { main: { shape: 'baton', color: '#f4f0e8' } } };

const units: UnitDef[] = [
  {
    id: 'beethoven_1808', name: 'Beethoven', title: 'Compositor, 38 años', field: 'arte',
    model: BEE_MODEL,
    stats: { hp: 28, atk: 6, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Bonn y llegó a Viena a los 21 años para estudiar con Haydn. Es el pianista más admirado de la ciudad, pero desde hace diez años oye cada vez menos. Tiene mal genio, se muda de casa todo el tiempo y escribe música que nadie se atreve a tocar.',
  },
  {
    id: 'ferdinand_ries', name: 'Ferdinand Ries', title: 'El alumno de Beethoven', field: 'arte',
    model: { skin: '#f0c8a8', body: '#3a5a7a', legs: '#2a2a30', accent: '#f0ece0', hair: { style: 'sidepart', color: '#8a5a2a' }, top: 'coat', accessories: ['scarf'], accessoryColor: '#f0ece0', mouth: 'smile', build: 'slim' },
    stats: { hp: 20, atk: 4, def: 2, mov: 3, spd: 6, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Pianista de Bonn, como su maestro. Beethoven le enseñó piano gratis, en recuerdo del padre de Ries, que lo ayudó de joven. Es de los pocos que se dan cuenta de lo mal que oye el maestro.',
  },
  {
    id: 'condesa_erdody', name: 'Condesa Erdődy', title: 'La que le dio casa', field: 'arte',
    model: { skin: '#f4d0b8', body: '#6a3a6a', legs: '#6a3a6a', accent: '#f0e8d8', hair: { style: 'bun', color: '#4a3020' }, top: 'dress', accessories: ['earrings'], accessoryColor: '#e8c040', mouth: 'smile' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Anna Maria Erdődy, condesa húngara y buena pianista. Este año Beethoven vive en su casa de la Krugerstrasse. Él le dedica dos tríos para piano, violín y violonchelo.',
  },
  {
    id: 'copista_viena', name: 'Copista', title: 'Pasa en limpio las partituras', field: 'arte',
    model: { skin: '#e8b890', body: '#5a4a3a', legs: '#3a3028', accent: '#f0e8d8', hair: { style: 'horseshoe', color: '#8a8a88' }, top: 'coat', accessories: ['glasses'], mouth: 'serious', build: 'slim', gear: { main: { shape: 'quill', color: '#f0e8d8' } } },
    stats: { hp: 18, atk: 3, def: 2, mov: 3, spd: 4, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Copia a mano, nota por nota, la parte de cada músico de la orquesta. Lee la letra de Beethoven mejor que nadie, y eso que es casi ilegible.',
  },
  {
    id: 'castanera', name: 'Castañera', title: 'Vende castañas en el glacis', field: 'arte',
    model: { skin: '#e8b890', body: '#8a3a2a', legs: '#4a3a3a', accent: '#f0e8d8', hair: { style: 'bun', color: '#5a3a22' }, top: 'dress', accessories: ['headscarf'], accessoryColor: '#3a5a3a', mouth: 'smile', build: 'broad' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Asa castañas en un brasero, en la explanada entre la muralla y los barrios. En invierno, media Viena pasa por su puesto para calentarse las manos.',
  },
  {
    id: 'musico_orquesta', name: 'Músico de la orquesta', title: 'Toca el contrabajo', field: 'arte',
    model: { skin: '#f0c8a8', body: '#1e1e28', legs: '#1e1e28', accent: '#f0ece0', hair: { style: 'sidepart', color: '#2a1a10' }, top: 'coat', accessories: ['mustache'], mouth: 'serious' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Toca en la orquesta del Theater an der Wien. Esta noche estrenan cuatro horas de música nueva con un solo ensayo, y él ya tiene los dedos helados.',
  },
  {
    id: 'nota_suelta', name: 'Nota suelta', title: 'Se escapó del pentagrama', field: 'arte',
    model: { shape: 'monster', monster: 'nota_suelta', skin: '#1e1a22', body: '#1e1a22', accent: '#c8302a', eyes: '#c23cff', scale: 0.85 },
    stats: { hp: 14, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['nota_falsa'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'castanas', chance: 0.2 }],
    bio: 'Una corchea que la Entropía sacó del pentagrama. Sin compás que la ordene, salta donde quiere y suena cuando quiere.',
    lesson: 'Una nota sola no hace música: hace falta saber cuánto dura y dónde cae. Por eso se escribe en un pentagrama, con su figura, dentro de un compás.',
  },
  {
    id: 'metronomo_loco', name: 'Metrónomo desbocado', title: 'Marca un tiempo imposible', field: 'arte',
    model: { shape: 'monster', monster: 'metronomo', skin: '#7a4a2a', body: '#7a4a2a', accent: '#c8a040', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['tic_tac_pendulo'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Una caja de madera con un péndulo que no para nunca. La Entropía le dio cuerda de más: marca un tiempo que nadie puede seguir.',
    lesson: 'El metrónomo marca los tiempos con un tic-tac parejo, más rápido o más lento. Johann Mälzel lo patentó en Viena en 1815, y Beethoven fue de los primeros en escribir en sus partituras a qué velocidad iba cada obra.',
  },
  {
    id: 'eco_beethoven_1808', name: 'El eco de Beethoven', title: 'Que nadie oiga nada', field: 'arte',
    model: { ...BEE_MODEL, eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'baton', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 76, atk: 7, def: 4, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['quinta', 'nota_falsa', 'tic_tac_pendulo'],
    special: { name: 'Silencio', shout: '¡No oigo nada, y nadie oirá nada!', color: '#c8863a', every: 13, steps: [
      { kind: 'summon', ids: ['nota_suelta'] }, { kind: 'zones', at: 0.4, pattern: 'lineas', power: 5, color: '#c8863a' } ] },
    boss: true, xp: 120, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El pianoforte', text: 'El eco golpea la batuta contra el atril y el piano del escenario se le viene encima: se vuelve un pianoforte gigante, con la tapa abierta como una boca y las teclas al revés.', minijuego: 'compas',
        arena: { sky: '#1e1418', fog: '#3a2420', light: '#ffd880' },
        model: { shape: 'monster', monster: 'pianoforte', skin: '#4a2a1a', body: '#4a2a1a', accent: '#c8a040', eyes: '#c23cff', scale: 1.3 },
        summon: ['metronomo_loco', 'nota_suelta'] },
      { atHp: 0.3, name: 'La Novena', text: 'El pianoforte se calla. En el silencio, se oye un coro que nadie está cantando: la sinfonía que Beethoven todavía no escribió.', haste: 1.15, special: INVOCACIONES.beethoven,
        hazard: { name: 'Acordes que caen', every: 4, count: 3, power: 5, color: '#ffd880', status: [{ id: 'ralentizado', turns: 1, chance: 0.25 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Beethoven. Quiere que la música se calle: si él no puede oírla, que no la oiga nadie.',
    lesson: 'A los 31 años, Beethoven escribió una carta a sus hermanos contándoles que se estaba quedando sordo y que pensó en rendirse. Decidió seguir, y lo mejor de su música vino después. Perder algo no te quita lo que llevas dentro.',
    exam: ['compas', 'vida_beethoven'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'figuras', field: 'arte', name: 'Las figuras musicales', topic: 'beethoven',
    summary: 'En una partitura, la forma de cada nota dice cuánto dura: es su figura. La redonda (un óvalo hueco) dura cuatro tiempos; la blanca (hueca, con plica) dos; la negra (rellena, con plica) uno; la corchea (negra con una banderita) medio tiempo. Cada figura dura la mitad que la anterior. Un puntillo después de la nota le suma la mitad de lo que dura: la blanca con puntillo dura tres tiempos, y la negra con puntillo, uno y medio. Los silencios también tienen figura: dicen cuánto tiempo no se toca. Y la altura de la nota en las cinco líneas del pentagrama dice si es más aguda o más grave.',
    example: ['Una redonda dura lo mismo que dos blancas, cuatro negras u ocho corcheas.', 'Una blanca con puntillo dura lo mismo que tres negras: 2 + 1 = 3.'] },
  { id: 'compas', field: 'arte', name: 'El compás', topic: 'beethoven', ability: 'carta_tiempo_fuerte',
    summary: 'La música se reparte en grupos iguales de tiempos, los compases, separados por una barra vertical. Al principio del pentagrama, dos números lo dicen: el de arriba, cuántos tiempos tiene cada compás; el de abajo, qué figura vale un tiempo (el 4 es la negra). En 4/4 caben cuatro negras por compás; en 3/4, tres, como en el vals; en 2/4, dos, como en una marcha. Las figuras de cada compás tienen que sumar justo esos tiempos. El primer tiempo de cada compás suele ser el más fuerte, y eso es lo que hace que la música se sienta pareja: uno-dos-tres, uno-dos-tres.',
    example: ['En 3/4: una blanca y una negra (2 + 1), o una blanca con puntillo (3), llenan un compás.', 'En 4/4 una redonda llena un compás entero, y en 3/4 no cabe.'] },
  { id: 'quinta_sinfonia', field: 'arte', name: 'La Quinta sinfonía', topic: 'beethoven',
    summary: 'La Quinta sinfonía de Beethoven, en do menor, se estrenó el 22 de diciembre de 1808 en el Theater an der Wien, en el mismo concierto que la Sexta (la Pastoral). Empieza con cuatro notas: tres cortas y una larga, ta-ta-ta-TAAN. Con esa idea chiquita, el motivo, Beethoven construye toda la obra: la repite, la sube, la baja y la pasa de un instrumento a otro. Tiene cuatro movimientos, y el tercero pasa al cuarto sin pausa: la música sale de la oscuridad del do menor a un final brillante en do mayor. Es una de las obras más tocadas de la historia.',
    example: ['El ritmo corto-corto-corto-largo aparece también en el tercer movimiento, en las trompas.', 'Las cuatro notas se usaron en la Segunda Guerra Mundial como señal: en código Morse, corto-corto-corto-largo es la V de victoria.'] },
  { id: 'orquesta', field: 'arte', name: 'La orquesta', topic: 'beethoven',
    summary: 'Una orquesta junta cuatro familias de instrumentos. Las cuerdas (violines, violas, violonchelos y contrabajos) son la mayoría y suenan al frotar o pellizcar cuerdas. Las maderas (flautas, oboes, clarinetes y fagotes) suenan al soplar. Los metales (trompas, trompetas y, desde Beethoven, trombones) suenan al vibrar los labios contra la boquilla. La percusión (timbales, en tiempos de Beethoven) suena al golpear. La sinfonía es la obra grande para orquesta, casi siempre en cuatro movimientos. En el final de la Quinta, Beethoven sumó flautín, contrafagot y tres trombones: la primera vez que entraban trombones en una sinfonía.',
    example: ['En 1808 la orquesta del teatro tenía unos 50 músicos.', 'Casi siempre dirigía el mismo compositor, desde el piano o con el arco de un violín.'] },
  { id: 'vida_beethoven', field: 'arte', name: 'Beethoven, el que compuso sin oír', topic: 'beethoven',
    summary: 'Ludwig van Beethoven (1770-1827) nació en Bonn, en una familia de músicos. A los 21 años se fue a Viena a estudiar con Haydn y se hizo famoso como pianista. Hacia los 27 empezó a perder el oído. En 1802, en el pueblo de Heiligenstadt, escribió una carta a sus hermanos contando su desesperación, y decidió seguir componiendo. Escribió nueve sinfonías, 32 sonatas para piano, una ópera (Fidelio) y mucho más. Ya completamente sordo, estrenó la Novena sinfonía en 1824, con la Oda a la alegría; al terminar, una cantante lo hizo darse vuelta para que viera los aplausos que no podía oír. Une el estilo clásico de Haydn y Mozart con el romántico que vino después.',
    example: ['Para seguir oyendo un poco el piano, a veces mordía una varilla apoyada en la tapa: sentía la vibración en los huesos.', 'Los últimos años hablaba con sus visitas por escrito, en «cuadernos de conversación».'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'arte' } as ChallengeDef);
const cm = (x: CompasDef) => x;
const challenges: ChallengeDef[] = [
  // El compás: poner las barras
  r({ id: 'be_cb_1', concept: 'compas', kind: 'compas', prompt: 'Una melodía en 4/4. Pon las barras donde se llena cada compás.',
    compas: cm({ modo: 'barras', compas: 4, notas: ['n', 'n', 'b', 'n', 'n', 'n', 'n', 'r'], alturas: [2, 4, 6, 5, 4, 3, 2, 2] }),
    explain: 'Negra, negra y blanca (1 + 1 + 2 = 4) | cuatro negras (4) | la redonda sola (4).' }),
  r({ id: 'be_cb_2', concept: 'compas', kind: 'compas', prompt: 'Un vals, en 3/4: tres tiempos por compás. ¿Dónde van las barras?',
    compas: cm({ modo: 'barras', compas: 3, notas: ['b', 'n', 'n', 'n', 'n', 'b.'], alturas: [2, 4, 6, 5, 4, 2] }),
    explain: 'Blanca y negra (2 + 1) | tres negras (3) | blanca con puntillo (3). Uno-dos-tres, uno-dos-tres.' }),
  r({ id: 'be_cb_3', concept: 'compas', kind: 'compas', prompt: 'El comienzo de la Quinta, en 2/4. Empieza con un silencio de corchea. Pon las barras.', level: 2,
    compas: cm({ modo: 'barras', compas: 2, notas: ['sc', 'c', 'c', 'c', 'b', 'sc', 'c', 'c', 'c', 'b'], alturas: [4, 2, 2, 2, 0, 4, 1, 1, 1, 0] }),
    explain: 'Silencio y tres corcheas (½ + ½ + ½ + ½ = 2) | la blanca larga (2) | otra vez | otra blanca. Ta-ta-ta-TAAN, ta-ta-ta-TAAN.' }),
  r({ id: 'be_cb_4', concept: 'compas', kind: 'compas', prompt: 'En 4/4, con puntillos. Pon las barras.', level: 2,
    compas: cm({ modo: 'barras', compas: 4, notas: ['n.', 'c', 'n', 'n', 'b.', 'n', 'n', 'c', 'c', 'b'], alturas: [2, 3, 4, 2, 5, 4, 6, 5, 4, 2] }),
    explain: 'Negra con puntillo y corchea (1½ + ½) y dos negras: 4 | blanca con puntillo y negra (3 + 1) | negra, dos corcheas y blanca (1 + ½ + ½ + 2).' }),
  r({ id: 'be_cb_5', concept: 'compas', kind: 'compas', prompt: 'En 3/4, con silencios (también cuentan). Pon las barras.', level: 3,
    compas: cm({ modo: 'barras', compas: 3, notas: ['n', 'sn', 'n', 'b.', 'c', 'c', 'n', 'sn', 'n', 'b'], alturas: [4, 4, 6, 5, 3, 4, 5, 4, 2, 4] }),
    explain: 'Negra, silencio de negra y negra (3) | blanca con puntillo (3) | dos corcheas, negra y silencio (½ + ½ + 1 + 1) | negra y blanca (1 + 2).' }),
  // La figura que falta
  r({ id: 'be_cf_1', concept: 'figuras', kind: 'compas', prompt: 'En 4/4. Al último compás le falta una figura. ¿Cuál?',
    compas: cm({ modo: 'falta', compas: 4, notas: ['b', 'n', 'n', 'b', 'n'], alturas: [2, 4, 5, 6, 4] }),
    explain: 'El último compás tiene blanca y negra: 3 tiempos. Falta 1: una negra.' }),
  r({ id: 'be_cf_2', concept: 'figuras', kind: 'compas', prompt: 'Un vals en 3/4. ¿Qué figura completa el último compás?',
    compas: cm({ modo: 'falta', compas: 3, notas: ['n', 'n', 'n', 'n'], alturas: [2, 4, 6, 5] }),
    explain: 'El segundo compás tiene una negra: falta 2 tiempos, una blanca.' }),
  r({ id: 'be_cf_3', concept: 'figuras', kind: 'compas', prompt: 'En 4/4. Le falta una figura al final. Ojo: puede llevar puntillo.', level: 2,
    compas: cm({ modo: 'falta', compas: 4, notas: ['r', 'b', 'c'], alturas: [2, 4, 5] }),
    explain: 'Blanca y corchea son 2½ tiempos; faltan 1½: una negra con puntillo.' }),
  r({ id: 'be_cf_4', concept: 'figuras', kind: 'compas', prompt: 'Una marcha en 2/4. ¿Qué le falta al último compás?', level: 2,
    compas: cm({ modo: 'falta', compas: 2, notas: ['n', 'c', 'c', 'n.'], alturas: [2, 4, 4, 6] }),
    explain: 'La negra con puntillo dura 1½; para llegar a 2 falta medio tiempo: una corchea.' }),
  r({ id: 'be_cf_5', concept: 'figuras', kind: 'compas', prompt: 'En 4/4. Al último compás le falta mucho. ¿Qué figura sola lo completa?', level: 3,
    compas: cm({ modo: 'falta', compas: 4, notas: ['b.', 'n', 'n'], alturas: [2, 4, 6] }),
    explain: 'El último compás tiene una negra: faltan 3 tiempos, una blanca con puntillo (2 + 1).' }),
  // Cuántos compases
  r({ id: 'be_cc_1', concept: 'compas', kind: 'compas', prompt: 'En 4/4. ¿Cuántos compases ocupa esta melodía?',
    compas: cm({ modo: 'cuantos', compas: 4, notas: ['r', 'b', 'b', 'n', 'n', 'n', 'n'], alturas: [2, 4, 5, 6, 5, 4, 2] }),
    explain: '4 + 2 + 2 + 4 = 12 tiempos; de a cuatro, 3 compases.' }),
  r({ id: 'be_cc_2', concept: 'compas', kind: 'compas', prompt: 'Un vals en 3/4. ¿Cuántos compases?', level: 2,
    compas: cm({ modo: 'cuantos', compas: 3, notas: ['b.', 'n', 'n', 'n', 'b', 'n', 'b.'], alturas: [2, 4, 5, 6, 5, 4, 2] }),
    explain: '3 + 3 + 3 + 3 = 12 tiempos; de a tres, 4 compases.' }),
  r({ id: 'be_cc_3', concept: 'compas', kind: 'compas', prompt: 'Una marcha en 2/4. ¿Cuántos compases?', level: 2,
    compas: cm({ modo: 'cuantos', compas: 2, notas: ['n', 'n', 'b', 'c', 'c', 'c', 'c', 'n', 'c', 'c', 'b'], alturas: [2, 2, 4, 5, 4, 3, 2, 4, 5, 6, 4] }),
    explain: 'Son 10 tiempos: dos negras, la blanca, cuatro corcheas, negra y dos corcheas, y la otra blanca. De a dos, 5 compases.' }),
  r({ id: 'be_cc_4', concept: 'compas', kind: 'compas', prompt: 'En 4/4, con un silencio largo. ¿Cuántos compases?', level: 3,
    compas: cm({ modo: 'cuantos', compas: 4, notas: ['n.', 'c', 'n', 'n', 'b.', 'n', 'sb', 'b', 'r'], alturas: [2, 3, 4, 5, 6, 5, 4, 4, 2] }),
    explain: '4 + 4 + (silencio de blanca y blanca) 4 + la redonda 4: 16 tiempos, 4 compases. Los silencios cuentan igual que las notas.' }),
  r({ id: 'be_cc_5', concept: 'compas', kind: 'compas', prompt: 'En 3/4, con corcheas. ¿Cuántos compases?', level: 3,
    compas: cm({ modo: 'cuantos', compas: 3, notas: ['c', 'c', 'c', 'c', 'n', 'n.', 'c', 'n', 'b', 'n', 'c', 'c', 'b'], alturas: [2, 3, 4, 5, 6, 5, 4, 3, 2, 4, 5, 6, 4] }),
    explain: 'Cuatro corcheas y negra (3) | negra con puntillo, corchea y negra (3) | blanca y negra (3) | dos corcheas y blanca (3): 4 compases.' }),
  // Las figuras
  r({ id: 'be_fi_1', concept: 'figuras', kind: 'opcion', prompt: '¿Cuántas negras duran lo mismo que una redonda?',
    options: ['Cuatro', 'Dos', 'Ocho', 'Una'], answer: 0,
    explain: 'La redonda dura cuatro tiempos y la negra uno. Ocho son las corcheas.' }),
  r({ id: 'be_fi_2', concept: 'figuras', kind: 'vf', prompt: 'El puntillo hace que una nota dure la mitad.', answer: false,
    explain: 'Falso: le suma la mitad. Una blanca (2) con puntillo dura 3.' }),
  r({ id: 'be_fi_3', concept: 'figuras', kind: 'ordenar', prompt: 'Ordena las figuras de la que dura más a la que dura menos.', level: 2,
    steps: ['Redonda (4 tiempos)', 'Blanca con puntillo (3)', 'Blanca (2)', 'Negra (1)', 'Corchea (medio)'],
    explain: 'Cada una dura la mitad que la anterior, y el puntillo suma la mitad: 2 + 1 = 3.' }),
  // El compás
  r({ id: 'be_co_1', concept: 'compas', kind: 'opcion', prompt: '¿Qué dice el 3 de arriba en un compás de 3/4?',
    options: ['Que cada compás tiene tres tiempos', 'Que se toca tres veces', 'Que hay tres instrumentos', 'Que cada compás tiene tres notas cualquiera'], answer: 0,
    explain: 'El número de arriba cuenta los tiempos; el de abajo (4) dice que cada tiempo es una negra.' }),
  r({ id: 'be_co_2', concept: 'compas', kind: 'opcion', prompt: '¿En qué compás va un vals vienés?', level: 2,
    options: ['3/4', '4/4', '2/4', '5/4'], answer: 0,
    explain: 'Uno-dos-tres, uno-dos-tres: tres tiempos por compás, con el primero fuerte.' }),
  r({ id: 'be_co_3', concept: 'compas', kind: 'vf', prompt: 'El primer tiempo de cada compás suele ser el más fuerte.', answer: true,
    explain: 'Verdadero: es el tiempo fuerte, el que marca el pie y el que hace que la música se sienta pareja.' }),
  // La Quinta
  r({ id: 'be_qu_1', concept: 'quinta_sinfonia', kind: 'opcion', prompt: '¿Cómo empieza la Quinta sinfonía de Beethoven?',
    options: ['Con tres notas cortas y una larga', 'Con una nota larga y tres cortas', 'Con un coro', 'Con un solo de piano'], answer: 0,
    explain: 'Ta-ta-ta-TAAN. Con ese motivo chiquito construye la sinfonía entera.' }),
  r({ id: 'be_qu_2', concept: 'quinta_sinfonia', kind: 'vf', prompt: 'La Quinta y la Sexta sinfonía se estrenaron en el mismo concierto.', answer: true, level: 2,
    explain: 'Verdadero: el 22 de diciembre de 1808, en el Theater an der Wien, en un concierto de cuatro horas.' }),
  r({ id: 'be_qu_3', concept: 'quinta_sinfonia', kind: 'opcion', prompt: '¿Cuántos movimientos tiene la Quinta?', level: 2,
    options: ['Cuatro', 'Uno', 'Dos', 'Nueve'], answer: 0,
    explain: 'Cuatro, y el tercero pasa al cuarto sin pausa, del do menor oscuro al do mayor brillante.' }),
  // La orquesta
  r({ id: 'be_or_1', concept: 'orquesta', kind: 'opcion', prompt: '¿A qué familia de la orquesta pertenece el violonchelo?',
    options: ['Cuerdas', 'Maderas', 'Metales', 'Percusión'], answer: 0,
    explain: 'Suena al frotar sus cuerdas con el arco, como el violín, la viola y el contrabajo.' }),
  r({ id: 'be_or_2', concept: 'orquesta', kind: 'opcion', prompt: '¿Qué instrumentos entraron por primera vez en una sinfonía con el final de la Quinta?', level: 2,
    options: ['Los trombones', 'Las guitarras', 'Los pianos', 'Los órganos'], answer: 0,
    explain: 'Tres trombones, junto con un flautín y un contrafagot, para que el final sonara enorme.' }),
  r({ id: 'be_or_3', concept: 'orquesta', kind: 'vf', prompt: 'En 1808 era común que el mismo compositor dirigiera el estreno de su obra.', answer: true,
    explain: 'Verdadero: Beethoven dirigió el concierto y tocó el piano. No había directores de oficio como hoy.' }),
  // Beethoven
  r({ id: 'be_vi_1', concept: 'vida_beethoven', kind: 'opcion', prompt: '¿Qué le pasó a Beethoven con el oído?',
    options: ['Se fue quedando sordo y siguió componiendo', 'Nació sordo', 'Nunca tuvo problemas', 'Dejó la música al quedarse sordo'], answer: 0,
    explain: 'Empezó a perder el oído hacia los 27 años y compuso sus obras más grandes ya casi sin oír.' }),
  r({ id: 'be_vi_2', concept: 'vida_beethoven', kind: 'opcion', prompt: '¿Dónde nació Beethoven?', level: 2,
    options: ['En Bonn', 'En Viena', 'En Salzburgo', 'En París'], answer: 0,
    explain: 'En Bonn, hoy Alemania, en 1770. Se mudó a Viena a los 21. En Salzburgo nació Mozart.' }),
  r({ id: 'be_vi_3', concept: 'vida_beethoven', kind: 'vf', prompt: 'En el estreno de la Novena, Beethoven no pudo oír los aplausos.', answer: true, level: 2,
    explain: 'Verdadero: una cantante lo hizo darse vuelta para que viera al público aplaudiendo.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'theater_an_der_wien', field: 'arte', name: 'El Theater an der Wien', where: 'Viena, 1808',
    text: 'Un teatro abierto en 1801 junto al río Wien por Emanuel Schikaneder, el que escribió la letra de La flauta mágica de Mozart; por eso su puerta tiene la estatua de Papageno, el pajarero. Ahí se estrenaron la Quinta y la Sexta de Beethoven y su ópera Fidelio. El teatro sigue abierto.' },
  { id: 'stephansdom', field: 'arte', name: 'La catedral de San Esteban', where: 'Viena, 1808',
    text: 'La catedral gótica en el centro de Viena, con un techo de tejas de colores en zigzag y una torre sur de 136 metros, el «Steffl». Desde su campanario, Beethoven, ya sordo, vio volar a los pájaros por el ruido de las campanas sin oírlas.' },
];

// ----- Viena, 1808, en invierno: la ciudad vieja dentro de la muralla, con el Graben y su columna de la peste, la casa
// de la condesa Erdődy y la catedral de San Esteban; la muralla con la puerta de Carintia; afuera, el glacis nevado con
// el puesto de castañas y un café; el Theater an der Wien junto al río Wien, y del otro lado, los barrios -----
const viena: MapDef = {
  id: 'viena', name: 'Viena, 1808',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TfZZZZfZZZZfZZZZZfZZZZfZZZfffffffffffffffffT',
    'TfZZZZfZZZZfZZZZZfZZZZfZZZffZZZZZZZZZZZZfffT',
    'TfZZZZfZZZZfZZZZZfZZZZfZZZffZZZZZZZZZZZZfffT',
    'TfffffffffffffffffffffffffffZZZZZZZZZZZZfffT',
    'TfffffffffffffffffZfffffffffZZZZZZZZZZZZfffT',
    'TfffffffffffffffffffffffffffZZZZZZZZZZZZfffT',
    'TfZZZZffZZZZZfZZZZffffffffffZZZZZZZZZZZZfffT',
    'TfZZZZffZZZZZfZZZZffffffZZZffffffffffffffffT',
    'TfZZZZffZZZZZfZZZZffffffZZZffffffffffffffffT',
    'TffffffffffffffffffffffffffffffffffffffffffT',
    'TZZZZZZZZZZZZZZZZZZZZppZZZZZZZZZZZZZZZZZZZZT',
    'TZZZZZZZZZZZZZZZZZZZZppZZZZZZZZZZZZZZZZZZZZT',
    'TppppppppppppppppppppppppppppppppppppppppppT',
    'T.ffffffffffff..,.,..pp.....,...ZZZZZ,..,,.T',
    'T.ffffffffffff.T.....pp.,.T.....ZZZZZT.....T',
    'T,ffffffffffff.....,Tpp,,.....,.ZZZZZ,,.,.,T',
    'T.ffffffffffffppppppppppppppppppppppppppppTT',
    'T,.ZZZZZZZZZZ,...,...pp..Z,.......,...,....T',
    'T..ZZZZZZZZZZ.T,.....pp.,.,,..,....T.......T',
    'T..ZZZZZZZZZZ.,.,T...pp,.........,...,.,T..T',
    'T..ZZZZZZZZZZ.,....,,pp..,..,T..,,.........T',
    'TrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrT',
    'T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~bb~~~~~~~~~~~T',
    'T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~bb~~~~~~~~~~~T',
    'T~~~~~~~~~~~~~~~~~~~~~~~~~~~~~bb~~~~~~~~~~~T',
    'T.,ZZZ,,ZZZ...,.,ZZZZ.,.ZZZ..,pp.....,.T...T',
    'T..ZZZ,.ZZZ.,.T..ZZZZ,,.ZZZ,T.pp,....,.....T',
    'TT,.,...........,.....T.......pp..T........T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [2, 13],
  structures: [
    { kind: 'casa_viena', x: 2, z: 1, w: 4, d: 3, h: 4, color: '#f0dca0' },
    { kind: 'casa_viena', x: 7, z: 1, w: 4, d: 3, h: 4, color: '#f4d0c0' },
    { kind: 'casa_viena', x: 12, z: 1, w: 5, d: 3, h: 4, color: '#d8e8d8' },
    { kind: 'casa_viena', x: 18, z: 1, w: 4, d: 3, h: 4, color: '#f0e8d0' },
    { kind: 'casa_viena', x: 23, z: 1, w: 3, d: 3, h: 4, color: '#e8d0a8' },
    { kind: 'casa_viena', x: 2, z: 7, w: 4, d: 3, h: 3, color: '#f8e0b8' },
    { kind: 'casa_viena', x: 8, z: 7, w: 5, d: 3, h: 3, color: '#f0c8c8' },
    { kind: 'casa_viena', x: 14, z: 7, w: 4, d: 3, h: 3, color: '#f4d0c0' },
    { kind: 'casa_viena', x: 24, z: 8, w: 3, d: 2, h: 3, color: '#d8e8d8' },
    { kind: 'casa_viena', x: 3, z: 26, w: 3, d: 2, h: 2, color: '#f0e8d0' },
    { kind: 'casa_viena', x: 8, z: 26, w: 3, d: 2, h: 2, color: '#e8d0a8' },
    { kind: 'casa_viena', x: 17, z: 26, w: 4, d: 2, h: 2, color: '#f8e0b8' },
    { kind: 'casa_viena', x: 24, z: 26, w: 3, d: 2, h: 2, color: '#f0dca0' },
    { kind: 'stephansdom', x: 28, z: 2, w: 12, d: 6 },
    { kind: 'columna_peste', x: 18, z: 5, w: 1, d: 1 },
    { kind: 'bastion', x: 1, z: 11, w: 20, d: 2 },
    { kind: 'bastion', x: 23, z: 11, w: 20, d: 2 },
    { kind: 'teatro_wien', x: 3, z: 18, w: 10, d: 4, rot: 2 },
    { kind: 'casa_viena', x: 32, z: 14, w: 5, d: 3, h: 2, color: '#f4e8c8' },
    { kind: 'puesto_castanas', x: 25, z: 18, w: 1, d: 1 },
  ],
  theme: {
    sky: '#c8d4e0', fog: '#e0e8f0', fogDensity: 0.012, ambient: '#c8d0dc', sun: '#fff4e0',
    tiles: { '.': '#eef2f6', ',': '#e2e8ee', f: '#c8c0b4', p: '#d8d4cc', r: '#a8a098', '~': '#6a8aa0', b: '#8a7a68', Z: '#c8c0b4' },
    props: { tree: '#dfe8ee', trunk: '#4a3a32', rock: '#b8b4ac', building: '#f0dca0', roof: '#b85a44' },
  },
  places: [
    { id: 'graben', name: 'El Graben', text: 'La calle más elegante de Viena, con tiendas, carruajes y una columna de nubes de mármol en el medio. Huele a café y a nieve.', x: 12, z: 5, r: 5 },
    { id: 'stephansdom', name: 'La catedral de San Esteban', text: 'Piedra gris, un techo de tejas de colores en zigzag y una torre tan alta que se pierde entre las nubes de nieve.', x: 33, z: 9, r: 5 },
    { id: 'kartnertor', name: 'La puerta de Carintia', text: 'El paso por la muralla. Arriba, en el bastión, la gente pasea entre árboles pelados mirando los barrios.', x: 21, z: 12, r: 3 },
    { id: 'glacis', name: 'El glacis', text: 'La explanada abierta entre la muralla y los barrios, blanca de nieve. Huele a castañas asadas.', x: 26, z: 18, r: 6 },
    { id: 'teatro', name: 'El Theater an der Wien', text: 'Un teatro largo de color crema junto al río, con la estatua de Papageno en la puerta. Esta noche hay un concierto de cuatro horas.', x: 8, z: 15, r: 4 },
    { id: 'rio_wien', name: 'El río Wien', text: 'Un río chico, medio congelado, que baja hacia el Danubio. Del otro lado, casas bajas y huertas.', x: 20, z: 24, r: 6 },
  ],
  wanderers: [
    { unit: 'copista_viena', lines: ['La letra del maestro Beethoven es un desastre: manchas, tachones, notas encima de notas. ¡Y si te equivocas al copiar, grita!', 'Cada músico tiene su parte: los violines solo ven lo de los violines. Yo copio cada una a mano, nota por nota.', 'Desde que llegó la luz violeta, las notas se escapan de las hojas. Una me mordió el dedo.'] },
    { unit: 'castanera', lines: ['¡Castañas calientes! ¡Para las manos y para la panza!', 'Esta noche hay concierto en el teatro. Dicen que dura cuatro horas y que la sala está helada. Yo vendo castañas a la salida.', 'Allá en el glacis anda un cajón de madera con un péndulo, haciendo tic-tac. No se le puede seguir el paso.'] },
    { unit: 'musico_orquesta', lines: ['Un solo ensayo para cuatro horas de música nueva. ¡Un solo ensayo!', 'El maestro se enoja si no entramos justo en el primer tiempo. Y tiene razón: si uno se adelanta, se desarma todo.', 'En la Quinta hay tres trombones. Nunca se usaron en una sinfonía. Van a hacer temblar el teatro.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_beethoven', x: 10, z: 16, unit: 'beethoven_1808', facing: 0,
      talks: [
        { if: { notFlag: 'beethoven_hablo' }, lines: [
          { who: 'beethoven_1808', text: '¿Qué? ¡Hable más fuerte! … ¿Viene por el concierto? Empieza a las seis y media, y la orquesta no sabe ni dónde empieza cada compás.' },
          { who: 'yo', text: '¿Usted es Beethoven?' },
          { who: 'beethoven_1808', text: 'El mismo. Esta noche estreno dos sinfonías, un concierto para piano y una fantasía con coro. Cuatro horas de música que nadie oyó nunca.' },
          { who: 'beethoven_1808', text: 'Y desde que bajó esa luz violeta, las notas se escapan de las partituras, el tic-tac de un metrónomo endemoniado desarma el ritmo y ningún compás cierra. Como si quisieran que todo se callara.' },
          { who: 'beethoven_1808', text: 'Tome: así se lleva el tiempo, con el primer golpe más fuerte. Y ayúdeme con tres cosas: las figuras, la orquesta y mi sinfonía.' },
        ], actions: [{ learn: 'carta_tiempo_fuerte' }, { codex: 'concepto:compas' }, { codex: 'celebre:beethoven' }, { flag: 'beethoven_hablo' }, { toast: 'Nueva carta: Tiempo fuerte (sigue el ritmo)' }] },
        { if: { all: [{ flag: 'beethoven_libre' }, { notFlag: 'beethoven_final' }] }, lines: [
          { who: 'beethoven_1808', text: 'Los compases cierran y las notas se quedan en su lugar. La orquesta va a llegar viva al final… aunque yo no la oiga entera.' },
          { who: 'beethoven_1808', text: 'Hace seis años pensé en rendirme. Escribí una carta a mis hermanos contándolo. No la mandé nunca, y seguí: hay demasiada música adentro como para callarla.' },
          { who: 'beethoven_1808', text: 'Tome mi cuaderno de bocetos. Mire cuántas veces taché esas cuatro notas antes de que salieran bien.' },
        ], actions: [{ give: 'cuaderno_bocetos' }, { give: 'castanas', qty: 2 }, { codex: 'concepto:vida_beethoven' }, { codex: 'lugar:theater_an_der_wien' }, { flag: 'beethoven_final' }] },
        { if: { all: [{ flagsCount: ['exp_figuras', 'exp_orquesta', 'exp_quinta'], min: 3 }, { notFlag: 'exp_compas' }] }, lines: [
          { who: 'beethoven_1808', text: 'Figuras, orquesta y sinfonía. Ahora lo que de verdad me quita el sueño: que cada compás cierre.' },
          { who: 'beethoven_1808', text: 'Las partituras están junto a la puerta del teatro. Ponga las barras en su lugar, antes de que llegue el público.' },
        ] },
        { if: { flag: 'exp_compas' }, lines: [{ who: 'beethoven_1808', text: 'El eco está en la sala, en mi escenario. Si se vuelve piano, cuidado con la tapa. Y si se oye un coro que nadie canta… ése es el mío, el que todavía no escribí.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'beethoven_1808', text: 'Siéntese. ¡No, ahí no, que es mi sombrero!' }], actions: [{ heal: true }, { toast: 'Beethoven te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_ries', x: 20, z: 6, unit: 'ferdinand_ries', facing: 0,
      talks: [
        { if: { notFlag: 'ries_hablo' }, lines: [
          { who: 'ferdinand_ries', text: 'Una vez, caminando por el campo, un pastor tocaba una flauta. Yo se lo señalé al maestro y él… no oía nada. Se quedó callado y triste todo el camino.' },
          { who: 'ferdinand_ries', text: 'Por eso esta noche tiene que salir bien. Si quiere ayudarlo, empiece por la catedral: dicen que las notas que se escapan se juntan en la plaza.' },
        ], actions: [{ flag: 'ries_hablo' }, { codex: 'lugar:stephansdom' }] },
        { lines: [{ who: 'ferdinand_ries', text: 'Tome, son de la castañera. Y no le diga al maestro que le hablé de su oído.' }], actions: [{ heal: true }, { toast: 'Ries te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_erdody', x: 10, z: 10, unit: 'condesa_erdody', facing: 0,
      talks: [
        { lines: [
          { who: 'condesa_erdody', text: 'Beethoven vive en mi casa desde el verano. Se pelea con los criados, deja la ropa tirada y compone a cualquier hora… y yo lo dejo, porque lo que sale de ese cuarto es maravilloso.' },
          { who: 'condesa_erdody', text: 'Hay gente importante que quiere llevárselo de Viena. Si se va, esta ciudad se queda sin su mejor música. Habrá que darle una buena razón para quedarse.' },
        ] },
      ],
    },
    {
      kind: 'sign', id: 'exp_figuras', x: 15, z: 5, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_figuras' }, lines: [{ who: 'narrador', text: 'La mesa del copista, en la calle: hojas con pentagramas a medio copiar, tinta, plumas y un pisapapeles. Las notas de algunas hojas se corrieron de lugar.' }],
          actions: [{ reto: { concepts: ['figuras'], count: 2, pass: 2, title: 'Las figuras' }, onPass: [{ flag: 'exp_figuras' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'Se te corrió la tinta. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Las hojas, en orden. Cada nota con su figura.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_orquesta', x: 4, z: 16, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_orquesta' }, lines: [{ who: 'narrador', text: 'Junto a la entrada de los músicos, estuches abiertos: violines, un fagot, una trompa, un par de timbales. Nadie sabe dónde se sienta cada uno.' }],
          actions: [{ reto: { concepts: ['orquesta'], count: 2, pass: 2, title: 'La orquesta' }, onPass: [{ flag: 'exp_orquesta' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'La orquesta se desafinó. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Cada familia en su lugar: cuerdas, maderas, metales y percusión.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_quinta', x: 34, z: 17, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_quinta' }, lines: [{ who: 'narrador', text: 'En la terraza del café, un cartel del concierto de esta noche, todo mojado. Alguien garabateó cuatro notas en el borde.' }],
          actions: [{ reto: { concepts: ['quinta_sinfonia'], count: 2, pass: 2, title: 'La Quinta' }, onPass: [{ flag: 'exp_quinta' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'Se perdió el motivo. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Ta-ta-ta-TAAN. El cartel ya se lee.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_compas', x: 12, z: 17, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_figuras', 'exp_orquesta', 'exp_quinta'], min: 3 }, { notFlag: 'exp_compas' }] },
          lines: [{ who: 'narrador', text: 'Un atril junto a la puerta del teatro con las partituras de esta noche. La Entropía borró las barras de los compases. Para que la orquesta pueda tocar, hay que ponerlas de nuevo.' }],
          actions: [{ minijuego: { tipo: 'compas', concepts: ['compas', 'figuras'], title: 'Las barras de la partitura' },
            onWin: [{ flag: 'exp_compas' }, { give: 'castanas' }, { toast: '¡Cada compás en su lugar! El teatro se abre' }], onLose: [{ toast: 'Cuenta los tiempos de cada figura hasta llenar el compás. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_compas' }, lines: [{ who: 'narrador', text: 'Las partituras de esta noche. ¿Revisar otra página?' }],
          actions: [{ minijuego: { tipo: 'compas', concepts: ['compas', 'figuras'], title: 'Otra página' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Un atril con partituras tapadas. El copista dice que Beethoven quiere primero tus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_catedral', x: 41, z: 3, items: [{ id: 'castanas', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_catedral' },
    { kind: 'chest', id: 'cofre_rio', x: 42, z: 27, items: [{ id: 'castanas' }], coins: 20 },
    { kind: 'enemy', id: 'notas_glacis', x: 17, z: 15, group: ['nota_suelta', 'nota_suelta'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'metronomos_glacis', x: 28, z: 19, group: ['metronomo_loco', 'metronomo_loco'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'notas_graben', x: 25, z: 5, group: ['nota_suelta', 'nota_suelta', 'nota_suelta'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_glacis', x: 39, z: 19, group: ['nota_suelta', 'metronomo_loco', 'nota_suelta'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_orilla', x: 12, z: 27, group: ['metronomo_loco', 'nota_suelta', 'metronomo_loco'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'notas_puente', x: 36, z: 27, group: ['nota_suelta', 'nota_suelta', 'nota_suelta'], level: 3, spread: 2 },
    {
      kind: 'exit', id: 'puerta_teatro', x: 8, z: 17, zone: 'sala_teatro', to: [10, 17], label: 'Entrar al Theater an der Wien',
      lockedUnless: { flag: 'exp_compas' }, locked: 'El portero no deja pasar a nadie: la orquesta todavía no tiene las partituras listas.',
    },
    { kind: 'exit', id: 'salida_archivo_be', x: 1, z: 13, field: 'archivo', zone: 'vestibulo', to: [23, 13], label: 'Volver al Archivo' },
  ],
};

// ----- La sala del Theater an der Wien (arena): el escenario con el telón rojo y las candilejas, los atriles de la
// orquesta y el piano de cola; abajo, el piso de la platea con su pasillo -----
const sala: MapDef = {
  id: 'sala_teatro', name: 'La sala del Theater an der Wien', music: 'combate',
  rows: [
    '#####################',
    '#ZZZZZZZZZZZZZZZZZZZ#',
    '#ZZZZZZZZZZZZZZZZZZZ#',
    '#fffffffffffffffffff#',
    '#ffZffZffZZffffZffZf#',
    '#ffffffffZZfffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffpfffffffff#',
    '#fffffffffpfffffffff#',
    '#fffffffffpfffffffff#',
    '#fffffffffpfffffffff#',
    '#fffffffffpfffffffff#',
    '#fffffffffpfffffffff#',
    '#fffffffffpfffffffff#',
    '#fffffffffpfffffffff#',
    '#####################',
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'escenario', x: 1, z: 1, w: 19, d: 2 },
    { kind: 'atriles', x: 3, z: 4, w: 1, d: 1 },
    { kind: 'atriles', x: 6, z: 4, w: 1, d: 1 },
    { kind: 'piano_cola', x: 9, z: 4, w: 2, d: 2 },
    { kind: 'atriles', x: 15, z: 4, w: 1, d: 1 },
    { kind: 'atriles', x: 18, z: 4, w: 1, d: 1 },
  ],
  theme: {
    sky: '#2a1a1e', fog: '#4a2a28', fogDensity: 0.013, ambient: '#e0c8a8', sun: '#ffe8c0',
    tiles: { f: '#8a3a32', p: '#a8483a', '#': '#d8c8a0', Z: '#8a3a32' },
    props: { tree: '#6a8a4a', trunk: '#6a5a4a', rock: '#b8a888', building: '#d8c8a0', roof: '#8a4a3a' },
  },
  places: [{ id: 'sala', name: 'La sala del teatro', text: 'Hace tanto frío que se ve el aliento. Las velas de las candilejas tiemblan, y en los palcos no hay nadie: el público todavía no llega.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_beethoven', x: 10, z: 8, group: ['eco_beethoven_1808'], level: 5, boss: true,
      intro: [
        { who: 'eco_beethoven_1808', text: '¿Para qué tanta música, si no la oigo? Que se callen los violines, que se callen las trompas, que se calle todo.' },
        { who: 'yo', text: 'Beethoven tampoco la oye, y la escribe igual. La música está adentro.' },
        { who: 'eco_beethoven_1808', text: '¡Entonces que tú tampoco oigas nada!' },
        { who: 'beethoven_1808', text: '(Desde la puerta, gritando) ¡Si se vuelve piano, aléjese de la tapa! ¡Y si oye un coro, no se asuste: cuente los tiempos!' },
      ],
      onWin: [{ flag: 'beethoven_libre' }, { celebre: 'beethoven' }, { fichas: 2 }, { toast: '¡El eco se calma: Beethoven queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_beethoven_libre', x: 10, z: 10, unit: 'c_beethoven', if: { flag: 'beethoven_libre' },
      talks: [
        { if: { notFlag: 'beethoven_libre_hablo' }, lines: [
          { who: 'c_beethoven', text: 'Gracias. La Entropía quería silencio: notas sueltas, tiempos sin orden, compases que no cierran.' },
          { who: 'c_beethoven', text: 'Aunque no oigas, la música está adentro. Cuenta los tiempos, escribe, tacha y vuelve a escribir. Sigue.' },
          { who: 'c_beethoven', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'beethoven_libre_hablo' }] },
        { lines: [{ who: 'c_beethoven', text: '¡Tomaré al destino por el cuello!' }] },
      ],
    },
    { kind: 'exit', id: 'salida_sala', x: 10, z: 19, zone: 'viena', to: [8, 16], label: 'Volver a Viena', lockedUnless: { flag: 'beethoven_libre' }, locked: 'Un metrónomo desbocado tapa la puerta: no te deja salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'arte_beethoven', name: 'Arte: la música está adentro', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz color bronce hacia Viena, 1808', done: { flag: 'zona:viena' }, target: 'portal_beethoven', zone: 'vestibulo' },
      { text: 'Encuentra a Beethoven frente al teatro', done: { flag: 'beethoven_hablo' }, target: 'npc_beethoven', zone: 'viena' },
      { text: 'Haz las tres pruebas: las figuras, la orquesta y la Quinta', done: { flagsCount: ['exp_figuras', 'exp_orquesta', 'exp_quinta'], min: 3 } },
      { text: 'Pon las barras de la partitura junto a la puerta del teatro', done: { flag: 'exp_compas' }, target: 'mesa_compas', zone: 'viena' },
      { text: 'Vence al eco de Beethoven en la sala del teatro', done: { flag: 'beethoven_libre' }, target: 'puerta_teatro', zone: 'viena' },
      { text: 'Habla con Beethoven, ya libre', done: { flag: 'beethoven_libre_hablo' }, target: 'npc_beethoven_libre', zone: 'sala_teatro' },
      { text: 'Vuelve con Beethoven, frente al teatro', done: { flag: 'beethoven_final' }, target: 'npc_beethoven', zone: 'viena' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_beethoven' }, { toast: 'Época completa: Viena, 1808. Beethoven se une a tus célebres.' }],
  },
  {
    id: 'catedral_escondida', name: 'Detrás de la catedral', startIf: { flag: 'beethoven_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido detrás de San Esteban', done: { flag: 'secreto_catedral' } }],
    reward: [{ coins: 20 }],
  },
];

export const BEETHOVEN = { units, abilities, items, maps: [viena, sala], concepts, challenges, celebrities: [], landmarks, quests };
