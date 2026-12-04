// Ataques especiales y fases de los ecos de los célebres. Cada jefe tiene un especial propio (nombre, grito, colores y
// patrón) armado con las piezas de SpecialStep. Los grandes (Legendarios, Mitos y antagonistas) además tienen fases que
// los cambian: transformación (otro aspecto), armadura (solo la rompen ciertas formas) o arena peligrosa.
import type { BossPhase, SpecialDef } from '../types';

export interface EcoExtra { special: SpecialDef; phases?: BossPhase[] }

const dark = (light: string) => ({ sky: '#140c1e', fog: '#24142e', light });

export const ECO_EXTRA: Record<string, EcoExtra> = {
  // ===================== MITO (3 fases) =====================
  einstein: {
    special: { name: 'Relatividad general', shout: '¡El espacio-tiempo se curva!', color: '#9fd8ff', every: 11, steps: [
      { kind: 'slow', duration: 3 }, { kind: 'pull', at: 0.2, duration: 2.2, strength: 1.6 }, { kind: 'zones', at: 0.6, pattern: 'anillos', power: 8 } ] },
    phases: [
      { atHp: 0.66, name: 'Dilatación del tiempo', text: 'El eco se rodea de relojes derretidos: el suelo se agrieta en el tiempo.', arena: dark('#9fd8ff'),
      model: { aura: '#9fd8ff', eyes: '#9fd8ff', accessories: ['walrus', 'halo'] },
        hazard: { name: 'Grietas en el tiempo', every: 4, count: 3, power: 6, color: '#9fd8ff', status: [{ id: 'ralentizado', turns: 1, chance: 0.6 }] } },
      { atHp: 0.33, name: 'E = mc² total', text: 'Se vuelve pura energía.', arena: dark('#ffe680'), haste: 1.2,
        model: { aura: '#ffe680', eyes: '#ffe680', body: '#e8d890', accent: '#fff4b0' },
        special: { name: 'Fisión en cadena', shout: '¡Un gramo de masa, todo el mundo de energía!', color: '#ffe680', every: 10, steps: [
          { kind: 'ring', count: 16, power: 6, waves: 3, gap: 0.6, spin: 0.2 }, { kind: 'zones', at: 1.2, pattern: 'espiral', power: 9 } ] } },
    ],
  },
  newton: {
    special: { name: 'Lluvia de manzanas', shout: '¡Todo lo que sube, baja!', color: '#d83a2a', every: 10, steps: [
      { kind: 'rain', count: 10, power: 7, radius: 4, spread: 2 }, { kind: 'pull', at: 0.4, duration: 1.4, strength: 1.4 } ] },
    phases: [
      { atHp: 0.66, name: 'Leyes del movimiento', text: 'Un prisma le rodea: su luz se parte en siete colores.', arena: dark('#c8c0ff'),
        model: { accent: '#ff6ad5', aura: '#c8c0ff', pattern: { kind: 'fade', colors: ['#3a2a28', '#8a5aff'] } },
        special: { name: 'Prisma de Newton', shout: '¡La luz blanca son todos los colores!', color: '#ff6ad5', every: 10, steps: [{ kind: 'beams', count: 7, power: 5, turn: 0.7, duration: 3 }] } },
      { atHp: 0.33, name: 'Gravitación universal', text: 'El suelo pesa: todo cae hacia él.', arena: dark('#8a7aff'),
      model: { aura: '#8a7aff', eyes: '#8a7aff', accessories: ['cravat', 'wheel'], scale: 1.15 },
        hazard: { name: 'Manzanas del cielo', every: 3.5, count: 3, power: 6, color: '#d83a2a' } },
    ],
  },
  davinci: {
    special: { name: 'Taller de inventos', shout: '¡Dibujo, luego existe!', color: '#c8a070', every: 11, steps: [
      { kind: 'clones', count: 3, duration: 7 }, { kind: 'rain', at: 0.5, count: 6, power: 6, target: 'arena', radius: 5 } ] },
    phases: [
      { atHp: 0.66, name: 'El tanque de madera', text: 'Arma su carro de guerra: una armadura de tablas.', arena: dark('#c8a070'),
        model: { top: 'armor', gear: { shoulders: '#8a5a32', chest: '#a87a4a', bracers: '#8a5a32' } }, guard: { points: 4, breakBy: ['estallido', 'rayo'] } },
      { atHp: 0.33, name: 'La máquina voladora', text: 'Le salen alas de lona: ahora ataca desde el aire.', arena: dark('#e8d8b0'), haste: 1.25,
        model: { accessories: ['long_beard', 'beret', 'wings'], accessoryColor: '#e8d8b0' },
        special: { name: 'Ornitóptero', shout: '¡El hombre volará!', color: '#e8d8b0', every: 9, steps: [{ kind: 'charge', times: 3, power: 8 }, { kind: 'rain', at: 3.6, count: 8, power: 6, spread: 1.5 }] } },
    ],
  },
  // ===================== LEGENDARIO (2 fases) =====================
  curie: {
    special: { name: 'Lluvia radiactiva', shout: '¡Todo brilla en la oscuridad!', color: '#5aff8a', every: 10, steps: [
      { kind: 'rain', count: 8, power: 6, radius: 4, status: [{ id: 'corroido', turns: 2, chance: 0.7 }] }, { kind: 'zones', at: 0.8, pattern: 'ajedrez', power: 4, color: '#5aff8a' } ] },
    phases: [{ atHp: 0.5, name: 'Radio y polonio', text: 'Brilla en verde: el aire mismo quema.', arena: dark('#5aff8a'), model: { top: 'labcoat', body: '#e8f0e8', accent: '#1e1e24', aura: '#5aff8a', eyes: '#5aff8a', gear: { main: { shape: 'flask', color: '#5aff8a' }, off: { shape: 'flask', color: '#9affb0' } } },
      hazard: { name: 'Aire radiactivo', every: 4, count: 3, power: 5, color: '#5aff8a', status: [{ id: 'corroido', turns: 2, chance: 0.6 }] } }],
  },
  darwin: {
    special: { name: 'El árbol de la vida', shout: '¡Solo sobrevive quien se adapta!', color: '#a8c070', every: 12, steps: [
      { kind: 'summon', ids: ['revoltijo'] }, { kind: 'zones', at: 0.4, pattern: 'lineas', power: 6 }, { kind: 'heal', at: 1.4, amount: 0.05 } ] },
    phases: [{ atHp: 0.5, name: 'Selección natural', text: 'Se adapta: le crece un caparazón como el de las tortugas de Galápagos.', arena: dark('#a8c070'),
      model: { top: 'armor', gear: { chest: '#6a7a3a', shoulders: '#5a6a2a', helm: '#6a7a3a' }, eyes: '#a8c070' }, guard: { points: 4, breakBy: ['proyectil', 'onda'] } }],
  },
  galileo: {
    special: { name: 'Mensajero de las estrellas', shout: '¡Miren las lunas de Júpiter!', color: '#ffe680', every: 10, steps: [
      { kind: 'beams', count: 3, power: 5, len: 8, turn: 0.6, duration: 3 }, { kind: 'rain', at: 1, count: 4, power: 4, target: 'arena' } ] },
    phases: [{ atHp: 0.5, name: 'Eppur si muove', text: 'El suelo gira alrededor del sol.', arena: dark('#ffe680'),
      model: { aura: '#ffd23d', eyes: '#ffd23d', accessories: ['full_beard', 'wheel'] }, haste: 1.2,
      special: { name: 'Órbitas', shout: '¡Y sin embargo, se mueve!', color: '#ffd23d', every: 9, steps: [{ kind: 'ring', count: 10, power: 4, waves: 3, gap: 0.6, spin: 0.31 }] } }],
  },
  tesla: {
    special: { name: 'Tormenta de Tesla', shout: '¡Que caigan rayos!', color: '#9fd8ff', every: 9, steps: [
      { kind: 'rain', count: 7, power: 5, radius: 4, spread: 1.6, status: [{ id: 'aturdido', turns: 1, chance: 0.2 }] }, { kind: 'ring', at: 1, count: 8, power: 4, speed: 5 } ] },
    phases: [
      { atHp: 0.5, name: 'Armadura de bobinas', text: 'Se envuelve en bobinas de cobre: la electricidad le hace de escudo.', arena: dark('#5ec8ff'),
        model: { top: 'armor', accessories: ['mustache', 'goggles'], accessoryColor: '#c8783a', gear: { shoulders: '#c8783a', chest: '#5a5a62', bracers: '#c8783a', helm: '#5a5a62' }, aura: '#9fd8ff', eyes: '#9fd8ff' },
        guard: { points: 4, breakBy: ['proyectil', 'estallido'] },
        hazard: { name: 'Suelo electrificado', every: 4.5, count: 3, power: 5, color: '#9fd8ff', status: [{ id: 'aturdido', turns: 1, chance: 0.3 }] },
        special: { name: 'Rayo de la muerte', shout: '¡Mil millones de voltios!', color: '#5ec8ff', every: 9, steps: [{ kind: 'beams', count: 2, power: 6, len: 8, turn: 1.1, duration: 3 }, { kind: 'zones', at: 1.5, pattern: 'x', power: 6 }] } },
    ],
  },
  oppenheimer: {
    special: { name: 'Trinity', shout: 'Ahora me he convertido en la muerte…', color: '#ffb347', every: 13, steps: [
      { kind: 'pull', duration: 1.5, strength: 1.5 }, { kind: 'zones', at: 0.3, pattern: 'anillos', power: 11, delay: 1.8 } ] },
    phases: [{ atHp: 0.5, name: 'La nube', text: 'Cae ceniza: el cielo se oscurece.', arena: { sky: '#2a1a10', fog: '#3a2414', light: '#ffb347' },
      model: { top: 'labcoat', body: '#d8d0b0', accent: '#5a564e', accessories: ['goggles', 'facemask'], accessoryColor: '#5a5a42', aura: '#ffb347' },
      hazard: { name: 'Lluvia de ceniza', every: 3, count: 4, power: 5, color: '#a89878' } }],
  },
  turing: {
    special: { name: 'La bomba de Bletchley', shout: 'Descifrando… ¡patrón encontrado!', color: '#5aff8a', every: 11, steps: [
      { kind: 'clones', count: 2, duration: 6 }, { kind: 'zones', at: 0.4, pattern: 'ajedrez', power: 7 } ] },
    phases: [{ atHp: 0.5, name: 'La máquina universal', text: 'Se vuelve parte de su máquina: cintas y ruedas lo rodean.', arena: dark('#5aff8a'),
      model: { top: 'armor', gear: { shoulders: '#3a3a42', chest: '#5a5a62', helm: '#3a3a42' }, accessories: ['visor'], eyes: '#5aff8a', aura: '#5aff8a' }, guard: { points: 4, breakBy: ['rayo', 'estallido'] } }],
  },
  lovelace: {
    special: { name: 'Nota G', shout: 'Bucle: repetir hasta Bernoulli…', color: '#e8c070', every: 10, steps: [
      { kind: 'ring', count: 8, power: 5, waves: 5, gap: 0.4, spin: 0.39 } ] },
    phases: [{ atHp: 0.5, name: 'El telar analítico', text: 'Tarjetas perforadas giran a su alrededor.', arena: dark('#e8c070'),
      model: { aura: '#e8c070', accent: '#c23cff', legs: '#4a2a7a', accessories: ['earrings', 'wheel'], gear: { main: { shape: 'scroll', color: '#e8dcb8' }, off: { shape: 'gear', color: '#e8c070' } } },
      special: { name: 'Tarjetas perforadas', shout: 'La máquina teje patrones algebraicos…', color: '#e8c070', every: 9, steps: [{ kind: 'zones', pattern: 'lineas', power: 7 }, { kind: 'zones', at: 1.4, pattern: 'cruz', power: 7 }] } }],
  },
  mozart: {
    special: { name: 'Réquiem en re menor', shout: '¡Fortissimo!', color: '#c8a0ff', every: 10, steps: [
      { kind: 'ring', count: 12, power: 5, waves: 3, gap: 0.7, spin: 0.5, speed: 4 }, { kind: 'slow', at: 0.5, duration: 1.5 } ] },
    phases: [{ atHp: 0.5, name: 'La flauta mágica', text: 'Su música hace bailar el suelo.', arena: dark('#c8a0ff'),
      model: { body: '#e8c040', accent: '#3ec88a', accessories: ['cravat', 'wings'], accessoryColor: '#3ec88a', aura: '#c8a0ff' }, haste: 1.25,
      hazard: { name: 'Notas que caen', every: 3, count: 3, power: 5, color: '#c8a0ff' } }],
  },
  napoleon: {
    special: { name: 'Austerlitz', shout: '¡Soldados, el sol de Austerlitz!', color: '#c8a040', every: 10, steps: [
      { kind: 'charge', times: 2, power: 8 }, { kind: 'rain', at: 2.8, count: 6, power: 7, target: 'arena', radius: 5, color: '#5a5a62' } ] },
    phases: [{ atHp: 0.5, name: 'La Grande Armée', text: 'Se pone la coraza de general y llama a su guardia.', arena: dark('#c8a040'),
      model: { top: 'robe', body: '#f4f0e8', accent: '#e8c040', cape: '#a8302a', accessories: ['laurel', 'medal'], gear: { main: { shape: 'staff', color: '#e8c040' } } }, guard: { points: 4, breakBy: ['onda', 'estallido'] },
      special: { name: 'Guardia imperial', shout: '¡La guardia muere, pero no se rinde!', color: '#2a3a7a', every: 11, steps: [{ kind: 'clones', count: 3, duration: 7 }, { kind: 'charge', at: 0.5, times: 2, power: 8 }] } }],
  },
  pachacutec: {
    special: { name: 'Pachacuti', shout: '¡La tierra da la vuelta!', color: '#c8a050', every: 10, steps: [
      { kind: 'zones', pattern: 'cruz', power: 7, status: [{ id: 'ralentizado', turns: 1, chance: 0.5 }] }, { kind: 'zones', at: 1.4, pattern: 'x', power: 7 } ] },
    phases: [{ atHp: 0.5, name: 'Andenes de piedra', text: 'Levanta muros de piedra como en Sacsayhuamán.', arena: dark('#c8a050'),
      model: { top: 'armor', gear: { chest: '#e8c040', shoulders: '#c23c3a', helm: '#e8c040' } }, guard: { points: 5, breakBy: ['estallido', 'rafaga'] },
      hazard: { name: 'Piedras que caen', every: 3.5, count: 3, power: 6, color: '#a89878' } }],
  },
  gandhi: {
    special: { name: 'Satyagraha', shout: 'La fuerza de la verdad no necesita armas.', color: '#f0ece0', every: 11, steps: [
      { kind: 'shield', points: 3, breakBy: ['onda', 'rayo'] }, { kind: 'zones', at: 0.4, pattern: 'lineas', power: 4, status: [{ id: 'ralentizado', turns: 2, chance: 0.9 }] } ] },
    phases: [{ atHp: 0.5, name: 'La marcha', text: 'Avanza sin detenerse, y miles lo siguen.', arena: dark('#f0ece0'),
      model: { aura: '#f0ece0', eyes: '#fff4c8', accessories: ['glasses', 'halo'] },
      special: { name: 'Marcha de la Sal', shout: 'Paso a paso, hasta el mar.', color: '#f0ece0', every: 10, steps: [{ kind: 'charge', times: 3, power: 5 }, { kind: 'heal', at: 4, amount: 0.04 }] } }],
  },
  // ===================== ÉPICO y RARO (solo especial) =====================
  edison: { special: { name: 'Diez mil intentos', shout: '¡No fracasé!', color: '#ffe680', every: 9, steps: [{ kind: 'rain', count: 12, power: 5, spread: 2.4, radius: 4.5 }] } },
  babbage: { special: { name: 'Máquina diferencial', shout: 'Engranaje… tras engranaje…', color: '#c8a050', every: 10, steps: [{ kind: 'shield', points: 3, breakBy: ['estallido', 'onda'] }, { kind: 'beams', at: 0.3, count: 2, power: 6, turn: 0.8, duration: 3 }] } },
  hipatia: { special: { name: 'Las cónicas', shout: 'Elipse, parábola, hipérbola…', color: '#5e8aff', every: 9, steps: [{ kind: 'zones', pattern: 'anillos', power: 6 }, { kind: 'ring', at: 1.2, count: 10, power: 4 }] } },
  frida: { special: { name: 'Las dos Fridas', shout: 'Me pinto a mí misma… dos veces.', color: '#e86ab0', every: 10, steps: [{ kind: 'clones', count: 2, duration: 7 }, { kind: 'rain', at: 0.6, count: 6, power: 5, color: '#e86ab0' }] } },
  chabuca: { special: { name: 'La flor de la canela', shout: 'Déjame que te cuente…', color: '#e8a030', every: 10, steps: [{ kind: 'ring', count: 9, power: 4, waves: 3, gap: 0.8, spin: 0.35, speed: 3.6 }, { kind: 'heal', at: 1.6, amount: 0.04 }] } },
  cleopatra: { special: { name: 'Corte del Nilo', shout: '¡Que suba el río!', color: '#3ec88a', every: 10, steps: [{ kind: 'zones', pattern: 'lineas', power: 6, color: '#3a8aa8' }, { kind: 'summon', at: 1, ids: ['falacia'] }] } },
  socrates: { special: { name: 'La mayéutica', shout: '¿Y por qué? ¿Y por qué? ¿Y por qué?', color: '#b07aff', every: 10, steps: [{ kind: 'slow', duration: 2 }, { kind: 'ring', at: 0.2, count: 6, power: 5, waves: 4, gap: 0.5, spin: 0.5 }] } },
  confucio: { special: { name: 'El justo medio', shout: 'Ni más, ni menos.', color: '#e8c040', every: 11, steps: [{ kind: 'zones', pattern: 'cruz', power: 6 }, { kind: 'heal', at: 1.4, amount: 0.05 }] } },
  earhart: { special: { name: 'Cruce del Atlántico', shout: '¡Despegue!', color: '#e8a030', every: 9, steps: [{ kind: 'charge', times: 3, power: 7 }] } },
  amundsen: { special: { name: 'Ventisca polar', shout: 'El frío no perdona a los que no se preparan.', color: '#d8f0ff', every: 10, steps: [{ kind: 'slow', duration: 2.4 }, { kind: 'rain', at: 0.3, count: 9, power: 5, radius: 5, color: '#d8f0ff' }] } },
  paulet: { special: { name: 'Avión torpedo', shout: '¡Cuenta regresiva: tres, dos, uno!', color: '#e8a030', every: 10, steps: [{ kind: 'rain', count: 5, power: 7, radius: 3, size: 1.2 }] } },
  antunez: { special: { name: 'Cañón del Pato', shout: '¡Que corra el agua y la luz!', color: '#5ec8ff', every: 10, steps: [{ kind: 'zones', pattern: 'lineas', power: 5 }] } },
  franklin: { special: { name: 'Doble hélice', shout: 'Foto 51…', color: '#9fc8ff', every: 10, steps: [{ kind: 'beams', count: 2, power: 5, turn: 1.2, duration: 2.5 }] } },
  lamarr: { special: { name: 'Salto de frecuencia', shout: 'Cambio de canal…', color: '#c8c0ff', every: 10, steps: [{ kind: 'clones', count: 2, duration: 6 }, { kind: 'ring', at: 0.5, count: 8, power: 4 }] } },
  // ===================== ANTAGONISTAS (lección) =====================
  hitler: {
    special: { name: 'Propaganda', shout: '(Gritos que repiten la misma mentira)', color: '#8a2a2a', every: 10, steps: [
      { kind: 'clones', count: 4, duration: 7 }, { kind: 'slow', at: 0.3, duration: 1.5 } ] },
    phases: [{ atHp: 0.5, name: 'Guerra total', text: 'Todo arde a su alrededor: así terminó lo que empezó.', arena: { sky: '#1a0808', fog: '#2a0e0a', light: '#ff6a3a' },
      hazard: { name: 'Bombardeo', every: 3, count: 4, power: 6, color: '#ff6a3a' },
      special: { name: 'La caída', shout: '(El eco se desmorona, como su régimen)', color: '#ff6a3a', every: 10, steps: [{ kind: 'rain', count: 10, power: 6, target: 'arena', radius: 5 }] } }],
  },
  stalin: {
    special: { name: 'Purga', shout: '(Nombres que desaparecen de las fotos)', color: '#8a8a8a', every: 10, steps: [
      { kind: 'zones', pattern: 'ajedrez', power: 7, color: '#8a8a8a' }, { kind: 'summon', at: 1.2, ids: ['polvo_olvido'] } ] },
    phases: [{ atHp: 0.5, name: 'El invierno del Gulag', text: 'El frío y el miedo lo cubren todo.', arena: { sky: '#0e141c', fog: '#1a2430', light: '#c8d8e8' },
      hazard: { name: 'Hielo', every: 3.5, count: 4, power: 5, color: '#c8d8e8', status: [{ id: 'ralentizado', turns: 2, chance: 0.7 }] } }],
  },
};
