// Arte, época 7: Praga, 28 de octubre de 1787, la víspera del estreno de Don Giovanni. Mozart tiene 31 años y la
// ciudad lo adora: en enero no se hablaba de otra cosa que de Las bodas de Fígaro, y por eso le encargaron una ópera
// nueva. Se aloja en la posada de los Tres Leones de Oro, en el Mercado del Carbón, y a veces en la Bertramka, la casa
// de campo de sus amigos los Dušek, entre las viñas de Smíchov. La ciudad: el Castillo en la colina con la catedral
// de San Vito a medio hacer, Malá Strana con la iglesia de San Nicolás, el Puente de Piedra sobre el Moldava con sus
// estatuas y sus torres, y la Ciudad Vieja con la plaza, la iglesia de Týn, el reloj astronómico, el Mercado de la
// Fruta y el Teatro Nostitz. La Entropía soltó aquí al eco de Mozart, que quiere una sola nota para siempre: las
// máscaras del baile andan solas, las pelucas caminan y ningún acorde suena afinado. Hay tres pruebas (la ópera, la
// música de la ciudad y el compositor), el minijuego El acorde y el eco en el jardín de la Bertramka, donde se
// transforma en la estatua del Comendador e invoca La flauta mágica. Rigor: escolar.
// Licencia: según Constanze, la obertura se escribió la noche antes del estreno; el juego pasa ese día.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import type { AcordeDef } from '../../../game/acorde';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Mozart)
  { id: 'carta_triada', name: 'Tríada', icon: 'triple', field: 'arte', description: 'Un golpe en fila que atraviesa a los enemigos, como tres notas que suenan juntas: la raíz, la tercera y la quinta. En el QTE, repite la secuencia.', element: 'ingenio', kind: 'attack', shape: 'line', range: 4, power: 6, cost: 3, cooldown: 2, fx: 'bolt', qte: 'secuencia', color: '#e8c040', concept: 'acordes' },
  // Enemigos
  { id: 'minue_enmascarado', name: 'Minué enmascarado', field: 'arte', description: 'Baila alrededor del héroe con pasitos de minué hasta marearlo.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#d8a030', status: [{ id: 'confundido', turns: 1, chance: 0.2 }] },
  { id: 'polvo_arroz', name: 'Polvo de arroz', field: 'arte', description: 'Un golpe de peluca que suelta una nube blanca de polvo.', element: 'fisico', kind: 'attack', shape: 'single', range: 1, power: 6, cost: 1, cooldown: 1, fx: 'slash', color: '#f4f2ec', status: [{ id: 'ralentizado', turns: 1, chance: 0.25 }] },
  { id: 'dame_la_mano', name: 'Dame la mano', field: 'arte', description: 'Una mano de piedra, helada, que aprieta y no suelta.', element: 'fisico', kind: 'attack', shape: 'single', range: 1, power: 7, cost: 1, cooldown: 1, fx: 'slash', color: '#b8b4a8', status: [{ id: 'aturdido', turns: 1, chance: 0.2 }] },
];

const items: ItemDef[] = [
  { id: 'entrada_estreno', name: 'Entrada del estreno', field: 'arte', kind: 'reliquia', rarity: 'historico', color: '#e8c040', perks: { energy: 0.05, allyPower: 0.04 },
    description: 'Una entrada para el Teatro Nostitz, el 29 de octubre de 1787: «Il dissoluto punito, ossia il Don Giovanni».',
    lore: 'Esa noche dirigió el propio Mozart, desde el clave. Al entrar lo recibieron con tres aplausos seguidos, y al final, según los diarios de Praga, con gritos de bravo. En Viena, al año siguiente, la ópera gustó mucho menos.' },
  { id: 'buchta', name: 'Buchta', field: 'arte', kind: 'consumible', description: 'Un bollo checo horneado, relleno de mermelada de ciruela o de requesón. Recupera 25 de vida.', heal: 25, color: '#e8b860' },
];

const MOZ_MODEL: UnitDef['model'] = { skin: '#f4d4bc', body: '#a8302a', legs: '#e8e0d0', accent: '#e8c040', hair: { style: 'queue', color: '#ecebe8' }, top: 'coat', accessories: ['cravat'], boots: '#16161c', mouth: 'grin', eyeShape: 'big', gear: { main: { shape: 'baton', color: '#f4f0e8' } } };

