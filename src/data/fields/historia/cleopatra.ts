// Historia, época 4: Alejandría, 48 a. C. Cleopatra VII tiene 21 años y su hermano Ptolomeo XIII la echó del trono.
// Julio César llega al puerto persiguiendo a Pompeyo, se instala en el palacio del cabo Lochias y Cleopatra entra a
// escondidas, dentro de un saco de ropa de cama que carga Apolodoro el siciliano (así lo cuenta Plutarco; lo de la
// alfombra es de las películas). La ciudad la fundó Alejandro Magno en 331 a. C. y es griega y egipcia a la vez: el
// Faro en la isla de Faros, unido a tierra por el Heptastadio; el Museo con su Biblioteca; la vía Canópica con sus
// columnas; el Serapeo en la colina y, al sur, el lago Mareotis con sus papiros. En el Museo trabaja el astrónomo
// Sosígenes, que dos años después ayudará a César a hacer el calendario juliano. La Entropía soltó aquí al eco de
// Cleopatra, que no quiere que Egipto pase nunca a manos de Roma y, para eso, quiere que el tiempo no avance: el
// calendario se corre sin control y la crecida del Nilo ya no llega cuando se la espera. Hay tres pruebas (el Faro, la
// Biblioteca y las tres escrituras), el minijuego El calendario y el eco en la sala del trono, donde se transforma en
// el Ureo, la cobra real, e invoca el Faro. Rigor: escolar. El incendio de 48 a. C. quemó barcos y depósitos del puerto
// y, con ellos, muchos libros; la Biblioteca no se perdió en un día, sino que fue decayendo durante siglos, y se dice así.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Cleopatra, con lo que sabe Sosígenes)
  { id: 'carta_sirio', name: 'Salida de Sirio', icon: 'luz', field: 'historia', description: 'Sirio asoma por el horizonte justo antes del alba, como cada año antes de la crecida, y su luz cae sobre un enemigo. En el QTE, golpea al ritmo: ni antes ni después de su día.', element: 'ingenio', kind: 'attack', shape: 'single', range: 5, power: 9, cost: 3, cooldown: 2, fx: 'bolt', qte: 'ritmo', color: '#8ac8ff', concept: 'calendario' },
  // Enemigos
  { id: 'chispa_papiro', name: 'Chispa de papiro', field: 'historia', description: 'Escupe una hoja encendida.', element: 'caos', kind: 'attack', shape: 'single', range: 4, power: 5, cost: 1, cooldown: 1, fx: 'bolt', color: '#ff8a30', status: [{ id: 'quemado', turns: 2, chance: 0.3 }] },
  { id: 'mordida_canal', name: 'Mordida del canal', field: 'historia', description: 'Cierra las mandíbulas de golpe y arrastra hacia el agua.', element: 'fisico', kind: 'attack', shape: 'single', range: 1, power: 7, cost: 2, cooldown: 1, fx: 'slash', color: '#5a7a3a', status: [{ id: 'ralentizado', turns: 1, chance: 0.3 }] },
];

const items: ItemDef[] = [
  { id: 'rollo_biblioteca', name: 'Un rollo de la Biblioteca', field: 'historia', kind: 'reliquia', rarity: 'historico', color: '#e8d8a8', perks: { xp: 0.08, coins: 0.06 },
    description: 'Un rollo de papiro con su etiqueta colgando: el nombre del autor, la obra y de qué barco se copió.',
    lore: 'Los Ptolomeos querían todos los libros del mundo. Se cuenta que a cada barco que entraba al puerto le revisaban los libros: se copiaban, y a veces se quedaban con el original y le devolvían la copia. Calímaco hizo las Tablas (Pinakes), un catálogo de autores por tema que ocupaba 120 rollos.' },
  { id: 'higos', name: 'Higos y pan de Alejandría', field: 'historia', kind: 'consumible', description: 'Higos dulces del delta y un pan redondo con semillas, del mercado de la vía Canópica. Recupera 25 de vida.', heal: 25, color: '#7a4a6a' },
];

const CLEO_MODEL: UnitDef['model'] = { skin: '#c89070', body: '#f0ece0', legs: '#f0ece0', accent: '#e8c040', hair: { style: 'melon', color: '#16161c' }, top: 'dress', accessories: ['diadem', 'collar', 'earrings'], accessoryColor: '#2a5aa8', mouth: 'smirk', lashes: true, eyeShape: 'sharp', gear: { main: { shape: 'scroll', color: '#efe2b8' } } };

