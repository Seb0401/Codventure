// Ciencia, época 4: Colorado Springs, 1899. Nikola Tesla, de 43 años, arma un laboratorio en la pradera, al pie de
// Pikes Peak: un galpón de tablas con una torre de vigas y un mástil con una bola de cobre. Adentro, la bobina más
// grande que construyó hace rayos de decenas de metros. Prueba prender focos sin cables y escucha las tormentas. La
// Entropía soltó aquí al eco de Tesla: las chispas se escapan solas y los focos parpadean con rabia. Hay que hacer tres
// pruebas, cerrar el circuito del tablero (minijuego) y vencer al eco dentro del laboratorio, donde se transforma en
// la bobina viviente. Rigor: escolar con chispa.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Tesla)
  { id: 'ca_60hz', name: 'CA · 60 Hz', icon: 'electrico', field: 'ciencia', description: 'Corriente alterna: un rayo que va y viene en línea y aturde. En el QTE, toca a ritmo: la corriente cambia de sentido una y otra vez.', element: 'ingenio', kind: 'attack', shape: 'line', range: 6, power: 7, cost: 3, cooldown: 2, fx: 'beam', qte: 'ritmo', color: '#bfe8ff', status: [{ id: 'aturdido', turns: 1, chance: 0.3 }], concept: 'corriente_alterna' },
  // Enemigos
  { id: 'descarga', name: 'Descarga', field: 'ciencia', description: 'Una chispa que salta hacia ti.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#bfe8ff' },
  { id: 'parpadeo', name: 'Parpadeo', field: 'ciencia', description: 'Se prende y se apaga de golpe: encandila alrededor.', element: 'ingenio', kind: 'attack', shape: 'around', range: 0, area: 1.2, power: 4, cost: 2, cooldown: 2, fx: 'aura', color: '#ffe680', status: [{ id: 'confundido', turns: 1, chance: 0.4 }] },
];

const items: ItemDef[] = [
  { id: 'notas_colorado', name: 'Notas de Colorado Springs', field: 'ciencia', kind: 'reliquia', rarity: 'historico', color: '#bfe8ff', perks: { xp: 0.06, killHeal: 2 },
    description: 'El diario de laboratorio de Tesla en la pradera, con dibujos de bobinas y rayos.',
    lore: 'Tesla anotó cada experimento de Colorado Springs, día por día, de junio de 1899 a enero de 1900. Las notas se publicaron completas muchos años después de su muerte, y todavía se estudian.' },
  { id: 'cantimplora', name: 'Cantimplora', field: 'ciencia', kind: 'consumible', description: 'Agua fresca de los arroyos de Pikes Peak. Recupera 25 de vida.', heal: 25, color: '#8ac8e8' },
];

const TESLA_MODEL: UnitDef['model'] = { skin: '#f0c8a8', body: '#1e1e28', legs: '#16161c', accent: '#2e2e3a', hair: { style: 'middlepart', color: '#1a1a1e' }, top: 'coat', accessories: ['mustache', 'cravat'], mouth: 'serious', eyeShape: 'sharp', build: 'slim', height: 1.08, gear: { main: { shape: 'coil', color: '#9fd8ff' } } };

