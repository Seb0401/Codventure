// Reliquias de los célebres: un objeto real de su vida, con un efecto que recuerda lo que hizo. Su eco la suelta la
// primera vez que lo vences (RELIC_OF); algunas también se venden en la tienda del Archivo.
import type { ItemDef } from '../types';

const R = (it: Omit<ItemDef, 'field' | 'kind'>): ItemDef => ({ field: 'archivo', kind: 'reliquia', ...it });

export const CELEB_RELICS: ItemDef[] = [
  R({ id: 'manzana_newton', name: 'Manzana de Newton', rarity: 'epico', color: '#d83a3a', perks: { dashNova: 10 },
    description: 'Al esquivar cerca de enemigos, cae con todo el peso de la gravedad.',
    lore: 'Newton contó, ya viejo, que ver caer una manzana en el huerto de su madre lo hizo preguntarse si la fuerza que la tiraba al suelo era la misma que mantenía a la Luna en su órbita.' }),
  R({ id: 'bobina_tesla', name: 'Bobina de Tesla', rarity: 'legendario', color: '#5ec8ff', perks: { thorns: 0.35 },
    description: 'Quien te golpea recibe una descarga.',
    lore: 'Tesla inventó en 1891 un transformador que produce chispas de alto voltaje y alta frecuencia. Todavía se construyen bobinas de Tesla para mostrar la electricidad en museos.' }),
  R({ id: 'tiza_einstein', name: 'Tiza de Einstein', rarity: 'legendario', color: '#f4f0e8', bonus: { atk: 1 }, perks: { ult: 0.3 },
    description: 'Una tiza gastada de tanto escribir ecuaciones.',
    lore: 'En 1931, en una charla en Oxford, Einstein llenó una pizarra con sus cálculos sobre el universo. La pizarra se guardó sin borrar y hoy está en el Museo de Historia de la Ciencia de Oxford.' }),
  R({ id: 'lampara_edison', name: 'Bombilla de Edison', rarity: 'raro', color: '#ffd23d', price: 160, perks: { energy: 0.3 },
    description: 'Una luz que no se cansa: la concentración vuelve antes.',
    lore: 'En 1879 el equipo de Edison logró una bombilla con filamento de carbón que duraba horas. Probaron miles de materiales antes; Edison decía que no había fallado, sino encontrado lo que no funcionaba.' }),
  R({ id: 'cuaderno_curie', name: 'Cuaderno de Curie', rarity: 'legendario', color: '#7ee08a', perks: { crit: 0.1 },
    description: 'Sus apuntes de laboratorio. Ven lo que otros no ven.',
    lore: 'Los cuadernos de Marie Curie siguen siendo radiactivos más de cien años después: se guardan en cajas de plomo y para leerlos hay que firmar y usar protección.' }),
  R({ id: 'cuaderno_davinci', name: 'Cuaderno de Da Vinci', rarity: 'epico', color: '#c8a070', bonus: { atk: 1, def: 1, hp: 5 }, perks: { xp: 0.1 },
    description: 'Escrito al revés, en espejo, lleno de máquinas y dibujos.',
    lore: 'Leonardo llenó miles de páginas con inventos, anatomía y pájaros, escritas de derecha a izquierda. Muchas máquinas que dibujó no se construyeron hasta siglos después.' }),
  R({ id: 'telescopio_galileo', name: 'Telescopio de Galileo', rarity: 'epico', color: '#8a5a32', perks: { bossDmg: 0.15 },
    description: 'Ves al grande de cerca: haces más daño a los jefes.',
    lore: 'En 1609 Galileo mejoró el catalejo y lo apuntó al cielo. Vio montañas en la Luna, las fases de Venus y cuatro lunas alrededor de Júpiter.' }),
  R({ id: 'pinzon_darwin', name: 'Pinzón de las Galápagos', rarity: 'raro', color: '#6a5a3a', price: 150, perks: { killHeal: 3 },
    description: 'Se adapta: cada enemigo vencido te devuelve un poco de vida.',
    lore: 'En las islas Galápagos, Darwin juntó pinzones con picos distintos según lo que comía cada uno. Años después le ayudaron a pensar en cómo las especies cambian para adaptarse.' }),
  R({ id: 'bombe_turing', name: 'Rodillo de la Bombe', rarity: 'legendario', color: '#3a3a4a', perks: { guardBreak: 1, crit: 0.05 },
    description: 'Prueba combinaciones hasta romper cualquier cifrado (y cualquier armadura).',
    lore: 'La Bombe, diseñada por Turing y Welchman en 1939, probaba combinaciones de la máquina Enigma con tambores giratorios para descifrar los mensajes alemanes.' }),
  R({ id: 'quipu', name: 'Quipu', rarity: 'epico', color: '#e8c070', price: 220, perks: { coins: 0.3 },
    description: 'Cuerdas con nudos que guardan las cuentas del imperio.',
    lore: 'Los incas llevaban la cuenta de cosechas, tributos y personas con quipus: cuerdas de colores con nudos en posiciones decimales. Los quipucamayoc sabían leerlos.' }),
  R({ id: 'rueca_gandhi', name: 'Rueca de Gandhi', rarity: 'epico', color: '#e8e0c8', perks: { shield: 2 },
    description: 'Resiste sin devolver el golpe: bloquea los primeros dos de cada zona.',
    lore: 'Gandhi hilaba a diario en una rueca pequeña. Hilar tu propia tela era una forma de resistir sin violencia al dominio británico, y la rueca llegó a estar en la bandera del movimiento.' }),
  R({ id: 'partitura_mozart', name: 'Partitura de Mozart', rarity: 'epico', color: '#f4f0e8', perks: { sync: 0.4 },
    description: 'Todo en armonía: la Sintonía con tu célebre se llena más rápido.',
    lore: 'Mozart escribió más de 600 obras en 35 años. Muchas partituras suyas tienen muy pocas correcciones: parecía escribir la música ya terminada en la cabeza.' }),
  R({ id: 'brujula_amundsen', name: 'Brújula de Amundsen', rarity: 'raro', color: '#5a6a8a', price: 140, bonus: { hp: 12, spd: 1 },
    description: 'Llegaste al polo: más vida y más rápido.',
    lore: 'En 1911 Roald Amundsen fue el primero en llegar al Polo Sur, con perros, esquís y una preparación obsesiva. Aprendió de los pueblos inuit a vestirse para el frío.' }),
  R({ id: 'motor_paulet', name: 'Motor de Paulet', rarity: 'epico', color: '#c83a3a', perks: { lowHp: 0.4 },
    description: 'Cuando todo parece perdido, el cohete se enciende.',
    lore: 'Pedro Paulet, arequipeño, describió hacia 1895 un motor de cohete de combustible líquido, décadas antes de que otros los construyeran.' }),
  R({ id: 'matraz_pasteur', name: 'Matraz de cuello de cisne', rarity: 'epico', color: '#9fe8ff', perks: { lifesteal: 0.06 },
    description: 'Lo que haces te limpia: recuperas parte del daño.',
    lore: 'Con un matraz de cuello curvo, Pasteur mostró en 1859 que el caldo no se pudre solo: los microbios vienen del aire. Algunos de sus matraces siguen estériles hoy.' }),
  R({ id: 'estandarte_bolivar', name: 'Estandarte de Bolívar', rarity: 'legendario', color: '#ffd23d', perks: { allyPower: 0.15 },
    description: 'Une a los tuyos: tu célebre pelea con más fuerza.',
    lore: 'Bolívar unió a ejércitos de varios países para la independencia de Venezuela, Colombia, Ecuador, Perú y Bolivia, que lleva su nombre.' }),
];

/** La reliquia que suelta el eco de cada célebre la primera vez. */
export const RELIC_OF: Record<string, string> = {
  newton: 'manzana_newton', tesla: 'bobina_tesla', einstein: 'tiza_einstein', edison: 'lampara_edison', curie: 'cuaderno_curie',
  davinci: 'cuaderno_davinci', galileo: 'telescopio_galileo', darwin: 'pinzon_darwin', turing: 'bombe_turing', pachacutec: 'quipu',
  gandhi: 'rueca_gandhi', mozart: 'partitura_mozart', amundsen: 'brujula_amundsen', paulet: 'motor_paulet', pasteur: 'matraz_pasteur',
  bolivar: 'estandarte_bolivar',
};
