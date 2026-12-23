// Historia, época 7: Arica, fines de septiembre de 1879. Miguel Grau tiene 45 años y comanda el monitor Huáscar en la
// Guerra del Pacífico (1879-1884), que enfrenta al Perú y Bolivia con Chile. Desde mayo, el Huáscar recorre la costa y
// mantiene en jaque a una escuadra más grande; en Iquique, el 21 de mayo, hundió a la Esmeralda y Grau mandó rescatar
// a los náufragos, y después escribió a Carmela Carvajal, la viuda del comandante chileno Arturo Prat, para devolverle
// sus cosas. Por eso lo llaman el Caballero de los Mares. Arica todavía es peruana: el puerto con su muelle, la Aduana y
// la iglesia de San Marcos, de hierro, el Morro sobre el mar y el tren a Tacna. Del 30 de septiembre zarpará hacia el
// sur; el 8 de octubre, en Punta Angamos, morirá en combate. La Entropía soltó al eco de Grau, que olvidó la nobleza:
// «Sin piedad para nadie en el mar». Tres pruebas (el Huáscar, el caballero y la guerra), el minijuego La carta náutica
// y el eco frente a Punta Angamos, donde se transforma en la marejada e invoca el Huáscar. El combate se cuenta como
// hecho, sin escenas de violencia; los marinos de los dos lados se nombran con respeto.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import type { NavegacionDef } from '../../../game/navegacion';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Grau)
  { id: 'carta_rumbo', name: 'Rumbo de estima', icon: 'lanza', field: 'historia', description: 'Sin ver la costa, el buque sigue su rumbo a toda máquina y atraviesa todo lo que hay en la línea. En el QTE, traza el rumbo.', element: 'fisico', kind: 'attack', shape: 'line', range: 6, power: 7, cost: 3, cooldown: 2, fx: 'beam', qte: 'trazar', color: '#5a8ab8', concept: 'rumbos' },
  // Enemigos
  { id: 'giro_loco', name: 'Giro loco', field: 'historia', description: 'La aguja gira sin parar y marea a todos los que están cerca.', element: 'caos', kind: 'attack', shape: 'area', range: 2, area: 1.2, power: 5, cost: 1, cooldown: 2, fx: 'blast', color: '#c8963a', status: [{ id: 'confundido', turns: 1, chance: 0.2 }] },
  { id: 'mirada_lejana', name: 'Mirada lejana', field: 'historia', description: 'Te ve desde muy lejos y te señala: un golpe a distancia.', element: 'ingenio', kind: 'attack', shape: 'single', range: 5, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#e8c878', status: [{ id: 'ralentizado', turns: 1, chance: 0.2 }] },
  { id: 'golpe_de_mar', name: 'Golpe de mar', field: 'historia', description: 'Una ola rompe encima y arrastra.', element: 'caos', kind: 'attack', shape: 'single', range: 2, power: 7, cost: 1, cooldown: 1, fx: 'slash', color: '#2a5a7a', status: [{ id: 'aturdido', turns: 1, chance: 0.2 }] },
];

const items: ItemDef[] = [
  { id: 'carta_grau', name: 'La copia de la carta', field: 'historia', kind: 'reliquia', rarity: 'historico', color: '#f0e6cc', perks: { thorns: 0.06, energy: 0.04 },
    description: 'Una copia, con la letra cuidadosa de Grau, de la carta que escribió a bordo del Huáscar, en Pisagua, el 2 de junio de 1879.',
    lore: 'Grau le escribió a Carmela Carvajal, la viuda de Arturo Prat, para devolverle la espada, las fotos y las cartas de su esposo, y le dijo que Prat había muerto con valor, defendiendo a su patria. Ella le respondió agradecida. Las dos cartas se leen todavía en los colegios del Perú y de Chile.' },
  { id: 'chumbeque', name: 'Chumbeque piurano', field: 'historia', kind: 'consumible', description: 'Una galleta de Piura, la tierra de Grau, rellena de dulce y cubierta de azúcar. Recupera 25 de vida.', heal: 25, color: '#e8c088' },
];

const GRAU_MODEL: UnitDef['model'] = { skin: '#d8a880', body: '#1e2a4a', legs: '#1e2a4a', accent: '#e8c040', hair: { style: 'receding', color: '#2a1a12' }, top: 'uniform', accessories: ['cap', 'full_beard'], accessoryColor: '#1e2a4a', boots: '#16161c', mouth: 'serious', brow: 'thick', gear: { main: { shape: 'telescope', color: '#c8a050' } } };
const MARINO = (body: string, extra: Partial<NonNullable<UnitDef['model']>> = {}): UnitDef['model'] => ({ skin: '#c8946a', body, legs: '#1e2a4a', accent: '#e8c040', hair: { style: 'flat', color: '#1a120c' }, top: 'uniform', accessories: ['cap'], accessoryColor: '#1e2a4a', boots: '#16161c', mouth: 'serious', ...extra });

