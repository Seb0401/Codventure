// Invocaciones: el ataque más grande de un eco, en su última fase. Llama a lo que su célebre descubrió o creó (un
// agujero negro, el Sol, la Luna que cae…) y eso aparece enorme sobre la arena (world/invocaciones.ts). Cada una es un
// especial normal: el paso «invocacion» pone lo que se ve y los demás pasos ponen el daño, que se puede esquivar.
// Por ahora, los diez más icónicos; el resto de los ecos usa sus especiales de siempre.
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
};

/** El especial con invocación para la última fase de un eco (el de su célebre). */
export const invocacionDe = (celebre: string) => INVOCACIONES[celebre];