const units: UnitDef[] = [
  {
    id: 'cleopatra_48', name: 'Cleopatra', title: 'Reina de Egipto, en el exilio', field: 'historia',
    model: CLEO_MODEL,
    stats: { hp: 30, atk: 4, def: 5, mov: 3, spd: 5, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Tiene 21 años y habla muchos idiomas: griego, egipcio, arameo, el de los etíopes, el de los partos… Es la primera de su familia, que manda en Egipto hace casi 300 años, que aprendió la lengua de los egipcios. Su hermano la echó del trono; ella volvió escondida.',
  },
  {
    id: 'cesar', name: 'Julio César', title: 'Cónsul de Roma', field: 'historia',
    model: { skin: '#e8c0a0', body: '#f0ece0', legs: '#f0ece0', accent: '#8a2a3a', hair: { style: 'receding', color: '#5a4a3a' }, top: 'toga', accessories: ['laurel'], accessoryColor: '#5a8a3a', boots: '#6a4a2a', build: 'slim', mouth: 'smirk', brow: 'thick', gear: { main: { shape: 'scroll', color: '#efe2b8' } } },
    stats: { hp: 26, atk: 5, def: 4, mov: 3, spd: 5, energy: 5 }, element: 'fisico', abilities: [],
    bio: 'El general más famoso de Roma. Llegó persiguiendo a Pompeyo, su rival, y ahora está encerrado en el palacio con pocos soldados, mientras el ejército de Ptolomeo XIII rodea el barrio real.',
  },
  {
    id: 'sosigenes', name: 'Sosígenes', title: 'Astrónomo del Museo', field: 'historia',
    model: { skin: '#e0b890', body: '#e8e0f0', legs: '#d8d0e0', accent: '#3a5aa8', hair: { style: 'horseshoe', color: '#d8d4cc' }, top: 'toga', accessories: ['full_beard'], accessoryColor: '#d8d4cc', boots: '#7a5a3a', mouth: 'smile', gear: { main: { shape: 'compass', color: '#c8a040' } } },
    stats: { hp: 20, atk: 2, def: 3, mov: 3, spd: 4, energy: 5 }, element: 'ingenio', abilities: [],
    bio: 'Mira el cielo desde el Museo y cuenta los días. Sabe que el año del sol dura un poco más de 365 días, y que el calendario egipcio se queda atrás.',
  },
  {
    id: 'apolodoro', name: 'Apolodoro', title: 'El siciliano', field: 'historia',
    model: { skin: '#d8a882', body: '#8a6a4a', legs: '#5a4a3a', accent: '#c8a050', hair: { style: 'cropcurl', color: '#2a1e16' }, top: 'tunic', accessories: ['beard'], accessoryColor: '#2a1e16', boots: '#5a3a24', build: 'broad', mouth: 'grin' },
    stats: { hp: 26, atk: 5, def: 4, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Un amigo fiel de Cleopatra. La trajo de noche en un barquito y la metió en el palacio dentro de un saco de ropa de cama, cargado al hombro.',
  },
  {
    id: 'papirera', name: 'Papirera del lago', title: 'Hace hojas de papiro', field: 'historia',
    model: { skin: '#a87050', body: '#e8dcc0', legs: '#c8b890', accent: '#3a8a6a', hair: { style: 'braids', color: '#1a120c' }, top: 'dress', accessories: ['headband'], accessoryColor: '#3a8a6a', lashes: true, mouth: 'smile' },
    stats: { hp: 20, atk: 3, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Corta los tallos de papiro a la orilla del lago Mareotis, los abre en tiras, las cruza en dos capas y las golpea hasta que se pegan solas. Así sale el papel de Egipto, que se vende en todo el mar.',
  },
  {
    id: 'rollo_llamas', name: 'Rollo en llamas', title: 'Se escapó del depósito del puerto', field: 'historia',
    model: { shape: 'monster', monster: 'rollo', skin: '#e8d8a8', body: '#e8d8a8', accent: '#8a3aff', eyes: '#c23cff', scale: 0.9 },
    stats: { hp: 15, atk: 7, def: 1, mov: 3, spd: 6, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['chispa_papiro'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'higos', chance: 0.2 }],
    bio: 'Un rollo de papiro que se prendió en el incendio del puerto. Anda saltando por las calles y escupe hojas encendidas.',
    lesson: 'Los libros de la Antigüedad eran rollos: hojas de papiro pegadas una tras otra, de varios metros, enrolladas en una varilla. Se leían desenrollando con una mano y enrollando con la otra. Una obra larga ocupaba muchos rollos.',
  },
  {
    id: 'cocodrilo_canal', name: 'Cocodrilo del canal', title: 'Subió del Nilo hasta el lago', field: 'historia',
    model: { shape: 'monster', monster: 'cocodrilo', skin: '#5a7a3a', body: '#5a7a3a', accent: '#8a3aff', eyes: '#c23cff', scale: 0.95 },
    stats: { hp: 24, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['mordida_canal'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Un cocodrilo del Nilo que subió por el canal hasta el lago Mareotis. Como el calendario se corrió, ya no sabe cuándo crece el río y anda perdido por la orilla.',
    lesson: 'El Nilo crecía cada verano, empujado por las lluvias de Etiopía, y dejaba un barro negro y fértil. Los egipcios dividían el año en tres estaciones de cuatro meses: Akhet (la crecida), Peret (la siembra) y Shemu (la cosecha).',
  },
  {
    id: 'eco_cleopatra_48', name: 'El eco de Cleopatra', title: 'Que el tiempo no avance', field: 'historia',
    model: { ...CLEO_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', accent: '#8a3aff', accessoryColor: '#3a2a4a', gear: { main: { shape: 'staff', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 76, atk: 7, def: 4, mov: 3, spd: 5, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { fisico: 1.2, caos: 0.5 }, abilities: ['aspid', 'chispa_papiro', 'mordida_canal'],
    special: { name: 'Los días de más', shout: '¡Que ningún año termine!', color: '#ff9a40', every: 13, steps: [
      { kind: 'summon', ids: ['rollo_llamas'] }, { kind: 'zones', at: 0.4, pattern: 'anillos', power: 5, color: '#e8c040' } ] },
    boss: true, xp: 120, coins: 52, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El Ureo', text: 'El eco se quita la diadema y la cobra de oro de la frente se despierta: crece, se enrosca en el piso de mármol, abre la capucha y levanta encima de la cabeza el disco del sol.', minijuego: 'calendario',
        arena: { sky: '#1a1410', fog: '#2a2018', light: '#ffc870' },
        model: { shape: 'monster', monster: 'ureo', body: '#2a6a5a', accent: '#e8c040', eyes: '#c23cff', scale: 1.3 },
        summon: ['cocodrilo_canal', 'rollo_llamas'] },
      { atHp: 0.3, name: 'El Faro', text: 'Por la ventana, el fuego del Faro se enciende de golpe y gira como un ojo: su luz barre la sala de lado a lado, y en el puerto arden los barcos.', haste: 1.15, special: INVOCACIONES.cleopatra,
        hazard: { name: 'Brasas del puerto', every: 4, count: 3, power: 5, color: '#ff8a30', status: [{ id: 'quemado', turns: 1, chance: 0.25 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Cleopatra. No quiere que Egipto pase nunca a manos de Roma, y para eso quiere que el tiempo no avance: revolvió el calendario para que ningún año termine.',
    lesson: 'Un calendario es una cuenta que tiene que seguirle el paso al cielo. El año del sol dura unos 365 días y un cuarto: si se cuentan solo 365, cada 4 años se pierde un día y las estaciones se corren. El calendario juliano, que César hizo con Sosígenes en 46 a. C., suma un día cada 4 años. Con un pequeño arreglo de 1582, es el que usamos hoy.',
    exam: ['calendario', 'vida_cleopatra'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'calendario', field: 'historia', name: 'El calendario egipcio y el juliano', topic: 'cleopatra', ability: 'carta_sirio',
    summary: 'El año civil egipcio tenía 365 días: doce meses de 30 días, en tres estaciones de cuatro meses (Akhet, la crecida; Peret, la siembra; Shemu, la cosecha), y cinco días de fiesta al final. Pero el sol tarda unos 365 días y un cuarto en volver al mismo punto. Así que el calendario se atrasaba un cuarto de día por año: un día entero cada 4 años. La señal del año nuevo era la salida de Sirio (Sopdet), la estrella más brillante, que reaparece al alba justo antes de la crecida del Nilo; como el calendario se corría, Sirio caía cada vez en otro día, y volvía al 1 de Thot recién después de 1460 años (365 × 4). En 238 a. C., Ptolomeo III ordenó sumar un día cada 4 años (el decreto de Canopo), pero no se cumplió. En 46 a. C., Julio César, con el astrónomo Sosígenes de Alejandría, hizo el calendario juliano: 365 días, y uno bisiesto de 366 cada 4 años. En 4 años hay 365 × 4 + 1 = 1461 días.',
    example: ['En 40 años, el calendario de 365 días se atrasa 40 ÷ 4 = 10 días.', 'En 8 años julianos hay 8 × 365 + 2 = 2922 días.'] },
  { id: 'faro', field: 'historia', name: 'El Faro de Alejandría', topic: 'cleopatra',
    summary: 'Una torre de piedra en la isla de Faros, frente al puerto, terminada hacia 280 a. C. en tiempos de Ptolomeo II. La diseñó el arquitecto Sóstrato de Cnido. Medía más de 100 metros, en tres cuerpos: el de abajo cuadrado, el del medio octogonal y el de arriba redondo, con un fuego que de noche, ayudado por espejos de bronce según se cuenta, se veía desde muy lejos. Arriba había una estatua, probablemente de Zeus. Fue una de las siete maravillas del mundo antiguo. Una calzada de siete estadios, el Heptastadio, unía la isla con la ciudad y separaba dos puertos. Los terremotos lo fueron rompiendo, y en el siglo XV con sus piedras se hizo un fuerte. De su nombre viene la palabra «faro».',
    example: ['En griego, la isla se llamaba Pharos; de ahí «faro» en español y «phare» en francés.', 'El cuerpo de abajo tenía muchas ventanas y, adentro, una rampa para subir la leña.'] },
  { id: 'biblioteca', field: 'historia', name: 'El Museo y la Biblioteca', topic: 'cleopatra',
    summary: 'Ptolomeo I y su hijo fundaron el Museo («el templo de las Musas»): un lugar donde sabios de todo el mundo griego vivían, comían juntos y estudiaban, pagados por el rey. Junto a él estaba la Biblioteca, que llegó a tener cientos de miles de rollos de papiro (las cifras antiguas varían mucho). Los reyes compraban y copiaban libros de todas partes; a los barcos que llegaban al puerto les revisaban los libros para copiarlos. Calímaco hizo un catálogo, las Tablas. Ahí trabajaron Euclides (geometría), Eratóstenes (que calculó el tamaño de la Tierra), Herófilo (que estudió el cuerpo humano) y muchos más. En 48 a. C., en la guerra de César en Alejandría, un incendio quemó barcos y depósitos del puerto, y muchos libros se perdieron. Pero la Biblioteca no desapareció en un día: fue decayendo durante siglos, por falta de dinero, guerras y abandono.',
    example: ['Eratóstenes midió la sombra del sol en Siena y en Alejandría el mismo día, y calculó la vuelta a la Tierra con muy poco error.', 'Un rollo largo podía medir más de 10 metros.'] },
  { id: 'ptolomeos', field: 'historia', name: 'Alejandría, griega y egipcia', topic: 'cleopatra',
    summary: 'Alejandro Magno fundó Alejandría en 331 a. C., en la costa de Egipto. Cuando murió, uno de sus generales, Ptolomeo, se quedó con Egipto y empezó una familia de reyes que gobernó casi 300 años: los Ptolomeos, que eran griegos de Macedonia. La ciudad mezclaba pueblos: griegos, egipcios, judíos y gente de todo el mar. Los reyes se hacían ver como faraones en los templos egipcios y como reyes griegos en la ciudad. Por eso los decretos se escribían en tres escrituras: jeroglíficos (la de los templos), demótico (la egipcia de todos los días) y griego (la del gobierno). Así está escrita la Piedra de Rosetta, de 196 a. C., que en 1822 le sirvió a Champollion para descifrar los jeroglíficos. El papiro, que crecía en los pantanos del Nilo y del lago Mareotis, era el papel de todo el Mediterráneo.',
    example: ['La Piedra de Rosetta dice lo mismo en jeroglíficos, en demótico y en griego.', 'La vía Canópica, la calle principal, cruzaba la ciudad de oeste a este, bordeada de columnas.'] },
  { id: 'vida_cleopatra', field: 'historia', name: 'Cleopatra VII', topic: 'cleopatra',
    summary: 'Cleopatra nació en 69 a. C. A los 18 años subió al trono junto con su hermano Ptolomeo XIII, como era costumbre en su familia, pero los consejeros de él la echaron. En 48 a. C. llegó Julio César y ella entró a escondidas al palacio para hablar con él. César la apoyó: hubo una guerra en Alejandría, Ptolomeo XIII murió ahogado en el Nilo y Cleopatra volvió al trono. Tuvo un hijo con César, Cesarión. Después de la muerte de César (44 a. C.), se alió con Marco Antonio, otro general romano. En 31 a. C., Octavio (después llamado Augusto) los venció en la batalla naval de Accio. En 30 a. C., cuando Octavio entró en Alejandría, Cleopatra se quitó la vida; la tradición dice que con la mordida de un áspid, una cobra, aunque no se sabe con certeza. Egipto pasó a ser una provincia romana. Fue la última reina de su dinastía, y la última que gobernó un Egipto independiente.',
    example: ['Plutarco cuenta que su encanto estaba en su voz y en su conversación, más que en su belleza.', 'Cleopatra vivió más cerca en el tiempo de nosotros que de la construcción de la Gran Pirámide.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'historia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // El calendario
  r({ id: 'al_ca_1', concept: 'calendario', kind: 'opcion', prompt: '¿Cuántos días tenía el año civil egipcio?',
    options: ['365: doce meses de 30 y cinco días de más', '360 justos', '354, como el año de la luna', '366 siempre'], answer: 0,
    explain: 'Doce meses de 30 son 360; con los cinco días de fiesta al final, 365.' }),
  r({ id: 'al_ca_2', concept: 'calendario', kind: 'vf', prompt: 'El calendario juliano suma un día cada 4 años.', answer: true,
    explain: 'Verdadero: tres años de 365 y uno bisiesto de 366. César lo hizo con Sosígenes de Alejandría, en 46 a. C.' }),
  r({ id: 'al_ca_3', concept: 'calendario', kind: 'opcion', prompt: '¿Qué estrella anunciaba la crecida del Nilo?', level: 2,
    options: ['Sirio, la más brillante del cielo', 'La estrella polar', 'El lucero (Venus)', 'Ninguna'], answer: 0,
    explain: 'Cuando Sirio volvía a verse al alba, después de semanas escondida, llegaba la crecida. Los egipcios la llamaban Sopdet.' }),
  // El calendario: el atraso
  r({ id: 'al_cd_1', concept: 'calendario', kind: 'calendario', prompt: 'El calendario de 365 días pierde un cuarto de día por año. ¿Cuántos días se atrasa en 4 años?',
    calendario: { modo: 'deriva', n: 4, que: 'Cuatro años' },
    explain: '4 ÷ 4 = 1. Cuatro cuartos de día hacen un día entero.' }),
  r({ id: 'al_cd_2', concept: 'calendario', kind: 'calendario', prompt: 'Una niña nace el día en que sale Sirio. A los 40 años, ¿cuántos días después del día de su nacimiento en el calendario sale Sirio?',
    calendario: { modo: 'deriva', n: 40, que: 'Una vida de 40 años' },
    explain: '40 ÷ 4 = 10 días. En una vida, la fiesta se corre más de una semana.' }),
  r({ id: 'al_cd_3', concept: 'calendario', kind: 'calendario', prompt: '¿Cuántos días se atrasa el calendario egipcio en un siglo?', level: 2,
    calendario: { modo: 'deriva', n: 100, que: 'Un siglo' },
    explain: '100 ÷ 4 = 25 días: casi un mes entero.' }),
  r({ id: 'al_cd_4', concept: 'calendario', kind: 'calendario', prompt: 'Una fiesta de la cosecha se fijó hace 120 años. ¿Cuántos días se corrió desde entonces?', level: 2,
    calendario: { modo: 'deriva', n: 120, que: 'La fiesta de la cosecha' },
    explain: '120 ÷ 4 = 30 días: un mes egipcio entero. La fiesta de la cosecha ya cae en otro mes.' }),
  r({ id: 'al_cd_5', concept: 'calendario', kind: 'calendario', prompt: 'Sirio y el 1 de Thot coinciden. ¿Cuántos días se habrá atrasado el calendario en 1460 años?', level: 3,
    calendario: { modo: 'deriva', n: 1460, que: 'El gran ciclo de Sirio' },
    explain: '1460 ÷ 4 = 365: un año entero. Sirio da la vuelta completa al calendario y vuelve a caer el 1 de Thot. Es el ciclo sotíaco.' }),
  // El calendario: los años
  r({ id: 'al_ca_4', concept: 'calendario', kind: 'calendario', prompt: 'Sirio salió un día más tarde en el calendario que cuando nació tu abuela. ¿Cuántos años pasaron?',
    calendario: { modo: 'anos', n: 1, que: 'Un día de atraso' },
    explain: '1 × 4 = 4 años. Un día de atraso cada 4 años.' }),
  r({ id: 'al_ca_5', concept: 'calendario', kind: 'calendario', prompt: 'Las fiestas se corrieron 10 días. ¿Cuántos años pasaron?',
    calendario: { modo: 'anos', n: 10, que: 'Diez días corridos' },
    explain: '10 × 4 = 40 años.' }),
  r({ id: 'al_ca_6', concept: 'calendario', kind: 'calendario', prompt: 'La crecida ya llega un mes entero (30 días) más tarde en el calendario. ¿Cuántos años pasaron?', level: 2,
    calendario: { modo: 'anos', n: 30, que: 'Un mes de atraso' },
    explain: '30 × 4 = 120 años.' }),
  r({ id: 'al_ca_7', concept: 'calendario', kind: 'calendario', prompt: '¿Cuántos años tarda el calendario en atrasarse un año entero, 365 días?', level: 3,
    calendario: { modo: 'anos', n: 365, que: 'Un año entero de atraso' },
    explain: '365 × 4 = 1460 años: el ciclo de Sirio.' }),
  // El calendario juliano: los días
  r({ id: 'al_cj_1', concept: 'calendario', kind: 'calendario', prompt: 'Con el calendario juliano, ¿cuántos días hay en 4 años?',
    calendario: { modo: 'dias', n: 4, que: 'Cuatro años julianos' },
    explain: '4 × 365 + 1 = 1461. Tres años de 365 y uno de 366.' }),
  r({ id: 'al_cj_2', concept: 'calendario', kind: 'calendario', prompt: '¿Cuántos días hay en 8 años julianos?',
    calendario: { modo: 'dias', n: 8, que: 'Ocho años' },
    explain: '8 × 365 + 2 = 2922: dos bisiestos.' }),
  r({ id: 'al_cj_3', concept: 'calendario', kind: 'calendario', prompt: 'Sosígenes cuenta los días de 12 años julianos. ¿Cuántos son?', level: 2,
    calendario: { modo: 'dias', n: 12, que: 'Doce años' },
    explain: '12 × 365 + 3 = 4383: tres bisiestos.' }),
  r({ id: 'al_cj_4', concept: 'calendario', kind: 'calendario', prompt: '¿Cuántos días hay en 40 años del calendario juliano?', level: 3,
    calendario: { modo: 'dias', n: 40, que: 'Cuarenta años' },
    explain: '40 × 365 + 10 = 14 610: diez bisiestos.' }),
  // El Faro
  r({ id: 'al_fa_1', concept: 'faro', kind: 'opcion', prompt: '¿Para qué servía el Faro de Alejandría?',
    options: ['Para que los barcos encontraran el puerto, con un fuego que se veía de lejos', 'Para guardar el trigo', 'Era el palacio del rey', 'Para mirar las estrellas'], answer: 0,
    explain: 'La costa de Egipto es baja y peligrosa. El fuego en lo alto guiaba a los barcos de noche.' }),
  r({ id: 'al_fa_2', concept: 'faro', kind: 'vf', prompt: 'La palabra «faro» viene de la isla de Faros, donde estaba la torre.', answer: true,
    explain: 'Verdadero: en muchos idiomas, el nombre de una isla se volvió el de todas las torres con luz.' }),
  r({ id: 'al_fa_3', concept: 'faro', kind: 'ordenar', prompt: 'Ordena los cuerpos del Faro, de abajo hacia arriba.', level: 2,
    steps: ['El cuerpo cuadrado, el más alto', 'El cuerpo octogonal', 'El cuerpo redondo, con el fuego', 'La estatua'],
    explain: 'Cuadrado, octogonal y redondo, cada uno más angosto. Medía más de 100 metros.' }),
  // La Biblioteca
  r({ id: 'al_bi_1', concept: 'biblioteca', kind: 'opcion', prompt: '¿En qué estaban escritos los libros de la Biblioteca?',
    options: ['En rollos de papiro', 'En libros de papel con tapas', 'En tablillas de barro', 'En pantallas'], answer: 0,
    explain: 'Hojas de papiro pegadas en una tira larga y enrolladas. El libro con páginas llegó después.' }),
  r({ id: 'al_bi_2', concept: 'biblioteca', kind: 'vf', prompt: 'La Biblioteca de Alejandría se perdió entera en un solo incendio.', answer: false, level: 2,
    explain: 'Falso: en 48 a. C. se quemaron muchos libros en el puerto, pero la Biblioteca fue decayendo durante siglos.' }),
  r({ id: 'al_bi_3', concept: 'biblioteca', kind: 'opcion', prompt: '¿Qué hacían con los libros de los barcos que llegaban al puerto?', level: 2,
    options: ['Los copiaban para la Biblioteca', 'Los tiraban al mar', 'Los quemaban', 'Nada'], answer: 0,
    explain: 'Los reyes querían una copia de cada libro del mundo. A veces se quedaban con el original y devolvían la copia.' }),
  // Alejandría, griega y egipcia
  r({ id: 'al_pt_1', concept: 'ptolomeos', kind: 'opcion', prompt: '¿Quién fundó Alejandría?',
    options: ['Alejandro Magno, en 331 a. C.', 'Julio César', 'Cleopatra', 'Keops'], answer: 0,
    explain: 'Le puso su nombre. Después, su general Ptolomeo se quedó con Egipto.' }),
  r({ id: 'al_pt_2', concept: 'ptolomeos', kind: 'opcion', prompt: 'La Piedra de Rosetta tiene el mismo texto en tres escrituras. ¿Cuáles?', level: 2,
    options: ['Jeroglíficos, demótico y griego', 'Latín, griego y árabe', 'Solo jeroglíficos', 'Cuneiforme, griego y latín'], answer: 0,
    explain: 'La de los templos, la egipcia de todos los días y la del gobierno. Gracias al griego, Champollion descifró los jeroglíficos en 1822.' }),
  r({ id: 'al_pt_3', concept: 'ptolomeos', kind: 'vf', prompt: 'Los Ptolomeos eran una familia de origen griego.', answer: true,
    explain: 'Verdadero: venían de Macedonia, como Alejandro. Cleopatra fue la primera de ellos que aprendió egipcio.' }),
  // Cleopatra
  r({ id: 'al_vi_1', concept: 'vida_cleopatra', kind: 'opcion', prompt: '¿Cuántas lenguas hablaba Cleopatra, según Plutarco?',
    options: ['Muchas: griego, egipcio y las de varios pueblos vecinos', 'Solo griego', 'Solo latín', 'Ninguna escrita'], answer: 0,
    explain: 'Plutarco dice que hablaba con casi todos los pueblos sin intérprete.' }),
  r({ id: 'al_vi_2', concept: 'vida_cleopatra', kind: 'vf', prompt: 'Cleopatra entró al palacio enrollada en una alfombra.', answer: false, level: 2,
    explain: 'Plutarco cuenta que Apolodoro la llevó dentro de un saco de ropa de cama. La alfombra salió de las obras de teatro y las películas.' }),
  r({ id: 'al_vi_3', concept: 'vida_cleopatra', kind: 'opcion', prompt: '¿Qué pasó con Egipto cuando murió Cleopatra, en 30 a. C.?', level: 2,
    options: ['Pasó a ser una provincia de Roma', 'Siguió independiente mil años', 'Lo conquistaron los persas', 'Se dividió en dos'], answer: 0,
    explain: 'Octavio, el futuro emperador Augusto, entró en Alejandría. Cleopatra fue la última reina de un Egipto independiente.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'faro_alejandria', field: 'historia', name: 'El Faro de Alejandría', where: 'Alejandría, 48 a. C.',
    text: 'En la isla de Faros, la torre de piedra de más de 100 metros que guiaba a los barcos con su fuego. Una de las siete maravillas del mundo antiguo. Los terremotos lo derribaron, y en 1477 el sultán Qaitbay hizo un fuerte con sus piedras, que todavía está en pie.' },
  { id: 'biblioteca_alejandria', field: 'historia', name: 'La Biblioteca de Alejandría', where: 'Alejandría, 48 a. C.',
    text: 'Junto al Museo, la biblioteca más grande de la Antigüedad, con cientos de miles de rollos. No se sabe con certeza dónde estaba. En 2002 se abrió en Alejandría una biblioteca nueva, la Bibliotheca Alexandrina, en recuerdo de la antigua.' },
];

// ----- Alejandría, 48 a. C.: el Faro en su isla y el Heptastadio, el puerto con los barcos de César, el palacio en el
// cabo Lochias, el Museo con la Biblioteca, la vía Canópica con sus columnas, el Serapeo y el lago Mareotis -----
const alejandria: MapDef = {
  id: 'alejandria', name: 'Alejandría, 48 a. C.',
  rows: [
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~rrrZZZrrrr~~~~~~~~~~~~~~~~~rrrrrrrrrrrr~',
    '~~~~r..ZZZ...r~~~~~~~~~~~~~~~~~r.ZZZZZZZZ.r~',
    '~~~~r..ZZZ...r~~~~~~~~~~~~~~~~~rZZZZZZZZZZr~',
    '~~~~r........r~~~~~~~~~~~~~~~~~r.ZZZZZZZZ.r~',
    '~~~~~~~~pp~~~~~~~~~~~~~~~~~~~~~r.ZZZZZZZZ.r~',
    '~~~~~~~~pp~~~~~~~~~~~~~~~~~~~~~r.ZZZZZZZZ.r~',
    'TrrrrrrrpprrrrrrrrrrrrrrrrrrrrrrpppppppprrrT',
    'TZZ,ZZ.ZZ.pp.,....ZZZZZZZ...ZZ..pp.Z..Z....T',
    'TZZ.ZZ.ZZ,pp..,.Z.ZZZZZZZ.Z.ZZ..pp.Z..Z,...T',
    'T....,....pp...,..ZZZZZZZ,....,.pp.,....,..T',
    'TZZ.ZZ,ZZ.pp...Z,.ZZZZZZZ.,ZZZ.,pp.ZZ.ZZZZ.T',
    'TZZ.ZZ.ZZ.pp,....,ZZZZZZZ..,ZZ..pp.ZZ,ZZZZ,T',
    'Tppppppppppppppppppppppppppppppppp....,....T',
    'T.ZZZZZZZ,ppZZZZZ..,....,.ZZZZZ.ppZZZZZZZZ.T',
    'TppppppppppppppppppppppppppppppppppppppppppT',
    'TppppppppppppppppppppppppppppppppppppppppppT',
    'T.ZZZZZZZ.ppZZZZZ,ZZZZZZZ.ZZZZZ.ppZZZZZZZZ,T',
    'T.ZZZZZ.,.ppZZ.ZZ.ZZ.ZZ,..ZZ,ZZ.ppZZ.ZZ.ZZ.T',
    'T.ZZZZZ..,ppZZ,ZZ.ZZ.ZZZ,.ZZ.ZZ.ppZZ.ZZ,ZZ.T',
    'T.ZZZZZ.Z.pp...,....,....,....,.pp.,....,..T',
    'T,ZZZZZ...ppZZ.ZZ.ZZ.ZZZZ.ZZ.ZZ,ppZZ,ZZ.ZZ.T',
    'T.ZZZZZ,Z.ppZZ.ZZ,...ZZ...ZZ.ZZ.ppZZ.ZZ.ZZ,T',
    'T..,....,.pp.,....,....,....,...pp....,....T',
    'TppppppppppppppppppppppppppppppppppppppppppT',
    'TrrZZrrrrZZrrrrrrZZrrrrrZZrrrrrZZrrrrrZZrrrT',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  ],
  spawn: [2, 15],
  structures: [
    { kind: 'faro_alejandria', x: 7, z: 1, w: 3, d: 3 },
    { kind: 'palacio_ptolemaico', x: 33, z: 2, w: 8, d: 5 },
    { kind: 'esfinge_estatua', x: 35, z: 8, w: 1, d: 2 },
    { kind: 'esfinge_estatua', x: 38, z: 8, w: 1, d: 2 },
    { kind: 'palmera', x: 32, z: 3, w: 1, d: 1 },
    { kind: 'palmera', x: 41, z: 3, w: 1, d: 1 },
    { kind: 'trirreme', x: 20, z: 1, w: 1, d: 4, color: '#c84a3a' },
    { kind: 'trirreme', x: 25, z: 2, w: 1, d: 4, color: '#8a2a2a' },
    { kind: 'barca', x: 16, z: 3, w: 1, d: 3 },
    { kind: 'biblioteca', x: 18, z: 8, w: 7, d: 5 },
    { kind: 'palmera', x: 16, z: 9, w: 1, d: 1 },
    { kind: 'palmera', x: 26, z: 9, w: 1, d: 1 },
    { kind: 'palmera', x: 15, z: 11, w: 1, d: 1 },
    { kind: 'palmera', x: 27, z: 11, w: 1, d: 1 },
    { kind: 'columnata', x: 2, z: 14, w: 7, d: 1 },
    { kind: 'columnata', x: 2, z: 17, w: 7, d: 1 },
    { kind: 'columnata', x: 12, z: 14, w: 5, d: 1 },
    { kind: 'columnata', x: 12, z: 17, w: 5, d: 1 },
    { kind: 'columnata', x: 18, z: 17, w: 7, d: 1 },
    { kind: 'columnata', x: 26, z: 14, w: 5, d: 1 },
    { kind: 'columnata', x: 26, z: 17, w: 5, d: 1 },
    { kind: 'columnata', x: 34, z: 14, w: 8, d: 1 },
    { kind: 'columnata', x: 34, z: 17, w: 8, d: 1 },
    { kind: 'casa_alejandrina', x: 1, z: 8, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 4, z: 8, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 7, z: 8, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 1, z: 11, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 4, z: 11, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 7, z: 11, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 28, z: 8, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 28, z: 11, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 35, z: 11, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 38, z: 11, w: 2, d: 2, h: 2 },
    { kind: 'casa_alejandrina', x: 40, z: 11, w: 2, d: 2 },
    { kind: 'serapeo', x: 2, z: 18, w: 5, d: 5 },
    { kind: 'casa_alejandrina', x: 12, z: 18, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 15, z: 18, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 18, z: 18, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 21, z: 18, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 26, z: 18, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 29, z: 18, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 34, z: 18, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 37, z: 18, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 40, z: 18, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 12, z: 21, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 15, z: 21, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 21, z: 21, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 26, z: 21, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 29, z: 21, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 34, z: 21, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 37, z: 21, w: 2, d: 2 },
    { kind: 'casa_alejandrina', x: 40, z: 21, w: 2, d: 2 },
    { kind: 'puesto', x: 18, z: 21, w: 2, d: 1, color: '#2a5aa8' },
    { kind: 'puesto', x: 23, z: 21, w: 2, d: 1, color: '#c84a3a' },
    { kind: 'fuente', x: 23, z: 19, w: 1, d: 1 },
    { kind: 'palmera', x: 8, z: 20, w: 1, d: 1 },
    { kind: 'palmera', x: 8, z: 22, w: 1, d: 1 },
    { kind: 'papiral', x: 3, z: 25, w: 2, d: 1 },
    { kind: 'papiral', x: 9, z: 25, w: 2, d: 1 },
    { kind: 'papiral', x: 17, z: 25, w: 2, d: 1 },
    { kind: 'papiral', x: 24, z: 25, w: 2, d: 1 },
    { kind: 'papiral', x: 31, z: 25, w: 2, d: 1 },
    { kind: 'papiral', x: 38, z: 25, w: 2, d: 1 },
    { kind: 'barca', x: 14, z: 26, w: 1, d: 3 },
    { kind: 'barca', x: 30, z: 26, w: 1, d: 3 },
  ],
  theme: {
    sky: '#8ac8f0', fog: '#e8e0d0', fogDensity: 0.008, ambient: '#f0e6d4', sun: '#fff6e0',
    tiles: { '.': '#d8c8a0', ',': '#d0bc90', p: '#e8e0d0', r: '#c8b890', '~': '#2a8ab8', '#': '#e0d4bc', Z: '#e0d4bc' },
    props: { tree: '#4a8a3a', trunk: '#7a5a38', rock: '#d8ccb0', building: '#f0e8d8', roof: '#c87a5a' },
  },
  places: [
    { id: 'faro', name: 'El Faro', text: 'En la isla de Faros, la torre más alta que hayas visto. Arriba, el fuego está apagado: alguien lo dejó morir.', x: 8, z: 3, r: 4 },
    { id: 'puerto', name: 'El Gran Puerto', text: 'Las naves de César, amarradas frente al palacio. Huele a brea y a humo: algunos depósitos del muelle se quemaron.', x: 22, z: 4, r: 5 },
    { id: 'palacio', name: 'El palacio del cabo Lochias', text: 'El barrio real, con jardines, esfinges de granito y salas de mármol. Aquí está César, rodeado.', x: 37, z: 6, r: 4 },
    { id: 'museo', name: 'El Museo y la Biblioteca', text: 'Sabios de todo el mar estudian aquí, pagados por el rey. Adentro, nichos llenos de rollos de papiro.', x: 21, z: 11, r: 4 },
    { id: 'canopica', name: 'La vía Canópica', text: 'La calle principal, ancha y derecha, con columnas a los dos lados. Se oye hablar griego, egipcio, arameo y latín.', x: 22, z: 15, r: 6 },
    { id: 'serapeo', name: 'El Serapeo', text: 'El templo de Serapis, el dios que los Ptolomeos inventaron para griegos y egipcios a la vez. Dicen que guarda una biblioteca hija.', x: 4, z: 21, r: 3 },
    { id: 'mareotis', name: 'El lago Mareotis', text: 'Papiros altos en la orilla y barcas que traen trigo y vino del interior por los canales del Nilo.', x: 22, z: 26, r: 6 },
  ],
  wanderers: [
    { unit: 'apolodoro', lines: ['¿La reina? Pesa menos que un saco de trigo. La cargué al hombro por el patio y nadie preguntó nada.', 'El ejército de Ptolomeo rodea el barrio real. César tiene pocos soldados, pero tiene a la reina.', 'Desde que bajó la luz morada, nadie sabe qué día es. Unos festejan la cosecha y otros, la crecida.'] },
    { unit: 'papirera', lines: ['Se cortan los tallos, se abren en tiras, se cruzan en dos capas y se golpean. La savia las pega solas.', 'De estas orillas sale el papel de medio mundo. Sin papiro no habría Biblioteca.', 'Los cocodrilos subieron por el canal. Dicen que esperan la crecida… pero el calendario dice que ya pasó.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_cleopatra', x: 36, z: 9, unit: 'cleopatra_48', facing: 0,
      talks: [
        { if: { notFlag: 'cleopatra_hablo' }, lines: [
          { who: 'cleopatra_48', text: 'No te asustes. Si buscas a la reina de Egipto, aquí está, aunque mi hermano diga lo contrario.' },
          { who: 'yo', text: '¿Usted es Cleopatra?' },
          { who: 'cleopatra_48', text: 'Cleopatra Filopátor, séptima de mi nombre. Entré anoche a este palacio dentro de un saco, al hombro de Apolodoro. Hay que llegar como se pueda a donde se decide todo.' },
          { who: 'cleopatra_48', text: 'Pero desde hace días la ciudad perdió la cuenta del tiempo. Los sacerdotes anuncian la crecida y el Nilo no crece; Sirio sale en cualquier fecha. Un pueblo que no sabe qué día es no puede sembrar ni defenderse.' },
          { who: 'cleopatra_48', text: 'Te enseñaré a mirar a Sirio. Antes, haz tres pruebas: el Faro, la Biblioteca y las tres escrituras del Serapeo. Después, Sosígenes te espera en el Museo con sus cuentas.' },
        ], actions: [{ learn: 'carta_sirio' }, { codex: 'concepto:calendario' }, { codex: 'celebre:cleopatra' }, { flag: 'cleopatra_hablo' }, { toast: 'Nueva carta: Salida de Sirio (golpea al ritmo)' }] },
        { if: { all: [{ flag: 'cleopatra_libre' }, { notFlag: 'cleopatra_final' }] }, lines: [
          { who: 'cleopatra_48', text: 'Sirio salió al alba, en su día. Los sacerdotes ya anuncian la crecida, y esta vez el Nilo los va a escuchar.' },
          { who: 'cleopatra_48', text: 'Roma es grande y Egipto es rico: eso no lo cambia nadie. Lo que sí puedo elegir es cómo negociar. Y para negociar hay que saber contar.' },
          { who: 'cleopatra_48', text: 'Toma este rollo de la Biblioteca. Los libros se queman, pero lo que alguien aprendió de ellos sigue andando.' },
        ], actions: [{ give: 'rollo_biblioteca' }, { give: 'higos', qty: 2 }, { codex: 'concepto:vida_cleopatra' }, { codex: 'lugar:faro_alejandria' }, { flag: 'cleopatra_final' }] },
        { if: { all: [{ flagsCount: ['exp_faro', 'exp_biblioteca', 'exp_escrituras'], min: 3 }, { notFlag: 'exp_calendario' }] }, lines: [
          { who: 'cleopatra_48', text: 'La luz, los libros y las lenguas. Ahora, el tiempo.' },
          { who: 'cleopatra_48', text: 'Sosígenes tiene sus tablas en el jardín del Museo. Si arreglas sus cuentas, te dejo entrar a la sala del trono.' },
        ] },
        { if: { flag: 'exp_calendario' }, lines: [{ who: 'cleopatra_48', text: 'Mi eco está en la sala del trono. Si la cobra de mi diadema se levanta, no te quedes delante de ella. Y cuando el Faro gire, apártate de su luz.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'cleopatra_48', text: 'Siéntate a la sombra. Unos higos, un poco de agua fresca del Nilo.' }], actions: [{ heal: true }, { toast: 'Cleopatra te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_cesar', x: 33, z: 10, unit: 'cesar', facing: 0,
      talks: [
        { if: { notFlag: 'cesar_hablo' }, lines: [
          { who: 'cesar', text: 'Vine a Egipto detrás de Pompeyo, y los consejeros del rey me lo entregaron muerto. Creyeron que me harían un favor.' },
          { who: 'cesar', text: 'Ahora estoy encerrado en este palacio con cuatro mil hombres, y la ciudad entera en contra. Tuve que quemar las naves del puerto para que no me las quitaran. El fuego llegó a los depósitos del muelle… y a los libros que había en ellos.' },
        ], actions: [{ flag: 'cesar_hablo' }, { codex: 'concepto:biblioteca' }] },
        { lines: [{ who: 'cesar', text: 'Descansa. Un soldado cansado no gana ninguna guerra.' }], actions: [{ heal: true }, { toast: 'César te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_sosigenes', x: 17, z: 12, unit: 'sosigenes', facing: 0,
      talks: [
        { if: { notFlag: 'sosigenes_hablo' }, lines: [
          { who: 'sosigenes', text: 'Trescientos sesenta y cinco días tiene el año de los egipcios. Y el sol se toma un cuarto de día más. Parece poco, ¿verdad?' },
          { who: 'sosigenes', text: 'Pues cada cuatro años, el calendario pierde un día entero. En una vida, las fiestas se corren semanas. En mil cuatrocientos sesenta años, da la vuelta entera. Bastaría con sumar un día cada cuatro años… pero nadie me hace caso.' },
        ], actions: [{ flag: 'sosigenes_hablo' }, { codex: 'concepto:faro' }] },
        { lines: [{ who: 'sosigenes', text: 'Siéntate bajo las palmeras del Museo. Aquí se piensa mejor.' }], actions: [{ heal: true }, { toast: 'Sosígenes te cura' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_faro', x: 8, z: 4, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_faro' }, lines: [{ who: 'narrador', text: 'La puerta del Faro. Adentro, la rampa sube en espiral para llevar la leña hasta arriba. Pero el fuego está apagado, y una inscripción en griego está tapada de hollín.' }],
          actions: [{ reto: { concepts: ['faro'], count: 2, pass: 2, title: 'El Faro' }, onPass: [{ flag: 'exp_faro' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'El fuego no prende. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Arriba, el fuego del Faro vuelve a arder. Los barcos ya pueden encontrar el puerto.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_biblioteca', x: 21, z: 13, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_biblioteca' }, lines: [{ who: 'narrador', text: 'La escalinata de la Biblioteca. Un bibliotecario apila rollos chamuscados que trajeron del puerto y no sabe en qué nicho va cada uno.' }],
          actions: [{ reto: { concepts: ['biblioteca'], count: 2, pass: 2, title: 'La Biblioteca' }, onPass: [{ flag: 'exp_biblioteca' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'Los rollos se mezclan. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Los rollos que se salvaron ya están en sus nichos, con su etiqueta.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_escrituras', x: 4, z: 23, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_escrituras' }, lines: [{ who: 'narrador', text: 'A la entrada del Serapeo, una piedra con un decreto del rey en tres escrituras: jeroglíficos arriba, demótico al medio y griego abajo. Las líneas están revueltas.' }],
          actions: [{ reto: { concepts: ['ptolomeos'], count: 2, pass: 2, title: 'Las tres escrituras' }, onPass: [{ flag: 'exp_escrituras' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'Las escrituras no coinciden. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El mismo decreto, en tres escrituras, para que lo lean griegos y egipcios.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_calendario', x: 26, z: 12, model: 'altar',
      talks: [
        { if: { all: [{ flagsCount: ['exp_faro', 'exp_biblioteca', 'exp_escrituras'], min: 3 }, { notFlag: 'exp_calendario' }] },
          lines: [{ who: 'narrador', text: 'Las tablas de Sosígenes: un reloj de sol, una rueda con los doce meses y los cinco días de más, y una lista de los años en que salió Sirio. Las cuentas no cierran.' }],
          actions: [{ minijuego: { tipo: 'calendario', concepts: ['calendario'], title: 'Las tablas de Sosígenes' },
            onWin: [{ flag: 'exp_calendario' }, { give: 'higos' }, { toast: '¡Las cuentas cierran! Cleopatra te abre la sala del trono' }], onLose: [{ toast: 'Un día cada 4 años. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_calendario' }, lines: [{ who: 'narrador', text: 'Las tablas de Sosígenes. ¿Hacer otra cuenta?' }],
          actions: [{ minijuego: { tipo: 'calendario', concepts: ['calendario'], title: 'Otra cuenta' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Las tablas de Sosígenes, llenas de números. Cleopatra quiere primero tus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_faro', x: 12, z: 2, items: [{ id: 'higos', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_faro' },
    { kind: 'chest', id: 'cofre_lago', x: 42, z: 24, items: [{ id: 'higos' }], coins: 20 },
    { kind: 'enemy', id: 'rollos_museo', x: 14, z: 10, group: ['rollo_llamas', 'rollo_llamas'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_barrio', x: 30, z: 10, group: ['rollo_llamas', 'cocodrilo_canal'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_canopica', x: 24, z: 16, group: ['cocodrilo_canal', 'rollo_llamas'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'rollos_oeste', x: 5, z: 10, group: ['rollo_llamas', 'rollo_llamas'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'cocodrilos_lago', x: 20, z: 24, group: ['cocodrilo_canal', 'rollo_llamas', 'cocodrilo_canal'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'mezcla_este', x: 38, z: 23, group: ['rollo_llamas', 'cocodrilo_canal', 'rollo_llamas'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'puerta_palacio', x: 37, z: 7, zone: 'sala_trono', to: [10, 17], label: 'Entrar a la sala del trono',
      lockedUnless: { flag: 'exp_calendario' }, locked: 'Los guardias de la reina cruzan las lanzas. Cleopatra dijo que primero hicieras sus pruebas.',
    },
    { kind: 'exit', id: 'salida_archivo_al', x: 1, z: 15, field: 'archivo', zone: 'vestibulo', to: [21, 13], label: 'Volver al Archivo' },
  ],
};

// ----- La sala del trono (arena): el trono sobre su estrado contra la pared del norte, columnas a los lados, braseros
// en las esquinas y el piso de mármol con su guarda de mosaico -----
const salaTrono: MapDef = {
  id: 'sala_trono', name: 'La sala del trono', music: 'combate',
  rows: [
    '#####################',
    '#ZZZZZZZZZZZZZZZZZZZ#',
    '#ffffffffZZZffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#ffZfffffffffffffZff#',
    '#fffffffffffffffffff#',
    '#fffpppppppppppppfff#',
    '#fffpfffffffffffpfff#',
    '#fffpfffffffffffpfff#',
    '#fffpfffffffffffpfff#',
    '#fffpfffffffffffpfff#',
    '#fffpfffffffffffpfff#',
    '#fffpppppppppppppfff#',
    '#fffffffffffffffffff#',
    '#ffZfffffffffffffZff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#fffffffffffffffffff#',
    '#####################',
  ],
  spawn: [10, 17],
  structures: [
    { kind: 'columnata', x: 1, z: 1, w: 8, d: 1, h: 3 },
    { kind: 'trono', x: 9, z: 1, w: 3, d: 2 },
    { kind: 'columnata', x: 12, z: 1, w: 8, d: 1, h: 3 },
    { kind: 'brasero', x: 3, z: 5, w: 1, d: 1 },
    { kind: 'brasero', x: 17, z: 5, w: 1, d: 1 },
    { kind: 'brasero', x: 3, z: 15, w: 1, d: 1 },
    { kind: 'brasero', x: 17, z: 15, w: 1, d: 1 },
  ],
  theme: {
    sky: '#2a2018', fog: '#3a2a20', fogDensity: 0.012, ambient: '#f0dcc0', sun: '#ffe8c0',
    tiles: { f: '#ece4d4', p: '#2a5aa8', '#': '#e0d4bc', Z: '#ece4d4' },
    props: { tree: '#4a8a3a', trunk: '#7a5a38', rock: '#d8ccb0', building: '#f0e8d8', roof: '#c87a5a' },
  },
  places: [{ id: 'sala', name: 'La sala del trono', text: 'Mármol blanco, columnas con capiteles de papiro y braseros encendidos. Por las ventanas se ve el Faro.', x: 10, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_cleopatra', x: 10, z: 8, group: ['eco_cleopatra_48'], level: 5, boss: true,
      intro: [
        { who: 'eco_cleopatra_48', text: 'Mientras el año no termine, Egipto no se rinde. Revolví los días para que el tiempo se quede quieto, y Roma no llegue nunca.' },
        { who: 'yo', text: 'Pero sin calendario nadie sabe cuándo sembrar. Detener el tiempo no salva a Egipto: lo deja sin cosecha.' },
        { who: 'eco_cleopatra_48', text: '¡Entonces que tus días tampoco terminen!' },
        { who: 'cleopatra_48', text: '(Desde la puerta) ¡Si la cobra se levanta, no te quedes delante! ¡Y cuando gire la luz del Faro, apártate!' },
      ],
      onWin: [{ flag: 'cleopatra_libre' }, { celebre: 'cleopatra' }, { fichas: 2 }, { toast: '¡El eco se calma: Cleopatra queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_cleopatra_libre', x: 10, z: 11, unit: 'c_cleopatra', if: { flag: 'cleopatra_libre' },
      talks: [
        { if: { notFlag: 'cleopatra_libre_hablo' }, lines: [
          { who: 'c_cleopatra', text: 'Gracias. La Entropía quería que el tiempo se detuviera, y con él, todo lo que crece.' },
          { who: 'c_cleopatra', text: 'Ningún reino dura para siempre. Lo que dura es lo que se aprende: una cuenta bien hecha, un libro copiado, una lengua más.' },
          { who: 'c_cleopatra', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'cleopatra_libre_hablo' }] },
        { lines: [{ who: 'c_cleopatra', text: 'Un día cada cuatro años. Así se le sigue el paso al cielo.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_trono', x: 10, z: 19, zone: 'alejandria', to: [37, 8], label: 'Salir al jardín del palacio', lockedUnless: { flag: 'cleopatra_libre' }, locked: 'Un cocodrilo del canal está echado delante de la puerta: no te deja salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'historia_cleopatra', name: 'Historia: un día cada cuatro años', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz anaranjada hacia Alejandría, 48 a. C.', done: { flag: 'zona:alejandria' }, target: 'portal_cleopatra', zone: 'vestibulo' },
      { text: 'Encuentra a Cleopatra frente al palacio', done: { flag: 'cleopatra_hablo' }, target: 'npc_cleopatra', zone: 'alejandria' },
      { text: 'Haz las tres pruebas: el Faro, la Biblioteca y las tres escrituras', done: { flagsCount: ['exp_faro', 'exp_biblioteca', 'exp_escrituras'], min: 3 } },
      { text: 'Arregla las cuentas en las tablas de Sosígenes', done: { flag: 'exp_calendario' }, target: 'mesa_calendario', zone: 'alejandria' },
      { text: 'Vence al eco de Cleopatra en la sala del trono', done: { flag: 'cleopatra_libre' }, target: 'puerta_palacio', zone: 'alejandria' },
      { text: 'Habla con Cleopatra, ya libre', done: { flag: 'cleopatra_libre_hablo' }, target: 'npc_cleopatra_libre', zone: 'sala_trono' },
      { text: 'Vuelve con Cleopatra al jardín del palacio', done: { flag: 'cleopatra_final' }, target: 'npc_cleopatra', zone: 'alejandria' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_cleopatra' }, { toast: 'Época completa: Alejandría, 48 a. C. Cleopatra se une a tus célebres.' }],
  },
  {
    id: 'isla_faros', name: 'Detrás del Faro', startIf: { flag: 'cleopatra_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido en la isla de Faros', done: { flag: 'secreto_faro' } }],
    reward: [{ coins: 20 }],
  },
];

export const CLEOPATRA = { units, abilities, items, maps: [alejandria, salaTrono], concepts, challenges, celebrities: [], landmarks, quests };
