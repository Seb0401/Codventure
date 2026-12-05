// Ciencia, época 1: Woolsthorpe, 1666. La peste cerró Cambridge e Isaac Newton, de 23 años, volvió a la granja de su
// madre. Ese año (su «año maravilloso») pensó la gravedad mirando caer una manzana, partió la luz con un prisma y
// empezó el cálculo. La Entropía soltó aquí al eco de Newton: las manzanas flotan y los prismas reparten los colores
// al revés. Hay que hacer tres experimentos, embocar la manzana (minijuego Trayectoria) y vencer al eco, que se
// transforma en la Gran Manzana. Rigor: escolar con chispa (lo que se ve en el colegio, bien dicho y con ejemplos).
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Newton)
  { id: 'caida_libre', name: 'g = 9,8', icon: 'tierra', field: 'ciencia', description: 'Una manzana cae desde lo alto sobre los enemigos: daño en un área. En el QTE, carga y suelta en la zona dorada: desde más alto, cae con más fuerza.', element: 'fisico', kind: 'attack', shape: 'area', range: 5, area: 1.2, power: 7, cost: 3, cooldown: 2, fx: 'blast', qte: 'cargar', color: '#d83a2a', concept: 'gravedad' },
  // Enemigos
  { id: 'manzana_suelta', name: 'Manzana suelta', field: 'ciencia', description: 'Una manzana lanzada en curva.', element: 'fisico', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#d83a2a' },
  { id: 'colores_revueltos', name: 'Colores revueltos', field: 'ciencia', description: 'Un rayo de colores en desorden: confunde.', element: 'caos', kind: 'attack', shape: 'line', range: 5, power: 4, cost: 2, cooldown: 2, fx: 'beam', color: '#ff6ad5', status: [{ id: 'confundido', turns: 1, chance: 0.3 }] },
  { id: 'reflejo', name: 'Reflejo', field: 'ciencia', description: 'La luz rebota en sus caras: onda alrededor.', element: 'caos', kind: 'attack', shape: 'around', range: 0, area: 1.1, power: 4, cost: 2, cooldown: 2, fx: 'aura', color: '#cfe8f5' },
];

const items: ItemDef[] = [
  { id: 'prisma_newton', name: 'Prisma de Newton', field: 'ciencia', kind: 'reliquia', rarity: 'historico', color: '#cfe8f5', perks: { crit: 0.05, bossDmg: 0.1 },
    description: 'Un prisma de vidrio comprado en una feria.',
    lore: 'Newton compró sus prismas en ferias de pueblo. Con dos de ellos mostró que la luz blanca es una mezcla de colores: el primero la abre en un arcoíris y el segundo, puesto al revés, la vuelve a juntar en blanco.' },
  { id: 'pastel_manzana', name: 'Pastel de manzana', field: 'ciencia', kind: 'consumible', description: 'Recién horneado en la cocina de la granja. Recupera 25 de vida.', heal: 25, color: '#d8a85a' },
];

const NEWTON_MODEL: UnitDef['model'] = { skin: '#f0d0b0', body: '#3a2a28', legs: '#2a2020', accent: '#5a3a30', hair: { style: 'flowing', color: '#6a4a30' }, top: 'coat', accessories: ['cravat'], mouth: 'smile', brow: 'raised', gear: { main: { shape: 'book', color: '#8a3a2a' } } };

