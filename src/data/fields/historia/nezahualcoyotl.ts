// Historia, época 5: Tenochtitlan, hacia 1450. La ciudad de los mexicas está en una isla del lago de Texcoco, unida a
// tierra por calzadas: el recinto sagrado con el Templo Mayor y sus dos templos (el de Tláloc y el de Huitzilopochtli),
// el juego de pelota, el palacio del tlatoani Moctezuma Ilhuicamina, el tianguis, los canales con canoas y, en las
// orillas, las chinampas. En 1449 el lago creció e inundó la ciudad, y Moctezuma le pidió ayuda a su aliado
// Nezahualcóyotl, el tlatoani de Texcoco, poeta e ingeniero: él dirigió el albarradón, un dique de estacas, piedra y
// tierra de unos 16 km que separó el agua salada del lago del agua dulce que rodea Tenochtitlan. La Entropía soltó aquí
// al eco de Nezahualcóyotl, que piensa que nada dura («no para siempre en la tierra») y por eso quiere que el agua se
// lo lleve todo: abrió el dique, el salitre sube a las chinampas y las cuentas del tributo se borran. Hay tres pruebas
// (las chinampas, el Templo Mayor y el albarradón), el minijuego El tributo (contar de veinte en veinte con los signos
// de las listas pintadas) y el eco en la compuerta del albarradón, donde se transforma en la serpiente del lago e
// invoca el acueducto. Rigor: escolar. Las fechas mexicas varían según las fuentes; se dice «hacia» cuando hace falta,
// y no se muestran sacrificios: se habla de los templos y de sus dioses.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Nezahualcóyotl, con lo que sabe el tlacuilo)
  { id: 'carta_veinte', name: 'Cuenta de veinte', icon: 'triple', field: 'historia', description: 'Veinte granos de cacao, una bandera del tributo, caen sobre un grupo de enemigos, en tres tandas. En el QTE, toca los granos que cruzan: cuéntalos de veinte en veinte.', element: 'ingenio', kind: 'attack', shape: 'area', range: 5, area: 1.3, power: 3, hits: 3, cost: 3, cooldown: 2, fx: 'blast', qte: 'blancos', color: '#e8c040', concept: 'vigesimal' },
  // Enemigos
  { id: 'escupitajo_salitre', name: 'Escupitajo de salitre', field: 'historia', description: 'Escupe granos de sal que queman la piel y la tierra.', element: 'caos', kind: 'attack', shape: 'single', range: 4, power: 5, cost: 1, cooldown: 1, fx: 'bolt', color: '#e8eef0', status: [{ id: 'quemado', turns: 2, chance: 0.25 }] },
  { id: 'mano_cola', name: 'La mano de la cola', field: 'historia', description: 'Te agarra con la mano que tiene en la punta de la cola y te jala hacia el agua.', element: 'fisico', kind: 'attack', shape: 'single', range: 2, power: 7, cost: 2, cooldown: 1, fx: 'slash', color: '#4a5a7a', status: [{ id: 'ralentizado', turns: 1, chance: 0.35 }] },
];

const items: ItemDef[] = [
  { id: 'lista_tributo', name: 'Una hoja de la lista de tributo', field: 'historia', kind: 'reliquia', rarity: 'historico', color: '#e8d4a8', perks: { xp: 0.06, coins: 0.08 },
    description: 'Papel de amate pintado por un tlacuilo: el glifo de un pueblo y, al lado, mantas, cargas de maíz y plumas, con sus banderas y sus puntos.',
    lore: 'Los mexicas no escribían con letras: pintaban. Cada pueblo tenía su glifo, como un dibujo de su nombre (Chapultepec, «el cerro del chapulín», es un cerro con un saltamontes). Las listas de tributo decían qué entregaba cada pueblo y cuánto. Después de la conquista se copiaron en el Códice Mendoza, hacia 1541, con notas en español al lado.' },
  { id: 'tamales', name: 'Tamales y atole', field: 'historia', kind: 'consumible', description: 'Tamales de maíz envueltos en hoja, con frijol, y un jarrito de atole caliente, del tianguis. Recupera 25 de vida.', heal: 25, color: '#e8c040' },
];

const NEZA_MODEL: UnitDef['model'] = { skin: '#a87050', body: '#f4f0e8', legs: '#a87050', accent: '#2ac8b8', hair: { style: 'pageboy', color: '#1a120c' }, top: 'tunic', cape: '#2aa8a0', accessories: ['diadem', 'earrings'], accessoryColor: '#2ac8b8', boots: '#8a6a4a', mouth: 'neutral', gear: { main: { shape: 'scroll', color: '#e8dcc0' } } };