const units: UnitDef[] = [
  {
    id: 'tesla_1899', name: 'Nikola Tesla', title: 'Inventor, 43 años', field: 'ciencia',
    model: TESLA_MODEL,
    stats: { hp: 30, atk: 5, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Smiljan, en la actual Croacia, y llegó a Nueva York con cuatro centavos en el bolsillo. Su corriente alterna ya ilumina ciudades. Ahora quiere mandar energía sin cables.',
  },
  {
    id: 'czito', name: 'Kolman Czito', title: 'Mecánico del laboratorio', field: 'ciencia',
    model: { skin: '#e8c0a0', body: '#5a6a7a', legs: '#3a3a42', accent: '#8a6a4a', hair: { style: 'flat', color: '#3a2a20' }, top: 'vest', accessories: ['mustache', 'cap'], accessoryColor: '#4a4a52', mouth: 'smile', gear: { main: { shape: 'hammer', color: '#8a8a92' } } },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Arma, repara y mueve los interruptores cuando Tesla se lo pide. Se tapa los oídos con algodón cuando la bobina dispara.',
  },
  {
    id: 'ingeniero_compania', name: 'Ingeniero de la compañía', title: 'Compañía Eléctrica de Colorado Springs', field: 'ciencia',
    model: { skin: '#e8c0a0', body: '#3a3a30', legs: '#2a2a24', accent: '#c8a050', hair: { style: 'receding', color: '#6a5a4a' }, top: 'suit', accessories: ['bowler', 'sideburns'], accessoryColor: '#2a2a2a', mouth: 'frown', brow: 'angry' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Su generador vende la electricidad al pueblo… y también al laboratorio del señor Tesla. Últimamente, de mala gana.',
  },
  {
    id: 'vecina_pradera', name: 'Vecina de la pradera', title: 'Cría caballos al este del pueblo', field: 'ciencia',
    model: { skin: '#e0b090', body: '#8a3a3a', legs: '#5a4a3a', accent: '#e8dcc0', hair: { style: 'bun', color: '#8a5a32' }, top: 'dress', accessories: ['hat'], accessoryColor: '#c8a870', mouth: 'smile', lashes: true },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Dice que sus caballos saltan cuando el laboratorio dispara, porque les chispean las herraduras.',
  },
  {
    id: 'rayo_globo', name: 'Rayo globo', title: 'Una chispa que se escapó', field: 'ciencia',
    model: { shape: 'monster', monster: 'chispa', skin: '#bfe8ff', body: '#e8f6ff', accent: '#5ec8ff', eyes: '#c23cff', scale: 0.85 },
    stats: { hp: 14, atk: 7, def: 1, mov: 4, spd: 7, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['descarga'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'cantimplora', chance: 0.2 }],
    bio: 'Una bola de luz que salió de la bobina y no quiere volver. Flota, zumba y salta hacia lo que tenga metal.',
    lesson: 'La electricidad siempre busca el camino más fácil hacia la tierra: por eso un rayo cae en lo más alto y en lo que conduce bien, como el metal o el agua. Los aislantes (vidrio, goma, madera seca) no la dejan pasar.',
  },
  {
    id: 'foco_parpadeante', name: 'Foco parpadeante', title: 'Se prende y se apaga con rabia', field: 'ciencia',
    model: { shape: 'monster', monster: 'foco', skin: '#fff6d0', body: '#ff8a3a', accent: '#a8884a', eyes: '#c23cff' },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['parpadeo'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Un foco de filamento con patas que la estática dejó a medio prender. Cuando parpadea, encandila.',
    lesson: 'Un foco incandescente tiene un hilo muy fino (el filamento). La corriente le cuesta pasar, el hilo se calienta al rojo blanco y brilla. Si el circuito se abre, deja de pasar corriente y se apaga.',
  },
  {
    id: 'eco_tesla_1899', name: 'El eco de Tesla', title: 'Toda la energía para una sola mano', field: 'ciencia',
    model: { ...TESLA_MODEL, mouth: 'frown', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'coil', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 72, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { ingenio: 1.2, caos: 0.5 }, abilities: ['bobina', 'descarga', 'parpadeo'],
    special: { name: 'Rayos artificiales', shout: '¡Cuarenta metros de rayo!', color: '#bfe8ff', every: 13, steps: [
      { kind: 'summon', ids: ['rayo_globo'] }, { kind: 'beams', at: 0.4, count: 3, power: 5, turn: 0.6, duration: 2.5, color: '#bfe8ff' } ] },
    boss: true, xp: 115, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'La bobina viviente', text: 'El eco se mete en la bobina gigante: el cobre se enrosca, el toroide abre los ojos y saltan rayos para todos lados.', minijuego: 'circuito',
        arena: { sky: '#101828', fog: '#182038', light: '#bfe8ff' },
        model: { shape: 'monster', monster: 'bobina', body: '#c8783a', skin: '#c8c8d0', accent: '#bfe8ff', eyes: '#c23cff', scale: 1.8 },
        summon: ['rayo_globo', 'rayo_globo'] },
      { atHp: 0.3, name: 'Sobrecarga', special: INVOCACIONES.tesla, text: 'Las luces del pueblo parpadean y el piso se electrifica.', haste: 1.15,
        hazard: { name: 'Piso electrificado', every: 3.5, count: 3, power: 5, color: '#bfe8ff', status: [{ id: 'aturdido', turns: 1, chance: 0.25 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Tesla. Quiere toda la energía del mundo, y solo para él.',
    lesson: 'Tesla soñaba con energía para todos, barata y sin cables. La electricidad que llega hoy a tu casa viaja en corriente alterna, como él la diseñó.',
    exam: ['circuito', 'corriente_alterna'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'circuito', field: 'ciencia', name: 'El circuito eléctrico', topic: 'tesla',
    summary: 'La corriente eléctrica necesita un camino cerrado: sale de un polo de la pila, pasa por los cables y lo que alimenta (un foco, un motor) y vuelve por el otro polo. Si el camino se corta (un interruptor abierto, un cable suelto), deja de pasar corriente. Los conductores, como el cobre, la dejan pasar; los aislantes, como el vidrio, la goma o el plástico, no.',
    example: ['El interruptor de la luz abre y cierra el circuito.', 'Los cables tienen cobre por dentro (conductor) y plástico por fuera (aislante).'] },
  { id: 'serie_paralelo', field: 'ciencia', name: 'Serie y paralelo', topic: 'tesla',
    summary: 'En serie, los focos están uno detrás del otro en el mismo camino: la corriente pasa por todos, brillan menos, y si uno se quema se apagan todos. En paralelo, cada foco tiene su propio camino entre los polos: brillan completos y, si uno se quema, los demás siguen. Un cortocircuito es un camino sin nada que gaste la corriente: la pila se descarga y los cables se calientan.',
    example: ['Las luces de tu casa están en paralelo: apagas una y las demás siguen.', 'Algunas guirnaldas viejas de Navidad estaban en serie: un foco quemado apagaba toda la tira.'] },
  { id: 'electroiman', field: 'ciencia', name: 'Electricidad y magnetismo', topic: 'tesla',
    summary: 'Son dos caras de lo mismo. Una corriente que pasa por un cable enrollado (una bobina) lo vuelve un imán: un electroimán. Y al revés: si mueves un imán cerca de una bobina, aparece corriente. Así funcionan los generadores (movimiento → electricidad) y los motores (electricidad → movimiento). Tesla inventó un motor que gira con un campo magnético que da vueltas.',
    example: ['Las grúas de chatarra levantan autos con un electroimán y los sueltan al cortar la corriente.', 'Una bicicleta con dínamo prende su luz mientras pedaleas.'] },
  { id: 'corriente_alterna', field: 'ciencia', name: 'Corriente continua y alterna', topic: 'tesla', ability: 'ca_60hz',
    summary: 'La corriente continua (la de las pilas) va siempre en el mismo sentido; Edison la usaba en sus centrales. La corriente alterna, la de Tesla, cambia de sentido muchas veces por segundo: en el Perú y en Estados Unidos, 60 veces (60 Hz). Con un transformador, la alterna sube a un voltaje muy alto para viajar lejos perdiendo poco, y baja antes de entrar a las casas. Por eso ganó la «guerra de las corrientes».',
    example: ['En 1895, la central de las cataratas del Niágara empezó a mandar corriente alterna a la ciudad de Búfalo, a 40 km.', 'El cargador del celular convierte la alterna del enchufe en continua para la batería.'] },
  { id: 'rayos', field: 'ciencia', name: 'Los rayos y la seguridad', topic: 'tesla',
    summary: 'Un rayo es una chispa gigante: las nubes de tormenta se cargan de electricidad y la descargan contra el suelo o contra otra nube. Busca el camino más fácil: lo más alto y lo que conduce. El pararrayos (de Benjamin Franklin) le da un camino seguro a tierra. En casa, la corriente del enchufe también es peligrosa: nunca con las manos mojadas ni metiendo objetos.',
    example: ['En una tormenta, un auto cerrado es un buen refugio: la corriente pasa por la carrocería de metal y no por adentro.', 'Debajo de un árbol solo, en medio del campo, es el peor lugar para esperar que pase la tormenta.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'ciencia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // El circuito
  r({ id: 'ts_ci_1', concept: 'circuito', kind: 'opcion', prompt: '¿Qué necesita la corriente para que un foco prenda?',
    options: ['Un camino cerrado de ida y vuelta a la pila', 'Solo un cable que llegue al foco', 'Que el foco esté cerca de la pila', 'Que el cable sea largo'], answer: 0,
    explain: 'La corriente sale de un polo, pasa por el foco y tiene que volver por el otro polo. Con un solo cable, el camino queda abierto y no pasa nada.' }),
  r({ id: 'ts_ci_2', concept: 'circuito', kind: 'opcion', prompt: '¿Cuál de estos materiales es un buen conductor de la electricidad?',
    options: ['El cobre', 'El vidrio', 'La goma', 'La madera seca'], answer: 0,
    explain: 'Los metales como el cobre dejan pasar la corriente; por eso los cables son de cobre por dentro. El vidrio, la goma y la madera seca son aislantes.' }),
  r({ id: 'ts_ci_3', concept: 'circuito', kind: 'vf', prompt: 'Al apagar el interruptor de la luz, abres el circuito y deja de pasar corriente.', answer: true,
    explain: 'Verdadero: el interruptor corta el camino. Al cerrarlo, la corriente vuelve a pasar y el foco prende.' }),
  r({ id: 'ts_ci_4', concept: 'circuito', kind: 'circuito', prompt: 'El foco no prende: el camino está cortado. Gira los cables para cerrar el circuito.',
    circuito: { grid: ['l1 F1 l2', 'I1 . I1', 'l0 B0 l3'], on: [true] },
    explain: 'Con los dos cables verticales, la corriente sale del + de la pila, sube, pasa por el foco y baja hasta el −. Camino cerrado: el foco prende.' }),
  r({ id: 'ts_ci_5', concept: 'circuito', kind: 'circuito', prompt: '¡Cortocircuito! El cable del medio une los dos lados sin pasar por el foco. Arréglalo.',
    circuito: { grid: ['L0 F1 l2', 't0 I1 t2', 'l0 B0 l3'], on: [true] },
    explain: 'Si hay un camino de cable directo de un polo al otro, la corriente se va por ahí (es lo más fácil) y no pasa por el foco. Al girar ese cable, el único camino es por el foco.' }),
  // Serie y paralelo
  r({ id: 'ts_sp_1', concept: 'serie_paralelo', kind: 'opcion', prompt: 'Dos focos en serie, uno detrás del otro. Si uno se quema, ¿qué pasa con el otro?',
    options: ['Se apaga también: el camino quedó cortado', 'Brilla el doble', 'Sigue igual', 'Explota'], answer: 0,
    explain: 'En serie hay un solo camino. Un foco quemado es un corte, y la corriente deja de pasar por todos.' }),
  r({ id: 'ts_sp_2', concept: 'serie_paralelo', kind: 'vf', prompt: 'Las luces de una casa están conectadas en paralelo.', answer: true,
    explain: 'Verdadero: cada una tiene su propio camino. Por eso puedes apagar la de la cocina sin que se apague la del baño.' }),
  r({ id: 'ts_sp_3', concept: 'serie_paralelo', kind: 'circuito', prompt: 'Dos focos en serie. Cierra el circuito para que prendan los dos.',
    circuito: { grid: ['l1 F1 F1 l2', 'I1 . . I1', 'l0 i1 B0 l3'], on: [true, true] },
    explain: 'Prenden los dos, pero débiles: la misma pila tiene que empujar la corriente por los dos focos, uno detrás del otro.' }),
  r({ id: 'ts_sp_4', concept: 'serie_paralelo', kind: 'circuito', prompt: 'Dos focos en paralelo: cada uno con su propio camino. Que prendan los dos.',
    circuito: { grid: ['l1 T0 l2', 'I1 F0 F0', 'i0 l0 T0', 'l0 B2 l3'], on: [true, true] },
    explain: 'En paralelo, cada foco recibe toda la fuerza de la pila: brillan completos, más que en serie.' }),
  r({ id: 'ts_sp_5', concept: 'serie_paralelo', kind: 'circuito', prompt: 'Uno sí, uno no: prende el primer foco y deja apagado el segundo.', level: 2,
    circuito: { grid: ['l1 T1 l2', 'I1 F0 F0', 'i0 l0 T2', 'l0 B2 l3'], on: [true, false] },
    explain: 'En paralelo puedes cortar un camino sin tocar el otro. Así funcionan los interruptores de cada cuarto.' }),
  r({ id: 'ts_sp_6', concept: 'serie_paralelo', kind: 'circuito', prompt: 'Un foco en serie con dos en paralelo. Que prendan los tres.', level: 2,
    circuito: { grid: ['l1 T3 l2', 'F0 F0 F0', 'I1 l0 T1', 'l0 B2 l3'], on: [true, true, true] },
    explain: 'Toda la corriente pasa por el primer foco, que brilla más; después se reparte entre los dos del paralelo, que brillan menos.' }),
  r({ id: 'ts_sp_7', concept: 'serie_paralelo', kind: 'circuito', prompt: 'Prende el primero y el tercero, pero deja apagado el del medio.', level: 3,
    circuito: { grid: ['l1 T1 l2', 'F0 F0 F0', 'I1 l0 T2', 'l0 B2 l3'], on: [true, false, true] },
    explain: 'El del medio está en paralelo con el tercero: puedes cortar su rama arriba sin cortar el camino del primero ni el del tercero.' }),
  // Electricidad y magnetismo
  r({ id: 'ts_em_1', concept: 'electroiman', kind: 'opcion', prompt: '¿Qué pasa si enrollas un cable en un clavo y le pasas corriente?',
    options: ['El clavo se vuelve un imán', 'El clavo se derrite', 'El cable deja de conducir', 'Nada'], answer: 0,
    explain: 'Es un electroimán: mientras pasa la corriente, atrae cosas de hierro. Al cortarla, las suelta.' }),
  r({ id: 'ts_em_2', concept: 'electroiman', kind: 'vf', prompt: 'Si mueves un imán dentro de una bobina de cable, aparece corriente eléctrica.', answer: true,
    explain: 'Verdadero: lo descubrió Michael Faraday en 1831. Es el principio de los generadores de las centrales eléctricas.' }),
  r({ id: 'ts_em_3', concept: 'electroiman', kind: 'opcion', prompt: 'Un motor eléctrico convierte…', level: 2,
    options: ['Electricidad en movimiento', 'Movimiento en electricidad', 'Luz en calor', 'Agua en electricidad'], answer: 0,
    explain: 'El generador hace lo contrario: movimiento en electricidad. El motor de inducción de Tesla, de 1888, gira gracias a un campo magnético que da vueltas.' }),
  // Corriente continua y alterna
  r({ id: 'ts_ca_1', concept: 'corriente_alterna', kind: 'opcion', prompt: '¿En qué se diferencia la corriente alterna de la continua?',
    options: ['Cambia de sentido muchas veces por segundo', 'Es más lenta', 'Solo sirve para focos', 'No necesita cables'], answer: 0,
    explain: 'La continua va siempre en un sentido (como la de una pila). La alterna va y viene: en el Perú, 60 veces por segundo.' }),
  r({ id: 'ts_ca_2', concept: 'corriente_alterna', kind: 'opcion', prompt: '¿Por qué ganó la corriente alterna la «guerra de las corrientes»?',
    options: ['Con transformadores sube el voltaje para viajar lejos perdiendo poco', 'Porque es más bonita', 'Porque no se puede medir', 'Porque Edison se rindió el primer día'], answer: 0,
    explain: 'La continua de Edison se perdía en el camino y necesitaba una central cada pocas cuadras. La alterna de Tesla y Westinghouse llegó desde las cataratas del Niágara hasta Búfalo.' }),
  r({ id: 'ts_ca_3', concept: 'corriente_alterna', kind: 'vf', prompt: 'La corriente que sale de los enchufes de tu casa es alterna.', answer: true,
    explain: 'Verdadero. Por eso los cargadores de celular y de laptop tienen un adaptador: la convierten en continua para la batería.' }),
  r({ id: 'ts_ca_4', concept: 'corriente_alterna', kind: 'ordenar', prompt: 'Ordena el viaje de la electricidad desde la central hasta tu casa.', level: 2,
    steps: ['El generador de la central produce corriente alterna', 'Un transformador sube mucho el voltaje', 'Viaja por las torres de alta tensión', 'Otro transformador baja el voltaje cerca de tu barrio', 'Llega al enchufe de tu casa'],
    explain: 'Subir el voltaje permite llevarla lejos perdiendo poca energía en los cables; bajarlo la vuelve segura para usar en casa.' }),
  // Los rayos y la seguridad
  r({ id: 'ts_ra_1', concept: 'rayos', kind: 'opcion', prompt: '¿Qué es un rayo?',
    options: ['Una chispa eléctrica gigante entre una nube y el suelo (u otra nube)', 'Fuego que cae del cielo', 'Luz del sol que rebota', 'Un trueno que se ve'], answer: 0,
    explain: 'Las nubes de tormenta se cargan de electricidad y la descargan de golpe. El trueno es el ruido del aire que el rayo calienta y hace explotar.' }),
  r({ id: 'ts_ra_2', concept: 'rayos', kind: 'vf', prompt: 'En una tormenta eléctrica, el lugar más seguro del campo es debajo de un árbol solo.', answer: false,
    explain: 'Falso: el rayo busca lo más alto, y el árbol solo lo es. Mejor un edificio o un auto cerrado.' }),
  r({ id: 'ts_ra_3', concept: 'rayos', kind: 'opcion', prompt: '¿Para qué sirve un pararrayos?',
    options: ['Le da al rayo un camino seguro hacia la tierra', 'Atrae las nubes', 'Hace que no llueva', 'Guarda la electricidad del rayo'], answer: 0,
    explain: 'Lo inventó Benjamin Franklin. Es una punta de metal en lo alto, unida a la tierra por un cable: el rayo pasa por ahí y no por la casa.' }),
  r({ id: 'ts_ra_4', concept: 'rayos', kind: 'vf', prompt: 'Está bien tocar un enchufe con las manos mojadas si es rápido.', answer: false,
    explain: 'Falso: el agua con sales conduce muy bien la corriente y la deja pasar por tu cuerpo. Manos secas, siempre.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'lab_colorado', field: 'ciencia', name: 'El laboratorio de Colorado Springs', where: 'Colorado, Estados Unidos, 1899',
    text: 'Un galpón de tablas en la pradera, al pie de Pikes Peak, con una torre de vigas y un mástil con una bola de cobre. Ahí Tesla construyó su bobina más grande, hizo rayos artificiales de decenas de metros y probó a prender focos sin cables. Lo desarmaron en 1904.' },
];

// ----- Colorado Springs, 1899: el pueblo al oeste, la pradera, el arroyo y el laboratorio al este -----
const colorado: MapDef = {
  id: 'colorado', name: 'Colorado Springs, 1899',
  rows: [
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmmmmmmwwT,.T....,.,,,,.,,,,.,..m',
    'mmmmmmmmmmmmT,,..,T,ww....,..............,,.Tm',
    'mmmmmmmmmmmm..T.,....ww.....X..,,,..,.....,,.m',
    'mmmm.T......,........ww,.,,.,.......,......T.m',
    'mmmm...T.......,,.,.,ww.,..,..,..ZZZZZZZZZZ,.m',
    'mmmm,...,.,..,....,.ww,,..,...,.,ZZZZZZZZZZ,,m',
    'mmmmT,.,.,..,..,....ww........,,,ZZZZZZZZZZ.,m',
    'mmmm....,...,.,.,.,,ww....X....,.ZZZZZZZZZZ..m',
    'mm...,,.,......,....ww..,..,.....ZZZZZZZZZZ,,m',
    'mm....T,.,..,.....,.,ww..,.......ZZZZZZZZZZ..m',
    'mm.T.......,,......,.ww......,...ZZZZZZZZZZ.Xm',
    'mm,pppppppppppp,.....ww...,..,...ZZZZZZZZZZ..m',
    'mm..ZZZZpZZZZp....,.ww..X...,,.....,.p.......m',
    'mm..ZZZZpZZZZp...,..ww.....,....,...,p,......m',
    'mm.,ZZZZpZZZZp.,....ww..,..,...,,,...p.......m',
    'mm..ZZZZpZZZZp.,....ww...,,..,,......p,......m',
    'mmpppppppppppp.......ww,....,.,,.....p...,..,m',
    'mmppppppppppppppppppbbbppppppppppppppp.....,,m',
    'mm,...,.p.,..p,,Z..,Zww.Z,..Z..,Z...,...,..,.m',
    'mm..ZZZZpZZZZp...,.,ww,..,.,...,...,....,....m',
    'mm,.ZZZZpZZZZp..,,,.ww,.,.......,............m',
    'mm..ZZZZpZZZZp,..,,.ww...,..,..,,.....,......m',
    'mmT.ZZZZpZZZZp...,..ww..,......,.,.......X...m',
    'mm.pppppppppppp......ww...,.,.,,,..,,,....,..m',
    'mm,...,,p,...p..,,.,.ww.........,......,.,.,,m',
    'mm,T..,......,..,X,..ww....,.,X.............,m',
    'mm,...,...,...,,...,ww..,.,.....,.,,.,......,m',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm'
  ],
  spawn: [3, 19],
  structures: [
    { kind: 'lab_tesla', x: 33, z: 6, w: 10, d: 8 },
    // El pueblo: casas de tablas con fachada falsa
    { kind: 'casa_oeste', x: 4, z: 14, w: 2, d: 4, color: '#b89a72' },
    { kind: 'casa_oeste', x: 6, z: 14, w: 2, d: 4, color: '#9a7a5a' },
    { kind: 'casa_oeste', x: 9, z: 14, w: 2, d: 4, color: '#c8b090' },
    { kind: 'casa_oeste', x: 11, z: 14, w: 2, d: 4, color: '#8a9aa0' },
    { kind: 'casa_oeste', x: 4, z: 21, w: 2, d: 4, color: '#a8785a' },
    { kind: 'casa_oeste', x: 6, z: 21, w: 2, d: 4, color: '#b8a888' },
    { kind: 'casa_oeste', x: 9, z: 21, w: 2, d: 4, color: '#7a8a6a' },
    { kind: 'casa_oeste', x: 11, z: 21, w: 2, d: 4, color: '#c8a070' },
    ...[16, 20, 24, 28, 32].map((x) => ({ kind: 'poste', x, z: 20 })),
  ],
  theme: {
    sky: '#a8c8e8', fog: '#d8e0e8', fogDensity: 0.009, ambient: '#b8b0a0', sun: '#fff4e0',
    tiles: { '.': '#a8a868', ',': '#b8b478', p: '#c8a880', H: '#c8b8a0', m: '#8a8a98', w: '#6aa8d8', b: '#8a6a4a' },
    props: { tree: '#3a6a3a', trunk: '#5a4a3a', rock: '#9a8a78', building: '#d8c8a8', roof: '#7a4a3a' },
  },
  places: [
    { id: 'pueblo', name: 'Colorado Springs', text: 'Un pueblo de calles anchas y casas de madera. Desde junio, de noche, se oyen truenos sin nubes.', x: 8, z: 19, r: 6 },
    { id: 'pradera', name: 'La pradera', text: 'Pasto seco, viento y, al oeste, Pikes Peak con nieve en la punta.', x: 27, z: 24, r: 6 },
    { id: 'laboratorio', name: 'El laboratorio de Tesla', text: 'Un galpón de tablas con una torre y un mástil. En la puerta: «Prohibido pasar. Gran peligro».', x: 37, z: 15, r: 4 },
  ],
  wanderers: [
    { unit: 'ingeniero_compania', lines: ['Anoche el señor Tesla pidió tanta corriente que quemó mi generador. ¡El pueblo entero quedó a oscuras!', 'Ahora la luz morada sale sola del laboratorio. Yo no la estoy vendiendo, se lo juro.', '¿Alterna o continua? Mi generador es de alterna. Es lo moderno.'] },
    { unit: 'vecina_pradera', lines: ['Mis caballos saltan cuando el laboratorio dispara: les chispean las herraduras.', 'Dicen que el señor Tesla prende focos clavados en el pasto, sin cables. Yo lo vi.', 'Si hay tormenta, no se quede bajo un árbol. Mi abuelo lo aprendió por las malas.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_czito', x: 40, z: 15, unit: 'czito', facing: Math.PI,
      talks: [
        { if: { notFlag: 'czito_hablo' }, lines: [
          { who: 'czito', text: '¡No se acerque al galpón! …Ah, usted no es del periódico. ¿De dónde salió?' },
          { who: 'czito', text: 'Kolman Czito, mecánico del señor Tesla. Desde que llegó esa luz morada, las chispas se escapan solas de la bobina y los focos parpadean como si estuvieran enojados.' },
          { who: 'czito', text: 'El señor Tesla anda en la pradera, frente al galpón, mirando el cielo. Hable con él. Y póngase algodón en los oídos.' },
        ], actions: [{ codex: 'lugar:lab_colorado' }, { flag: 'czito_hablo' }] },
        { if: { flag: 'tesla_final' }, lines: [{ who: 'czito', text: 'Volvimos a los experimentos de siempre: rayos de cuarenta metros y truenos que se oyen en el pueblo. Lo normal, pues.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'czito', text: 'Siéntese en este cajón aislado: aquí no le llega ninguna chispa.' }], actions: [{ heal: true }, { toast: 'Czito te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_tesla', x: 30, z: 16, unit: 'tesla_1899', facing: Math.PI,
      talks: [
        { if: { notFlag: 'tesla_hablo' }, lines: [
          { who: 'tesla_1899', text: 'Cuidado: esa bola de luz flota hacia lo que tiene metal. Esta mañana salió de mi bobina y no quiso volver.' },
          { who: 'tesla_1899', text: 'Vine a la pradera porque aquí el aire es seco y las tormentas son enormes. Quiero mandar energía sin cables, a todo el mundo.' },
          { who: 'yo', text: '¿Sin cables? ¿Cómo?' },
          { who: 'tesla_1899', text: 'Con resonancia: como un columpio que empujas siempre en el momento justo. Pero primero lo básico, que es lo que la Entropía quiere torcer: la corriente necesita un camino cerrado.' },
          { who: 'tesla_1899', text: 'Toma, aprende mi corriente: va y viene, sesenta veces por segundo. Y ayúdame con tres pruebas: los focos del pasto, el generador quemado del pueblo y mi receptor de tormentas.' },
        ], actions: [{ learn: 'ca_60hz' }, { codex: 'concepto:corriente_alterna' }, { codex: 'celebre:tesla' }, { flag: 'tesla_hablo' }, { toast: 'Nueva carta: CA · 60 Hz (toca a ritmo)' }] },
        { if: { all: [{ flag: 'tesla_libre' }, { notFlag: 'tesla_final' }] }, lines: [
          { who: 'tesla_1899', text: 'Las chispas volvieron a la bobina. Gracias.' },
          { who: 'tesla_1899', text: 'Mi sueño de energía sin cables para todos no se cumplió en mi vida. Pero la corriente alterna sí: es la que llega a tu casa.' },
          { who: 'tesla_1899', text: 'Toma mis notas de la pradera. Anota todo: lo que funciona y, sobre todo, lo que no.' },
        ], actions: [{ give: 'notas_colorado' }, { give: 'cantimplora', qty: 2 }, { codex: 'concepto:electroiman' }, { flag: 'tesla_final' }] },
        { if: { all: [{ flagsCount: ['exp_focos', 'exp_central', 'exp_tormenta'], min: 3 }, { notFlag: 'exp_circuito' }] }, lines: [
          { who: 'tesla_1899', text: 'Tres pruebas listas. Falta el tablero de la puerta del galpón: la Entropía revolvió los cables.' },
          { who: 'tesla_1899', text: 'Recuerda: de un polo de la pila al otro, pasando por lo que quieres prender. Y nunca un cable directo de polo a polo.' },
        ] },
        { if: { flag: 'exp_circuito' }, lines: [{ who: 'tesla_1899', text: 'El eco está adentro, junto a la bobina. Si se mete en ella, cierra el circuito justo y se calmará.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'tesla_1899', text: 'Descansa. Yo duermo dos horas por noche, pero no te lo recomiendo.' }], actions: [{ heal: true }, { toast: 'Tesla te cura' }] },
      ],
    },
    { kind: 'sign', id: 'cartel_peligro', x: 35, z: 14, model: 'sign',
      talks: [{ lines: [{ who: 'narrador', text: 'Un cartel clavado junto a la puerta: «PROHIBIDO PASAR. GRAN PELIGRO». Alguien agregó abajo, con lápiz: «De verdad».' }] }] },
    {
      kind: 'sign', id: 'exp_focos', x: 28, z: 24, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_focos' }, lines: [{ who: 'narrador', text: 'Focos clavados en el pasto, con un alambre enrollado y sin ningún cable hacia el galpón. Una nota de Tesla: «¿Por qué prenden? Electricidad y magnetismo».' }],
          actions: [{ reto: { concepts: ['electroiman', 'circuito'], count: 2, pass: 2, title: 'Los focos del pasto' }, onPass: [{ flag: 'exp_focos' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'Los focos parpadean y se apagan. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Los focos del pasto brillan bajito, sin un solo cable.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_central', x: 14, z: 16, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_central' }, lines: [{ who: 'narrador', text: 'El generador de la compañía, chamuscado. Un letrero: «Corriente ALTERNA. Prohibido pedir más de la cuenta (esto va para usted, señor Tesla)».' }],
          actions: [{ reto: { concepts: ['corriente_alterna'], count: 2, pass: 2, title: 'El generador quemado' }, onPass: [{ flag: 'exp_central' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'El generador echa humo. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El generador vuelve a zumbar. El pueblo tiene luz otra vez.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_tormenta', x: 43, z: 22, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_tormenta' }, lines: [{ who: 'narrador', text: 'El receptor de tormentas: un aparato que hace clic cada vez que cae un rayo, aunque sea a cientos de kilómetros. Una nota: «Los rayos se pueden escuchar».' }],
          actions: [{ reto: { concepts: ['rayos'], count: 2, pass: 2, title: 'El receptor de tormentas' }, onPass: [{ flag: 'exp_tormenta' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'El receptor solo hace ruido. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Clic… clic… clic. Una tormenta lejos, en las montañas.' }] },
      ],
    },
    {
      kind: 'sign', id: 'tablero_tesla', x: 34, z: 15, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_focos', 'exp_central', 'exp_tormenta'], min: 3 }, { notFlag: 'exp_circuito' }] },
          lines: [{ who: 'narrador', text: 'El tablero de la puerta: una pila, cables, interruptores y focos, todo revuelto por la estática. Para entrar, hay que cerrar los circuitos.' }],
          actions: [{ minijuego: { tipo: 'circuito', concepts: ['circuito', 'serie_paralelo'], title: 'El tablero del laboratorio' },
            onWin: [{ flag: 'exp_circuito' }, { give: 'cantimplora' }, { toast: '¡Circuitos cerrados! La puerta del laboratorio se abre' }], onLose: [{ toast: 'Sigue el camino de la corriente, de + a −, y vuelve a probar.' }] }] },
        { if: { flag: 'exp_circuito' }, lines: [{ who: 'narrador', text: 'El tablero del laboratorio. ¿Cerrar otro circuito?' }],
          actions: [{ minijuego: { tipo: 'circuito', concepts: ['circuito', 'serie_paralelo'], title: 'Otro circuito' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Un tablero con los cables revueltos. Tesla quiere primero sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_pinos', x: 4, z: 27, items: [{ id: 'cantimplora', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_pinos' },
    { kind: 'chest', id: 'cofre_lab', x: 44, z: 9, items: [{ id: 'cantimplora' }], coins: 20 },
    { kind: 'enemy', id: 'chispas_pueblo', x: 16, z: 24, group: ['rayo_globo', 'rayo_globo'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'focos_camino', x: 25, z: 22, group: ['foco_parpadeante', 'rayo_globo'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'chispas_pradera', x: 30, z: 26, group: ['rayo_globo', 'rayo_globo', 'rayo_globo'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'focos_norte', x: 26, z: 5, group: ['foco_parpadeante', 'foco_parpadeante'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_tormenta', x: 42, z: 26, group: ['rayo_globo', 'rayo_globo', 'foco_parpadeante'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'guardia_lab', x: 43, z: 17, group: ['foco_parpadeante', 'rayo_globo', 'rayo_globo'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'puerta_lab', x: 37, z: 14, zone: 'lab_tesla', to: [10, 17], label: 'Entrar al laboratorio',
      lockedUnless: { flag: 'exp_circuito' }, locked: 'La puerta zumba y chispea. Tesla dijo que primero hicieras sus pruebas y cerraras el tablero.',
    },
    { kind: 'exit', id: 'salida_archivo_ts', x: 2, z: 19, field: 'archivo', zone: 'vestibulo', to: [12, 12], label: 'Volver al Archivo' },
  ],
};

// ----- Dentro del laboratorio (arena): piso de tablas y la bobina gigante al centro -----
const lab: MapDef = {
  id: 'lab_tesla', name: 'Dentro del laboratorio', music: 'combate',
  rows: [
    '#####################',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#ffffffffZZZffffffff#',
    '#ffffffffZZZffffffff#',
    '#ffffffffZZZffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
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
  structures: [{ kind: 'bobina_gigante', x: 9, z: 8, w: 3, d: 3 }],
  theme: {
    sky: '#101828', fog: '#1a2234', fogDensity: 0.02, ambient: '#7a8aa8', sun: '#d8f0ff',
    tiles: { f: '#7a6a56', '#': '#5a4a3a', Z: '#5a4030' },
    props: { tree: '#4a8a3a', trunk: '#6a4a2a', rock: '#a8a090', building: '#8a7a64', roof: '#4a3e34' },
  },
  places: [{ id: 'adentro', name: 'Dentro del laboratorio', text: 'Huele a ozono, como después de una tormenta. La bobina zumba y el pelo se te para.', x: 10, z: 13, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_tesla', x: 10, z: 4, group: ['eco_tesla_1899'], level: 5, boss: true,
      intro: [
        { who: 'eco_tesla_1899', text: 'Toda la energía del mundo… y yo decido a quién le llega.' },
        { who: 'yo', text: 'Tesla quería energía para todos, no para uno solo.' },
        { who: 'eco_tesla_1899', text: '¿Para todos? ¡Que la pidan de rodillas!' },
        { who: 'tesla_1899', text: '(Desde la puerta) ¡Sus rayos giran: muévete! Y si se mete en la bobina, cierra el circuito justo.' },
      ],
      onWin: [{ flag: 'tesla_libre' }, { celebre: 'tesla' }, { fichas: 2 }, { give: 'bobina_tesla' }, { toast: '¡El eco se calma: Tesla queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_tesla_libre', x: 10, z: 13, unit: 'c_tesla', if: { flag: 'tesla_libre' },
      talks: [
        { if: { notFlag: 'tesla_libre_hablo' }, lines: [
          { who: 'c_tesla', text: 'La energía debería ser de todos. Llévala lejos.' },
          { who: 'c_tesla', text: 'La Entropía quería que la corriente tuviera un dueño. Pero un circuito solo funciona si el camino se cierra para todos.' },
          { who: 'c_tesla', text: 'Hay más luces en el Archivo, y más ideas esperando. Ve cuando estés listo.' },
        ], actions: [{ flag: 'tesla_libre_hablo' }] },
        { lines: [{ who: 'c_tesla', text: 'Si quieres entender el universo, piensa en energía, frecuencia y vibración.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_lab', x: 10, z: 18, zone: 'colorado', to: [37, 15], label: 'Salir del laboratorio', lockedUnless: { flag: 'tesla_libre' }, locked: 'Las chispas tapan la puerta: no te dejan salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'ciencia_tesla', name: 'Ciencia: los rayos de Tesla', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz eléctrica hacia Colorado Springs, 1899', done: { flag: 'zona:colorado' }, target: 'portal_tesla', zone: 'vestibulo' },
      { text: 'Habla con Czito junto al laboratorio', done: { flag: 'czito_hablo' }, target: 'npc_czito', zone: 'colorado' },
      { text: 'Encuentra a Nikola Tesla en la pradera', done: { flag: 'tesla_hablo' }, target: 'npc_tesla', zone: 'colorado' },
      { text: 'Haz las tres pruebas: los focos, el generador y el receptor', done: { flagsCount: ['exp_focos', 'exp_central', 'exp_tormenta'], min: 3 } },
      { text: 'Cierra los circuitos del tablero', done: { flag: 'exp_circuito' }, target: 'tablero_tesla', zone: 'colorado' },
      { text: 'Vence al eco de Tesla en el laboratorio', done: { flag: 'tesla_libre' }, target: 'puerta_lab', zone: 'colorado' },
      { text: 'Habla con Tesla, ya libre', done: { flag: 'tesla_libre_hablo' }, target: 'npc_tesla_libre', zone: 'lab_tesla' },
      { text: 'Vuelve con Tesla en la pradera', done: { flag: 'tesla_final' }, target: 'npc_tesla', zone: 'colorado' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_tesla' }, { toast: 'Época completa: Colorado Springs, 1899. Tesla se une a tus célebres.' }],
  },
  {
    id: 'pinos_escondidos', name: 'Entre los pinos', startIf: { flag: 'czito_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido entre los pinos, al pie de la montaña', done: { flag: 'secreto_pinos' } }],
    reward: [{ coins: 20 }],
  },
];

export const TESLA = { units, abilities, items, maps: [colorado, lab], concepts, challenges, celebrities: [], landmarks, quests };
