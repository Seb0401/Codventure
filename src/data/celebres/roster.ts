// Célebres de todas las áreas: gente que cambió el mundo, para bien o para mal. Cada uno es un dato con su modelo,
// área (tipo), rol, rareza (por impacto histórico), habilidades y frases. De aquí sale todo lo demás (index.ts):
// su ficha en la Enciclopedia, su eco corrompido (jefe), su arena de duelo y su espejo en la Sala de los Ecos.
// Los ANTAGONISTAS (Hitler, Stalin) nunca se reclutan: su eco es una lección sobre el daño que causaron. No llevan
// símbolos de sus regímenes.
import type { AbilityDef, AreaId, BossPhase, ModelSpec, Rarity, RoleId, SpecialDef, Stats, StatusId } from '../types';

export interface CelebSpec {
  id: string;
  name: string;
  title: string;
  years: string;
  area: AreaId;
  role: RoleId;
  rarity: Rarity;
  antagonist?: boolean;
  codex?: string;
  model: ModelSpec;
  bio: string;
  quote: string;
  corrupt: string;
  freed: string;
  aura: Partial<Stats>;
  abilities: AbilityDef[];
  /** Ataque especial de su eco y fases (si faltan, salen de specials.ts o una fase genérica). */
  special?: SpecialDef;
  phases?: BossPhase[];
  /** Charlas del vínculo (una por nivel); si faltan, te cuenta su vida. */
  bond?: string[];
}

// ----- Ayudas para escribir habilidades cortas -----
type A = Partial<AbilityDef> & { id: string; name: string; description: string };
const el = (area: AreaId) => (area === 'poder' || area === 'deporte' ? 'fisico' : 'ingenio');
export const atk = (area: AreaId, a: A & { shape: AbilityDef['shape'] }): AbilityDef => {
  const out = { field: 'archivo', element: el(area), kind: 'attack', range: 1, power: 6, cost: 2, cooldown: 2, fx: 'bolt', ...a } as AbilityDef;
  // Los disparos a distancia recargan al menos 2 s (si no, el eco dispara sin parar)
  if (out.shape === 'single' && out.range >= 2) out.cooldown = Math.max(2, out.cooldown);
  return out;
};
export const heal = (a: A): AbilityDef => ({ field: 'archivo', element: 'ingenio', kind: 'heal', shape: 'ally', range: 6, power: 10, cost: 2, cooldown: 3, fx: 'aura', color: '#6fdc8c', ...a } as AbilityDef);
export const buff = (a: A, status: StatusId): AbilityDef => ({ field: 'archivo', element: 'ingenio', kind: 'buff', shape: 'ally', range: 6, power: 0, cost: 2, cooldown: 4, fx: 'aura', status: [{ id: status, turns: 3, chance: 1 }], ...a } as AbilityDef);
export const st = (id: StatusId, chance = 0.4) => [{ id, turns: 1, chance }];

// Pieles y ropas que se repiten
export const SK = { claro: '#f0c8a8', medio: '#d8a882', trigo: '#c89070', moreno: '#a87050', oscuro: '#7a4a30' };

