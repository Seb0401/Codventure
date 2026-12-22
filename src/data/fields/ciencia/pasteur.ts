// Ciencia, época 9: París, julio de 1885. Louis Pasteur tiene 62 años, medio cuerpo paralizado desde un derrame y un
// laboratorio en el patio de la Escuela Normal Superior, en la rue d'Ulm, a dos cuadras del Panteón. Lleva cuatro
// años buscando una vacuna contra la rabia: la probó en perros, nunca en una persona. El 6 de julio llega desde
// Alsacia Joseph Meister, un niño de nueve años al que mordió un perro rabioso. Si no hace nada, Joseph muere; si la
// vacuna falla, también. Pasteur no es médico: las trece inyecciones, de la más débil a la más fuerte, las pone el
// doctor Grancher. Joseph vivió. La Entropía soltó aquí al eco de Pasteur, que quiere que los microbios ganen:
// gérmenes que se duplican sin parar y vino que se pica. Hay tres pruebas (el cuello de cisne, la leche y la vacuna),
// el minijuego El cultivo y el eco en el laboratorio, donde se transforma en el bacilo gigante e invoca los microbios.
// Rigor: escolar. La rabia aparece como lo que fue (una enfermedad mortal), sin escenas de animales sufriendo.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Pasteur)
  { id: 'carta_trece_dosis', name: 'Trece dosis', icon: 'triple', field: 'ciencia', description: 'Cuatro dosis seguidas, de la más débil a la más fuerte, como la vacuna de la rabia. En el QTE, tócalas en orden.', element: 'ingenio', kind: 'attack', shape: 'single', range: 5, power: 3, hits: 4, cost: 3, cooldown: 2, fx: 'bolt', qte: 'secuencia', color: '#ff9ac8', concept: 'vacuna_atenuada' },
  // Enemigos
  { id: 'contagio', name: 'Contagio', field: 'ciencia', description: 'Se pega y se multiplica: corroe.', element: 'ingenio', kind: 'attack', shape: 'single', range: 1, power: 5, cost: 1, cooldown: 1, fx: 'slash', color: '#8ac83a', status: [{ id: 'corroido', turns: 2, chance: 0.3 }] },
  { id: 'chorro_vinagre', name: 'Chorro de vinagre', field: 'ciencia', description: 'Escupe vino picado, agrio como el vinagre.', element: 'ingenio', kind: 'attack', shape: 'single', range: 3, power: 5, cost: 1, cooldown: 1, fx: 'bolt', color: '#9a2a5a', status: [{ id: 'ralentizado', turns: 1, chance: 0.25 }] },
];

const items: ItemDef[] = [
  { id: 'cuaderno_rabia', name: 'El cuaderno de la rabia', field: 'ciencia', kind: 'reliquia', rarity: 'historico', color: '#ff9ac8', perks: { killHeal: 3, bossDmg: 0.05 },
    description: 'Un cuaderno de laboratorio con la letra de Pasteur y la de su esposa, Marie. En una página: «Joseph Meister, 9 años. 6 de julio, 8 de la noche: primera inyección».',
    lore: 'Pasteur anotaba todo, y pidió que sus cuadernos no se mostraran nunca. Su familia los guardó casi cien años. Cuando se abrieron, en los años setenta, se supo que antes de Joseph había probado la vacuna en muy pocos casos y con dudas. Fue un riesgo enorme. Salió bien, y en un año se vacunaron más de dos mil personas.' },
  { id: 'brioche', name: 'Brioche', field: 'ciencia', kind: 'consumible', description: 'Un pan de mantequilla, dorado y esponjoso, de la panadería de la rue Mouffetard. Recupera 25 de vida.', heal: 25, color: '#e8b060' },
];

const PASTEUR_MODEL: UnitDef['model'] = { skin: '#f0c8a8', body: '#1e1e24', legs: '#2a2a32', accent: '#ff9ac8', hair: { style: 'receding', color: '#8a8478' }, top: 'coat', accessories: ['full_beard', 'bowtie'], accessoryColor: '#16161c', mouth: 'serious', brow: 'thick', gear: { main: { shape: 'flask', color: '#c8e8ff' } } };