const units: UnitDef[] = [
  {
    id: 'newton_joven', name: 'Isaac Newton', title: 'Estudiante de Cambridge, 23 años', field: 'ciencia',
    model: NEWTON_MODEL,
    stats: { hp: 30, atk: 5, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'fisico', abilities: [],
    bio: 'La peste cerró su universidad y volvió a la granja de su madre. Pasa el día mirando, midiendo y haciéndose preguntas.',
  },
  {
    id: 'granjero_wool', name: 'Granjero de Woolsthorpe', title: 'Cuida las ovejas', field: 'ciencia',
    model: { skin: '#e8b890', body: '#7a6a4a', legs: '#4a3a2a', accent: '#a8784a', hair: { style: 'messy', color: '#8a6a4a' }, top: 'shirt', boots: '#3a2a1a', mouth: 'neutral' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [], bio: 'Dice que el joven Isaac es buen chico, pero pésimo pastor: se queda leyendo y las ovejas se escapan.',
  },
  {
    id: 'nina_wool', name: 'Niña del pueblo', title: 'Junta manzanas', field: 'ciencia',
    model: { skin: '#f0d0b0', body: '#a8c0a0', legs: '#a8c0a0', accent: '#e8e0d0', hair: { style: 'braids', color: '#c8903a' }, top: 'dress', mouth: 'smile', lashes: true },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [], bio: 'Tiene una canasta llena de manzanas… que no se quedan quietas.',
  },
  {
    id: 'manzana_flotante', name: 'Manzana que flota', title: 'Se olvidó de caer', field: 'ciencia',
    model: { shape: 'monster', monster: 'manzana', body: '#d83a2a', skin: '#f0e0b0', eyes: '#c23cff', scale: 0.8 },
    stats: { hp: 14, atk: 7, def: 1, mov: 4, spd: 7, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { fisico: 1.4, logica: 1.1 }, abilities: ['manzana_suelta'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'pastel_manzana', chance: 0.2 }],
    bio: 'Una manzana que la estática despegó del suelo. Flota, gira y tira semillas.',
    lesson: 'La gravedad atrae todo lo que tiene masa: la Tierra tira de la manzana (y la manzana, un poquito, de la Tierra). Por eso, al soltar algo, cae hacia el suelo. Una manzana que flota no está «libre»: algo la está empujando hacia arriba.',
  },
  {
    id: 'prisma_revuelto', name: 'Prisma revuelto', title: 'Colores en desorden', field: 'ciencia',
    model: { shape: 'monster', monster: 'prisma', skin: '#cfe8f5', body: '#cfe8f5', accent: '#8ab0c8', eyes: '#c23cff' },
    stats: { hp: 22, atk: 6, def: 4, mov: 3, spd: 5, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { fisico: 0.7, logica: 1.4 }, abilities: ['colores_revueltos', 'reflejo'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Un prisma de feria. Debería abrir la luz blanca en sus colores, siempre en el mismo orden; ahora los suelta como caen.',
    lesson: 'La luz blanca es una mezcla de todos los colores. Un prisma la desvía, y como cada color se desvía distinto, salen separados y siempre en el mismo orden: rojo, naranja, amarillo, verde, azul, añil y violeta. Es lo mismo que pasa en un arcoíris.',
  },
  {
    id: 'eco_newton_1666', name: 'El eco de Newton', title: 'Todo cae… hacia donde él dice', field: 'ciencia',
    model: { ...NEWTON_MODEL, hair: { style: 'periwig', color: '#dcd6cc' }, mouth: 'serious', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'apple', color: '#d83a2a' } }, scale: 1.15 },
    stats: { hp: 78, atk: 8, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['manzanazo', 'gravedad', 'accion_reaccion'],
    special: { name: 'Lluvia de manzanas', shout: '¡Todo lo que sube, baja!', color: '#d83a2a', every: 10, steps: [
      { kind: 'rain', count: 8, power: 6, radius: 4, spread: 2 }, { kind: 'pull', at: 0.4, duration: 1.2, strength: 1.2 } ] },
    boss: true, xp: 110, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'La Gran Manzana', text: 'El eco se encoge, se redondea… y es una manzana gigante con una luna en órbita.', minijuego: 'trayectoria',
        arena: { sky: '#1a1430', fog: '#2a1e40', light: '#8a7aff' },
        model: { shape: 'monster', monster: 'manzana', body: '#c8202a', skin: '#f0e0b0', eyes: '#c23cff', scale: 1.9 },
        summon: ['manzana_flotante', 'manzana_flotante'] },
      { atHp: 0.3, name: 'Gravitación universal', special: INVOCACIONES.newton, text: 'La luna se acerca: todo cae hacia la manzana.', haste: 1.15,
        hazard: { name: 'Manzanas del cielo', every: 3.5, count: 3, power: 6, color: '#d83a2a' } },
    ],
    bio: 'La sombra que la Entropía hizo de Newton. Cree que las leyes de la naturaleza le obedecen a él.',
    lesson: 'Las leyes de la naturaleza no tienen dueño: valen igual para una manzana, para la Luna y para quien las descubrió. Newton no inventó la gravedad; la explicó con una regla que sirve en todas partes.',
    exam: ['gravedad', 'tiro_parabolico'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'gravedad', field: 'ciencia', name: 'La gravedad', topic: 'newton', ability: 'caida_libre',
    summary: 'Todo lo que tiene masa atrae a todo lo demás. La Tierra es tan grande que su atracción se nota: todo cae hacia su centro. Cerca del suelo, lo que cae va cada segundo 9,8 m/s más rápido (si el aire no estorba). La misma fuerza mantiene a la Luna dando vueltas alrededor de la Tierra.',
    example: ['Soltar una manzana: cae.', 'En la Luna caería también, pero más despacio.', 'La Luna «cae» hacia la Tierra todo el tiempo… y como va tan rápido de lado, nunca llega.'] },
  { id: 'inercia', field: 'ciencia', name: 'La inercia (1.ª ley de Newton)', topic: 'newton',
    summary: 'Un cuerpo quieto sigue quieto, y uno que se mueve sigue moviéndose en línea recta a la misma rapidez, mientras ninguna fuerza lo cambie. Si las cosas se frenan, es porque algo las frena: el roce, el aire.',
    example: ['En un bus que frena de golpe, tu cuerpo sigue hacia adelante.', 'Un disco en el hielo se desliza lejos: casi nada lo frena.'] },
  { id: 'accion_reaccion', field: 'ciencia', name: 'Acción y reacción (3.ª ley de Newton)', topic: 'newton',
    summary: 'Si empujas algo, ese algo te empuja a ti con la misma fuerza y al revés. Las dos fuerzas actúan sobre cuerpos distintos: por eso no se anulan.',
    example: ['Al remar, empujas el agua hacia atrás y el agua empuja el bote hacia adelante.', 'Un cohete echa gases hacia abajo y los gases lo empujan hacia arriba.'] },
  { id: 'luz_blanca', field: 'ciencia', name: 'La luz blanca y el prisma', topic: 'newton',
    summary: 'La luz blanca es una mezcla de colores. Un prisma desvía cada color un poco distinto y los separa, siempre en el mismo orden: rojo, naranja, amarillo, verde, azul, añil y violeta. Un segundo prisma, al revés, los vuelve a juntar en blanco.',
    example: ['El arcoíris: las gotas de lluvia hacen de prisma.', 'Un CD o una burbuja también separan colores.'] },
  { id: 'tiro_parabolico', field: 'ciencia', name: 'El tiro parabólico', topic: 'newton',
    summary: 'Algo lanzado hacia adelante y hacia arriba avanza de lado a rapidez pareja (inercia) mientras la gravedad lo va bajando: su camino es una curva llamada parábola. Llega más lejos si lo lanzas más rápido; con la misma rapidez, el ángulo que más lejos llega es 45°. Con menos gravedad (la Luna), llega mucho más lejos.',
    example: ['Una pelota de básquet hacia el aro.', 'El chorro de una manguera.', 'En la Luna, el mismo tiro llega unas seis veces más lejos.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'ciencia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // La gravedad
  r({ id: 'nw_grav_1', concept: 'gravedad', kind: 'opcion', prompt: 'Sueltas una manzana y una piedra pesada desde la misma altura, sin aire que estorbe. ¿Cuál llega primero?',
    options: ['Llegan juntas', 'La piedra', 'La manzana', 'Depende del color'], answer: 0,
    explain: 'Sin aire, todo cae igual de rápido, pese lo que pese. Lo comprobó un astronauta en la Luna soltando un martillo y una pluma: cayeron juntos.' }),
  r({ id: 'nw_grav_2', concept: 'gravedad', kind: 'vf', prompt: 'La misma fuerza que hace caer una manzana mantiene a la Luna girando alrededor de la Tierra.', answer: true,
    explain: 'Verdadero: es la gran idea de Newton. La Luna «cae» hacia la Tierra todo el tiempo, pero va tan rápido de lado que siempre se pasa: por eso da vueltas.' }),
  r({ id: 'nw_grav_3', concept: 'gravedad', kind: 'opcion', prompt: 'Un astronauta pesa 600 N en la Tierra. En la Luna, con su misma masa, pesaría…',
    options: ['Menos, unos 100 N', 'Lo mismo', 'Más', 'Nada: en la Luna no hay gravedad'], answer: 0, level: 2,
    explain: 'La gravedad de la Luna es como la sexta parte de la de la Tierra: pesa unas seis veces menos. Su masa (cuánta materia tiene) no cambia.' }),
  r({ id: 'nw_grav_4', concept: 'gravedad', kind: 'vf', prompt: 'En la Luna no hay gravedad, por eso los astronautas saltan tan alto.', answer: false,
    explain: 'Falso: sí hay gravedad, solo que más débil (la sexta parte). Si no hubiera, los astronautas no volverían a bajar.' }),
  r({ id: 'nw_grav_5', concept: 'gravedad', kind: 'opcion', prompt: 'Una pelota cae libremente. Después de 1 s va a 9,8 m/s. ¿A qué rapidez va después de 2 s?',
    options: ['19,6 m/s', '9,8 m/s', '4,9 m/s', '98 m/s'], answer: 0, level: 2,
    explain: 'Cada segundo gana 9,8 m/s: después de 2 s, 2 × 9,8 = 19,6 m/s. Eso significa la «g» de 9,8 m/s².' }),
  // La inercia
  r({ id: 'nw_in_1', concept: 'inercia', kind: 'opcion', prompt: 'Vas parado en un bus y frena de golpe. ¿Hacia dónde te vas?',
    options: ['Hacia adelante', 'Hacia atrás', 'Hacia arriba', 'No te mueves'], answer: 0,
    explain: 'Tu cuerpo venía moviéndose y quiere seguir igual (inercia). El bus se frena, tú no: por eso te vas hacia adelante.' }),
  r({ id: 'nw_in_2', concept: 'inercia', kind: 'vf', prompt: 'Una bola que rueda se detiene sola, porque las cosas tienden a quedarse quietas.', answer: false,
    explain: 'Falso: se detiene porque algo la frena (el roce con el suelo, el aire). Sin nada que la frene, seguiría rodando para siempre. Es la primera ley de Newton.' }),
  r({ id: 'nw_in_3', concept: 'inercia', kind: 'opcion', prompt: 'Un truco de magia: jalas rápido el mantel y los platos se quedan en la mesa. ¿Por qué?',
    options: ['Por la inercia: los platos tienden a seguir quietos', 'Porque los platos son livianos', 'Por la gravedad de la mesa', 'Porque el mantel es mágico'], answer: 0,
    explain: 'Los platos estaban quietos y tienden a seguir quietos. Si jalas rápido, el roce no alcanza a moverlos.' }),
  // Acción y reacción
  r({ id: 'nw_ar_1', concept: 'accion_reaccion', kind: 'opcion', prompt: 'Estás en patines y empujas una pared. ¿Qué pasa?',
    options: ['Tú te vas hacia atrás', 'La pared se mueve', 'Nada', 'Te quedas pegado a la pared'], answer: 0,
    explain: 'Empujas la pared y la pared te empuja a ti con la misma fuerza, al revés. Como tú tienes ruedas, te vas hacia atrás.' }),
  r({ id: 'nw_ar_2', concept: 'accion_reaccion', kind: 'vf', prompt: 'Un cohete sube porque empuja el aire que tiene abajo.', answer: false, level: 2,
    explain: 'Falso: el cohete empuja sus propios gases hacia abajo y los gases lo empujan hacia arriba. Por eso funciona también en el espacio, donde no hay aire.' }),
  r({ id: 'nw_ar_3', concept: 'accion_reaccion', kind: 'opcion', prompt: 'Al nadar, ¿qué te empuja hacia adelante?',
    options: ['El agua, que empujas hacia atrás', 'Tus piernas, solas', 'El aire', 'La gravedad'], answer: 0,
    explain: 'Empujas el agua hacia atrás con brazos y piernas; el agua te empuja a ti hacia adelante. Acción y reacción.' }),
  // La luz
  r({ id: 'nw_luz_1', concept: 'luz_blanca', kind: 'opcion', prompt: '¿Qué pasa cuando la luz blanca del sol atraviesa un prisma?',
    options: ['Se separa en colores', 'Se vuelve negra', 'Se apaga', 'Se pinta del color del vidrio'], answer: 0,
    explain: 'La luz blanca es una mezcla de colores. El prisma desvía cada color un poco distinto y los separa en un arcoíris.' }),
  r({ id: 'nw_luz_2', concept: 'luz_blanca', kind: 'ordenar', prompt: 'Ordena los colores como salen del prisma, del que menos se desvía al que más.',
    steps: ['Rojo', 'Naranja', 'Amarillo', 'Verde', 'Azul', 'Violeta'],
    explain: 'Siempre en el mismo orden, como en el arcoíris: rojo, naranja, amarillo, verde, azul, añil y violeta. El rojo se desvía menos y el violeta, más.' }),
  r({ id: 'nw_luz_3', concept: 'luz_blanca', kind: 'vf', prompt: 'Si juntas otra vez todos los colores del arcoíris con un segundo prisma, vuelves a tener luz blanca.', answer: true,
    explain: 'Verdadero: es el experimento crucial de Newton. Así probó que los colores ya estaban dentro de la luz blanca, y que el prisma no los «fabricaba».' }),
  // El tiro parabólico (preguntas)
  r({ id: 'nw_tiro_1', concept: 'tiro_parabolico', kind: 'opcion', prompt: 'Lanzas una pelota con la misma fuerza a varios ángulos. ¿Con cuál llega más lejos (sin aire)?',
    options: ['45°', '10°', '80°', '90°'], answer: 0,
    explain: 'Con 45° se reparte justo entre ir hacia adelante y mantenerse en el aire. 30° y 60° llegan igual de lejos entre sí, pero menos que 45°.' }),
  r({ id: 'nw_tiro_2', concept: 'tiro_parabolico', kind: 'vf', prompt: 'Con el mismo tiro, una manzana llegaría más lejos en la Luna que en la Tierra.', answer: true,
    explain: 'Verdadero: la gravedad de la Luna es más débil, así que la manzana tarda más en bajar y avanza más mientras tanto (unas seis veces más lejos).' }),
  // Trayectoria (minijuego)
  r({ id: 'nw_tray_1', concept: 'tiro_parabolico', kind: 'trayectoria', prompt: 'Emboca la manzana en la canasta. Empieza con 45° y ajusta la fuerza: cada estela te dice si te faltó o te pasaste.',
    tray: { g: 9.8, where: 'la Tierra', target: 12 },
    explain: 'A 45°, la distancia depende de la rapidez al cuadrado: el doble de rápido, cuatro veces más lejos. Para 12 m hacen falta unos 11 m/s.' }),
  r({ id: 'nw_tray_2', concept: 'tiro_parabolico', kind: 'trayectoria', prompt: 'El ángulo está fijo en 45°. Cambia solo la fuerza: una variable a la vez, como en un buen experimento.',
    tray: { g: 9.8, where: 'la Tierra', target: 17, basket: 1.4, fixed: { angle: 45 } },
    explain: 'Si cambias una sola cosa, sabes qué causó el cambio. Con 13 m/s y 45°, la manzana llega a unos 17 m.' }),
  r({ id: 'nw_tray_3', concept: 'tiro_parabolico', kind: 'trayectoria', prompt: 'Ahora la fuerza está fija en 12 m/s. Cambia solo el ángulo hasta que caiga a 10 m.',
    tray: { g: 9.8, where: 'la Tierra', target: 10, fixed: { speed: 12 } },
    explain: 'Hay dos ángulos que llegan al mismo lugar: uno bajo y uno alto que suman 90° (por ejemplo 22° y 68°). El alto sube más y tarda más.' }),
  r({ id: 'nw_tray_4', concept: 'tiro_parabolico', kind: 'trayectoria', prompt: 'Hay un muro de 4 m en el camino. Pasa por encima y emboca la manzana.', level: 2,
    tray: { g: 9.8, where: 'la Tierra', target: 13, wall: { x: 6, h: 4 } },
    explain: 'Un tiro bajo choca con el muro: hace falta un ángulo más alto y, para llegar igual de lejos, más rapidez.' }),
  r({ id: 'nw_tray_5', concept: 'tiro_parabolico', kind: 'trayectoria', prompt: 'En la Luna la gravedad es 1,6 m/s². La fuerza está fija en 6 m/s: ¿qué ángulo la deja a 20 m?', level: 2,
    tray: { g: 1.6, where: 'la Luna', target: 20, fixed: { speed: 6 } },
    explain: 'En la Tierra, 6 m/s no pasaría de unos 4 m. En la Luna, con seis veces menos gravedad, la manzana vuela más de 20 m.' }),
  r({ id: 'nw_tray_6', concept: 'tiro_parabolico', kind: 'trayectoria', prompt: 'Lanzas desde lo alto del manzano, a 5 m del suelo. Emboca la canasta a 9 m.', level: 2,
    tray: { g: 9.8, where: 'la Tierra', target: 9, height: 5 },
    explain: 'Desde arriba, la manzana tiene más tiempo para avanzar antes de tocar el suelo: llega más lejos con menos fuerza, y el mejor ángulo ya no es 45°, sino uno más bajo.' }),
  r({ id: 'nw_tray_7', concept: 'tiro_parabolico', kind: 'trayectoria', prompt: 'En Marte la gravedad es 3,7 m/s² y el ángulo está fijo en 30°. Ajusta la fuerza para caer a 28 m.', level: 3,
    tray: { g: 3.7, where: 'Marte', target: 28, fixed: { angle: 30 } },
    explain: 'Con menos gravedad que en la Tierra, unos 11 m/s bastan para llegar a 28 m. En la Tierra harían falta unos 18 m/s.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'woolsthorpe', field: 'ciencia', name: 'Woolsthorpe Manor', where: 'Inglaterra, 1666',
    text: 'La granja de piedra donde nació Newton. Volvió en 1665 y 1666, cuando la peste cerró Cambridge, y ahí pensó la gravedad, la luz y el cálculo. El manzano del jardín todavía existe.' },
];

// ----- Woolsthorpe: la granja, el arroyo, el granero, el corral y el huerto de manzanos -----
const woolsthorpe: MapDef = {
  id: 'woolsthorpe', name: 'Woolsthorpe, 1666',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TTTTT.TT.~w,...T.TTT,..TTTTTTT.T,TT..T.T.T.T',
    'TT..,.,.,~w,.,,........,..,.............,.TT',
    'TT.,,....~w..,..,...,....,.,.,,....,.,...,TT',
    'T.,......~w..,..,ZZZZZZZZZ.....,......,,..TT',
    'TT..,,..,~w......ZZZZZZZZZ,.........,,....TT',
    'T.,......~w,.,...ZZZZZZZZZ...,.....,,...,..T',
    'TT....,..~w......ZZZZZZZZZ.........,.,..,.TT',
    'TT.,.....~w.,..,.ZZZZZZZZZ.,.,....,,...,..TT',
    'TT....,,.~w.....fffffffffff......,...,....,T',
    'T......,.~w...,....,,f......,..,.,,........T',
    'TT,.......~w...,...,.p.,..,...T..T.,T..T..,T',
    'TT.,......~w.......,,p,...,....,..,,......TT',
    'T,,.......~w.....,.,.ppppppppppppppppppppppp',
    'T.........~w.....,...p..,.,.,.T.,T,.T.,T...T',
    'TT.ppppppppppppppppppp.,.,....,,.,...,....TT',
    'T..p..,...~w........,.,..........,..,.....TT',
    'TT.p..,,.,~w.....,.....,....,.T..T..T..T...T',
    'TT.p,...,,~w..,ZZZZZ....,..,.......,...,..TT',
    'T,,p....,.~w..,ZZZZZ..,............,.....,TT',
    'T.,p.,.,,~w....ZZZZZ.,,.......T.,T,.T..T..TT',
    'TT.p.....~w..,.ZZZZZ,....,,,...,...........T',
    'TT.p.....~w.....,.,...,.######...,.,......TT',
    'TT.p,....~w.,.....,.....#....#T..T..T..T.,TT',
    'TT.p.....~w,...........,.,...#,....,.....,TT',
    'TT,p,....~w.....,.,..,..#....#...,.,......TT',
    'T..p.,.,.~w,.,,...,.....######,,......,....T',
    'T.,....,.~w............,..,.,..,.,..,.....,T',
    'TT.T,T..,~wT.T,T.TTT,.T.,T....,TT...T.TT...T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'
  ],
  spawn: [3, 25],
  structures: [
    { kind: 'granja', x: 17, z: 4, w: 9, d: 5 },
    { kind: 'granero', x: 15, z: 18, w: 5, d: 4 },
  ],
  theme: {
    sky: '#a8cce8', fog: '#d8e4ec', fogDensity: 0.012, ambient: '#a8a898', sun: '#fff0d8',
    tiles: { '.': '#7aa850', ',': '#8ab85a', p: '#b8a078', f: '#a8a08a', H: '#b8a888', '#': '#8a6a4a', w: '#6aa8c8', '~': '#4a88b8' },
    props: { tree: '#4a8a3a', trunk: '#6a4a2a', rock: '#a8a090', building: '#c8b898', roof: '#5a4a3a' },
  },
  places: [
    { id: 'camino', name: 'Camino del pueblo', text: 'Ovejas, barro y silencio: la peste vació los caminos.', x: 3, z: 22, r: 4 },
    { id: 'casa', name: 'La casa de piedra', text: 'Aquí nació Isaac Newton.', x: 21, z: 10, r: 4 },
    { id: 'arroyo', name: 'El arroyo', text: 'Agua fría que baja del cerro.', x: 10, z: 15, r: 3 },
    { id: 'corral', name: 'El corral', text: 'Una carreta vieja y un par de ovejas.', x: 26, z: 24, r: 3 },
    { id: 'huerto', name: 'El huerto de manzanos', text: 'Las manzanas no caen: flotan.', x: 35, z: 17, r: 6 },
  ],
  wanderers: [
    { unit: 'granjero_wool', lines: ['El joven Isaac se pasa el día mirando el cielo. Las ovejas, felices: se escapan.', 'Desde que llegó esa luz morada, las manzanas no caen. ¡Ni las del suelo se quedan quietas!', 'Dicen que en Londres la peste está peor. Aquí al menos hay aire.'] },
    { unit: 'nina_wool', lines: ['Mi canasta está llena de manzanas que se quieren ir volando.', '¿Viste el vidrio con patas? Saca colores, pero todos revueltos.', 'Isaac me enseñó: el arcoíris son siete colores. Rojo primero, violeta al final.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_newton', x: 29, z: 12, unit: 'newton_joven', facing: -Math.PI / 2,
      talks: [
        { if: { notFlag: 'newton_hablo' }, lines: [
          { who: 'newton_joven', text: '¿Llegaste por esa luz? Vaya. Llevo meses aquí: la peste cerró Cambridge y me mandaron a casa.' },
          { who: 'newton_joven', text: 'No me quejo: aquí se piensa bien. Mira ese manzano. Una manzana cae… ¿por qué siempre hacia abajo? ¿Y por qué la Luna no se cae también?' },
          { who: 'yo', text: '¿Porque la Luna está muy lejos?' },
          { who: 'newton_joven', text: 'Eso pensaba. Pero creo que la Luna SÍ cae: la misma fuerza tira de la manzana y de la Luna. Solo que la Luna va tan rápido de lado que nunca llega.' },
          { who: 'newton_joven', text: 'El problema: desde que apareció esa estática, las manzanas flotan, mis prismas reparten los colores como quieren… y hay alguien con mi cara dando órdenes en el huerto.' },
          { who: 'newton_joven', text: 'Toma, aprende esto: todo cae, y desde más alto, con más fuerza. Úsalo. Y ayúdame con tres experimentos: el pozo, la ventana del prisma y la carreta del corral.' },
        ], actions: [{ learn: 'caida_libre' }, { codex: 'concepto:gravedad' }, { codex: 'celebre:newton' }, { codex: 'lugar:woolsthorpe' }, { flag: 'newton_hablo' }, { toast: 'Nueva carta: g = 9,8 (carga y suelta en la zona dorada)' }] },
        { if: { all: [{ flag: 'newton_libre' }, { notFlag: 'newton_final' }] }, lines: [
          { who: 'newton_joven', text: 'Las manzanas vuelven a caer. Nunca pensé que me alegraría tanto ver algo caerse.' },
          { who: 'newton_joven', text: 'Ese eco… era yo, pero creyendo que las leyes eran mías. No lo son: valen igual para todos. Toma mi prisma: la luz blanca son todos los colores juntos.' },
          { who: 'newton_joven', text: 'Y si en el futuro alguien dice que «vio más lejos», que sepa que se paró en hombros de muchos.' },
        ], actions: [{ give: 'prisma_newton' }, { give: 'pastel_manzana', qty: 2 }, { codex: 'concepto:tiro_parabolico' }, { flag: 'newton_final' }] },
        { if: { all: [{ flagsCount: ['exp_pozo', 'exp_prisma', 'exp_carreta'], min: 3 }, { notFlag: 'exp_canasta' }] }, lines: [
          { who: 'newton_joven', text: 'Tres experimentos, tres leyes en su sitio. Falta lo último: lanza una manzana a la canasta del huerto, junto al manzano grande.' },
          { who: 'newton_joven', text: 'Fíjate en la estela de cada tiro. Si te faltó, más fuerza; si te pasaste, menos. Y cambia una sola cosa a la vez.' },
        ] },
        { if: { flag: 'exp_canasta' }, lines: [{ who: 'newton_joven', text: 'El eco está en el fondo del huerto, al este. Cuando se haga manzana, recuerda la canasta: ángulo y fuerza.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'newton_joven', text: 'Descansa. Hasta la Luna necesita su tiempo para dar la vuelta.' }], actions: [{ heal: true }, { toast: 'Newton te cura' }] },
      ],
    },
    { kind: 'sign', id: 'cartel_wool', x: 4, z: 24, model: 'sign',
      talks: [{ lines: [{ who: 'narrador', text: '«Woolsthorpe. Por orden del rey, la universidad de Cambridge permanece cerrada a causa de la peste». Debajo, a lápiz: «I. N. volvió a casa».' }] }] },
    {
      kind: 'sign', id: 'exp_pozo', x: 6, z: 6, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_pozo' }, lines: [{ who: 'narrador', text: 'El pozo de la granja. Un balde cuelga de la cuerda… hacia arriba. Una nota de Newton: «¿Qué cae y por qué?».' }],
          actions: [{ reto: { concepts: ['gravedad'], count: 2, pass: 2, title: 'Experimento del pozo' }, onPass: [{ flag: 'exp_pozo' }, { toast: '¡El balde vuelve a colgar! (1 de 3)' }], onFail: [{ toast: 'El balde sigue flotando. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El balde cuelga como debe: hacia abajo.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_prisma', x: 24, z: 10, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_prisma' }, lines: [{ who: 'narrador', text: 'La ventana del cuarto de Newton. Un rayo de sol entra por un agujerito y pasa por un prisma… pero los colores salen revueltos en la pared.' }],
          actions: [{ reto: { concepts: ['luz_blanca'], count: 2, pass: 2, title: 'Experimento del prisma' }, onPass: [{ flag: 'exp_prisma' }, { toast: '¡El arcoíris vuelve a su orden! (2 de 3)' }], onFail: [{ toast: 'Los colores siguen revueltos. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'En la pared, un arcoíris en orden: de rojo a violeta.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_carreta', x: 26, z: 24, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_carreta' }, lines: [{ who: 'narrador', text: 'Una carreta en el corral. Si la empujas, te empuja a ti. Si la frenas, la carga sigue de largo. Una nota: «¿Por qué?».' }],
          actions: [{ reto: { concepts: ['inercia', 'accion_reaccion'], count: 2, pass: 2, title: 'Experimento de la carreta' }, onPass: [{ flag: 'exp_carreta' }, { toast: '¡La carreta obedece las leyes! (3 de 3)' }], onFail: [{ toast: 'La carreta sigue rara. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'La carreta: quieta hasta que alguien la empuja, como debe ser.' }] },
      ],
    },
    {
      kind: 'sign', id: 'canasta_huerto', x: 34, z: 16, model: 'altar',
      talks: [
        { if: { all: [{ flagsCount: ['exp_pozo', 'exp_prisma', 'exp_carreta'], min: 3 }, { notFlag: 'exp_canasta' }] },
          lines: [{ who: 'narrador', text: 'Una canasta de mimbre bajo el manzano grande, y un montón de manzanas que esta vez sí se dejan lanzar.' }],
          actions: [{ minijuego: { tipo: 'trayectoria', concepts: ['tiro_parabolico'], title: 'La canasta del huerto' },
            onWin: [{ flag: 'exp_canasta' }, { give: 'pastel_manzana' }, { toast: '¡Manzana en la canasta! Se abre el fondo del huerto' }], onLose: [{ toast: 'Casi. Mira las estelas y vuelve a probar.' }] }] },
        { if: { flag: 'exp_canasta' }, lines: [{ who: 'narrador', text: 'La canasta del huerto. ¿Otra ronda de tiros?' }],
          actions: [{ minijuego: { tipo: 'trayectoria', concepts: ['tiro_parabolico'], title: 'Tiros libres' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Una canasta de mimbre bajo el manzano. Las manzanas flotan sobre ella, burlonas. Newton quiere primero sus tres experimentos.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_granero', x: 14, z: 20, items: [{ id: 'pastel_manzana', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_granero' },
    { kind: 'chest', id: 'cofre_cerro', x: 39, z: 3, items: [{ id: 'pastel_manzana' }], coins: 20 },
    { kind: 'enemy', id: 'manzanas_camino', x: 6, z: 18, group: ['manzana_flotante', 'manzana_flotante'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'manzanas_pozo', x: 5, z: 9, group: ['manzana_flotante', 'manzana_flotante', 'manzana_flotante'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'prismas_casa', x: 27, z: 8, group: ['prisma_revuelto', 'manzana_flotante'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'prismas_granero', x: 21, z: 19, group: ['prisma_revuelto', 'prisma_revuelto'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_corral', x: 33, z: 25, group: ['manzana_flotante', 'manzana_flotante', 'prisma_revuelto'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'guardia_huerto', x: 38, z: 16, group: ['prisma_revuelto', 'manzana_flotante', 'manzana_flotante'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'puerta_huerto', x: 42, z: 13, zone: 'huerto_newton', to: [10, 17], label: 'Fondo del huerto',
      lockedUnless: { flag: 'exp_canasta' }, locked: 'Una cortina de manzanas flotantes tapa el paso. Newton dijo que primero hicieras sus experimentos.',
    },
    { kind: 'exit', id: 'salida_archivo_nw', x: 3, z: 27, field: 'archivo', zone: 'vestibulo', to: [10, 8], label: 'Volver al Archivo' },
  ],
};

// ----- El fondo del huerto (arena): un claro redondo rodeado de manzanos -----
const huerto: MapDef = {
  id: 'huerto_newton', name: 'El fondo del huerto', music: 'combate',
  rows: [
    '.....................',
    '.......TTTTTTT.......',
    '.....TTT....,TTT.....',
    '....TT..,....,.TT....',
    '...TT....,....,.TT...',
    '..TT.,....,....,.TT..',
    '..T...,....,....,.T..',
    '.TT....,....,....,TT.',
    '.T.,....,....,....,T.',
    '.T..,....,....,....T.',
    '.T...,....,....,...T.',
    '.T....,....,....,..T.',
    '.T,....,....,....,.T.',
    '.TT,....,....,....TT.',
    '..T.,....,....,...T..',
    '..TT.,....,....,.TT..',
    '...TT.,....,....TT...',
    '....TT.,....,..TT....',
    '.....TTT,....TTT.....',
    '.......TTTTTTT.......',
    '.....................'
  ],
  spawn: [10, 17],
  theme: {
    sky: '#c8a8d8', fog: '#d8c8e0', fogDensity: 0.016, ambient: '#a898a8', sun: '#fff0e0',
    tiles: { '.': '#7aa850', ',': '#8ab85a' },
    props: { tree: '#4a8a3a', trunk: '#6a4a2a', rock: '#a8a090', building: '#c8b898', roof: '#5a4a3a' },
  },
  places: [{ id: 'claro', name: 'El fondo del huerto', text: 'Un claro entre manzanos. Las manzanas giran en el aire, todas hacia el mismo lado.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_newton', x: 10, z: 5, group: ['eco_newton_1666'], level: 5, boss: true,
      intro: [
        { who: 'eco_newton_1666', text: 'Todo cae… y yo decido hacia dónde. Esta manzana, hacia arriba. Tú, hacia abajo.' },
        { who: 'yo', text: 'Las leyes no le obedecen a nadie. Ni a ti.' },
        { who: 'eco_newton_1666', text: '¿No? ¡Mira cómo caen las cosas cuando yo lo digo!' },
        { who: 'newton_joven', text: '(Desde los manzanos) ¡Sus manzanas caen donde estás parado: muévete! Y si se vuelve manzana… acuérdate de la canasta.' },
      ],
      onWin: [{ flag: 'newton_libre' }, { celebre: 'newton' }, { fichas: 2 }, { give: 'manzana_newton' }, { toast: '¡El eco se calma: Newton queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_newton_libre', x: 10, z: 8, unit: 'c_newton', if: { flag: 'newton_libre' },
      talks: [
        { if: { notFlag: 'newton_libre_hablo' }, lines: [
          { who: 'c_newton', text: 'Para cada acción, una reacción. La tuya fue liberarme.' },
          { who: 'c_newton', text: 'La Entropía no solo tuerce las primeras ideas. También quiere las leyes de la naturaleza, porque con ellas se entiende todo lo demás.' },
          { who: 'c_newton', text: 'Hay otras luces que se están apagando: un cobertizo en París donde algo brilla en la oscuridad, y unas islas donde los pájaros cambian de pico. Ve cuando estés listo.' },
        ], actions: [{ flag: 'newton_libre_hablo' }] },
        { lines: [{ who: 'c_newton', text: 'Si vi más lejos, fue porque me paré en hombros de gigantes. Ahora te toca a ti.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_huerto', x: 10, z: 18, zone: 'woolsthorpe', to: [40, 13], label: 'Volver a la granja', lockedUnless: { flag: 'newton_libre' }, locked: 'Las manzanas giran a tu alrededor: no te dejan salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'ciencia_newton', name: 'Ciencia: la manzana de Newton', main: true, startIf: { flag: 'escena_bagdad' },
    steps: [
      { text: 'Habla con la Custodia: se abre una luz nueva', done: { flag: 'custodia_ciencia' }, target: 'npc_custodia', zone: 'vestibulo' },
      { text: 'Cruza la luz hacia Woolsthorpe, 1666', done: { flag: 'zona:woolsthorpe' }, target: 'portal_ciencia', zone: 'vestibulo' },
      { text: 'Encuentra a Isaac Newton junto al huerto', done: { flag: 'newton_hablo' }, target: 'npc_newton', zone: 'woolsthorpe' },
      { text: 'Haz los tres experimentos: el pozo, el prisma y la carreta', done: { flagsCount: ['exp_pozo', 'exp_prisma', 'exp_carreta'], min: 3 } },
      { text: 'Emboca la manzana en la canasta del huerto', done: { flag: 'exp_canasta' }, target: 'canasta_huerto', zone: 'woolsthorpe' },
      { text: 'Vence al eco de Newton en el fondo del huerto', done: { flag: 'newton_libre' }, target: 'puerta_huerto', zone: 'woolsthorpe' },
      { text: 'Habla con Newton, ya libre', done: { flag: 'newton_libre_hablo' }, target: 'npc_newton_libre', zone: 'huerto_newton' },
      { text: 'Vuelve con el joven Newton', done: { flag: 'newton_final' }, target: 'npc_newton', zone: 'woolsthorpe' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_newton' }, { toast: 'Época completa: Woolsthorpe, 1666. Newton se une a tus célebres.' }],
  },
  {
    id: 'granero_escondido', name: 'Detrás del granero', startIf: { flag: 'newton_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido junto al granero', done: { flag: 'secreto_granero' } }],
    reward: [{ coins: 20 }],
  },
];

export const NEWTON = { units, abilities, items, maps: [woolsthorpe, huerto], concepts, challenges, celebrities: [], landmarks, quests };
