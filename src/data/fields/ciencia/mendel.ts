// Ciencia, época 8: Brünn (hoy Brno, en Moravia), 1865. Gregor Mendel, monje agustino de la abadía de Santo Tomás y
// maestro suplente de la Escuela Real, lleva ocho años cruzando plantas de guisante en el huerto del monasterio:
// casi treinta mil plantas, contadas una por una. Descubrió que los rasgos no se mezclan como pintura: viajan en
// «factores» que van de a dos, uno de cada padre; uno puede esconder al otro, y el escondido vuelve en los nietos,
// uno de cada cuatro. Ese año leyó su trabajo ante la Sociedad de Historia Natural, en la Escuela Real. Nadie lo
// entendió: se redescubrió en 1900, dieciséis años después de su muerte. La Entropía soltó aquí al eco de Mendel, que
// quiere que todo se mezcle y se pierda: vainas rebeldes en el huerto y abejas revueltas en los frutales. Hay tres
// pruebas (el polen, las semillas y la cuenta), el minijuego El cuadro de los cruces y el eco en el salón de la
// Escuela Real, donde se transforma en la enredadera e invoca los guisantes. Rigor: escolar; los números, redondos.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Mendel)
  { id: 'carta_tres_a_uno', name: 'Tres a uno', icon: 'natura', field: 'ciencia', description: 'Cuatro guisantes seguidos: tres amarillos y uno verde, el que estaba escondido. En el QTE, recuerda el orden.', element: 'ingenio', kind: 'attack', shape: 'single', range: 5, power: 3, hits: 4, cost: 3, cooldown: 2, fx: 'bolt', qte: 'memoria', color: '#9ad84a', concept: 'tres_a_uno' },
  // Enemigos
  { id: 'guisantazo', name: 'Guisantazo', field: 'ciencia', description: 'Escupe guisantes duros como perdigones.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#9ad84a' },
  { id: 'picadura', name: 'Picadura', field: 'ciencia', description: 'Pica y deja el polen revuelto: confunde.', element: 'ingenio', kind: 'attack', shape: 'single', range: 1, power: 5, cost: 1, cooldown: 1, fx: 'slash', color: '#f0b820', status: [{ id: 'confundido', turns: 1, chance: 0.25 }] },
];

const items: ItemDef[] = [
  { id: 'cuaderno_mendel', name: 'El cuaderno de los guisantes', field: 'ciencia', kind: 'reliquia', rarity: 'historico', color: '#9ad84a', perks: { energy: 0.08, killHeal: 2 },
    description: 'Un cuaderno de tapas gastadas, lleno de columnas de números: amarillas, verdes, lisas, rugosas.',
    lore: 'Mendel trabajó de 1856 a 1863 y contó casi treinta mil plantas. Publicó sus resultados en 1866, en las actas de la Sociedad de Historia Natural de Brünn, que llegaron a muchas bibliotecas de Europa. Casi nadie las leyó. En 1900, tres botánicos (De Vries, Correns y Tschermak) llegaron a lo mismo por su cuenta y encontraron que un monje de Moravia ya lo había dicho treinta y cuatro años antes.' },
  { id: 'kolache', name: 'Kolache', field: 'ciencia', kind: 'consumible', description: 'Un pan dulce redondo de Moravia, relleno de ciruela. Recupera 25 de vida.', heal: 25, color: '#e8b060' },
];

const MENDEL_MODEL: UnitDef['model'] = { skin: '#f0c8a8', body: '#1e1e24', legs: '#16161c', accent: '#9ad84a', hair: { style: 'receding', color: '#6a5440' }, top: 'robe', accessories: ['glasses'], build: 'fat', mouth: 'smile', gear: { main: { shape: 'book', color: '#5aa040' } } };