const units: UnitDef[] = [
  {
    id: 'pasteur_1885', name: 'Louis Pasteur', title: 'Químico, 62 años', field: 'ciencia',
    model: PASTEUR_MODEL,
    stats: { hp: 30, atk: 4, def: 4, mov: 3, spd: 4, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Hijo de un curtidor de Dole. No es médico: es químico. Empezó estudiando cristales y terminó estudiando microbios. Desde un derrame, en 1868, arrastra la pierna izquierda y casi no mueve la mano, pero no dejó de trabajar ni un día.',
  },
  {
    id: 'marie_pasteur', name: 'Marie Pasteur', title: 'Su esposa y su secretaria', field: 'ciencia',
    model: { skin: '#f0c8a8', body: '#3a2a3a', legs: '#2a2028', accent: '#c8a0b8', hair: { style: 'updo', color: '#8a8478' }, top: 'dress', lashes: true, mouth: 'smile', gear: { main: { shape: 'quill', color: '#f4f0e8' } } },
    stats: { hp: 22, atk: 3, def: 3, mov: 3, spd: 5, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Marie Laurent se casó con Pasteur en 1849. Escribe lo que él le dicta, ordena sus cuadernos y sus cartas, y es la primera que lee cada descubrimiento. Él decía que ella era su mejor colaboradora.',
  },
  {
    id: 'emile_roux', name: 'Émile Roux', title: 'Médico del laboratorio', field: 'ciencia',
    model: { skin: '#f0c8a8', body: '#f4f4f0', legs: '#2a2a32', accent: '#2a2a32', hair: { style: 'slick', color: '#2a2420' }, top: 'labcoat', accessories: ['goatee', 'glasses'], accessoryColor: '#2a2420', mouth: 'serious', build: 'slim', gear: { main: { shape: 'flask', color: '#e8d890' } } },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 5, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Ayudante de Pasteur, de 31 años. Se le ocurrió cómo debilitar el microbio de la rabia: secándolo en frascos, unos días más o unos días menos. Es prudente: quiere pruebas antes de cada paso.',
  },
  {
    id: 'joseph_meister', name: 'Joseph Meister', title: 'Viene de Alsacia, 9 años', field: 'ciencia',
    model: { skin: '#f0c8a8', body: '#4a5a3a', legs: '#3a3028', accent: '#c8a040', hair: { style: 'bangs', color: '#c8a060' }, top: 'shirt', accessories: ['cap'], accessoryColor: '#3a3028', mouth: 'smile', build: 'kid' },
    stats: { hp: 16, atk: 2, def: 2, mov: 3, spd: 6, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Hijo de un panadero de Meissengott, en Alsacia. El 4 de julio lo mordió un perro rabioso camino a la escuela. Su mamá lo trajo a París en tren, a ver al único que quizás podía salvarlo.',
  },
  {
    id: 'lechera_paris', name: 'Lechera de la rue Mouffetard', title: 'Leche fresca cada mañana', field: 'ciencia',
    model: { skin: '#f0c8a8', body: '#3a5a8a', legs: '#2a2a3a', accent: '#f4f0e8', hair: { style: 'bun', color: '#6a4a2a' }, top: 'dress', accessories: ['headscarf'], accessoryColor: '#f4f0e8', lashes: true, mouth: 'smile' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Baja cada mañana con su carrito y sus tarros de lata por la cuesta de la rue Mouffetard, el mercado más viejo del barrio.',
  },
  {
    id: 'normalien', name: 'Alumno de la Escuela Normal', title: 'Estudia para ser profesor', field: 'ciencia',
    model: { skin: '#f0c8a8', body: '#2a2a3a', legs: '#2a2a32', accent: '#c8a040', hair: { style: 'middlepart', color: '#3a2a1a' }, top: 'suit', accessories: ['mustache'], accessoryColor: '#3a2a1a', mouth: 'smile', build: 'slim', gear: { main: { shape: 'book', color: '#3a6ac8' } } },
    stats: { hp: 18, atk: 3, def: 2, mov: 3, spd: 6, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Estudia ciencias en la Escuela Normal Superior. Dice que los peces del estanque del patio se llaman todos «Ernesto», desde siempre, y que nadie sabe por qué.',
  },
  {
    id: 'germen', name: 'Germen', title: 'Uno se vuelve dos', field: 'ciencia',
    model: { shape: 'monster', monster: 'germen', skin: '#8ac83a', body: '#8ac83a', accent: '#5a8a2a', eyes: '#c23cff', scale: 0.8 },
    stats: { hp: 12, atk: 6, def: 1, mov: 5, spd: 8, energy: 4 },
    growth: { hp: 2, atk: 1 },
    element: 'caos', resist: { ingenio: 1.2, fisico: 0.9 }, abilities: ['contagio'], kind: 'veloz',
    xp: 15, coins: 5, drops: [{ item: 'brioche', chance: 0.2 }],
    bio: 'Un racimo de microbios del tamaño de un perro, que la luz morada hizo crecer. Se parten en dos sin parar.',
    lesson: 'Los microbios son seres vivos tan chicos que solo se ven con microscopio. Muchos no hacen daño (los del yogur, los del pan), pero algunos causan enfermedades. Pasteur mostró que cada enfermedad infecciosa tiene su microbio.',
  },
  {
    id: 'vino_picado', name: 'Vino picado', title: 'Se volvió vinagre', field: 'ciencia',
    model: { shape: 'monster', monster: 'vino_picado', skin: '#2a5a3a', body: '#2a5a3a', accent: '#7a1a3a', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 16, atk: 6, def: 3, mov: 3, spd: 5, energy: 4 },
    growth: { hp: 2.5, atk: 1, def: 0.4 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 0.8 }, abilities: ['chorro_vinagre'], kind: 'acorazado',
    xp: 16, coins: 6,
    bio: 'Una botella del vino de un barril que se echó a perder. Le entraron los microbios equivocados y se volvió agria.',
    lesson: 'El vino se hace con levaduras: seres vivos que comen el azúcar de la uva y lo vuelven alcohol. Si entran otras bacterias, el alcohol se vuelve vinagre y el vino se «pica». Pasteur lo descubrió mirando gotas de vino con el microscopio, en 1864.',
  },
  {
    id: 'eco_pasteur_1885', name: 'El eco de Pasteur', title: 'Que los microbios ganen', field: 'ciencia',
    model: { ...PASTEUR_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'flask', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 72, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { ingenio: 1.2, caos: 0.5 }, abilities: ['microbios', 'contagio', 'chorro_vinagre'],
    special: { name: 'La placa desbordada', shout: '¡Uno, dos, cuatro, ocho!', color: '#8ac83a', every: 13, steps: [
      { kind: 'summon', ids: ['germen'] }, { kind: 'zones', at: 0.4, pattern: 'anillos', power: 5, color: '#8ac83a' } ] },
    boss: true, xp: 115, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El bacilo gigante', text: 'El eco rompe todas las placas del laboratorio a la vez. Los microbios se juntan, se duplican y se vuelven uno solo, enorme, en forma de bastón.', minijuego: 'cultivo',
        arena: { sky: '#1a2a1a', fog: '#2a3a22', light: '#d8f0b0' },
        model: { shape: 'monster', monster: 'bacilo', body: '#7ac84a', accent: '#9a3ab8', eyes: '#c23cff', scale: 1.4 },
        summon: ['germen', 'vino_picado'] },
      { atHp: 0.3, name: 'Los microbios', text: 'El eco abre los frascos de Roux y llama a todos los microbios del mundo, que nadie podía ver.', haste: 1.15, special: INVOCACIONES.pasteur,
        hazard: { name: 'Nube de gérmenes', every: 4, count: 3, power: 5, color: '#a8e070', status: [{ id: 'corroido', turns: 2, chance: 0.3 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Pasteur. Le dio vuelta a su frase: si la suerte solo ayuda al que está preparado, que nadie esté preparado y que gane el azar. Que los microbios ganen.',
    lesson: 'Pasteur mostró que las enfermedades infecciosas las causan microbios, que los microbios no nacen de la nada y que se puede preparar al cuerpo para vencerlos: eso es una vacuna. Por eso hoy hervimos el agua, lavamos las manos y nos vacunamos.',
    exam: ['vacuna_atenuada', 'vida_pasteur'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'cuello_cisne', field: 'ciencia', name: 'El cuello de cisne', topic: 'pasteur',
    summary: 'Hasta 1860 mucha gente creía en la «generación espontánea»: que los microbios nacen solos de la comida que se pudre. Pasteur hirvió caldo en matraces de vidrio y les estiró el cuello en forma de S, como el de un cisne. El aire entraba, pero el polvo y los microbios del aire se quedaban atrapados en la curva. El caldo seguía limpio, meses y años. Si inclinaba el matraz para que el caldo tocara la curva, en pocos días se llenaba de microbios. Los microbios no aparecen solos: vienen de otros microbios.',
    example: ['Algunos de sus matraces de 1860 siguen en el Instituto Pasteur, con el caldo limpio todavía.', 'Por eso se hierve el agua y se tapan los frascos: para matar los microbios y que no entren otros.'] },
  { id: 'pasteurizacion', field: 'ciencia', name: 'La pasteurización', topic: 'pasteur',
    summary: 'Los vinateros de Francia perdían barriles enteros: el vino se ponía agrio. Pasteur miró gotas de vino con el microscopio y vio que el vino bueno tenía levaduras, y el agrio, además, otras bacterias. En 1864 encontró el remedio: calentar el vino unos minutos a unos 55 °C, sin hervirlo. Eso mata casi todos los microbios sin cambiar el sabor. Después se hizo lo mismo con la cerveza y, años más tarde, con la leche: por eso la leche de la caja dice «pasteurizada».',
    example: ['Pasteurizar no es esterilizar: quedan pocos microbios, y por eso la leche abierta va a la refrigeradora.', 'Hervir mata más microbios, pero cambia el sabor del vino y de la leche.'] },
  { id: 'vacuna_atenuada', field: 'ciencia', name: 'La vacuna', topic: 'pasteur', ability: 'carta_trece_dosis',
    summary: 'En 1879, un cultivo del microbio del cólera de las gallinas se quedó olvidado todo el verano. Al inyectarlo, las gallinas no se enfermaron, y después tampoco se enfermaban con un cultivo fresco. El microbio viejo estaba debilitado («atenuado»), y el cuerpo había aprendido a vencerlo. Pasteur lo llamó vacuna, en honor a Edward Jenner, que en 1796 había usado la viruela de las vacas. En 1881 vacunó ovejas contra el carbunco, y en 1885, a Joseph Meister contra la rabia: trece dosis en diez días, de la más débil a la más fuerte.',
    example: ['Una vacuna es un entrenamiento: el cuerpo conoce al microbio cuando todavía es débil, y está listo cuando llega el de verdad.', '«La suerte favorece a la mente preparada»: el cultivo olvidado fue suerte, pero Pasteur supo ver qué significaba.'] },
  { id: 'duplicacion', field: 'ciencia', name: 'Uno, dos, cuatro, ocho', topic: 'pasteur',
    summary: 'Una bacteria no crece como un niño: se alarga y se parte en dos. Cada mitad vuelve a crecer y a partirse. En un caldo tibio, algunas bacterias se duplican cada veinte minutos. Entonces una se vuelve 2, 4, 8, 16… En diez duplicaciones ya son más de mil (1024), y en veinte, más de un millón. Es crecer duplicando: al principio parece poco, y de pronto es muchísimo. Por eso la leche se malogra rápido fuera del frío, y por eso Pasteur trabajaba tan limpio.',
    example: ['1 bacteria, cada 20 minutos: a la hora son 8, a las 2 horas 64, a las 4 horas 4096.', 'Hacia atrás es la mitad: si ahora hay 400 y se duplican cada 20 minutos, hace 20 minutos había 200.'] },
  { id: 'vida_pasteur', field: 'ciencia', name: 'Pasteur, el químico de los microbios', topic: 'pasteur',
    summary: 'Louis Pasteur (1822-1895) nació en Dole, Francia, hijo de un curtidor. Fue químico, no médico. Estudió los cristales, después la fermentación del vino y la cerveza, y probó que los microbios no nacen solos. Inventó la pasteurización y las vacunas contra el cólera de las gallinas, el carbunco y la rabia. Perdió tres hijas por enfermedades que entonces no tenían cura, y desde 1868 tenía medio cuerpo paralizado. Después de salvar a Joseph Meister, gente de todo el mundo dio dinero para el Instituto Pasteur, que abrió en 1888.',
    example: ['Pasteur nunca vio el microbio de la rabia: es un virus, demasiado chico para los microscopios de su época.', 'Joseph Meister trabajó de grande en el Instituto Pasteur, cuidando la entrada.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'ciencia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // El cuello de cisne
  r({ id: 'pa_cc_1', concept: 'cuello_cisne', kind: 'opcion', prompt: '¿Para qué tenía el cuello curvo el matraz de Pasteur?',
    options: ['Para que el polvo y los microbios del aire quedaran atrapados en la curva', 'Para que el caldo no se derramara', 'Para que fuera más bonito', 'Para que no entrara el aire'], answer: 0,
    explain: 'El aire sí entraba (así nadie podía decir que le faltaba aire al caldo); los microbios, no.' }),
  r({ id: 'pa_cc_2', concept: 'cuello_cisne', kind: 'vf', prompt: 'Pasteur mostró que los microbios nacen solos de la comida que se pudre.', answer: false,
    explain: 'Falso: mostró lo contrario. Los microbios vienen de otros microbios; si no entran, el caldo no se pudre.' }),
  r({ id: 'pa_cc_3', concept: 'cuello_cisne', kind: 'ordenar', prompt: 'Ordena el experimento del cuello de cisne.', level: 2,
    steps: ['Poner caldo en un matraz', 'Estirar el cuello del matraz al fuego y doblarlo en S', 'Hervir el caldo para matar los microbios', 'Esperar: el caldo sigue limpio', 'Inclinar el matraz para que el caldo toque la curva', 'A los pocos días, el caldo se llena de microbios'],
    explain: 'El último paso es la prueba: los microbios estaban en la curva y, al tocarlos, el caldo se echa a perder.' }),
  r({ id: 'pa_cc_4', concept: 'cuello_cisne', kind: 'opcion', prompt: '¿Qué pasaba si se inclinaba el matraz y el caldo tocaba la curva del cuello?', level: 2,
    options: ['En pocos días se llenaba de microbios', 'Nada, seguía limpio para siempre', 'El vidrio se rompía', 'El caldo se volvía vino'], answer: 0,
    explain: 'En la curva estaban los microbios atrapados del aire. Al tocarlos, entraban al caldo y se multiplicaban.' }),
  // La pasteurización
  r({ id: 'pa_pz_1', concept: 'pasteurizacion', kind: 'opcion', prompt: '¿Qué hace la pasteurización?',
    options: ['Calienta un rato, sin hervir, para matar casi todos los microbios', 'Congela la leche', 'Le agrega azúcar', 'La hierve hasta que se evapora'], answer: 0,
    explain: 'Unos minutos a unos 55 °C para el vino. Mata los microbios que lo echan a perder sin cambiarle el sabor.' }),
  r({ id: 'pa_pz_2', concept: 'pasteurizacion', kind: 'vf', prompt: 'Pasteur inventó la pasteurización para el vino, y después se usó en la leche.', answer: true,
    explain: 'Verdadero: en 1864, para los vinateros. La leche pasteurizada llegó años después.' }),
  r({ id: 'pa_pz_3', concept: 'pasteurizacion', kind: 'opcion', prompt: '¿Por qué se ponía agrio el vino de los vinateros?', level: 2,
    options: ['Le entraban bacterias que volvían el alcohol vinagre', 'Porque la uva era mala', 'Por el frío', 'Porque el barril era nuevo'], answer: 0,
    explain: 'Con el microscopio, Pasteur vio que el vino agrio tenía otros microbios además de las levaduras.' }),
  r({ id: 'pa_pz_4', concept: 'pasteurizacion', kind: 'vf', prompt: 'La leche pasteurizada ya no tiene ningún microbio, así que puede quedarse fuera del refrigerador.', answer: false, level: 2,
    explain: 'Falso: quedan pocos, pero quedan. Fuera del frío vuelven a duplicarse y la leche se malogra.' }),
  // La vacuna
  r({ id: 'pa_va_1', concept: 'vacuna_atenuada', kind: 'opcion', prompt: '¿Qué tiene una vacuna como las de Pasteur?',
    options: ['El microbio debilitado, para que el cuerpo aprenda a vencerlo', 'Un veneno que mata todos los microbios', 'Vitaminas', 'Azúcar'], answer: 0,
    explain: 'El cuerpo conoce al microbio cuando es débil, y queda listo para cuando llegue el fuerte.' }),
  r({ id: 'pa_va_2', concept: 'vacuna_atenuada', kind: 'vf', prompt: 'La palabra «vacuna» viene de «vaca».', answer: true,
    explain: 'Verdadero: Jenner usó la viruela de las vacas en 1796. Pasteur llamó «vacunas» a todas, en su honor.' }),
  r({ id: 'pa_va_3', concept: 'vacuna_atenuada', kind: 'ordenar', prompt: 'Ordena las vacunas de Pasteur, de la primera a la última.', level: 2,
    steps: ['El cólera de las gallinas (1879)', 'El carbunco de las ovejas (1881)', 'La rabia, con Joseph Meister (1885)'],
    explain: 'Primero en gallinas, después en ovejas, y al final, por primera vez, en una persona.' }),
  r({ id: 'pa_va_4', concept: 'vacuna_atenuada', kind: 'opcion', prompt: 'A Joseph Meister le pusieron trece dosis en diez días. ¿En qué orden?', level: 2,
    options: ['De la más débil a la más fuerte', 'De la más fuerte a la más débil', 'Todas iguales', 'Al azar'], answer: 0,
    explain: 'La primera era el microbio más debilitado; la última, casi fresco. Así el cuerpo se iba preparando.' }),
  r({ id: 'pa_va_5', concept: 'vacuna_atenuada', kind: 'opcion', prompt: 'Un cultivo de cólera de gallina quedó olvidado todo el verano. ¿Qué pasó al inyectarlo?', level: 3,
    options: ['Las gallinas no se enfermaron, y después quedaron protegidas', 'Las gallinas se murieron enseguida', 'Las gallinas pusieron más huevos', 'No pasó nada nunca más'], answer: 0,
    explain: 'El microbio viejo se había debilitado. Fue suerte, pero Pasteur supo ver lo que significaba: la mente preparada.' }),
  // Uno, dos, cuatro, ocho (minijuego)
  r({ id: 'pa_du_1', concept: 'duplicacion', kind: 'opcion', prompt: '¿Cómo se multiplica una bacteria?',
    options: ['Se parte en dos, y cada mitad vuelve a crecer', 'Pone huevos', 'Nace de la comida', 'Crece hasta ser grande como un perro'], answer: 0,
    explain: 'Por eso se cuentan de a dos: 1, 2, 4, 8… (los gérmenes de este París son de la Entropía).' }),
  r({ id: 'pa_cu_1', concept: 'duplicacion', kind: 'cultivo', prompt: 'Una bacteria en un caldo tibio se duplica cada 20 minutos. ¿Cuántas habrá en una hora?',
    cultivo: { modo: 'cuantos', inicio: 1, cada: 20, t: 60, que: 'bacterias' },
    explain: 'Una hora son 3 duplicaciones: 1, 2, 4, 8.' }),
  r({ id: 'pa_cu_2', concept: 'duplicacion', kind: 'cultivo', prompt: 'Hay 3 levaduras y se duplican cada 30 minutos. ¿Cuántas habrá a las 2 horas?',
    cultivo: { modo: 'cuantos', inicio: 3, cada: 30, t: 120, que: 'levaduras' },
    explain: '2 horas son 4 duplicaciones: 3, 6, 12, 24, 48.' }),
  r({ id: 'pa_cu_3', concept: 'duplicacion', kind: 'cultivo', prompt: 'Entran 5 microbios a la leche y se duplican cada 20 minutos. ¿Cuántos hay a los 100 minutos?',
    cultivo: { modo: 'cuantos', inicio: 5, cada: 20, t: 100, que: 'microbios' },
    explain: '100 ÷ 20 = 5 duplicaciones: 5 × 2 × 2 × 2 × 2 × 2 = 5 × 32 = 160.' }),
  r({ id: 'pa_cu_4', concept: 'duplicacion', kind: 'cultivo', prompt: 'Una sola bacteria, cada 20 minutos. ¿Cuántas habrá a los 200 minutos?', level: 2,
    cultivo: { modo: 'cuantos', inicio: 1, cada: 20, t: 200, que: 'bacterias' },
    explain: '10 duplicaciones: 2 × 2 × … (diez veces) = 1024. En poco más de tres horas, más de mil.' }),
  r({ id: 'pa_cu_5', concept: 'duplicacion', kind: 'cultivo', prompt: 'Un tarro de leche fuera del frío tiene 100 bacterias, que se duplican cada 30 minutos. ¿Cuántas habrá a las 3 horas?', level: 2,
    cultivo: { modo: 'cuantos', inicio: 100, cada: 30, t: 180, que: 'bacterias' },
    explain: '6 duplicaciones: 100 × 64 = 6400. Por eso la leche va al refrigerador: en el frío casi no se duplican.' }),
  r({ id: 'pa_cu_6', concept: 'duplicacion', kind: 'cultivo', prompt: 'Una bacteria se duplica cada 20 minutos. ¿Cuántas habrá a los 400 minutos (menos de 7 horas)?', level: 3,
    cultivo: { modo: 'cuantos', inicio: 1, cada: 20, t: 400, que: 'bacterias' },
    explain: '20 duplicaciones: 1 048 576. Más de un millón, de una sola, en una tarde.' }),
  r({ id: 'pa_cu_7', concept: 'duplicacion', kind: 'cultivo', prompt: 'Hay 2 microbios y se duplican cada 20 minutos. ¿A los cuántos minutos llegan a 64?',
    cultivo: { modo: 'cuando', inicio: 2, cada: 20, n: 64, que: 'microbios' },
    explain: '2, 4, 8, 16, 32, 64: cinco duplicaciones, 5 × 20 = 100 minutos.' }),
  r({ id: 'pa_cu_8', concept: 'duplicacion', kind: 'cultivo', prompt: 'Hay 10 levaduras y se duplican cada 15 minutos. ¿A los cuántos minutos llegan a 320?', level: 2,
    cultivo: { modo: 'cuando', inicio: 10, cada: 15, n: 320, que: 'levaduras' },
    explain: '10, 20, 40, 80, 160, 320: cinco duplicaciones, 5 × 15 = 75 minutos.' }),
  r({ id: 'pa_cu_9', concept: 'duplicacion', kind: 'cultivo', prompt: 'Una bacteria se duplica cada 30 minutos. ¿Cuánto tarda en llegar a 256?', level: 2,
    cultivo: { modo: 'cuando', inicio: 1, cada: 30, n: 256, que: 'bacterias' },
    explain: '256 = 2 × 2 × … (ocho veces): 8 duplicaciones, 8 × 30 = 240 minutos, 4 horas.' }),
  r({ id: 'pa_cu_10', concept: 'duplicacion', kind: 'cultivo', prompt: 'Hay 3 microbios y se duplican cada 20 minutos. ¿A los cuántos minutos llegan a 3072?', level: 3,
    cultivo: { modo: 'cuando', inicio: 3, cada: 20, n: 3072, que: 'microbios' },
    explain: '3072 ÷ 3 = 1024 = diez duplicaciones: 10 × 20 = 200 minutos.' }),
  r({ id: 'pa_cu_11', concept: 'duplicacion', kind: 'cultivo', prompt: 'Ahora hay 400 bacterias en la placa. Se duplican cada 20 minutos. ¿Cuántas había hace una hora?',
    cultivo: { modo: 'antes', inicio: 400, cada: 20, t: 60, que: 'bacterias' },
    explain: 'Hacia atrás es la mitad: 400, 200, 100, 50. Hace una hora había 50.' }),
  r({ id: 'pa_cu_12', concept: 'duplicacion', kind: 'cultivo', prompt: 'Ahora hay 1024 levaduras. Se duplican cada 30 minutos. ¿Cuántas había hace 150 minutos?', level: 2,
    cultivo: { modo: 'antes', inicio: 1024, cada: 30, t: 150, que: 'levaduras' },
    explain: '150 ÷ 30 = 5 mitades: 1024, 512, 256, 128, 64, 32.' }),
  r({ id: 'pa_cu_13', concept: 'duplicacion', kind: 'cultivo', prompt: 'En el tarro hay 6400 bacterias. Se duplican cada 20 minutos. ¿Cuántas había hace 2 horas, cuando la lechera lo llenó?', level: 3,
    cultivo: { modo: 'antes', inicio: 6400, cada: 20, t: 120, que: 'bacterias' },
    explain: '2 horas son 6 duplicaciones: 6400 ÷ 64 = 100.' }),
  // Pasteur, el químico de los microbios
  r({ id: 'pa_vp_1', concept: 'vida_pasteur', kind: 'opcion', prompt: '¿Qué era Pasteur?',
    options: ['Químico', 'Médico', 'Panadero', 'Pintor'], answer: 0,
    explain: 'Por eso no podía poner él mismo las inyecciones a Joseph: las puso el doctor Grancher.' }),
  r({ id: 'pa_vp_2', concept: 'vida_pasteur', kind: 'vf', prompt: 'Pasteur vio con su microscopio el microbio de la rabia.', answer: false, level: 2,
    explain: 'Falso: la rabia la causa un virus, demasiado chico para sus microscopios. Hizo la vacuna sin verlo nunca.' }),
  r({ id: 'pa_vp_3', concept: 'vida_pasteur', kind: 'opcion', prompt: '¿Qué se fundó en 1888 con el dinero que mandó gente de todo el mundo?',
    options: ['El Instituto Pasteur', 'La Torre Eiffel', 'El Panteón', 'La Escuela Normal'], answer: 0,
    explain: 'Hoy sigue investigando enfermedades y vacunas, en París y en otros países.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'escuela_normal', field: 'ciencia', name: 'La Escuela Normal Superior', where: 'París, rue d\'Ulm, 1885',
    text: 'La escuela donde se forman los profesores de Francia. Pasteur fue su director de estudios científicos y tuvo allí su laboratorio, en un pabellón del patio, de 1857 a 1888. Ahí probó que los microbios no nacen solos y preparó la vacuna de la rabia.' },
  { id: 'panteon_paris', field: 'ciencia', name: 'El Panteón', where: 'París, montaña de Santa Genoveva',
    text: 'Una iglesia neoclásica terminada en 1790, con su gran cúpula, que la Revolución convirtió en templo para enterrar a los grandes de Francia. En 1885, el año de Joseph Meister, se enterró allí a Victor Hugo. Marie Curie descansa ahí desde 1995.' },
];

// ----- París, 1885: la montaña de Santa Genoveva. El jardín del Luxemburgo al noroeste, el Panteón al norte con su
// plaza, la rue d'Ulm que baja hacia el sur, la cuesta de la rue Mouffetard con su mercado al este, la calle que
// cruza todo y, al sur, la Escuela Normal Superior con su patio, sus jaulas y el pabellón del laboratorio -----
const paris_1885: MapDef = {
  id: 'paris_1885', name: 'París, 1885',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'T....,ss....T...ZZZZZZZZZZ....ZZZZZZZZZZZZZT',
    'T.T,T.ss.T,TT.T.ZZZZZZZZZZ.T..ZZZZZZZZZZZZZT',
    'T,....ss,...T...ZZZZZZZZZZ....ZZZZZZZZZZZZZT',
    'T.....ss....T...ZZZZZZZZZZ....pppppppppppppT',
    'TsssssssssssT.T.ZZZZZZZZZZ.T..ZZZZZppZZZZZZT',
    'T.ssssssssssT...ZZZZZZZZZZ....ZZZZZppZZZZZZT',
    'T.sZZZZZZsssT...ZZZZZZZZZZ....pppppppppppppT',
    'T.sZZZZZZssssffffffffffffffffffffZpppppZZZZT',
    'T.sZZZZZZssssffffffffffffffffffffpZZrrpZZZZT',
    'T,sssssssssssfffffffZffZfffffffffppprrpZZZZT',
    'TsssssssssssTZZZZ...prrp....ZZZZZppprrpppppT',
    'T...,.ss...,TZZZZZZZprrpZZZZZZZZZpZZrrpZZZZT',
    'T.T.T.ss.T.TTZZZZZZZprrpZZZZZZZZZppprrpZZZZT',
    'T.....ss....TZZZZZZZprrpZZZZZZZZZpZZrrpZZZZT',
    'T.T.T,ss.T.TTppppppZprrppppppppppppprrZZpppT',
    'TppppppppppppppppppppppppppppppppppppppppppT',
    'TrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrT',
    'TrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrT',
    'TppZpppppppppppppppppppppppppppppppppppppppT',
    'TZZZZpZpTZZZZZZZZZZZZZZpZpTZZZZZ.ZZZZ.ZZZZZT',
    'TZZZZpppTZZZZZZZZZZZZZZpppTZZZZZ.ZZZZ.ZZZZZT',
    'TZZZZpppTZZZZZZZZZZZZZZppppZZZZZ.ZZZZ.ZZZZZT',
    'TpppppppTZZZZZZZZZZZZZZpppppppppppsppppppppT',
    'TZZZpZZZTfffffffffZZZZZffTp.....,.s.....T..T',
    'TZZZpZZZTZZffZZZffZZZZZfffT,.T....s,.T.....T',
    'TZZZpZZZTffffZZZffZZZZZfffT...,...s...Z....T',
    'TZZZp...TZZfffffffffffffffT......Ts......T.T',
    'T...p...TfffTfZZfffffffffTT.,..T..s.,......T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [2, 18],
  structures: [
    { kind: 'estanque', x: 3, z: 7, w: 6, d: 3 },
    { kind: 'panteon', x: 16, z: 1, w: 10, d: 7 },
    { kind: 'edificio_paris', x: 30, z: 1, w: 6, d: 3, color: '#e8dcc0' },
    { kind: 'edificio_paris', x: 36, z: 1, w: 7, d: 3, color: '#efe4cc' },
    { kind: 'edificio_paris', x: 30, z: 5, w: 5, d: 2, color: '#e0d2b4' },
    { kind: 'edificio_paris', x: 37, z: 5, w: 6, d: 2, color: '#e6d8bc' },
    { kind: 'columna_morris', x: 33, z: 8, w: 1, d: 1 },
    { kind: 'edificio_paris', x: 13, z: 11, w: 4, d: 4, color: '#e8dcc0' },
    { kind: 'edificio_paris', x: 17, z: 12, w: 3, d: 3, color: '#efe4cc' },
    { kind: 'edificio_paris', x: 24, z: 12, w: 4, d: 3, color: '#e0d2b4' },
    { kind: 'edificio_paris', x: 28, z: 11, w: 5, d: 4, color: '#e6d8bc' },
    { kind: 'farol', x: 20, z: 10, w: 1, d: 1 },
    { kind: 'farol', x: 23, z: 10, w: 1, d: 1 },
    { kind: 'fuente_wallace', x: 19, z: 15, w: 1, d: 1 },
    { kind: 'edificio_paris', x: 39, z: 8, w: 4, d: 3, color: '#e8dcc0' },
    { kind: 'edificio_paris', x: 39, z: 12, w: 4, d: 3, color: '#efe4cc' },
    { kind: 'puesto_mercado', x: 34, z: 9, w: 2, d: 1, color: '#c83a3a' },
    { kind: 'puesto_mercado', x: 34, z: 12, w: 2, d: 1, color: '#3a7ac8' },
    { kind: 'puesto_mercado', x: 38, z: 15, w: 2, d: 1, color: '#e8a030' },
    { kind: 'carro_leche', x: 34, z: 14, w: 2, d: 1 },
    { kind: 'escuela_normale', x: 9, z: 20, w: 14, d: 4, rot: 2 },
    { kind: 'farol', x: 24, z: 20, w: 1, d: 1 },
    { kind: 'jaulas', x: 9, z: 25, w: 2, d: 1 },
    { kind: 'jaulas', x: 9, z: 27, w: 2, d: 1 },
    { kind: 'estanque', x: 13, z: 25, w: 3, d: 2 },
    { kind: 'pabellon_lab', x: 18, z: 24, w: 5, d: 3 },
    { kind: 'edificio_paris', x: 1, z: 20, w: 4, d: 3, color: '#e0d2b4' },
    { kind: 'edificio_paris', x: 1, z: 24, w: 3, d: 4, color: '#e6d8bc' },
    { kind: 'edificio_paris', x: 5, z: 24, w: 3, d: 3, color: '#e8dcc0' },
    { kind: 'farol', x: 6, z: 20, w: 1, d: 1 },
    { kind: 'edificio_paris', x: 27, z: 20, w: 5, d: 3, color: '#efe4cc' },
    { kind: 'edificio_paris', x: 33, z: 20, w: 4, d: 3, color: '#e0d2b4' },
    { kind: 'edificio_paris', x: 38, z: 20, w: 5, d: 3, color: '#e6d8bc' },
    { kind: 'fuente_wallace', x: 38, z: 26, w: 1, d: 1 },
    { kind: 'columna_morris', x: 3, z: 19, w: 1, d: 1 },
    { kind: 'mesa_pasteur', x: 14, z: 28, w: 2, d: 1 },
  ],
  theme: {
    sky: '#b8d0e8', fog: '#d8dce0', fogDensity: 0.011, ambient: '#c8c4b8', sun: '#fff4e0',
    tiles: { '.': '#7aa858', ',': '#8ab468', s: '#d8ccaa', p: '#c8c0ac', r: '#8a8478', f: '#d8d0bc' },
    props: { tree: '#4a7a3a', trunk: '#5a4a3a', rock: '#8a8478', building: '#e8dcc0', roof: '#5a6474' },
  },
  places: [
    { id: 'luxemburgo', name: 'El jardín del Luxemburgo', text: 'Castaños, avenidas de grava y el estanque grande, donde los niños empujan barquitos de vela con un palito.', x: 6, z: 8, r: 5 },
    { id: 'panteon', name: 'El Panteón', text: 'La cúpula se ve desde todo París. Hace un mes enterraron aquí a Victor Hugo, y medio París vino a despedirlo.', x: 21, z: 9, r: 4 },
    { id: 'mouffetard', name: 'La rue Mouffetard', text: 'La cuesta del mercado: verduras, quesos, leche fresca y gente que grita precios.', x: 37, z: 12, r: 4 },
    { id: 'escuela', name: 'La Escuela Normal Superior', text: 'La escuela de los profesores de Francia. En su patio, Pasteur tiene su laboratorio.', x: 16, z: 18, r: 3 },
    { id: 'patio', name: 'El patio del laboratorio', text: 'Jaulas de conejos, un estanque con peces rojos, el pabellón de los ventanales y olor a caldo tibio.', x: 16, z: 26, r: 4 },
  ],
  wanderers: [
    { unit: 'lechera_paris', lines: ['¡Leche fresca! De esta mañana, de las vacas de la Butte. Tómela hoy, joven, que mañana ya está agria.', 'Dicen que el señor Pasteur calienta el vino para que no se pique. ¿Calentar el vino? ¡Qué ideas!', 'Desde que bajó esa luz morada, la leche se me corta antes de llegar a la esquina.'] },
    { unit: 'normalien', lines: ['El señor Pasteur no deja entrar a nadie al laboratorio sin lavarse las manos. ¡Las manos! Como si fueran a ensuciar algo.', 'Llegó un niño de Alsacia con su mamá. Dicen que lo mordió un perro rabioso. Nadie se ha curado nunca de la rabia.', 'Los peces del estanque se llaman todos Ernesto. Es tradición.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_marie_pasteur', x: 16, z: 19, unit: 'marie_pasteur', facing: 0,
      talks: [
        { if: { notFlag: 'marie_pasteur_hablo' }, lines: [
          { who: 'marie_pasteur', text: 'Buenas tardes. ¿Buscas a mi esposo? Está en el laboratorio, en el patio, detrás de la Escuela. No ha dormido.' },
          { who: 'marie_pasteur', text: 'Ayer llegó un niño de Alsacia, Joseph, con su mamá. Lo mordió un perro rabioso. Louis tiene una vacuna que funciona en perros, pero nunca la probó en una persona.' },
          { who: 'marie_pasteur', text: 'Y desde que bajó esa luz morada, los cultivos se le desbordan. Ayúdalo, por favor. El paso al patio está a la derecha de la puerta.' },
        ], actions: [{ codex: 'lugar:escuela_normal' }, { flag: 'marie_pasteur_hablo' }] },
        { if: { flag: 'pasteur_final' }, lines: [{ who: 'marie_pasteur', text: 'Joseph ya juega en el jardín. Louis no lo dice, pero hoy está feliz.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'marie_pasteur', text: 'Siéntate un momento. Hay brioche de la rue Mouffetard.' }], actions: [{ heal: true }, { toast: 'Marie Pasteur te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_pasteur', x: 17, z: 27, unit: 'pasteur_1885', facing: 0,
      talks: [
        { if: { notFlag: 'pasteur_hablo' }, lines: [
          { who: 'pasteur_1885', text: '¡No toques eso! Perdona. Ese matraz lleva meses sin un solo microbio, y quiero que siga así.' },
          { who: 'yo', text: '¿Y cómo sabe que no tiene microbios, si no se ven?' },
          { who: 'pasteur_1885', text: 'Porque el caldo sigue limpio. Los microbios no nacen de la nada: vienen de otros microbios. Si no los dejas entrar, no hay. Y si entran, se duplican: uno, dos, cuatro, ocho…' },
          { who: 'pasteur_1885', text: 'La Entropía quiere que ganen ellos. Desbordó mis placas, y esta noche tengo que decidir si vacuno a un niño. No soy médico. Si me equivoco…' },
          { who: 'pasteur_1885', text: 'Toma: así se prepara al cuerpo, de lo más débil a lo más fuerte. Y ayúdame con tres pruebas: el cuello de cisne, la leche y la vacuna.' },
        ], actions: [{ learn: 'carta_trece_dosis' }, { codex: 'concepto:vacuna_atenuada' }, { codex: 'celebre:pasteur' }, { flag: 'pasteur_hablo' }, { toast: 'Nueva carta: Trece dosis (tócalas en orden)' }] },
        { if: { all: [{ flag: 'pasteur_libre' }, { notFlag: 'pasteur_final' }] }, lines: [
          { who: 'pasteur_1885', text: 'Las placas vuelven a estar limpias. Y esta noche, a las ocho, el doctor Grancher le pondrá a Joseph la primera dosis.' },
          { who: 'pasteur_1885', text: 'La suerte favorece a la mente preparada. Hoy me preparaste tú a mí.' },
          { who: 'pasteur_1885', text: 'Toma el cuaderno. Escribe todo, siempre: lo que sale bien y lo que sale mal.' },
        ], actions: [{ give: 'cuaderno_rabia' }, { give: 'brioche', qty: 2 }, { codex: 'concepto:vida_pasteur' }, { codex: 'lugar:panteon_paris' }, { flag: 'pasteur_final' }] },
        { if: { all: [{ flagsCount: ['exp_cisne', 'exp_leche', 'exp_vacuna'], min: 3 }, { notFlag: 'exp_cultivo' }] }, lines: [
          { who: 'pasteur_1885', text: 'El cuello de cisne, la leche y la vacuna: ya sabes lo que yo sé. Ahora, a contar.' },
          { who: 'pasteur_1885', text: 'En la mesa del patio, junto al microscopio, están las placas que la Entropía desbordó. Hay que saber cuántos microbios hay, cuántos habrá y cuándo.' },
        ] },
        { if: { flag: 'exp_cultivo' }, lines: [{ who: 'pasteur_1885', text: 'El eco se encerró en mi laboratorio. Si se vuelve un solo microbio enorme, cuenta antes de pegar. Y cuando abra los frascos, aléjate de la nube.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'pasteur_1885', text: 'Lávate las manos y descansa. En serio: salva vidas.' }], actions: [{ heal: true }, { toast: 'Pasteur te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_roux', x: 11, z: 26, unit: 'emile_roux', facing: 1,
      talks: [
        { if: { notFlag: 'roux_hablo' }, lines: [
          { who: 'emile_roux', text: 'Émile Roux, a tu servicio. Yo preparo los frascos: el microbio de la rabia, secándose. Cuantos más días se seca, más débil queda.' },
          { who: 'emile_roux', text: 'La primera dosis tiene catorce días de secado; la última, uno solo. Si las desordenas, el remedio puede ser peor que la mordida.' },
          { who: 'emile_roux', text: 'Yo hubiera querido más pruebas. Pero el niño no puede esperar.' },
        ], actions: [{ flag: 'roux_hablo' }] },
        { lines: [{ who: 'emile_roux', text: 'Catorce días, trece, doce… Ni uno fuera de su lugar.' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_joseph', x: 5, z: 6, unit: 'joseph_meister', facing: 2,
      talks: [
        { if: { notFlag: 'pasteur_final' }, lines: [
          { who: 'joseph_meister', text: 'Mi mamá dice que no tenga miedo, que el señor Pasteur es el más sabio de París. Pero tiene una barba que da un poco de miedo.' },
          { who: 'joseph_meister', text: 'Me dejó venir a ver los barquitos del estanque mientras decide. ¿Tú crees que me voy a curar?' },
        ] },
        { lines: [
          { who: 'joseph_meister', text: '¡Esta noche me ponen la primera! Dicen que es un pinchazo chiquito, en la barriga. Son trece. ¡Trece!' },
          { who: 'joseph_meister', text: 'Cuando sea grande quiero trabajar con el señor Pasteur.' },
        ] },
      ],
    },
    {
      kind: 'sign', id: 'exp_cisne', x: 10, z: 8, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_cisne' }, lines: [{ who: 'narrador', text: 'En un banco del jardín, un matraz de vidrio con el cuello estirado en forma de S. Adentro, un caldo claro como el agua. Una etiqueta: «Hervido en 1862. Abierto al aire. Limpio».' }],
          actions: [{ reto: { concepts: ['cuello_cisne'], count: 2, pass: 2, title: 'El cuello de cisne' }, onPass: [{ flag: 'exp_cisne' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'El caldo se enturbia. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El caldo sigue limpio. Los microbios se quedaron en la curva.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_leche', x: 34, z: 13, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_leche' }, lines: [{ who: 'narrador', text: 'Los tarros de la lechera, junto al carrito. Uno huele agrio. Al lado, un barril de vino con un cartel: «Calentado a 55 grados. Sano».' }],
          actions: [{ reto: { concepts: ['pasteurizacion'], count: 2, pass: 2, title: 'La leche' }, onPass: [{ flag: 'exp_leche' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'Se cortó la leche. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Calentar sin hervir: casi todos los microbios mueren, y el sabor queda.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_vacuna', x: 12, z: 24, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_vacuna' }, lines: [{ who: 'narrador', text: 'Una fila de frascos tapados con algodón, cada uno con una fecha. Una nota de Roux: «De 14 días a 1 día. La más débil primero».' }],
          actions: [{ reto: { concepts: ['vacuna_atenuada'], count: 2, pass: 2, title: 'La vacuna' }, onPass: [{ flag: 'exp_vacuna' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'Los frascos se desordenan. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Catorce frascos en fila, del más seco al más fresco.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_cultivo', x: 16, z: 28, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_cisne', 'exp_leche', 'exp_vacuna'], min: 3 }, { notFlag: 'exp_cultivo' }] },
          lines: [{ who: 'narrador', text: 'El microscopio de bronce y una pila de placas de vidrio. La Entropía desbordó los cultivos: hay que saber cuántos microbios hay en cada una, cuántos habrá y cuándo, antes de entrar al laboratorio.' }],
          actions: [{ minijuego: { tipo: 'cultivo', concepts: ['duplicacion'], title: 'Las placas de cultivo' },
            onWin: [{ flag: 'exp_cultivo' }, { give: 'brioche' }, { toast: '¡Placas contadas! El laboratorio te espera' }], onLose: [{ toast: 'Cada paso se duplica: uno, dos, cuatro, ocho. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_cultivo' }, lines: [{ who: 'narrador', text: 'El microscopio. ¿Contar otra placa?' }],
          actions: [{ minijuego: { tipo: 'cultivo', concepts: ['duplicacion'], title: 'Otra placa' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Placas de vidrio y un microscopio. Pasteur quiere primero sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_panteon', x: 28, z: 1, items: [{ id: 'brioche', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_panteon' },
    { kind: 'chest', id: 'cofre_jardin', x: 42, z: 28, items: [{ id: 'brioche' }], coins: 20 },
    { kind: 'enemy', id: 'germenes_jardin', x: 7, z: 10, group: ['germen', 'germen'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'germenes_plaza', x: 28, z: 9, group: ['germen', 'germen', 'germen'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'vino_mouffetard', x: 37, z: 11, group: ['vino_picado', 'vino_picado'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_calle', x: 30, z: 17, group: ['germen', 'vino_picado', 'germen'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_jardincito', x: 36, z: 26, group: ['vino_picado', 'germen', 'vino_picado'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'germenes_patio', x: 23, z: 27, group: ['germen', 'germen', 'germen'], level: 3, spread: 2 },
    {
      kind: 'exit', id: 'puerta_lab', x: 20, z: 27, zone: 'lab_pasteur', to: [10, 17], label: 'Entrar al laboratorio',
      lockedUnless: { flag: 'exp_cultivo' }, locked: 'La puerta del laboratorio está cerrada. Pasteur dijo que primero hicieras sus pruebas.',
    },
    { kind: 'exit', id: 'salida_archivo_pa', x: 1, z: 18, field: 'archivo', zone: 'vestibulo', to: [10, 13], label: 'Volver al Archivo' },
  ],
};

// ----- El laboratorio de Pasteur (arena): las mesas con los matraces y el microscopio a los costados, las jaulas al
// fondo y el estante de los frascos de Roux; de tarde, con la luz de los ventanales -----
const lab: MapDef = {
  id: 'lab_pasteur', name: 'El laboratorio de Pasteur', music: 'combate',
  rows: [
    '#####################',
    '#ZZZZfffffffffffZZZZ#',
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
    '#fffffffffffffffffff#',
    '#####################',
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'jaulas', x: 1, z: 1, w: 2, d: 1 },
    { kind: 'estante', x: 3, z: 1, w: 2, d: 1 },
    { kind: 'estante', x: 16, z: 1, w: 2, d: 1 },
    { kind: 'jaulas', x: 18, z: 1, w: 2, d: 1 },
    { kind: 'mesa_pasteur', x: 1, z: 4, w: 2, d: 1 },
    { kind: 'mesa_pasteur', x: 18, z: 4, w: 2, d: 1 },
    { kind: 'mesa_pasteur', x: 1, z: 8, w: 2, d: 1 },
    { kind: 'mesa_pasteur', x: 18, z: 8, w: 2, d: 1 },
    { kind: 'mesa_pasteur', x: 1, z: 12, w: 2, d: 1 },
    { kind: 'mesa_pasteur', x: 18, z: 12, w: 2, d: 1 },
  ],
  theme: {
    sky: '#2a2a22', fog: '#3a3828', fogDensity: 0.016, ambient: '#c8c0a0', sun: '#fff0c8',
    tiles: { f: '#a89a82', '#': '#e8e0cc', Z: '#a89a82' },
    props: { tree: '#4a8a3a', trunk: '#6a5a4a', rock: '#8a8478', building: '#e8e0cc', roof: '#7a828a' },
  },
  places: [{ id: 'lab', name: 'El laboratorio', text: 'Mesas de madera con matraces de cuello de cisne, el olor de la lámpara de alcohol y los frascos de Roux en fila. Las placas, rotas en el piso.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_pasteur', x: 10, z: 7, group: ['eco_pasteur_1885'], level: 5, boss: true,
      intro: [
        { who: 'eco_pasteur_1885', text: '«La suerte favorece a la mente preparada». ¿Y si nadie está preparado? Entonces manda el azar. Uno, dos, cuatro, ocho… Los microbios no se cansan nunca.' },
        { who: 'yo', text: 'Pasteur no los dejó ganar: los encerró en un matraz, los debilitó y preparó al cuerpo para vencerlos.' },
        { who: 'eco_pasteur_1885', text: '¿Y el niño? Si la vacuna falla, muere. Si no hace nada, muere. ¡Que decida el azar!' },
        { who: 'pasteur_1885', text: '(Desde la puerta) ¡Si se vuelve un solo microbio, cuenta antes de pegar! Y cuando abra los frascos, aléjate de la nube.' },
      ],
      onWin: [{ flag: 'pasteur_libre' }, { celebre: 'pasteur' }, { fichas: 2 }, { toast: '¡El eco se calma: Pasteur queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_pasteur_libre', x: 10, z: 11, unit: 'c_pasteur', if: { flag: 'pasteur_libre' },
      talks: [
        { if: { notFlag: 'pasteur_libre_hablo' }, lines: [
          { who: 'c_pasteur', text: 'Gracias. La Entropía quería que todo quedara al azar. Pero el azar solo le sirve al que está preparado.' },
          { who: 'c_pasteur', text: 'No dejes nunca de dudar, ni de probar. Y cuando haya que decidir, decide con lo que sabes.' },
          { who: 'c_pasteur', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'pasteur_libre_hablo' }] },
        { lines: [{ who: 'c_pasteur', text: 'Catorce días, trece, doce… Ya casi es la hora.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_lab', x: 10, z: 19, zone: 'paris_1885', to: [20, 28], label: 'Volver al patio', lockedUnless: { flag: 'pasteur_libre' }, locked: 'Una nube de gérmenes tapa la puerta: no te deja salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'ciencia_pasteur', name: 'Ciencia: la mente preparada', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz rosada hacia París, 1885', done: { flag: 'zona:paris_1885' }, target: 'portal_pasteur', zone: 'vestibulo' },
      { text: 'Habla con Marie Pasteur frente a la Escuela Normal', done: { flag: 'marie_pasteur_hablo' }, target: 'npc_marie_pasteur', zone: 'paris_1885' },
      { text: 'Encuentra a Pasteur en el patio del laboratorio', done: { flag: 'pasteur_hablo' }, target: 'npc_pasteur', zone: 'paris_1885' },
      { text: 'Haz las tres pruebas: el cuello de cisne, la leche y la vacuna', done: { flagsCount: ['exp_cisne', 'exp_leche', 'exp_vacuna'], min: 3 } },
      { text: 'Cuenta las placas de cultivo en el microscopio', done: { flag: 'exp_cultivo' }, target: 'mesa_cultivo', zone: 'paris_1885' },
      { text: 'Vence al eco de Pasteur en el laboratorio', done: { flag: 'pasteur_libre' }, target: 'puerta_lab', zone: 'paris_1885' },
      { text: 'Habla con Pasteur, ya libre', done: { flag: 'pasteur_libre_hablo' }, target: 'npc_pasteur_libre', zone: 'lab_pasteur' },
      { text: 'Vuelve con Pasteur al patio', done: { flag: 'pasteur_final' }, target: 'npc_pasteur', zone: 'paris_1885' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_pasteur' }, { toast: 'Época completa: París, 1885. Pasteur se une a tus célebres.' }],
  },
  {
    id: 'detras_panteon', name: 'Lo que guarda el Panteón', startIf: { flag: 'marie_pasteur_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido detrás del Panteón, junto a las casas', done: { flag: 'secreto_panteon' } }],
    reward: [{ coins: 20 }],
  },
];

export const PASTEUR = { units, abilities, items, maps: [paris_1885, lab], concepts, challenges, celebrities: [], landmarks, quests };
