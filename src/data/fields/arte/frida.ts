// Arte, época 8: Coyoacán, octubre de 1938. Frida Kahlo tiene 31 años y está por viajar a Nueva York, a su primera
// exposición individual, en la galería de Julien Levy (se inaugura en noviembre). Ese verano el actor Edward G. Robinson
// le compró cuatro cuadros, la primera venta grande de su vida, y en abril André Breton le dijo que era surrealista;
// ella responde que no pinta sueños, sino su propia realidad. Vive con Diego Rivera en las casas estudio de San Ángel, y
// la Casa Azul de Coyoacán, donde nació, está prestada a unos huéspedes, pero ella vuelve siempre: ahí están su padre y
// su hermana Cristina, el jardín de Coyoacán y el mercado, de donde saca las frutas de sus naturalezas muertas (en 1938
// pinta «Pitahayas»). La Entropía soltó al eco de Frida, que solo pinta el dolor («Solo pinto el dolor. Solo el dolor»).
// Tres pruebas (el autorretrato, el arte popular y el muralismo), el minijuego El papel picado, sobre la simetría, y el
// eco en el jardín de la Casa Azul, donde se transforma en el espejo del dosel e invoca la corona de flores.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import type { SimetriaDef } from '../../../game/simetria';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Frida)
  { id: 'carta_espejo', name: 'Espejo', icon: 'triple', field: 'arte', description: 'Un golpe y su reflejo, como en el espejo que Frida tenía sobre la cama: dos golpes seguidos a distancia, el segundo igual al primero. En el QTE, repite la secuencia.', element: 'ingenio', kind: 'attack', shape: 'single', range: 5, power: 5, hits: 2, cost: 3, cooldown: 2, fx: 'bolt', qte: 'secuencia', color: '#2a9ad8', concept: 'simetria' },
  // Enemigos
  { id: 'cohetazo', name: 'Cohetazo', field: 'arte', description: 'Se le prende la mecha y revienta en chispas de colores sobre los de al lado.', element: 'caos', kind: 'attack', shape: 'area', range: 3, area: 1.2, power: 5, cost: 1, cooldown: 2, fx: 'blast', color: '#ff8a1a', status: [{ id: 'aturdido', turns: 1, chance: 0.15 }] },
  { id: 'risa_calavera', name: 'Risa de calavera', field: 'arte', description: 'Se ríe tan fuerte que da escalofríos: un golpe desde lejos que confunde.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#f8f4ec', status: [{ id: 'confundido', turns: 1, chance: 0.2 }] },
  { id: 'reflejo_roto', name: 'Reflejo roto', field: 'arte', description: 'El espejo te devuelve una imagen rota y filosa.', element: 'caos', kind: 'attack', shape: 'single', range: 2, power: 7, cost: 1, cooldown: 1, fx: 'slash', color: '#9ab8cc', status: [{ id: 'ralentizado', turns: 1, chance: 0.2 }] },
];

const items: ItemDef[] = [
  { id: 'exvoto_frida', name: 'El exvoto de hojalata', field: 'arte', kind: 'reliquia', rarity: 'historico', color: '#c8ccd4', perks: { energy: 0.06, lifesteal: 0.05 },
    description: 'Una lámina de hojalata pintada a mano: una señora en una cama, un santo que aparece entre nubes y, abajo, unas letras que dan gracias por haberse salvado.',
    lore: 'Los exvotos (o retablos) son pinturas pequeñas, casi siempre sobre lámina, que la gente encargaba para agradecer un milagro: un accidente del que salió viva, una enfermedad que se curó. Frida juntó cientos y los colgó en las paredes de su casa. Su pintura les debe mucho: el tamaño pequeño, los colores fuertes, contar lo que pasó con todo detalle y una frase que lo explica.' },
  { id: 'pan_de_muerto', name: 'Pan de muerto', field: 'arte', kind: 'consumible', description: 'Un pan redondo con huesitos de masa encima y azúcar, del que se pone en la ofrenda. Recupera 25 de vida.', heal: 25, color: '#e8a860' },
];

const FRIDA_MODEL: UnitDef['model'] = { skin: '#d8a880', body: '#c23c3a', legs: '#2a6a5a', accent: '#e8c040', hair: { style: 'crownbraids', color: '#1a120c' }, top: 'dress', accessories: ['flowers', 'earrings', 'unibrow'], brow: 'thick', mouth: 'serious', lashes: true, gear: { main: { shape: 'brush', color: '#c23c3a' } } };

