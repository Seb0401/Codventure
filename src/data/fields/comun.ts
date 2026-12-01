// Lo común a todos los campos: el protagonista, el golpe básico y las primeras habilidades.
// El protagonista empieza solo con el golpe: la Custodia le enseña la Secuencia y el resto llega subiendo de nivel.
import type { AbilityDef, FieldDef, UnitDef } from '../types';

const abilities: AbilityDef[] = [
  { id: 'golpe', name: 'Golpe', field: 'comun', description: 'Un golpe sencillo a una casilla de distancia.', element: 'fisico', kind: 'attack', shape: 'single', range: 1, power: 4, cost: 0, cooldown: 0, fx: 'slash' },
  { id: 'secuencia', name: 'Secuencia', field: 'comun', description: 'Tres golpes en orden. Si sigues el orden en el QTE, pegan todos.', element: 'logica', kind: 'attack', shape: 'single', range: 1, power: 3, hits: 3, cost: 2, cooldown: 1, fx: 'slash', qte: 'combo', color: '#5ec8ff', concept: 'secuencia' },
  { id: 'idea_brillante', name: 'Idea brillante', field: 'comun', description: 'Una idea que estalla en un área pequeña.', element: 'ingenio', kind: 'attack', shape: 'area', range: 3, area: 1, power: 7, cost: 3, cooldown: 2, fx: 'blast', qte: 'punteria' },
  { id: 'repaso', name: 'Repaso', field: 'comun', description: 'Repasar lo aprendido: recupera vida y queda protegido un turno.', element: 'ingenio', kind: 'heal', shape: 'self', range: 0, power: 10, cost: 2, cooldown: 2, fx: 'heal', color: '#6fdc8c', status: [{ id: 'protegido', turns: 2, value: 4, target: 'self' }] },
  { id: 'apunte', name: 'Apunte', field: 'comun', description: 'Le pasa sus apuntes a un aliado: lo cura un poco.', element: 'ingenio', kind: 'heal', shape: 'ally', range: 3, power: 8, cost: 2, cooldown: 1, fx: 'heal', color: '#6fdc8c' },
  { id: 'subrayado', name: 'Subrayado', field: 'comun', description: 'Marca lo importante: un aliado gana ataque por dos turnos.', element: 'logica', kind: 'buff', shape: 'ally', range: 3, power: 0, cost: 2, cooldown: 2, fx: 'aura', color: '#ffb347', status: [{ id: 'potenciado', turns: 2, value: 4 }] },
];

const units: UnitDef[] = [
  {
    id: 'yo', name: 'Estudiante', title: 'Aprendiz del Archivo', field: 'comun',
    model: { skin: '#e8b48a', body: '#3a5a8a', legs: '#2a2a38', accent: '#e8c070', hair: { style: 'messy', color: '#2a1a12' }, top: 'jacket', accessories: ['backpack'], mouth: 'smile' },
    stats: { hp: 42, atk: 8, def: 4, mov: 4, spd: 7, energy: 6 },
    growth: { hp: 5, atk: 1.4, def: 0.8, spd: 0.3 },
    element: 'logica', basic: 'golpe', abilities: [],
    learns: [{ level: 2, ability: 'idea_brillante' }, { level: 3, ability: 'repaso' }],
    bio: 'Tú. Llegaste al Archivo con más preguntas que respuestas.',
  },
];

export const COMUN: FieldDef = {
  id: 'comun', name: 'Común', subtitle: '', color: '#c8b89a',
  ui: { accent: '#b8893a', accent2: '#e8d8b0' },
  energyName: 'Concentración', coinName: 'Monedas',
  units, abilities, items: [], maps: [],
};
