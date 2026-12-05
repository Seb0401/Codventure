// Ciencia, época 3: las Galápagos, 1835. El Beagle del capitán FitzRoy lleva cuatro años trazando las costas de
// Sudamérica (pasó por el Callao) y fondea en las islas. A bordo va Charles Darwin, de 26 años, naturalista del viaje.
// En cinco semanas junta pinzones, cucuves y plantas, y escucha que en cada isla las tortugas son distintas. Años
// después, eso lo lleva a la selección natural. La Entropía soltó aquí al eco de Darwin: los pinzones nacen con el
// pico que no les sirve y las tortugas se pierden de isla. Hay que hacer tres observaciones, leer la isla en el
// comedero (minijuego del pico justo) y vencer al eco en el cráter de Santiago, donde se transforma en un pinzón
// quimera. Rigor: escolar con chispa.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Darwin)
  { id: 'pico_justo', name: 'Pico justo', icon: 'natura', field: 'ciencia', description: 'Un picotazo hecho a la medida: golpe fuerte a un solo enemigo. En el QTE, acierta a las semillas justas: no todo pico sirve para todo.', element: 'fisico', kind: 'attack', shape: 'single', range: 5, power: 8, cost: 3, cooldown: 2, fx: 'bolt', qte: 'blancos', color: '#a8c070', concept: 'adaptarse' },
  // Enemigos
  { id: 'picotazo', name: 'Picotazo', field: 'ciencia', description: 'Un pinzón que se lanza en picada.', element: 'fisico', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#8a5a32' },
  { id: 'embestida_lenta', name: 'Embestida lenta', field: 'ciencia', description: 'Doscientos kilos de tortuga, sin apuro: onda alrededor que frena.', element: 'fisico', kind: 'attack', shape: 'around', range: 0, area: 1.2, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#8a8478', status: [{ id: 'ralentizado', turns: 2, chance: 0.4 }] },
];

const items: ItemDef[] = [
  { id: 'libreta_beagle', name: 'Libreta del Beagle', field: 'ciencia', kind: 'reliquia', rarity: 'historico', color: '#5a7a3a', perks: { xp: 0.08, killHeal: 2 },
    description: 'La libreta de campo de Darwin, con la tapa gastada por el mar.',
    lore: 'Darwin anotaba todo en libretas de bolsillo: rocas, aves, el clima. Al principio no etiquetó sus pinzones por isla; fueron las colecciones de FitzRoy y de otros tripulantes, bien rotuladas, las que después mostraron que cada isla tenía los suyos.' },
  { id: 'galleta_marinera', name: 'Galleta marinera', field: 'ciencia', kind: 'consumible', description: 'Dura como piedra, pero aguanta meses en el barco. Recupera 25 de vida.', heal: 25, color: '#d8c090' },
];

const DARWIN_MODEL: UnitDef['model'] = { skin: '#f0d0b8', body: '#3a4a3a', legs: '#c8b898', accent: '#e8e4dc', hair: { style: 'sidepart', color: '#7a5a3a' }, top: 'coat', accessories: ['sideburns'], accessoryColor: '#7a5a3a', mouth: 'smile', brow: 'thick', gear: { main: { shape: 'book', color: '#5a7a3a' } } };

const units: UnitDef[] = [
  {
    id: 'darwin_joven', name: 'Charles Darwin', title: 'Naturalista del Beagle, 26 años', field: 'ciencia',
    model: DARWIN_MODEL,
    stats: { hp: 30, atk: 5, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'fisico', abilities: [],
    bio: 'Iba a ser pastor de iglesia, pero prefería juntar escarabajos. Lleva cuatro años de viaje y se marea en cada ola.',
  },
  {
    id: 'fitzroy', name: 'Robert FitzRoy', title: 'Capitán del Beagle, 30 años', field: 'ciencia',
    model: { skin: '#f0d0b8', body: '#1e2a4a', legs: '#e8e4dc', accent: '#e8c040', hair: { style: 'sidepart', color: '#2a2220' }, top: 'uniform', accessories: ['sideburns', 'bicorne'], accessoryColor: '#1a1a22', mouth: 'serious', brow: 'thick' },
    stats: { hp: 26, atk: 5, def: 4, mov: 3, spd: 5, energy: 5 }, element: 'fisico', abilities: [],
    bio: 'Comanda el Beagle en un viaje de cinco años para trazar las costas de Sudamérica. Años después inventará los pronósticos del tiempo.',
  },
  {
    id: 'lawson', name: 'Vicegobernador Lawson', title: 'Cuida la colonia de Floreana', field: 'ciencia',
    model: { skin: '#e8c0a0', body: '#e8e0d0', legs: '#6a5a4a', accent: '#8a6a4a', hair: { style: 'receding', color: '#b8a890' }, top: 'vest', accessories: ['hat'], accessoryColor: '#d8c890', mouth: 'smile' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [], bio: 'Jura que, con ver el caparazón de una tortuga, sabe de qué isla viene.',
  },
  {
    id: 'marinero_beagle', name: 'Marinero del Beagle', title: 'Rema el bote', field: 'ciencia',
    model: { skin: '#d8a880', body: '#e8e4dc', legs: '#2a3a5a', accent: '#2a3a5a', hair: { style: 'messy', color: '#3a2a20' }, top: 'shirt', accessories: ['scarf'], accessoryColor: '#b83a32', mouth: 'smile' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [], bio: 'Lleva y trae a Darwin en el bote, con sus cajas de piedras y pájaros muertos.',
  },
  {
    id: 'pinzon_revuelto', name: 'Pinzón revuelto', title: 'Nació con el pico equivocado', field: 'ciencia',
    model: { shape: 'monster', monster: 'pinzon', body: '#4a3a2a', skin: '#8a7058', accent: '#d8c0a0', eyes: '#c23cff', scale: 0.85 },
    stats: { hp: 14, atk: 7, def: 1, mov: 4, spd: 7, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { fisico: 1.3, logica: 1.1 }, abilities: ['picotazo'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'galleta_marinera', chance: 0.2 }],
    bio: 'Un pinzón con el pico grueso en una isla sin semillas duras. Tiene hambre y está de mal humor.',
    lesson: 'Cada pinzón de las Galápagos tiene el pico que le sirve para su comida: grueso para romper semillas duras, fino para atrapar insectos, largo para las flores del cactus. Con el pico equivocado, pasa hambre y deja menos crías.',
  },
  {
    id: 'tortuga_perdida', name: 'Tortuga perdida', title: 'No sabe de qué isla es', field: 'ciencia',
    model: { shape: 'monster', monster: 'tortuga', body: '#5a5040', skin: '#8a8478', eyes: '#c23cff' },
    stats: { hp: 24, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { fisico: 0.7, logica: 1.4 }, abilities: ['embestida_lenta'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Una tortuga gigante que la estática dejó en la isla que no es la suya. Su caparazón no encaja con la comida de aquí.',
    lesson: 'Las tortugas de cada isla tienen caparazones distintos. Donde la comida está baja, el caparazón es redondo; donde hay que estirar el cuello para alcanzar los cactus, el borde de adelante se levanta como una silla de montar.',
  },
  {
    id: 'eco_darwin_1835', name: 'El eco de Darwin', title: 'Solo los míos se adaptan', field: 'ciencia',
    model: { ...DARWIN_MODEL, mouth: 'serious', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'book', color: '#3a2a4a' } }, scale: 1.15 },
    stats: { hp: 76, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['pinzon', 'picotazo', 'embestida_lenta'],
    special: { name: 'El árbol de la vida', shout: '¡Solo sobrevive quien yo elijo!', color: '#a8c070', every: 13, steps: [
      { kind: 'summon', ids: ['pinzon_revuelto'] }, { kind: 'zones', at: 0.4, pattern: 'lineas', power: 6, color: '#a8c070' } ] },
    boss: true, xp: 115, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El pinzón quimera', text: 'El eco se encoge y le brotan plumas, dos picos, un caparazón de tortuga y la cresta de una iguana: un animal hecho de pedazos.', minijuego: 'pico',
        arena: { sky: '#2a1a14', fog: '#3a2418', light: '#ffb86a' },
        model: { shape: 'monster', monster: 'quimera', body: '#4a3a2a', skin: '#8a7058', accent: '#d8c0a0', eyes: '#c23cff', scale: 1.9 },
        summon: ['pinzon_revuelto', 'pinzon_revuelto'] },
      { atHp: 0.3, name: 'La lucha por la vida', special: INVOCACIONES.darwin, text: 'El cráter tiembla y llueven semillas de todas las islas.', haste: 1.15,
        hazard: { name: 'Lluvia de semillas', every: 3.5, count: 3, power: 5, color: '#8a5a32' } },
    ],
    bio: 'La sombra que la Entropía hizo de Darwin. Cree que él decide quién se adapta.',
    lesson: 'La selección natural no tiene dueño ni plan: nadie elige quién sobrevive. Es el ambiente, generación tras generación, el que deja más crías a los que mejor le calzan.',
    exam: ['seleccion', 'adaptarse'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'especies', field: 'ciencia', name: 'Las especies', topic: 'darwin',
    summary: 'Una especie es un grupo de seres vivos que pueden tener crías juntos, y esas crías también pueden tener crías. Los perros son una especie; los gatos, otra. Darwin vio que en cada isla de las Galápagos había tortugas, cucuves y pinzones un poco distintos.',
    example: ['Un chihuahua y un gran danés son de la misma especie: pueden tener crías.', 'Un caballo y un burro tienen crías (la mula), pero la mula no puede tenerlas: son especies distintas.'] },
  { id: 'variacion', field: 'ciencia', name: 'La variación y la herencia', topic: 'darwin',
    summary: 'Dentro de una especie, nadie es igual: unos tienen el pico un poco más grueso, otros las patas un poco más largas. Muchas de esas diferencias se heredan: pasan de padres a hijos. Lo que se gana con el uso (un músculo entrenado) no se hereda.',
    example: ['En una camada de gatitos, cada uno tiene su color y su tamaño.', 'Tú te pareces a tu familia, pero no eres igual a nadie.'] },
  { id: 'adaptarse', field: 'ciencia', name: 'La adaptación', topic: 'darwin', ability: 'pico_justo',
    summary: 'Una adaptación es un rasgo que ayuda a vivir en un lugar: el pico grueso que rompe semillas duras, el caparazón de la tortuga, la iguana marina que nada para comer algas. Nadie decide adaptarse: los que nacen con el rasgo justo viven más y dejan más crías.',
    example: ['El oso polar es blanco: en la nieve, sus presas no lo ven.', 'Los cactus guardan agua y tienen espinas en vez de hojas: así pierden menos agua.'] },
  { id: 'seleccion', field: 'ciencia', name: 'La selección natural', topic: 'darwin',
    summary: 'Nacen más crías de las que pueden sobrevivir, y todas son un poco distintas. Las que tienen rasgos que les sirven en su ambiente sobreviven más y tienen más crías, que heredan esos rasgos. Generación tras generación, la especie cambia. Si el ambiente cambia (una sequía), cambia también qué rasgo sirve.',
    example: ['En la sequía de 1977, en una isla de las Galápagos sobrevivieron más los pinzones de pico grueso, y sus crías nacieron con el pico más grueso.', 'Las bacterias que resisten un antibiótico sobreviven y se multiplican: por eso hay que tomarlo completo.'] },
  { id: 'ancestro_comun', field: 'ciencia', name: 'El antepasado común', topic: 'darwin',
    summary: 'Si las especies cambian poco a poco, las parecidas vienen de un mismo antepasado, como las ramas de un árbol salen del mismo tronco. Los pinzones de las Galápagos descienden de unos pocos que llegaron del continente. Los fósiles muestran a antepasados que ya no existen.',
    example: ['Los pinzones de todas las islas vienen de unos pocos que llegaron hace millones de años.', 'El megaterio, un perezoso gigante fósil, se parece a los perezosos de hoy.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'ciencia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // Las especies
  r({ id: 'dw_es_1', concept: 'especies', kind: 'opcion', prompt: '¿Qué es una especie?',
    options: ['Un grupo de seres vivos que pueden tener crías juntos, y esas crías también', 'Todos los animales de un mismo color', 'Los animales de una misma isla', 'Los seres vivos del mismo tamaño'], answer: 0,
    explain: 'Si pueden tener crías juntos y esas crías también pueden tenerlas, son de la misma especie, aunque se vean muy distintos.' }),
  r({ id: 'dw_es_2', concept: 'especies', kind: 'vf', prompt: 'Un chihuahua y un gran danés son de la misma especie.', answer: true,
    explain: 'Verdadero: todos los perros son una sola especie. Las razas son variaciones que la gente fue eligiendo.' }),
  r({ id: 'dw_es_3', concept: 'especies', kind: 'opcion', prompt: 'El vicegobernador de Floreana le contó a Darwin algo sobre las tortugas. ¿Qué?',
    options: ['Que sabía de qué isla venía cada una por la forma de su caparazón', 'Que las tortugas nadaban de isla en isla cada noche', 'Que todas eran iguales', 'Que habían llegado en barco'], answer: 0,
    explain: 'Darwin no le hizo mucho caso en ese momento. Años después entendió que era clave: cada isla tenía su propia forma de tortuga.' }),
  // La variación
  r({ id: 'dw_va_1', concept: 'variacion', kind: 'vf', prompt: 'Entre los individuos de una especie siempre hay diferencias, aunque sean pequeñas.', answer: true,
    explain: 'Verdadero: es la variación. Sin ella, la selección natural no tendría nada que elegir.' }),
  r({ id: 'dw_va_2', concept: 'variacion', kind: 'opcion', prompt: 'Un pinzón nace con el pico un poco más grueso que sus hermanos. Sus crías…',
    options: ['Pueden heredar ese pico más grueso', 'Nacen sin pico', 'Siempre tendrán el pico fino', 'Eligen qué pico tener'], answer: 0,
    explain: 'Muchas diferencias con las que naces se heredan. Por eso, si ese pico le sirve, con el tiempo habrá más pinzones así.' }),
  r({ id: 'dw_va_3', concept: 'variacion', kind: 'vf', prompt: 'Si una jirafa estira el cuello toda su vida, sus crías nacen con el cuello más largo.', answer: false, level: 2,
    explain: 'Falso: lo que se gana con el uso no se hereda (era la idea de Lamarck). Se heredan las diferencias con que se nace: las jirafas de cuello más largo comían más y dejaban más crías.' }),
  // La adaptación
  r({ id: 'dw_ad_1', concept: 'adaptarse', kind: 'opcion', prompt: '¿Para qué le sirve a un pinzón el pico grueso?',
    options: ['Para romper semillas duras', 'Para nadar', 'Para pescar', 'Para cantar más fuerte'], answer: 0,
    explain: 'Funciona como un cascanueces. El pico fino, en cambio, sirve para atrapar insectos.' }),
  r({ id: 'dw_ad_2', concept: 'adaptarse', kind: 'opcion', prompt: 'Las iguanas marinas de las Galápagos son las únicas iguanas del mundo que…',
    options: ['Se meten al mar a comer algas', 'Vuelan', 'Viven en la nieve', 'Comen piedras'], answer: 0,
    explain: 'Nadan y bucean para comer algas, y estornudan la sal que les sobra. Darwin las llamó «diablillos de la oscuridad».' }),
  r({ id: 'dw_ad_3', concept: 'adaptarse', kind: 'vf', prompt: 'Una adaptación es algo que el animal decide cambiar cuando lo necesita.', answer: false,
    explain: 'Falso: nadie decide adaptarse. Los que nacen con el rasgo justo sobreviven más y lo pasan a sus crías.' }),
  // La selección natural
  r({ id: 'dw_se_1', concept: 'seleccion', kind: 'opcion', prompt: '¿Qué es la selección natural?',
    options: ['Los que tienen rasgos que les sirven en su ambiente sobreviven más y dejan más crías', 'Los más fuertes siempre ganan', 'Los animales cambian porque quieren', 'Alguien elige qué animales viven'], answer: 0,
    explain: 'No gana el más fuerte, sino el que mejor calza con su ambiente. Y si el ambiente cambia, cambia quién calza mejor.' }),
  r({ id: 'dw_se_2', concept: 'seleccion', kind: 'ordenar', prompt: 'Ordena cómo funciona la selección natural.',
    steps: ['Nacen más crías de las que pueden sobrevivir', 'Las crías son un poco distintas entre sí', 'Las que tienen el rasgo justo sobreviven y tienen crías', 'Sus crías heredan ese rasgo', 'Con muchas generaciones, la especie cambia'],
    explain: 'Sobran crías, hay variación, el ambiente «elige» y la herencia guarda lo elegido. Repetido muchas veces, cambia la especie.' }),
  r({ id: 'dw_se_3', concept: 'seleccion', kind: 'vf', prompt: 'La selección natural tiene un plan: busca hacer animales perfectos.', answer: false,
    explain: 'Falso: no tiene plan ni meta. Solo quedan más de los que mejor calzan con el ambiente de ese momento.' }),
  r({ id: 'dw_se_4', concept: 'seleccion', kind: 'opcion', prompt: 'En la sequía de 1977, en una isla de las Galápagos, ¿qué pinzones sobrevivieron más?', level: 2,
    options: ['Los de pico más grueso, que rompían las semillas duras que quedaban', 'Los de pico más fino', 'Los más chicos', 'Los que volaron más lejos'], answer: 0,
    explain: 'Lo midieron Peter y Rosemary Grant, pinzón por pinzón. Al año siguiente, las crías nacieron con el pico más grueso: la evolución se vio en vivo.' }),
  // El pico justo (minijuego)
  r({ id: 'dw_pi_1', concept: 'seleccion', kind: 'pico', prompt: 'Llega la sequía a la isla. Mira qué comida queda y marca quién sobrevive.',
    pico: { isla: 'Santiago', start: { grueso: 4, mediano: 4, fino: 4 }, gens: [
      { food: ['semillas_duras'], text: 'Una sequía: las plantas chicas se secan y solo quedan semillas duras.' },
      { food: ['semillas_duras'], text: 'La sequía sigue un año más.' }] },
    explain: 'Con solo semillas duras, el pico grueso es el justo: esos pinzones comen, tienen crías y se multiplican. Así pasó de verdad en 1977.' }),
  r({ id: 'dw_pi_2', concept: 'seleccion', kind: 'pico', prompt: 'Llueve mucho y la isla se llena de bichos. Después florecen los cactus.',
    pico: { isla: 'Floreana', start: { mediano: 4, fino: 4, largo: 2 }, gens: [
      { food: ['insectos'], text: 'Lluvias fuertes: hay insectos por todas partes.' },
      { food: ['insectos', 'flores_cactus'], text: 'Siguen los insectos y además florecen los cactus.' }] },
    explain: 'Cuando hay dos comidas, pueden sobrevivir dos tipos de pico. Cada uno ocupa su propio «trabajo» en la isla.' }),
  r({ id: 'dw_pi_3', concept: 'seleccion', kind: 'pico', prompt: 'Primero una sequía y después vuelven las lluvias. Atento: lo que servía puede dejar de servir.', level: 2,
    pico: { isla: 'San Cristóbal', start: { grueso: 4, mediano: 4 }, gens: [
      { food: ['semillas_duras'], text: 'Sequía: solo semillas duras.' },
      { food: ['semillas_chicas'], text: 'Vuelven las lluvias: crecen plantas chicas llenas de semillas chicas.' },
      { food: ['semillas_chicas'], text: 'Otro año de lluvias.' }] },
    explain: 'El rasgo «justo» depende del ambiente. Cuando el ambiente cambia, la selección cambia de dirección: los Grant también lo vieron después de las lluvias de 1983.' }),
  r({ id: 'dw_pi_4', concept: 'seleccion', kind: 'pico', prompt: 'Temporada de cactus en la isla.', level: 2,
    pico: { isla: 'Santiago', start: { fino: 4, largo: 4, grueso: 2 }, gens: [
      { food: ['flores_cactus'], text: 'Los cactus están llenos de flores.' },
      { food: ['flores_cactus', 'semillas_duras'], text: 'Las flores se vuelven frutos con semillas duras.' }] },
    explain: 'El pico largo llega al fondo de las flores; cuando aparecen los frutos, también le sirve al pico grueso.' }),
  r({ id: 'dw_pi_5', concept: 'seleccion', kind: 'pico', prompt: 'Tres años muy distintos seguidos. Lee bien cada uno.', level: 3,
    pico: { isla: 'Floreana', start: { grueso: 4, mediano: 4, fino: 4, largo: 4 }, gens: [
      { food: ['insectos', 'semillas_chicas'], text: 'Primavera húmeda: insectos y semillas chicas.' },
      { food: ['semillas_duras'], text: 'Una sequía fuerte: solo semillas duras.' },
      { food: ['flores_cactus'], text: 'Lo único que sigue vivo son los cactus, con sus flores.' }] },
    explain: 'Cada año «gana» un pico distinto. Por eso una población con variedad aguanta mejor los cambios: siempre hay alguien con el rasgo justo.' }),
  r({ id: 'dw_pi_6', concept: 'seleccion', kind: 'pico', prompt: 'Una plaga se come a los insectos de la isla.',
    pico: { isla: 'San Cristóbal', start: { grueso: 2, fino: 6 }, gens: [
      { food: ['semillas_duras'], text: 'Sin insectos, solo quedan semillas duras.' },
      { food: ['semillas_duras'], text: 'Los insectos no vuelven.' }] },
    explain: 'Aunque al principio había más pinzones de pico fino, sin insectos pasan hambre. Ser muchos no basta: hay que calzar con el ambiente.' }),
  // El antepasado común
  r({ id: 'dw_an_1', concept: 'ancestro_comun', kind: 'vf', prompt: 'Los pinzones de las distintas islas descienden de unos pocos pinzones que llegaron del continente.', answer: true,
    explain: 'Verdadero: llegaron, se repartieron por las islas y, con el tiempo, cada grupo se adaptó a su comida hasta volverse especies distintas.' }),
  r({ id: 'dw_an_2', concept: 'ancestro_comun', kind: 'opcion', prompt: 'Darwin dibujó en su cuaderno un árbol con ramas, y arriba escribió «Creo». ¿Qué quería mostrar?',
    options: ['Que las especies vienen de antepasados comunes, como ramas de un mismo tronco', 'Un árbol de su jardín', 'El mapa de las islas', 'El camino del Beagle'], answer: 0,
    explain: 'Lo dibujó en 1837, al volver del viaje. Es el primer «árbol de la vida»: las especies de hoy son las puntas de las ramas.' }),
  r({ id: 'dw_an_3', concept: 'ancestro_comun', kind: 'opcion', prompt: 'Antes de llegar a las Galápagos, ¿qué desenterró Darwin en Argentina?', level: 2,
    options: ['Fósiles de animales gigantes parecidos a los de hoy, como el megaterio', 'Oro', 'Dinosaurios vivos', 'Una ciudad perdida'], answer: 0,
    explain: 'El megaterio era un perezoso del tamaño de un elefante. Que se pareciera a los perezosos de hoy le hizo pensar que las especies cambian con el tiempo.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'galapagos', field: 'ciencia', name: 'Las islas Galápagos', where: 'Ecuador, 1835',
    text: 'Islas volcánicas en medio del Pacífico, a unos mil kilómetros de la costa. El Beagle pasó cinco semanas aquí. En cada isla viven tortugas, cucuves y pinzones un poco distintos: la pista que llevó a Darwin a la selección natural.' },
];

// ----- Las Galápagos: San Cristóbal (oeste, donde fondea el Beagle), Floreana (centro) y Santiago (este, el volcán) -----
const galapagos: MapDef = {
  id: 'galapagos', name: 'Galápagos, 1835',
  rows: [
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~ss~~~~~~~~~~~~~~~~~~~~~~~~~~~~s~~~~~~~~',
    '~~~~~~sssss~~s~~~~~~~~~~~~~~~~~~~~~~~~ssmmm~~~~~',
    '~~~~~ssss.ssss~~~~~~~~~~~~~~~~~~~~~ssssmmmmm~~~~',
    '~~~~ssss..s..s~~~~~~~~~s~~~~~~~~~~ssss.mrrrm~~~~',
    '~~~~sssX..,.rsss~~~~~~ss~sss~~~~~~sss....r.sss~~',
    '~~~sss..X..,Tsss~~~~~sssssss~s~~~sssr...,r.sss~~',
    '~~~ss,..X,,.rrrs~~s~s.,rrT.sss~~~ssXr.,..r.rrs~~',
    '~~sssT.......r.s~~ss,,..T.,X.s~~sss....X....rss~',
    '~~ss...........sssss..T.....Xsssss....,,...T.ss~',
    '~~ss.,,........ssss....,..,..sssss.T.........ss~',
    '~sss.T,....,T...s~s..T.....T,.ssss...,T,.....Xs~',
    '~~~s.,....X..,.ssss..T,........s~...........,.s~',
    '~~~T......T,X,,ssss....r,..T..,~s.r.,....TX.rr~~',
    '~~srr....X..rrrs~s....rrrr....s~sT,rr.,...TrXs~~',
    '~~ssr,..T..rrXrs~ss.T.TrTrr...ssssrrr,...X.rTss~',
    '~~sss.T.....r,Tsssss.,,rrr..,,ssssrr,....,.rsss~',
    '~~sss...,...Trsss~~s.X..r...,sss~~r,.....,..sss~',
    '~~~~s..,.....,ss~~~s...,....sss~~~s.,.,,..,sss~~',
    '~~~~sss...,.,sss~~~sssT.....sss~~~sss..,...sss~~',
    '~~~~sss.T,..sss~~~~~~sssssss~s~~~~~~s.ss..sss~~~',
    '~~~~~~ssss.ssss~~~~~~ss~sss~~~~~~~~~ssssss~s~~~~',
    '~~~~~~ssssss~~~~~~~~~~~~~~~~~~~~~~~~s~~ss~~~~~~~',
    '~~~~~~~~~ss~~~~~~~~~~~~~~~~~~~~~~~~~~~~s~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~'
  ],
  spawn: [9, 22],
  structures: [{ kind: 'beagle', x: 13, z: 27, w: 9, d: 3, y: -0.3 }],
  theme: {
    sky: '#9ad0f0', fog: '#cfe8f0', fogDensity: 0.01, ambient: '#b8b0a0', sun: '#fff4d8',
    tiles: { '.': '#a8a060', ',': '#8a9a50', s: '#e8dcb0', r: '#4a4440', '~': '#2a7ab8' },
    props: { tree: '#7a8a4a', trunk: '#a8a090', rock: '#3a3634', building: '#c8b898', roof: '#5a4a3a' },
  },
  places: [
    { id: 'cristobal', name: 'Isla San Cristóbal', text: 'Lava negra, cactus y un calor de horno. Aquí fondea el Beagle.', x: 9, z: 16, r: 6 },
    { id: 'floreana', name: 'Isla Floreana', text: 'La única con gente: una colonia chica y muchas tortugas.', x: 24, z: 16, r: 6 },
    { id: 'santiago', name: 'Isla Santiago', text: 'El volcán humea. Los pinzones vuelan en círculos sobre el cráter.', x: 39, z: 14, r: 6 },
    { id: 'bahia', name: 'La bahía', text: 'El Beagle, anclado. Diez cañones, tres mástiles y setenta y cuatro personas a bordo.', x: 17, z: 24, r: 4 },
  ],
  wanderers: [
    { unit: 'lawson', lines: ['Tráigame una tortuga y le digo de qué isla es. ¡Cada isla tiene su caparazón!', 'Desde que llegó esa luz morada, las tortugas aparecen en islas que no son las suyas.', 'El joven Darwin pregunta mucho. Me cae bien.'] },
    { unit: 'marinero_beagle', lines: ['El señor Darwin llena el barco de piedras, plantas y pájaros. El capitán le dice «el filósofo».', 'Remé tres veces hasta Floreana hoy. Las tortugas son más rápidas que yo en tierra.', 'Los pinzones de aquí no le tienen miedo a nadie. ¡Uno se me paró en el sombrero!'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_fitzroy', x: 11, z: 22, unit: 'fitzroy', facing: Math.PI,
      talks: [
        { if: { notFlag: 'fitzroy_hablo' }, lines: [
          { who: 'fitzroy', text: '¿Y usted de dónde salió? No figura en mi lista de tripulantes. …Bueno, en estas islas ya nada me sorprende.' },
          { who: 'fitzroy', text: 'Capitán Robert FitzRoy, del Beagle. Llevamos cuatro años trazando las costas de Sudamérica: el Callao, Valparaíso, la Tierra del Fuego.' },
          { who: 'fitzroy', text: 'Mi naturalista, el señor Darwin, anda en Floreana, al este, cruzando el banco de arena. Desde que llegó esa estática morada, los pinzones atacan y las tortugas se pierden.' },
          { who: 'fitzroy', text: 'Hágame un favor: ayúdelo. Zarpamos en unas semanas y no quiero irme con el barco lleno de pájaros enojados.' },
        ], actions: [{ codex: 'lugar:galapagos' }, { flag: 'fitzroy_hablo' }] },
        { if: { flag: 'darwin_final' }, lines: [{ who: 'fitzroy', text: 'El filósofo dice que estas islas cambiarán cómo vemos la vida. Yo solo sé que el viento viene del sureste. Buen viaje.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'fitzroy', text: 'Descanse a la sombra del bote. El sol de aquí no perdona.' }], actions: [{ heal: true }, { toast: 'FitzRoy te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_darwin', x: 24, z: 15, unit: 'darwin_joven', facing: Math.PI,
      talks: [
        { if: { notFlag: 'darwin_hablo' }, lines: [
          { who: 'darwin_joven', text: '¡Cuidado con ese pinzón! Ayer era tranquilo; hoy tiene el pico grueso en una isla donde no hay semillas duras, y está furioso.' },
          { who: 'darwin_joven', text: 'Fíjate: en cada isla, los cucuves son un poco distintos. Y el señor Lawson dice que conoce de qué isla es cada tortuga por su caparazón.' },
          { who: 'yo', text: '¿Por qué serían distintos, si son islas tan cerca?' },
          { who: 'darwin_joven', text: 'Esa es LA pregunta. Todavía no tengo la respuesta… pero creo que tiene que ver con lo que come cada uno.' },
          { who: 'darwin_joven', text: 'Toma, aprende esto: el pico justo para cada comida. Y ayúdame con tres observaciones: los cucuves de San Cristóbal, las tortugas de Floreana y el cajón de fósiles del bote.' },
        ], actions: [{ learn: 'pico_justo' }, { codex: 'concepto:adaptarse' }, { codex: 'celebre:darwin' }, { flag: 'darwin_hablo' }, { toast: 'Nueva carta: Pico justo (acierta a las semillas justas)' }] },
        { if: { all: [{ flag: 'darwin_libre' }, { notFlag: 'darwin_final' }] }, lines: [
          { who: 'darwin_joven', text: 'Los pinzones se calmaron. Cada uno volvió a su isla y a su comida.' },
          { who: 'darwin_joven', text: 'Voy a tardar más de veinte años en atreverme a publicar lo que estoy pensando. Hay quienes se van a enojar mucho.' },
          { who: 'darwin_joven', text: 'Pero la idea es simple: la vida cambia despacio, sin plan y sin dueño. Toma mi libreta: anota todo, aunque todavía no sepas para qué sirve.' },
        ], actions: [{ give: 'libreta_beagle' }, { give: 'galleta_marinera', qty: 2 }, { codex: 'concepto:seleccion' }, { flag: 'darwin_final' }] },
        { if: { all: [{ flagsCount: ['exp_cucuves', 'exp_tortugas', 'exp_fosiles'], min: 3 }, { notFlag: 'exp_pico' }] }, lines: [
          { who: 'darwin_joven', text: 'Tres observaciones, y todas dicen lo mismo: cada isla tiene lo suyo. Falta lo último: el comedero de Santiago, al este, cruzando el otro banco de arena.' },
          { who: 'darwin_joven', text: 'Mira qué comida hay y piensa quién la puede comer. No sobrevive el más fuerte: sobrevive el que mejor calza.' },
        ] },
        { if: { flag: 'exp_pico' }, lines: [{ who: 'darwin_joven', text: 'El eco está en el cráter del volcán de Santiago. Si se vuelve un animal de pedazos, lee la isla: ¿qué comida hay?' }], actions: [{ heal: true }] },
        { lines: [{ who: 'darwin_joven', text: 'Siéntate un rato. Yo me mareo en el barco, pero en tierra soy feliz.' }], actions: [{ heal: true }, { toast: 'Darwin te cura' }] },
      ],
    },
    { kind: 'sign', id: 'cartel_bahia', x: 10, z: 21, model: 'sign',
      talks: [{ lines: [{ who: 'narrador', text: 'Un barril clavado en un poste: el «correo» de las islas. Los balleneros dejan cartas y el siguiente barco las lleva. Hay una que dice: «Para el Beagle: el agua dulce está en Floreana».' }] }] },
    {
      kind: 'sign', id: 'exp_cucuves', x: 6, z: 10, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_cucuves' }, lines: [{ who: 'narrador', text: 'Un nido de cucuves en un cactus. Una nota de Darwin: «Los de esta isla tienen el pico distinto a los de Floreana. ¿Son la misma especie?».' }],
          actions: [{ reto: { concepts: ['especies', 'variacion'], count: 2, pass: 2, title: 'Los cucuves de San Cristóbal' }, onPass: [{ flag: 'exp_cucuves' }, { toast: '¡Observación anotada! (1 de 3)' }], onFail: [{ toast: 'Los cucuves se escaparon. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Los cucuves siguen ahí, curiosos. No le tienen miedo a nadie.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_tortugas', x: 27, z: 19, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_tortugas' }, lines: [{ who: 'narrador', text: 'El corral de tortugas de la colonia. Dos caparazones: uno redondo y otro levantado adelante, como una silla de montar. Una nota: «¿Por qué?».' }],
          actions: [{ reto: { concepts: ['adaptarse'], count: 2, pass: 2, title: 'Las tortugas de Floreana' }, onPass: [{ flag: 'exp_tortugas' }, { toast: '¡Observación anotada! (2 de 3)' }], onFail: [{ toast: 'Las tortugas se fueron, despacito. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Las tortugas mastican cactus, sin ningún apuro.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_fosiles', x: 13, z: 20, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_fosiles' }, lines: [{ who: 'narrador', text: 'Un cajón del Beagle con huesos enormes desenterrados en Argentina, rotulado «Megatherium». Parecen de un perezoso… del tamaño de un elefante.' }],
          actions: [{ reto: { concepts: ['ancestro_comun'], count: 2, pass: 2, title: 'El cajón de fósiles' }, onPass: [{ flag: 'exp_fosiles' }, { toast: '¡Observación anotada! (3 de 3)' }], onFail: [{ toast: 'Los huesos no encajan todavía. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El cajón de fósiles, bien cerrado. Va camino a Inglaterra.' }] },
      ],
    },
    {
      kind: 'sign', id: 'comedero_santiago', x: 37, z: 16, model: 'altar',
      talks: [
        { if: { all: [{ flagsCount: ['exp_cucuves', 'exp_tortugas', 'exp_fosiles'], min: 3 }, { notFlag: 'exp_pico' }] },
          lines: [{ who: 'narrador', text: 'Un claro donde los pinzones bajan a comer. La comida cambia cada año: sequías, lluvias, flores. ¿Quién sobrevive?' }],
          actions: [{ minijuego: { tipo: 'pico', concepts: ['seleccion'], title: 'El comedero de Santiago' },
            onWin: [{ flag: 'exp_pico' }, { give: 'galleta_marinera' }, { toast: '¡Isla bien leída! Se abre el camino al cráter' }], onLose: [{ toast: 'Mira bien la comida de cada año y vuelve a probar.' }] }] },
        { if: { flag: 'exp_pico' }, lines: [{ who: 'narrador', text: 'El comedero de Santiago. ¿Leer otra isla?' }],
          actions: [{ minijuego: { tipo: 'pico', concepts: ['seleccion'], title: 'Otra isla' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Un claro con pinzones peleando por las semillas. Darwin quiere primero sus tres observaciones.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_lava', x: 4, z: 17, items: [{ id: 'galleta_marinera', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_lava' },
    { kind: 'chest', id: 'cofre_santiago', x: 45, z: 17, items: [{ id: 'galleta_marinera' }], coins: 20 },
    { kind: 'enemy', id: 'pinzones_cristobal', x: 6, z: 14, group: ['pinzon_revuelto', 'pinzon_revuelto'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_cristobal', x: 11, z: 8, group: ['tortuga_perdida', 'pinzon_revuelto'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'pinzones_floreana', x: 21, z: 19, group: ['pinzon_revuelto', 'pinzon_revuelto', 'pinzon_revuelto'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'tortugas_floreana', x: 27, z: 12, group: ['tortuga_perdida', 'tortuga_perdida'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_santiago', x: 36, z: 19, group: ['pinzon_revuelto', 'pinzon_revuelto', 'tortuga_perdida'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'guardia_volcan', x: 41, z: 12, group: ['tortuga_perdida', 'pinzon_revuelto', 'pinzon_revuelto'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'subida_crater', x: 41, z: 8, zone: 'crater_darwin', to: [10, 17], label: 'Subir al cráter',
      lockedUnless: { flag: 'exp_pico' }, locked: 'Una bandada de pinzones furiosos tapa el sendero. Darwin dijo que primero hicieras sus observaciones.',
    },
    { kind: 'exit', id: 'salida_archivo_dw', x: 7, z: 23, field: 'archivo', zone: 'vestibulo', to: [13, 10], label: 'Volver al Archivo' },
  ],
};

// ----- El cráter de Santiago (arena): lava fría, ceniza y el borde del volcán alrededor -----
const crater: MapDef = {
  id: 'crater_darwin', name: 'El cráter de Santiago', music: 'combate',
  rows: [
    'mmmmmmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmmmmmmm',
    'mmmmmmmrrrrrsrmmmmmmm',
    'mmmmmrrsrrrrrrrrmmmmm',
    'mmmmrrrrrrrrrsrrrmmmm',
    'mmmrrrrrsrrrrrrrrrmmm',
    'mmmsrrrrrrrrrrsrrrmmm',
    'mmrrrrrrrsrrrrrrrrrmm',
    'mmrrsrrrrrrrrrrsrrrmm',
    'mmrrrrrrrrsrrrrrrrrmm',
    'mmrrrsrrrrrrrrrrsrrmm',
    'mmrrrrrrrrrsrrrrrrrmm',
    'mmrrrrsrrrrrrrrrrsrmm',
    'mmrrrrrrrrrrsrrrrrrmm',
    'mmmrrrrsrrrrrrrrrrmmm',
    'mmmrrrrrrrrrrsrrrrmmm',
    'mmmmrrrrsrrrrrrrrmmmm',
    'mmmmmrrrrrrrrrsrmmmmm',
    'mmmmmmmrrsrrrrmmmmmmm',
    'mmmmmmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmmmmmmm'
  ],
  spawn: [10, 17],
  theme: {
    sky: '#d8a888', fog: '#c8a890', fogDensity: 0.016, ambient: '#a89080', sun: '#ffe8c8',
    tiles: { r: '#4a4440', s: '#8a8070' },
    props: { tree: '#7a8a4a', trunk: '#a8a090', rock: '#3a3634', building: '#c8b898', roof: '#5a4a3a' },
  },
  places: [{ id: 'crater', name: 'El cráter de Santiago', text: 'Lava fría y ceniza. Los pinzones dan vueltas arriba, todos con picos que no son suyos.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_darwin', x: 10, z: 5, group: ['eco_darwin_1835'], level: 5, boss: true,
      intro: [
        { who: 'eco_darwin_1835', text: 'Yo decido quién se adapta. Estos pinzones, sí. Tú… no.' },
        { who: 'yo', text: 'Nadie decide eso. Es el ambiente, generación tras generación.' },
        { who: 'eco_darwin_1835', text: '¿El ambiente? ¡Yo soy el ambiente!' },
        { who: 'darwin_joven', text: '(Desde el borde del cráter) ¡Sus semillas caen en líneas: muévete! Y si se vuelve un animal de pedazos… lee la isla.' },
      ],
      onWin: [{ flag: 'darwin_libre' }, { celebre: 'darwin' }, { fichas: 2 }, { give: 'pinzon_darwin' }, { toast: '¡El eco se calma: Darwin queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_darwin_libre', x: 10, z: 8, unit: 'c_darwin', if: { flag: 'darwin_libre' },
      talks: [
        { if: { notFlag: 'darwin_libre_hablo' }, lines: [
          { who: 'c_darwin', text: 'La vida cambia despacio y sin dueño. Adáptate tú también.' },
          { who: 'c_darwin', text: 'La Entropía quería que la evolución tuviera un jefe que eligiera a los suyos. Pero nadie la dirige: por eso es tan poderosa.' },
          { who: 'c_darwin', text: 'Hay más luces en el Archivo, y más ideas esperando. Ve cuando estés listo.' },
        ], actions: [{ flag: 'darwin_libre_hablo' }] },
        { lines: [{ who: 'c_darwin', text: 'No sobrevive el más fuerte ni el más listo, sino el que mejor se adapta al cambio.' }] },
      ],
    },
    { kind: 'exit', id: 'bajada_crater', x: 10, z: 18, zone: 'galapagos', to: [41, 9], label: 'Bajar del volcán', lockedUnless: { flag: 'darwin_libre' }, locked: 'Los pinzones dan vueltas sobre el sendero: no te dejan bajar.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'ciencia_darwin', name: 'Ciencia: los pinzones de Darwin', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz ámbar hacia las Galápagos, 1835', done: { flag: 'zona:galapagos' }, target: 'portal_darwin', zone: 'vestibulo' },
      { text: 'Habla con el capitán FitzRoy junto al bote', done: { flag: 'fitzroy_hablo' }, target: 'npc_fitzroy', zone: 'galapagos' },
      { text: 'Encuentra a Charles Darwin en Floreana', done: { flag: 'darwin_hablo' }, target: 'npc_darwin', zone: 'galapagos' },
      { text: 'Observa los cucuves, las tortugas y los fósiles', done: { flagsCount: ['exp_cucuves', 'exp_tortugas', 'exp_fosiles'], min: 3 } },
      { text: 'Lee la isla en el comedero de Santiago', done: { flag: 'exp_pico' }, target: 'comedero_santiago', zone: 'galapagos' },
      { text: 'Vence al eco de Darwin en el cráter', done: { flag: 'darwin_libre' }, target: 'subida_crater', zone: 'galapagos' },
      { text: 'Habla con Darwin, ya libre', done: { flag: 'darwin_libre_hablo' }, target: 'npc_darwin_libre', zone: 'crater_darwin' },
      { text: 'Vuelve con el joven Darwin en Floreana', done: { flag: 'darwin_final' }, target: 'npc_darwin', zone: 'galapagos' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_darwin' }, { toast: 'Época completa: Galápagos, 1835. Darwin se une a tus célebres.' }],
  },
  {
    id: 'lava_escondida', name: 'Entre la lava', startIf: { flag: 'fitzroy_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido entre la lava de San Cristóbal', done: { flag: 'secreto_lava' } }],
    reward: [{ coins: 20 }],
  },
];

export const DARWIN = { units, abilities, items, maps: [galapagos, crater], concepts, challenges, celebrities: [], landmarks, quests };