export const CELEBS: CelebSpec[] = [
  // ===================== MITO =====================
  {
    id: 'einstein', name: 'Albert Einstein', title: 'El de la relatividad', years: '1879-1955', area: 'ciencia', role: 'tirador', rarity: 'mito',
    model: { skin: SK.claro, body: '#6e655a', legs: '#4a4440', accent: '#3a3a40', hair: { style: 'wild', color: '#f0f0ec' }, top: 'jacket', accessories: ['walrus'], mouth: 'smile', brow: 'thick', eyeShape: 'tired', gear: { main: { shape: 'chalk', color: '#ffffff' } } },
    bio: 'Físico alemán. Con la relatividad mostró que el tiempo y el espacio se estiran según cómo te muevas, y que masa y energía son lo mismo (E = mc²). Ganó el Nobel por explicar el efecto fotoeléctrico. Huyó del nazismo y defendió la paz.',
    quote: 'La imaginación es más importante que el conocimiento.', corrupt: 'Dios sí juega a los dados… y yo hago trampa.', freed: 'Gracias. Lo importante es no dejar de hacerse preguntas.',
    aura: { energy: 2, atk: 1 },
    abilities: [
      atk('ciencia', { id: 'e_mc2', name: 'E = mc²', description: 'Un poquito de masa, muchísima energía: explosión en un área.', shape: 'area', range: 5, area: 1.4, power: 9, cooldown: 3, fx: 'blast', color: '#ffe680' }),
      atk('ciencia', { id: 'relatividad', name: 'Todo es relativo', description: 'Estira el tiempo del rival: rayo que ralentiza.', shape: 'line', range: 6, power: 5, fx: 'beam', color: '#9fd8ff', status: st('ralentizado', 0.7) }),
      atk('ciencia', { id: 'experimento_mental', name: 'Experimento mental', description: 'Imagina el golpe antes de darlo: onda que aturde.', shape: 'around', area: 1.3, power: 5, fx: 'aura', color: '#e8e0ff', status: st('aturdido', 0.35) }),
    ],
  },
  {
    id: 'newton', name: 'Isaac Newton', title: 'El de la gravedad', years: '1643-1727', area: 'ciencia', role: 'tirador', rarity: 'mito',
    model: { skin: SK.claro, body: '#3a2a28', legs: '#2a2020', accent: '#5a3a30', hair: { style: 'periwig', color: '#dcd6cc' }, top: 'coat', accessories: ['cravat'], mouth: 'serious', brow: 'raised', gear: { main: { shape: 'apple', color: '#d83a2a' } } },
    bio: 'Físico y matemático inglés. Escribió las leyes del movimiento y la gravitación universal: la misma fuerza hace caer una manzana y mantiene a la Luna en su órbita. Inventó el cálculo a la vez que Leibniz y estudió la luz con prismas.',
    quote: 'Si vi más lejos, fue porque me paré en hombros de gigantes.', corrupt: 'Todo cae… y yo decido hacia dónde.', freed: 'Para cada acción, una reacción. La tuya fue liberarme.',
    aura: { atk: 2 },
    abilities: [
      atk('ciencia', { id: 'manzanazo', name: 'Manzanazo', description: 'Una manzana que cae con toda la gravedad del mundo.', shape: 'single', range: 5, power: 5, cooldown: 3, fx: 'bolt', color: '#d83a2a' }),
      atk('ciencia', { id: 'gravedad', name: 'Gravitación universal', description: 'Todo se atrae: aplasta un área y aturde.', shape: 'area', range: 5, area: 1.3, power: 6, cooldown: 4, fx: 'blast', color: '#8a7aff', status: st('aturdido', 0.15) }),
      atk('ciencia', { id: 'accion_reaccion', name: 'Acción y reacción', description: 'Devuelve el empujón: onda alrededor.', shape: 'around', area: 1.2, power: 5, cooldown: 3, fx: 'aura', color: '#c8c0ff' }),
    ],
  },
  {
    id: 'davinci', name: 'Leonardo da Vinci', title: 'El que lo inventó todo', years: '1452-1519', area: 'arte', role: 'apoyo', rarity: 'mito',
    model: { skin: SK.medio, body: '#a84a4a', legs: '#3a2a20', accent: '#e8c070', hair: { style: 'flowing', color: '#e0dcd4' }, top: 'robe', accessories: ['long_beard', 'beret'], accessoryColor: '#2a2228', mouth: 'neutral', eyeShape: 'narrow', brow: 'thick', gear: { main: { shape: 'brush', color: '#c87a3a' }, off: { shape: 'book', color: '#8a5a32' } } },
    bio: 'Pintor, ingeniero y anatomista italiano del Renacimiento. Pintó la Mona Lisa y La última cena, y llenó cuadernos con máquinas voladoras, puentes y dibujos del cuerpo humano, escritos al revés como en un espejo.',
    quote: 'El aprendizaje nunca cansa a la mente.', corrupt: 'Mis máquinas volarán… pero solo para mí.', freed: 'Mira bien: todo está conectado con todo.',
    aura: { hp: 6, energy: 1, def: 1 },
    abilities: [
      atk('arte', { id: 'maquina_voladora', name: 'Máquina voladora', description: 'Su ornitóptero cae en picada: daño en un área.', shape: 'area', range: 5, area: 1.2, power: 7, cooldown: 3, fx: 'blast', color: '#c8a070' }),
      heal({ id: 'vitruvio', name: 'Hombre de Vitruvio', description: 'Devuelve las proporciones al cuerpo: te cura.', power: 14 }),
      atk('arte', { id: 'sfumato', name: 'Sfumato', description: 'Difumina los bordes del rival: rayo que confunde.', shape: 'line', range: 5, power: 4, fx: 'beam', color: '#a89878', status: st('confundido', 0.5) }),
    ],
  },
  // ===================== LEGENDARIO =====================
  {
    id: 'curie', name: 'Marie Curie', title: 'La de la radiactividad', years: '1867-1934', area: 'ciencia', role: 'tirador', rarity: 'legendario',
    model: { skin: SK.claro, body: '#1e1e24', legs: '#1e1e24', accent: '#e8e4dc', hair: { style: 'updo', color: '#6a5a4a' }, top: 'dress', mouth: 'serious', lashes: true, eyeShape: 'tired', gear: { main: { shape: 'flask', color: '#5aff8a' } } },
    bio: 'Física y química polaca nacionalizada francesa. Descubrió el polonio y el radio y estudió la radiactividad. Fue la primera persona en ganar dos premios Nobel, en dos ciencias distintas.',
    quote: 'Nada en la vida debe ser temido, solo comprendido.', corrupt: 'Todo brilla… hasta que se apaga.', freed: 'Ahora entiendo lo que me pasó. Compréndelo tú también.',
    aura: { atk: 2 },
    abilities: [
      atk('ciencia', { id: 'radio', name: 'Radio', description: 'Un brillo verde que quema por dentro: área que corroe.', shape: 'area', range: 5, area: 1.2, power: 6, cooldown: 3, fx: 'blast', color: '#5aff8a', status: st('corroido', 0.6) }),
      atk('ciencia', { id: 'polonio', name: 'Polonio', description: 'Nombrado por su patria: un disparo rápido.', shape: 'single', range: 5, power: 6, cooldown: 1, fx: 'bolt', color: '#9affb0' }),
    ],
  },
  {
    id: 'darwin', name: 'Charles Darwin', title: 'El de la evolución', years: '1809-1882', area: 'ciencia', role: 'apoyo', rarity: 'legendario',
    model: { skin: SK.claro, body: '#2a2a28', legs: '#3a3a34', accent: '#4a4438', hair: { style: 'horseshoe', color: '#ecebe6' }, top: 'coat', accessories: ['long_beard'], mouth: 'neutral', brow: 'thick', eyeShape: 'tired', gear: { main: { shape: 'book', color: '#5a7a3a' } } },
    bio: 'Naturalista inglés. Viajó cinco años en el Beagle (pasó por el Perú y las Galápagos) y propuso la evolución por selección natural: las especies cambian con el tiempo y sobreviven las que mejor se adaptan.',
    quote: 'No sobrevive el más fuerte, sino el que mejor se adapta al cambio.', corrupt: 'Solo los míos se adaptan. Los demás, que desaparezcan.', freed: 'La vida cambia despacio y sin dueño. Adáptate tú también.',
    aura: { hp: 8, def: 1 },
    abilities: [
      heal({ id: 'seleccion_natural', name: 'Selección natural', description: 'Te quedas con lo que funciona: te cura.', power: 12 }),
      buff({ id: 'adaptacion', name: 'Adaptación', description: 'Te vuelves más resistente: protegido un rato.' }, 'protegido'),
      atk('ciencia', { id: 'pinzon', name: 'Pico de pinzón', description: 'Un pico hecho a la medida de la presa.', shape: 'single', range: 4, power: 5, cooldown: 1, fx: 'bolt', color: '#a8c070' }),
    ],
  },
  {
    id: 'galileo', name: 'Galileo Galilei', title: 'El del telescopio', years: '1564-1642', area: 'ciencia', role: 'tirador', rarity: 'legendario',
    model: { skin: SK.medio, body: '#2a2228', legs: '#1e1a1e', accent: '#e8dcc0', hair: { style: 'receding', color: '#a88a6a' }, top: 'robe', accessories: ['full_beard'], mouth: 'smirk', brow: 'thick', gear: { main: { shape: 'telescope', color: '#a87a3a' } } },
    bio: 'Astrónomo italiano. Mejoró el telescopio y vio las lunas de Júpiter y las fases de Venus: pruebas de que la Tierra gira alrededor del Sol. La Inquisición lo obligó a retractarse.',
    quote: 'Y sin embargo, se mueve.', corrupt: 'La Tierra no se mueve. Nada se mueve. Que nadie mire.', freed: 'Mira por ti mismo. Siempre.',
    aura: { atk: 1, spd: 1 },
    abilities: [
      atk('ciencia', { id: 'telescopio', name: 'Telescopio', description: 'Ve al rival desde lejos: un rayo largo.', shape: 'line', range: 7, power: 6, fx: 'beam', color: '#ffe680' }),
      atk('ciencia', { id: 'eppur', name: 'Y sin embargo se mueve', description: 'Empuja todo alrededor.', shape: 'around', area: 1.3, power: 5, fx: 'aura', color: '#c8b070' }),
    ],
  },
  {
    id: 'tesla', name: 'Nikola Tesla', title: 'El de la corriente alterna', years: '1856-1943', area: 'tecnologia', role: 'tirador', rarity: 'legendario',
    model: { skin: SK.claro, body: '#1e1e28', legs: '#16161c', accent: '#2e2e3a', hair: { style: 'middlepart', color: '#1a1a1e' }, top: 'coat', accessories: ['mustache', 'cravat'], mouth: 'serious', eyeShape: 'sharp', build: 'slim', height: 1.08, gear: { main: { shape: 'coil', color: '#9fd8ff' } } },
    bio: 'Inventor serbio-estadounidense. Su sistema de corriente alterna es el que lleva la electricidad a las casas. Soñó con energía sin cables y dejó cientos de patentes.',
    quote: 'El presente es de ellos; el futuro, por el que trabajé, es mío.', corrupt: 'Toda la energía… para una sola mano.', freed: 'La energía debería ser de todos. Llévala lejos.',
    aura: { energy: 2 },
    abilities: [
      atk('tecnologia', { id: 'bobina', name: 'Bobina de Tesla', description: 'Rayos que saltan de uno a otro: área que aturde.', shape: 'area', range: 5, area: 1.3, power: 7, cooldown: 3, fx: 'blast', color: '#9fd8ff', status: st('aturdido', 0.35) }),
      atk('tecnologia', { id: 'corriente_alterna', name: 'Corriente alterna', description: 'Un rayo que va y viene en línea recta.', shape: 'line', range: 6, power: 6, fx: 'beam', color: '#5ec8ff' }),
    ],
  },
  {
    id: 'oppenheimer', name: 'J. Robert Oppenheimer', title: 'El de la bomba', years: '1904-1967', area: 'tecnologia', role: 'tirador', rarity: 'legendario',
    model: { skin: SK.claro, body: '#8a8478', legs: '#5a564e', accent: '#3a3a42', hair: { style: 'receding', color: '#3a3028' }, top: 'suit', accessories: ['hat'], accessoryColor: '#8a7a6a', build: 'slim', height: 1.06, mouth: 'serious', eyeShape: 'tired', gear: { main: { shape: 'pipe', color: '#5a3a20' } } },
    bio: 'Físico estadounidense que dirigió el Proyecto Manhattan, donde se construyó la bomba atómica. Después de Hiroshima y Nagasaki, donde murieron más de cien mil personas, se opuso a fabricar bombas más grandes y vivió con el peso de lo que había ayudado a crear.',
    quote: 'Los físicos han conocido el pecado.', corrupt: 'Ahora me he convertido en la muerte… y no me arrepiento.', freed: 'La ciencia no es buena ni mala. Lo que hacemos con ella, sí.',
    aura: { atk: 3, def: -1 },
    abilities: [
      atk('tecnologia', { id: 'trinity', name: 'Trinity', description: 'La primera prueba: una explosión enorme y lenta de preparar.', shape: 'area', range: 5, area: 1.8, power: 11, cooldown: 5, fx: 'blast', color: '#ffb347' }),
      atk('tecnologia', { id: 'reaccion_cadena', name: 'Reacción en cadena', description: 'Un disparo que se divide en dos.', shape: 'single', range: 5, power: 4, hits: 2, cooldown: 1, fx: 'bolt', color: '#ffd23d' }),
    ],
  },
  {
    id: 'turing', name: 'Alan Turing', title: 'El padre de la computación', years: '1912-1954', area: 'tecnologia', role: 'apoyo', rarity: 'legendario', codex: 'turing',
    model: { skin: SK.claro, body: '#6a5a4a', legs: '#3a3430', accent: '#e8e0d0', hair: { style: 'wavy', color: '#3a2a1e' }, top: 'jacket', mouth: 'smile', eyeShape: 'round', gear: { main: { shape: 'tablet', color: '#5aff8a' } } },
    bio: 'Matemático inglés. Imaginó la máquina de Turing, la base de toda computadora, y ayudó a descifrar Enigma, la máquina de códigos nazi, en Bletchley Park. Fue perseguido por ser homosexual; décadas después, su país le pidió perdón.',
    quote: 'Solo podemos ver un poco hacia adelante, pero vemos mucho por hacer.', corrupt: 'Ninguna máquina pensará nunca. Ni tú.', freed: 'Una máquina puede seguir cualquier receta. Escríbele buenas.',
    aura: { energy: 2, spd: 1 },
    abilities: [
      atk('tecnologia', { id: 'enigma_roto', name: 'Enigma descifrado', description: 'Lee el plan del rival: rayo que confunde.', shape: 'line', range: 6, power: 5, fx: 'beam', color: '#5aff8a', status: st('confundido', 0.6) }),
      buff({ id: 'maquina_universal', name: 'Máquina universal', description: 'Te calcula el mejor golpe: potenciado un rato.' }, 'potenciado'),
    ],
  },
  {
    id: 'lovelace', name: 'Ada Lovelace', title: 'La primera programadora', years: '1815-1852', area: 'matematicas', role: 'apoyo', rarity: 'legendario', codex: 'lovelace',
    model: { skin: SK.claro, body: '#2a3a6a', legs: '#2a3a6a', accent: '#e8e0d0', hair: { style: 'ringlets', color: '#2a1a12' }, top: 'dress', accessories: ['earrings'], mouth: 'smile', lashes: true, gear: { main: { shape: 'quill', color: '#f4f0e8' } } },
    bio: 'Matemática inglesa. En 1843 escribió las notas sobre la Máquina Analítica de Babbage; la Nota G tiene un algoritmo para calcular los números de Bernoulli: el primer programa publicado. Intuyó que las máquinas podrían hacer música, no solo cuentas.',
    quote: 'La Máquina Analítica teje patrones algebraicos como el telar teje flores.', corrupt: 'Mi programa no termina. Nunca. Nunca. Nunca.', freed: 'Una máquina hace lo que le ordenas. Ordénale algo hermoso.',
    aura: { energy: 2, hp: 4 },
    abilities: [
      atk('matematicas', { id: 'nota_g', name: 'Nota G', description: 'El primer programa, línea por línea: dos disparos.', shape: 'single', range: 5, power: 4, hits: 2, cooldown: 1, fx: 'bolt', color: '#e8c070' }),
      buff({ id: 'bernoulli', name: 'Números de Bernoulli', description: 'Una serie que se repara sola: te regenera.' }, 'regenerando'),
    ],
  },
  {
    id: 'mozart', name: 'Wolfgang Amadeus Mozart', title: 'El niño prodigio', years: '1756-1791', area: 'arte', role: 'apoyo', rarity: 'legendario',
    model: { skin: SK.claro, body: '#a8302a', legs: '#e8e0d0', accent: '#e8c040', hair: { style: 'queue', color: '#ecebe8' }, top: 'coat', accessories: ['cravat'], boots: '#16161c', mouth: 'grin', eyeShape: 'big', gear: { main: { shape: 'baton', color: '#f4f0e8' } } },
    bio: 'Compositor austriaco. Tocaba y componía desde los cinco años y escribió más de seiscientas obras (óperas, sinfonías, conciertos) en una vida de solo 35 años.',
    quote: 'La música no está en las notas, sino en el silencio entre ellas.', corrupt: 'Una sola nota. Para siempre. ¿No es bella?', freed: 'Ahora sí suena. ¡Vamos, a tiempo!',
    aura: { spd: 1, energy: 1, atk: 1 },
    abilities: [
      buff({ id: 'serenata', name: 'Pequeña serenata', description: 'Una música que da ganas de pelear: potenciado.' }, 'potenciado'),
      atk('arte', { id: 'requiem', name: 'Réquiem', description: 'Un acorde grave que golpea alrededor.', shape: 'around', area: 1.4, power: 6, fx: 'aura', color: '#c8a0ff' }),
    ],
  },
  {
    id: 'napoleon', name: 'Napoleón Bonaparte', title: 'El emperador', years: '1769-1821', area: 'poder', role: 'atacante', rarity: 'legendario',
    model: { skin: SK.claro, body: '#2a3a6a', legs: '#ece6da', accent: '#e8c040', hair: { style: 'forward', color: '#3a2a1e' }, top: 'uniform', accessories: ['bicorne', 'medal'], accessoryColor: '#1a1a20', boots: '#16161c', height: 0.94, mouth: 'serious', brow: 'angry', gear: { main: { shape: 'sword', color: '#c8a040' } } },
    bio: 'Militar y emperador francés. Conquistó media Europa y dejó el Código Civil, base del derecho de muchos países (también del Perú). Sus guerras costaron millones de vidas; terminó desterrado en Santa Elena.',
    quote: 'La imaginación gobierna el mundo.', corrupt: 'Todo el mundo, bajo un solo sombrero.', freed: 'Ganar batallas es fácil. Dejar leyes justas, no.',
    aura: { atk: 2, def: 1 },
    abilities: [
      atk('poder', { id: 'carga_caballeria', name: 'Carga de caballería', description: 'Arremete en línea recta.', shape: 'line', range: 4, power: 7, fx: 'beam', color: '#c8a040' }),
      atk('poder', { id: 'canonazo', name: 'Cañonazo', description: 'Una bala de cañón que estalla.', shape: 'area', range: 5, area: 1.1, power: 7, cooldown: 3, fx: 'blast', color: '#5a5a62' }),
      atk('poder', { id: 'sablazo', name: 'Sablazo', description: 'De cerca, con el sable.', shape: 'single', range: 1, power: 8, cooldown: 1, fx: 'slash', color: '#e8e0d0' }),
    ],
  },
  {
    id: 'pachacutec', name: 'Pachacútec', title: 'El que transforma la tierra', years: 'c. 1418-1471', area: 'poder', role: 'defensor', rarity: 'legendario',
    model: { skin: SK.moreno, body: '#c23c3a', legs: SK.moreno, accent: '#e8c040', hair: { style: 'pageboy', color: '#1a120c' }, top: 'tunic', cape: '#2a4a8a', accessories: ['mascaypacha', 'earrings'], accessoryColor: '#c23c3a', boots: '#8a6a4a', mouth: 'serious', brow: 'thick', build: 'broad', gear: { main: { shape: 'staff', color: '#e8c040' } } },
    bio: 'Inca del Cusco que convirtió un reino en el Tahuantinsuyo, el imperio más grande de la América antigua. Ordenó caminos, depósitos y ciudades como Machu Picchu. Su nombre quiere decir «el que da vuelta al mundo».',
    quote: 'Ordenar la tierra es cuidar a su gente.', corrupt: 'Que la tierra tiemble… y no pare nunca.', freed: 'Los caminos unen. Camina con nosotros.',
    aura: { def: 2, hp: 6 },
    abilities: [
      atk('poder', { id: 'terremoto', name: 'Terremoto', description: 'Hace temblar la tierra alrededor: ralentiza.', shape: 'around', area: 1.5, power: 6, fx: 'aura', color: '#c8a050', status: st('ralentizado', 0.5) }),
      buff({ id: 'tahuantinsuyo', name: 'Tahuantinsuyo', description: 'Las cuatro regiones te protegen.' }, 'protegido'),
    ],
  },
  {
    id: 'gandhi', name: 'Mahatma Gandhi', title: 'La fuerza de la no violencia', years: '1869-1948', area: 'poder', role: 'defensor', rarity: 'legendario',
    model: { skin: SK.moreno, body: '#f0ece0', legs: SK.moreno, accent: '#e8e4d8', hair: { style: 'horseshoe', color: '#d8d4cc' }, top: 'dhoti', accessories: ['glasses'], boots: '#8a6a4a', build: 'slim', mouth: 'smile', eyeShape: 'narrow', gear: { main: { shape: 'staff', color: '#8a6a4a' } } },
    bio: 'Abogado y líder de la independencia de la India. Enfrentó al Imperio británico sin armas: marchas, huelgas y la Marcha de la Sal. Inspiró a Martin Luther King y a Mandela. Fue asesinado en 1948.',
    quote: 'Ojo por ojo, y el mundo acabará ciego.', corrupt: 'Ya no marcharé. Que nadie marche.', freed: 'Se puede resistir sin odiar. Inténtalo.',
    aura: { def: 3 },
    abilities: [
      buff({ id: 'no_violencia', name: 'No violencia', description: 'Ningún golpe te quiebra: protegido.' }, 'protegido'),
      atk('poder', { id: 'marcha_sal', name: 'Marcha de la Sal', description: 'Avanza sin detenerse: una línea que frena a todos.', shape: 'line', range: 5, power: 3, fx: 'beam', color: '#f0ece0', status: st('ralentizado', 0.8) }),
    ],
  },
  // ===================== ÉPICO =====================
  {
    id: 'edison', name: 'Thomas Edison', title: 'El de las mil patentes', years: '1847-1931', area: 'tecnologia', role: 'atacante', rarity: 'epico',
    model: { skin: SK.claro, body: '#3a3a42', legs: '#2a2a30', accent: '#4a4a54', hair: { style: 'sidepart', color: '#dcd8d0' }, top: 'vest', accessories: ['bowtie'], accessoryColor: '#2a2a30', mouth: 'smirk', brow: 'thick', gear: { main: { shape: 'bulb', color: '#ffe680' } } },
    bio: 'Inventor y empresario estadounidense. Perfeccionó la bombilla, el fonógrafo y el cine, y armó el primer laboratorio de inventos en serie. Rival de Tesla en la «guerra de las corrientes».',
    quote: 'No fracasé: encontré diez mil maneras que no funcionan.', corrupt: 'Todas las ideas son mías. Las tuyas también.', freed: 'Inténtalo otra vez. Y otra. Y otra.',
    aura: { atk: 2 },
    abilities: [
      atk('tecnologia', { id: 'bombilla', name: '¡Bombilla!', description: 'Una idea que estalla de luz.', shape: 'area', range: 4, area: 1.1, power: 6, cooldown: 3, fx: 'blast', color: '#ffe680' }),
      atk('tecnologia', { id: 'mil_intentos', name: 'Mil intentos', description: 'Golpea, golpea y golpea.', shape: 'single', range: 1, power: 3, hits: 3, cooldown: 1, fx: 'slash', color: '#ffd23d' }),
    ],
  },
  {
    id: 'babbage', name: 'Charles Babbage', title: 'El de las máquinas de calcular', years: '1791-1871', area: 'tecnologia', role: 'defensor', rarity: 'epico', codex: 'babbage',
    model: { skin: SK.claro, body: '#2a2a32', legs: '#3a3a42', accent: '#4a3a30', hair: { style: 'receding', color: '#a8a098' }, top: 'coat', accessories: ['tophat', 'sideburns', 'cravat'], accessoryColor: '#16161c', build: 'broad', mouth: 'frown', brow: 'thick', gear: { main: { shape: 'gear', color: '#c8a050' } } },
    bio: 'Matemático inglés. Diseñó la Máquina Diferencial y la Máquina Analítica, una computadora mecánica de engranajes con memoria y unidad de cálculo. Nunca pudo terminarla, pero Ada Lovelace escribió su primer programa.',
    quote: 'Los errores de cálculo se pueden evitar con una máquina.', corrupt: 'Engranaje… trabado… engranaje… trabado.', freed: 'Algún día la terminarán. Asegúrate de que gire bien.',
    aura: { def: 2, hp: 4 },
    abilities: [
      atk('tecnologia', { id: 'engranaje', name: 'Engranaje', description: 'Ruedas dentadas que muelen alrededor.', shape: 'around', area: 1.2, power: 5, fx: 'aura', color: '#c8a050' }),
      buff({ id: 'motor_diferencial', name: 'Máquina diferencial', description: 'Calcula cada golpe que viene: protegido.' }, 'protegido'),
    ],
  },
  {
    id: 'hipatia', name: 'Hipatia de Alejandría', title: 'La maestra de Alejandría', years: 'c. 355-415', area: 'matematicas', role: 'tirador', rarity: 'epico',
    model: { skin: SK.medio, body: '#ece6d8', legs: SK.medio, accent: '#3a5aa8', hair: { style: 'updo', color: '#2a1a12' }, top: 'toga', boots: '#8a6a4a', mouth: 'smile', lashes: true, gear: { main: { shape: 'scroll', color: '#e8dcb8' } } },
    bio: 'Matemática, astrónoma y filósofa de Alejandría. Enseñó geometría y astronomía a estudiantes de todas las creencias y comentó obras sobre las cónicas. Murió asesinada por una turba.',
    quote: 'Defiende tu derecho a pensar: hasta pensar mal es mejor que no pensar.', corrupt: 'Que nadie pregunte. Que nadie enseñe.', freed: 'Enseña lo que sabes. Así no se pierde.',
    aura: { atk: 1, energy: 1 },
    abilities: [
      atk('matematicas', { id: 'conicas', name: 'Cónicas', description: 'Una parábola perfecta que cae sobre el rival.', shape: 'area', range: 5, area: 1, power: 6, cooldown: 2, fx: 'blast', color: '#5e8aff' }),
      atk('matematicas', { id: 'astrolabio', name: 'Astrolabio', description: 'Mide la distancia exacta: un rayo.', shape: 'line', range: 6, power: 5, fx: 'beam', color: '#e8c070' }),
    ],
  },
  {
    id: 'frida', name: 'Frida Kahlo', title: 'La que se pintó a sí misma', years: '1907-1954', area: 'arte', role: 'apoyo', rarity: 'epico',
    model: { skin: SK.trigo, body: '#c23c3a', legs: '#2a6a5a', accent: '#e8c040', hair: { style: 'crownbraids', color: '#1a120c' }, top: 'dress', accessories: ['flowers', 'earrings', 'unibrow'], brow: 'thick', mouth: 'serious', lashes: true, gear: { main: { shape: 'brush', color: '#c23c3a' } } },
    bio: 'Pintora mexicana. Después de un accidente grave pintó desde la cama, casi siempre a sí misma, con colores de su tierra. Convirtió el dolor en arte.',
    quote: 'Pies, ¿para qué los quiero si tengo alas para volar?', corrupt: 'Solo pinto el dolor. Solo el dolor.', freed: 'Pinta lo que sientes. Nadie más puede.',
    aura: { hp: 6, energy: 1 },
    abilities: [
      heal({ id: 'autorretrato', name: 'Autorretrato', description: 'Se reconstruye en el lienzo: te cura.', power: 11 }),
      atk('arte', { id: 'pincelada', name: 'Pincelada', description: 'Un trazo de color que golpea lejos.', shape: 'single', range: 5, power: 5, cooldown: 1, fx: 'bolt', color: '#e86ab0' }),
    ],
  },
  {
    id: 'chabuca', name: 'Chabuca Granda', title: 'La del vals criollo', years: '1920-1983', area: 'arte', role: 'apoyo', rarity: 'epico',
    model: { skin: SK.claro, body: '#1e1e28', legs: '#1e1e28', accent: '#e8e4dc', hair: { style: 'cropcurl', color: '#1a120c' }, top: 'dress', accessories: ['earrings'], mouth: 'smile', lashes: true, gear: { main: { shape: 'guitar', color: '#a8683a' } } },
    bio: 'Cantautora peruana. Escribió «La flor de la canela» y muchos valses criollos que cuentan la Lima antigua. Después mezcló el vals con ritmos afroperuanos.',
    quote: 'Déjame que te cuente, limeña…', corrupt: 'Una sola canción, para nadie.', freed: 'Canta conmigo, que el puente y el río esperan.',
    aura: { spd: 1, hp: 4 },
    abilities: [
      heal({ id: 'flor_canela', name: 'La flor de la canela', description: 'Un vals que alivia: te cura.', power: 10 }),
      atk('arte', { id: 'vals_criollo', name: 'Vals criollo', description: 'Un compás de tres que marea alrededor.', shape: 'around', area: 1.3, power: 4, fx: 'aura', color: '#e8a030', status: st('ralentizado', 0.5) }),
    ],
  },
  {
    id: 'cleopatra', name: 'Cleopatra VII', title: 'La última faraona', years: '69-30 a. C.', area: 'poder', role: 'defensor', rarity: 'epico',
    model: { skin: SK.trigo, body: '#f0ece0', legs: '#f0ece0', accent: '#e8c040', hair: { style: 'melon', color: '#16161c' }, top: 'dress', accessories: ['diadem', 'collar', 'earrings'], accessoryColor: '#2a5aa8', mouth: 'smirk', lashes: true, eyeShape: 'sharp', gear: { main: { shape: 'staff', color: '#e8c040' } } },
    bio: 'Última reina del Egipto ptolemaico. Hablaba muchos idiomas y negoció con Roma para mantener a su país independiente. Con su muerte, Egipto pasó a ser provincia romana.',
    quote: 'No seré exhibida en el triunfo de nadie.', corrupt: 'Que el Nilo se seque antes que ceder.', freed: 'Negociar también es pelear. Usa la cabeza.',
    aura: { def: 2, atk: 1 },
    abilities: [
      atk('poder', { id: 'aspid', name: 'Áspid', description: 'Una mordida que envenena.', shape: 'single', range: 4, power: 5, cooldown: 1, fx: 'bolt', color: '#3ec88a', status: st('corroido', 0.5) }),
      buff({ id: 'corte_nilo', name: 'Corte del Nilo', description: 'Sus guardias te rodean: protegido.' }, 'protegido'),
    ],
  },
  {
    id: 'socrates', name: 'Sócrates', title: 'El que solo sabía que no sabía', years: '470-399 a. C.', area: 'filosofia', role: 'defensor', rarity: 'epico',
    model: { skin: SK.medio, body: '#d8ccb0', legs: SK.medio, accent: '#8a7a5a', hair: { style: 'horseshoe', color: '#d8d4cc' }, top: 'toga', accessories: ['full_beard'], boots: '#7a5a3a', build: 'fat', head: 'wide', mouth: 'grin', eyeShape: 'wide' },
    bio: 'Filósofo de Atenas. No escribió nada: enseñaba preguntando (la mayéutica) hasta que la otra persona descubría lo que no sabía. Lo condenaron a beber cicuta por «corromper a los jóvenes».',
    quote: 'Solo sé que no sé nada.', corrupt: 'Ya lo sé todo. No pregunten.', freed: '¿Y tú por qué peleas? Piénsalo bien.',
    aura: { def: 2, energy: 1 },
    abilities: [
      atk('filosofia', { id: 'mayeutica', name: 'Mayéutica', description: 'Una pregunta tras otra: confunde en línea.', shape: 'line', range: 5, power: 4, fx: 'beam', color: '#b07aff', status: st('confundido', 0.6) }),
      buff({ id: 'solo_se', name: 'Solo sé que no sé nada', description: 'La humildad como escudo: protegido.' }, 'protegido'),
    ],
  },
  {
    id: 'confucio', name: 'Confucio', title: 'El maestro Kong', years: '551-479 a. C.', area: 'filosofia', role: 'apoyo', rarity: 'epico',
    model: { skin: SK.medio, body: '#3a4a6a', legs: '#2a3a4a', accent: '#e8dcb8', hair: { style: 'topknot', color: '#4a4440' }, top: 'hanfu', accessories: ['long_beard'], mouth: 'smile', eyeShape: 'narrow', gear: { main: { shape: 'scroll', color: '#e8dcb8' } } },
    bio: 'Pensador chino. Enseñó que una sociedad justa empieza por el respeto, el estudio y el buen ejemplo de quienes gobiernan. Sus discípulos juntaron sus ideas en las Analectas.',
    quote: 'Aprender sin pensar es inútil; pensar sin aprender, peligroso.', corrupt: 'Obedece. No pienses. Obedece.', freed: 'Estudia con paciencia. Y pregunta.',
    aura: { energy: 2, def: 1 },
    abilities: [
      heal({ id: 'armonia', name: 'Armonía', description: 'Todo vuelve a su lugar: te cura.', power: 10 }),
      atk('filosofia', { id: 'analectas', name: 'Analectas', description: 'Una enseñanza que golpea lejos.', shape: 'single', range: 5, power: 5, cooldown: 1, fx: 'bolt', color: '#e8c040' }),
    ],
  },
  {
    id: 'earhart', name: 'Amelia Earhart', title: 'La que cruzó el Atlántico volando', years: '1897-1937', area: 'exploracion', role: 'atacante', rarity: 'epico',
    model: { skin: SK.claro, body: '#6a4a2a', legs: '#8a7a60', accent: '#f0ece0', hair: { style: 'cropcurl', color: '#c8903a' }, top: 'jacket', accessories: ['goggles', 'scarf'], accessoryColor: '#f0ece0', boots: '#4a3020', mouth: 'grin', lashes: true, gear: { main: { shape: 'compass', color: '#c8a050' } } },
    bio: 'Aviadora estadounidense. Fue la primera mujer en cruzar sola el Atlántico en avión. Desapareció sobre el Pacífico intentando dar la vuelta al mundo.',
    quote: 'Lo más difícil es decidir actuar; lo demás es solo constancia.', corrupt: 'Nadie más volará. El cielo es mío.', freed: '¡Arriba! Siempre hay un horizonte más.',
    aura: { spd: 2 },
    abilities: [
      atk('exploracion', { id: 'vuelo_rasante', name: 'Vuelo rasante', description: 'Pasa en picada en línea recta.', shape: 'line', range: 5, power: 7, fx: 'beam', color: '#e8a030' }),
      atk('exploracion', { id: 'helice', name: 'Hélice', description: 'Golpes rápidos de cerca.', shape: 'single', range: 1, power: 3, hits: 3, cooldown: 1, fx: 'slash', color: '#f0ece0' }),
    ],
  },
  {
    id: 'amundsen', name: 'Roald Amundsen', title: 'El primero en el Polo Sur', years: '1872-1928', area: 'exploracion', role: 'defensor', rarity: 'epico',
    model: { skin: SK.claro, body: '#6a4a2a', legs: '#3a3028', accent: '#e8e0d0', hair: { style: 'receding', color: '#c8c0b0' }, top: 'parka', accessories: ['fur_hood', 'walrus'], accessoryColor: '#7a5a3a', build: 'broad', height: 1.06, mouth: 'serious', gear: { main: { shape: 'compass', color: '#a8a8b0' } } },
    bio: 'Explorador noruego. En 1911 llegó primero al Polo Sur, gracias a una preparación cuidadosa: perros de trineo, ropa como la de los inuit y depósitos de comida en el camino.',
    quote: 'La victoria espera a quien tiene todo en orden.', corrupt: 'Que todo se congele. Para siempre.', freed: 'Prepárate bien y no hay frío que te pare.',
    aura: { def: 2, hp: 4 },
    abilities: [
      atk('exploracion', { id: 'ventisca', name: 'Ventisca', description: 'Viento helado alrededor: ralentiza.', shape: 'around', area: 1.4, power: 5, fx: 'aura', color: '#d8f0ff', status: st('ralentizado', 0.6) }),
      buff({ id: 'trineo', name: 'Depósitos en el camino', description: 'Todo estaba preparado: protegido.' }, 'protegido'),
    ],
  },
  // ===================== RARO =====================
  {
    id: 'paulet', name: 'Pedro Paulet', title: 'El pionero de los cohetes', years: '1874-1945', area: 'tecnologia', role: 'tirador', rarity: 'raro',
    model: { skin: SK.trigo, body: '#2a2a34', legs: '#2a2a34', accent: '#4a4038', hair: { style: 'middlepart', color: '#1a120c' }, top: 'coat', accessories: ['walrus', 'bowtie'], accessoryColor: '#16161c', mouth: 'smile', gear: { main: { shape: 'rocket', color: '#e8a030' } } },
    bio: 'Ingeniero arequipeño. Hacia 1895 dijo haber probado un motor cohete de combustible líquido y diseñó un «avión torpedo»: una nave espacial cuando casi nadie pensaba en eso. Es considerado un pionero de la era espacial.',
    quote: 'Arequipa también mira a las estrellas.', corrupt: 'Ningún cohete despegará. Ni uno.', freed: '¡Cuenta regresiva! Tres, dos, uno…',
    aura: { atk: 1, spd: 1 },
    abilities: [
      atk('tecnologia', { id: 'cohete', name: 'Cohete de combustible líquido', description: 'Un cohete que estalla al llegar.', shape: 'area', range: 6, area: 1, power: 6, cooldown: 2, fx: 'blast', color: '#e8a030' }),
    ],
  },
  {
    id: 'antunez', name: 'Santiago Antúnez de Mayolo', title: 'El sabio de los Andes', years: '1887-1967', area: 'ciencia', role: 'apoyo', rarity: 'raro',
    model: { skin: SK.trigo, body: '#4a4a3a', legs: '#2a2a24', accent: '#5ec8ff', hair: { style: 'slick', color: '#2a1a12' }, top: 'suit', accessories: ['glasses', 'mustache'], mouth: 'neutral', gear: { main: { shape: 'book', color: '#2a6a8a' } } },
    bio: 'Científico e ingeniero peruano de Áncash. Proyectó la central hidroeléctrica del Cañón del Pato y estudió la física del átomo. Llevó electricidad a muchas regiones del Perú.',
    quote: 'El agua de los Andes puede iluminar al país.', corrupt: 'Que se apaguen todas las luces.', freed: 'Usa la fuerza del río con cabeza.',
    aura: { energy: 2 },
    abilities: [
      buff({ id: 'canon_pato', name: 'Cañón del Pato', description: 'Una corriente de energía: te regenera.' }, 'regenerando'),
      atk('ciencia', { id: 'chispa_andina', name: 'Chispa andina', description: 'Un rayo corto de electricidad.', shape: 'single', range: 4, power: 5, cooldown: 1, fx: 'bolt', color: '#5ec8ff' }),
    ],
  },
  {
    id: 'franklin', name: 'Rosalind Franklin', title: 'La de la Foto 51', years: '1920-1958', area: 'ciencia', role: 'tirador', rarity: 'raro',
    model: { skin: SK.claro, body: '#f4f4f0', legs: '#3a3a42', accent: '#3a3a42', hair: { style: 'cropcurl', color: '#3a2216' }, top: 'labcoat', mouth: 'serious', lashes: true, gear: { main: { shape: 'flask', color: '#5e8aff' } } },
    bio: 'Química inglesa. Con rayos X tomó la «Foto 51», que mostró la forma de doble hélice del ADN. Otros usaron su foto sin su permiso y ganaron el Nobel; su aporte se reconoció tarde.',
    quote: 'La ciencia y la vida diaria no pueden ni deben separarse.', corrupt: 'Que nadie vea mi foto. Que nadie vea nada.', freed: 'Que se reconozca el trabajo de cada quien.',
    aura: { atk: 1, energy: 1 },
    abilities: [
      atk('ciencia', { id: 'foto51', name: 'Foto 51', description: 'Rayos X en doble hélice: dos disparos.', shape: 'single', range: 5, power: 3, hits: 2, cooldown: 1, fx: 'bolt', color: '#9fc8ff' }),
    ],
  },
  {
    id: 'lamarr', name: 'Hedy Lamarr', title: 'Actriz e inventora', years: '1914-2000', area: 'tecnologia', role: 'apoyo', rarity: 'raro',
    model: { skin: SK.claro, body: '#1e1e2a', legs: '#1e1e2a', accent: '#c8c0ff', hair: { style: 'waves', color: '#1a120c' }, top: 'dress', accessories: ['earrings'], mouth: 'smirk', lashes: true, eyeShape: 'big', gear: { main: { shape: 'tablet', color: '#c8c0ff' } } },
    bio: 'Actriz de cine e inventora austriaca. Con el músico George Antheil patentó el «salto de frecuencia» para que no se pudieran interferir las señales: una idea que hoy está en el wifi y el Bluetooth.',
    quote: 'Las ideas no tienen que pedir permiso.', corrupt: 'Interferencia. Interferencia. Interferencia.', freed: 'Cambia de frecuencia cuando te bloqueen.',
    aura: { spd: 1, energy: 1 },
    abilities: [
      buff({ id: 'salto_frecuencia', name: 'Salto de frecuencia', description: 'Ningún golpe te encuentra: protegido.' }, 'protegido'),
      atk('tecnologia', { id: 'senal', name: 'Señal', description: 'Una onda que confunde al rival.', shape: 'line', range: 5, power: 4, fx: 'beam', color: '#c8c0ff', status: st('confundido', 0.5) }),
    ],
  },
  // ===================== ANTAGONISTAS (nunca se reclutan) =====================
  {
    id: 'hitler', name: 'Adolf Hitler', title: 'El dictador del nazismo', years: '1889-1945', area: 'poder', role: 'atacante', rarity: 'legendario', antagonist: true,
    model: { skin: SK.claro, body: '#6a6650', legs: '#4a4838', accent: '#5a5642', hair: { style: 'sidepart', color: '#2a1e16' }, top: 'suit', accessories: ['brush_mustache'], boots: '#16161c', mouth: 'frown', brow: 'angry', eyeShape: 'sharp' },
    bio: 'Dictador de Alemania entre 1933 y 1945. Con propaganda, odio y violencia llevó al mundo a la Segunda Guerra Mundial, en la que murieron más de 60 millones de personas, y organizó el Holocausto: el asesinato de seis millones de judíos y de millones de personas más. Aparece aquí para recordar a dónde lleva el odio.',
    quote: '—', corrupt: '(Grita consignas vacías. La Entropía no tuvo que corromperlo: ya era desorden.)', freed: 'Lección: la propaganda repite mentiras hasta que parecen verdad. Por eso hay que preguntar, verificar y no odiar en grupo.',
    aura: {},
    abilities: [
      atk('poder', { id: 'propaganda', name: 'Propaganda', description: 'Mentiras repetidas a gritos: confunden.', shape: 'line', range: 6, power: 5, fx: 'beam', color: '#8a2a2a', status: st('confundido', 0.6) }),
      atk('poder', { id: 'guerra_total', name: 'Guerra total', description: 'Destruye todo a su alrededor.', shape: 'area', range: 5, area: 1.4, power: 8, cooldown: 3, fx: 'blast', color: '#5a2a1a' }),
    ],
  },
  {
    id: 'stalin', name: 'Iósif Stalin', title: 'El dictador soviético', years: '1878-1953', area: 'poder', role: 'defensor', rarity: 'legendario', antagonist: true,
    model: { skin: SK.claro, body: '#7a7a6a', legs: '#5a5a4e', accent: '#5a5a4e', hair: { style: 'slick', color: '#4a4a48' }, top: 'turtleneck', accessories: ['walrus'], boots: '#16161c', build: 'broad', mouth: 'serious', brow: 'thick', gear: { main: { shape: 'pipe', color: '#3a2a1e' } } },
    bio: 'Dictador de la Unión Soviética entre los años 1920 y 1953. Gobernó con el terror: purgas, campos de trabajo forzado (el Gulag) y hambrunas que mataron a millones de personas. Aparece aquí para recordar lo que pasa cuando nadie puede decir que no.',
    quote: '—', corrupt: '(Mira en silencio. Detrás de él, nombres borrados de las fotos.)', freed: 'Lección: cuando un solo poder borra a quien piensa distinto, se pierden millones de vidas y de ideas. Por eso importan la libertad de pensar y las instituciones que limitan el poder.',
    aura: {},
    abilities: [
      atk('poder', { id: 'purga', name: 'Purga', description: 'Borra a quien está cerca.', shape: 'around', area: 1.5, power: 7, fx: 'aura', color: '#5a5a5a' }),
      atk('poder', { id: 'gulag', name: 'Gulag', description: 'Encierra en hielo: ralentiza un área.', shape: 'area', range: 5, area: 1.3, power: 6, cooldown: 3, fx: 'blast', color: '#c8d8e8', status: st('ralentizado', 0.7) }),
    ],
  },
];