const units: UnitDef[] = [
  {
    id: 'mendel_1865', name: 'Gregor Mendel', title: 'Monje y maestro, 42 años', field: 'ciencia',
    model: MENDEL_MODEL,
    stats: { hp: 30, atk: 4, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Hijo de campesinos de Silesia, entró al monasterio para poder estudiar. Reprobó dos veces el examen para ser profesor titular, pero el abad lo mandó a Viena a aprender física y matemáticas. Volvió con una idea: contar.',
  },
  {
    id: 'abad_napp', name: 'El abad Napp', title: 'Abad de Santo Tomás', field: 'ciencia',
    model: { skin: '#f0c8a8', body: '#1e1e24', legs: '#16161c', accent: '#e8c040', hair: { style: 'horseshoe', color: '#e8e4dc' }, top: 'robe', mouth: 'smile', build: 'fat', gear: { main: { shape: 'staff', color: '#c8a040' } } },
    stats: { hp: 24, atk: 3, def: 4, mov: 3, spd: 4, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Cyril Napp, abad del monasterio desde 1824. Quería que sus monjes fueran también científicos y maestros, y le dio a Mendel el huerto para sus experimentos.',
  },
  {
    id: 'verdulera_brno', name: 'Verdulera del Mercado de la Col', title: 'Vende lo que crece en Moravia', field: 'ciencia',
    model: { skin: '#f0c8a8', body: '#8a3a3a', legs: '#3a3a5a', accent: '#e8c040', hair: { style: 'braids', color: '#8a5a2a' }, top: 'dress', accessories: ['headscarf'], accessoryColor: '#e8e0c8', lashes: true, mouth: 'smile' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Tiene su puesto en el Mercado de la Col desde chica. Coles, papas, ciruelas… y guisantes, claro.',
  },
  {
    id: 'alumno_brno', name: 'Alumno de la Escuela Real', title: 'Le toca física con el padre Gregor', field: 'ciencia',
    model: { skin: '#f0c8a8', body: '#2a3a5a', legs: '#2a2a32', accent: '#c8a040', hair: { style: 'sidepart', color: '#5a3a20' }, top: 'uniform', accessories: ['cap'], accessoryColor: '#2a3a5a', mouth: 'smile', build: 'kid' },
    stats: { hp: 18, atk: 3, def: 2, mov: 3, spd: 6, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Estudia en la Escuela Real. Dice que el padre Gregor es el maestro más paciente de Brünn, y el único que trae guisantes a clase.',
  },
  {
    id: 'vaina_rebelde', name: 'Vaina rebelde', title: 'Escupe lo que lleva adentro', field: 'ciencia',
    model: { shape: 'monster', monster: 'vaina', skin: '#6ab040', body: '#6ab040', accent: '#f0d020', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 14, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['guisantazo'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'kolache', chance: 0.2 }],
    bio: 'Una vaina de guisante que la Entropía revolvió: los guisantes amarillos y verdes ya no saben de qué planta vienen.',
    lesson: 'Cada guisante de una vaina es una semilla distinta, hija de la misma planta. Por eso en una sola vaina puede haber guisantes amarillos y verdes: cada uno recibió su propia combinación de factores.',
  },
  {
    id: 'abeja_revuelta', name: 'Abeja revuelta', title: 'Lleva polen de cualquier flor', field: 'ciencia',
    model: { shape: 'monster', monster: 'abeja', skin: '#f0b820', body: '#f0b820', accent: '#2a2420', eyes: '#c23cff', scale: 0.8 },
    stats: { hp: 12, atk: 6, def: 1, mov: 5, spd: 8, energy: 4 },
    growth: { hp: 2, atk: 1 },
    element: 'caos', resist: { ingenio: 1.2, fisico: 0.9 }, abilities: ['picadura'], kind: 'veloz',
    xp: 15, coins: 5,
    bio: 'Una abeja de los frutales del monasterio, mareada por la luz morada. Va de flor en flor dejando polen donde no debe.',
    lesson: 'Los insectos llevan polen de una flor a otra. Para que sus cruces fueran limpios, Mendel cruzaba a mano: le quitaba los estambres a una flor, le ponía con un pincel el polen de la planta que él elegía y la tapaba con una bolsita de papel.',
  },
  {
    id: 'eco_mendel_1865', name: 'El eco de Mendel', title: 'Todo se mezcla y se pierde', field: 'ciencia',
    model: { ...MENDEL_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'book', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 72, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { ingenio: 1.2, caos: 0.5 }, abilities: ['guisantes', 'guisantazo', 'picadura'],
    special: { name: 'La mezcla', shout: '¡Que todo se revuelva!', color: '#9ad84a', every: 13, steps: [
      { kind: 'summon', ids: ['vaina_rebelde'] }, { kind: 'zones', at: 0.4, pattern: 'ajedrez', power: 5, color: '#9ad84a' } ] },
    boss: true, xp: 115, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'La enredadera', text: 'El eco suelta todas las semillas del huerto a la vez y se transforma en una mata gigante de guisantes revueltos, que revienta el piso del salón.', minijuego: 'herencia',
        arena: { sky: '#2a3a2a', fog: '#3a4a32', light: '#d8f0b0' },
        model: { shape: 'monster', monster: 'enredadera', body: '#3a8a3a', accent: '#9a3ab8', eyes: '#c23cff', scale: 1.4 },
        summon: ['abeja_revuelta', 'vaina_rebelde'] },
      { atHp: 0.3, name: 'Los guisantes', text: 'El eco cuenta a gritos y llueven guisantes: tres amarillos por cada verde.', haste: 1.15, special: INVOCACIONES.mendel,
        hazard: { name: 'Lluvia de guisantes', every: 4, count: 3, power: 5, color: '#9ad84a', status: [{ id: 'confundido', turns: 1, chance: 0.2 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Mendel. Quiere que los rasgos se mezclen como pintura hasta que no quede nada: que nada se herede y todo se pierda.',
    lesson: 'Mendel mostró que los rasgos no se diluyen: viajan enteros, en factores que van de a dos. Un rasgo puede esconderse una generación y volver en la siguiente. Hoy esos factores se llaman genes.',
    exam: ['tres_a_uno', 'vida_mendel'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'linea_pura', field: 'ciencia', name: 'Guisantes de línea pura', topic: 'mendel',
    summary: 'Mendel eligió el guisante porque crece rápido, da muchas semillas y tiene rasgos con dos formas bien claras: semilla amarilla o verde, lisa o rugosa, flor púrpura o blanca, planta alta o enana. Primero pasó dos años buscando plantas de «línea pura»: las que, cruzadas entre ellas, siempre dan hijos iguales. Después las cruzó a mano: quitaba los estambres de una flor, le ponía con un pincel el polen de otra planta y la tapaba con una bolsita para que ningún insecto trajera polen extraño.',
    example: ['Una planta pura de semilla verde, cruzada consigo misma, solo da semillas verdes, año tras año.', 'La flor del guisante se cierra y se poliniza sola: por eso Mendel podía controlar quién era el padre.'] },
  { id: 'dominante_recesivo', field: 'ciencia', name: 'Dominante y recesivo', topic: 'mendel',
    summary: 'Cuando Mendel cruzó plantas puras de semilla amarilla con plantas puras de semilla verde, todos los hijos salieron amarillos: ninguno verde, ninguno verdoso. El amarillo es dominante: tapa al verde. El verde es recesivo: se esconde, pero no desaparece. Cada planta lleva dos factores para cada rasgo, uno de cada padre. Se escriben con letras: mayúscula el dominante (A), minúscula el recesivo (a).',
    example: ['AA: amarilla. Aa: también amarilla (el verde va escondido). aa: verde, porque no hay nada que lo tape.', 'Los rasgos no se mezclan como pintura: amarillo con verde no da verde amarillento.'] },
  { id: 'tres_a_uno', field: 'ciencia', name: 'Tres a uno', topic: 'mendel', ability: 'carta_tres_a_uno',
    summary: 'Después Mendel dejó que esos hijos amarillos (todos Aa) se polinizaran entre ellos. En los nietos, ¡volvió el verde! Contó 6022 semillas amarillas y 2001 verdes: casi exactamente tres amarillas por cada verde. Lo mismo pasó con los otros seis rasgos. El 3 a 1 sale de que cada padre pasa uno de sus dos factores al azar: de cada cuatro nietos, uno recibe dos verdes y se ve verde.',
    example: ['6022 ÷ 2001 ≈ 3. Con pocas plantas, el 3 a 1 no sale exacto; con miles, sí.', 'Igual que tirar una moneda: con cuatro tiros puede salir cualquier cosa; con miles, sale mitad y mitad.'] },
  { id: 'cuadro_cruces', field: 'ciencia', name: 'El cuadro de los cruces', topic: 'mendel',
    summary: 'Para saber qué hijos puede dar un cruce se dibuja un cuadro de 2 × 2: arriba, los dos factores que puede pasar un padre; a la izquierda, los del otro. Cada casilla junta la letra de su fila con la de su columna. Las cuatro casillas son igual de probables. Lo inventó el inglés Reginald Punnett en 1905, para explicar las leyes de Mendel.',
    example: ['Aa × Aa: AA, Aa, Aa, aa. Tres llevan al menos una A (amarillas) y una no (verde): 3 a 1.', 'Aa × aa: Aa, Aa, aa, aa. Mitad amarillas, mitad verdes: 1 a 1.'] },
  { id: 'vida_mendel', field: 'ciencia', name: 'Mendel, el olvidado', topic: 'mendel',
    summary: 'Gregor Mendel (1822-1884) fue monje agustino en Brünn, en Moravia (hoy Brno, República Checa). Hijo de campesinos, entró al monasterio para poder estudiar. En 1865 leyó su trabajo ante la Sociedad de Historia Natural de Brünn, en dos tardes; lo publicó en 1866. Nadie entendió su importancia. En 1868 lo eligieron abad y tuvo poco tiempo para la ciencia. Murió en 1884. En 1900, otros científicos encontraron lo mismo y descubrieron que él lo había dicho primero. Hoy es el padre de la genética.',
    example: ['Mendel usó matemáticas (proporciones y azar) en la biología, algo muy raro en su época.', 'Los «factores» de Mendel hoy se llaman genes, y van en el ADN.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'ciencia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // Guisantes de línea pura
  r({ id: 'me_lp_1', concept: 'linea_pura', kind: 'opcion', prompt: '¿Por qué Mendel eligió el guisante para sus experimentos?',
    options: ['Crece rápido, da muchas semillas y sus rasgos tienen dos formas claras', 'Porque era lo único que había en el huerto', 'Porque los guisantes no tienen padres', 'Porque son verdes'], answer: 0,
    explain: 'Amarilla o verde, lisa o rugosa: sin términos medios. Así podía contar sin dudas.' }),
  r({ id: 'me_lp_2', concept: 'linea_pura', kind: 'vf', prompt: 'Mendel tapaba las flores con bolsitas para que los insectos no les trajeran polen de otra planta.', answer: true,
    explain: 'Verdadero. Si una abeja trae polen de cualquier planta, ya no sabes quién es el padre y el experimento no sirve.' }),
  r({ id: 'me_lp_3', concept: 'linea_pura', kind: 'ordenar', prompt: 'Ordena cómo cruzaba Mendel dos plantas a mano.', level: 2,
    steps: ['Elegir dos plantas de línea pura', 'Quitarle los estambres a una flor, antes de que suelte polen', 'Llevarle con un pincel el polen de la otra planta', 'Taparla con una bolsita de papel', 'Esperar las vainas y contar las semillas'],
    explain: 'Así controlaba quién era la madre y quién el padre de cada semilla.' }),
  r({ id: 'me_lp_4', concept: 'linea_pura', kind: 'opcion', prompt: '¿Qué es una planta de «línea pura»?',
    options: ['Una que, cruzada con las de su tipo, siempre da hijos iguales a ella', 'Una planta sin manchas', 'Una que crece en línea recta', 'Una que nunca da flores'], answer: 0,
    explain: 'Mendel pasó dos años comprobando que sus plantas eran puras antes de empezar a cruzarlas.' }),
  // Dominante y recesivo
  r({ id: 'me_dr_1', concept: 'dominante_recesivo', kind: 'opcion', prompt: 'Mendel cruzó plantas puras de semilla amarilla con plantas puras de semilla verde. ¿Cómo salieron los hijos?',
    options: ['Todos amarillos', 'Todos verdes', 'Todos verde amarillento', 'Mitad y mitad'], answer: 0,
    explain: 'El amarillo es dominante: tapa al verde. Pero el verde sigue ahí, escondido.' }),
  r({ id: 'me_dr_2', concept: 'dominante_recesivo', kind: 'vf', prompt: 'Una planta Aa tiene semillas amarillas, aunque lleve un factor verde.', answer: true,
    explain: 'Verdadero: con una sola A ya se ve amarilla. El factor a se esconde, y puede pasar a los hijos.' }),
  r({ id: 'me_dr_3', concept: 'dominante_recesivo', kind: 'opcion', prompt: 'Una semilla es verde (el rasgo recesivo). ¿Qué factores lleva?', level: 2,
    options: ['aa', 'Aa', 'AA', 'No se puede saber'], answer: 0,
    explain: 'Lo recesivo solo se ve cuando no hay ninguna mayúscula que lo tape. En cambio, una amarilla puede ser AA o Aa.' }),
  // Tres a uno
  r({ id: 'me_ta_1', concept: 'tres_a_uno', kind: 'opcion', prompt: 'Los hijos amarillos (Aa) se polinizaron entre ellos. ¿Qué encontró Mendel en los nietos?',
    options: ['Tres amarillas por cada verde', 'Todas amarillas', 'Todas verdes', 'Mitad y mitad'], answer: 0,
    explain: '6022 amarillas y 2001 verdes: el verde escondido volvió, en uno de cada cuatro.' }),
  r({ id: 'me_ta_2', concept: 'tres_a_uno', kind: 'opcion', prompt: 'Mendel contó 6022 semillas amarillas y 2001 verdes. ¿Cuántas veces más amarillas hay, más o menos?', level: 2,
    options: ['3', '2', '4', '6'], answer: 0,
    explain: '6022 ÷ 2001 = 3,01. Casi exacto: tres a uno.' }),
  r({ id: 'me_ta_3', concept: 'tres_a_uno', kind: 'vf', prompt: 'Con solo cuatro semillas siempre salen exactamente tres amarillas y una verde.', answer: false, level: 2,
    explain: 'Falso: es azar, como tirar una moneda. Con cuatro puede salir cualquier cosa; con miles, la proporción se acerca a 3 a 1. Por eso Mendel contó tanto.' }),
  // El cuadro de los cruces (minijuego)
  r({ id: 'me_cc_1', concept: 'cuadro_cruces', kind: 'opcion', prompt: 'En el cuadro de un cruce, ¿qué va en cada casilla?',
    options: ['La letra de su fila junto con la de su columna', 'La suma de los dos padres', 'El rasgo del padre más fuerte', 'Una letra al azar'], answer: 0,
    explain: 'Cada padre pasa uno de sus dos factores: la fila es lo que pasa uno, la columna lo que pasa el otro.' }),
  r({ id: 'me_cr_1', concept: 'cuadro_cruces', kind: 'herencia', prompt: 'Cruza dos plantas amarillas que llevan un verde escondido (Aa × Aa). Llena el cuadro.',
    herencia: { modo: 'cuadro', rasgo: 'color', padres: [1, 1] },
    explain: 'AA, Aa, Aa y aa: tres amarillas y una verde. Es el 3 a 1 de Mendel.' }),
  r({ id: 'me_cr_2', concept: 'cuadro_cruces', kind: 'herencia', prompt: 'Una planta pura de semilla amarilla (AA) con una pura de semilla verde (aa). Llena el cuadro.',
    herencia: { modo: 'cuadro', rasgo: 'color', padres: [2, 0] },
    explain: 'Las cuatro casillas dan Aa: todos los hijos salen amarillos, con el verde escondido.' }),
  r({ id: 'me_cr_3', concept: 'cuadro_cruces', kind: 'herencia', prompt: 'Una planta de semilla lisa con un factor rugoso (Ll) y una de semilla rugosa (ll). Llena el cuadro.', level: 2,
    herencia: { modo: 'cuadro', rasgo: 'forma', padres: [1, 0] },
    explain: 'Ll, Ll, ll, ll: mitad lisas y mitad rugosas.' }),
  r({ id: 'me_cr_4', concept: 'cuadro_cruces', kind: 'herencia', prompt: 'Cruzas Aa × Aa y salen 8 semillas. Si sale justo lo que dice el cuadro, ¿cuántas son amarillas?',
    herencia: { modo: 'cuantas', rasgo: 'color', padres: [1, 1], total: 8 },
    explain: 'Tres de cada cuatro: 6 amarillas y 2 verdes.' }),
  r({ id: 'me_cr_5', concept: 'cuadro_cruces', kind: 'herencia', prompt: 'Una planta de flor púrpura con un factor blanco (Pp) con una de flor blanca (pp). De 8 hijos, ¿cuántos tienen flor púrpura?', level: 2,
    herencia: { modo: 'cuantas', rasgo: 'flor', padres: [1, 0], total: 8 },
    explain: 'Pp, Pp, pp, pp: la mitad. 4 púrpuras y 4 blancas.' }),
  r({ id: 'me_cr_6', concept: 'cuadro_cruces', kind: 'herencia', prompt: 'Cruzas Ll × Ll y cuentas 400 semillas. ¿Cuántas esperas que sean lisas?', level: 2,
    herencia: { modo: 'cuantas', rasgo: 'forma', padres: [1, 1], total: 400 },
    explain: '400 ÷ 4 × 3 = 300 lisas y 100 rugosas.' }),
  r({ id: 'me_cr_7', concept: 'cuadro_cruces', kind: 'herencia', prompt: 'Salieron 3 plantas amarillas por cada verde. ¿Qué factores tenían los padres?', level: 2,
    herencia: { modo: 'padres', rasgo: 'color', hijos: { dom: 3, rec: 1 } },
    explain: 'Aa × Aa: los dos llevaban el verde escondido. Si uno fuera AA, no saldría ningún verde.' }),
  r({ id: 'me_cr_8', concept: 'cuadro_cruces', kind: 'herencia', prompt: 'De un cruce salió la mitad de flores púrpuras y la mitad blancas. ¿Qué padres sirven?', level: 2,
    herencia: { modo: 'padres', rasgo: 'flor', hijos: { dom: 1, rec: 1 } },
    explain: 'Pp × pp: uno pasa P o p; el otro, siempre p. Mitad y mitad.' }),
  r({ id: 'me_cr_9', concept: 'cuadro_cruces', kind: 'herencia', prompt: 'Todos los hijos salieron enanos. ¿Qué factores tenían los padres?', level: 3,
    herencia: { modo: 'padres', rasgo: 'tallo', hijos: { dom: 0, rec: 12 } },
    explain: 'tt × tt: si alguno llevara una T, algún hijo saldría alto.' }),
  r({ id: 'me_cr_10', concept: 'cuadro_cruces', kind: 'herencia', prompt: 'Una planta alta pura (TT) con una alta que lleva un factor enano (Tt). De 12 hijos, ¿cuántos salen altos?', level: 3,
    herencia: { modo: 'cuantas', rasgo: 'tallo', padres: [2, 1], total: 12 },
    explain: 'TT, TT, Tt, Tt: todos llevan una T. Los 12 salen altos, aunque la mitad esconde un enano.' }),
  // Mendel, el olvidado
  r({ id: 'me_vm_1', concept: 'vida_mendel', kind: 'opcion', prompt: '¿Qué pasó cuando Mendel presentó su trabajo en 1865?',
    options: ['Nadie entendió su importancia', 'Ganó un premio enseguida', 'Lo expulsaron del monasterio', 'Lo nombraron rey'], answer: 0,
    explain: 'Lo escucharon con respeto y nadie hizo preguntas. Se redescubrió en 1900, dieciséis años después de su muerte.' }),
  r({ id: 'me_vm_2', concept: 'vida_mendel', kind: 'vf', prompt: 'Mendel usó matemáticas para estudiar a los seres vivos.', answer: true,
    explain: 'Verdadero: contó, sacó proporciones y pensó en el azar. Eso era muy raro en la biología de su época.' }),
  r({ id: 'me_vm_3', concept: 'vida_mendel', kind: 'opcion', prompt: '¿Cómo se llaman hoy los «factores» de Mendel?', level: 2,
    options: ['Genes', 'Átomos', 'Células', 'Vitaminas'], answer: 0,
    explain: 'Van en el ADN de cada célula, uno de la madre y uno del padre.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'abadia_tomas', field: 'ciencia', name: 'La abadía de Santo Tomás', where: 'Brünn (Brno), Moravia, 1865',
    text: 'El monasterio de los agustinos en Brünn Viejo, con su basílica gótica de ladrillo. Era también un centro de estudio: sus monjes enseñaban en las escuelas de la ciudad. En su huerto, Mendel cruzó guisantes de 1856 a 1863. Hoy hay un museo dedicado a él.' },
  { id: 'escuela_real', field: 'ciencia', name: 'La Escuela Real de Brünn', where: 'Brünn (Brno), Moravia, 1865',
    text: 'La escuela secundaria donde Mendel enseñó física e historia natural durante catorce años, como maestro suplente. Allí se reunía la Sociedad de Historia Natural, y allí leyó Mendel su trabajo sobre los guisantes, en dos tardes de 1865.' },
];

// ----- Brünn, 1865: la basílica y el monasterio al norte, con su patio; el huerto de guisantes al medio; los frutales
// con las colmenas al este, tras el muro; la calle y, al sur, el Mercado de la Col, las casas y la Escuela Real -----
const brunn: MapDef = {
  id: 'brunn', name: 'Brünn, 1865',
  rows: [
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    'TTTZZZZZTTTTTTTTTTTTTTTTTTTT#TTTTTTTTTTTTTTT',
    'T.,ZZZZZ...ZZZZZZZZZZZZZZZZ,#.............,T',
    'T..ZZZZZ,..ZZZZZZZZZZZZZZZZ.#.T.....T......T',
    'T..ZZZZZ.,.ZZZZZZZZZZZZZZZZ.#....T.........T',
    'T..ZZZZZ..,ZZZZZZZZZZZZZZZZ.#..........T...T',
    'T,.ZZZZZ..ffffffffffffffffff#..............T',
    'T.fffffffffffffffffffffffffff..T..........,T',
    'T.ffffffffffffffffffffffffffpppppppppppppp.T',
    'T.ppppppppppppppppppp,,,,,,.#.......p...T..T',
    'T.pZZZZZZZZpZZZZZZZZp,,,,,,......ZZZp......T',
    'T,pZZZZZZZZpZZZZZZZZp,,,,,,.........pZZ....T',
    'T.pccccccccpccccccccp,,T,,,,..T.....p.....,T',
    'T.ppppppppppppppppppp,,,,,,.,.......p.T....T',
    'T.pccccccccpccccccccp,,,,,,.......T.p......T',
    'T.pZZZZZZZZpZZZZZZZZp,,,,,,.........p......T',
    'T,pZZZZZZZZpZZZZZZZZp,,,,,,....T....p....T.T',
    'T.pccccccccpccccccccp,,,,,,,........p.....,T',
    'T.p,....,..p.,....,.p,,,,,,.,....,..p.,....T',
    'TppppppppppppppppppppppppppppppppppppppppppT',
    'TppppppppppppppppppppppppppppppppppppppppppT',
    'T,p.ffffffffffffff...,....ZZZZZZZZZ.,....,.T',
    'T.p.fZZfffffffZZff.ZZZZZZ.ZZZZZZZZZ..ZZZZZZT',
    'T.p,ffffffZfffffff,ZZZZZZ.ZZZZZZZZZ..ZZZZZZT',
    'T.p.ffffffffffffff.ZZZZZZ.ZZZZZZZZZ..ZZZZZZT',
    'T.p.ffffffffffffff..,....fffffffffff....,..T',
    'T,p.fZZfffffffffffTZZZ...fffffffffff,ZZZZZZT',
    'Tpppffffffffffffff.ZZZ,.TfffffffffffTZZZZZZT',
    'T.p,....,....,....,....,....,....,....,....T',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [2, 27],
  structures: [
    { kind: 'iglesia_gotica', x: 3, z: 1, w: 5, d: 6 },
    { kind: 'monasterio', x: 11, z: 2, w: 16, d: 4 },
    { kind: 'guisantal', x: 3, z: 10, w: 8, d: 2 },
    { kind: 'guisantal', x: 12, z: 10, w: 8, d: 2 },
    { kind: 'guisantal', x: 3, z: 15, w: 8, d: 2 },
    { kind: 'guisantal', x: 12, z: 15, w: 8, d: 2 },
    { kind: 'colmena', x: 33, z: 10, w: 3, d: 1 },
    { kind: 'colmena', x: 37, z: 11, w: 2, d: 1 },
    { kind: 'fuente', x: 10, z: 23, w: 1, d: 1 },
    { kind: 'puesto', x: 5, z: 22, w: 2, d: 1, color: '#c84a3a' },
    { kind: 'puesto', x: 14, z: 22, w: 2, d: 1, color: '#3a7ac8' },
    { kind: 'puesto', x: 5, z: 26, w: 2, d: 1, color: '#e8a030' },
    { kind: 'casa_brno', x: 19, z: 22, w: 3, d: 3 },
    { kind: 'casa_brno', x: 22, z: 22, w: 3, d: 3 },
    { kind: 'casa_brno', x: 37, z: 22, w: 3, d: 3 },
    { kind: 'casa_brno', x: 40, z: 22, w: 3, d: 3 },
    { kind: 'casa_brno', x: 19, z: 26, w: 3, d: 2 },
    { kind: 'casa_brno', x: 37, z: 26, w: 3, d: 2 },
    { kind: 'casa_brno', x: 40, z: 26, w: 3, d: 2 },
    { kind: 'escuela_real', x: 26, z: 21, w: 9, d: 4 },
  ],
  theme: {
    sky: '#a8c8e8', fog: '#d0d8dc', fogDensity: 0.011, ambient: '#c0c4b0', sun: '#fff8e8',
    tiles: { '.': '#8ab060', ',': '#9abc6a', p: '#c8b896', f: '#b8b0a0', c: '#7a5a3a', '#': '#c8b898', m: '#7a7062' },
    props: { tree: '#4a8a3a', trunk: '#6a5a4a', rock: '#8a8478', building: '#e8d8b0', roof: '#a8583a' },
  },
  places: [
    { id: 'abadia', name: 'La abadía de Santo Tomás', text: 'La basílica de ladrillo y el convento de los agustinos. Huele a cera y a libros viejos.', x: 15, z: 7, r: 5 },
    { id: 'huerto', name: 'El huerto de Mendel', text: 'Hileras de guisantes trepando por varas, con etiquetas en cada mata. Algunas flores llevan bolsitas de papel.', x: 11, z: 13, r: 5 },
    { id: 'frutales', name: 'Los frutales', text: 'Manzanos y perales detrás del muro del monasterio, y unas colmenas pintadas.', x: 35, z: 9, r: 5 },
    { id: 'mercado', name: 'El Mercado de la Col', text: 'La plaza del mercado de Brünn: coles, papas, ciruelas y una fuente barroca al medio.', x: 10, z: 24, r: 5 },
    { id: 'escuela', name: 'La Escuela Real', text: 'Tres pisos de ventanas en fila. Hoy en la noche se reúne aquí la Sociedad de Historia Natural.', x: 30, z: 26, r: 4 },
  ],
  wanderers: [
    { unit: 'verdulera_brno', lines: ['¿Guisantes? Los del padre Gregor no se venden: los cuenta. ¡Uno por uno! Nunca vi a nadie contar guisantes.', 'Desde que bajó esa luz morada, las vainas de mi puesto escupen. ¡Escupen!', 'Coles, papas, ciruelas para el kolache… Brünn come bien, joven.'] },
    { unit: 'alumno_brno', lines: ['El padre Gregor explica la física con manzanas que caen y guisantes que ruedan. Es el único que no grita.', 'Dice que esta noche lee su trabajo en la Sociedad. Mi papá dice que es sobre guisantes. ¿Quién va a ir a oír sobre guisantes?', 'Se presentó dos veces al examen para ser profesor de verdad, y las dos lo reprobaron. Pero es el que mejor enseña.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_napp', x: 19, z: 7, unit: 'abad_napp', facing: 0,
      talks: [
        { if: { notFlag: 'napp_hablo' }, lines: [
          { who: 'abad_napp', text: 'Bienvenido a Santo Tomás, hijo. Aquí rezamos, enseñamos y estudiamos. Las tres cosas, con paciencia.' },
          { who: 'abad_napp', text: 'El padre Gregor lleva ocho años cruzando guisantes en el huerto. Casi treinta mil plantas, y todas anotadas.' },
          { who: 'abad_napp', text: 'Pero desde que bajó esa luz morada, las semillas se revuelven y las abejas pican sin sentido. Búscalo en el huerto, detrás de la basílica.' },
        ], actions: [{ codex: 'lugar:abadia_tomas' }, { flag: 'napp_hablo' }] },
        { if: { flag: 'mendel_final' }, lines: [{ who: 'abad_napp', text: 'Algún día este monasterio será famoso por un huerto de guisantes. Recuérdalo.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'abad_napp', text: 'Descansa un poco. En la cocina hay kolache.' }], actions: [{ heal: true }, { toast: 'El abad te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_mendel', x: 11, z: 14, unit: 'mendel_1865', facing: 0,
      talks: [
        { if: { notFlag: 'mendel_hablo' }, lines: [
          { who: 'mendel_1865', text: 'Cuidado, no pises esa hilera: son amarillas puras. Y esa otra, verdes puras. Las tengo contadas desde hace años.' },
          { who: 'yo', text: '¿Contadas? ¿Para qué cuenta guisantes?' },
          { who: 'mendel_1865', text: 'Porque los números dicen lo que los ojos no ven. Todos creen que los rasgos se mezclan como pintura. Pero si cruzo amarillo con verde, no sale verdoso: sale amarillo. Y el verde vuelve en los nietos, uno de cada cuatro.' },
          { who: 'mendel_1865', text: 'La Entropía quiere probar lo contrario: que todo se mezcle hasta que no quede nada. Revolvió mis semillas, y esta noche tengo que leer mi trabajo en la Escuela Real.' },
          { who: 'mendel_1865', text: 'Toma: así cae una cuenta bien hecha, tres y uno. Y ayúdame con tres pruebas: el polen, las semillas y la cuenta.' },
        ], actions: [{ learn: 'carta_tres_a_uno' }, { codex: 'concepto:tres_a_uno' }, { codex: 'celebre:mendel' }, { flag: 'mendel_hablo' }, { toast: 'Nueva carta: Tres a uno (recuerda el orden)' }] },
        { if: { all: [{ flag: 'mendel_libre' }, { notFlag: 'mendel_final' }] }, lines: [
          { who: 'mendel_1865', text: 'Las semillas vuelven a su vaina, y mis cuentas a su cuaderno.' },
          { who: 'mendel_1865', text: 'Esta noche leeré mi trabajo. Quizás nadie lo entienda. Pero los números no se van a ninguna parte: esperan.' },
          { who: 'mendel_1865', text: 'Toma el cuaderno. Mi tiempo llegará.' },
        ], actions: [{ give: 'cuaderno_mendel' }, { give: 'kolache', qty: 2 }, { codex: 'concepto:vida_mendel' }, { codex: 'lugar:escuela_real' }, { flag: 'mendel_final' }] },
        { if: { all: [{ flagsCount: ['exp_polen', 'exp_semillas', 'exp_cuenta'], min: 3 }, { notFlag: 'exp_herencia' }] }, lines: [
          { who: 'mendel_1865', text: 'El polen, las semillas y la cuenta: ya sabes lo que yo sé. Ahora, a cruzar.' },
          { who: 'mendel_1865', text: 'Mi cuaderno está en la mesa del patio, frente al convento. La Entropía borró los cruces: hay que rehacerlos con el cuadro.' },
        ] },
        { if: { flag: 'exp_herencia' }, lines: [{ who: 'mendel_1865', text: 'El eco se metió al salón de la Escuela Real, donde leo esta noche. Si se vuelve enredadera, no te quedes entre sus tallos. Y cuando cuente a gritos, mira dónde caen los guisantes.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'mendel_1865', text: 'Siéntate a la sombra de las varas. Las plantas también descansan.' }], actions: [{ heal: true }, { toast: 'Mendel te cura' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_polen', x: 6, z: 13, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_polen' }, lines: [{ who: 'narrador', text: 'Un pincelito, unas pinzas y un montón de bolsitas de papel. Una nota de Mendel: «Que nadie elija al padre por mí: ni el viento ni las abejas».' }],
          actions: [{ reto: { concepts: ['linea_pura'], count: 2, pass: 2, title: 'El polen' }, onPass: [{ flag: 'exp_polen' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'Se coló polen ajeno. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Las flores tapadas esperan, cada una con su etiqueta.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_semillas', x: 22, z: 12, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_semillas' }, lines: [{ who: 'narrador', text: 'Vainas abiertas sobre una mesa. Sus padres eran una planta amarilla y una verde, y todas las semillas son… amarillas. ¿Dónde se fue el verde?' }],
          actions: [{ reto: { concepts: ['dominante_recesivo'], count: 2, pass: 2, title: 'Las semillas' }, onPass: [{ flag: 'exp_semillas' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'Las semillas se revuelven. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Todas amarillas. El verde no se fue: se escondió.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_cuenta', x: 25, z: 7, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_cuenta' }, lines: [{ who: 'narrador', text: 'Dos montones de semillas y una hoja con rayitas de cinco en cinco. Un montón amarillo, enorme; uno verde, más chico. Arriba dice: «¿Cuántas veces?».' }],
          actions: [{ reto: { concepts: ['tres_a_uno'], count: 2, pass: 2, title: 'La cuenta' }, onPass: [{ flag: 'exp_cuenta' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'Se perdió la cuenta. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: '6022 amarillas, 2001 verdes. Tres a uno, casi exacto.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_cruces', x: 14, z: 7, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_polen', 'exp_semillas', 'exp_cuenta'], min: 3 }, { notFlag: 'exp_herencia' }] },
          lines: [{ who: 'narrador', text: 'El cuaderno de Mendel, abierto en una mesa del patio. La Entropía borró los cruces: qué padres, qué hijos, cuántos de cada uno. Para llegar a la Escuela Real antes de la charla, hay que rehacerlos.' }],
          actions: [{ minijuego: { tipo: 'herencia', concepts: ['cuadro_cruces'], title: 'El cuaderno de los cruces' },
            onWin: [{ flag: 'exp_herencia' }, { give: 'kolache' }, { toast: '¡Cruces al día! La Escuela Real te espera' }], onLose: [{ toast: 'Cada casilla junta la letra de su fila con la de su columna. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_herencia' }, lines: [{ who: 'narrador', text: 'El cuaderno. ¿Rehacer otro cruce?' }],
          actions: [{ minijuego: { tipo: 'herencia', concepts: ['cuadro_cruces'], title: 'Otro cruce' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Columnas y columnas de números. Mendel quiere primero sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_colmenar', x: 41, z: 3, items: [{ id: 'kolache', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_colmenar' },
    { kind: 'chest', id: 'cofre_mercado', x: 17, z: 27, items: [{ id: 'kolache' }], coins: 20 },
    { kind: 'enemy', id: 'vainas_huerto', x: 7, z: 17, group: ['vaina_rebelde', 'vaina_rebelde'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'vainas_varas', x: 24, z: 15, group: ['vaina_rebelde', 'vaina_rebelde', 'vaina_rebelde'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'abejas_frutales', x: 33, z: 6, group: ['abeja_revuelta', 'abeja_revuelta'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'abejas_colmenar', x: 39, z: 14, group: ['abeja_revuelta', 'abeja_revuelta', 'abeja_revuelta'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_mercado', x: 12, z: 25, group: ['vaina_rebelde', 'abeja_revuelta', 'vaina_rebelde'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_calle', x: 38, z: 20, group: ['abeja_revuelta', 'vaina_rebelde', 'abeja_revuelta'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'puerta_escuela', x: 30, z: 25, zone: 'salon_escuela', to: [10, 17], label: 'Entrar a la Escuela Real',
      lockedUnless: { flag: 'exp_herencia' }, locked: 'La puerta está cerrada hasta la charla. Mendel dijo que primero hicieras sus pruebas.',
    },
    { kind: 'exit', id: 'salida_archivo_me', x: 1, z: 27, field: 'archivo', zone: 'vestibulo', to: [12, 12], label: 'Volver al Archivo' },
  ],
};

// ----- El salón de la Escuela Real (arena): de noche, la sala de la Sociedad de Historia Natural, con la pizarra
// de tiza al fondo, estantes de libros y bancas a los costados -----
const salon: MapDef = {
  id: 'salon_escuela', name: 'El salón de la Escuela Real', music: 'combate',
  rows: [
    '#####################',
    '#ZZfffffZZZZZfffffZZ#',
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
    '#ZZfffffffffffffffZZ#',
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
    { kind: 'pizarra_tiza', x: 8, z: 1, w: 5, d: 1 },
    { kind: 'estante', x: 1, z: 1, w: 2, d: 1 },
    { kind: 'estante', x: 18, z: 1, w: 2, d: 1 },
    { kind: 'banca', x: 1, z: 5, w: 2, d: 1 },
    { kind: 'banca', x: 18, z: 5, w: 2, d: 1 },
    { kind: 'banca', x: 1, z: 9, w: 2, d: 1 },
    { kind: 'banca', x: 18, z: 9, w: 2, d: 1 },
    { kind: 'banca', x: 1, z: 13, w: 2, d: 1 },
    { kind: 'banca', x: 18, z: 13, w: 2, d: 1 },
  ],
  theme: {
    sky: '#1a1e2a', fog: '#3a3428', fogDensity: 0.016, ambient: '#c8b090', sun: '#ffe0a8',
    tiles: { f: '#8a6a4a', '#': '#d8ccb0', Z: '#8a6a4a' },
    props: { tree: '#4a8a3a', trunk: '#6a5a4a', rock: '#8a8478', building: '#d8ccb0', roof: '#7a6a62' },
  },
  places: [{ id: 'salon', name: 'El salón', text: 'Bancas de madera, lámparas de aceite y una pizarra con un cuadro de guisantes dibujado en tiza. La charla iba a empezar.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_mendel', x: 10, z: 7, group: ['eco_mendel_1865'], level: 5, boss: true,
      intro: [
        { who: 'eco_mendel_1865', text: 'Los rasgos se mezclan como pintura: amarillo con verde, verdoso; verdoso con amarillo, casi nada. Al final todo queda gris. Nada se hereda. Todo se pierde.' },
        { who: 'yo', text: 'Mendel lo contó: el verde no se mezcla, se esconde. Y vuelve en los nietos, uno de cada cuatro.' },
        { who: 'eco_mendel_1865', text: '¿Contar? Nadie va a escuchar esta noche. ¡Nadie lo va a entender, nunca!' },
        { who: 'mendel_1865', text: '(Desde la puerta) ¡Si se vuelve enredadera, no te quedes entre sus tallos! Y cuando cuente a gritos, fíjate dónde caen los guisantes.' },
      ],
      onWin: [{ flag: 'mendel_libre' }, { celebre: 'mendel' }, { fichas: 2 }, { toast: '¡El eco se calma: Mendel queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_mendel_libre', x: 10, z: 11, unit: 'c_mendel', if: { flag: 'mendel_libre' },
      talks: [
        { if: { notFlag: 'mendel_libre_hablo' }, lines: [
          { who: 'c_mendel', text: 'Gracias. La Entropía quería que todo se mezclara y se perdiera. Pero lo que se hereda no se pierde: a veces solo se esconde.' },
          { who: 'c_mendel', text: 'Cuenta con paciencia, aunque nadie te escuche todavía. Lo que es verdad espera su tiempo.' },
          { who: 'c_mendel', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'mendel_libre_hablo' }] },
        { lines: [{ who: 'c_mendel', text: 'Tres a uno, tres a uno… Mi tiempo llegará.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_salon', x: 10, z: 19, zone: 'brunn', to: [30, 26], label: 'Volver a Brünn', lockedUnless: { flag: 'mendel_libre' }, locked: 'Los tallos de la enredadera tapan la puerta: no te dejan salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'ciencia_mendel', name: 'Ciencia: lo que se hereda', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz verde clara hacia Brünn, 1865', done: { flag: 'zona:brunn' }, target: 'portal_mendel', zone: 'vestibulo' },
      { text: 'Habla con el abad frente al convento', done: { flag: 'napp_hablo' }, target: 'npc_napp', zone: 'brunn' },
      { text: 'Encuentra a Mendel en el huerto', done: { flag: 'mendel_hablo' }, target: 'npc_mendel', zone: 'brunn' },
      { text: 'Haz las tres pruebas: el polen, las semillas y la cuenta', done: { flagsCount: ['exp_polen', 'exp_semillas', 'exp_cuenta'], min: 3 } },
      { text: 'Rehaz los cruces en el cuaderno de Mendel', done: { flag: 'exp_herencia' }, target: 'mesa_cruces', zone: 'brunn' },
      { text: 'Vence al eco de Mendel en la Escuela Real', done: { flag: 'mendel_libre' }, target: 'puerta_escuela', zone: 'brunn' },
      { text: 'Habla con Mendel, ya libre', done: { flag: 'mendel_libre_hablo' }, target: 'npc_mendel_libre', zone: 'salon_escuela' },
      { text: 'Vuelve con Mendel a su huerto', done: { flag: 'mendel_final' }, target: 'npc_mendel', zone: 'brunn' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_mendel' }, { toast: 'Época completa: Brünn, 1865. Mendel se une a tus célebres.' }],
  },
  {
    id: 'colmenar_escondido', name: 'Miel para el abad', startIf: { flag: 'napp_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido en la esquina de los frutales, tras el muro del monasterio', done: { flag: 'secreto_colmenar' } }],
    reward: [{ coins: 20 }],
  },
];

export const MENDEL = { units, abilities, items, maps: [brunn, salon], concepts, challenges, celebrities: [], landmarks, quests };