const units: UnitDef[] = [
  {
    id: 'mozart_1787', name: 'Mozart', title: 'Compositor, 31 años', field: 'arte',
    model: MOZ_MODEL,
    stats: { hp: 24, atk: 5, def: 3, mov: 3, spd: 6, energy: 7 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Salzburgo y a los seis años ya tocaba para la emperatriz. Vive en Viena, donde lo admiran pero le pagan poco; en Praga, en cambio, lo reciben como a un rey. Habla rápido, se ríe fuerte y compone en la cabeza mientras juega al billar.',
  },
  {
    id: 'constanze', name: 'Constanze Mozart', title: 'Su esposa', field: 'arte',
    model: { skin: '#f4d0b8', body: '#3a5a8a', legs: '#3a5a8a', accent: '#f4f0e8', hair: { style: 'updo', color: '#2a1a14' }, top: 'dress', accessories: ['collar'], accessoryColor: '#f4f0e8', mouth: 'smile' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Cantante, como sus hermanas. Se casó con Wolfgang en 1782, contra la voluntad del padre de él. Lo acompaña a Praga embarazada de su cuarta hija, y es la que cuenta mejor que nadie cómo trabaja su marido.',
  },
  {
    id: 'guardasoni', name: 'Domenico Guardasoni', title: 'Director de la compañía de ópera', field: 'arte',
    model: { skin: '#e8c0a0', body: '#2a2a3a', legs: '#2a2a3a', accent: '#c8a040', hair: { style: 'periwig', color: '#e8e6e0' }, top: 'coat', accessories: ['cravat'], boots: '#16161c', mouth: 'serious', build: 'fat', gear: { main: { shape: 'scroll', color: '#f0e4c4' } } },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'Dirige la compañía italiana que canta en el Teatro Nostitz. Fue él quien firmó con Mozart el contrato de la ópera nueva: cien ducados. Cuatro años más tarde le encargará su última ópera, La clemenza di Tito.',
  },
  {
    id: 'josepha_dusek', name: 'Josepha Dušek', title: 'Soprano, dueña de la Bertramka', field: 'arte',
    model: { skin: '#f4d0b8', body: '#8a3a5a', legs: '#8a3a5a', accent: '#e8c040', hair: { style: 'ringlets', color: '#4a2a1a' }, top: 'dress', accessories: ['earrings', 'collar'], accessoryColor: '#f4f0e8', mouth: 'smirk', gear: { main: { shape: 'fan', color: '#e8c040' } } },
    stats: { hp: 20, atk: 4, def: 2, mov: 3, spd: 6, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'La cantante más famosa de Praga, amiga de Mozart desde Salzburgo. Con su marido, el pianista František Dušek, tiene una casa de campo entre viñas, la Bertramka, donde Mozart se queda cuando quiere trabajar tranquilo.',
  },
  {
    id: 'luigi_bassi', name: 'Luigi Bassi', title: 'El primer Don Giovanni, 21 años', field: 'arte',
    model: { skin: '#e8c0a0', body: '#1e1e28', legs: '#1e1e28', accent: '#c8302a', hair: { style: 'wavy', color: '#2a1a14' }, top: 'coat', accessories: ['cravat'], accessoryColor: '#f4f0e8', boots: '#16161c', mouth: 'smirk', gear: { main: { shape: 'sword', color: '#c8c8d0' } } },
    stats: { hp: 22, atk: 5, def: 2, mov: 3, spd: 6, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Barítono de la compañía, buen actor y buen mozo. Mañana canta el papel de Don Giovanni; Mozart escribió la parte pensando en su voz.',
  },
  {
    id: 'arpista', name: 'Arpista de la calle', title: 'Toca en las tabernas', field: 'arte',
    model: { skin: '#d8a882', body: '#5a4a3a', legs: '#3a3028', accent: '#8a6a44', hair: { style: 'messy', color: '#6a5a4a' }, accessories: ['hat', 'stubble'], accessoryColor: '#2a2420', top: 'vest', mouth: 'smile', gear: { main: { shape: 'guitar', color: '#8a5a2a' } } },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 4, energy: 4 }, element: 'ingenio', abilities: [],
    bio: 'En Praga hay músicos en cada esquina: arpistas, violinistas, cornetas. Éste se sabe de memoria todas las melodías de Fígaro, porque es lo que la gente pide.',
  },
  {
    id: 'mascara_baile', name: 'Máscara del baile', title: 'Nadie sabe quién va debajo', field: 'arte',
    model: { shape: 'monster', monster: 'mascara_baile', skin: '#f4f0e8', body: '#1e1a2a', accent: '#d8a030', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 14, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['minue_enmascarado'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'buchta', chance: 0.2 }],
    bio: 'Una de las máscaras de la fiesta del primer acto, que la Entropía echó a volar sin nadie adentro. Baila un minué en el aire y se ríe detrás de su media cara.',
    lesson: 'En el final del primer acto de Don Giovanni, en la fiesta, suenan a la vez tres orquestas pequeñas en el escenario, cada una con un baile distinto y en compases distintos: un minué, una contradanza y un vals campesino. Tres personajes enmascarados entran a desenmascarar al seductor.',
  },
  {
    id: 'peluca_empolvada', name: 'Peluca empolvada', title: 'Una peluca de corte que camina sola', field: 'arte',
    model: { shape: 'monster', monster: 'peluca', skin: '#ecebe8', body: '#ecebe8', accent: '#a8302a', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['polvo_arroz'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Una peluca blanca de las que se usan en la corte, con sus rulos y su coleta. La Entropía le puso piernas, y ahora pasea por la Ciudad Vieja soltando polvo.',
    lesson: 'En el siglo XVIII los hombres elegantes usaban peluca o se empolvaban el pelo con polvo de arroz o de almidón, para que se viera blanco. Mozart se peinaba con coleta y se hacía empolvar; en sus cuentas aparecen los gastos del peluquero.',
  },
  {
    id: 'eco_mozart_1787', name: 'El eco de Mozart', title: 'Una sola nota, para siempre', field: 'arte',
    model: { ...MOZ_MODEL, mouth: 'frown', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'baton', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 76, atk: 7, def: 4, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['dame_la_mano', 'minue_enmascarado', 'polvo_arroz'],
    special: { name: 'Baile de máscaras', shout: '¡Que entren las máscaras, y que nadie se quite la suya!', color: '#d8a030', every: 13, steps: [
      { kind: 'summon', ids: ['mascara_baile'] }, { kind: 'zones', at: 0.4, pattern: 'cruz', power: 5, color: '#d8a030' } ] },
    boss: true, xp: 120, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El Comendador de piedra', text: 'Suenan dos acordes en re menor, como golpes en una puerta. El eco se queda quieto, se pone gris y pesado… y se vuelve la estatua del Comendador, con la mano de piedra tendida.', minijuego: 'acorde',
        arena: { sky: '#1a2238', fog: '#2a3048', light: '#a8b8ff' },
        model: { shape: 'monster', monster: 'comendador', skin: '#b8b4a8', body: '#b8b4a8', accent: '#8a867c', eyes: '#c23cff', scale: 1.25 },
        summon: ['peluca_empolvada', 'mascara_baile'] },
      { atHp: 0.3, name: 'La flauta mágica', text: 'La estatua se agrieta. Desde adentro suena una flauta: la música de una ópera que Mozart todavía no escribió.', haste: 1.15, special: INVOCACIONES.mozart,
        hazard: { name: 'Las llamas del final', every: 4, count: 3, power: 5, color: '#ff7a2a', status: [{ id: 'quemado', turns: 1, chance: 0.25 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Mozart. Encontró una nota que le gusta y no quiere soltarla: una sola, para siempre, sin acordes, sin melodía, sin silencio.',
    lesson: 'Una nota sola no hace música. La música aparece cuando las notas se juntan (eso es la armonía) y cuando se suceden en el tiempo (eso es la melodía). Mozart decía que lo difícil no es encontrar las notas, sino elegir cuáles van juntas.',
    exam: ['acordes', 'vida_mozart'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'don_giovanni', field: 'arte', name: 'Don Giovanni', topic: 'mozart',
    summary: 'Don Giovanni es una ópera de Mozart con libreto (la letra) de Lorenzo Da Ponte, estrenada en el Teatro Nostitz de Praga el 29 de octubre de 1787, con el propio Mozart dirigiendo. Cuenta la historia de Don Juan, un noble seductor que engaña a todas las mujeres que encuentra y se burla de todos. Al principio mata en duelo al Comendador, el padre de una de ellas. Más tarde, en el cementerio, ve la estatua del muerto y, en broma, la invita a cenar. La estatua acepta, llega a la cena, le pide que se arrepienta, y como él se niega, se lo lleva al infierno entre llamas. Mozart la llamó dramma giocoso, drama alegre: mezcla lo cómico (su criado Leporello) con lo terrible (la estatua). La historia de Don Juan nació en España: se atribuye a Tirso de Molina, en El burlador de Sevilla y convidado de piedra, hacia 1630.',
    example: ['En el aria del catálogo, Leporello le muestra a una de las engañadas la lista de su amo, país por país: en España, «mil y tres».', 'La obertura empieza con los acordes de la estatua, en re menor, y después se vuelve rápida y alegre, en re mayor: el final y el principio de la historia, en dos minutos.'] },
  { id: 'intervalos', field: 'arte', name: 'Los intervalos', topic: 'mozart',
    summary: 'En el teclado, de una tecla a la siguiente, blanca o negra, hay un semitono. Doce semitonos hacen una octava: la nota vuelve a llamarse igual, pero más aguda, porque su cuerda vibra el doble de rápido. La distancia entre dos notas se llama intervalo y se nombra con dos datos. El primero son las letras que abarca: de Do a Mi (Do, Re, Mi) es una tercera; de Do a Sol, una quinta. El segundo son los semitonos: de Do a Mi hay cuatro (tercera mayor), y de Re a Fa solo tres (tercera menor), porque entre Mi y Fa no hay tecla negra. Lo mismo pasa entre Si y Do. La quinta justa mide siete semitonos y la octava doce. El tritono mide seis, justo la mitad de la octava, y suena tan inestable que lo llamaban «el diablo en la música».',
    example: ['«Estrellita, ¿dónde estás?», que Mozart variaba de doce maneras, empieza con un salto de quinta: Do, Do, Sol, Sol.', 'Una cuerda que vibra 2 veces mientras otra vibra 1 suena una octava más arriba; con 3 contra 2, una quinta. Así descubrió Pitágoras que la música tiene números.'] },
  { id: 'acordes', field: 'arte', name: 'Los acordes', topic: 'mozart', ability: 'carta_triada',
    summary: 'Un acorde son varias notas que suenan a la vez. El más común es la tríada: tres notas apiladas de tercera en tercera, la raíz, la tercera y la quinta (Do, Mi, Sol). Su tipo depende de las dos terceras. Si abajo va la tercera mayor (4 semitonos) y arriba la menor (3), el acorde es mayor y suena luminoso, como Do mayor. Al revés, 3 y después 4, es menor y suena más oscuro, como Re menor. Con dos terceras menores (3 + 3) es disminuido, tenso, y con dos mayores (4 + 4) aumentado, como suspendido en el aire. Para pasar de mayor a menor basta con bajar un semitono la nota del medio. La música de Mozart está hecha casi toda de acordes mayores y menores; los disminuidos los guarda para el miedo.',
    example: ['De Re mayor (Re, Fa♯, La) a Re menor (Re, Fa, La) solo cambia una nota, y la música pasa de la fiesta a la tragedia.', 'Cuando la estatua entra a la cena, Mozart pone un acorde disminuido con otra tercera menor encima (una séptima disminuida), el sonido del miedo en la ópera de su tiempo.'] },
  { id: 'clasicismo', field: 'arte', name: 'La música clásica de Praga y Viena', topic: 'mozart',
    summary: 'Entre 1750 y 1820, más o menos, la música buscó lo claro y lo equilibrado: melodías que se pueden cantar, frases que se responden como preguntas y respuestas, y formas ordenadas como la sonata. Es el Clasicismo, y sus tres grandes son Haydn, Mozart y Beethoven, la primera escuela de Viena. Nacieron la sinfonía para orquesta y el cuarteto de cuerdas, y el pianoforte, que suena fuerte o suave según cómo se toque, empezó a reemplazar al clave. Una ópera tiene obertura (la música del principio), recitativos (partes casi habladas que hacen avanzar la historia), arias (donde un personaje se detiene a cantar lo que siente) y conjuntos de varias voces. Praga era una ciudad de músicos: un viajero inglés llamó a Bohemia «el conservatorio de Europa», porque en las escuelas de los pueblos los niños aprendían a tocar.',
    example: ['El Teatro Nostitz, abierto en 1783, es el único teatro que queda en pie, casi igual, donde Mozart dirigió una ópera suya.', 'Haydn le dijo al padre de Mozart: «Su hijo es el compositor más grande que conozco, en persona o de nombre».'] },
  { id: 'vida_mozart', field: 'arte', name: 'Mozart, el niño prodigio', topic: 'mozart',
    summary: 'Wolfgang Amadeus Mozart nació en Salzburgo en 1756. Su padre, Leopold, era violinista y maestro, y lo llevó desde los seis años de gira por Europa con su hermana Nannerl, tocando para emperadores y reyes. A los ocho escribió su primera sinfonía, en Londres; a los catorce oyó en la Capilla Sixtina una obra que el Papa no dejaba copiar, el Miserere de Allegri, y la escribió de memoria. En 1781 se instaló en Viena por su cuenta, sin patrón fijo, algo raro en su tiempo. Escribió más de seiscientas obras de todo tipo, óperas, sinfonías, conciertos, música de cámara y misas, y el catálogo de Köchel las numera (por eso se citan con una K). Murió en Viena en 1791, a los 35 años, dejando el Réquiem sin terminar. Su padre había muerto en mayo de 1787, pocos meses antes de Don Giovanni.',
    example: ['En 1791 estrenó dos óperas: La clemenza di Tito, en Praga, y La flauta mágica, en Viena.', 'Cuando murió, en la iglesia de San Nicolás de Praga se hizo una misa por él con unas cuatro mil personas.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'arte' } as ChallengeDef);
const ac = (x: AcordeDef) => x;
const challenges: ChallengeDef[] = [
  // El acorde: el intervalo
  r({ id: 'mz_iv_1', concept: 'intervalos', kind: 'acorde', prompt: 'De Do a Mi. Cuenta las teclas, blancas y negras, desde la que sigue a Do.',
    acorde: ac({ modo: 'intervalo', notas: ['Do', 'Mi'] }),
    explain: 'Cuatro semitonos: Do♯, Re, Mi♭ y Mi. Abarca tres letras (Do, Re, Mi), así que es una tercera; con cuatro semitonos, mayor.' }),
  r({ id: 'mz_iv_2', concept: 'intervalos', kind: 'acorde', prompt: 'La melodía que Mozart variaba de doce maneras («Estrellita, ¿dónde estás?») empieza en Do y salta a Sol.',
    acorde: ac({ modo: 'intervalo', notas: ['Do', 'Sol'], obra: 'Mozart, Doce variaciones sobre «Ah, vous dirai-je, maman» (hacia 1781)' }),
    explain: 'Siete semitonos, y de Do a Sol hay cinco letras: una quinta justa. Es el salto de «Es-tre-lli-ta»: dos veces Do y dos veces Sol.' }),
  r({ id: 'mz_iv_3', concept: 'intervalos', kind: 'acorde', prompt: 'De Re a Fa también hay tres letras, como de Do a Mi. ¿Mide lo mismo?', level: 2,
    acorde: ac({ modo: 'intervalo', notas: ['Re', 'Fa'] }),
    explain: 'No: tres semitonos (Mi♭, Mi y Fa), una tercera menor. Entre Mi y Fa no hay tecla negra, por eso es más corta que de Do a Mi.' }),
  r({ id: 'mz_iv_4', concept: 'intervalos', kind: 'acorde', prompt: 'Dos teclas blancas pegadas, sin ninguna negra en medio.', level: 2,
    acorde: ac({ modo: 'intervalo', notas: ['Mi', 'Fa'] }),
    explain: 'Un solo semitono: segunda menor. Lo mismo pasa entre Si y Do: son los dos únicos pares de blancas sin una negra entre ellas.' }),
  r({ id: 'mz_iv_5', concept: 'intervalos', kind: 'acorde', prompt: 'De un Do al Do siguiente.', level: 2,
    acorde: ac({ modo: 'intervalo', notas: ['Do', 'Do'] }),
    explain: 'Doce semitonos: la octava. Se llaman igual porque la cuerda de arriba vibra exactamente el doble de rápido, y suenan tan parecidas que casi se confunden.' }),
  r({ id: 'mz_iv_6', concept: 'intervalos', kind: 'acorde', prompt: 'El intervalo que los músicos antiguos llamaban «el diablo en la música».', level: 3,
    acorde: ac({ modo: 'intervalo', notas: ['Fa', 'Si'] }),
    explain: 'Seis semitonos, justo la mitad de la octava: el tritono (tres tonos enteros). Suena inestable, como si pidiera moverse a otra nota.' }),
  // El acorde: armar la tríada
  r({ id: 'mz_co_1', concept: 'acordes', kind: 'acorde', prompt: 'El acorde más sencillo del teclado. Toca la raíz, su tercera mayor y su quinta.',
    acorde: ac({ modo: 'construir', raiz: 'Do', tipo: 'mayor' }),
    explain: 'Do, Mi y Sol, todas blancas. De Do a Mi hay 4 semitonos (tercera mayor) y de Mi a Sol, 3 (tercera menor): mayor es 4 + 3.' }),
  r({ id: 'mz_co_2', concept: 'acordes', kind: 'acorde', prompt: 'La obertura de Don Giovanni empieza con acordes fuertes, como golpes en una puerta: los de la estatua.', level: 2,
    acorde: ac({ modo: 'construir', raiz: 'Re', tipo: 'menor', obra: 'Mozart, Don Giovanni, la obertura (1787)' }),
    explain: 'Re, Fa y La: 3 semitonos y después 4. Re menor es la tonalidad del Comendador, y también la del Réquiem.' }),
  r({ id: 'mz_co_3', concept: 'acordes', kind: 'acorde', prompt: 'Después de la introducción lenta, la obertura se vuelve rápida y alegre. Cambia una sola nota del acorde de la estatua.', level: 2,
    acorde: ac({ modo: 'construir', raiz: 'Re', tipo: 'mayor', obra: 'Mozart, Don Giovanni, la obertura (1787)' }),
    explain: 'Re, Fa♯ y La. Para pasar de menor a mayor se sube un semitono la nota del medio: Fa pasa a Fa♯, y la tragedia se vuelve fiesta.' }),
  r({ id: 'mz_co_4', concept: 'acordes', kind: 'acorde', prompt: 'Dentro de cuatro años, Mozart va a empezar La flauta mágica con tres acordes solemnes. Arma el primero.', level: 3,
    acorde: ac({ modo: 'construir', raiz: 'Mib', tipo: 'mayor', obra: 'Mozart, La flauta mágica (1791)' }),
    explain: 'Mi♭, Sol y Si♭: dos negras y una blanca. Tres bemoles en la tonalidad y tres acordes al empezar: Mozart era masón, y los masones veneraban el número tres.' }),
  r({ id: 'mz_co_5', concept: 'acordes', kind: 'acorde', prompt: 'Un acorde de dos terceras menores, una encima de la otra.', level: 3,
    acorde: ac({ modo: 'construir', raiz: 'Si', tipo: 'disminuido' }),
    explain: 'Si, Re y Fa: 3 + 3 semitonos. Es el acorde que se forma sobre la séptima nota de la escala de Do mayor; suena tenso y pide resolver en Do.' }),
  // El acorde: reconocer
  r({ id: 'mz_re_1', concept: 'acordes', kind: 'acorde', prompt: 'La Pequeña serenata nocturna, que Mozart terminó en agosto de este año, empieza subiendo por estas tres notas.',
    acorde: ac({ modo: 'reconocer', notas: ['Sol', 'Si', 'Re'], obra: 'Mozart, Pequeña serenata nocturna (1787)' }),
    explain: 'Sol, Si y Re: 4 semitonos y después 3. Sol mayor, la tonalidad de la serenata, que suena luminosa.' }),
  r({ id: 'mz_re_2', concept: 'acordes', kind: 'acorde', prompt: 'Las notas del Comendador.',
    acorde: ac({ modo: 'reconocer', notas: ['Re', 'Fa', 'La'] }),
    explain: '3 + 4: Re menor. La tercera menor abajo es la que lo hace sonar oscuro.' }),
  r({ id: 'mz_re_3', concept: 'acordes', kind: 'acorde', prompt: 'Don Giovanni le canta a Zerlina «Là ci darem la mano» («Ahí nos daremos la mano»). El dúo está en este acorde.', level: 2,
    acorde: ac({ modo: 'reconocer', notas: ['La', 'Do#', 'Mi'], obra: 'Mozart, Don Giovanni, «Là ci darem la mano» (1787)' }),
    explain: 'La, Do♯ y Mi: 4 + 3, La mayor. Es uno de los dúos más famosos de la ópera; Beethoven y Chopin escribieron variaciones sobre él.' }),
  r({ id: 'mz_re_4', concept: 'acordes', kind: 'acorde', prompt: 'El año que viene Mozart va a escribir una sinfonía en este acorde, una de las pocas suyas en tono menor.', level: 2,
    acorde: ac({ modo: 'reconocer', notas: ['Sol', 'Sib', 'Re'], obra: 'Mozart, Sinfonía n.º 40 (1788)' }),
    explain: 'Sol, Si♭ y Re: 3 + 4, Sol menor. De sus 41 sinfonías, solo dos están en tono menor, y las dos en sol menor: la 25 y la 40.' }),
  r({ id: 'mz_re_5', concept: 'acordes', kind: 'acorde', prompt: 'Dos terceras mayores apiladas.', level: 3,
    acorde: ac({ modo: 'reconocer', notas: ['Do', 'Mi', 'Sol#'] }),
    explain: '4 + 4: Do aumentado. Suena como algo sin terminar, flotando; se usa poco, para dar suspenso.' }),
  r({ id: 'mz_re_6', concept: 'acordes', kind: 'acorde', prompt: 'Cuando la estatua entra a la cena, suenan acordes tensos como éste.', level: 3,
    acorde: ac({ modo: 'reconocer', notas: ['Fa#', 'La', 'Do'] }),
    explain: 'Fa♯, La y Do: 3 + 3, disminuido. En esa escena Mozart le suma otra tercera menor encima (una séptima disminuida): el sonido del miedo en la ópera de su tiempo.' }),
  // Don Giovanni
  r({ id: 'mz_dg_1', concept: 'don_giovanni', kind: 'opcion', prompt: '¿Dónde se estrenó Don Giovanni?',
    options: ['En Praga, en el teatro del conde Nostitz', 'En Viena, en el palacio del emperador', 'En Salzburgo, en la catedral', 'En Londres, en el Globo'], answer: 0,
    explain: 'En el Teatro Nostitz de Praga, el 29 de octubre de 1787. Praga le encargó la ópera porque allí Las bodas de Fígaro había sido un éxito enorme.' }),
  r({ id: 'mz_dg_2', concept: 'don_giovanni', kind: 'vf', prompt: 'La historia de Don Juan, el seductor que invita a cenar a una estatua, nació en España.', answer: true,
    explain: 'Verdadero: se atribuye a Tirso de Molina, que la contó en El burlador de Sevilla y convidado de piedra, hacia 1630. Da Ponte y Mozart la retomaron siglo y medio después.' }),
  r({ id: 'mz_dg_3', concept: 'don_giovanni', kind: 'opcion', prompt: '¿Quién escribió el libreto, la letra, de Don Giovanni?',
    options: ['Lorenzo Da Ponte', 'Shakespeare', 'Cervantes', 'Constanze Mozart'], answer: 0,
    explain: 'Da Ponte, un poeta italiano que trabajaba en Viena. También escribió para Mozart Las bodas de Fígaro y Così fan tutte.' }),
  r({ id: 'mz_dg_4', concept: 'don_giovanni', kind: 'opcion', prompt: 'Según contó Constanze, ¿cuándo escribió Mozart la obertura?', level: 2,
    options: ['La noche antes del estreno', 'Un año antes', 'Después del estreno', 'Nunca: la escribió otro'], answer: 0,
    explain: 'La escribió de noche, la víspera, mientras ella le contaba cuentos y le servía ponche para que no se durmiera. Los copistas sacaron las partes en la mañana y la orquesta la tocó casi sin ensayar.' }),
  r({ id: 'mz_dg_5', concept: 'don_giovanni', kind: 'opcion', prompt: 'En el aria del catálogo, Leporello cuenta las conquistas de su amo país por país. ¿Cuántas en España?', level: 3,
    options: ['Mil y tres', 'Cien', 'Siete', 'Una'], answer: 0,
    explain: '«Ma in Ispagna son già mille e tre»: en España, ya mil y tres. Leporello lleva la lista en un libro, como un contador.' }),
  // La música clásica
  r({ id: 'mz_cl_1', concept: 'clasicismo', kind: 'opcion', prompt: '¿Qué tres compositores forman la primera escuela de Viena, la del Clasicismo?',
    options: ['Haydn, Mozart y Beethoven', 'Bach, Vivaldi y Händel', 'Chopin, Liszt y Schumann', 'Verdi, Puccini y Rossini'], answer: 0,
    explain: 'Haydn fue amigo y maestro de los otros dos. Bach, Vivaldi y Händel son del Barroco, antes; Chopin, Liszt y Schumann, del Romanticismo, después.' }),
  r({ id: 'mz_cl_2', concept: 'clasicismo', kind: 'opcion', prompt: 'En una ópera, ¿qué es un recitativo?',
    options: ['Una parte casi hablada que hace avanzar la historia', 'La canción más larga y lucida', 'La música del principio, sin cantantes', 'El baile del final'], answer: 0,
    explain: 'En el recitativo los personajes conversan casi hablando, acompañados por el clave. En el aria se detienen a cantar lo que sienten, y la obertura es la música del principio.' }),
  r({ id: 'mz_cl_3', concept: 'clasicismo', kind: 'vf', prompt: 'Un viajero inglés llamó a Bohemia «el conservatorio de Europa», porque hasta en los pueblos los niños aprendían música.', answer: true, level: 2,
    explain: 'Verdadero: Charles Burney, en 1772. En las escuelas de los pueblos checos se enseñaba a leer, a escribir y a tocar, y las orquestas de media Europa estaban llenas de músicos de Bohemia.' }),
  r({ id: 'mz_cl_4', concept: 'clasicismo', kind: 'opcion', prompt: '¿Qué instrumento de teclado va reemplazando al clave en tiempos de Mozart?', level: 2,
    options: ['El pianoforte, que suena fuerte o suave según cómo se toque', 'El órgano', 'El acordeón', 'El sintetizador'], answer: 0,
    explain: 'El clave pellizca las cuerdas y suena siempre igual de fuerte. El pianoforte las golpea con martillos: piano es suave y forte, fuerte.' }),
  // Mozart
  r({ id: 'mz_vi_1', concept: 'vida_mozart', kind: 'opcion', prompt: '¿Dónde nació Mozart?',
    options: ['En Salzburgo', 'En Praga', 'En Viena', 'En Bonn'], answer: 0,
    explain: 'En Salzburgo, en 1756. En Viena vivió desde 1781, y en Bonn nació Beethoven.' }),
  r({ id: 'mz_vi_2', concept: 'vida_mozart', kind: 'opcion', prompt: '¿A qué edad escribió Mozart su primera sinfonía?',
    options: ['A los 8 años', 'A los 20', 'A los 35', 'A los 50'], answer: 0,
    explain: 'A los 8, en Londres, durante la gira en la que su padre lo mostraba por Europa junto a su hermana Nannerl.' }),
  r({ id: 'mz_vi_3', concept: 'vida_mozart', kind: 'vf', prompt: 'De chico, Mozart escuchó en la Capilla Sixtina una obra que estaba prohibido copiar, y la escribió de memoria.', answer: true, level: 2,
    explain: 'Verdadero: el Miserere de Allegri, en 1770, a los 14 años. Lo anotó al volver a la posada y lo corrigió escuchándolo una segunda vez.' }),
  r({ id: 'mz_vi_4', concept: 'vida_mozart', kind: 'opcion', prompt: '¿Cuántos años vivió Mozart?', level: 2,
    options: ['35', '80', '17', '60'], answer: 0,
    explain: 'De 1756 a 1791. En esos 35 años escribió más de seiscientas obras; el catálogo de Köchel las numera, por eso se citan con una K y un número.' }),
  r({ id: 'mz_vi_5', concept: 'vida_mozart', kind: 'opcion', prompt: 'Cuando Mozart murió, en 1791, ¿dónde se hizo una misa por él con unas cuatro mil personas?', level: 3,
    options: ['En San Nicolás, en Praga', 'En Notre Dame, en París', 'En San Pedro, en Roma', 'En la catedral de Salzburgo'], answer: 0,
    explain: 'En San Nicolás de Malá Strana, donde él había tocado el órgano en 1787. En Viena, en cambio, lo enterraron sin ceremonia, en una tumba común.' }),
  // Intervalos y acordes (preguntas)
  r({ id: 'mz_in_1', concept: 'intervalos', kind: 'opcion', prompt: '¿Cuántos semitonos tiene una octava?',
    options: ['12', '8', '7', '10'], answer: 0,
    explain: 'Doce: siete teclas blancas y cinco negras. El nombre de octava viene de las letras: de Do a Do se cuentan ocho.' }),
  r({ id: 'mz_in_2', concept: 'intervalos', kind: 'vf', prompt: 'De Mi a Fa hay un solo semitono, porque entre ellas no hay tecla negra.', answer: true,
    explain: 'Verdadero. Pasa también entre Si y Do. Todas las demás blancas vecinas están a dos semitonos.' }),
  r({ id: 'mz_ac_1', concept: 'acordes', kind: 'opcion', prompt: '¿Qué es una tríada?',
    options: ['Tres notas apiladas de tercera en tercera', 'Tres instrumentos que tocan juntos', 'Una ópera en tres actos', 'Tres compases seguidos'], answer: 0,
    explain: 'La raíz, la tercera y la quinta, como Do, Mi y Sol.' }),
  r({ id: 'mz_ac_2', concept: 'acordes', kind: 'opcion', prompt: '¿En qué se diferencia un acorde mayor de uno menor?', level: 2,
    options: ['En la tercera de abajo: mayor (4 semitonos) o menor (3)', 'En cuántas notas tiene', 'En lo fuerte que se toca', 'En que el menor es más grave'], answer: 0,
    explain: 'Do mayor es Do, Mi, Sol; Do menor, Do, Mi♭, Sol. Solo cambia la nota del medio, medio tono.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'teatro_estados', field: 'arte', name: 'El Teatro de los Estados', where: 'Praga, 1783',
    text: 'Lo hizo construir el conde Nostitz, y abrió en 1783 con la inscripción «Patriae et Musis». Ahí se estrenaron Don Giovanni (1787) y La clemenza di Tito (1791). Hoy se llama Teatro de los Estados y es el único que queda en pie, casi igual, donde Mozart dirigió una ópera suya.' },
  { id: 'orloj_lm', field: 'arte', name: 'El reloj astronómico', where: 'Praga, 1410',
    text: 'El Orloj, en la torre del Ayuntamiento de la Ciudad Vieja, se hizo en 1410. Su esfera muestra la hora, el Sol y la Luna moviéndose por el cielo, y debajo un calendario. Es el reloj astronómico más antiguo que todavía funciona.' },
];

// ----- Praga, 28 de octubre de 1787: al oeste del Moldava, el Castillo en la colina con San Vito a medio hacer y
// Malá Strana con San Nicolás; el Puente de Piedra con sus estatuas y sus dos torres; al este, la Ciudad Vieja con la
// plaza, Týn y el reloj astronómico, el Mercado del Carbón con la posada de los Tres Leones de Oro y el Mercado de la
// Fruta con el Teatro Nostitz; al sur de Malá Strana, las viñas de Smíchov y el camino a la Bertramka -----
const praga: MapDef = {
  id: 'praga', name: 'Praga, 1787',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'T,ZZZZZZZZZZZZT,,~~~~~fZZZfZZZfZZZZZZZZZZZZT',
    'T,ZZZZZZZZZZZZ,T,~~~~~fZZZfZZZfZZZZZZZZZZZZT',
    'TTZZZZZZZZZZZZ,,,~~~~~fZZZfZZZfZZZZZZZZZZZZT',
    'T,ZZZZZZZZZZZZ,,T~~~~~fffffffffffffffffffffT',
    'Tffffffffffffffff~~~~~fZZZfZZZffffffffffZZZT',
    'T,,,,T,,pp,,,,,T,~~~~~fZZZfZZZffffffffffZZZT',
    'T,T,,,,,pp,,T,,,,~~~~~fZZZfZZZffffffffffZZZT',
    'Tfffffffppfffffff~~~~~fffffffffffffffffffffT',
    'TZZZZZZZZfZZZZZZf~~~~~fZZZffffffffffffffZZZT',
    'TZZZZZZZZfZZZZZZf~~~~~fZZZffffffffffffffZZZT',
    'TZZZZZZZZfZZZZZZf~~~~~fZZZffffffffffffffZZZT',
    'TfffZZZZZffffffff~~~~~fffffffffffffffffffffT',
    'TffffffffffffffZZ~~~~~ZZfffffffZZZfZZZfZZZfT',
    'TppppppppppppppppfffffpppppppppZZZfZZZfZZZfT',
    'TppppppppppppppppfffffpppppppppZZZfZZZfZZZfT',
    'TffffffppffffffZZ~~~~~ZZfffffffffffffffffffT',
    'TZZZZZZppZZZfffff~~~~~ffZZZffffffZZZZZZZZffT',
    'TZZZZZZppZZZfZZZf~~~~~ffZZZfZZZffZZZZZZZZffT',
    'TZZZZZZppZZZfZZZf~~~~~ffffffZZZffZZZZZZZZffT',
    'T.,,,..pp,....,..~~~~~ffffffZZZffZZZZZZZZffT',
    'T,.T,..pp,,..T...~~~~~fffffffffffZZZZZZZZffT',
    'TZZZZZ.pp.ZZZZZ..~~~~~fffffffffffffffffffffT',
    'TZZZZZ,pp,ZZZZZ..~~~~~fffffffffffffffffffffT',
    'T,...,,pp.,.,.,.,~~~~~fffffffffffffffffffffT',
    'TZZZZZ,pp,ZZZZZ,,~~~~~fZZZfZZZfffZZfZZfZZffT',
    'TZZZZZ.pp.ZZZZZ,.~~~~~fZZZfZZZfffffffffffffT',
    'T.,,.,,pp,..,..,.~~~~~fZZZfZZZfffffffffffffT',
    'TT,,T,.pp,,.T,.T.~~~~~fffffffffffffffffffffT',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [2, 14],
  structures: [
    { kind: 'puente_piedra', x: 17, z: 13, w: 5, d: 4 },
    { kind: 'torre_puente', x: 15, z: 13, w: 2, d: 4 },
    { kind: 'torre_puente', x: 22, z: 13, w: 2, d: 4 },
    { kind: 'castillo_praga', x: 2, z: 1, w: 12, d: 4 },
    { kind: 'san_nicolas', x: 4, z: 9, w: 5, d: 4 },
    { kind: 'casa_praga', x: 1, z: 9, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 10, z: 9, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 13, z: 9, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 1, z: 17, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 4, z: 17, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 9, z: 17, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 13, z: 18, w: 3, d: 2, h: 2 },
    { kind: 'vinedo', x: 1, z: 22, w: 5, d: 2 },
    { kind: 'vinedo', x: 10, z: 22, w: 5, d: 2 },
    { kind: 'vinedo', x: 1, z: 25, w: 5, d: 2 },
    { kind: 'vinedo', x: 10, z: 25, w: 5, d: 2 },
    { kind: 'casa_praga', x: 23, z: 1, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 27, z: 1, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 31, z: 1, w: 3, d: 3, h: 2 },
    { kind: 'tyn_iglesia', x: 34, z: 1, w: 6, d: 3 },
    { kind: 'casa_praga', x: 40, z: 1, w: 3, d: 3, h: 2 },
    { kind: 'ayuntamiento_orloj', x: 27, z: 5, w: 3, d: 3 },
    { kind: 'casa_praga', x: 23, z: 5, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 23, z: 9, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 40, z: 5, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 40, z: 9, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 31, z: 13, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 35, z: 13, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 39, z: 13, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 24, z: 17, w: 3, d: 2, h: 2 },
    { kind: 'posada_leones', x: 28, z: 18, w: 3, d: 3, h: 2 },
    { kind: 'teatro_nostitz', x: 33, z: 17, w: 8, d: 5 },
    { kind: 'puesto_mercado', x: 33, z: 25, w: 2, d: 1 },
    { kind: 'puesto_mercado', x: 36, z: 25, w: 2, d: 1 },
    { kind: 'puesto_mercado', x: 39, z: 25, w: 2, d: 1 },
    { kind: 'casa_praga', x: 23, z: 25, w: 3, d: 3, h: 2 },
    { kind: 'casa_praga', x: 27, z: 25, w: 3, d: 3, h: 2 },
  ],
  theme: {
    sky: '#b0c0d0', fog: '#d0ccc4', fogDensity: 0.012, ambient: '#d8d0c4', sun: '#ffe8c8',
    tiles: { '.': '#8a9858', ',': '#a89848', f: '#b4aca0', p: '#a49880', '~': '#5a7888', Z: '#b4aca0' },
    props: { tree: '#c8843a', trunk: '#4a3628', rock: '#a8a498', building: '#f0e0c0', roof: '#b85a44' },
  },
  places: [
    { id: 'castillo', name: 'El Castillo de Praga', text: 'El palacio en la colina, rehecho por la emperatriz María Teresa. Detrás asoma la catedral de San Vito, que lleva cuatrocientos años a medio construir.', x: 8, z: 6, r: 4 },
    { id: 'mala_strana', name: 'Malá Strana', text: 'El barrio pequeño, al pie del Castillo: palacios de nobles, jardines y la gran cúpula verde de San Nicolás.', x: 7, z: 13, r: 4 },
    { id: 'puente', name: 'El Puente de Piedra', text: 'El único puente de la ciudad, con estatuas de santos en los pretiles. Dicen que si tocas la de san Juan Nepomuceno, vuelves a Praga.', x: 19, z: 14, r: 3 },
    { id: 'plaza_vieja', name: 'La Plaza de la Ciudad Vieja', text: 'En la torre del Ayuntamiento, el reloj astronómico marca la hora, el Sol y la Luna. Enfrente, las dos agujas negras de Týn.', x: 33, z: 8, r: 4 },
    { id: 'carbon', name: 'El Mercado del Carbón', text: 'Una placita con la posada de los Tres Leones de Oro. En el primer piso se aloja el compositor de Viena.', x: 28, z: 23, r: 3 },
    { id: 'fruta', name: 'El Mercado de la Fruta', text: 'Puestos de manzanas, ciruelas y nueces frente al Teatro Nostitz, verde y blanco. Mañana es el estreno y no queda una entrada.', x: 37, z: 24, r: 4 },
    { id: 'smichov', name: 'Las viñas de Smíchov', text: 'Al sur, fuera de la ciudad, colinas de viñas. Por este camino se llega a la Bertramka, la casa de los Dušek.', x: 8, z: 24, r: 4 },
  ],
  wanderers: [
    { unit: 'arpista', lines: ['¿Qué toco? ¿Fígaro? Todos piden Fígaro. Desde enero no toco otra cosa.', 'Dicen que el maestro Mozart pasó por la taberna, me oyó tocar un tema suyo y me silbó uno nuevo para que lo variara. Lo varié toda la noche.', 'Desde que salió esa luz violeta, mi arpa da una sola nota. ¡Una! Toco todas las cuerdas y suena la misma.'] },
    { unit: 'luigi_bassi', lines: ['Tengo veintiún años y mañana soy Don Giovanni. Si sale mal, me lleva el diablo… y no solo en la ópera.', 'Dicen que en un ensayo, para que Zerlina gritara de verdad, el maestro le dio un pellizco por sorpresa. ¡Gritó tan bien que lo dejaron así!', 'Una peluca empolvada me persiguió por toda la plaza. Yo pensé que era el peluquero, que venía a cobrarme.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_mozart', x: 29, z: 22, unit: 'mozart_1787', facing: 0,
      talks: [
        { if: { notFlag: 'mozart_hablo' }, lines: [
          { who: 'mozart_1787', text: '¡Bienvenido a Praga! Aquí me quieren. En enero no se hablaba de otra cosa que de Fígaro: en la calle se silbaba Fígaro, en las tabernas se bailaba Fígaro.' },
          { who: 'yo', text: '¿Usted es Mozart?' },
          { who: 'mozart_1787', text: 'Wolfgang Amadeus, de Salzburgo, para servirle. Por Fígaro me encargaron una ópera nueva, Don Giovanni. Se estrena mañana… y todavía no escribí la obertura. Pero la tengo toda en la cabeza, solo falta pasarla al papel.' },
          { who: 'mozart_1787', text: 'Aunque algo anda mal: una luz violeta salió del teatro. Las máscaras del baile andan solas, las pelucas caminan por la calle y los acordes suenan desafinados. ¡Y en el arpa de la esquina suena una sola nota!' },
          { who: 'mozart_1787', text: 'Tome: así suenan tres notas juntas. Ayúdeme con tres cosas: la ópera, la música de esta ciudad y el compositor. Después, a afinar acordes.' },
        ], actions: [{ learn: 'carta_triada' }, { codex: 'concepto:acordes' }, { codex: 'celebre:mozart' }, { flag: 'mozart_hablo' }, { toast: 'Nueva carta: Tríada (repite la secuencia)' }] },
        { if: { all: [{ flag: 'mozart_libre' }, { notFlag: 'mozart_final' }] }, lines: [
          { who: 'mozart_1787', text: '¡Suena! Todas las cuerdas del arpa, todas las teclas, todas las voces. Una nota sola era muy bonita… durante un segundo.' },
          { who: 'mozart_1787', text: 'Esta noche escribo la obertura. Constanze me va a contar cuentos para que no me duerma, y los copistas la tendrán a la mañana, con la tinta todavía mojada.' },
          { who: 'mozart_1787', text: 'Tenga una entrada para mañana. Si le gusta, aplauda fuerte. Si no le gusta, aplauda igual: los praguenses tienen buen oído, pero mejor corazón.' },
        ], actions: [{ give: 'entrada_estreno' }, { give: 'buchta', qty: 2 }, { codex: 'concepto:vida_mozart' }, { codex: 'lugar:teatro_estados' }, { flag: 'mozart_final' }] },
        { if: { all: [{ flagsCount: ['exp_opera', 'exp_clasico', 'exp_mozart'], min: 3 }, { notFlag: 'exp_acorde_mz' }] }, lines: [
          { who: 'mozart_1787', text: 'La ópera, la ciudad y el compositor. Ahora lo importante: en el teatro, los copistas están sacando las partes de la orquesta, y la Entropía les desafinó todos los acordes.' },
          { who: 'mozart_1787', text: 'La mesa está junto al teatro. Cuente bien los semitonos: una tecla de más y el acorde de la estatua parece una canción de cuna.' },
        ] },
        { if: { flag: 'exp_acorde_mz' }, lines: [{ who: 'mozart_1787', text: 'El eco se fue por el camino de Smíchov, a la Bertramka. Si se vuelve estatua, no le dé la mano: ¡muévase! Y si oye una flauta… es música que todavía no escribí. No se quede quieto.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'mozart_1787', text: 'Siéntese, le toco algo en el clave de la posada.' }], actions: [{ heal: true }, { toast: 'Mozart te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_constanze', x: 27, z: 22, unit: 'constanze', facing: 0,
      talks: [
        { if: { notFlag: 'constanze_hablo' }, lines: [
          { who: 'constanze', text: 'Constanze, la mujer del que no termina las cosas a tiempo. Él compone en la cabeza, entera, y después copia lo que ya escuchó, tan rápido que parece que escribe una carta.' },
          { who: 'constanze', text: 'Esta noche le haré ponche y le contaré cuentos: la Cenicienta, Aladino, lo que sea, para que no se duerma con la pluma en la mano.' },
        ], actions: [{ flag: 'constanze_hablo' }, { codex: 'concepto:don_giovanni' }] },
        { lines: [{ who: 'constanze', text: 'Tome una buchta, que en la posada las hacen muy buenas.' }], actions: [{ heal: true }, { toast: 'Constanze te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_guardasoni', x: 37, z: 22, unit: 'guardasoni', facing: 0,
      talks: [
        { if: { notFlag: 'guardasoni_hablo' }, lines: [
          { who: 'guardasoni', text: 'Domenico Guardasoni, de la compañía. El estreno iba a ser el 14, para la visita de una archiduquesa, y no llegamos: le dimos Fígaro. Después se enfermó una cantante. Ahora es mañana, sí o sí.' },
          { who: 'guardasoni', text: 'Cien ducados le pagamos al maestro. Si esta ópera gusta como Fígaro, Praga va a ser la capital de la ópera.' },
        ], actions: [{ flag: 'guardasoni_hablo' }, { codex: 'lugar:teatro_estados' }] },
        { lines: [{ who: 'guardasoni', text: 'No hay entradas, no insista. Bueno, para usted, un lugar de pie al fondo.' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_dusek', x: 3, z: 13, unit: 'josepha_dusek', facing: 0,
      talks: [
        { if: { notFlag: 'dusek_hablo' }, lines: [
          { who: 'josepha_dusek', text: 'Josepha Dušek. Wolfgang se queda a veces en nuestra casa de campo, la Bertramka, entre las viñas de Smíchov: allí terminó buena parte de la ópera, en una mesa de piedra del jardín.' },
          { who: 'josepha_dusek', text: 'Me prometió un aria hace años. Un día de éstos lo encierro en el pabellón del jardín y no le abro hasta que me la escriba.' },
        ], actions: [{ flag: 'dusek_hablo' }] },
        { lines: [{ who: 'josepha_dusek', text: 'Si va a la Bertramka, pruebe las uvas. Este año salieron dulces.' }], actions: [{ heal: true }, { toast: 'Josepha Dušek te cura' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_opera', x: 34, z: 22, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_opera' }, lines: [{ who: 'narrador', text: 'El cartel del estreno, en la puerta del Teatro Nostitz. La luz violeta corrió la tinta: ya no se sabe qué ópera es, ni quién la escribió, ni de qué trata.' }],
          actions: [{ reto: { concepts: ['don_giovanni'], count: 2, pass: 2, title: 'La ópera' }, onPass: [{ flag: 'exp_opera' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'El cartel sigue borroso. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: '«Il dissoluto punito, ossia il Don Giovanni». El libertino castigado. Música del señor Mozart.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_clasico', x: 34, z: 9, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_clasico' }, lines: [{ who: 'narrador', text: 'El atril de los músicos de la plaza, frente al reloj astronómico. Las partituras se mezclaron: un minué con un recitativo, una sinfonía con un baile de taberna.' }],
          actions: [{ reto: { concepts: ['clasicismo'], count: 2, pass: 2, title: 'La música de la ciudad' }, onPass: [{ flag: 'exp_clasico' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'Los músicos se miran sin saber qué tocar. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Cada partitura en su atril. En la torre, el esqueleto del reloj toca la campana: es la hora en punto.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_mozart', x: 6, z: 13, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_mozart' }, lines: [{ who: 'narrador', text: 'En la puerta de San Nicolás, el programa de un concierto de órgano que dio Mozart hace unos días. Alguien borró la mitad de su vida, y ya no dice de dónde viene ni qué escribió.' }],
          actions: [{ reto: { concepts: ['vida_mozart'], count: 2, pass: 2, title: 'El compositor' }, onPass: [{ flag: 'exp_mozart' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'El programa sigue en blanco. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: '«El señor Wolfgang Amadeus Mozart, de Salzburgo, maestro de capilla, improvisará en el órgano». Adentro, el órgano todavía suena.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_acorde', x: 41, z: 22, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_opera', 'exp_clasico', 'exp_mozart'], min: 3 }, { notFlag: 'exp_acorde_mz' }] },
          lines: [{ who: 'narrador', text: 'La mesa de los copistas, junto a la puerta de los artistas del teatro. Las partes de la orquesta están llenas de acordes desafinados: a cada uno le sobra o le falta un semitono.' }],
          actions: [{ minijuego: { tipo: 'acorde', concepts: ['intervalos', 'acordes'], title: 'Las partes de la orquesta' },
            onWin: [{ flag: 'exp_acorde_mz' }, { give: 'buchta' }, { toast: '¡Cada acorde afinado! El eco escapa hacia la Bertramka' }], onLose: [{ toast: 'Cuenta todas las teclas, blancas y negras: cada una es un semitono. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_acorde_mz' }, lines: [{ who: 'narrador', text: 'Las partes, afinadas. ¿Afinar otros acordes?' }],
          actions: [{ minijuego: { tipo: 'acorde', concepts: ['intervalos', 'acordes'], title: 'Otros acordes' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'La mesa de los copistas, llena de papel pautado. Un copista dice que el maestro quiere primero tus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_kampa', x: 16, z: 24, items: [{ id: 'buchta', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_kampa' },
    { kind: 'chest', id: 'cofre_tyn', x: 42, z: 12, items: [{ id: 'buchta' }], coins: 20 },
    { kind: 'enemy', id: 'mascaras_plaza', x: 36, z: 6, group: ['mascara_baile', 'mascara_baile'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'pelucas_castillo', x: 12, z: 6, group: ['peluca_empolvada', 'peluca_empolvada'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_carbon', x: 25, z: 23, group: ['mascara_baile', 'peluca_empolvada', 'mascara_baile'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mascaras_fruta', x: 37, z: 27, group: ['mascara_baile', 'peluca_empolvada', 'mascara_baile'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_mala', x: 12, z: 13, group: ['peluca_empolvada', 'mascara_baile', 'peluca_empolvada'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'camino_bertramka', x: 7, z: 28, zone: 'bertramka', to: [10, 17], label: 'Camino a la Bertramka',
      lockedUnless: { flag: 'exp_acorde_mz' }, locked: 'Una peluca enorme tapa el camino de Smíchov. Primero, ayuda a Mozart con los acordes.',
    },
    { kind: 'exit', id: 'salida_archivo_mz', x: 1, z: 14, field: 'archivo', zone: 'vestibulo', to: [24, 13], label: 'Volver al Archivo' },
  ],
};

// ----- El jardín de la Bertramka (arena), a medianoche: la villa amarilla con su galería de madera al norte, el
// pabellón redondo y la mesa de piedra, los cipreses y las viñas en terrazas -----
const bertramka: MapDef = {
  id: 'bertramka', name: 'El jardín de la Bertramka', music: 'combate',
  rows: [
    '#####################',
    '#ZZ,T,,ZZZZZZZ..T...#',
    '#ZZ.,..ZZZZZZZ,.,,.T#',
    '#....,.ZZZZZZZ..,...#',
    '#.,,,,,,.,p.,,...Z.,#',
    '#.,..T,.,,p.,,..,...#',
    '#....,,..,p..,.T..,,#',
    '#.......,,p....,....#',
    '#T........p,...,,...#',
    '#,....,,..p....,..,T#',
    '#...,,....p,....,...#',
    '#,........p...,,....#',
    '#......,..p.,.,.....#',
    '#ZZZZ...,.p.....ZZZZ#',
    '#ZZZZ..,,.p.....ZZZZ#',
    '#.........p,,,,,..,.#',
    '#ZZZZ.....p..,..ZZZZ#',
    '#ZZZZ,....p,.,..ZZZZ#',
    '#..,......p...,.,...#',
    '#,,.......p.......,,#',
    '#####################',
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'villa_bertramka', x: 7, z: 1, w: 7, d: 3 },
    { kind: 'pabellon_jardin', x: 1, z: 1, w: 2, d: 2 },
    { kind: 'mesa_piedra', x: 17, z: 4, w: 1, d: 1 },
    { kind: 'vinedo', x: 1, z: 13, w: 4, d: 2 },
    { kind: 'vinedo', x: 16, z: 13, w: 4, d: 2 },
    { kind: 'vinedo', x: 1, z: 16, w: 4, d: 2 },
    { kind: 'vinedo', x: 16, z: 16, w: 4, d: 2 },
  ],
  theme: {
    sky: '#1a2238', fog: '#2a3048', fogDensity: 0.016, ambient: '#8a90b8', sun: '#c8d0ff',
    tiles: { '.': '#3a4a2a', ',': '#44502e', p: '#6a6a5a', '#': '#4a4a42', Z: '#3a4a2a' },
    props: { tree: '#1e3a2a', trunk: '#2a2018', rock: '#6a6a62', building: '#ecd088', roof: '#a8483a' },
  },
  places: [{ id: 'jardin', name: 'El jardín de la Bertramka', text: 'Medianoche. La villa de los Dušek, a oscuras; las viñas en terrazas, los cipreses, y en el jardín una mesa de piedra con una partitura sin terminar.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_mozart', x: 10, z: 9, group: ['eco_mozart_1787'], level: 5, boss: true,
      intro: [
        { who: 'eco_mozart_1787', text: 'Me invitaste a cenar, y aquí estoy. ¿Oyes? Una nota. La más bella de todas. Una sola, para siempre.' },
        { who: 'yo', text: 'Una nota sola no es música. La música está en cómo se juntan.' },
        { who: 'eco_mozart_1787', text: '¡Entonces dame la mano! Y verás qué silencio tan perfecto.' },
        { who: 'mozart_1787', text: '(Desde el camino) ¡No le dé la mano a la estatua! ¡Y cuando suene la flauta, no se quede quieto!' },
      ],
      onWin: [{ flag: 'mozart_libre' }, { celebre: 'mozart' }, { fichas: 2 }, { toast: '¡El eco se calma: Mozart queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_mozart_libre', x: 10, z: 11, unit: 'c_mozart', if: { flag: 'mozart_libre' },
      talks: [
        { if: { notFlag: 'mozart_libre_hablo' }, lines: [
          { who: 'c_mozart', text: 'Gracias. La Entropía quería quedarse con una nota y tirar todas las demás. Como si un cuento tuviera una sola palabra.' },
          { who: 'c_mozart', text: 'La música no está en las notas, sino en lo que pasa entre ellas: cómo se juntan, cómo se esperan, cómo se callan.' },
          { who: 'c_mozart', text: 'Hay más luces en el Archivo. Ve cuando estés listo, que yo tengo una obertura que escribir.' },
        ], actions: [{ flag: 'mozart_libre_hablo' }] },
        { lines: [{ who: 'c_mozart', text: 'Una tecla de más y ya es otra cosa. Así de fino es esto.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_bertramka', x: 10, z: 19, zone: 'praga', to: [7, 27], label: 'Volver a Praga', lockedUnless: { flag: 'mozart_libre' }, locked: 'Una niebla helada tapa el camino: no te deja volver.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'arte_mozart', name: 'Arte: la ópera de las óperas', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz plateada hacia Praga, 1787', done: { flag: 'zona:praga' }, target: 'portal_mozart', zone: 'vestibulo' },
      { text: 'Encuentra a Mozart frente a la posada de los Tres Leones de Oro', done: { flag: 'mozart_hablo' }, target: 'npc_mozart', zone: 'praga' },
      { text: 'Haz las tres pruebas: la ópera, la música de la ciudad y el compositor', done: { flagsCount: ['exp_opera', 'exp_clasico', 'exp_mozart'], min: 3 } },
      { text: 'Afina los acordes en la mesa de los copistas', done: { flag: 'exp_acorde_mz' }, target: 'mesa_acorde', zone: 'praga' },
      { text: 'Vence al eco de Mozart en el jardín de la Bertramka', done: { flag: 'mozart_libre' }, target: 'camino_bertramka', zone: 'praga' },
      { text: 'Habla con Mozart, ya libre', done: { flag: 'mozart_libre_hablo' }, target: 'npc_mozart_libre', zone: 'bertramka' },
      { text: 'Vuelve con Mozart, frente a la posada', done: { flag: 'mozart_final' }, target: 'npc_mozart', zone: 'praga' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_mozart' }, { toast: 'Época completa: Praga, 1787. Mozart se une a tus célebres.' }],
  },
  {
    id: 'kampa_escondido', name: 'A la orilla del Moldava', startIf: { flag: 'mozart_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido a la orilla del Moldava, al sur del puente', done: { flag: 'secreto_kampa' } }],
    reward: [{ coins: 20 }],
  },
];

export const MOZART = { units, abilities, items, maps: [praga, bertramka], concepts, challenges, celebrities: [], landmarks, quests };