const units: UnitDef[] = [
  {
    id: 'frida_1938', name: 'Frida Kahlo', title: 'Pintora, 31 años', field: 'arte',
    model: FRIDA_MODEL,
    stats: { hp: 24, atk: 4, def: 3, mov: 3, spd: 5, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Magdalena Carmen Frida Kahlo Calderón nació en Coyoacán en 1907, aunque decía que en 1910, el año en que empezó la Revolución. Pinta casi siempre cuadros pequeños, muchos de ellos autorretratos, con los colores y las cosas de México.',
  },
  {
    id: 'diego_rivera', name: 'Diego Rivera', title: 'Muralista, 52 años', field: 'arte',
    model: { skin: '#d8a880', body: '#5a5a4a', legs: '#4a4038', accent: '#c8a040', hair: { style: 'flat', color: '#2a1e14' }, top: 'coat', accessories: ['hat'], accessoryColor: '#6a5a3a', build: 'fat', mouth: 'smile', boots: '#3a2a1a', gear: { main: { shape: 'brush', color: '#8a6a3a' } } },
    stats: { hp: 30, atk: 5, def: 4, mov: 3, spd: 4, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Guanajuato en 1886. Vivió catorce años en Europa y volvió a México a pintar murales enormes en los edificios públicos, con la historia del país para que todos la vieran. Es el esposo de Frida.',
  },
  {
    id: 'cristina_kahlo', name: 'Cristina Kahlo', title: 'Su hermana menor', field: 'arte',
    model: { skin: '#d8a880', body: '#3a6ab8', legs: '#2a2a3a', accent: '#f0e8d8', hair: { style: 'bun', color: '#1a120c' }, top: 'dress', accessories: ['earrings'], lashes: true, mouth: 'smile' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Once meses menor que Frida: crecieron juntas en la Casa Azul. Vive en Coyoacán con sus dos hijos, a los que Frida quiere como si fueran suyos.',
  },
  {
    id: 'guillermo_kahlo', name: 'Guillermo Kahlo', title: 'El padre, fotógrafo', field: 'arte',
    model: { skin: '#f0d0b8', body: '#2a2a2e', legs: '#2a2a2e', accent: '#e8e0d0', hair: { style: 'flat', color: '#d8d8d8' }, top: 'coat', accessories: ['glasses'], mouth: 'neutral', boots: '#16161c', gear: { main: { shape: 'staff', color: '#5a3a24' } } },
    stats: { hp: 18, atk: 2, def: 3, mov: 3, spd: 3, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Alemania y llegó a México a los diecinueve años. Fotografió iglesias y edificios de todo el país. Construyó la Casa Azul y le enseñó a Frida a usar la cámara, a retocar las fotos con pincel finito y a mirar con paciencia.',
  },
  {
    id: 'frutera_coyoacan', name: 'Frutera del mercado', title: 'Vende pitahayas', field: 'arte',
    model: { skin: '#b07a50', body: '#e8307a', legs: '#3a2a3a', accent: '#3ab05a', hair: { style: 'braids', color: '#121216' }, top: 'dress', accessories: ['scarf'], accessoryColor: '#2a9ad8', lashes: true, mouth: 'smile' },
    stats: { hp: 18, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Vende fruta en el mercado de Coyoacán desde niña: pitahayas, mameyes, tunas, chirimoyas. Frida le compra las más raras para pintarlas.',
  },
  {
    id: 'cartonero', name: 'Cartonero', title: 'Hace Judas y calaveras', field: 'arte',
    model: { skin: '#b07a50', body: '#f0e8d8', legs: '#3a3a4a', accent: '#d83a3a', hair: { style: 'flat', color: '#1a1a1a' }, top: 'tunic', accessories: ['hat'], accessoryColor: '#c8a868', mouth: 'smile', build: 'slim', gear: { main: { shape: 'brush', color: '#d83a3a' } } },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Hace figuras de cartón y engrudo: Judas para el Sábado de Gloria, calaveras para el Día de Muertos, máscaras para el carnaval. También pica papel con cincel y martillo.',
  },
  {
    id: 'judas_carton', name: 'Judas de cartón', title: 'Se le prendió la mecha', field: 'arte',
    model: { shape: 'monster', monster: 'judas_carton', skin: '#d83a3a', body: '#d83a3a', accent: '#f0c020', eyes: '#c23cff', scale: 0.85 },
    stats: { hp: 22, atk: 6, def: 3, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.5 },
    element: 'caos', resist: { ingenio: 0.9, fisico: 1.2 }, abilities: ['cohetazo'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5, drops: [{ item: 'pan_de_muerto', chance: 0.2 }],
    bio: 'Un Judas de cartonería, de los que se queman el Sábado de Gloria con cohetes adentro. La Entropía le prendió la mecha antes de tiempo, y camina buscando dónde reventar.',
    lesson: 'La cartonería es un arte popular mexicano: se hace un armazón de carrizo, se le pegan capas de papel con engrudo, se deja secar y se pinta. Así se hacen los Judas, las calaveras y, desde los años treinta, los alebrijes. Frida y Diego tenían Judas enormes en su casa.',
  },
  {
    id: 'calavera_azucar', name: 'Calavera de azúcar', title: 'Se ríe de todo', field: 'arte',
    model: { shape: 'monster', monster: 'calavera_azucar', skin: '#f8f4ec', body: '#f8f4ec', accent: '#e8307a', eyes: '#c23cff', scale: 1.0 },
    stats: { hp: 14, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.0 }, abilities: ['risa_calavera'], kind: 'tirador',
    xp: 15, coins: 5,
    bio: 'Una calavera de azúcar del Día de Muertos, con flores de colores y los ojos de papel brillante. Se bajó de la ofrenda y rueda riéndose.',
    lesson: 'En el Día de Muertos (1 y 2 de noviembre) se pone una ofrenda para los que ya murieron: sus fotos, su comida favorita, flores de cempasúchil, velas, papel picado, pan de muerto y calaveras de azúcar con su nombre. No es una fiesta triste: se recuerda a los muertos con cariño, y hasta se hacen bromas sobre la muerte.',
  },
  {
    id: 'eco_frida_1938', name: 'El eco de Frida', title: 'Solo pinto el dolor', field: 'arte',
    model: { ...FRIDA_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'brush', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 74, atk: 7, def: 4, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { ingenio: 1.2, caos: 0.5 }, abilities: ['reflejo_roto', 'risa_calavera', 'cohetazo'],
    special: { name: 'Papel picado negro', shout: '¡Que todo quede del color del dolor!', color: '#2a2a3a', every: 13, steps: [
      { kind: 'summon', ids: ['calavera_azucar'] }, { kind: 'zones', at: 0.4, pattern: 'cruz', power: 5, color: '#2a2a3a' } ] },
    boss: true, xp: 120, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El espejo del dosel', text: 'El eco se acuesta en el aire, como en una cama. Arriba aparece un espejo enorme con marco de hojalata, el que le pusieron sobre la cama después del accidente. En el vidrio no se ve una cara: se ven dos ojos que no parpadean.', minijuego: 'simetria',
        arena: { sky: '#1a2a4a', fog: '#2a3a5a', light: '#ffc080' },
        model: { shape: 'monster', monster: 'espejo_dosel', skin: '#c8ccd4', body: '#c8ccd4', accent: '#2a9ad8', eyes: '#c23cff', scale: 1.15 },
        summon: ['judas_carton', 'calavera_azucar'] },
      { atHp: 0.3, name: 'La corona de flores', text: 'El espejo se raja y por las grietas salen flores: cempasúchil, bugambilias, rosas. Se trenzan solas, como el pelo de Frida, en una corona.', haste: 1.15, special: INVOCACIONES.frida,
        hazard: { name: 'Lluvia de pétalos', every: 4, count: 3, power: 5, color: '#ff6ad8', status: [{ id: 'confundido', turns: 1, chance: 0.2 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Frida. Se quedó solo con el dolor del accidente y de las operaciones, y se olvidó de los colores, de las frutas, de los monos y de las fiestas que también pintaba.',
    lesson: 'Frida pintó su dolor, pero no solo su dolor: también su casa, su país, sus animales, su ropa de tehuana, las frutas del mercado y a la gente que quería. Lo que la hace única es que pintó su propia realidad, sin esconder nada, con los colores y las formas del arte popular mexicano.',
    exam: ['simetria', 'vida_frida'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'autorretrato', field: 'arte', name: 'El autorretrato', topic: 'frida',
    summary: 'Un autorretrato es un retrato que el artista hace de sí mismo, casi siempre mirándose en un espejo. Frida pintó unos 55 autorretratos, más de un tercio de todos sus cuadros. Empezó en 1926, en la cama, después del accidente: su madre le hizo poner un espejo en el techo de la cama y un caballete especial para pintar acostada. «Me pinto a mí misma porque paso mucho tiempo sola y porque soy el tema que mejor conozco», explicó. En sus autorretratos casi siempre mira de frente, seria, con las cejas juntas, y alrededor pone cosas que cuentan algo: monos, loros, collares, flores, raíces, cintas con letras.',
    example: ['En el «Autorretrato con mono», de 1938, la abraza su mono araña, Fulang-Chang.', 'Rembrandt, Van Gogh y Durero también se pintaron muchas veces: es una forma de estudiarse y de contar quién eres.'] },
  { id: 'arte_popular', field: 'arte', name: 'El arte popular mexicano', topic: 'frida',
    summary: 'El arte popular es el que hace la gente del pueblo, muchas veces sin haber estudiado arte: la cartonería (Judas, calaveras), el papel picado, la alfarería, los textiles bordados, las máscaras, los juguetes de madera y los exvotos (pinturas sobre lámina que agradecen un milagro). Después de la Revolución, muchos artistas mexicanos lo miraron con orgullo, como parte de lo que es México. Frida lo juntaba, lo usaba en su ropa (el vestido de tehuana, de Tehuantepec, en Oaxaca) y lo llevó a sus cuadros: los colores fuertes, los tamaños chicos y las letras de los exvotos.',
    example: ['En 1938 pintó «El marco», con un marco de vidrio pintado como los del arte popular; al año siguiente lo compró el Louvre, en París.', 'El papel picado se hace con varias hojas de papel de china, una sobre otra, picadas con cincel y martillo.'] },
  { id: 'muralismo', field: 'arte', name: 'El muralismo mexicano', topic: 'frida',
    summary: 'Después de la Revolución, en 1921, el gobierno de México empezó a encargar murales enormes en las paredes de los edificios públicos: escuelas, ministerios, palacios. La idea era que la historia de México, sus trabajadores y sus pueblos indígenas estuvieran a la vista de todos, también de los que no sabían leer. Los muralistas más famosos fueron Diego Rivera, José Clemente Orozco y David Alfaro Siqueiros, los «tres grandes». Muchos pintaban al fresco, sobre el yeso húmedo. Frida no pintó murales: hizo lo contrario, cuadros chicos e íntimos.',
    example: ['Diego pintó en el Palacio Nacional la historia de México, desde los aztecas hasta su tiempo.', 'En 1933, en Nueva York, el mural que pintaba Diego en el Rockefeller Center fue tapado y después destruido porque tenía la cara de Lenin.'] },
  { id: 'simetria', field: 'arte', name: 'La simetría', topic: 'frida', ability: 'carta_espejo',
    summary: 'Una figura tiene simetría cuando se puede doblar por una línea y las dos mitades coinciden: esa línea es su eje de simetría. Lo de un lado está igual del otro, pero al revés, como en un espejo: una casilla a dos pasos del eje tiene su gemela a dos pasos del otro lado. Una figura puede tener un eje (una mariposa), varios (una estrella, un cuadrado tiene cuatro) o ninguno. La simetría está en el arte popular (bordados, papel picado, cántaros), en la naturaleza (flores, hojas, el cuerpo de casi todos los animales) y en los cuadros de Frida, que muchas veces la ponen en el centro, de frente.',
    example: ['La letra A tiene un eje vertical; la letra E, uno horizontal; la letra H, los dos.', 'Un cuadrado tiene cuatro ejes: el vertical, el horizontal y las dos diagonales.'] },
  { id: 'papel_picado', field: 'arte', name: 'Doblar y recortar', topic: 'frida',
    summary: 'Si doblas un papel por la mitad y recortas una figura, al abrirlo la figura sale dos veces, reflejada a los dos lados del doblez: el doblez es el eje de simetría. Si lo doblas dos veces (en cuatro), sale cuatro veces, reflejada en los dos dobleces. Lo que está pegado al doblez queda en el centro, y lo que está lejos del doblez queda en los bordes. Así se hacen las tiras de papel picado más sencillas, y también los copos de nieve de papel.',
    example: ['Un medio corazón recortado junto al doblez se abre como un corazón entero.', 'Si en vez de reflejar se copiara, el dibujo no quedaría simétrico.'] },
  { id: 'vida_frida', field: 'arte', name: 'Frida Kahlo, la que se pintó a sí misma', topic: 'frida',
    summary: 'Frida Kahlo (1907-1954) nació en la Casa Azul de Coyoacán. A los seis años tuvo polio y le quedó una pierna más delgada. A los dieciocho, en 1925, el camión en que iba chocó con un tranvía: se rompió la columna y la pelvis, y pasó meses en cama, donde empezó a pintar. Tuvo más de treinta operaciones en su vida. En 1929 se casó con Diego Rivera. En 1938 hizo su primera exposición, en Nueva York, y en 1939 el Louvre compró uno de sus cuadros. Pintó unos 143 cuadros, unos 55 de ellos autorretratos. Pocos meses antes de morir, cuando le cortaron una pierna, escribió en su diario: «Pies, ¿para qué los quiero si tengo alas pa\' volar?». Hoy la Casa Azul es un museo.',
    example: ['Breton dijo que era surrealista; ella respondió que nunca pintó sueños, sino su propia realidad.', 'Su cara está en el billete de quinientos pesos mexicanos, junto con Diego.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'arte' } as ChallengeDef);
const sm = (x: SimetriaDef) => x;
const challenges: ChallengeDef[] = [
  // El autorretrato
  r({ id: 'fk_au_1', concept: 'autorretrato', kind: 'opcion', prompt: '¿Qué es un autorretrato?',
    options: ['Un retrato que el artista hace de sí mismo', 'Un retrato de un auto', 'Una foto tomada por otro', 'Un paisaje pintado de memoria'], answer: 0,
    explain: 'Casi siempre se pinta mirándose en un espejo.' }),
  r({ id: 'fk_au_2', concept: 'autorretrato', kind: 'vf', prompt: 'Frida empezó a pintar acostada, con un espejo en el techo de su cama.', answer: true,
    explain: 'Verdadero: después del accidente de 1925, su madre le hizo poner el espejo y un caballete para la cama.' }),
  r({ id: 'fk_au_3', concept: 'autorretrato', kind: 'opcion', prompt: '¿Por qué decía Frida que se pintaba a sí misma?', level: 2,
    options: ['Porque pasaba mucho tiempo sola y era el tema que mejor conocía', 'Porque no tenía modelos que pagar', 'Porque se lo pidió Diego', 'Porque no sabía pintar otra cosa'], answer: 0,
    explain: 'Y porque pintando se entendía. Pero también pintó frutas, animales, gente y su país.' }),
  r({ id: 'fk_au_4', concept: 'autorretrato', kind: 'opcion', prompt: '¿Más o menos cuántos de sus cuadros son autorretratos?', level: 2,
    options: ['Unos 55, más de un tercio', 'Casi todos', 'Solo uno', 'Ninguno'], answer: 0,
    explain: 'De unos 143 cuadros, unos 55 son autorretratos.' }),
  r({ id: 'fk_au_5', concept: 'autorretrato', kind: 'opcion', prompt: '¿Qué otro pintor de esta biblioteca también se pintó muchas veces a sí mismo?', level: 3,
    options: ['Van Gogh', 'Miguel Ángel, en el techo de la Sixtina', 'Shakespeare', 'Beethoven'], answer: 0,
    explain: 'Van Gogh se pintó más de treinta veces, muchas por no poder pagar modelos.' }),
  // El arte popular
  r({ id: 'fk_ap_1', concept: 'arte_popular', kind: 'opcion', prompt: '¿Qué es un exvoto?',
    options: ['Una pintura chica sobre lámina que agradece un milagro', 'Un voto en una elección', 'Una escultura de mármol', 'Un tipo de mural'], answer: 0,
    explain: 'Cuenta lo que pasó, con un santo que ayuda y una frase abajo. Frida juntó cientos.' }),
  r({ id: 'fk_ap_2', concept: 'arte_popular', kind: 'opcion', prompt: '¿De dónde es el vestido de tehuana que usaba Frida?',
    options: ['De Tehuantepec, en Oaxaca', 'De Madrid', 'De Nueva York', 'De Lima'], answer: 0,
    explain: 'Lo usaba casi siempre: falda larga, huipil bordado y flores en el pelo.' }),
  r({ id: 'fk_ap_3', concept: 'arte_popular', kind: 'vf', prompt: 'Los Judas de cartón se queman el Sábado de Gloria.', answer: true,
    explain: 'Verdadero: tienen cohetes adentro y revientan en la calle, entre aplausos.' }),
  r({ id: 'fk_ap_4', concept: 'arte_popular', kind: 'ordenar', prompt: 'Ordena cómo se hace una figura de cartonería.', level: 2,
    steps: ['Armar el esqueleto con carrizo', 'Pegarle capas de papel con engrudo', 'Dejar secar al sol', 'Pintarla de colores'],
    explain: 'Engrudo es una pasta de harina y agua. Así se hacen los Judas, las calaveras y los alebrijes.' }),
  r({ id: 'fk_ap_5', concept: 'arte_popular', kind: 'opcion', prompt: '¿Qué cuadro de Frida compró el Louvre en 1939?', level: 3,
    options: ['«El marco», con un marco de vidrio pintado al estilo popular', '«La Gioconda»', '«Las meninas»', '«Los girasoles»'], answer: 0,
    explain: 'Fue la primera pintura de una artista mexicana del siglo XX en entrar al museo.' }),
  // El muralismo
  r({ id: 'fk_mu_1', concept: 'muralismo', kind: 'opcion', prompt: '¿Para qué se pintaban los murales mexicanos en los edificios públicos?',
    options: ['Para que todos vieran la historia de México, también los que no sabían leer', 'Para tapar las grietas', 'Para venderlos', 'Para que nadie los viera'], answer: 0,
    explain: 'Empezaron en 1921, después de la Revolución.' }),
  r({ id: 'fk_mu_2', concept: 'muralismo', kind: 'opcion', prompt: '¿Quiénes eran los «tres grandes» del muralismo?',
    options: ['Rivera, Orozco y Siqueiros', 'Frida, Cristina y Diego', 'Van Gogh, Gauguin y Monet', 'Leonardo, Miguel Ángel y Rafael'], answer: 0,
    explain: 'Diego Rivera, José Clemente Orozco y David Alfaro Siqueiros.' }),
  r({ id: 'fk_mu_3', concept: 'muralismo', kind: 'vf', prompt: 'Frida pintaba murales enormes, como Diego.', answer: false, level: 2,
    explain: 'Falso: hizo lo contrario, cuadros chicos e íntimos, a veces del tamaño de un exvoto.' }),
  r({ id: 'fk_mu_4', concept: 'muralismo', kind: 'opcion', prompt: 'Muchos muralistas pintaban al fresco. ¿Qué es eso?', level: 2,
    options: ['Pintar sobre el yeso todavía húmedo', 'Pintar al aire libre', 'Pintar con pintura fría', 'Pintar solo de mañana'], answer: 0,
    explain: 'Como Miguel Ángel en la Sixtina: el color se seca con el yeso y queda dentro del muro.' }),
  // La simetría
  r({ id: 'fk_si_1', concept: 'simetria', kind: 'opcion', prompt: '¿Cuántos ejes de simetría tiene un cuadrado?',
    options: ['4', '1', '2', '0'], answer: 0,
    explain: 'El vertical, el horizontal y las dos diagonales.' }),
  r({ id: 'fk_si_2', concept: 'simetria', kind: 'vf', prompt: 'Si doblas una figura por su eje de simetría, las dos mitades coinciden.', answer: true,
    explain: 'Verdadero: eso es justo un eje de simetría.' }),
  r({ id: 'fk_si_3', concept: 'simetria', kind: 'opcion', prompt: '¿Cuál de estas letras tiene un eje horizontal pero no vertical?', level: 2,
    options: ['E', 'A', 'H', 'F'], answer: 0,
    explain: 'La E se dobla de arriba abajo y coincide; de izquierda a derecha, no. La H tiene los dos; la F, ninguno.' }),
  // El papel picado (minijuego): espejo
  r({ id: 'fk_es_1', concept: 'simetria', kind: 'simetria', prompt: 'Completa la mariposa del bordado: su eje es vertical.',
    simetria: sm({ modo: 'espejo', ejes: ['v'], que: 'la mariposa', figura: ['#.....#', '##.#.##', '.#####.', '##.#.##', '#.....#'] }),
    explain: 'Cada casilla tiene su gemela a la misma distancia del eje, del otro lado.' }),
  r({ id: 'fk_es_2', concept: 'simetria', kind: 'simetria', prompt: 'Completa el corazón del exvoto.',
    simetria: sm({ modo: 'espejo', ejes: ['v'], que: 'el corazón', figura: ['.##...##.', '####.####', '#########', '#########', '.#######.', '..#####..', '...###...', '....#....'] }),
    explain: 'La columna del medio es el eje: la de al lado del eje se copia al lado del eje, la del borde al borde.' }),
  r({ id: 'fk_es_3', concept: 'simetria', kind: 'simetria', prompt: 'Esta flecha de un textil tiene el eje horizontal. Completa la parte de abajo.', level: 2,
    simetria: sm({ modo: 'espejo', ejes: ['h'], que: 'la flecha', figura: ['....#...', '....##..', '#######.', '########', '#######.', '....##..', '....#...'] }),
    explain: 'La fila del medio es el eje: la de arriba se repite abajo, al revés.' }),
  r({ id: 'fk_es_4', concept: 'simetria', kind: 'simetria', prompt: 'Una flor de papel picado con dos ejes. Ves solo un cuarto: completa los otros tres.', level: 2,
    simetria: sm({ modo: 'espejo', ejes: ['v', 'h'], que: 'la flor', figura: ['....#....', '...###...', '..#.#.#..', '.#######.', '..#.#.#..', '...###...', '....#....'] }),
    explain: 'Primero refleja a la derecha, después todo hacia abajo.' }),
  r({ id: 'fk_es_5', concept: 'simetria', kind: 'simetria', prompt: 'El papel picado grande del altar: dos ejes, y solo ves un cuarto.', level: 3,
    simetria: sm({ modo: 'espejo', ejes: ['v', 'h'], que: 'el papel del altar', figura: ['#........#', '.#.####.#.', '..#....#..', '.#.#..#.#.', '.#..##..#.', '.#..##..#.', '.#.#..#.#.', '..#....#..', '.#.####.#.', '#........#'] }),
    explain: 'Con un número par de columnas, el eje pasa entre dos columnas: la quinta y la sexta son gemelas.' }),
  // Ejes
  r({ id: 'fk_ej_1', concept: 'simetria', kind: 'simetria', prompt: '¿Qué ejes de simetría tiene esta cruz de un bordado?',
    simetria: sm({ modo: 'ejes', que: 'la cruz', figura: ['..#..', '..#..', '#####', '..#..', '..#..'] }),
    explain: 'Los cuatro: el vertical, el horizontal y las dos diagonales.' }),
  r({ id: 'fk_ej_2', concept: 'simetria', kind: 'simetria', prompt: '¿Qué ejes tiene esta flecha?',
    simetria: sm({ modo: 'ejes', que: 'la flecha', figura: ['..#..', '.###.', '#.#.#', '..#..', '..#..'] }),
    explain: 'Solo el vertical: si la doblas de arriba abajo, la punta no cae sobre el palo.' }),
  r({ id: 'fk_ej_3', concept: 'simetria', kind: 'simetria', prompt: '¿Y esta escuadra de carpintero, con sus dos brazos iguales?', level: 2,
    simetria: sm({ modo: 'ejes', que: 'la escuadra', figura: ['#....', '#....', '#....', '#....', '#####'] }),
    explain: 'Solo una diagonal, la que va de la esquina de abajo a la de arriba: dobla por ahí y un brazo cae sobre el otro.' }),
  r({ id: 'fk_ej_4', concept: 'simetria', kind: 'simetria', prompt: '¿Qué ejes tiene este rehilete de papel?', level: 3,
    simetria: sm({ modo: 'ejes', que: 'el rehilete', figura: ['.#..', '.###', '###.', '..#.'] }),
    explain: 'Ninguno: gira y se ve igual, pero no se puede doblar por ningún lado para que coincida. Eso es otra simetría, la de rotación.' }),
  r({ id: 'fk_ej_5', concept: 'simetria', kind: 'simetria', prompt: '¿Qué ejes tiene este dibujo de dos cuadros en las esquinas?', level: 3,
    simetria: sm({ modo: 'ejes', que: 'el dibujo', figura: ['##...', '##...', '..#..', '...##', '...##'] }),
    explain: 'Las dos diagonales, pero ni el vertical ni el horizontal: al doblar de arriba abajo, el cuadro de arriba no cae sobre el de abajo.' }),
  // Doblar y recortar
  r({ id: 'fk_do_1', concept: 'papel_picado', kind: 'simetria', prompt: 'El cartonero dobló el papel por la mitad (el doblez es la derecha) y recortó. ¿Cómo queda abierto?',
    simetria: sm({ modo: 'doblar', ejes: ['v'], que: 'el papel', figura: ['##.', '#..', '###'] }),
    explain: 'Lo que está pegado al doblez queda en el centro, y del otro lado sale al revés.' }),
  r({ id: 'fk_do_2', concept: 'papel_picado', kind: 'simetria', prompt: 'Otra tira doblada por la mitad. ¿Cuál es al abrirla?',
    simetria: sm({ modo: 'doblar', ejes: ['v'], que: 'la tira', figura: ['#..#', '##..', '.#.#'] }),
    explain: 'El doblez refleja: la columna pegada al doblez se repite pegada del otro lado.' }),
  r({ id: 'fk_do_3', concept: 'papel_picado', kind: 'simetria', prompt: 'Ahora el doblez es abajo. ¿Cómo queda al abrirlo hacia abajo?', level: 2,
    simetria: sm({ modo: 'doblar', ejes: ['h'], que: 'el papel', figura: ['##.', '#.#', '...', '.##'] }),
    explain: 'La fila de abajo, pegada al doblez, se repite justo debajo; la de arriba queda en el borde de abajo.' }),
  r({ id: 'fk_do_4', concept: 'papel_picado', kind: 'simetria', prompt: 'Doblado en cuatro: por la derecha y por abajo. ¿Cómo queda abierto?', level: 3,
    simetria: sm({ modo: 'doblar', ejes: ['v', 'h'], que: 'el papel', figura: ['#.#', '##.', '...'] }),
    explain: 'Se refleja dos veces: una por cada doblez. Sale cuatro veces, y queda simétrico de las dos maneras.' }),
  r({ id: 'fk_do_5', concept: 'papel_picado', kind: 'simetria', prompt: 'El papel picado del altar, doblado en cuatro. ¿Cuál es?', level: 3,
    simetria: sm({ modo: 'doblar', ejes: ['v', 'h'], que: 'el papel del altar', figura: ['#..#', '.##.', '#...', '..##'] }),
    explain: 'La esquina de abajo a la derecha (la del doble doblez) queda en el centro.' }),
  // Frida Kahlo
  r({ id: 'fk_vf_1', concept: 'vida_frida', kind: 'opcion', prompt: '¿Dónde nació Frida Kahlo?',
    options: ['En la Casa Azul de Coyoacán', 'En París', 'En Nueva York', 'En Guanajuato'], answer: 0,
    explain: 'La casa que construyó su padre. Hoy es el Museo Frida Kahlo.' }),
  r({ id: 'fk_vf_2', concept: 'vida_frida', kind: 'vf', prompt: 'Frida empezó a pintar después de un accidente de camión, a los dieciocho años.', answer: true,
    explain: 'Verdadero: en 1925, el camión chocó con un tranvía. Pasó meses en cama.' }),
  r({ id: 'fk_vf_3', concept: 'vida_frida', kind: 'opcion', prompt: '¿Qué le contestó Frida a Breton cuando le dijo que era surrealista?', level: 2,
    options: ['Que nunca pintó sueños, sino su propia realidad', 'Que sí, que pintaba sueños', 'Que era impresionista', 'No le contestó'], answer: 0,
    explain: 'Los surrealistas pintaban sueños e ideas raras; ella pintaba lo que le pasaba.' }),
  r({ id: 'fk_vf_4', concept: 'vida_frida', kind: 'ordenar', prompt: 'Ordena lo que pasó.', level: 2,
    steps: ['Nace en Coyoacán', 'Tiene polio a los seis años', 'El accidente del camión', 'Se casa con Diego Rivera', 'Su primera exposición, en Nueva York'],
    explain: '1907, 1913, 1925, 1929 y 1938.' }),
  r({ id: 'fk_vf_5', concept: 'vida_frida', kind: 'opcion', prompt: '«Pies, ¿para qué los quiero si tengo alas pa\' volar?». ¿Cuándo lo escribió?', level: 3,
    options: ['En su diario, cuando le cortaron una pierna, poco antes de morir', 'De niña, en la escuela', 'En una carta a Breton', 'En un mural'], answer: 0,
    explain: 'En 1953. Siguió pintando y hasta fue en su cama a su única exposición en México.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'casa_azul_lm', field: 'arte', name: 'La Casa Azul', where: 'Coyoacán, Ciudad de México',
    text: 'La casa que construyó Guillermo Kahlo en 1904, en la esquina de Londres y Allende, donde nació Frida y donde murió. Sus muros azul cobalto, el patio con plantas, las colecciones de arte popular y el estudio con su ventanal se conservan como ella los dejó: desde 1958 es el Museo Frida Kahlo.' },
  { id: 'jardin_coyoacan_lm', field: 'arte', name: 'El centro de Coyoacán', where: 'Ciudad de México',
    text: 'Un pueblo antiguo al sur de la ciudad, con calles empedradas, la parroquia de San Juan Bautista, el jardín con su kiosco y el mercado. En 1938 todavía se llegaba en tranvía.' },
];

// ----- Coyoacán, 1938: la calle de Londres de oeste a este y la de Allende de norte a sur; al noreste, la Casa Azul,
// azul cobalto, con su patio; casonas de colores en las otras esquinas; al suroeste, el jardín con el kiosco; al sur,
// la parroquia; al sureste, el mercado con sus puestos de colores y los nopales -----
const coyoacan: MapDef = {
  id: 'coyoacan', name: 'Coyoacán, 1938',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'T,....,....,....,....pp...,....,....,....,.T',
    'T.,ZZZZZZ..ZZZZZZ,...pp.ZZZZZ..ZZZZZZZZZ..,T',
    'T..ZZZZZZ..ZZZZZZ.,..pp,ZZZZZ..ZZZZZZZZZ...T',
    'T..ZZZZZZ,.ZZZZZZ..,.pp.ZZZZZ,.ZZZZZZZZZ...T',
    'T..ZZZZZZ.,ZZZZZZ...,pp.ZZZZZ.,ZZZZZZZZZ,..T',
    'Tpppppppppppppppppppppp...,....ZZZZZZZZZ.,.T',
    'T.,ZZZZZ....ZZZZZ,...pp.ZZZZZ..ZZZZZZZZZ..,T',
    'T..ZZZZZ,...ZZZZZ.,..pp,ZZZZZ..ZZZZZZZZZ...T',
    'T..ZZZZZ.,..ZZZZZ..,.pp.ZZZZZ,.ppppppppp...T',
    'T..ZZZZZ..,.ZZZZZ...,pp.ZZZZZ.,ppppppppp,..T',
    'T,....,....,....,....pp...,....ppppppppp.,.T',
    'T.,....,....,....,...pp....,...ppppppppp..,T',
    'TppppppppppppppppppppppppppppppppppppppppppT',
    'TppppppppppppppppppppppppppppppppppppppppppT',
    'T....,....,....,....,pp..,....,....,....,..T',
    'T,....,....,....,....pp...,....,....,....,.T',
    'T.,.gggggggpggggggg..pp..ZZZZZZ.,ZZ..ZZ...,T',
    'T..,gTgggggpggTggTg..pp,.ZZZZZZ..,....,....T',
    'T...gggggggpggggggg,.pp.,ZZZZZZ...,....,...T',
    'T...ggggggZZZgggggg.,pp..ZZZZZZ..ZZ,.ZZ.,..T',
    'T,..ppppppZZZpppppp..pp..ZZZZZZ,....,....,.T',
    'T.Z.ggggggZZZgggggg..pp..pppppp.,....,....,T',
    'T..,ggggTggpggggggg..pp,.pppppp..ZZ...,....T',
    'T...gggggggpggggggg,.pp.,....,....,....,...T',
    'T...gTgggggpgggggTg.,pp..,...Z,....,....,..T',
    'T,..gggggggpggggggg..pp...,....,....,....Z.T',
    'T.,....,....,....,..Zpp....,....,....,....,T',
    'T..,....,....,....,..pp,....,....,....,....T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [2, 14],
  structures: [
    { kind: 'casa_azul', x: 31, z: 2, w: 9, d: 7 },
    { kind: 'casona_colonial', x: 24, z: 2, w: 5, d: 4, color: '#e8a848' },
    { kind: 'casona_colonial', x: 24, z: 7, w: 5, d: 4, color: '#e88a9a' },
    { kind: 'casona_colonial', x: 3, z: 2, w: 6, d: 4, color: '#d8b878' },
    { kind: 'casona_colonial', x: 11, z: 2, w: 6, d: 4, color: '#c87a5a' },
    { kind: 'casona_colonial', x: 3, z: 7, w: 5, d: 4, color: '#a8c8a0' },
    { kind: 'casona_colonial', x: 12, z: 7, w: 5, d: 4, color: '#e8c8a8' },
    { kind: 'kiosco', x: 10, z: 20, w: 3, d: 3 },
    { kind: 'iglesia_andina', x: 25, z: 17, w: 6, d: 5 },
    { kind: 'puesto_tianguis', x: 33, z: 17, w: 2, d: 1, color: '#e8307a' },
    { kind: 'puesto_tianguis', x: 37, z: 17, w: 2, d: 1, color: '#2a9ad8' },
    { kind: 'puesto_tianguis', x: 33, z: 20, w: 2, d: 1, color: '#3ab05a' },
    { kind: 'puesto_tianguis', x: 37, z: 20, w: 2, d: 1, color: '#ff8a1a' },
    { kind: 'puesto_tianguis', x: 33, z: 23, w: 2, d: 1, color: '#e8c020' },
    { kind: 'nopal', x: 29, z: 25, w: 1, d: 1 },
    { kind: 'nopal', x: 41, z: 26, w: 1, d: 1 },
    { kind: 'nopal', x: 2, z: 22, w: 1, d: 1 },
    { kind: 'nopal', x: 20, z: 27, w: 1, d: 1 },
    { kind: 'farol', x: 20, z: 12, w: 1, d: 1 },
    { kind: 'farol', x: 23, z: 15, w: 1, d: 1 },
    { kind: 'farol', x: 3, z: 15, w: 1, d: 1 },
    { kind: 'farol', x: 40, z: 12, w: 1, d: 1 },
    { kind: 'caballete', x: 8, z: 16, w: 1, d: 1 },
  ],
  theme: {
    sky: '#8ac8f0', fog: '#d8e0e8', fogDensity: 0.01, ambient: '#e0d0c0', sun: '#fff4e0',
    tiles: { '.': '#9ab860', ',': '#a8c068', p: '#a8988a', g: '#6aa84a' },
    props: { tree: '#3a8a4a', trunk: '#6a5a4a', rock: '#8a8478', building: '#e8c8a0', roof: '#b85a3a' },
  },
  places: [
    { id: 'casa_azul', name: 'La Casa Azul', text: 'Muros azul cobalto con marcos rojos. La casa donde nació Frida, en la esquina de Londres y Allende.', x: 35, z: 10, r: 4 },
    { id: 'jardin', name: 'El jardín de Coyoacán', text: 'Árboles, bancas, el kiosco de la banda y gente que pasea al atardecer.', x: 11, z: 21, r: 5 },
    { id: 'parroquia', name: 'La parroquia de San Juan Bautista', text: 'Una iglesia de piedra del siglo XVI, con su atrio y su campanario.', x: 28, z: 23, r: 3 },
    { id: 'mercado', name: 'El mercado', text: 'Pitahayas, mameyes, tunas, chiles, flores de cempasúchil, calaveras de azúcar y papel picado para las ofrendas.', x: 36, z: 20, r: 4 },
  ],
  wanderers: [
    { unit: 'frutera_coyoacan', lines: ['¡Pitahayas, pitahayas! La señora Frida se llevó las más feas: dice que son las más bonitas para pintar.', 'Ya viene el Día de Muertos. Este año pongo a mi abuela con su mole en la ofrenda.', 'Desde que bajó esa luz morada, las calaveras de azúcar se bajan solas del puesto. ¡Y se ríen!'] },
    { unit: 'cartonero', lines: ['Primero el carrizo, luego el papel con engrudo, luego al sol, y al final los colores. Así se hace un Judas.', 'Para el papel picado se ponen cincuenta hojas, una sobre otra, y se pica con cincel y martillo. Si lo doblas, sale al revés del otro lado.', 'Un Judas mío se escapó con la mecha prendida. ¡Y no es Sábado de Gloria!'] },
    { unit: 'cristina_kahlo', lines: ['Frida y yo nos escapábamos de misa para comer fruta en el jardín.', 'Mi hermana se va a Nueva York. ¡A Nueva York, con sus cuadros chiquitos!', 'Cuando estuvo en cama tanto tiempo, yo le contaba todo lo que pasaba afuera, para que lo pintara.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_guillermo', x: 34, z: 11, unit: 'guillermo_kahlo', facing: Math.PI,
      talks: [
        { if: { notFlag: 'guillermo_hablo' }, lines: [
          { who: 'guillermo_kahlo', text: 'Buenas tardes. Esta es la casa que construí cuando nacieron mis hijas. Ahora se la prestamos a unos huéspedes, pero sigue siendo la casa de Frida.' },
          { who: 'guillermo_kahlo', text: 'Mi hija vive en San Ángel con Diego, pero hoy vino a Coyoacán. Está en el jardín, pintando junto al kiosco.' },
          { who: 'guillermo_kahlo', text: 'Algo raro pasa desde que bajó esa luz morada. Los Judas del cartonero caminan solos, y en el espejo de la casa ya no se ve nadie. Vaya con ella.' },
        ], actions: [{ codex: 'lugar:casa_azul_lm' }, { flag: 'guillermo_hablo' }] },
        { if: { flag: 'frida_final' }, lines: [{ who: 'guillermo_kahlo', text: 'Frida volvió a reírse. Le saqué una foto, como cuando era niña.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'guillermo_kahlo', text: 'Siéntese un momento a la sombra. Le traigo un pan de muerto.' }], actions: [{ heal: true }, { toast: 'Guillermo Kahlo te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_frida', x: 9, z: 16, unit: 'frida_1938', facing: 0,
      talks: [
        { if: { notFlag: 'frida_hablo' }, lines: [
          { who: 'frida_1938', text: 'No te quedes ahí parado. Pásame esa pitahaya, la del costado rajado. Esa es la que quiero pintar.' },
          { who: 'frida_1938', text: 'En unos días me voy a Nueva York a mostrar mis cuadros. ¡Mis cuadros chiquitos, en una galería de gringos! Todavía no me lo creo.' },
          { who: 'yo', text: '¿Qué pasó con el espejo de la casa?' },
          { who: 'frida_1938', text: 'Mi sombra. La Entropía la soltó, y la pobre se quedó solo con el dolor: el accidente, las operaciones, el corsé. Se olvidó de todo lo demás que pinto.' },
          { who: 'frida_1938', text: 'Toma: así se mira una en el espejo. Y ayúdame con tres cosas que mi sombra olvidó: el autorretrato, el arte popular y los murales de Diego.' },
        ], actions: [{ learn: 'carta_espejo' }, { codex: 'concepto:simetria' }, { codex: 'celebre:frida' }, { flag: 'frida_hablo' }, { toast: 'Nueva carta: Espejo (repite la secuencia)' }] },
        { if: { all: [{ flag: 'frida_libre' }, { notFlag: 'frida_final' }] }, lines: [
          { who: 'frida_1938', text: 'Mi sombra se acordó de los colores. El dolor también está, claro: no lo voy a esconder. Pero no es lo único.' },
          { who: 'frida_1938', text: 'Pinta lo que sientes, sea lo que sea. Nadie más lo puede pintar por ti.' },
          { who: 'frida_1938', text: 'Toma este exvoto. Una señora que se salvó de algo y dio las gracias pintándolo. Como yo.' },
        ], actions: [{ give: 'exvoto_frida' }, { give: 'pan_de_muerto', qty: 2 }, { codex: 'concepto:vida_frida' }, { codex: 'lugar:jardin_coyoacan_lm' }, { flag: 'frida_final' }] },
        { if: { all: [{ flagsCount: ['exp_autorretrato', 'exp_popular', 'exp_murales'], min: 3 }, { notFlag: 'exp_picado' }] }, lines: [
          { who: 'frida_1938', text: 'Eso es. Ahora ve con el cartonero, al mercado: tiene el papel picado para la ofrenda todo revuelto. Mi sombra se metió al jardín de la Casa Azul, y para entrar hay que saber de espejos.' },
        ] },
        { if: { flag: 'exp_picado' }, lines: [{ who: 'frida_1938', text: 'Entra por el portón de la Casa Azul. Si mi sombra se vuelve espejo, busca la simetría. Y cuando lluevan flores, no te quedes quieto.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'frida_1938', text: 'Siéntate un rato. Te pinto una flor en la mejilla, para la suerte.' }], actions: [{ heal: true }, { toast: 'Frida te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_diego', x: 23, z: 20, unit: 'diego_rivera', facing: -Math.PI / 2,
      talks: [
        { if: { notFlag: 'diego_hablo' }, lines: [
          { who: 'diego_rivera', text: '¡Hola! Yo pinto paredes del tamaño de esta iglesia. Frida pinta cuadros del tamaño de un libro. Y te digo una cosa: ella es mejor pintora que yo.' },
          { who: 'diego_rivera', text: 'Si quieres entender qué es un mural, mira la pared de la parroquia, junto a la puerta. Ahí puse unos bocetos.' },
        ], actions: [{ flag: 'diego_hablo' }] },
        { lines: [{ who: 'diego_rivera', text: 'El arte tiene que estar donde lo vea todo el mundo, no encerrado en la casa de un rico.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_autorretrato', x: 7, z: 16, model: 'espejo',
      talks: [
        { if: { notFlag: 'exp_autorretrato' }, lines: [{ who: 'narrador', text: 'Junto al caballete de Frida hay un espejo de mano apoyado en una piedra. Al mirarlo, ves tu cara… y detrás, la de Frida, seria, con las cejas juntas.' }],
          actions: [{ reto: { concepts: ['autorretrato'], count: 2, pass: 2, title: 'El autorretrato' }, onPass: [{ flag: 'exp_autorretrato' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'El reflejo se empaña. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Un espejo, y una que se mira con paciencia.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_popular', x: 35, z: 22, model: 'pintura',
      talks: [
        { if: { notFlag: 'exp_popular' }, lines: [{ who: 'narrador', text: 'En el último puesto del mercado hay exvotos colgados: una lámina con un hombre que se cae de un caballo, otra con una señora en una cama. Abajo, letras que dan las gracias.' }],
          actions: [{ reto: { concepts: ['arte_popular'], count: 2, pass: 2, title: 'El arte popular' }, onPass: [{ flag: 'exp_popular' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'Se cayó una lámina. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Arte hecho por la gente, para la gente.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_murales', x: 24, z: 22, model: 'pintura',
      talks: [
        { if: { notFlag: 'exp_murales' }, lines: [{ who: 'narrador', text: 'En la pared de la parroquia, Diego clavó unos bocetos enormes: campesinos, obreros, pirámides, máquinas, un mercado como este. Todo cabe en una pared.' }],
          actions: [{ reto: { concepts: ['muralismo'], count: 2, pass: 2, title: 'Los murales' }, onPass: [{ flag: 'exp_murales' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'El viento se llevó un boceto. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La historia de un país, pintada para que la vea cualquiera.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_picado', x: 36, z: 19, model: 'altar',
      talks: [
        { if: { all: [{ flagsCount: ['exp_autorretrato', 'exp_popular', 'exp_murales'], min: 3 }, { notFlag: 'exp_picado' }] },
          lines: [{ who: 'narrador', text: 'La mesa del cartonero: pliegos de papel de china de colores, tijeras, cincel y martillo. Los papeles picados para la ofrenda están todos revueltos, a medio cortar.' }],
          actions: [{ minijuego: { tipo: 'simetria', concepts: ['simetria', 'papel_picado'], title: 'El papel picado de la ofrenda' },
            onWin: [{ flag: 'exp_picado' }, { give: 'pan_de_muerto' }, { toast: '¡Papel picado listo! El portón de la Casa Azul se abre' }], onLose: [{ toast: 'Lo de un lado, igual del otro, pero al revés. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_picado' }, lines: [{ who: 'narrador', text: 'La mesa del cartonero, con los papeles en orden. ¿Picar otro?' }],
          actions: [{ minijuego: { tipo: 'simetria', concepts: ['simetria', 'papel_picado'], title: 'Otro papel picado' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Papel de china, tijeras y un cincel. Frida quiere primero sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_jardin', x: 4, z: 27, items: [{ id: 'pan_de_muerto', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_jardin_coyoacan' },
    { kind: 'chest', id: 'cofre_casonas', x: 42, z: 1, items: [{ id: 'pan_de_muerto' }], coins: 20 },
    { kind: 'enemy', id: 'judas_calle', x: 14, z: 11, group: ['judas_carton', 'judas_carton'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'calaveras_mercado', x: 38, z: 25, group: ['calavera_azucar', 'calavera_azucar', 'calavera_azucar'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_allende', x: 27, z: 11, group: ['judas_carton', 'calavera_azucar'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_jardin', x: 15, z: 24, group: ['calavera_azucar', 'judas_carton', 'calavera_azucar'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_atrio', x: 30, z: 27, group: ['judas_carton', 'calavera_azucar', 'judas_carton'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'porton_casa_azul', x: 37, z: 9, zone: 'jardin_casa_azul', to: [10, 17], label: 'Entrar al jardín de la Casa Azul',
      lockedUnless: { flag: 'exp_picado' }, locked: 'El portón está cerrado. Frida dijo que primero arreglaras el papel picado.',
    },
    { kind: 'exit', id: 'salida_archivo_fk', x: 1, z: 14, field: 'archivo', zone: 'vestibulo', to: [26, 13], label: 'Volver al Archivo' },
  ],
};

// ----- El jardín de la Casa Azul (arena): de noche, entre muros azules, con pasto, caminos de piedra, nopales y
// árboles; la luz de la ventana del estudio -----
const jardin: MapDef = {
  id: 'jardin_casa_azul', name: 'El jardín de la Casa Azul', music: 'combate',
  rows: [
    '#####################',
    '#.ggg.ggg.ggg.ggg.gg#',
    '#gTggg.gggpggg.gggTg#',
    '#gg.Zgg.ggp.ggg.ggg.#',
    '#ggg.ggg.gpg.gggZggg#',
    '#.ggg.ggg.pgg.ggg.gg#',
    '#g.Tgg.gggpggg.ggg.g#',
    '#gg.ggg.ggp.ggg.ggg.#',
    '#ggg.gZg.gpg.ggg.ggg#',
    '#.ggg.ggg.pgg.ggg.gg#',
    '#gpppppppppppppppppg#',
    '#gg.ggg.ggp.ggg.ggg.#',
    '#ggg.ggg.gpg.gZg.ggg#',
    '#.ggg.ggg.pgg.ggg.gg#',
    '#g.ggg.gggpggg.ggT.g#',
    '#ggZggg.ggp.ggg.ggg.#',
    '#ggg.ggg.gpg.ggg.ggg#',
    '#.ggg.ggg.pgg.gZg.gg#',
    '#gTggg.gggpggg.gggTg#',
    '#gg.ggg.ggp.ggg.ggg.#',
    '#####################',
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'nopal', x: 4, z: 3, w: 1, d: 1 },
    { kind: 'nopal', x: 16, z: 4, w: 1, d: 1 },
    { kind: 'nopal', x: 3, z: 15, w: 1, d: 1 },
    { kind: 'nopal', x: 15, z: 17, w: 1, d: 1 },
    { kind: 'nopal', x: 6, z: 8, w: 1, d: 1 },
    { kind: 'nopal', x: 14, z: 12, w: 1, d: 1 },
  ],
  theme: {
    sky: '#2a3a6a', fog: '#3a4a7a', fogDensity: 0.015, ambient: '#a8a0c8', sun: '#ffd0a0',
    tiles: { '.': '#5a8a4a', g: '#4a7a3a', p: '#a8988a', '#': '#1a4ab8' },
    props: { tree: '#2a6a3a', trunk: '#5a4a3a', rock: '#8a8478', building: '#1a4ab8', roof: '#b8402a' },
  },
  places: [{ id: 'jardin_azul', name: 'El jardín de la Casa Azul', text: 'Muros azules, nopales, una ventana con luz y, en el aire, olor a cempasúchil.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_frida', x: 10, z: 8, group: ['eco_frida_1938'], level: 5, boss: true,
      intro: [
        { who: 'eco_frida_1938', text: '¿Viniste a ver la cama, el corsé, las cicatrices? Mira bien. Eso es lo único que hay. Solo pinto el dolor. Solo el dolor.' },
        { who: 'yo', text: 'Frida también pinta pitahayas, monos, flores y a su familia. Y los colores del mercado.' },
        { who: 'eco_frida_1938', text: 'Colores… Ya no me acuerdo de los colores. En el espejo solo está el dolor.' },
        { who: 'frida_1938', text: '(Desde el portón) ¡Si se vuelve espejo, busca la simetría! ¡Y cuando lluevan flores, muévete!' },
      ],
      onWin: [{ flag: 'frida_libre' }, { celebre: 'frida' }, { fichas: 2 }, { toast: '¡El eco se calma: Frida queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_frida_libre', x: 10, z: 11, unit: 'c_frida', if: { flag: 'frida_libre' },
      talks: [
        { if: { notFlag: 'frida_libre_hablo' }, lines: [
          { who: 'c_frida', text: 'Gracias. Me había quedado mirando una sola cosa en el espejo, y me olvidé de lo demás.' },
          { who: 'c_frida', text: 'Pinta lo que sientes. Nadie más puede.' },
          { who: 'c_frida', text: 'Hay más luces en el Archivo. Ve cuando quieras, y lleva colores.' },
        ], actions: [{ flag: 'frida_libre_hablo' }] },
        { lines: [{ who: 'c_frida', text: 'Pies, ¿para qué los quiero si tengo alas para volar?' }] },
      ],
    },
    { kind: 'exit', id: 'salida_jardin_azul', x: 10, z: 19, zone: 'coyoacan', to: [37, 10], label: 'Volver a la calle', lockedUnless: { flag: 'frida_libre' }, locked: 'Una enredadera de bugambilias cerró el portón: no te deja salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'arte_frida', name: 'Arte: pintar la propia realidad', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz rosa mexicano hacia Coyoacán, 1938', done: { flag: 'zona:coyoacan' }, target: 'portal_frida', zone: 'vestibulo' },
      { text: 'Habla con Guillermo Kahlo frente a la Casa Azul', done: { flag: 'guillermo_hablo' }, target: 'npc_guillermo', zone: 'coyoacan' },
      { text: 'Encuentra a Frida pintando en el jardín de Coyoacán', done: { flag: 'frida_hablo' }, target: 'npc_frida', zone: 'coyoacan' },
      { text: 'Haz las tres pruebas: el autorretrato, el arte popular y los murales', done: { flagsCount: ['exp_autorretrato', 'exp_popular', 'exp_murales'], min: 3 } },
      { text: 'Arregla el papel picado en la mesa del cartonero', done: { flag: 'exp_picado' }, target: 'mesa_picado', zone: 'coyoacan' },
      { text: 'Vence al eco de Frida en el jardín de la Casa Azul', done: { flag: 'frida_libre' }, target: 'porton_casa_azul', zone: 'coyoacan' },
      { text: 'Habla con Frida, ya libre', done: { flag: 'frida_libre_hablo' }, target: 'npc_frida_libre', zone: 'jardin_casa_azul' },
      { text: 'Vuelve con Frida al jardín de Coyoacán', done: { flag: 'frida_final' }, target: 'npc_frida', zone: 'coyoacan' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_frida' }, { toast: 'Época completa: Coyoacán, 1938. Frida Kahlo se une a tus célebres.' }],
  },
  {
    id: 'rincon_jardin', name: 'Debajo de las bancas', startIf: { flag: 'frida_hablo' },
    steps: [{ text: 'Busca el cofre escondido en el rincón del jardín, al suroeste', done: { flag: 'secreto_jardin_coyoacan' } }],
    reward: [{ coins: 20 }],
  },
];

export const FRIDA = { units, abilities, items, maps: [coyoacan, jardin], concepts, challenges, celebrities: [], landmarks, quests };