const units: UnitDef[] = [
  {
    id: 'nezahualcoyotl_1450', name: 'Nezahualcóyotl', title: 'Tlatoani de Texcoco', field: 'historia',
    model: NEZA_MODEL,
    stats: { hp: 30, atk: 4, def: 5, mov: 3, spd: 5, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Tiene unos 48 años y gobierna Texcoco, la ciudad aliada de Tenochtitlan al otro lado del lago. Escribe poemas en náhuatl y sabe de agua, de piedra y de leyes. Moctezuma le pidió que salvara la ciudad de la inundación.',
  },
  {
    id: 'moctezuma_i', name: 'Moctezuma Ilhuicamina', title: 'Tlatoani de Tenochtitlan', field: 'historia',
    model: { skin: '#a87050', body: '#f4f0e8', legs: '#a87050', accent: '#2a9ac8', hair: { style: 'pageboy', color: '#1a120c' }, top: 'tunic', cape: '#2a9ac8', accessories: ['crown', 'earrings'], accessoryColor: '#3ab8d8', boots: '#8a6a4a', build: 'broad', brow: 'thick', mouth: 'serious', gear: { main: { shape: 'staff', color: '#c8a040' } } },
    stats: { hp: 28, atk: 5, def: 5, mov: 3, spd: 4, energy: 5 }, element: 'fisico', abilities: [],
    bio: 'El quinto tlatoani de los mexicas. Su nombre quiere decir «el señor enojado que flecha el cielo». Agrandó el Templo Mayor y ahora ve cómo el lago se mete en las calles.',
  },
  {
    id: 'tlacuilo', name: 'Tlacuilo', title: 'El que pinta las cuentas', field: 'historia',
    model: { skin: '#b07a52', body: '#e8dcc0', legs: '#b07a52', accent: '#b8302a', hair: { style: 'bob', color: '#1a120c' }, top: 'tunic', accessories: ['headband'], accessoryColor: '#b8302a', boots: '#8a6a4a', build: 'slim', mouth: 'smile', gear: { main: { shape: 'brush', color: '#2a1a10' } } },
    stats: { hp: 20, atk: 2, def: 3, mov: 3, spd: 4, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Pinta en papel de amate lo que entrega cada pueblo, con puntos, banderas, plumas y bolsas. Desde que el agua salada se metió en el almacén, las cuentas se le borran.',
  },
  {
    id: 'chinampera', name: 'Chinampera', title: 'Siembra sobre el lago', field: 'historia',
    model: { skin: '#a87050', body: '#e8e0d0', legs: '#c8b890', accent: '#e8862a', hair: { style: 'braids', color: '#1a120c' }, top: 'dress', accessories: ['flowers'], accessoryColor: '#e8862a', lashes: true, mouth: 'smile', gear: { main: { shape: 'sapling', color: '#5a9a3a' } } },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Saca lodo del fondo del canal con una red y lo echa sobre su chinampa. Siembra maíz, frijol, calabaza, chile y cempasúchil, y saca varias cosechas al año.',
  },
  {
    id: 'pochteca', name: 'Pochteca', title: 'Mercader de lejos', field: 'historia',
    model: { skin: '#b07a52', body: '#c8a878', legs: '#8a6a4a', accent: '#3a8a4a', hair: { style: 'messy', color: '#1a120c' }, top: 'tunic', accessories: ['backpack'], accessoryColor: '#8a6a3a', boots: '#6a4a2a', build: 'broad', mouth: 'grin', gear: { main: { shape: 'staff', color: '#7a5a32' } } },
    stats: { hp: 24, atk: 4, def: 4, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Viaja a pie, con cargadores, hasta tierras calientes de la costa. Trae cacao, plumas de quetzal, conchas y jade, y vende en el tianguis.',
  },
  {
    id: 'salitre_lago', name: 'Costra de salitre', title: 'Subió por el dique roto', field: 'historia',
    model: { shape: 'monster', monster: 'salitre', skin: '#e8eef0', body: '#e8eef0', accent: '#8a3aff', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 15, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['escupitajo_salitre'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'tamales', chance: 0.2 }],
    bio: 'Cristales de sal del lago de Texcoco que se juntaron cuando el agua salada pasó el dique. Donde camina, la tierra se pone blanca y las plantas se secan.',
    lesson: 'El lago de Texcoco no tenía salida al mar: el agua se evaporaba y la sal se quedaba, así que en el este era salado. En el oeste, donde está Tenochtitlan, bajaban ríos y brotaban manantiales de agua dulce. Si el agua salada llegaba a las chinampas, las plantas morían.',
  },
  {
    id: 'ahuizotl', name: 'Ahuízotl', title: 'El animal del agua', field: 'historia',
    model: { shape: 'monster', monster: 'ahuizotl', skin: '#2a2a34', body: '#2a2a34', accent: '#8a3aff', eyes: '#c23cff', scale: 0.95 },
    stats: { hp: 24, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['mano_cola'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Un animal de las historias que se contaban en el lago: como un perrito de pelo negro y mojado, con manos de mono y otra mano en la punta de la cola. Con el agua revuelta, salió de los canales.',
    lesson: 'En Tenochtitlan se andaba más en canoa que a pie: por los canales llegaban el maíz, la leña, las piedras y la gente. Se dice que había decenas de miles de canoas. El ahuízotl era el animal que, según las historias, jalaba al fondo a quien se acercaba al agua.',
  },
  {
    id: 'eco_nezahualcoyotl_1450', name: 'El eco de Nezahualcóyotl', title: 'Si nada dura, que nada valga', field: 'historia',
    model: { ...NEZA_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', accent: '#8a3aff', accessoryColor: '#3a2a4a', cape: '#3a2a5a', gear: { main: { shape: 'staff', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 76, atk: 7, def: 4, mov: 3, spd: 5, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['albarradon', 'escupitajo_salitre', 'mano_cola'],
    special: { name: 'El agua salada', shout: '¡Que el lago se lo lleve todo!', color: '#8ac8e8', every: 13, steps: [
      { kind: 'summon', ids: ['salitre_lago'] }, { kind: 'zones', at: 0.4, pattern: 'lineas', power: 5, color: '#cfe8f0' } ] },
    boss: true, xp: 120, coins: 52, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'La serpiente del lago', text: 'El eco levanta los brazos y el lago responde: el agua salada sube por el dique roto, se enrosca y se pone de pie. Arriba tiene una cabeza de piedra, como las del Templo Mayor, con las fauces abiertas.', minijuego: 'tributo',
        arena: { sky: '#1a2430', fog: '#2a3a48', light: '#a8d8f0' },
        model: { shape: 'monster', monster: 'coatl', body: '#2a8ab8', accent: '#2ac8a0', eyes: '#c23cff', scale: 1.3 },
        summon: ['ahuizotl', 'salitre_lago'] },
      { atHp: 0.3, name: 'El acueducto', text: 'Sobre el lago se levanta un caño de piedra que viene desde el cerro de Chapultepec, y el agua dulce corre por arriba, brillando. Pero la serpiente la quiere salar.', haste: 1.15, special: INVOCACIONES.nezahualcoyotl,
        hazard: { name: 'Olas saladas', every: 4, count: 3, power: 5, color: '#cfe8f0', status: [{ id: 'ralentizado', turns: 1, chance: 0.3 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Nezahualcóyotl. Escribió que nada es para siempre en la tierra, y su eco lo entendió al revés: si nada dura, que nada valga. Abrió el dique para que el agua salada se lleve la ciudad.',
    lesson: 'Una cuenta en base 20 se arma igual que una en base 10, solo que cada lugar vale veinte veces el anterior: 1, 20, 400, 8000. Para escribir un número, se ve cuántas veces cabe el signo más grande y lo que sobra se pasa al siguiente. Las computadoras hacen lo mismo en base 2, y los programadores también usan la base 16.',
    exam: ['vigesimal', 'vida_nezahualcoyotl'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'vigesimal', field: 'historia', name: 'La cuenta de veinte', topic: 'nezahualcoyotl', ability: 'carta_veinte',
    summary: 'Los mexicas, como los mayas y otros pueblos de Mesoamérica, contaban de veinte en veinte: los dedos de las manos y de los pies. En náhuatl, 20 es cempohualli («una cuenta»), 400 es centzontli («un cabello», es decir, incontables) y 8000 es cenxiquipilli («una bolsa»). En las listas de tributo, los tlacuilos pintaban los números con signos que se repiten: un punto (o un dedo) vale 1; una bandera (pantli), 20; una pluma o cabellera (tzontli), 400; y una bolsa de copal (xiquipilli), 8000. Cada signo vale veinte veces el anterior. Para leer, se suma: 2 banderas y 5 puntos son 45. Para escribir con la menor cantidad de signos, cada 20 puntos se cambian por una bandera, y cada 20 banderas por una pluma. Los granos de cacao, que servían de moneda, se contaban por bolsas de 8000.',
    example: ['1 pluma, 1 bandera y 3 puntos: 400 + 20 + 3 = 423.', '4 pueblos dan 25 mantas cada uno: 4 banderas y 20 puntos, que se cambian por 5 banderas: 100 mantas.'] },
  { id: 'chinampas', field: 'historia', name: 'Las chinampas', topic: 'nezahualcoyotl',
    summary: 'Una chinampa es una parcela de cultivo hecha a mano sobre el lago, en las partes poco hondas. Se marcaba un rectángulo con estacas, se tejía una cerca de ramas y se rellenaba con capas de lodo del fondo y plantas del lago, hasta que asomaba sobre el agua. En las orillas se plantaban ahuejotes, unos sauces altos y delgados cuyas raíces la sujetaban. Entre chinampa y chinampa quedaban canales por donde pasaban las canoas. Como la tierra siempre estaba húmeda y se abonaba con lodo nuevo, daba varias cosechas al año: maíz, frijol, calabaza, chile, tomate, amaranto y flores. Alimentaban a una ciudad de unas 200 000 personas. Necesitaban agua dulce: si entraba el agua salada del lago, se perdían. Todavía hay chinampas en Xochimilco, en la Ciudad de México.',
    example: ['Maíz, frijol y calabaza juntos (la milpa) se ayudan: el maíz sostiene al frijol y la calabaza tapa el suelo.', 'Una chinampa podía medir unos 30 metros de largo y pocos de ancho, para regarla desde el canal.'] },
  { id: 'templo_mayor', field: 'historia', name: 'El Templo Mayor', topic: 'nezahualcoyotl',
    summary: 'En el centro de Tenochtitlan, dentro de un recinto cerrado por un muro con serpientes (el coatepantli), estaba el Templo Mayor: una pirámide con dos escalinatas y, arriba, dos templos. Uno era de Tláloc, el dios de la lluvia y del agua, pintado de azul y blanco; el otro, de Huitzilopochtli, el del sol y la guerra, pintado de rojo. Miraba al poniente. Los mexicas lo agrandaron siete veces: cada vez construían uno nuevo por encima del anterior, como capas de una cebolla. Hacia 1450, Moctezuma Ilhuicamina hizo una de esas ampliaciones. Según la leyenda, los mexicas fundaron la ciudad en 1325 donde vieron un águila parada sobre un nopal, en una isla del lago; es la imagen del escudo de México. Las ruinas del Templo Mayor se encontraron en 1978, cuando unos trabajadores de la luz hallaron la gran piedra de Coyolxauhqui, en pleno centro de la Ciudad de México.',
    example: ['Al pie de las escalinatas había grandes cabezas de serpiente de piedra.', 'Cerca del templo estaba el juego de pelota, donde la pelota de hule se golpeaba con la cadera.'] },
  { id: 'albarradon', field: 'historia', name: 'El albarradón y el agua', topic: 'nezahualcoyotl',
    summary: 'El lago de Texcoco no tenía salida: el agua se iba solo evaporándose, y por eso en el este era salado. En el oeste, alrededor de Tenochtitlan, entraba agua dulce de ríos y manantiales. En 1449 las lluvias hicieron crecer el lago y la ciudad se inundó. El tlatoani Moctezuma Ilhuicamina le pidió ayuda a Nezahualcóyotl, el tlatoani de Texcoco, que dirigió la obra: un dique de unos 16 km, de norte a sur, hecho con dos filas de estacas y, entre ellas, piedra y tierra apisonada. Tenía compuertas para manejar el agua. Así separó el agua salada (afuera) de la dulce (adentro), protegió la ciudad de las crecidas y salvó las chinampas. Se lo llamó el albarradón de Nezahualcóyotl. Años después, hacia 1466, se hizo un acueducto de piedra que traía agua de beber desde el cerro de Chapultepec, con dos caños para limpiar uno mientras se usaba el otro.',
    example: ['Las calzadas que unían la isla con tierra también tenían puentes que se quitaban, y servían de diques.', 'Miles de personas de varios pueblos trabajaron juntas en el albarradón.'] },
  { id: 'vida_nezahualcoyotl', field: 'historia', name: 'Nezahualcóyotl', topic: 'nezahualcoyotl',
    summary: 'Nezahualcóyotl («coyote que ayuna») nació en 1402 en Texcoco, hijo del tlatoani Ixtlilxóchitl. Cuando tenía unos 16 años, los tepanecas de Azcapotzalco atacaron Texcoco y mataron a su padre, mientras él miraba escondido en un árbol. Vivió años huyendo. En 1428 se alió con los mexicas de Tenochtitlan y juntos vencieron a Azcapotzalco; así nació la Triple Alianza: Tenochtitlan, Texcoco y Tlacopan. Gobernó Texcoco de 1431 a 1472. Hizo leyes, juntó a sabios, pintores y poetas, y guardó los códices de su pueblo. Construyó obras de agua: el albarradón, el acueducto y los jardines y baños de Texcotzinco, en un cerro, con canales tallados en la roca. Escribió poemas en náhuatl sobre lo poco que dura la vida y sobre lo bonito de la «flor y canto» (in xóchitl in cuícatl), como llamaban a la poesía. Su cara estuvo en los billetes de 100 pesos de México.',
    example: ['Uno de sus versos dice: «No para siempre en la tierra: solo un poco aquí».', 'Los poemas que se le atribuyen los copiaron después de la conquista, en náhuatl con letras latinas.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'historia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // La cuenta de veinte
  r({ id: 'te_vg_1', concept: 'vigesimal', kind: 'opcion', prompt: '¿De cuánto en cuánto contaban los mexicas?',
    options: ['De veinte en veinte, con los dedos de manos y pies', 'De diez en diez', 'De doce en doce', 'De sesenta en sesenta'], answer: 0,
    explain: 'Veinte dedos, veinte unidades. Después, 20 veces 20 (400) y 20 veces 400 (8000).' }),
  r({ id: 'te_vg_2', concept: 'vigesimal', kind: 'vf', prompt: 'En las listas de tributo, una bandera vale 20.', answer: true,
    explain: 'Verdadero: la bandera (pantli) es una cuenta de veinte. La pluma vale 400 y la bolsa, 8000.' }),
  r({ id: 'te_vg_3', concept: 'vigesimal', kind: 'ordenar', prompt: 'Ordena los signos del que vale menos al que vale más.', level: 2,
    steps: ['El punto (1)', 'La bandera (20)', 'La pluma (400)', 'La bolsa (8000)'],
    explain: 'Cada signo vale veinte veces el anterior: 1, 20, 400, 8000.' }),
  // El tributo: leer
  r({ id: 'te_tl_1', concept: 'vigesimal', kind: 'tributo', prompt: 'Un pueblo entrega estas mantas. ¿Cuántas son?',
    tributo: { modo: 'leer', n: 45, que: 'mantas' },
    explain: '2 banderas son 40, y 5 puntos: 45 mantas.' }),
  r({ id: 'te_tl_2', concept: 'vigesimal', kind: 'tributo', prompt: '¿Cuántas cargas de maíz dice la lista?',
    tributo: { modo: 'leer', n: 100, que: 'cargas de maíz' },
    explain: '5 banderas × 20 = 100 cargas.' }),
  r({ id: 'te_tl_3', concept: 'vigesimal', kind: 'tributo', prompt: 'Un solo signo, pintado junto al glifo del pueblo. ¿Cuántas mantas de algodón son?', level: 2,
    tributo: { modo: 'leer', n: 400, que: 'mantas de algodón' },
    explain: 'Una pluma (tzontli) vale 20 × 20 = 400.' }),
  r({ id: 'te_tl_4', concept: 'vigesimal', kind: 'tributo', prompt: 'Lee la cuenta de los cántaros de miel.', level: 2,
    tributo: { modo: 'leer', n: 830, que: 'cántaros de miel' },
    explain: '2 plumas (800), 1 bandera (20) y 10 puntos: 830.' }),
  r({ id: 'te_tl_5', concept: 'vigesimal', kind: 'tributo', prompt: 'Un pochteca entrega cacao. ¿Cuántos granos son?', level: 3,
    tributo: { modo: 'leer', n: 9247, que: 'granos de cacao' },
    explain: '1 bolsa (8000), 3 plumas (1200), 2 banderas (40) y 7 puntos: 9247 granos.' }),
  // El tributo: pagar
  r({ id: 'te_tp_1', concept: 'vigesimal', kind: 'tributo', prompt: 'Pinta 60 cargas de leña con la menor cantidad de signos.',
    tributo: { modo: 'pagar', n: 60, que: 'cargas de leña' },
    explain: '60 = 3 × 20: tres banderas, sin puntos.' }),
  r({ id: 'te_tp_2', concept: 'vigesimal', kind: 'tributo', prompt: 'Pinta 65 jícaras de chía.',
    tributo: { modo: 'pagar', n: 65, que: 'jícaras de chía' },
    explain: '3 banderas (60) y 5 puntos.' }),
  r({ id: 'te_tp_3', concept: 'vigesimal', kind: 'tributo', prompt: 'Pinta 420 mantas.', level: 2,
    tributo: { modo: 'pagar', n: 420, que: 'mantas' },
    explain: '420 = 400 + 20: una pluma y una bandera.' }),
  r({ id: 'te_tp_4', concept: 'vigesimal', kind: 'tributo', prompt: 'Pinta 1000 cargas de cal para el Templo Mayor.', level: 2,
    tributo: { modo: 'pagar', n: 1000, que: 'cargas de cal' },
    explain: 'En 1000 caben 2 plumas (800); sobran 200, que son 10 banderas.' }),
  r({ id: 'te_tp_5', concept: 'vigesimal', kind: 'tributo', prompt: 'Pinta 16 000 granos de cacao.', level: 3,
    tributo: { modo: 'pagar', n: 16000, que: 'granos de cacao' },
    explain: '16 000 = 2 × 8000: dos bolsas, nada más.' }),
  // El tributo: juntar
  r({ id: 'te_tj_1', concept: 'vigesimal', kind: 'tributo', prompt: '4 pueblos entregan 10 cargas de leña cada uno. Pinta el total.',
    tributo: { modo: 'juntar', cada: 10, pueblos: 4, que: 'cargas de leña' },
    explain: '40 puntos se cambian por 2 banderas: 40 cargas.' }),
  r({ id: 'te_tj_2', concept: 'vigesimal', kind: 'tributo', prompt: '4 pueblos entregan 25 mantas cada uno. Pinta el total con la menor cantidad de signos.', level: 2,
    tributo: { modo: 'juntar', cada: 25, pueblos: 4, que: 'mantas' },
    explain: '4 banderas y 20 puntos; los 20 puntos son otra bandera: 5 banderas, 100 mantas.' }),
  r({ id: 'te_tj_3', concept: 'vigesimal', kind: 'tributo', prompt: '8 pueblos de las chinampas entregan 100 cargas de maíz cada uno. Pinta el total.', level: 2,
    tributo: { modo: 'juntar', cada: 100, pueblos: 8, que: 'cargas de maíz' },
    explain: '8 × 5 banderas = 40 banderas, que se cambian por 2 plumas: 800 cargas.' }),
  r({ id: 'te_tj_4', concept: 'vigesimal', kind: 'tributo', prompt: '20 pueblos entregan una pluma de mantas cada uno. Pinta el total.', level: 3,
    tributo: { modo: 'juntar', cada: 400, pueblos: 20, que: 'mantas' },
    explain: '20 plumas se cambian por una bolsa: 8000 mantas.' }),
  // Las chinampas
  r({ id: 'te_ch_1', concept: 'chinampas', kind: 'opcion', prompt: '¿Qué es una chinampa?',
    options: ['Una parcela de cultivo hecha con lodo y plantas sobre el lago', 'Una canoa grande', 'Un templo', 'Una balsa que flota a la deriva'], answer: 0,
    explain: 'Se rellena un rectángulo de estacas con capas de lodo y plantas hasta que asoma sobre el agua.' }),
  r({ id: 'te_ch_2', concept: 'chinampas', kind: 'vf', prompt: 'A las chinampas les servía el agua salada del lago.', answer: false,
    explain: 'Falso: el agua salada mataba las plantas. Por eso el albarradón era tan importante.' }),
  r({ id: 'te_ch_3', concept: 'chinampas', kind: 'opcion', prompt: '¿Para qué se plantaban ahuejotes en las orillas de las chinampas?', level: 2,
    options: ['Sus raíces sujetaban la tierra', 'Para dar fruta', 'Para hacer canoas', 'Por adorno, nada más'], answer: 0,
    explain: 'Los ahuejotes son sauces altos y delgados: sus raíces amarran el lodo y dan poca sombra a los cultivos.' }),
  // El Templo Mayor
  r({ id: 'te_tm_1', concept: 'templo_mayor', kind: 'opcion', prompt: '¿A qué dioses estaban dedicados los dos templos de arriba del Templo Mayor?',
    options: ['A Tláloc (la lluvia) y a Huitzilopochtli (el sol y la guerra)', 'Al sol y a la luna', 'A Quetzalcóatl solo', 'A ninguno: era un palacio'], answer: 0,
    explain: 'El de Tláloc, azul y blanco; el de Huitzilopochtli, rojo. Agua y sol: lo que necesita la milpa.' }),
  r({ id: 'te_tm_2', concept: 'templo_mayor', kind: 'vf', prompt: 'El Templo Mayor se agrandó varias veces construyendo uno nuevo encima del anterior.', answer: true, level: 2,
    explain: 'Verdadero: siete etapas, como capas. Los arqueólogos encontraron las de adentro al excavar.' }),
  r({ id: 'te_tm_3', concept: 'templo_mayor', kind: 'opcion', prompt: 'Según la leyenda, ¿qué señal buscaban los mexicas para fundar su ciudad?', level: 2,
    options: ['Un águila parada sobre un nopal', 'Un río de oro', 'Una montaña de fuego', 'Un árbol que habla'], answer: 0,
    explain: 'La vieron en una isla del lago, en 1325. Es el escudo de la bandera de México.' }),
  // El albarradón
  r({ id: 'te_al_1', concept: 'albarradon', kind: 'opcion', prompt: '¿Para qué servía el albarradón de Nezahualcóyotl?',
    options: ['Para separar el agua salada del lago del agua dulce alrededor de la ciudad', 'Para cruzar a pie hasta Texcoco', 'Para pescar', 'Para guardar el maíz'], answer: 0,
    explain: 'Un dique de unos 16 km, de estacas, piedra y tierra. También frenaba las crecidas.' }),
  r({ id: 'te_al_2', concept: 'albarradon', kind: 'vf', prompt: 'El lago de Texcoco era salado en el este porque el agua no tenía salida y se evaporaba.', answer: true, level: 2,
    explain: 'Verdadero: el agua se va, la sal se queda. En el oeste, ríos y manantiales mantenían el agua dulce.' }),
  r({ id: 'te_al_3', concept: 'albarradon', kind: 'ordenar', prompt: 'Ordena lo que pasó.', level: 2,
    steps: ['El lago crece y la ciudad se inunda (1449)', 'Moctezuma le pide ayuda a Nezahualcóyotl', 'Se clavan las estacas y se rellena el dique', 'El agua dulce queda adentro y las chinampas se salvan'],
    explain: 'Una inundación, una alianza, mucho trabajo de muchos pueblos y un lago partido en dos.' }),
  // Nezahualcóyotl
  r({ id: 'te_vi_1', concept: 'vida_nezahualcoyotl', kind: 'opcion', prompt: '¿Qué hacía Nezahualcóyotl, además de gobernar Texcoco?',
    options: ['Escribía poemas y dirigía obras de agua', 'Pintaba frescos en Roma', 'Navegaba al otro lado del mar', 'Nada más'], answer: 0,
    explain: 'Poeta e ingeniero: el albarradón, el acueducto y los jardines de Texcotzinco.' }),
  r({ id: 'te_vi_2', concept: 'vida_nezahualcoyotl', kind: 'opcion', prompt: '¿Qué ciudades formaban la Triple Alianza?', level: 2,
    options: ['Tenochtitlan, Texcoco y Tlacopan', 'Cusco, Quito y Tenochtitlan', 'Texcoco, Roma y Alejandría', 'Solo Tenochtitlan'], answer: 0,
    explain: 'Se aliaron en 1428 para vencer a Azcapotzalco, que los dominaba.' }),
  r({ id: 'te_vi_3', concept: 'vida_nezahualcoyotl', kind: 'vf', prompt: 'Los mexicas llamaban «flor y canto» a la poesía.', answer: true,
    explain: 'Verdadero: in xóchitl in cuícatl. Una flor dura poco y un canto se acaba, pero los dos son bonitos.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'templo_mayor', field: 'historia', name: 'El Templo Mayor', where: 'Tenochtitlan, hacia 1450',
    text: 'La gran pirámide doble del centro de Tenochtitlan, con los templos de Tláloc y de Huitzilopochtli. Después de la conquista la desarmaron, y encima creció la Ciudad de México. Sus ruinas se encontraron en 1978, junto a la Catedral, y hoy se pueden visitar con su museo.' },
  { id: 'albarradon_nezahualcoyotl', field: 'historia', name: 'El albarradón de Nezahualcóyotl', where: 'Lago de Texcoco, hacia 1450',
    text: 'El dique de unos 16 km que partió el lago en dos: agua salada afuera, agua dulce adentro. Del lago queda poco: se fue secando durante siglos para hacer crecer la ciudad. Donde estaba el agua hoy hay calles, y en el sur quedan los canales y las chinampas de Xochimilco.' },
];

// ----- Tenochtitlan, hacia 1450: la isla en el lago, el recinto sagrado con el Templo Mayor y el juego de pelota, el
// palacio de Moctezuma, el tianguis, el canal con canoas, las chinampas y, al este, el albarradón -----
const tenochtitlan: MapDef = {
  id: 'tenochtitlan', name: 'Tenochtitlan, hacia 1450',
  rows: [
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ZZ~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~pp~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~pp~~~',
    '~~~~~.ZZ.ZZ.ZZ.,ZZZZZZZZZZZZZZZ..,..~~~pp~~~',
    '~~~~~.ZZ,ZZ.ZZ.Z.ZZZZZZZ..,....ZZZ.,~~~pp~~~',
    '~~~~~.ZZZZZZZ..Z.ZZZZZZZ.ZZZZZ.ZZZ..~~~pp~~~',
    '~~~~~.ZZZZZZZ..Z.ZZZZZZZ.ZZZZZ,Z....~~~pp~~~',
    '~~~~~,ZZZZZZZ.,Z.ZZZZZZZ.ZZZZZ.ZZZ..~~~pp~~~',
    '~~~~~.ZZZZZZZ..Z,ZZZZZZZ.,.....ZZZ,.~~~pp~~~',
    '~~~~~....,.....Z.ZZZZZZZ...ZZ..Z....~~~pp~~~',
    '~~~~~.Z....,Z..Z.ZZ.,.ZZ...ZZ,.ZZZ..ppppp~~~',
    '~~~~~.ZZ.ZZ..,..ppppppppppppppp,ZZ..ppppp~~~',
    '~~~~~.ZZ.ZZ....,ppppppppppppppp..,..~~~pp~~~',
    '~~~~~...,........,..pp....,........,~~~pp~~~',
    'pppppppppppppppppppppppppppppppppppp~~~pp~~~',
    'pppppppppppppppppppppppppppppppppppp~~~pp~~~',
    '~~~~~,........,.....pp.,........,...~~~pp~~~',
    '~~~~~~~~~p~~~~~~~~~~pp~~~~~~~~~p~~~~~~~pp~~~',
    '~~~~~....,........,.pp....ZZZ~ZZZ~ZZ~~~pp~~~',
    '~~~~~.ZZ.ZZ,ZZZZ.ZZ.pp.ZZ.ZZZ~ZZZ~ZZ~~~pp~~~',
    '~~~~~........,ZZ.ZZ.pp,ZZ....~...~..~~~pp~~~',
    '~~~~~.,........,....pp..,....p...p..~~~pp~~~',
    '~~~~~.ZZ,ZZ..ZZZ.ZZ.pp.ZZ.ZZZ~ZZZ~..~~~pp~~~',
    '~~~~~.....,...ZZ.ZZ,pp.ZZ.ZZZ~ZZZ~ZZ~~~pp~~~',
    '~~~~~.......,.......pp.......~...~ZZ~~~pp~~~',
    '~~~~~,........ZZ.ZZ.pp.ZZ.ZZZ~ZZZ~ZZ~~~pp~~~',
    '~~~~~..,......ZZ,ZZ.pp.ZZ,ZZZ~ZZZ~..~~~pp~~~',
    '~~~~~~~~~~~~~~~~~~~~pp~~~~~~~~~~~~~~~~~pp~~~',
    '~~~~~~~~~~~~~~~~~~~~pp~~~~~~~~~~~~~~~~~pp~~~',
    '~~~~~~~~~~~~~~~~~~~~pp~~~~~~~~~~~~~~~~~~~~~~',
  ],
  spawn: [2, 15],
  structures: [
    { kind: 'coatepantli', x: 15, z: 4, w: 1, d: 7 },
    { kind: 'coatepantli', x: 16, z: 3, w: 15, d: 1 },
    { kind: 'coatepantli', x: 31, z: 4, w: 1, d: 7 },
    { kind: 'templo_mayor', x: 17, z: 4, w: 7, d: 6 },
    { kind: 'juego_pelota', x: 25, z: 5, w: 5, d: 3 },
    { kind: 'cabeza_serpiente', x: 18, z: 10, w: 1, d: 1 },
    { kind: 'cabeza_serpiente', x: 22, z: 10, w: 1, d: 1 },
    { kind: 'brasero_mexica', x: 17, z: 10, w: 1, d: 1 },
    { kind: 'brasero_mexica', x: 23, z: 10, w: 1, d: 1 },
    { kind: 'teocalli_chico', x: 27, z: 9, w: 2, d: 2, color: '#c8a040' },
    { kind: 'palacio_mexica', x: 6, z: 5, w: 7, d: 4 },
    { kind: 'ahuejote', x: 6, z: 10, w: 1, d: 1 },
    { kind: 'ahuejote', x: 12, z: 10, w: 1, d: 1 },
    { kind: 'casa_mexica', x: 6, z: 11, w: 2, d: 2 },
    { kind: 'casa_mexica', x: 9, z: 11, w: 2, d: 2 },
    { kind: 'casa_mexica', x: 32, z: 4, w: 2, d: 2 },
    { kind: 'casa_mexica', x: 32, z: 7, w: 2, d: 2 },
    { kind: 'casa_mexica', x: 32, z: 10, w: 2, d: 2 },
    { kind: 'puesto_tianguis', x: 6, z: 19, w: 2, d: 1, color: '#e8e0d0' },
    { kind: 'puesto_tianguis', x: 9, z: 19, w: 2, d: 1, color: '#c8402a' },
    { kind: 'puesto_tianguis', x: 6, z: 22, w: 2, d: 1, color: '#2a8aa8' },
    { kind: 'puesto_tianguis', x: 9, z: 22, w: 2, d: 1, color: '#e8c040' },
    { kind: 'puesto_tianguis', x: 12, z: 19, w: 2, d: 1, color: '#3a8a4a' },
    { kind: 'fuente', x: 13, z: 22, w: 1, d: 1 },
    { kind: 'casa_mexica', x: 14, z: 19, w: 2, d: 2 },
    { kind: 'casa_mexica', x: 17, z: 19, w: 2, d: 2 },
    { kind: 'casa_mexica', x: 14, z: 22, w: 2, d: 2 },
    { kind: 'casa_mexica', x: 17, z: 22, w: 2, d: 2 },
    { kind: 'casa_mexica', x: 23, z: 19, w: 2, d: 2 },
    { kind: 'casa_mexica', x: 23, z: 22, w: 2, d: 2 },
    { kind: 'casa_mexica', x: 14, z: 25, w: 2, d: 2 },
    { kind: 'casa_mexica', x: 17, z: 25, w: 2, d: 2 },
    { kind: 'casa_mexica', x: 23, z: 25, w: 2, d: 2 },
    { kind: 'chinampa', x: 26, z: 18, w: 3, d: 2 },
    { kind: 'chinampa', x: 30, z: 18, w: 3, d: 2 },
    { kind: 'chinampa', x: 26, z: 22, w: 3, d: 2 },
    { kind: 'chinampa', x: 30, z: 22, w: 3, d: 2 },
    { kind: 'chinampa', x: 26, z: 25, w: 3, d: 2 },
    { kind: 'chinampa', x: 30, z: 25, w: 3, d: 2 },
    { kind: 'chinampa', x: 34, z: 18, w: 2, d: 2 },
    { kind: 'chinampa', x: 34, z: 23, w: 2, d: 3 },
    { kind: 'casa_mexica', x: 6, z: 3, w: 2, d: 2 },
    { kind: 'casa_mexica', x: 9, z: 3, w: 2, d: 2 },
    { kind: 'casa_mexica', x: 12, z: 3, w: 2, d: 2 },
    { kind: 'canoa', x: 12, z: 17, w: 3, d: 1 },
    { kind: 'canoa', x: 24, z: 17, w: 3, d: 1, color: '#e8c040' },
    { kind: 'canoa', x: 2, z: 8, w: 1, d: 3 },
    { kind: 'canoa', x: 37, z: 22, w: 1, d: 3, color: '#c8402a' },
    { kind: 'albarradon', x: 38, z: 1, w: 1, d: 9 },
    { kind: 'albarradon', x: 38, z: 12, w: 1, d: 17 },
    { kind: 'albarradon', x: 41, z: 1, w: 1, d: 28 },
    { kind: 'compuerta', x: 39, z: 0, w: 2, d: 1 },
  ],
  theme: {
    sky: '#8ac8f0', fog: '#dce8e8', fogDensity: 0.008, ambient: '#eef0e4', sun: '#fff6e0',
    tiles: { '.': '#b8a878', ',': '#a89868', p: '#ddd4c0', '~': '#3a8ab0', '#': '#ddd4c0', Z: '#d8ccb4' },
    props: { tree: '#4a8a3a', trunk: '#7a5a38', rock: '#c8c0a8', building: '#efe8da', roof: '#b8302a' },
  },
  places: [
    { id: 'calzada', name: 'La calzada de Tlacopan', text: 'Una calzada de piedra y tierra sobre el lago, con puentes de madera que se pueden quitar. Al fondo, Tenochtitlan brilla de blanco.', x: 3, z: 15, r: 3 },
    { id: 'templo', name: 'El Templo Mayor', text: 'Dos escalinatas y, arriba, dos templos: el de Tláloc, azul, y el de Huitzilopochtli, rojo. Lo están agrandando: ya es el cuarto que se construye encima del primero.', x: 20, z: 8, r: 4 },
    { id: 'pelota', name: 'El juego de pelota', text: 'Una cancha en forma de I, con un aro de piedra en cada muro. La pelota de hule se golpea con la cadera, nunca con las manos.', x: 27, z: 6, r: 3 },
    { id: 'palacio', name: 'Las casas de Moctezuma', text: 'El palacio del tlatoani: salas para los jueces, almacenes de tributo y jardines. Por el pórtico entran y salen mensajeros.', x: 9, z: 8, r: 4 },
    { id: 'tianguis', name: 'El tianguis', text: 'Petates con mazorcas, chiles, frijol, cacao, mantas y jade. Aquí no hay monedas de metal: se trueca, o se paga con granos de cacao.', x: 9, z: 21, r: 4 },
    { id: 'canal', name: 'El canal', text: 'Las canoas van y vienen cargadas. En Tenochtitlan se anda más por agua que por tierra.', x: 18, z: 17, r: 5 },
    { id: 'chinampas', name: 'Las chinampas', text: 'Parcelas verdes entre canales, con ahuejotes en las orillas. En algunas la tierra está blanca de salitre.', x: 30, z: 22, r: 5 },
    { id: 'albarradon', name: 'El albarradón', text: 'Un dique de estacas, piedra y tierra que se pierde hacia el norte y hacia el sur. Del otro lado, el agua es salada. Alguien abrió la compuerta.', x: 40, z: 12, r: 5 },
  ],
  wanderers: [
    { unit: 'chinampera', lines: ['Se saca el lodo del fondo con una red y se echa arriba. La chinampa crece, y el canal no se tapa.', 'Mira esa esquina blanca: es salitre. Si el agua salada sigue entrando, este año no hay cosecha.', 'El maíz sostiene al frijol, y la calabaza le tapa el suelo para que no se seque. Juntos se cuidan.'] },
    { unit: 'pochteca', lines: ['Traje cacao de la costa, a pie, veinte días de camino. Aquí lo cambio por mantas y obsidiana.', 'Una bolsa de cacao son ocho mil granos. Nadie los cuenta uno por uno: se cuentan de veinte en veinte.', 'Dicen que el tlatoani de Texcoco sabe hacer que el agua obedezca. Ojalá, porque mis canoas ya no saben por dónde ir.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_nezahualcoyotl', x: 37, z: 11, unit: 'nezahualcoyotl_1450', facing: 0,
      talks: [
        { if: { notFlag: 'nezahualcoyotl_hablo' }, lines: [
          { who: 'nezahualcoyotl_1450', text: '¿Vienes de lejos? Se te ve en los ojos. Bienvenido a Tenochtitlan, aunque llegas en un mal momento.' },
          { who: 'yo', text: '¿Usted es Nezahualcóyotl?' },
          { who: 'nezahualcoyotl_1450', text: 'Coyote que ayuna, sí. Tlatoani de Texcoco, del otro lado del lago. El año pasado el agua subió y entró en las casas, y Moctezuma me pidió que la detuviera.' },
          { who: 'nezahualcoyotl_1450', text: 'Levantamos este dique: estacas, piedra y tierra, de norte a sur, para que el agua salada se quede afuera. Pero alguien abrió la compuerta. El salitre sube a las chinampas y las cuentas del tributo se borran.' },
          { who: 'nezahualcoyotl_1450', text: 'Te enseñaré a contar como nosotros, de veinte en veinte. Antes, haz tres pruebas: las chinampas, el Templo Mayor y este albarradón. Después, el tlacuilo te espera junto al palacio con sus cuentas.' },
        ], actions: [{ learn: 'carta_veinte' }, { codex: 'concepto:vigesimal' }, { codex: 'celebre:nezahualcoyotl' }, { flag: 'nezahualcoyotl_hablo' }, { toast: 'Nueva carta: Cuenta de veinte (golpea a un grupo, en tres tandas)' }] },
        { if: { all: [{ flag: 'nezahualcoyotl_libre' }, { notFlag: 'nezahualcoyotl_final' }] }, lines: [
          { who: 'nezahualcoyotl_1450', text: 'La compuerta está cerrada y el agua dulce vuelve a los canales. Las chinampas van a sanar.' },
          { who: 'nezahualcoyotl_1450', text: 'Es verdad que nada dura para siempre: ni el jade, ni el oro, ni las plumas de quetzal. Pero eso no le quita valor a nada. Lo hace más bonito.' },
          { who: 'nezahualcoyotl_1450', text: 'Llévate esta hoja de la lista del tributo. Que te recuerde que contar bien también es cuidar.' },
        ], actions: [{ give: 'lista_tributo' }, { give: 'tamales', qty: 2 }, { codex: 'concepto:vida_nezahualcoyotl' }, { codex: 'lugar:albarradon_nezahualcoyotl' }, { flag: 'nezahualcoyotl_final' }] },
        { if: { all: [{ flagsCount: ['exp_chinampas', 'exp_templo', 'exp_albarradon'], min: 3 }, { notFlag: 'exp_tributo' }] }, lines: [
          { who: 'nezahualcoyotl_1450', text: 'La tierra, los dioses y el agua. Ahora, las cuentas.' },
          { who: 'nezahualcoyotl_1450', text: 'El tlacuilo tiene sus listas junto al palacio. Si las arreglas, te dejo pasar a la compuerta.' },
        ] },
        { if: { flag: 'exp_tributo' }, lines: [{ who: 'nezahualcoyotl_1450', text: 'Mi eco está en la compuerta, al norte del dique. Si el lago se levanta como una serpiente, no te quedes donde golpea el agua.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'nezahualcoyotl_1450', text: 'Siéntate un momento. Hay atole caliente y el viento del lago refresca.' }], actions: [{ heal: true }, { toast: 'Nezahualcóyotl te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_moctezuma', x: 9, z: 9, unit: 'moctezuma_i', facing: 0,
      talks: [
        { if: { notFlag: 'moctezuma_hablo' }, lines: [
          { who: 'moctezuma_i', text: 'Mi ciudad está en medio del agua. El agua la protege, la alimenta y la une con las calzadas… y el año pasado casi se la traga.' },
          { who: 'moctezuma_i', text: 'Le pedí ayuda a Nezahualcóyotl. Su pueblo y el mío pelearon juntos contra Azcapotzalco, y ahora trabajan juntos en el dique. Una alianza también se construye con piedras.' },
        ], actions: [{ flag: 'moctezuma_hablo' }, { codex: 'concepto:templo_mayor' }] },
        { lines: [{ who: 'moctezuma_i', text: 'Descansa en mis casas. Que te traigan agua dulce de Chapultepec.' }], actions: [{ heal: true }, { toast: 'Moctezuma te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_tlacuilo', x: 13, z: 13, unit: 'tlacuilo', facing: 0,
      talks: [
        { if: { notFlag: 'tlacuilo_hablo' }, lines: [
          { who: 'tlacuilo', text: 'Un punto es uno. Una bandera, veinte. Una pluma, veinte banderas. Una bolsa, veinte plumas. Con eso pinto lo que entrega cada pueblo.' },
          { who: 'tlacuilo', text: 'Pero el agua salada se metió en el almacén y los papeles se mojaron. Si la cuenta no está bien pintada, a unos pueblos se les pide de más y a otros de menos.' },
        ], actions: [{ flag: 'tlacuilo_hablo' }, { codex: 'concepto:chinampas' }] },
        { lines: [{ who: 'tlacuilo', text: 'Siéntate. Aquí, entre papeles, no hay prisa.' }], actions: [{ heal: true }, { toast: 'El tlacuilo te cura' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_chinampas', x: 31, z: 21, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_chinampas' }, lines: [{ who: 'narrador', text: 'Una chinampa con la tierra blanca de salitre. La milpa se dobla, seca. Alguien dejó una red de sacar lodo y un montón de estacas.' }],
          actions: [{ reto: { concepts: ['chinampas'], count: 2, pass: 2, title: 'Las chinampas' }, onPass: [{ flag: 'exp_chinampas' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'La tierra sigue blanca. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Lodo nuevo del fondo del canal, oscuro y húmedo. La milpa vuelve a levantarse.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_templo', x: 20, z: 10, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_templo' }, lines: [{ who: 'narrador', text: 'Al pie de las escalinatas, entre las cabezas de serpiente. Los braseros están apagados y la pintura de los templos se ve corrida por el agua.' }],
          actions: [{ reto: { concepts: ['templo_mayor'], count: 2, pass: 2, title: 'El Templo Mayor' }, onPass: [{ flag: 'exp_templo' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'Los braseros no prenden. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Los braseros arden otra vez frente al templo de Tláloc y al de Huitzilopochtli.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_albarradon', x: 40, z: 16, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_albarradon' }, lines: [{ who: 'narrador', text: 'Un tramo del dique con las estacas flojas. Del lado de afuera el agua es verdosa y huele a sal; del lado de adentro, clara.' }],
          actions: [{ reto: { concepts: ['albarradon'], count: 2, pass: 2, title: 'El albarradón' }, onPass: [{ flag: 'exp_albarradon' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'Las estacas se aflojan. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Las estacas, firmes, y la tierra apisonada entre ellas. El agua salada se queda afuera.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_tributo', x: 14, z: 12, model: 'altar',
      talks: [
        { if: { all: [{ flagsCount: ['exp_chinampas', 'exp_templo', 'exp_albarradon'], min: 3 }, { notFlag: 'exp_tributo' }] },
          lines: [{ who: 'narrador', text: 'Las listas del tlacuilo, en papel de amate: el glifo de cada pueblo y, al lado, lo que entrega. Los signos están corridos por el agua.' }],
          actions: [{ minijuego: { tipo: 'tributo', concepts: ['vigesimal'], title: 'Las listas del tributo' },
            onWin: [{ flag: 'exp_tributo' }, { give: 'tamales' }, { toast: '¡Las cuentas están pintadas! Nezahualcóyotl te deja pasar a la compuerta' }], onLose: [{ toast: 'De veinte en veinte. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_tributo' }, lines: [{ who: 'narrador', text: 'Las listas del tlacuilo. ¿Pintar otra cuenta?' }],
          actions: [{ minijuego: { tipo: 'tributo', concepts: ['vigesimal'], title: 'Otra cuenta' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Las listas del tlacuilo, mojadas. Nezahualcóyotl quiere primero tus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_templo', x: 24, z: 4, items: [{ id: 'tamales', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_templo' },
    { kind: 'chest', id: 'cofre_dique', x: 39, z: 27, items: [{ id: 'tamales' }], coins: 20 },
    { kind: 'enemy', id: 'salitre_chinampas', x: 33, z: 15, group: ['salitre_lago', 'salitre_lago'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_milpa', x: 16, z: 14, group: ['salitre_lago', 'ahuizotl'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_tianguis', x: 11, z: 21, group: ['ahuizotl', 'salitre_lago'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'salitre_plaza', x: 28, z: 13, group: ['salitre_lago', 'salitre_lago'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'ahuizotes_dique', x: 40, z: 22, group: ['ahuizotl', 'salitre_lago', 'ahuizotl'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_compuerta', x: 40, z: 7, group: ['salitre_lago', 'ahuizotl', 'salitre_lago'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'paso_compuerta', x: 40, z: 1, zone: 'compuerta', to: [10, 17], label: 'Ir a la compuerta del albarradón',
      lockedUnless: { flag: 'exp_tributo' }, locked: 'Unos trabajadores de Texcoco te cierran el paso. Nezahualcóyotl dijo que primero hicieras sus pruebas.',
    },
    { kind: 'exit', id: 'salida_archivo_te', x: 1, z: 15, field: 'archivo', zone: 'vestibulo', to: [21, 13], label: 'Volver al Archivo' },
  ],
};

// ----- La compuerta (arena): un ensanche del albarradón con el lago a los dos lados, las estacas, la compuerta de
// tablones al norte y cuatro braseros -----
const compuerta: MapDef = {
  id: 'compuerta', name: 'La compuerta del albarradón', music: 'combate',
  rows: [
    '~~~~~~~~ZZZZZ~~~~~~~~',
    '~~~~pffffffffffffp~~~',
    '~~~~pffffffffffffp~~~',
    '~~~~pffffffffffffp~~~',
    '~~~~pZfffffffffZfp~~~',
    '~~~~pffffffffffffp~~~',
    '~~~~pffffffffffffp~~~',
    '~~~~pffpppppppfffp~~~',
    '~~~~pffpfffffpfffp~~~',
    '~~~~pffpfffffpfffp~~~',
    '~~~~pffpfffffpfffp~~~',
    '~~~~pffpfffffpfffp~~~',
    '~~~~pffpppppppfffp~~~',
    '~~~~pffffffffffffp~~~',
    '~~~~pffffffffffffp~~~',
    '~~~~pZfffffffffZfp~~~',
    '~~~~pffffffffffffp~~~',
    '~~~~pffffffffffffp~~~',
    '~~~~pffffffffffffp~~~',
    '~~~~pffffffffffffp~~~',
    '~~~~~~~~~~~~~~~~~~~~~',
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'compuerta', x: 8, z: 0, w: 5, d: 1 },
    { kind: 'albarradon', x: 3, z: 0, w: 1, d: 20 },
    { kind: 'albarradon', x: 18, z: 0, w: 1, d: 20 },
    { kind: 'brasero_mexica', x: 5, z: 4, w: 1, d: 1 },
    { kind: 'brasero_mexica', x: 15, z: 4, w: 1, d: 1 },
    { kind: 'brasero_mexica', x: 5, z: 15, w: 1, d: 1 },
    { kind: 'brasero_mexica', x: 15, z: 15, w: 1, d: 1 },
  ],
  theme: {
    sky: '#6aa8d0', fog: '#a8c8d8', fogDensity: 0.012, ambient: '#e8f0f0', sun: '#fff6e0',
    tiles: { f: '#a8987a', p: '#ddd4c0', '~': '#3a8ab0', '#': '#ddd4c0', Z: '#a8987a' },
    props: { tree: '#4a8a3a', trunk: '#7a5a38', rock: '#c8c0a8', building: '#efe8da', roof: '#b8302a' },
  },
  places: [{ id: 'compuerta', name: 'La compuerta del albarradón', text: 'Tierra apisonada entre dos filas de estacas, con el lago a los dos lados. Al norte, la compuerta de tablones, abierta: por ahí entra el agua salada.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_nezahualcoyotl', x: 10, z: 8, group: ['eco_nezahualcoyotl_1450'], level: 5, boss: true,
      intro: [
        { who: 'eco_nezahualcoyotl_1450', text: '«No para siempre en la tierra: solo un poco aquí». Yo lo escribí. Si nada dura, ¿para qué cuidar nada? Que el lago se lo lleve todo.' },
        { who: 'yo', text: 'Pero usted levantó este dique para salvar la ciudad. Que algo no dure para siempre no quiere decir que no valga la pena.' },
        { who: 'eco_nezahualcoyotl_1450', text: '¡Entonces que el agua te enseñe lo poco que duras!' },
        { who: 'nezahualcoyotl_1450', text: '(Desde el dique) ¡Si el lago se levanta, apártate de donde golpea! ¡Y cuando corra el agua del acueducto, no te quedes debajo!' },
      ],
      onWin: [{ flag: 'nezahualcoyotl_libre' }, { celebre: 'nezahualcoyotl' }, { fichas: 2 }, { toast: '¡El eco se calma: Nezahualcóyotl queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_nezahualcoyotl_libre', x: 10, z: 11, unit: 'c_nezahualcoyotl', if: { flag: 'nezahualcoyotl_libre' },
      talks: [
        { if: { notFlag: 'nezahualcoyotl_libre_hablo' }, lines: [
          { who: 'c_nezahualcoyotl', text: 'Gracias. La Entropía quería que creyera que, como todo se acaba, nada vale.' },
          { who: 'c_nezahualcoyotl', text: 'Una flor dura un día y un canto se termina. Por eso los cuidamos mientras están. Haz flor y canto, y cierra las compuertas a tiempo.' },
          { who: 'c_nezahualcoyotl', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'nezahualcoyotl_libre_hablo' }] },
        { lines: [{ who: 'c_nezahualcoyotl', text: 'De veinte en veinte se cuenta todo, hasta lo incontable.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_compuerta', x: 10, z: 19, zone: 'tenochtitlan', to: [40, 2], label: 'Volver al dique', lockedUnless: { flag: 'nezahualcoyotl_libre' }, locked: 'Un ahuízotl está echado en el dique, con la cola levantada: no te deja pasar.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'historia_nezahualcoyotl', name: 'Historia: de veinte en veinte', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz verde jade hacia Tenochtitlan, hacia 1450', done: { flag: 'zona:tenochtitlan' }, target: 'portal_nezahualcoyotl', zone: 'vestibulo' },
      { text: 'Encuentra a Nezahualcóyotl en el albarradón', done: { flag: 'nezahualcoyotl_hablo' }, target: 'npc_nezahualcoyotl', zone: 'tenochtitlan' },
      { text: 'Haz las tres pruebas: las chinampas, el Templo Mayor y el albarradón', done: { flagsCount: ['exp_chinampas', 'exp_templo', 'exp_albarradon'], min: 3 } },
      { text: 'Pinta las cuentas en las listas del tlacuilo', done: { flag: 'exp_tributo' }, target: 'mesa_tributo', zone: 'tenochtitlan' },
      { text: 'Vence al eco de Nezahualcóyotl en la compuerta', done: { flag: 'nezahualcoyotl_libre' }, target: 'paso_compuerta', zone: 'tenochtitlan' },
      { text: 'Habla con Nezahualcóyotl, ya libre', done: { flag: 'nezahualcoyotl_libre_hablo' }, target: 'npc_nezahualcoyotl_libre', zone: 'compuerta' },
      { text: 'Vuelve con Nezahualcóyotl al albarradón', done: { flag: 'nezahualcoyotl_final' }, target: 'npc_nezahualcoyotl', zone: 'tenochtitlan' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_nezahualcoyotl' }, { toast: 'Época completa: Tenochtitlan, hacia 1450. Nezahualcóyotl se une a tus célebres.' }],
  },
  {
    id: 'detras_templo', name: 'Detrás del templo', startIf: { flag: 'nezahualcoyotl_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido detrás del Templo Mayor', done: { flag: 'secreto_templo' } }],
    reward: [{ coins: 20 }],
  },
];

export const NEZAHUALCOYOTL = { units, abilities, items, maps: [tenochtitlan, compuerta], concepts, challenges, celebrities: [], landmarks, quests };
