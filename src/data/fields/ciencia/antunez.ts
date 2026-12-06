// Ciencia, época 7: el Cañón del Pato, Áncash (Perú), 1913. Santiago Antúnez de Mayolo, de 26 años, nacido en Aija,
// volvió al Perú como ingeniero electricista (estudió en Grenoble, Francia) y recorre el cañón del río Santa, entre la
// Cordillera Blanca y la Negra. Ve que el río baja muy rápido y desde muy alto: si se desvía parte del agua por un
// túnel y se la deja caer sobre una turbina, puede dar electricidad a toda la región. El proyecto se aprobó en 1916,
// la Primera Guerra Mundial lo frenó y la central se construyó décadas después. La Entropía soltó aquí al eco de
// Antúnez: gotas desbocadas y piedras de huaico bajan por el cañón. Hay tres pruebas (el caudal, la caída y la
// turbina), el minijuego Agua y energía (caudal × caída = potencia) y el eco en el estrecho del cañón, donde se
// transforma en el huaico vivo e invoca la central del Cañón del Pato. Rigor: escolar; los números, redondos.
import type { AbilityDef, ChallengeDef, ConceptDef, ItemDef, LandmarkDef, MapDef, QuestDef, UnitDef } from '../../types';
import { INVOCACIONES } from '../../celebres/invocaciones';

