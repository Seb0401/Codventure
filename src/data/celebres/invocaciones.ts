// Invocaciones: el ataque más grande de un eco, en su última fase. Llama a lo que su célebre descubrió o creó (un
// agujero negro, el Sol, la Luna que cae…) y eso aparece enorme sobre la arena (world/invocaciones.ts). Cada una es un
// especial normal: el paso «invocacion» pone lo que se ve y los demás pasos ponen el daño, que se puede esquivar.
// Todos los Legendarios, Épicos y Raros tienen la suya. Las de los antagonistas (Hitler y Stalin) son sobrias: muestran el daño que
// causaron, sin gritos de gloria ni símbolos.
import type { SpecialDef } from '../types';

export const INVOCACIONES: Record<string, SpecialDef> = {
  einstein: { name: 'Agujero negro', shout: 'Ni la luz escapa de aquí.', color: '#c89aff', every: 17, steps: [
    { kind: 'invocacion', visual: 'agujero_negro', duration: 6 },
    { kind: 'pull', at: 0.6, duration: 4, strength: 2.2 },
    { kind: 'zones', at: 1.2, pattern: 'anillos', power: 6, delay: 1.4 },
    { kind: 'ring', at: 4.6, count: 14, power: 5, speed: 5 } ] },
  galileo: { name: 'El Sol al centro', shout: '¡Y sin embargo, se mueve!', color: '#ffb020', every: 17, steps: [
    { kind: 'invocacion', visual: 'sol', duration: 6 },
    { kind: 'beams', at: 0.8, count: 4, power: 5, turn: 0.5, duration: 3.5, len: 8, color: '#ffd23d' },
    { kind: 'rain', at: 1.2, count: 10, power: 5, target: 'arena', radius: 5, spread: 3, color: '#ff8a20', status: [{ id: 'quemado', turns: 2, chance: 0.3 }] } ] },
  newton: { name: 'La Luna que cae', shout: 'La misma fuerza que tira la manzana.', color: '#c8c8e0', every: 17, steps: [
    { kind: 'invocacion', visual: 'luna', duration: 5.5 },
    { kind: 'pull', at: 0.4, duration: 2, strength: 1.4 },
    { kind: 'zones', at: 1.6, pattern: 'ajedrez', power: 7, delay: 1.5 },
    { kind: 'ring', at: 3.2, count: 16, power: 5, waves: 2, gap: 0.5 } ] },
  curie: { name: 'El brillo del radio', shout: 'Brilla en la oscuridad… y quema por dentro.', color: '#6affc8', every: 17, steps: [
    { kind: 'invocacion', visual: 'nube_radio', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'ajedrez', power: 5, color: '#6affc8', status: [{ id: 'corroido', turns: 2, chance: 0.4 }] },
    { kind: 'zones', at: 3, pattern: 'x', power: 6, color: '#eaff60' } ] },
  tesla: { name: 'La torre de Wardenclyffe', shout: '¡Energía para todo el mundo, sin cables!', color: '#bfe8ff', every: 17, steps: [
    { kind: 'invocacion', visual: 'torre_tesla', duration: 6 },
    { kind: 'beams', at: 0.9, count: 5, power: 5, turn: 0.9, duration: 4, len: 7 },
    { kind: 'rain', at: 1.5, count: 7, power: 5, spread: 3, status: [{ id: 'aturdido', turns: 1, chance: 0.25 }] } ] },
  darwin: { name: 'El árbol de la vida', shout: 'De un solo tronco, todas las especies.', color: '#6ad86a', every: 17, steps: [
    { kind: 'invocacion', visual: 'arbol_vida', duration: 6 },
    { kind: 'zones', at: 1, pattern: 'espiral', power: 6, delay: 1.4 },
    { kind: 'zones', at: 3.4, pattern: 'anillos', power: 5 },
    { kind: 'heal', at: 2, amount: 0.04 } ] },
  davinci: { name: 'La máquina voladora', shout: '¡Una vez que hayas volado, mirarás siempre al cielo!', color: '#c8a070', every: 17, steps: [
    { kind: 'invocacion', visual: 'ornitoptero', duration: 6 },
    { kind: 'rain', at: 0.8, count: 14, power: 5, target: 'arena', radius: 6, spread: 4 },
    { kind: 'zones', at: 3.2, pattern: 'lineas', power: 5 } ] },
  lovelace: { name: 'La máquina analítica', shout: 'Podría componer música, no solo sumar.', color: '#c89aff', every: 17, steps: [
    { kind: 'invocacion', visual: 'maquina_analitica', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'lineas', power: 5 },
    { kind: 'zones', at: 2.4, pattern: 'cruz', power: 6 },
    { kind: 'ring', at: 4, count: 10, power: 5 } ] },
  turing: { name: 'La Bombe', shout: 'Cada mañana, Enigma cambiaba. Cada mañana, la descifrábamos.', color: '#ffd23d', every: 17, steps: [
    { kind: 'invocacion', visual: 'bombe', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'x', power: 5 },
    { kind: 'zones', at: 2.2, pattern: 'cruz', power: 5 },
    { kind: 'zones', at: 3.6, pattern: 'ajedrez', power: 5, status: [{ id: 'confundido', turns: 1, chance: 0.4 }] } ] },
  primer_fuego: { name: 'La primera hoguera', shout: 'Desde esta llama, nunca más fue de noche del todo.', color: '#ff7a2a', every: 17, steps: [
    { kind: 'invocacion', visual: 'hoguera', duration: 6 },
    { kind: 'ring', at: 0.8, count: 12, power: 5, waves: 3, gap: 0.7, spin: 0.26 },
    { kind: 'zones', at: 2.6, pattern: 'anillos', power: 5, status: [{ id: 'quemado', turns: 2, chance: 0.35 }] } ] },
  // ----- Segunda tanda: el resto de los Legendarios -----
  mozart: { name: 'La flauta mágica', shout: '¡Que la música hechice a todos!', color: '#ffd86a', every: 17, steps: [
    { kind: 'invocacion', visual: 'flauta_magica', duration: 6 },
    { kind: 'ring', at: 0.8, count: 12, power: 5, waves: 3, gap: 0.6, spin: 0.3 },
    { kind: 'zones', at: 3, pattern: 'espiral', power: 5, status: [{ id: 'confundido', turns: 1, chance: 0.3 }] } ] },
  beethoven: { name: 'La Novena', shout: '¡Abrázense, millones!', color: '#ff8a6a', every: 17, steps: [
    { kind: 'invocacion', visual: 'novena', duration: 6 },
    { kind: 'ring', at: 0.6, count: 10, power: 4, waves: 2, gap: 1 },
    { kind: 'zones', at: 2.8, pattern: 'anillos', power: 4, delay: 1.6 } ] },
  shakespeare: { name: 'El Globo', shout: 'El mundo entero es un escenario.', color: '#e8c070', every: 17, steps: [
    { kind: 'invocacion', visual: 'teatro_globo', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'anillos', power: 5 },
    { kind: 'zones', at: 2.6, pattern: 'cruz', power: 6, status: [{ id: 'confundido', turns: 1, chance: 0.35 }] } ] },
  vangogh: { name: 'La noche estrellada', shout: 'Sueño con pintar, y luego pinto mi sueño.', color: '#5a8aff', every: 17, steps: [
    { kind: 'invocacion', visual: 'noche_estrellada', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'espiral', power: 6, delay: 1.4, color: '#ffd23d' },
    { kind: 'rain', at: 2.4, count: 10, power: 5, target: 'arena', radius: 5, spread: 3, color: '#8ac8ff' } ] },
  miguelangel: { name: 'La creación', shout: 'El genio es paciencia eterna.', color: '#e8d8b0', every: 17, steps: [
    { kind: 'invocacion', visual: 'creacion', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'ajedrez', power: 6, delay: 1.4, color: '#e8d8b0' },
    { kind: 'ring', at: 2.6, count: 10, power: 5, waves: 2, gap: 0.8 } ] },
  hemiunu: { name: 'La Gran Pirámide', shout: 'Dos millones de piedras, y ninguna fuera de lugar.', color: '#e8c040', every: 17, steps: [
    { kind: 'invocacion', visual: 'piramide', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'anillos', power: 6, delay: 1.4, color: '#e8d8a8' },
    { kind: 'rain', at: 2.6, count: 10, power: 5, target: 'arena', radius: 5, spread: 3, color: '#f2ead6' } ] },
  platon: { name: 'Las formas perfectas', shout: 'Lo que ves son sombras. Esto es lo real.', color: '#c8d8ff', every: 17, steps: [
    { kind: 'invocacion', visual: 'solidos', duration: 6 },
    { kind: 'ring', at: 0.8, count: 10, power: 5, waves: 2, gap: 0.8 },
    { kind: 'zones', at: 2.4, pattern: 'x', power: 6 } ] },
  napoleon: { name: 'El Arco de Triunfo', shout: '¡Soldados, la victoria es de los que perseveran!', color: '#d8282e', every: 17, steps: [
    { kind: 'invocacion', visual: 'arco_triunfo', duration: 6 },
    { kind: 'rain', at: 0.8, count: 12, power: 5, target: 'arena', radius: 6, spread: 3, color: '#ffb040' },
    { kind: 'zones', at: 2.8, pattern: 'lineas', power: 6 } ] },
  pachacutec: { name: 'Los andenes del Inca', shout: 'El que transforma la tierra.', color: '#ffc040', every: 17, steps: [
    { kind: 'invocacion', visual: 'andenes', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'anillos', power: 6, delay: 1.4 },
    { kind: 'beams', at: 2.6, count: 4, power: 5, turn: 0.5, duration: 3, len: 8, color: '#ffd23d' } ] },
  gandhi: { name: 'La rueca y la sal', shout: 'Sé el cambio que quieres ver en el mundo.', color: '#f0f0e0', every: 17, steps: [
    { kind: 'invocacion', visual: 'charkha', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'espiral', power: 5, delay: 1.5 },
    { kind: 'ring', at: 3, count: 10, power: 5, waves: 2, gap: 0.8 } ] },
  grau: { name: 'El Huáscar', shout: '¡El Huáscar no se rinde!', color: '#8ad8ff', every: 17, steps: [
    { kind: 'invocacion', visual: 'huascar', duration: 6 },
    { kind: 'beams', at: 0.9, count: 2, power: 6, turn: 0.6, duration: 3.5, len: 9, color: '#ffb040' },
    { kind: 'ring', at: 2.6, count: 14, power: 5, waves: 2, gap: 0.6 } ] },
  tupacamaru: { name: 'El vuelo del cóndor', shout: 'Volveré, y seré millones.', color: '#e8e8e8', every: 17, steps: [
    { kind: 'invocacion', visual: 'condor', duration: 6 },
    { kind: 'rain', at: 0.8, count: 12, power: 5, target: 'arena', radius: 6, spread: 4 },
    { kind: 'zones', at: 3, pattern: 'cruz', power: 6 } ] },
  bolivar: { name: 'La espada del Libertador', shout: '¡Cinco naciones libres!', color: '#ffd23d', every: 17, steps: [
    { kind: 'invocacion', visual: 'espada', duration: 6 },
    { kind: 'zones', at: 0.5, pattern: 'x', power: 6, delay: 1.3 },
    { kind: 'beams', at: 2.2, count: 5, power: 5, turn: 0.7, duration: 3, len: 7, color: '#ffffff' } ] },
  hopper: { name: 'El primer bug', shout: '¡Encontré el problema! Era una polilla.', color: '#c8a0ff', every: 17, steps: [
    { kind: 'invocacion', visual: 'polilla', duration: 6 },
    { kind: 'rain', at: 0.8, count: 12, power: 5, target: 'arena', radius: 6, spread: 4, status: [{ id: 'confundido', turns: 1, chance: 0.3 }] },
    { kind: 'zones', at: 3, pattern: 'ajedrez', power: 5 } ] },
  bernerslee: { name: 'La red', shout: 'Esto es para todos.', color: '#6ac8ff', every: 17, steps: [
    { kind: 'invocacion', visual: 'red_web', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'lineas', power: 5 },
    { kind: 'zones', at: 2.2, pattern: 'cruz', power: 5 },
    { kind: 'ring', at: 3.8, count: 12, power: 5 } ] },
  hamilton: { name: 'Apolo 11', shout: 'Allá arriba no hay segunda oportunidad: el programa no puede fallar.', color: '#ffb040', every: 17, steps: [
    { kind: 'invocacion', visual: 'cohete', duration: 6 },
    { kind: 'zones', at: 1, pattern: 'anillos', power: 6, delay: 1.4, status: [{ id: 'quemado', turns: 2, chance: 0.3 }] },
    { kind: 'rain', at: 2.8, count: 10, power: 5, target: 'arena', radius: 6, spread: 3 } ] },
  oppenheimer: { name: 'El reloj del fin', shout: 'Ahora me he convertido en la muerte.', color: '#8a8a92', every: 17, steps: [
    { kind: 'invocacion', visual: 'reloj_juicio', duration: 6 },
    { kind: 'zones', at: 1, pattern: 'anillos', power: 6, delay: 1.6, color: '#c8c8d0' },
    { kind: 'zones', at: 3.4, pattern: 'x', power: 6, color: '#c8c8d0' } ] },
  gutenberg: { name: 'La imprenta', shout: 'Que las palabras lleguen a todos.', color: '#f4ead0', every: 17, steps: [
    { kind: 'invocacion', visual: 'imprenta', duration: 6 },
    { kind: 'rain', at: 0.8, count: 14, power: 5, target: 'arena', radius: 6, spread: 4, color: '#f4ead0' },
    { kind: 'zones', at: 3, pattern: 'lineas', power: 5 } ] },
  alfarero_rueda: { name: 'La rueda gigante', shout: 'Lo que gira, avanza.', color: '#c8a070', every: 17, steps: [
    { kind: 'invocacion', visual: 'rueda_gigante', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'anillos', power: 6, delay: 1.4 },
    { kind: 'ring', at: 3, count: 12, power: 5, spin: 0.3 } ] },
  escriba_uruk: { name: 'El zigurat', shout: 'Lo que se escribe, no se olvida.', color: '#d8b080', every: 17, steps: [
    { kind: 'invocacion', visual: 'zigurat', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'ajedrez', power: 5 },
    { kind: 'zones', at: 2.6, pattern: 'cruz', power: 6 } ] },
  sembradora: { name: 'La primera cosecha', shout: 'Quien siembra espera; quien espera, come.', color: '#e8c860', every: 17, steps: [
    { kind: 'invocacion', visual: 'trigal', duration: 6 },
    { kind: 'zones', at: 1, pattern: 'espiral', power: 5, delay: 1.5 },
    { kind: 'heal', at: 2, amount: 0.04 },
    { kind: 'zones', at: 3.4, pattern: 'anillos', power: 5 } ] },
  pasteur: { name: 'Los microbios', shout: 'La suerte favorece a la mente preparada.', color: '#9aff8a', every: 17, steps: [
    { kind: 'invocacion', visual: 'microscopio', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'ajedrez', power: 5, color: '#9aff8a', status: [{ id: 'corroido', turns: 2, chance: 0.35 }] },
    { kind: 'rain', at: 2.8, count: 10, power: 5, target: 'arena', radius: 5, spread: 3, color: '#9aff8a' } ] },
  ibn_sina: { name: 'El Canon de medicina', shout: 'Conocer el cuerpo es conocer el remedio.', color: '#6ad8a0', every: 17, steps: [
    { kind: 'invocacion', visual: 'canon_medicina', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'x', power: 5 },
    { kind: 'heal', at: 2, amount: 0.04 },
    { kind: 'zones', at: 3, pattern: 'anillos', power: 5 } ] },
  mansa_musa: { name: 'La lluvia de oro', shout: 'Tanto oro que no alcanzó el mundo para contarlo.', color: '#ffd23d', every: 17, steps: [
    { kind: 'invocacion', visual: 'oro', duration: 6 },
    { kind: 'rain', at: 0.6, count: 16, power: 5, target: 'arena', radius: 6, spread: 4, color: '#ffd23d' },
    { kind: 'zones', at: 3.2, pattern: 'ajedrez', power: 5 } ] },
  zheng_he: { name: 'La flota del tesoro', shout: 'Más allá del horizonte, hay más mundo.', color: '#d8483a', every: 17, steps: [
    { kind: 'invocacion', visual: 'junco', duration: 6 },
    { kind: 'ring', at: 0.8, count: 10, power: 4, waves: 2, gap: 0.9 },
    { kind: 'zones', at: 3, pattern: 'lineas', power: 5, delay: 1.5 } ] },
  owens: { name: 'Cuatro de oro', shout: 'La batalla se gana en la cabeza antes que en la pista.', color: '#ffd23d', every: 17, steps: [
    { kind: 'invocacion', visual: 'medallas', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'anillos', power: 5, delay: 1.2 },
    { kind: 'ring', at: 2.4, count: 12, power: 5, waves: 3, gap: 0.5, spin: 0.4 } ] },
  pele: { name: 'El gol mil', shout: '¡Goool!', color: '#6ad86a', every: 17, steps: [
    { kind: 'invocacion', visual: 'balon', duration: 6 },
    { kind: 'rain', at: 0.8, count: 10, power: 6, target: 'arena', radius: 5, spread: 3, color: '#ffffff' },
    { kind: 'zones', at: 3, pattern: 'cruz', power: 5 } ] },
  hitler: { name: 'Las sombras de la guerra', shout: '(El eco no dice nada. Solo queda la ceniza.)', color: '#5a5a5e', every: 17, steps: [
    { kind: 'invocacion', visual: 'sombras', duration: 6 },
    { kind: 'pull', at: 0.6, duration: 3, strength: 1.2 },
    { kind: 'zones', at: 1.2, pattern: 'anillos', power: 6, delay: 1.5, color: '#8a8a8a' } ] },
  stalin: { name: 'El invierno del miedo', shout: '(El eco no dice nada. Solo cae la nieve.)', color: '#a8b0c0', every: 17, steps: [
    { kind: 'invocacion', visual: 'invierno', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'lineas', power: 5, color: '#c8d0e0', status: [{ id: 'aturdido', turns: 1, chance: 0.25 }] },
    { kind: 'zones', at: 3, pattern: 'ajedrez', power: 5, color: '#c8d0e0' } ] },
  // ----- Tercera tanda: los Épicos (pegan un poco menos) -----
  edison: { name: 'La bombilla', shout: 'No fracasé: encontré diez mil maneras que no funcionan.', color: '#ffd86a', every: 17, steps: [
    { kind: 'invocacion', visual: 'bombilla', duration: 5.5 },
    { kind: 'ring', at: 1.2, count: 10, power: 4, waves: 2, gap: 0.8 },
    { kind: 'zones', at: 3, pattern: 'anillos', power: 4 } ] },
  babbage: { name: 'La máquina diferencial', shout: 'Que las tablas las calcule el vapor.', color: '#c8a040', every: 17, steps: [
    { kind: 'invocacion', visual: 'maquina_diferencias', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'lineas', power: 4 },
    { kind: 'zones', at: 2.6, pattern: 'ajedrez', power: 4 } ] },
  torvalds: { name: 'El pingüino', shout: 'Hablar es fácil. Muéstrame el código.', color: '#ffd23d', every: 17, steps: [
    { kind: 'invocacion', visual: 'pinguino', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'cruz', power: 4 },
    { kind: 'ring', at: 2.6, count: 10, power: 4 } ] },
  jobs: { name: 'El teléfono táctil', shout: 'Un teléfono, un reproductor y una conexión a internet: uno solo.', color: '#8ac8ff', every: 17, steps: [
    { kind: 'invocacion', visual: 'smartphone', duration: 5.5 },
    { kind: 'rain', at: 0.8, count: 10, power: 4, target: 'arena', radius: 5, spread: 3 },
    { kind: 'zones', at: 3, pattern: 'x', power: 4 } ] },
  gates: { name: 'Una computadora en cada escritorio', shout: 'Una computadora en cada escritorio y en cada casa.', color: '#3a8aff', every: 17, steps: [
    { kind: 'invocacion', visual: 'computadora', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'ajedrez', power: 4 },
    { kind: 'rain', at: 2.6, count: 8, power: 4, target: 'arena', radius: 5, spread: 3 } ] },
  ritchie: { name: 'La letra C', shout: 'Hola, mundo.', color: '#6aff8a', every: 17, steps: [
    { kind: 'invocacion', visual: 'letra_c', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'lineas', power: 4, color: '#6aff8a' },
    { kind: 'zones', at: 2.6, pattern: 'cruz', power: 4, color: '#6aff8a' } ] },
  stroustrup: { name: 'C más más', shout: 'Un paso más allá de C.', color: '#5a8aff', every: 17, steps: [
    { kind: 'invocacion', visual: 'plus_plus', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'cruz', power: 4 },
    { kind: 'zones', at: 2.4, pattern: 'x', power: 4 } ] },
  cooper: { name: 'El primer celular', shout: 'Te llamo desde la calle. Sí, desde la calle.', color: '#ff6a5a', every: 17, steps: [
    { kind: 'invocacion', visual: 'celular', duration: 5.5 },
    { kind: 'ring', at: 0.8, count: 10, power: 4, waves: 3, gap: 0.8 },
    { kind: 'zones', at: 3.2, pattern: 'anillos', power: 4 } ] },
  homero: { name: 'La nave de Ulises', shout: 'Háblame, musa, del hombre de muchos caminos.', color: '#8a2a5a', every: 17, steps: [
    { kind: 'invocacion', visual: 'nave_ulises', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'lineas', power: 5 },
    { kind: 'ring', at: 2.6, count: 12, power: 4, waves: 2, gap: 0.9 } ] },
  euclides: { name: 'Los Elementos', shout: 'Lo que había que demostrar.', color: '#2a8a6a', every: 17, steps: [
    { kind: 'invocacion', visual: 'elementos_euclides', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'anillos', power: 5 },
    { kind: 'zones', at: 2.6, pattern: 'x', power: 5 } ] },
  hipocrates: { name: 'El plátano de Cos', shout: 'Donde hay amor al ser humano, hay amor al arte de curar.', color: '#ff8a70', every: 17, steps: [
    { kind: 'invocacion', visual: 'platano_cos', duration: 6 },
    { kind: 'zones', at: 0.8, pattern: 'espiral', power: 5 },
    { kind: 'heal', at: 2.6, amount: 0.05 } ] },
  hipatia: { name: 'El astrolabio', shout: 'Defiende tu derecho a pensar.', color: '#ffd86a', every: 17, steps: [
    { kind: 'invocacion', visual: 'astrolabio', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'anillos', power: 4 },
    { kind: 'ring', at: 2.8, count: 10, power: 4, spin: 0.3 } ] },
  feynman: { name: 'El diagrama', shout: 'Si crees que entiendes la cuántica, no la entiendes.', color: '#ff8ad8', every: 17, steps: [
    { kind: 'invocacion', visual: 'diagrama_feynman', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'x', power: 4 },
    { kind: 'beams', at: 2.4, count: 2, power: 4, turn: 0.6, duration: 2.5, len: 7, color: '#ff8ad8' } ] },
  sagan: { name: 'El punto azul pálido', shout: 'Somos polvo de estrellas.', color: '#6ab8ff', every: 17, steps: [
    { kind: 'invocacion', visual: 'punto_azul', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'espiral', power: 4, delay: 1.5 },
    { kind: 'rain', at: 3, count: 8, power: 4, target: 'arena', radius: 5, spread: 3, color: '#e8d8ff' } ] },
  pitagoras: { name: 'El triángulo', shout: 'Todo es número.', color: '#ffd23d', every: 17, steps: [
    { kind: 'invocacion', visual: 'triangulo', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'cruz', power: 4 },
    { kind: 'zones', at: 2.6, pattern: 'x', power: 4 } ] },
  reiche: { name: 'El colibrí de Nazca', shout: 'Solo se entienden desde el cielo.', color: '#ffc070', every: 17, steps: [
    { kind: 'invocacion', visual: 'colibri_nazca', duration: 5.5 },
    { kind: 'zones', at: 1, pattern: 'lineas', power: 4, delay: 1.5 },
    { kind: 'zones', at: 3.2, pattern: 'espiral', power: 4 } ] },
  ramanujan: { name: 'El infinito', shout: 'Cada número es mi amigo.', color: '#c89aff', every: 17, steps: [
    { kind: 'invocacion', visual: 'infinito', duration: 5.5 },
    { kind: 'ring', at: 0.8, count: 12, power: 4, waves: 2, gap: 0.8, spin: 0.3 },
    { kind: 'zones', at: 3, pattern: 'anillos', power: 4 } ] },
  maathai: { name: 'El cinturón verde', shout: 'Hasta que no cavas un hoyo y plantas un árbol, no has hecho nada.', color: '#6ad86a', every: 17, steps: [
    { kind: 'invocacion', visual: 'bosque', duration: 5.5 },
    { kind: 'zones', at: 1, pattern: 'espiral', power: 4, delay: 1.5 },
    { kind: 'heal', at: 2, amount: 0.04 } ] },
  frida: { name: 'La corona de flores', shout: 'Pies, ¿para qué los quiero si tengo alas para volar?', color: '#ff3a6a', every: 17, steps: [
    { kind: 'invocacion', visual: 'corona_flores', duration: 5.5 },
    { kind: 'rain', at: 0.8, count: 10, power: 4, target: 'arena', radius: 5, spread: 3, color: '#ff6ad8' },
    { kind: 'zones', at: 3, pattern: 'anillos', power: 4 } ] },
  chabuca: { name: 'La flor de la canela', shout: 'Jazmines en el pelo y rosas en la cara.', color: '#ff8a6a', every: 17, steps: [
    { kind: 'invocacion', visual: 'guitarra', duration: 5.5 },
    { kind: 'ring', at: 0.8, count: 10, power: 4, waves: 2, gap: 0.9 },
    { kind: 'zones', at: 3, pattern: 'espiral', power: 4 } ] },
  cervantes: { name: 'Los molinos', shout: '¡Non fuyades, cobardes y viles criaturas!', color: '#c8a070', every: 17, steps: [
    { kind: 'invocacion', visual: 'molinos', duration: 5.5 },
    { kind: 'beams', at: 0.8, count: 4, power: 4, turn: 0.8, duration: 3, len: 7, color: '#c8a070' },
    { kind: 'zones', at: 3.4, pattern: 'x', power: 4 } ] },
  vallejo: { name: 'Los heraldos negros', shout: 'Hay golpes en la vida, tan fuertes… ¡Yo no sé!', color: '#5a5a6a', every: 17, steps: [
    { kind: 'invocacion', visual: 'heraldos', duration: 5.5 },
    { kind: 'rain', at: 0.8, count: 10, power: 4, target: 'arena', radius: 5, spread: 3, color: '#3a3a4a' },
    { kind: 'zones', at: 3, pattern: 'cruz', power: 4 } ] },
  garcilaso: { name: 'El quipu', shout: 'Lo que los nudos guardaron, lo cuento yo.', color: '#e8c040', every: 17, steps: [
    { kind: 'invocacion', visual: 'quipu', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'lineas', power: 4 },
    { kind: 'zones', at: 2.6, pattern: 'ajedrez', power: 4 } ] },
  vargasllosa: { name: 'La máquina de escribir', shout: 'Escribir es una forma de rebelarse.', color: '#d8d0c0', every: 17, steps: [
    { kind: 'invocacion', visual: 'maquina_escribir', duration: 5.5 },
    { kind: 'rain', at: 0.8, count: 10, power: 4, target: 'arena', radius: 5, spread: 3, color: '#f4ead0' },
    { kind: 'zones', at: 3, pattern: 'lineas', power: 4 } ] },
  cleopatra: { name: 'El Faro de Alejandría', shout: 'Alejandría ilumina al mundo.', color: '#ffb040', every: 17, steps: [
    { kind: 'invocacion', visual: 'faro', duration: 5.5 },
    { kind: 'beams', at: 0.8, count: 1, power: 5, turn: 1.2, duration: 4, len: 8, color: '#ffd23d' },
    { kind: 'zones', at: 3, pattern: 'anillos', power: 4 } ] },
  bartolina: { name: 'El viento del Illimani', shout: '¡Volveremos, y seremos más!', color: '#c8e0ff', every: 17, steps: [
    { kind: 'invocacion', visual: 'illimani', duration: 5.5 },
    { kind: 'rain', at: 0.8, count: 10, power: 4, target: 'arena', radius: 5, spread: 3, color: '#8a8a8a' },
    { kind: 'zones', at: 3, pattern: 'lineas', power: 4, color: '#c8e0ff' } ] },
  socrates: { name: 'Las preguntas', shout: 'Solo sé que no sé nada.', color: '#c8d8ff', every: 17, steps: [
    { kind: 'invocacion', visual: 'preguntas', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'ajedrez', power: 4, status: [{ id: 'confundido', turns: 1, chance: 0.3 }] },
    { kind: 'ring', at: 3, count: 8, power: 4 } ] },
  confucio: { name: 'Las tablillas', shout: 'Aprender sin pensar es inútil; pensar sin aprender, peligroso.', color: '#c8b06a', every: 17, steps: [
    { kind: 'invocacion', visual: 'bambu', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'cruz', power: 4 },
    { kind: 'zones', at: 2.6, pattern: 'anillos', power: 4 } ] },
  nezahualcoyotl: { name: 'El acueducto', shout: 'Amo el canto del cenzontle.', color: '#6ac8ff', every: 17, steps: [
    { kind: 'invocacion', visual: 'acueducto', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'lineas', power: 4, color: '#6ac8ff' },
    { kind: 'heal', at: 2, amount: 0.03 },
    { kind: 'zones', at: 3, pattern: 'espiral', power: 4 } ] },
  earhart: { name: 'El Electra', shout: 'Lo más difícil es decidirse a actuar.', color: '#ff6a5a', every: 17, steps: [
    { kind: 'invocacion', visual: 'avion', duration: 5.5 },
    { kind: 'rain', at: 0.8, count: 10, power: 4, target: 'arena', radius: 5, spread: 4 },
    { kind: 'zones', at: 3, pattern: 'anillos', power: 4 } ] },
  amundsen: { name: 'El Polo Sur', shout: 'La victoria espera al que lo tiene todo en orden.', color: '#c8e0ff', every: 17, steps: [
    { kind: 'invocacion', visual: 'polo', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'ajedrez', power: 4, color: '#c8e0ff', status: [{ id: 'aturdido', turns: 1, chance: 0.2 }] },
    { kind: 'ring', at: 3, count: 10, power: 4 } ] },
  rumi: { name: 'El giro', shout: 'Lo que buscas te está buscando.', color: '#ffd86a', every: 17, steps: [
    { kind: 'invocacion', visual: 'derviche', duration: 5.5 },
    { kind: 'ring', at: 0.6, count: 12, power: 4, waves: 3, gap: 0.8, spin: 0.4 },
    { kind: 'zones', at: 3.2, pattern: 'espiral', power: 4 } ] },
  hildegarda: { name: 'La visión', shout: 'Soy una pluma en el aliento de Dios.', color: '#c89aff', every: 17, steps: [
    { kind: 'invocacion', visual: 'mandala', duration: 5.5 },
    { kind: 'zones', at: 0.8, pattern: 'anillos', power: 4 },
    { kind: 'heal', at: 2, amount: 0.03 },
    { kind: 'ring', at: 3, count: 10, power: 4 } ] },
  // ----- Cuarta tanda: los Raros -----
  paulet: { name: 'El motor de Paulet', shout: 'Antes que nadie, el fuego líquido.', color: '#6ac8ff', every: 17, steps: [
    { kind: 'invocacion', visual: 'motor_paulet', duration: 5 },
    { kind: 'zones', at: 0.8, pattern: 'anillos', power: 4, delay: 1.4, status: [{ id: 'quemado', turns: 1, chance: 0.25 }] },
    { kind: 'ring', at: 2.8, count: 8, power: 4 } ] },
  antunez: { name: 'El Cañón del Pato', shout: 'El agua que cae puede encender un país.', color: '#8ad8ff', every: 17, steps: [
    { kind: 'invocacion', visual: 'turbina', duration: 5 },
    { kind: 'zones', at: 0.8, pattern: 'lineas', power: 4, color: '#8ad8ff' },
    { kind: 'beams', at: 2.4, count: 2, power: 4, turn: 0.6, duration: 2.5, len: 6, color: '#ffd23d' } ] },
  franklin: { name: 'La Fotografía 51', shout: 'La ciencia y la vida diaria no se pueden separar.', color: '#6ac8ff', every: 17, steps: [
    { kind: 'invocacion', visual: 'foto51', duration: 5 },
    { kind: 'zones', at: 0.8, pattern: 'x', power: 4 },
    { kind: 'zones', at: 2.6, pattern: 'espiral', power: 4 } ] },
  lamarr: { name: 'El salto de frecuencia', shout: 'Que la señal salte, y nadie la podrá atrapar.', color: '#ff8ad8', every: 17, steps: [
    { kind: 'invocacion', visual: 'salto_frecuencia', duration: 5 },
    { kind: 'zones', at: 0.8, pattern: 'lineas', power: 4 },
    { kind: 'zones', at: 2, pattern: 'ajedrez', power: 4 },
    { kind: 'zones', at: 3.2, pattern: 'cruz', power: 4 } ] },
  mendel: { name: 'Los guisantes', shout: 'Tres amarillas por cada verde.', color: '#6ad86a', every: 17, steps: [
    { kind: 'invocacion', visual: 'guisantes', duration: 5 },
    { kind: 'zones', at: 0.8, pattern: 'ajedrez', power: 4 },
    { kind: 'heal', at: 2, amount: 0.03 } ] },
  tello: { name: 'Las cabezas clavas', shout: 'Chavín es la raíz.', color: '#c8b08a', every: 17, steps: [
    { kind: 'invocacion', visual: 'cabezas_clavas', duration: 5 },
    { kind: 'zones', at: 1, pattern: 'anillos', power: 4, delay: 1.4 },
    { kind: 'ring', at: 3, count: 7, power: 4 } ] },
  carrion: { name: 'Las titiras', shout: 'Aún no he muerto, amigo mío; ahora les toca a ustedes terminar la obra.', color: '#ff8a6a', every: 17, steps: [
    { kind: 'invocacion', visual: 'titiras', duration: 5 },
    { kind: 'rain', at: 0.8, count: 8, power: 4, target: 'arena', radius: 5, spread: 3, color: '#c8b08a' },
    { kind: 'zones', at: 3, pattern: 'x', power: 4 } ] },
};

/** El especial con invocación para la última fase de un eco (el de su célebre). */
export const invocacionDe = (celebre: string) => INVOCACIONES[celebre];