const units: UnitDef[] = [
  {
    id: 'grau_1879', name: 'Miguel Grau', title: 'Comandante del Huáscar, 45 años', field: 'historia',
    model: GRAU_MODEL,
    stats: { hp: 30, atk: 5, def: 5, mov: 3, spd: 5, energy: 6 }, element: 'fisico', abilities: [],
    bio: 'Nació en Piura en 1834. Se fue al mar a los nueve años, en un barco mercante, y naufragó en su primer viaje. Entró a la Marina del Perú, fue diputado por Paita y ahora comanda el Huáscar. Está casado con Dolores Cabero y tiene diez hijos.',
  },
  {
    id: 'elias_aguirre', name: 'Elías Aguirre', title: 'Segundo comandante', field: 'historia',
    model: MARINO('#1e2a4a', { accessories: ['cap', 'mustache'], hair: { style: 'flat', color: '#2a1a12' } }),
    stats: { hp: 26, atk: 5, def: 4, mov: 3, spd: 5, energy: 5 }, element: 'fisico', abilities: [],
    bio: 'Nació en Chiclayo en 1843. Es el segundo de Grau en el Huáscar: si al comandante le pasa algo, él toma el mando.',
  },
  {
    id: 'diego_ferre', name: 'Diego Ferré', title: 'Teniente, ayudante de Grau', field: 'historia',
    model: MARINO('#2a3a5a', { build: 'slim' }),
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 6, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Lambayeque en 1844. Es el ayudante de Grau: lleva sus órdenes, su correspondencia y la carta náutica, y está siempre a su lado en la torre de mando.',
  },
  {
    id: 'grumete_huascar', name: 'Grumete del Huáscar', title: 'El más joven a bordo', field: 'historia',
    model: { skin: '#b07a50', body: '#f0f0f0', legs: '#1e2a4a', accent: '#1e2a4a', hair: { style: 'bangs', color: '#1a120c' }, top: 'tunic', accessories: ['cap'], accessoryColor: '#f0f0f0', mouth: 'smile', build: 'kid' },
    stats: { hp: 16, atk: 2, def: 2, mov: 3, spd: 6, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Tiene catorce años y es aprendiz de marinero: friega la cubierta, lleva mensajes y aprende a hacer nudos, a leer la brújula y a echar la corredera.',
  },
  {
    id: 'pescador_arica', name: 'Pescador de Arica', title: 'Conoce cada roca', field: 'historia',
    model: { skin: '#a8724a', body: '#c8a868', legs: '#3a3028', accent: '#2a5a8a', hair: { style: 'flat', color: '#1a1a1a' }, top: 'tunic', accessories: ['hat'], accessoryColor: '#e8d8b0', mouth: 'smile', boots: '#3a2a1a' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Sale cada madrugada en su bote de totora y de tablas. Se acuerda del maremoto de 1868, que arrasó el puerto y dejó un barco varado tierra adentro.',
  },
  {
    id: 'vendedora_arica', name: 'Vendedora de la plaza', title: 'Vende fruta del valle de Azapa', field: 'historia',
    model: { skin: '#b07a50', body: '#c84a6a', legs: '#2a2a3a', accent: '#e8c040', hair: { style: 'braids', color: '#121216' }, top: 'dress', accessories: ['scarf'], accessoryColor: '#f0e8d8', lashes: true, mouth: 'smile' },
    stats: { hp: 18, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Trae aceitunas, guayabas y camotes del valle de Azapa, y los vende en la plaza, frente a la iglesia de hierro.',
  },
  {
    id: 'brujula_loca', name: 'Brújula loca', title: 'Perdió el norte', field: 'historia',
    model: { shape: 'monster', monster: 'brujula_loca', skin: '#c8963a', body: '#c8963a', accent: '#8a6424', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.8, fisico: 1.3 }, abilities: ['giro_loco'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5, drops: [{ item: 'chumbeque', chance: 0.2 }],
    bio: 'La bitácora de un buque: la caja de bronce con la aguja de marear. La Entropía la dejó girando sin parar, y ya no sabe dónde está el norte.',
    lesson: 'La brújula tiene una aguja imantada que apunta al norte magnético. En un buque va en la bitácora, una caja frente al timón, con la rosa de los vientos dibujada: el timonel lee ahí el rumbo. En los buques de hierro, como el Huáscar, el hierro desvía la aguja, y hay que corregirla con imanes y tablas.',
  },
  {
    id: 'catalejo_vigia', name: 'Catalejo vigía', title: 'Lo ve todo', field: 'historia',
    model: { shape: 'monster', monster: 'catalejo_vigia', skin: '#c8a050', body: '#c8a050', accent: '#5a3a24', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 14, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.0 }, abilities: ['mirada_lejana'], kind: 'tirador',
    xp: 15, coins: 5,
    bio: 'Un anteojo de larga vista de bronce y cuero, extendido, con un ojo enorme en la lente. Flota sobre el puerto y vigila sin parpadear.',
    lesson: 'Con el catalejo, el vigía buscaba humo en el horizonte: los buques de vapor se veían primero por el humo de sus chimeneas, antes que el casco. Desde lo alto del Morro de Arica se veía el mar a muchas millas.',
  },
  {
    id: 'eco_grau_1879', name: 'El eco de Grau', title: 'Sin piedad para nadie en el mar', field: 'historia',
    model: { ...GRAU_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'telescope', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 78, atk: 7, def: 5, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['golpe_de_mar', 'giro_loco', 'mirada_lejana'],
    special: { name: 'Mar de fondo', shout: '¡Que nadie quede a flote!', color: '#2a5a7a', every: 13, steps: [
      { kind: 'summon', ids: ['brujula_loca'] }, { kind: 'zones', at: 0.4, pattern: 'cruz', power: 5, color: '#2a5a7a' } ] },
    boss: true, xp: 120, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'La marejada', text: 'El eco mira el mar y el mar se levanta. Una ola negra, enorme, sube frente a la punta, con la espuma rota en la cresta y dos ojos en el hueco: la marejada que no deja a nadie a flote.', minijuego: 'navegacion',
        arena: { sky: '#3a4a6a', fog: '#5a6a8a', light: '#ffd8a0' },
        model: { shape: 'monster', monster: 'marejada', skin: '#1a3a5a', body: '#1a3a5a', accent: '#e8f0f8', eyes: '#c23cff', scale: 1.15 },
        summon: ['brujula_loca', 'catalejo_vigia'] },
      { atHp: 0.3, name: 'El Huáscar', text: 'La ola se deshace en espuma. Entre la bruma aparece la silueta baja de un buque de hierro, con su torre redonda y su bandera: el Huáscar.', haste: 1.15, special: INVOCACIONES.grau,
        hazard: { name: 'Rocío salado', every: 4, count: 3, power: 5, color: '#c8e8ff', status: [{ id: 'ralentizado', turns: 1, chance: 0.25 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Grau. Se quedó con el deber y la guerra, y se olvidó de lo que lo hizo grande: que, en medio del combate, se puede pelear sin perder la nobleza.',
    lesson: 'Grau defendió a su país con todo, pero nunca dejó de tratar con respeto al enemigo: rescató a los náufragos de la Esmeralda, escribió a la viuda de Prat y cuidó a sus prisioneros. Por eso lo respetan en el Perú y también en Chile, donde el Huáscar es hoy un buque museo.',
    exam: ['rumbos', 'vida_grau'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'huascar', field: 'historia', name: 'El monitor Huáscar', topic: 'grau',
    summary: 'El Huáscar es un monitor: un buque de guerra de hierro, a vapor, muy bajo sobre el agua para ser un blanco difícil, con una torre giratoria que lleva dos cañones grandes y puede apuntar a cualquier lado sin mover el buque, y un espolón en la proa para embestir. Lo construyeron en Inglaterra, en los astilleros Laird de Birkenhead, y llegó al Perú en 1866. Su nombre es el del inca Huáscar. Navegaba a unos once nudos. Desde 1879 es famoso por lo que hizo con Grau; hoy es un buque museo en Talcahuano, Chile, y lo cuidan con respeto.',
    example: ['La torre de mando, chica y blindada, es desde donde el comandante dirige el buque en combate.', 'Los monitores toman su nombre del USS Monitor, de la guerra civil de Estados Unidos, en 1862.'] },
  { id: 'caballero', field: 'historia', name: 'El Caballero de los Mares', topic: 'grau',
    summary: 'El 21 de mayo de 1879, en Iquique, el Huáscar enfrentó a la corbeta chilena Esmeralda, de madera, comandada por Arturo Prat. Prat saltó al Huáscar y murió en la cubierta; la Esmeralda se hundió. Grau mandó bajar los botes para rescatar a los náufragos chilenos y los trató bien. Después le escribió a Carmela Carvajal, la viuda de Prat, para devolverle la espada y las cosas de su esposo, y le dijo que había muerto con valor. Por esa nobleza en medio de la guerra lo llaman el Caballero de los Mares. Prat es un héroe en Chile y Grau en el Perú, y los dos se respetan en los dos países.',
    example: ['Ella le contestó: le agradeció la carta y sus palabras sobre su esposo.', 'Grau también devolvía prisioneros y no atacaba puertos sin defensa.'] },
  { id: 'guerra_pacifico', field: 'historia', name: 'La Guerra del Pacífico', topic: 'grau',
    summary: 'Entre 1879 y 1884, Chile se enfrentó al Perú y a Bolivia. La causa principal fue el salitre del desierto de Atacama, un abono que se vendía muy caro en Europa. En 1878 Bolivia le puso un impuesto a una compañía salitrera chilena en Antofagasta, que entonces era boliviana; Chile dijo que eso rompía un tratado y en febrero de 1879 ocupó Antofagasta. El Perú tenía un tratado de alianza con Bolivia, y en abril Chile le declaró la guerra a los dos. Al principio todo se peleaba en el mar, porque los ejércitos necesitaban barcos para moverse por el desierto: por eso el Huáscar era tan importante. Al final, Bolivia perdió su salida al mar y el Perú, la provincia de Tarapacá y después Arica.',
    example: ['Durante cinco meses, el Huáscar recorrió la costa y retrasó la invasión chilena del sur del Perú.', 'Por el Tratado de 1929, Tacna volvió al Perú y Arica quedó en Chile.'] },
  { id: 'velocidad_mar', field: 'historia', name: 'Nudos y millas', topic: 'grau',
    summary: 'En el mar, las distancias se miden en millas náuticas (una milla son 1852 metros, un minuto de arco del meridiano) y la velocidad en nudos: un nudo es una milla por hora. Se llama así por la corredera: una tabla atada a un cordel con nudos cada tantos metros, que se echaba al agua mientras corría un reloj de arena; se contaban los nudos que pasaban. Para saber cuánto avanza un buque: millas = nudos × horas. Para saber cuánto tarda: horas = millas ÷ nudos.',
    example: ['A 10 nudos, en 6 horas se avanzan 60 millas.', 'De Arica a Iquique hay unas 110 millas: a 11 nudos, unas 10 horas.'] },
  { id: 'rumbos', field: 'historia', name: 'Rumbos y estima', topic: 'grau', ability: 'carta_rumbo',
    summary: 'El rumbo es hacia dónde va la proa. En la rosa de los vientos hay ocho rumbos principales: norte, noreste, este, sureste, sur, suroeste, oeste y noroeste, cada uno a 45 grados del siguiente. Estribor es la derecha y babor la izquierda, mirando hacia la proa: girar a estribor es girar como las agujas del reloj. Sin ver la costa, el navegante sabe dónde está por estima: parte de un punto conocido y suma cada tramo, con su rumbo y sus millas, en la carta náutica.',
    example: ['Si vas al norte y giras 90 grados a estribor, quedas rumbo al este.', 'Diez millas al norte y diez al este te dejan al noreste de donde saliste.'] },
  { id: 'vida_grau', field: 'historia', name: 'Miguel Grau, el Caballero de los Mares', topic: 'grau',
    summary: 'Miguel Grau Seminario (1834-1879) nació en Piura. Se hizo marino de niño, en barcos mercantes, y entró a la Marina del Perú. Fue diputado por Paita y comandante del Huáscar. En la Guerra del Pacífico, con un solo buque, tuvo en jaque durante cinco meses a una escuadra más grande. Rescató a los náufragos de la Esmeralda y escribió a la viuda de Prat. Murió el 8 de octubre de 1879 en el combate de Angamos, cuando una granada alcanzó la torre de mando; con él murieron también Elías Aguirre y Diego Ferré. En el año 2000, los peruanos lo eligieron el Peruano del Milenio.',
    example: ['El 8 de octubre es en el Perú el día del combate de Angamos y de la Marina.', 'Dijo que si el Huáscar no volvía, tampoco volvería él.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'historia' } as ChallengeDef);
const nv = (x: NavegacionDef) => x;
const challenges: ChallengeDef[] = [
  // El monitor Huáscar
  r({ id: 'gr_hu_1', concept: 'huascar', kind: 'opcion', prompt: '¿Qué es un monitor, como el Huáscar?',
    options: ['Un buque de hierro, bajo, con una torre giratoria para los cañones', 'Un velero de madera', 'Un submarino', 'Una pantalla de computadora'], answer: 0,
    explain: 'Bajo sobre el agua, para ser un blanco difícil; la torre apunta a cualquier lado sin mover el buque.' }),
  r({ id: 'gr_hu_2', concept: 'huascar', kind: 'vf', prompt: 'El Huáscar se construyó en Inglaterra.', answer: true,
    explain: 'Verdadero: en los astilleros Laird de Birkenhead, y llegó al Perú en 1866.' }),
  r({ id: 'gr_hu_3', concept: 'huascar', kind: 'opcion', prompt: '¿Dónde está hoy el Huáscar?', level: 2,
    options: ['En Talcahuano, Chile, como buque museo', 'Hundido frente a Angamos', 'En el Callao, navegando', 'En Londres'], answer: 0,
    explain: 'Fue capturado en Angamos. Chile lo conserva como museo, con una sala de honor a Grau.' }),
  r({ id: 'gr_hu_4', concept: 'huascar', kind: 'opcion', prompt: '¿Para qué servía el espolón de la proa?', level: 2,
    options: ['Para embestir a otro buque', 'Para pescar', 'Para anclar', 'Para romper el hielo'], answer: 0,
    explain: 'Los primeros buques de hierro llevaban espolón, como las galeras antiguas.' }),
  // El Caballero de los Mares
  r({ id: 'gr_ca_1', concept: 'caballero', kind: 'opcion', prompt: '¿Por qué llaman a Grau el Caballero de los Mares?',
    options: ['Porque trató con nobleza al enemigo: rescató náufragos y escribió a la viuda de Prat', 'Porque andaba a caballo en el barco', 'Porque era de la nobleza española', 'Porque nunca combatió'], answer: 0,
    explain: 'Nobleza en medio de la guerra: eso es lo que se recuerda de él.' }),
  r({ id: 'gr_ca_2', concept: 'caballero', kind: 'vf', prompt: 'Después de hundirse la Esmeralda, Grau mandó rescatar a los marinos chilenos que estaban en el agua.', answer: true,
    explain: 'Verdadero: bajó sus botes en medio del combate.' }),
  r({ id: 'gr_ca_3', concept: 'caballero', kind: 'opcion', prompt: '¿Quién fue Arturo Prat?', level: 2,
    options: ['El comandante chileno de la Esmeralda, héroe de Chile', 'Un marino peruano', 'El presidente del Perú', 'El constructor del Huáscar'], answer: 0,
    explain: 'Saltó al Huáscar y murió en su cubierta. En Chile el 21 de mayo es el Día de las Glorias Navales.' }),
  r({ id: 'gr_ca_4', concept: 'caballero', kind: 'opcion', prompt: '¿Qué le devolvió Grau a Carmela Carvajal?', level: 3,
    options: ['La espada, las fotos y las cartas de su esposo', 'El Huáscar', 'Un mapa del desierto', 'Nada'], answer: 0,
    explain: 'Con una carta, escrita en Pisagua el 2 de junio de 1879.' }),
  // La Guerra del Pacífico
  r({ id: 'gr_gu_1', concept: 'guerra_pacifico', kind: 'opcion', prompt: '¿Qué países pelearon en la Guerra del Pacífico?',
    options: ['Chile contra el Perú y Bolivia', 'El Perú contra España', 'Chile contra Argentina', 'Bolivia contra Paraguay'], answer: 0,
    explain: 'Entre 1879 y 1884.' }),
  r({ id: 'gr_gu_2', concept: 'guerra_pacifico', kind: 'opcion', prompt: '¿Qué riqueza del desierto de Atacama estaba detrás de la guerra?',
    options: ['El salitre, un abono muy caro en Europa', 'El oro', 'El petróleo', 'El café'], answer: 0,
    explain: 'Antes de 1879, el salitre estaba en territorio boliviano y peruano.' }),
  r({ id: 'gr_gu_3', concept: 'guerra_pacifico', kind: 'vf', prompt: 'Al comienzo de la guerra, el control del mar era muy importante.', answer: true, level: 2,
    explain: 'Verdadero: en el desierto no había caminos, y los ejércitos se movían en barcos. Por eso el Huáscar retrasó la invasión.' }),
  r({ id: 'gr_gu_4', concept: 'guerra_pacifico', kind: 'ordenar', prompt: 'Ordena lo que pasó en 1879.', level: 2,
    steps: ['Chile ocupa Antofagasta', 'Chile declara la guerra al Perú y Bolivia', 'Combate de Iquique', 'Combate de Angamos'],
    explain: '14 de febrero, 5 de abril, 21 de mayo y 8 de octubre de 1879.' }),
  r({ id: 'gr_gu_5', concept: 'guerra_pacifico', kind: 'opcion', prompt: 'Por el Tratado de 1929, ¿qué pasó con Tacna y Arica?', level: 3,
    options: ['Tacna volvió al Perú y Arica quedó en Chile', 'Las dos volvieron al Perú', 'Las dos quedaron en Chile', 'Pasaron a Bolivia'], answer: 0,
    explain: 'Cincuenta años después de la guerra. Hoy son ciudades vecinas y mucha gente cruza cada día.' }),
  // La carta náutica (minijuego): velocidad
  r({ id: 'gr_ve_1', concept: 'velocidad_mar', kind: 'navegacion', prompt: 'El Huáscar navega a 10 nudos durante 6 horas. ¿Cuántas millas avanza?',
    navegacion: nv({ modo: 'velocidad', nudos: 10, horas: 6, pide: 'millas' }),
    explain: '10 × 6 = 60 millas.' }),
  r({ id: 'gr_ve_2', concept: 'velocidad_mar', kind: 'navegacion', prompt: 'De Arica a Pisagua hay unas 60 millas. A 12 nudos, ¿cuántas horas?',
    navegacion: nv({ modo: 'velocidad', millas: 60, nudos: 12, pide: 'horas' }),
    explain: '60 ÷ 12 = 5 horas.' }),
  r({ id: 'gr_ve_3', concept: 'velocidad_mar', kind: 'navegacion', prompt: 'Un transporte recorrió 99 millas en 9 horas. ¿A cuántos nudos iba?', level: 2,
    navegacion: nv({ modo: 'velocidad', millas: 99, horas: 9, pide: 'nudos' }),
    explain: '99 ÷ 9 = 11 nudos.' }),
  r({ id: 'gr_ve_4', concept: 'velocidad_mar', kind: 'navegacion', prompt: 'Del Callao a Arica hay unas 640 millas. A 8 nudos, para ahorrar carbón, ¿cuántas horas?', level: 2,
    navegacion: nv({ modo: 'velocidad', millas: 640, nudos: 8, pide: 'horas' }),
    explain: '640 ÷ 8 = 80 horas: más de tres días.' }),
  r({ id: 'gr_ve_5', concept: 'velocidad_mar', kind: 'navegacion', prompt: 'A 11 nudos durante 2 días enteros (48 horas), ¿cuántas millas?', level: 3,
    navegacion: nv({ modo: 'velocidad', nudos: 11, horas: 48, pide: 'millas' }),
    explain: '11 × 48 = 528 millas.' }),
  // Rumbos
  r({ id: 'gr_ru_1', concept: 'rumbos', kind: 'navegacion', prompt: 'La proa apunta al norte. Giras 90° a estribor. ¿Hacia dónde apunta?',
    navegacion: nv({ modo: 'rumbo', inicial: 'N', giros: [['estribor', 90]] }),
    explain: 'Estribor es la derecha: del norte al este.' }),
  r({ id: 'gr_ru_2', concept: 'rumbos', kind: 'navegacion', prompt: 'Vas al sur y giras 45° a babor.',
    navegacion: nv({ modo: 'rumbo', inicial: 'S', giros: [['babor', 45]] }),
    explain: 'Mirando al sur, la izquierda es el este: quedas al sureste.' }),
  r({ id: 'gr_ru_3', concept: 'rumbos', kind: 'navegacion', prompt: 'Rumbo oeste. Giras 90° a estribor y después 45° más a estribor.', level: 2,
    navegacion: nv({ modo: 'rumbo', inicial: 'O', giros: [['estribor', 90], ['estribor', 45]] }),
    explain: 'Oeste, norte y después noreste.' }),
  r({ id: 'gr_ru_4', concept: 'rumbos', kind: 'navegacion', prompt: 'Rumbo noreste. Das media vuelta (180°) a babor y después giras 45° a estribor.', level: 2,
    navegacion: nv({ modo: 'rumbo', inicial: 'NE', giros: [['babor', 180], ['estribor', 45]] }),
    explain: 'Media vuelta del noreste es el suroeste; 45° a estribor, el oeste.' }),
  r({ id: 'gr_ru_5', concept: 'rumbos', kind: 'navegacion', prompt: 'Zigzag para despistar: rumbo sur, 135° a babor, 90° a estribor y 45° a babor.', level: 3,
    navegacion: nv({ modo: 'rumbo', inicial: 'S', giros: [['babor', 135], ['estribor', 90], ['babor', 45]] }),
    explain: 'Del sur, 135° a babor: noreste. 90° a estribor: sureste. 45° a babor: este.' }),
  // Estima
  r({ id: 'gr_es_1', concept: 'rumbos', kind: 'navegacion', prompt: 'Sale el Huáscar. Sigue los tramos y marca dónde queda.',
    navegacion: nv({ modo: 'estima', ancho: 8, alto: 6, escala: 10, inicio: [1, 4], tramos: [['N', 3], ['E', 4]] }),
    explain: '30 millas al norte son tres casillas; 40 al este, cuatro.' }),
  r({ id: 'gr_es_2', concept: 'rumbos', kind: 'navegacion', prompt: 'Saliendo de Arica hacia el sur, pegado a la costa. ¿Dónde queda?',
    navegacion: nv({ modo: 'estima', ancho: 8, alto: 8, escala: 10, inicio: [4, 0], tramos: [['S', 3], ['SO', 2], ['S', 2]],
      puertos: [{ nombre: 'Arica', x: 5, z: 0 }], costa: ['......##', '......##', '......##', '.....###', '.....###', '....####', '....####', '...#####'] }),
    explain: 'Tres casillas al sur, dos en diagonal al suroeste (una abajo y una a la izquierda cada vez) y dos más al sur.' }),
  r({ id: 'gr_es_3', concept: 'rumbos', kind: 'navegacion', prompt: 'Una vuelta para despistar al enemigo. ¿Dónde termina?', level: 2,
    navegacion: nv({ modo: 'estima', ancho: 10, alto: 8, escala: 20, inicio: [2, 6], tramos: [['NE', 3], ['E', 2], ['S', 2], ['O', 4]] }),
    explain: 'Tres al noreste, dos al este, dos al sur y cuatro al oeste: queda una casilla al noreste de donde salió.' }),
  r({ id: 'gr_es_4', concept: 'rumbos', kind: 'navegacion', prompt: 'De noche, sin luces, el Huáscar entra a buscar un transporte. ¿Dónde queda al amanecer?', level: 3,
    navegacion: nv({ modo: 'estima', ancho: 12, alto: 8, escala: 15, inicio: [1, 1], tramos: [['SE', 4], ['E', 3], ['NE', 2], ['N', 1], ['O', 2]],
      costa: ['..........##', '..........##', '...........#', '...........#', '..........##', '.........###', '.........###', '........####'] }),
    explain: 'Cuatro al sureste, tres al este, dos al noreste, uno al norte y dos al oeste.' }),
  r({ id: 'gr_es_5', concept: 'rumbos', kind: 'navegacion', prompt: 'La carta de Ferré: cada casilla son 30 millas. Sigue los tramos.', level: 3,
    navegacion: nv({ modo: 'estima', ancho: 10, alto: 8, escala: 30, inicio: [8, 7], tramos: [['NO', 3], ['N', 2], ['NE', 1], ['O', 5]] }),
    explain: '90 millas al noroeste son tres casillas en diagonal; 60 al norte, dos; 30 al noreste, una; 150 al oeste, cinco.' }),
  // Miguel Grau
  r({ id: 'gr_vg_1', concept: 'vida_grau', kind: 'opcion', prompt: '¿Dónde nació Miguel Grau?',
    options: ['En Piura', 'En Lima', 'En Arica', 'En Iquique'], answer: 0,
    explain: 'En 1834. Se fue al mar a los nueve años.' }),
  r({ id: 'gr_vg_2', concept: 'vida_grau', kind: 'vf', prompt: 'Grau murió en el combate de Angamos, en octubre de 1879.', answer: true,
    explain: 'Verdadero: el 8 de octubre, en la torre de mando del Huáscar.' }),
  r({ id: 'gr_vg_3', concept: 'vida_grau', kind: 'opcion', prompt: '¿Qué título le dieron los peruanos en el año 2000?', level: 2,
    options: ['El Peruano del Milenio', 'Rey del Pacífico', 'Almirante de Europa', 'Ninguno'], answer: 0,
    explain: 'En una votación de todo el país.' }),
  r({ id: 'gr_vg_4', concept: 'vida_grau', kind: 'opcion', prompt: 'Además de marino, ¿qué otro cargo tuvo Grau?', level: 3,
    options: ['Diputado por Paita, en el Congreso', 'Presidente del Perú', 'Alcalde de Lima', 'Obispo de Piura'], answer: 0,
    explain: 'Fue elegido diputado, y dejó el Congreso para volver al mar cuando empezó la guerra.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'arica_lm', field: 'historia', name: 'Arica en 1879', where: 'Hoy en Chile, junto a la frontera con el Perú',
    text: 'Un puerto peruano al pie del Morro, unido a Tacna por uno de los primeros ferrocarriles de Sudamérica (1856). El maremoto de 1868 lo arrasó; se reconstruyó con edificios de hierro traídos de Francia, como la iglesia de San Marcos y la Aduana. Chile la ocupó en 1880, y por el Tratado de 1929 quedó en Chile.' },
  { id: 'angamos_lm', field: 'historia', name: 'Punta Angamos', where: 'Cerca de Mejillones, Chile',
    text: 'Una punta de roca en la costa del desierto. Ahí, el 8 de octubre de 1879, la escuadra chilena alcanzó al Huáscar y en el combate murieron Grau y varios de sus oficiales. Marinos de los dos países recuerdan cada año ese día con respeto.' },
];

// ----- Arica, 1879: el mar al oeste con el Huáscar fondeado y el muelle de tablas; la Aduana junto al muelle; la calle
// principal hacia el este, la plaza con la iglesia de hierro de San Marcos y su fuente; casonas; la estación del tren a
// Tacna al sureste y, al sur, el Morro, el cerro de roca que cae al mar -----
const arica: MapDef = {
  id: 'arica', name: 'Arica, 1879',
  rows: [
    '~~~~~~~~~~~mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    '~~~~~~~~~~~wss.ZZZZZ.,pp..ZZZZ.,.pp.,....,.m',
    '~~~~~~~~~~~wss.ZZZZZ..pp..ZZZZ.T,pp.ZZZZZ.,m',
    '~~~~~~~~~~~wss.ZZZZZ..pp..ZZZZ...pp.ZZZZZT.m',
    '~~~~~~~~~~~wss,....,T.pp,.ZZZZ...pp.ZZZZZ..m',
    '~~~~~~~~~~~wssZZZZZZ,.pp.,ZZZZ,..pp,....,..m',
    '~~~~~~~~~~~wssZZZZZZ.,pp..ZZZZ.,.pp.ZZZZZ,.m',
    '~~~~~~~~~~~wssZZZZZZ..pp...ZZ...,pp.ZZZZZ.,m',
    '~~~~~~~~~~~wssZZZZZZ..pp...ZZ....pp.ZZZZZ..m',
    '~~~~~~~~~~~wsspppppp..ppppppppppppp....,...m',
    '~~~~bbbbbbbbbspppppppppppppppppppppppppppppm',
    '~~~~bbbbbbbbbspppppppppppppppppppppppppppppm',
    '~~~~~~~~~~~wss...,....ppppppZpppppp..,....,m',
    '~~~~~~~~~~~wss.ZZZZZ..ppppppppppppp.ZZZZZ..m',
    '~~~~~~~~~~~wss,ZZZZZ..ppppppppppppp.ZZZZZ..m',
    '~~~~~~~~~~~wss.ZZZZZ,.pp.,....,..pp,ZZZZZ..m',
    '~~~~~~~~~~~wssppppppppppZZZZZ..,.pp.,....,.m',
    '~~~~~~~~~~~wss...,....ppZZZZZ.T.,pp..,....,m',
    '~~~~~~~~~~~wss....,...ppZZZZZ....ppZZZZZZ..m',
    '~~~~~~~~~~~wss,....,..pp,....,...ppZZZZZZ..m',
    '~~~~~~~~~~~wss.,....,.pp.,....,..ppZZZZZZ..m',
    '~~~~~~~~~~~wss.mmm...,....T....,...ppppppp.m',
    '~~~~~~~~~~~wmmmmmmmmm.,....,....,....,....,m',
    '~~~~~~~~~~~mmmmmmmmmmm.,....,....,....,....m',
    '~~~~~~~~~~mmmmmmmmmmmmm.,....,....,....,..Tm',
    '~~~~~~~~~mmmmmmmmmmmmmmm.,....,....,....,..m',
    '~~~~~~~~~mmmmmmmmmmmmmmm..,....,....,..T.,.m',
    '~~~~~~~~~mmmmmmmmmmmmmmm...,....,....,....,m',
    '~~~~~~~~~mmmmmmmmmmmmmmm....,....,....,....m',
    '~~~~~~~~~~~mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm',
  ],
  spawn: [41, 10],
  structures: [
    { kind: 'huascar', x: 2, z: 13, w: 7, d: 2 },
    { kind: 'aduana', x: 14, z: 5, w: 6, d: 4 },
    { kind: 'iglesia_hierro', x: 26, z: 1, w: 4, d: 6, color: '#e8e0d0' },
    { kind: 'fuente_piedra', x: 28, z: 12, w: 1, d: 1 },
    { kind: 'casona_colonial', x: 15, z: 1, w: 5, d: 3, color: '#e8c8a0' },
    { kind: 'casona_colonial', x: 36, z: 2, w: 5, d: 3, color: '#c8d8e8' },
    { kind: 'casona_colonial', x: 36, z: 6, w: 5, d: 3, color: '#e8b8a0' },
    { kind: 'casona_colonial', x: 15, z: 13, w: 5, d: 3, color: '#d8e0c0' },
    { kind: 'casona_colonial', x: 24, z: 16, w: 5, d: 3, color: '#f0d8b0' },
    { kind: 'casona_colonial', x: 36, z: 13, w: 5, d: 3, color: '#e0c8d8' },
    { kind: 'estacion', x: 35, z: 18, w: 6, d: 3 },
    { kind: 'farol', x: 21, z: 12, w: 1, d: 1 },
    { kind: 'farol', x: 32, z: 9, w: 1, d: 1 },
    { kind: 'farol', x: 24, z: 15, w: 1, d: 1 },
    { kind: 'farol', x: 14, z: 12, w: 1, d: 1 },
  ],
  theme: {
    sky: '#a8c8e0', fog: '#d8dce0', fogDensity: 0.012, ambient: '#d8c8b0', sun: '#fff0d8',
    tiles: { '.': '#c8b088', ',': '#b8a078', p: '#a89880', s: '#e0cca0', w: '#5a9ac0', '~': '#2a6a9a', b: '#8a6a42', m: '#9a7a5a' },
    props: { tree: '#4a7a4a', trunk: '#6a5a4a', rock: '#8a7a68', building: '#e0d0b8', roof: '#7a5a42' },
  },
  places: [
    { id: 'muelle', name: 'El muelle', text: 'Un muelle de tablas sobre pilotes. Desde la punta se ve el Huáscar, bajo y oscuro, con su torre redonda.', x: 8, z: 10, r: 4 },
    { id: 'plaza_arica', name: 'La plaza de Arica', text: 'Frente a la iglesia de San Marcos, de hierro, hecha en Francia y armada aquí pieza por pieza.', x: 28, z: 11, r: 4 },
    { id: 'morro', name: 'El Morro', text: 'Un cerro de roca que cae a pico sobre el mar. Desde arriba, los vigías miran el horizonte buscando humo.', x: 16, z: 24, r: 5 },
    { id: 'estacion_tacna', name: 'La estación del tren a Tacna', text: 'Uno de los primeros ferrocarriles de Sudamérica: sesenta kilómetros por el desierto hasta Tacna.', x: 38, z: 20, r: 3 },
  ],
  wanderers: [
    { unit: 'pescador_arica', lines: ['En el 68 vino el maremoto: el mar se retiró, y después volvió todo de golpe. Un barco grande quedó varado en la arena, lejos de la orilla.', 'El Huáscar entra y sale de noche, con las luces apagadas. Ni se oye.', 'Desde que bajó esa luz morada, las brújulas de los botes giran solas. Ni los pescadores sabemos ya dónde está el norte.'] },
    { unit: 'vendedora_arica', lines: ['¡Aceitunas de Azapa, guayabas, camotes! El comandante Grau compra fruta para la tripulación.', 'Dicen que la iglesia la hizo un francés, el mismo de una torre muy alta en París. ¡Toda de hierro!', 'Mi hermano trabaja en el tren a Tacna. Ahora lleva soldados y pólvora en vez de algodón.'] },
    { unit: 'grumete_huascar', lines: ['Me enseñaron a echar la corredera: se tira la tabla al agua y se cuentan los nudos del cordel que pasan mientras cae la arena del reloj.', 'Estribor es la derecha, babor la izquierda. Para acordarme: babor y baja tienen b.', 'En Iquique vi al comandante mandar a salvar a los chilenos que se ahogaban. Nadie a bordo dijo nada; todos bajamos a ayudar.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_aguirre', x: 21, z: 11, unit: 'elias_aguirre', facing: -Math.PI / 2,
      talks: [
        { if: { notFlag: 'aguirre_hablo' }, lines: [
          { who: 'elias_aguirre', text: 'Alto. ¿Viene a ver al comandante? Está en la punta del muelle, mirando el buque. Zarpamos en unos días.' },
          { who: 'elias_aguirre', text: 'Hace cinco meses que el Huáscar no descansa: carbón, reparaciones, salir de noche, volver de noche. La gente está cansada, pero nadie se queja.' },
          { who: 'elias_aguirre', text: 'Y ahora esa luz morada. Las brújulas se volvieron locas, y anoche alguien vio en la bruma a un comandante igual al nuestro, pero con los ojos encendidos. Vaya con él.' },
        ], actions: [{ codex: 'lugar:arica_lm' }, { flag: 'aguirre_hablo' }] },
        { if: { flag: 'grau_final' }, lines: [{ who: 'elias_aguirre', text: 'El comandante está tranquilo otra vez. Pase lo que pase en el mar, lo seguiremos.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'elias_aguirre', text: 'Tome agua y siéntese a la sombra. El sol de Arica no perdona.' }], actions: [{ heal: true }, { toast: 'Elías Aguirre te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_grau', x: 6, z: 11, unit: 'grau_1879', facing: Math.PI,
      talks: [
        { if: { notFlag: 'grau_hablo' }, lines: [
          { who: 'grau_1879', text: 'Buenas tardes. Mírelo: el Huáscar. Bajo, feo, de hierro, y el mejor buque del Pacífico. Lo conozco como a mis hijos.' },
          { who: 'grau_1879', text: 'Llevamos meses en el mar. En Iquique perdimos la Independencia, y en Iquique murió un marino valiente, Arturo Prat. Mandé sacar del agua a sus hombres: en el mar, el que se hunde ya no es enemigo.' },
          { who: 'yo', text: '¿Y la sombra que vieron en la bruma?' },
          { who: 'grau_1879', text: 'Es mía. La Entropía la hizo con lo peor de una guerra: se quedó con la pelea y tiró la nobleza por la borda. Dice que no hay piedad para nadie en el mar.' },
          { who: 'grau_1879', text: 'Tome: así se navega sin ver la costa. Y ayúdeme con tres cosas: el buque, lo que significa ser caballero y por qué estamos en guerra. Hay que entenderlo todo antes de salir a buscarla.' },
        ], actions: [{ learn: 'carta_rumbo' }, { codex: 'concepto:rumbos' }, { codex: 'celebre:grau' }, { flag: 'grau_hablo' }, { toast: 'Nueva carta: Rumbo de estima (traza el rumbo)' }] },
        { if: { all: [{ flag: 'grau_libre' }, { notFlag: 'grau_final' }] }, lines: [
          { who: 'grau_1879', text: 'Mi sombra se calmó. Tenía razón en una cosa: el deber se cumple hasta el final. Pero se le olvidó la otra mitad.' },
          { who: 'grau_1879', text: 'Se puede pelear sin perder la nobleza. Recuérdelo, en el mar y en tierra.' },
          { who: 'grau_1879', text: 'Llévese esta copia de la carta que le escribí a la señora Carvajal. Y unos chumbeques de mi tierra, para el camino.' },
        ], actions: [{ give: 'carta_grau' }, { give: 'chumbeque', qty: 2 }, { codex: 'concepto:vida_grau' }, { codex: 'lugar:angamos_lm' }, { flag: 'grau_final' }] },
        { if: { all: [{ flagsCount: ['exp_huascar', 'exp_caballero', 'exp_guerra'], min: 3 }, { notFlag: 'exp_carta' }] }, lines: [
          { who: 'grau_1879', text: 'Bien. Ahora la carta náutica: está en la mesa frente a la Aduana, y Ferré la dejó a medio hacer. Mi sombra se fue hacia el sur, a Punta Angamos. Para llegar hay que saber cuánto se avanza y hacia dónde.' },
        ] },
        { if: { flag: 'exp_carta' }, lines: [{ who: 'grau_1879', text: 'Zarpe desde la punta del muelle. Si mi sombra levanta el mar, no pierda el rumbo. Y cuando vea al Huáscar, apártese de su proa.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'grau_1879', text: 'Descanse. Un marino cansado ve mal el horizonte.' }], actions: [{ heal: true }, { toast: 'Grau te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_ferre', x: 18, z: 11, unit: 'diego_ferre', facing: 0,
      talks: [
        { if: { notFlag: 'tr_ferre' }, lines: [
          { who: 'diego_ferre', text: 'Soy el ayudante del comandante: llevo sus órdenes y sus cartas. Las de amor a su esposa también, pero esas no las leo.' },
          { who: 'diego_ferre', text: 'La carta náutica está en la mesa. Cuando la Entropía la toque, se desordena: los rumbos, las millas, todo. Hay que volver a calcular.' },
        ], actions: [{ flag: 'tr_ferre' }] },
        { lines: [{ who: 'diego_ferre', text: 'Nudos por horas, millas. Millas entre nudos, horas. No hay más secreto.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_huascar', x: 10, z: 10, model: 'sign',
      talks: [
        { if: { notFlag: 'exp_huascar' }, lines: [{ who: 'narrador', text: 'Desde la punta del muelle se ve el Huáscar de cerca: el casco de hierro casi a ras del agua, la torre redonda con sus dos cañones, la torre de mando, la chimenea y los dos palos.' }],
          actions: [{ reto: { concepts: ['huascar'], count: 2, pass: 2, title: 'El Huáscar' }, onPass: [{ flag: 'exp_huascar' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'Una ola moja la cubierta. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Hierro, vapor y una torre que gira.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_caballero', x: 25, z: 12, model: 'sign',
      talks: [
        { if: { notFlag: 'exp_caballero' }, lines: [{ who: 'narrador', text: 'En la plaza, un periódico de Lima pegado en un poste copia una carta: «Dignísima señora…». Abajo, la firma de Miguel Grau.' }],
          actions: [{ reto: { concepts: ['caballero'], count: 2, pass: 2, title: 'El caballero' }, onPass: [{ flag: 'exp_caballero' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'El viento se lleva el periódico. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Nobleza en medio de una guerra.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_guerra', x: 37, z: 17, model: 'sign',
      talks: [
        { if: { notFlag: 'exp_guerra' }, lines: [{ who: 'narrador', text: 'En la estación hay sacos de salitre esperando el tren, y un mapa del desierto con tres países y una línea que cambió de lugar.' }],
          actions: [{ reto: { concepts: ['guerra_pacifico'], count: 2, pass: 2, title: 'La guerra' }, onPass: [{ flag: 'exp_guerra' }, { toast: '¡Prueba lista!' }], onFail: [{ toast: 'El tren pita y te distrae. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Un abono blanco del desierto, y tres países enfrentados.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_carta', x: 17, z: 9, model: 'altar',
      talks: [
        { if: { all: [{ flagsCount: ['exp_huascar', 'exp_caballero', 'exp_guerra'], min: 3 }, { notFlag: 'exp_carta' }] },
          lines: [{ who: 'narrador', text: 'La mesa de Ferré: la carta náutica de la costa sur, un compás de puntas, una regla, la corredera enrollada y un reloj de arena. Todo revuelto.' }],
          actions: [{ minijuego: { tipo: 'navegacion', concepts: ['velocidad_mar', 'rumbos'], title: 'La carta náutica de Ferré' },
            onWin: [{ flag: 'exp_carta' }, { give: 'chumbeque' }, { toast: '¡Carta lista! Ya puedes zarpar desde el muelle' }], onLose: [{ toast: 'Nudos por horas, millas; estribor es la derecha. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_carta' }, lines: [{ who: 'narrador', text: 'La carta náutica, en orden. ¿Trazar otra singladura?' }],
          actions: [{ minijuego: { tipo: 'navegacion', concepts: ['velocidad_mar', 'rumbos'], title: 'Otra singladura' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Una carta náutica, un compás y una regla. Grau quiere primero sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_morro', x: 12, z: 21, items: [{ id: 'chumbeque', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_morro' },
    { kind: 'chest', id: 'cofre_casonas_arica', x: 42, z: 1, items: [{ id: 'chumbeque' }], coins: 20 },
    { kind: 'enemy', id: 'brujulas_plaza', x: 18, z: 19, group: ['brujula_loca', 'brujula_loca'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'catalejos_calle', x: 31, z: 5, group: ['catalejo_vigia', 'catalejo_vigia', 'catalejo_vigia'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_estacion', x: 29, z: 20, group: ['brujula_loca', 'catalejo_vigia'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_desierto', x: 39, z: 25, group: ['catalejo_vigia', 'brujula_loca', 'catalejo_vigia'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_pie_morro', x: 29, z: 25, group: ['brujula_loca', 'catalejo_vigia', 'brujula_loca'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'zarpar_angamos', x: 4, z: 10, zone: 'angamos', to: [10, 17], label: 'Zarpar hacia Punta Angamos',
      lockedUnless: { flag: 'exp_carta' }, locked: 'Sin la carta náutica, el buque se perdería. Grau dijo que primero la arreglaras.',
    },
    { kind: 'exit', id: 'salida_archivo_gr', x: 42, z: 10, field: 'archivo', zone: 'vestibulo', to: [27, 13], label: 'Volver al Archivo' },
  ],
};

// ----- Frente a Punta Angamos (arena): la costa del desierto al amanecer, con rocas, el mar al oeste y los cerros
// pelados al este -----
const angamos: MapDef = {
  id: 'angamos', name: 'Frente a Punta Angamos', music: 'combate',
  rows: [
    '~~~~mmmmmmmmmmmmmmmmm',
    '~~~~ws...,...,...,.mm',
    '~~~~ws,...,...,...,mm',
    '~~~~ws.r...,...,...,m',
    '~~~~ws..,...,...,..mm',
    '~~~~ws...,...,.r.,.mm',
    '~~~~ws,...,...,...,.m',
    '~~~~ws.,...,...,...mm',
    '~~~~ws..,...,...,..mm',
    '~~~~ws...,...,...,..m',
    '~~~~ws,...,...,..r,mm',
    '~~~~ws.,...,...,...mm',
    '~~~~ws..,.p.,...,...m',
    '~~~~ws...,p..,...,.mm',
    '~~~~ws,...p..r,...,mm',
    '~~~~ws.,..p,...,...,m',
    '~~~~ws..r.p.,...,..mm',
    '~~~~ws...,p..,...,.mm',
    '~~~~ws,...p...,...,.m',
    '~~~~ws.,..p,...,...mm',
    '~~~~mmmmmmmmmmmmmmmmm',
  ],
  spawn: [10, 17],
  theme: {
    sky: '#d8b8a8', fog: '#e0d0c8', fogDensity: 0.016, ambient: '#d0c0b8', sun: '#ffd0a0',
    tiles: { '.': '#c8a878', ',': '#b89868', r: '#8a7a6a', p: '#a89070', s: '#e0cca0', w: '#5a9ac0', '~': '#2a6a9a', m: '#8a6a52' },
    props: { tree: '#5a6a3a', trunk: '#5a4a3a', rock: '#7a6a5a', building: '#a89878', roof: '#6a5a4a' },
  },
  places: [{ id: 'punta_angamos', name: 'Punta Angamos', text: 'La costa pelada del desierto, el mar gris del amanecer y el humo de unos buques en el horizonte.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_grau', x: 10, z: 8, group: ['eco_grau_1879'], level: 5, boss: true,
      intro: [
        { who: 'eco_grau_1879', text: 'Llegó. ¿Viene a pedir que bajemos los botes? Aquí no se rescata a nadie. En el mar, el que se hunde, se hunde. Sin piedad para nadie.' },
        { who: 'yo', text: 'Grau rescató a los náufragos de la Esmeralda. Y le escribió a la viuda de Prat. Eso es lo que lo hace grande.' },
        { who: 'eco_grau_1879', text: 'La nobleza no gana combates…' },
        { who: 'grau_1879', text: '(Desde el bote) ¡Si levanta el mar, no pierda el rumbo! ¡Y cuando aparezca el Huáscar, apártese de la proa!' },
      ],
      onWin: [{ flag: 'grau_libre' }, { celebre: 'grau' }, { fichas: 2 }, { toast: '¡El eco se calma: Grau queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_grau_libre', x: 10, z: 11, unit: 'c_grau', if: { flag: 'grau_libre' },
      talks: [
        { if: { notFlag: 'grau_libre_hablo' }, lines: [
          { who: 'c_grau', text: 'Gracias. La Entropía quería que del Huáscar se recordara solo el ruido de los cañones.' },
          { who: 'c_grau', text: 'Se puede pelear sin perder la nobleza. Recuérdalo.' },
          { who: 'c_grau', text: 'Hay más luces en el Archivo. Ve con buen rumbo.' },
        ], actions: [{ flag: 'grau_libre_hablo' }] },
        { lines: [{ who: 'c_grau', text: 'El deber se cumple hasta el final.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_angamos', x: 10, z: 19, zone: 'arica', to: [5, 10], label: 'Volver a Arica', lockedUnless: { flag: 'grau_libre' }, locked: 'Una niebla espesa, la camanchaca, tapa el mar: no te deja volver.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'historia_grau', name: 'Historia: la nobleza en el mar', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz azul acero hacia Arica, 1879', done: { flag: 'zona:arica' }, target: 'portal_grau', zone: 'vestibulo' },
      { text: 'Habla con Elías Aguirre en la calle del muelle', done: { flag: 'aguirre_hablo' }, target: 'npc_aguirre', zone: 'arica' },
      { text: 'Encuentra a Miguel Grau en la punta del muelle', done: { flag: 'grau_hablo' }, target: 'npc_grau', zone: 'arica' },
      { text: 'Haz las tres pruebas: el Huáscar, el caballero y la guerra', done: { flagsCount: ['exp_huascar', 'exp_caballero', 'exp_guerra'], min: 3 } },
      { text: 'Arregla la carta náutica en la mesa de Ferré', done: { flag: 'exp_carta' }, target: 'mesa_carta', zone: 'arica' },
      { text: 'Vence al eco de Grau frente a Punta Angamos', done: { flag: 'grau_libre' }, target: 'zarpar_angamos', zone: 'arica' },
      { text: 'Habla con Grau, ya libre', done: { flag: 'grau_libre_hablo' }, target: 'npc_grau_libre', zone: 'angamos' },
      { text: 'Vuelve con Grau al muelle de Arica', done: { flag: 'grau_final' }, target: 'npc_grau', zone: 'arica' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_grau' }, { toast: 'Época completa: Arica, 1879. Miguel Grau se une a tus célebres.' }],
  },
  {
    id: 'pie_morro', name: 'Al pie del Morro', startIf: { flag: 'aguirre_hablo' },
    steps: [{ text: 'Busca el cofre escondido en la playa, al pie del Morro', done: { flag: 'secreto_morro' } }],
    reward: [{ coins: 20 }],
  },
];

export const GRAU = { units, abilities, items, maps: [arica, angamos], concepts, challenges, celebrities: [], landmarks, quests };