const abilities: AbilityDef[] = [
  // Carta del jugador (la enseña Antúnez)
  { id: 'carta_turbina', name: 'Turbina del Santa', icon: 'onda', field: 'ciencia', description: 'El agua que cae hace girar la rueda: una onda de energía a tu alrededor. En el QTE, sigue el ritmo de la turbina.', element: 'ingenio', kind: 'attack', shape: 'around', range: 0, area: 1.8, power: 7, cost: 3, cooldown: 2, fx: 'aura', qte: 'ritmo', color: '#5ec8ff', concept: 'turbina' },
  // Enemigos
  { id: 'salpicon', name: 'Salpicón', field: 'ciencia', description: 'Salpica agua helada del deshielo.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 1, fx: 'bolt', color: '#8ad8ff' },
  { id: 'rodada', name: 'Rodada', field: 'ciencia', description: 'Rueda cuesta abajo y aplasta lo que encuentra.', element: 'ingenio', kind: 'attack', shape: 'around', range: 0, area: 1.2, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#8a8478', status: [{ id: 'aturdido', turns: 1, chance: 0.25 }] },
];

const items: ItemDef[] = [
  { id: 'plano_canon', name: 'El plano del Cañón del Pato', field: 'ciencia', kind: 'reliquia', rarity: 'historico', color: '#5ec8ff', perks: { energy: 0.1, killHeal: 2 },
    description: 'Un plano a tinta del cañón: el río, el canal, el túnel y la casa de máquinas, con números en los márgenes.',
    lore: 'Antúnez de Mayolo estudió la caída del río Santa entre 1913 y 1916. El gobierno aprobó su proyecto en 1916, pero la Primera Guerra Mundial frenó todo. La central del Cañón del Pato se terminó décadas después, en los años cincuenta, y todavía da luz a buena parte del norte del Perú.' },
  { id: 'cancha', name: 'Cancha tostada', field: 'ciencia', kind: 'consumible', description: 'Maíz tostado en tiesto, crocante y con sal. Recupera 25 de vida.', heal: 25, color: '#e8c060' },
];

const ANTUNEZ_MODEL: UnitDef['model'] = { skin: '#c8946a', body: '#4a4a3a', legs: '#2a2a24', accent: '#5ec8ff', hair: { style: 'slick', color: '#2a1a12' }, top: 'suit', accessories: ['glasses', 'mustache'], mouth: 'smile', brow: 'thick', gear: { main: { shape: 'compass', color: '#c8a040' } } };

const units: UnitDef[] = [
  {
    id: 'antunez_1913', name: 'Santiago Antúnez de Mayolo', title: 'Ingeniero electricista, 26 años', field: 'ciencia',
    model: ANTUNEZ_MODEL,
    stats: { hp: 30, atk: 5, def: 4, mov: 3, spd: 5, energy: 6 }, element: 'ingenio', abilities: [],
    bio: 'Nació en Aija, en la sierra de Áncash. Estudió ingeniería eléctrica en Grenoble, en Francia, al pie de los Alpes, donde vio cómo el agua de las montañas movía fábricas enteras. Volvió al Perú con una idea: los Andes tienen ríos que bajan de muy alto.',
  },
  {
    id: 'arriero_huallanca', name: 'Arriero de Huallanca', title: 'Conoce cada piedra del cañón', field: 'ciencia',
    model: { skin: '#b88060', body: '#8a3a2a', legs: '#3a3024', accent: '#e8c040', hair: { style: 'flat', color: '#1a1410' }, top: 'jacket', accessories: ['hat', 'scarf'], accessoryColor: '#5a4030', mouth: 'smile', gear: { main: { shape: 'staff', color: '#7a5a3a' } } },
    stats: { hp: 22, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Lleva y trae carga con sus mulas por el camino del cañón, donde no entra ningún carro. Le alquila las mulas al ingeniero para cargar sus instrumentos.',
  },
  {
    id: 'comunera_huallanca', name: 'Comunera de Huallanca', title: 'Riega su chacra junto al río', field: 'ciencia',
    model: { skin: '#b88060', body: '#2a5a8a', legs: '#8a2a4a', accent: '#e8c040', hair: { style: 'braids', color: '#1a1410' }, top: 'dress', accessories: ['hat'], accessoryColor: '#f0e8d8', lashes: true, mouth: 'smile' },
    stats: { hp: 20, atk: 4, def: 3, mov: 3, spd: 5, energy: 4 }, element: 'fisico', abilities: [],
    bio: 'Siembra maíz y papa en la quebrada. El agua de la acequia sale del río: sin ella, no hay cosecha.',
  },
  {
    id: 'gota_desbocada', name: 'Gota desbocada', title: 'Baja sin control', field: 'ciencia',
    model: { shape: 'monster', monster: 'gota', skin: '#5ec8ff', body: '#5ec8ff', accent: '#c8f0ff', eyes: '#c23cff', scale: 0.85 },
    stats: { hp: 14, atk: 7, def: 1, mov: 4, spd: 7, energy: 4 },
    growth: { hp: 2, atk: 1.1 },
    element: 'caos', resist: { ingenio: 1.3, fisico: 1.1 }, abilities: ['salpicon'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'cancha', chance: 0.2 }],
    bio: 'Una gota del deshielo que la Entropía soltó sin cauce. Baja tan rápido que salpica todo.',
    lesson: 'El agua de la Cordillera Blanca viene de la lluvia y de la nieve de los nevados. Baja hacia el mar por el río Santa: más de 4000 metros de desnivel. En cada metro que cae, gana velocidad.',
  },
  {
    id: 'piedra_huaico', name: 'Piedra de huaico', title: 'La arrastró el barro', field: 'ciencia',
    model: { shape: 'monster', monster: 'piedra', skin: '#8a8478', body: '#8a8478', accent: '#7a5a3a', eyes: '#c23cff' },
    stats: { hp: 22, atk: 6, def: 4, mov: 2, spd: 4, energy: 4 },
    growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { ingenio: 0.7, fisico: 1.4 }, abilities: ['rodada'],
    kind: 'acorazado', guard: { points: 3, breakBy: ['onda', 'estallido'] },
    xp: 15, coins: 5,
    bio: 'Un canto rodado envuelto en barro. Cuando llueve fuerte en la sierra, el agua arrastra piedras como esta quebrada abajo.',
    lesson: 'Un huaico es una avalancha de agua, barro y piedras que baja por una quebrada después de lluvias fuertes. El agua en movimiento tiene mucha energía: bien llevada por un canal mueve una turbina; sin control, arrastra casas.',
  },
  {
    id: 'eco_antunez_1913', name: 'El eco de Antúnez', title: 'El río, solo para unos pocos', field: 'ciencia',
    model: { ...ANTUNEZ_MODEL, mouth: 'frown', brow: 'angry', eyes: '#c23cff', aura: '#8a3aff', gear: { main: { shape: 'compass', color: '#c23cff' } }, scale: 1.15 },
    stats: { hp: 72, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 },
    growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { ingenio: 1.2, caos: 0.5 }, abilities: ['chispa_andina', 'salpicon', 'rodada'],
    special: { name: 'La creciente', shout: '¡Que el río se lleve todo!', color: '#5ec8ff', every: 13, steps: [
      { kind: 'summon', ids: ['gota_desbocada'] }, { kind: 'zones', at: 0.4, pattern: 'lineas', power: 5, color: '#5ec8ff' } ] },
    boss: true, xp: 115, coins: 50, kind: 'jefe',
    phases: [
      { atHp: 0.6, name: 'El huaico vivo', text: 'El eco abre de golpe todas las compuertas y se transforma en lo que baja cuando nadie cuida el agua: una ola de barro y piedras, con ojos.', minijuego: 'agua',
        arena: { sky: '#3a3a4a', fog: '#4a4038', light: '#c8e0ff' },
        model: { shape: 'monster', monster: 'huaico', body: '#7a5a3a', accent: '#5ec8ff', eyes: '#c23cff', scale: 1.5 },
        summon: ['piedra_huaico', 'gota_desbocada'] },
      { atHp: 0.3, name: 'El Cañón del Pato', text: 'El eco junta toda el agua del cañón y la deja caer de una vez sobre una turbina gigante.', haste: 1.15, special: INVOCACIONES.antunez,
        hazard: { name: 'Piedras que bajan', every: 4, count: 3, power: 5, color: '#8a8478', status: [{ id: 'aturdido', turns: 1, chance: 0.2 }] } },
    ],
    bio: 'La sombra que la Entropía hizo de Antúnez de Mayolo. Quiere la fuerza del río para unos pocos, aunque se sequen las chacras y se apaguen los pueblos.',
    lesson: 'Antúnez de Mayolo pensó la central para llevar luz y trabajo a toda una región, cuidando el agua de los que viven del río. La energía que viene del agua es de todos los que la comparten.',
    exam: ['potencia_agua', 'agua_compartida'],
  },
];

const concepts: ConceptDef[] = [
  { id: 'caudal', field: 'ciencia', name: 'El caudal', topic: 'antunez',
    summary: 'El caudal es cuánta agua pasa por un punto del río en un segundo. Se mide en metros cúbicos por segundo (m³/s): un metro cúbico son mil litros. Para medirlo (un «aforo»), se multiplica el área del corte del río (ancho por hondo) por la velocidad del agua, que se puede medir soltando un flotador y contando cuánto tarda en recorrer unos metros.',
    example: ['Un río de 4 m de ancho y 1 m de hondo, con el agua a 2 m por segundo, lleva 4 × 1 × 2 = 8 m³/s.', 'En los Andes, el caudal crece mucho en la temporada de lluvias (de diciembre a marzo) y baja en el estiaje.'] },
  { id: 'caida_agua', field: 'ciencia', name: 'La caída del agua', topic: 'antunez',
    summary: 'Lo que está alto guarda energía (energía potencial). Cuando el agua cae, esa energía se vuelve movimiento: cuanto más alto cae, más rápido llega abajo y más fuerte empuja. La caída (o «salto») es la diferencia de altura entre donde se toma el agua y donde está la turbina. Los ríos de los Andes bajan miles de metros en pocos kilómetros: tienen caídas enormes.',
    example: ['En el Cañón del Pato, el agua se desvía por un túnel y cae cientos de metros hasta la casa de máquinas.', 'Un balde de agua tirado desde un segundo piso empuja más que desde una silla.'] },
  { id: 'turbina', field: 'ciencia', name: 'Turbina y generador', topic: 'antunez', ability: 'carta_turbina',
    summary: 'El agua que cae choca contra las paletas de una turbina y la hace girar. La turbina mueve un generador: imanes que giran junto a bobinas de cobre y producen corriente eléctrica (lo descubrió Faraday en 1831). La energía cambia de forma: de altura a movimiento, de movimiento a giro, de giro a electricidad.',
    example: ['Para caídas muy altas se usa la rueda Pelton: un chorro de agua golpea cucharas en el borde de la rueda.', 'Una dínamo de bicicleta es un generador chiquito: tu pedaleo hace girar el imán y se prende la luz.'] },
  { id: 'potencia_agua', field: 'ciencia', name: 'Caudal por caída', topic: 'antunez',
    summary: 'La potencia de una central de agua depende de dos cosas: cuánta agua pasa (caudal) y desde qué altura cae (caída). En números redondos: potencia en kilovatios ≈ 10 × caudal (m³/s) × caída (m). Por eso el doble de agua da el doble de potencia, y el doble de caída también. Si falta agua, se puede compensar con más caída, y al revés.',
    example: ['2 m³/s que caen 50 m dan unos 10 × 2 × 50 = 1000 kW.', 'Un kilovatio (kW) son mil vatios: alcanza para prender diez focos de 100 vatios.'] },
  { id: 'agua_compartida', field: 'ciencia', name: 'El agua de todos', topic: 'antunez',
    summary: 'La energía del agua es renovable: el sol evapora el mar, las nubes llueven y nievan sobre los Andes y el río vuelve a bajar. Pero el río también es de las chacras, de los peces y de los pueblos de abajo. Por eso una central toma solo una parte y deja en el río el agua que hace falta (el «caudal ecológico»). Hoy los nevados de la Cordillera Blanca se están derritiendo por el calentamiento global, y cuidar el agua importa más que nunca.',
    example: ['Una central de agua no quema nada: el agua sale de la turbina igual de limpia y vuelve al río.', 'En 1924, Antúnez también propuso que en el átomo había una partícula sin carga; el neutrón se confirmó en 1932.'] },
];

type R = Omit<ChallengeDef, 'field' | 'level'> & { level?: 1 | 2 | 3 };
const r = (c: R): ChallengeDef => ({ level: 1, ...c, field: 'ciencia' } as ChallengeDef);
const challenges: ChallengeDef[] = [
  // El caudal
  r({ id: 'an_ca_1', concept: 'caudal', kind: 'opcion', prompt: '¿Qué es el caudal de un río?',
    options: ['Cuánta agua pasa por un punto en un segundo', 'Qué tan hondo es el río', 'Qué tan rápido corre una hoja', 'Cuánto mide el río de largo'], answer: 0,
    explain: 'Se mide en metros cúbicos por segundo (m³/s). Junta lo ancho, lo hondo y lo rápido del río en un solo número.' }),
  r({ id: 'an_ca_2', concept: 'caudal', kind: 'opcion', prompt: 'Un canal de 2 m de ancho y 1 m de hondo lleva el agua a 3 m por segundo. ¿Cuál es su caudal?', level: 2,
    options: ['6 m³/s', '5 m³/s', '3 m³/s', '9 m³/s'], answer: 0,
    explain: 'Área del corte (2 × 1 = 2 m²) por velocidad (3 m/s): 6 m³/s, o sea seis mil litros cada segundo.' }),
  r({ id: 'an_ca_3', concept: 'caudal', kind: 'vf', prompt: 'En los Andes, los ríos llevan más agua en la temporada de lluvias que en el estiaje.', answer: true,
    explain: 'Verdadero: de diciembre a marzo llueve mucho en la sierra. Una central se diseña pensando en el caudal de los meses secos, para no quedarse corta.' }),
  r({ id: 'an_ca_4', concept: 'caudal', kind: 'ordenar', prompt: 'Ordena los pasos para medir el caudal con un flotador.', level: 2,
    steps: ['Medir el ancho y lo hondo del río', 'Marcar dos puntos en la orilla, a unos metros', 'Soltar el flotador y contar cuánto tarda', 'Calcular la velocidad del agua', 'Multiplicar el área por la velocidad'],
    explain: 'Así midió Antúnez el río Santa: con cinta, cronómetro y paciencia, en distintas épocas del año.' }),
  // La caída
  r({ id: 'an_cd_1', concept: 'caida_agua', kind: 'opcion', prompt: '¿Por qué el agua que cae de más alto empuja más fuerte?',
    options: ['Porque lo alto guarda más energía, y al caer se vuelve movimiento', 'Porque el agua de arriba pesa más', 'Porque arriba hace más frío', 'No empuja más: da igual la altura'], answer: 0,
    explain: 'Es la energía potencial: subir algo cuesta energía, y esa energía vuelve cuando cae.' }),
  r({ id: 'an_cd_2', concept: 'caida_agua', kind: 'vf', prompt: 'La caída de una central es la diferencia de altura entre la toma de agua y la turbina.', answer: true,
    explain: 'Verdadero. Por eso el agua se lleva por un túnel o una tubería: para que caiga lo más posible justo donde está la turbina.' }),
  r({ id: 'an_cd_3', concept: 'caida_agua', kind: 'opcion', prompt: '¿Por qué los ríos de los Andes son buenos para sacar electricidad?', level: 2,
    options: ['Bajan desde muy alto en poca distancia', 'Son los más largos del mundo', 'Son de agua salada', 'Nunca cambian de caudal'], answer: 0,
    explain: 'El río Santa nace a más de 4000 metros y llega al mar: una caída enorme en un recorrido corto.' }),
  // Turbina y generador
  r({ id: 'an_tu_1', concept: 'turbina', kind: 'opcion', prompt: '¿Qué hace la turbina en una central de agua?',
    options: ['Gira con el empuje del agua y mueve el generador', 'Calienta el agua', 'Guarda la electricidad', 'Limpia el agua'], answer: 0,
    explain: 'La turbina recibe el empuje del agua y lo vuelve giro; el generador vuelve el giro electricidad.' }),
  r({ id: 'an_tu_2', concept: 'turbina', kind: 'ordenar', prompt: 'Ordena cómo cambia la energía en la central.',
    steps: ['El agua está alta en el río', 'Cae por el túnel y gana velocidad', 'Empuja la turbina y la hace girar', 'El generador gira y produce corriente', 'Los cables la llevan al pueblo'],
    explain: 'La energía no se crea: cambia de forma. De altura a movimiento, a giro, a electricidad, a luz.' }),
  r({ id: 'an_tu_3', concept: 'turbina', kind: 'vf', prompt: 'Un generador produce corriente cuando un imán gira cerca de una bobina de cobre.', answer: true,
    explain: 'Verdadero: es la inducción, que descubrió Faraday en 1831. Así funcionan casi todas las centrales: de agua, de vapor o de viento.' }),
  // Caudal por caída (minijuego)
  r({ id: 'an_po_1', concept: 'potencia_agua', kind: 'opcion', prompt: 'Si duplicas el agua que pasa por la turbina y la caída queda igual, ¿qué pasa con la potencia?',
    options: ['Se duplica', 'Queda igual', 'Se reduce a la mitad', 'Se cuadruplica'], answer: 0,
    explain: 'Potencia ≈ 10 × caudal × caída: si uno de los dos se duplica, la potencia también.' }),
  r({ id: 'an_ag_1', concept: 'potencia_agua', kind: 'agua', prompt: 'Huallanca pide 1000 kW. Pasan 2 m³/s. ¿Desde qué altura tiene que caer el agua?',
    agua: { need: 1000, caudal: 2 },
    explain: '1000 ÷ (10 × 2) = 50 m de caída. Comprueba: 10 × 2 × 50 = 1000.' }),
  r({ id: 'an_ag_2', concept: 'potencia_agua', kind: 'agua', prompt: 'Caraz pide 2400 kW. La casa de máquinas está 60 m más abajo. ¿Cuánta agua dejas pasar?',
    agua: { need: 2400, caida: 60 },
    explain: '10 × 4 × 60 = 2400: 4 m³/s.' }),
  r({ id: 'an_ag_3', concept: 'potencia_agua', kind: 'agua', prompt: 'La mina pide 3000 kW. El agua cae 100 m. ¿Cuánta agua dejas pasar?',
    agua: { need: 3000, caida: 100 },
    explain: '10 × 3 × 100 = 3000: 3 m³/s. Con una caída grande, poca agua alcanza.' }),
  r({ id: 'an_ag_4', concept: 'potencia_agua', kind: 'agua', prompt: 'Yungay pide 1800 kW con 3 m³/s. ¿Desde qué altura?',
    agua: { need: 1800, caudal: 3 },
    explain: '1800 ÷ (10 × 3) = 60 m.' }),
  r({ id: 'an_ag_5', concept: 'potencia_agua', kind: 'agua', prompt: 'Chimbote pide 6000 kW. En estiaje el río trae 8 m³/s y hay que dejar 3 para las chacras. Elige caudal y caída.', level: 2,
    agua: { need: 6000, rio: 8, deja: 3 },
    explain: 'Puedes usar hasta 5 m³/s. Por ejemplo, 5 m³/s cayendo 120 m, o 4 m³/s cayendo 150 m: 10 × 5 × 120 = 6000.' }),
  r({ id: 'an_ag_6', concept: 'potencia_agua', kind: 'agua', prompt: 'Recuay pide 8000 kW. El río trae 6 m³/s y las chacras necesitan 2. Elige caudal y caída.', level: 2,
    agua: { need: 8000, rio: 6, deja: 2 },
    explain: 'Con hasta 4 m³/s, la caída tiene que ser grande: 4 m³/s cayendo 200 m dan 8000 kW.' }),
  r({ id: 'an_ag_7', concept: 'potencia_agua', kind: 'agua', prompt: 'Toda la región pide 24 000 kW. El túnel deja caer el agua 400 m. ¿Cuánta agua hace falta?', level: 3,
    agua: { need: 24000, caida: 400 },
    explain: '24 000 ÷ (10 × 400) = 6 m³/s. Con una caída de cientos de metros, como la del Cañón del Pato, poca agua da mucha energía.' }),
  r({ id: 'an_ag_8', concept: 'potencia_agua', kind: 'agua', prompt: 'En plena sequía, el río trae 4 m³/s y hay que dejar 2. Huaraz pide 5000 kW. Elige caudal y caída.', level: 3,
    agua: { need: 5000, rio: 4, deja: 2 },
    explain: 'Solo puedes usar 1 o 2 m³/s: 2 m³/s cayendo 250 m, o 1 m³/s cayendo 500 m (no se puede: la caída máxima es 400). Queda 2 × 250.' }),
  // El agua de todos
  r({ id: 'an_ac_1', concept: 'agua_compartida', kind: 'vf', prompt: 'Una central de agua tiene que dejar parte del río para las chacras, los peces y los pueblos de abajo.', answer: true,
    explain: 'Verdadero: se llama caudal ecológico. El río no es solo de la turbina.' }),
  r({ id: 'an_ac_2', concept: 'agua_compartida', kind: 'opcion', prompt: '¿Por qué la energía del agua es renovable?',
    options: ['El sol evapora el agua, llueve y el río vuelve a bajar', 'Porque el agua no se acaba nunca, pase lo que pase', 'Porque las turbinas fabrican agua', 'No es renovable'], answer: 0,
    explain: 'Es el ciclo del agua, movido por el sol. Pero si los nevados se derriten y no vuelven, los ríos de la sierra pueden quedarse cortos.' }),
  r({ id: 'an_ac_3', concept: 'agua_compartida', kind: 'opcion', prompt: '¿Qué propuso Antúnez de Mayolo en 1924, ocho años antes de que se confirmara?', level: 3,
    options: ['Que en el átomo había una partícula sin carga (el neutrón)', 'Que la Tierra gira alrededor del Sol', 'Que la luz es una onda', 'Que las especies cambian'], answer: 0,
    explain: 'Lo presentó en un congreso científico en Lima. James Chadwick encontró el neutrón en 1932.' }),
];

const landmarks: LandmarkDef[] = [
  { id: 'canon_pato', field: 'ciencia', name: 'El Cañón del Pato', where: 'Áncash, Perú, 1913',
    text: 'Una garganta angosta donde el río Santa pasa entre la Cordillera Blanca y la Cordillera Negra, con paredes de roca de cientos de metros. Ahí Antúnez de Mayolo proyectó una central hidroeléctrica en 1913; se terminó en los años cincuenta y sigue funcionando.' },
  { id: 'cordillera_blanca', field: 'ciencia', name: 'La Cordillera Blanca', where: 'Áncash, Perú',
    text: 'La cordillera tropical con más nevados del mundo, con el Huascarán, la montaña más alta del Perú. Sus glaciares alimentan el río Santa en los meses secos, y se están achicando por el calentamiento global.' },
];

// ----- El Cañón del Pato, 1913: el estrecho del cañón al norte, con la catarata y la bocatoma; el valle con el
// pueblo de Huallanca al oeste y el campamento de Antúnez al este, unidos por el puente colgante; las chacras al sur -----
const canon: MapDef = {
  id: 'canon_pato', name: 'El Cañón del Pato, 1913',
  rows: [
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmrrprr~~~rrrrrmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmrXprr~~~rrXrrmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmmrprr~~~rrrZZmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmmrprr~~~rrrXrmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmrrprr~~~rrrrrmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmrrprr~~~rrrrmmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmXrprr~~~rrrrmmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmrrprr~~~rXrrrmmmmmmmmmmmmmmmm',
    'mmmmmmmmmmmmmmmrrpZZ~~~rrrrrmmmmmmmmmmmmmmmm',
    'mmmm.,..ZZZZ..,..p.w~~~w,,,.,......,...mmmmm',
    'mmm,ZZZ.ZZZZ.ZZZ.p.w~~~w.,ZZZZ.,..T....,,mmm',
    'mm.,ZZZ.ZZZZ,ZZZTp.w~~~w..ZZZZ....,,,T,.,,mm',
    'mm.TZZZ.pppppZZZ.p.w~~~w..ZZZZ,..,...,,,.,mm',
    'mm.ppppppppppppppppbbbbbppppppppppp,,,....mm',
    'mm,.,...ppppp,...p.w~~~w..,,...,...,..,,..mm',
    'mm.,ZZZ,,ZZZ.ZZZ.p,w~~~w,.......,..,..T.,,mm',
    'mm.,ZZZ.,ZZZ,ZZZTp.w~~~w.T.,..T..,,.T..,,.mm',
    'mm..ZZZ..ZZZ.ZZZ,p,w~~~w..,,,...,......,.mmm',
    'mmm,,......,...,.p.w~~~w......,..,..,.,,mmmm',
    'mm.wwwwwwwwwwwwwwp.w~~~w.wwwwwwwwwwwwww...mm',
    'mm,,ccccccccc..,.p.w~~~w..ccccccccccc..,.,mm',
    'mm..ccccccccc.T,.p,w~~~w.,ccccccccccc.,...mm',
    'mm,Tccccccccc,..,p,w~~~w,.ccccccccccc,.T..mm',
    'mm.,.....,,,....,p.w~~~w,..,..,.,,,....,,.mm',
    'mppppppppppppppppppbbbbbppppppp...,,,,....mm',
    'mm..,..,.,,,.....p,w~~~w......ccccccccc..,mm',
    'mm..ccccccccc.,T,p.w~~~w,T.,..ccccccccc.,.mm',
    'mm.,.,.,,,..,...,..w~~~w..,.,........,.,,,mm',
    'mmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmm',
  ],
  spawn: [2, 25],
  structures: [
    { kind: 'casa_andina', x: 4, z: 11, w: 3, d: 3 },
    { kind: 'casa_andina', x: 13, z: 11, w: 3, d: 3, color: '#b89070' },
    { kind: 'casa_andina', x: 8, z: 10, w: 4, d: 3, color: '#d0aa84' },
    { kind: 'casa_andina', x: 4, z: 16, w: 3, d: 3, rot: 2, color: '#c09070' },
    { kind: 'casa_andina', x: 9, z: 16, w: 3, d: 3, rot: 2 },
    { kind: 'casa_andina', x: 13, z: 16, w: 3, d: 3, rot: 2, color: '#d0aa84' },
    { kind: 'campamento', x: 26, z: 11, w: 4, d: 3 },
    { kind: 'puente_colgante', x: 19, z: 14, w: 5, d: 1 },
    { kind: 'puente_colgante', x: 19, z: 25, w: 5, d: 1 },
    { kind: 'catarata', x: 26, z: 3, w: 2, d: 1, h: 4 },
    { kind: 'bocatoma', x: 18, z: 9, w: 2, d: 1 },
  ],
  theme: {
    sky: '#9ac0e8', fog: '#c8d0d8', fogDensity: 0.012, ambient: '#c0b0a0', sun: '#fff4e0',
    tiles: { '.': '#9ab060', ',': '#a8b86c', p: '#b8a080', r: '#8a8072', c: '#8a6a4a', w: '#6aa8c8', '~': '#4a90b8', b: '#8a6a42', m: '#7a7062' },
    props: { tree: '#4a7a4a', trunk: '#6a5a4a', rock: '#8a8478', building: '#c8a07a', roof: '#a84e32' },
  },
  places: [
    { id: 'estrecho', name: 'El estrecho del cañón', text: 'Las paredes de roca casi se tocan arriba. El río Santa ruge allá abajo, blanco de espuma.', x: 21, z: 4, r: 5 },
    { id: 'huallanca', name: 'Huallanca', text: 'Un pueblito de adobe y teja junto al río. Las mulas esperan en la plaza.', x: 10, z: 14, r: 5 },
    { id: 'campamento', name: 'El campamento del ingeniero', text: 'Una carpa, una mesa con planos y un teodolito apuntando a la pared del cañón.', x: 28, z: 14, r: 4 },
    { id: 'chacras', name: 'Las chacras', text: 'Maíz y papa en terrazas chiquitas. Una acequia trae agua del río.', x: 9, z: 23, r: 5 },
  ],
  wanderers: [
    { unit: 'arriero_huallanca', lines: ['Por este camino no entra ni un carro: todo va en mula. Y el ingeniero carga más fierros que nadie.', 'Dice que el río va a prender focos en Chimbote. ¡Focos! Mi abuela no lo creería.', 'Desde que llegó esa luz morada, el río baja raro: gotas que saltan solas y piedras que ruedan sin lluvia.'] },
    { unit: 'comunera_huallanca', lines: ['El ingeniero puede llevarse agua para su máquina, pero que deje la de la acequia. Sin agua no hay maíz.', 'Él vino a preguntar cuánta agua usamos para regar. Eso me gustó: nadie pregunta.', 'En marzo el río crece y se pone bravo. En agosto baja flaquito. Hay que saber cuándo sembrar.'] },
  ],
  entities: [
    {
      kind: 'npc', id: 'npc_arriero', x: 10, z: 15, unit: 'arriero_huallanca', facing: Math.PI,
      talks: [
        { if: { notFlag: 'arriero_hablo' }, lines: [
          { who: 'arriero_huallanca', text: '¡Alto ahí, que viene una piedra rodando! …Ya pasó. Buenos días. ¿También viene a ver al ingeniero?' },
          { who: 'arriero_huallanca', text: 'Llegó de Francia y anda midiendo el río con cintas y relojes. Dice que el agua del cañón puede dar luz a medio Perú.' },
          { who: 'arriero_huallanca', text: 'Pero desde que bajó esa luz morada, el río se volvió loco. El ingeniero está en su campamento, cruzando el puente.' },
        ], actions: [{ codex: 'lugar:canon_pato' }, { flag: 'arriero_hablo' }] },
        { if: { flag: 'antunez_final' }, lines: [{ who: 'arriero_huallanca', text: 'Dicen que algún día habrá un camino con túneles por aquí. Mis mulas ya están nerviosas.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'arriero_huallanca', text: 'Siéntese un rato. Tome, un puñado de cancha.' }], actions: [{ heal: true }, { toast: 'El arriero te cura' }] },
      ],
    },
    {
      kind: 'npc', id: 'npc_antunez', x: 28, z: 15, unit: 'antunez_1913', facing: Math.PI,
      talks: [
        { if: { notFlag: 'antunez_hablo' }, lines: [
          { who: 'antunez_1913', text: '¿Oyes el río? Eso que ruge es energía. Baja desde los nevados, miles de metros, y aquí se aprieta entre dos cordilleras.' },
          { who: 'yo', text: '¿Energía? Es agua.' },
          { who: 'antunez_1913', text: 'Agua que cae. Si desviamos una parte por un túnel y la dejamos caer sobre una turbina, la turbina gira, el generador gira y sale electricidad. Luz para los pueblos, fuerza para los talleres, sin quemar nada.' },
          { who: 'antunez_1913', text: 'La Entropía quiere el río salvaje o el río para unos pocos: que baje como huaico o que se lo lleve uno solo. Las dos cosas apagan pueblos.' },
          { who: 'antunez_1913', text: 'Toma, siente cómo gira una turbina. Y ayúdame con tres pruebas: medir el caudal, medir la caída y probar la turbina.' },
        ], actions: [{ learn: 'carta_turbina' }, { codex: 'concepto:turbina' }, { codex: 'celebre:antunez' }, { flag: 'antunez_hablo' }, { toast: 'Nueva carta: Turbina del Santa (sigue el ritmo)' }] },
        { if: { all: [{ flag: 'antunez_libre' }, { notFlag: 'antunez_final' }] }, lines: [
          { who: 'antunez_1913', text: 'El río vuelve a su cauce, y las acequias tienen agua otra vez.' },
          { who: 'antunez_1913', text: 'Este proyecto va a tardar. Hay que convencer a muchos, y el mundo está por entrar en guerra. Puede que yo no lo vea terminado.' },
          { who: 'antunez_1913', text: 'Toma el plano. Si un día alguien lo construye, que se acuerde de dejar el agua de las chacras.' },
        ], actions: [{ give: 'plano_canon' }, { give: 'cancha', qty: 2 }, { codex: 'concepto:agua_compartida' }, { codex: 'lugar:cordillera_blanca' }, { flag: 'antunez_final' }] },
        { if: { all: [{ flagsCount: ['exp_aforo', 'exp_caida', 'exp_turbina'], min: 3 }, { notFlag: 'exp_agua' }] }, lines: [
          { who: 'antunez_1913', text: 'Caudal, caída y turbina: las tres piezas. Ahora hay que juntarlas en el proyecto, sobre mi mesa.' },
          { who: 'antunez_1913', text: 'La regla es sencilla: potencia ≈ 10 × caudal × caída. Cada pueblo pide lo suyo, y el río tiene que alcanzar para todos.' },
        ] },
        { if: { flag: 'exp_agua' }, lines: [{ who: 'antunez_1913', text: 'El eco se metió al estrecho, junto a la bocatoma. Si se vuelve huaico, no te quedes en su camino. Y si junta toda el agua de una vez, muévete.' }], actions: [{ heal: true }] },
        { lines: [{ who: 'antunez_1913', text: 'Descansa en el campamento. El río no se va a ir a ninguna parte.' }], actions: [{ heal: true }, { toast: 'Antúnez te cura' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_aforo', x: 19, z: 6, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_aforo' }, lines: [{ who: 'narrador', text: 'Una cinta tendida sobre el río, un flotador de corcho y un reloj de bolsillo. Una nota de Antúnez: «Ancho, hondo y rápido: ¿cuánta agua pasa?».' }],
          actions: [{ reto: { concepts: ['caudal'], count: 2, pass: 2, title: 'El aforo del río' }, onPass: [{ flag: 'exp_aforo' }, { toast: '¡Prueba lista! (1 de 3)' }], onFail: [{ toast: 'El flotador se fue de lado. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'El flotador baja rapidísimo: el río Santa no se detiene ni un segundo.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_caida', x: 16, z: 3, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_caida' }, lines: [{ who: 'narrador', text: 'Una mira de topógrafo pintada a franjas, apoyada en la pared del cañón. Allá abajo, el río; allá arriba, el canal que habría que cavar.' }],
          actions: [{ reto: { concepts: ['caida_agua'], count: 2, pass: 2, title: 'La caída del cañón' }, onPass: [{ flag: 'exp_caida' }, { toast: '¡Prueba lista! (2 de 3)' }], onFail: [{ toast: 'Las medidas no cuadran. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Cientos de metros de roca. Toda esa altura es energía esperando.' }] },
      ],
    },
    {
      kind: 'sign', id: 'exp_turbina', x: 31, z: 12, model: 'altar',
      talks: [
        { if: { notFlag: 'exp_turbina' }, lines: [{ who: 'narrador', text: 'Una ruedita de cucharas de latón, un imán y una bobina de alambre de cobre, todo sobre un cajón. Una nota: «Agua que gira, imán que gira, luz».' }],
          actions: [{ reto: { concepts: ['turbina'], count: 2, pass: 2, title: 'La turbina de prueba' }, onPass: [{ flag: 'exp_turbina' }, { toast: '¡Prueba lista! (3 de 3)' }], onFail: [{ toast: 'La rueda se traba. Inténtalo otra vez.' }] }] },
        { lines: [{ who: 'narrador', text: 'Le echas agua a la ruedita: gira, el imán gira, y un foquito parpadea.' }] },
      ],
    },
    {
      kind: 'sign', id: 'mesa_proyecto', x: 30, z: 15, model: 'terminal',
      talks: [
        { if: { all: [{ flagsCount: ['exp_aforo', 'exp_caida', 'exp_turbina'], min: 3 }, { notFlag: 'exp_agua' }] },
          lines: [{ who: 'narrador', text: 'El proyecto del Cañón del Pato, en la mesa de campaña. La Entropía borró los números: cuánta agua y desde qué altura para cada pueblo. Para entrar al estrecho, hay que completarlos.' }],
          actions: [{ minijuego: { tipo: 'agua', concepts: ['potencia_agua'], title: 'El proyecto del Cañón del Pato' },
            onWin: [{ flag: 'exp_agua' }, { give: 'cancha' }, { toast: '¡Pueblos con luz! El camino al estrecho se abre' }], onLose: [{ toast: 'Potencia ≈ 10 × caudal × caída. Prueba otra vez.' }] }] },
        { if: { flag: 'exp_agua' }, lines: [{ who: 'narrador', text: 'El proyecto. ¿Calcular otro pueblo?' }],
          actions: [{ minijuego: { tipo: 'agua', concepts: ['potencia_agua'], title: 'Otro pueblo' }, onWin: [{ coins: 10 }] }] },
        { lines: [{ who: 'narrador', text: 'Planos llenos de números y flechas. Antúnez quiere primero sus tres pruebas.' }] },
      ],
    },
    { kind: 'chest', id: 'cofre_catarata', x: 24, z: 2, items: [{ id: 'cancha', qty: 2 }], coins: 15, hidden: true, flag: 'secreto_catarata' },
    { kind: 'chest', id: 'cofre_chacra', x: 40, z: 26, items: [{ id: 'cancha' }], coins: 20 },
    { kind: 'enemy', id: 'gotas_estrecho', x: 16, z: 6, group: ['gota_desbocada', 'gota_desbocada'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'piedras_orilla', x: 25, z: 6, group: ['piedra_huaico', 'gota_desbocada'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'gotas_acequia', x: 8, z: 22, group: ['gota_desbocada', 'gota_desbocada', 'gota_desbocada'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'piedras_chacra', x: 31, z: 23, group: ['piedra_huaico', 'piedra_huaico'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'mezcla_ladera', x: 36, z: 16, group: ['gota_desbocada', 'gota_desbocada', 'piedra_huaico'], level: 4, spread: 2 },
    { kind: 'enemy', id: 'huaico_chico', x: 33, z: 26, group: ['piedra_huaico', 'gota_desbocada', 'gota_desbocada'], level: 4, spread: 2 },
    {
      kind: 'exit', id: 'paso_estrecho', x: 17, z: 1, zone: 'estrecho_canon', to: [10, 17], label: 'Entrar al estrecho',
      lockedUnless: { flag: 'exp_agua' }, locked: 'Un derrumbe de piedras tapa el paso. Antúnez dijo que primero hicieras sus pruebas.',
    },
    { kind: 'exit', id: 'salida_archivo_an', x: 1, z: 25, field: 'archivo', zone: 'vestibulo', to: [12, 12], label: 'Volver al Archivo' },
  ],
};

// ----- El estrecho del cañón (arena): una cornisa de roca junto al río, al atardecer, con la catarata al fondo -----
const estrecho: MapDef = {
  id: 'estrecho_canon', name: 'El estrecho del Cañón del Pato', music: 'combate',
  rows: [
    'mmmmmmmmmmmmmmmmmmmmm',
    'mmmmmmmZZZmmmmmmm~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrXrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrXrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mrrrrrrrrrrrrrrrw~~~m',
    'mmmmmmmmmmmmmmmmmmmmm',
  ],
  spawn: [10, 17],
  structures: [{ kind: 'catarata', x: 7, z: 1, w: 3, d: 1, h: 5 }],
  theme: {
    sky: '#e8a878', fog: '#8a7a78', fogDensity: 0.016, ambient: '#b8a0a0', sun: '#ffd8b0',
    tiles: { r: '#8a8072', w: '#6aa8c8', '~': '#4a90b8', m: '#6a6258', Z: '#6a6258' },
    props: { tree: '#4a7a4a', trunk: '#6a5a4a', rock: '#8a8478', building: '#c8a07a', roof: '#a84e32' },
  },
  places: [{ id: 'estrecho', name: 'El estrecho', text: 'Una cornisa de roca sobre el río. La catarata del deshielo cae al fondo, rosada por el atardecer.', x: 9, z: 10, r: 8 }],
  entities: [
    {
      kind: 'enemy', id: 'jefe_eco_antunez', x: 9, z: 8, group: ['eco_antunez_1913'], level: 5, boss: true,
      intro: [
        { who: 'eco_antunez_1913', text: 'Este río es mío. Toda su fuerza, para mí solo. Que las chacras se sequen.' },
        { who: 'yo', text: 'Antúnez quería la luz para todos los pueblos, y el agua de las chacras en su lugar.' },
        { who: 'eco_antunez_1913', text: '¿Compartir? ¡Que baje todo de una vez y se lleve lo que encuentre!' },
        { who: 'antunez_1913', text: '(Desde la bocatoma) ¡Si se vuelve huaico, no te quedes en su camino! Y cuando junte toda el agua, busca dónde no cae.' },
      ],
      onWin: [{ flag: 'antunez_libre' }, { celebre: 'antunez' }, { fichas: 2 }, { toast: '¡El eco se calma: Antúnez de Mayolo queda libre!' }],
    },
    {
      kind: 'npc', id: 'npc_antunez_libre', x: 9, z: 12, unit: 'c_antunez', if: { flag: 'antunez_libre' },
      talks: [
        { if: { notFlag: 'antunez_libre_hablo' }, lines: [
          { who: 'c_antunez', text: 'Gracias. La Entropía quería un río salvaje o un río de uno solo. Pero el agua es de todos los que viven de ella.' },
          { who: 'c_antunez', text: 'Mide antes de construir, y piensa en los que viven río abajo. Una buena obra sirve a muchos y no le quita a nadie lo que necesita.' },
          { who: 'c_antunez', text: 'Hay más luces en el Archivo. Ve cuando estés listo.' },
        ], actions: [{ flag: 'antunez_libre_hablo' }] },
        { lines: [{ who: 'c_antunez', text: 'El agua de los Andes puede iluminar al país.' }] },
      ],
    },
    { kind: 'exit', id: 'salida_estrecho', x: 10, z: 19, zone: 'canon_pato', to: [17, 2], label: 'Volver al cañón', lockedUnless: { flag: 'antunez_libre' }, locked: 'Las piedras del huaico tapan el camino: no te dejan salir.' },
  ],
};

const quests: QuestDef[] = [
  {
    id: 'ciencia_antunez', name: 'Ciencia: el agua de los Andes', main: true, startIf: { flag: 'custodia_ciencia' },
    steps: [
      { text: 'Cruza la luz celeste hacia el Cañón del Pato, 1913', done: { flag: 'zona:canon_pato' }, target: 'portal_antunez', zone: 'vestibulo' },
      { text: 'Habla con el arriero en la plaza de Huallanca', done: { flag: 'arriero_hablo' }, target: 'npc_arriero', zone: 'canon_pato' },
      { text: 'Encuentra a Antúnez de Mayolo en su campamento', done: { flag: 'antunez_hablo' }, target: 'npc_antunez', zone: 'canon_pato' },
      { text: 'Haz las tres pruebas: el caudal, la caída y la turbina', done: { flagsCount: ['exp_aforo', 'exp_caida', 'exp_turbina'], min: 3 } },
      { text: 'Completa el proyecto del Cañón del Pato', done: { flag: 'exp_agua' }, target: 'mesa_proyecto', zone: 'canon_pato' },
      { text: 'Vence al eco de Antúnez en el estrecho', done: { flag: 'antunez_libre' }, target: 'paso_estrecho', zone: 'canon_pato' },
      { text: 'Habla con Antúnez, ya libre', done: { flag: 'antunez_libre_hablo' }, target: 'npc_antunez_libre', zone: 'estrecho_canon' },
      { text: 'Vuelve con Antúnez a su campamento', done: { flag: 'antunez_final' }, target: 'npc_antunez', zone: 'canon_pato' },
    ],
    reward: [{ coins: 80 }, { fichas: 3 }, { flag: 'epoca_antunez' }, { toast: 'Época completa: el Cañón del Pato, 1913. Antúnez de Mayolo se une a tus célebres.' }],
  },
  {
    id: 'catarata_escondida', name: 'Detrás del agua', startIf: { flag: 'arriero_hablo' },
    steps: [{ text: 'Encuentra el cofre escondido en la orilla este del estrecho, cerca de la catarata', done: { flag: 'secreto_catarata' } }],
    reward: [{ coins: 20 }],
  },
];

export const ANTUNEZ = { units, abilities, items, maps: [canon, estrecho], concepts, challenges, celebrities: [], landmarks, quests };
