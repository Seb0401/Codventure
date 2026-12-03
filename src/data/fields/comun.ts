// Lo común a todos los campos: el protagonista, el golpe básico y las primeras habilidades.
// El protagonista empieza solo con el golpe (y la esquiva). La Custodia le enseña su primera carta, la terminal de
// práctica le da «¿Y si…?» y el resto llega subiendo de nivel: así se aprende de a poco. Nombres con chiste del campo.
import type { AbilityDef, FieldDef, UnitDef } from '../types';
import { UPGRADES } from '../mejoras';

const abilities: AbilityDef[] = [
  { id: 'golpe', name: 'Golpe', field: 'comun', description: 'Un golpe sencillo a una casilla de distancia.', element: 'fisico', kind: 'attack', shape: 'single', range: 1, power: 4, cost: 0, cooldown: 0, fx: 'slash' },
  { id: 'chispa', name: '¿Y si…?', icon: 'interrogacion', field: 'comun', description: 'Una pregunta lanzada con fuerza: un proyectil a distancia. Toca los puntos débiles para afinarla.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 4, cost: 1, cooldown: 0, fx: 'bolt', qte: 'blancos', color: '#ffb347' },
  { id: 'empujon', name: 'Ctrl+Espacio', icon: 'teclas', field: 'comun', description: 'Abre espacio a la fuerza: una onda alrededor que aparta a todos. Carga y suelta a tiempo para que empuje más.', element: 'fisico', kind: 'attack', shape: 'around', range: 0, area: 1, power: 3, cost: 2, cooldown: 1, fx: 'blast', qte: 'cargar', color: '#e8c070' },
  { id: 'secuencia', name: 'Paso a Paso a Paso', icon: 'pasos', field: 'comun', description: 'Tres golpes en orden. Sigue el orden de los pasos en el QTE y pegan con todo.', element: 'logica', kind: 'attack', shape: 'single', range: 1, power: 3, hits: 3, cost: 2, cooldown: 1, fx: 'slash', qte: 'concepto', color: '#5ec8ff', concept: 'secuencia' },
  { id: 'idea_brillante', name: '¡Eureka.exe!', icon: 'ingenio', field: 'comun', description: 'Una idea que estalla en un área pequeña.', element: 'ingenio', kind: 'attack', shape: 'area', range: 3, area: 1, power: 7, cost: 3, cooldown: 2, fx: 'blast', qte: 'trazar', qteFigura: 'zigzag', color: '#ffd23d' },
  { id: 'repaso', name: 'Ctrl+Z', icon: 'deshacer', field: 'comun', description: 'Deshace un poco el daño: recupera vida y te protege un instante. Recuerda el orden en el minijuego y cura más.', element: 'ingenio', kind: 'heal', shape: 'self', range: 0, power: 10, cost: 2, cooldown: 2, fx: 'heal', qte: 'memoria', color: '#6fdc8c', status: [{ id: 'protegido', turns: 2, value: 4, target: 'self' }] },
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
    learns: [{ level: 2, ability: 'empujon' }, { level: 3, ability: 'idea_brillante' }, { level: 4, ability: 'repaso' }],
    bio: 'Tú. Llegaste al Archivo con más preguntas que respuestas.',
  },
];

export const COMUN: FieldDef = {
  id: 'comun', name: 'Común', subtitle: '', color: '#c8b89a',
  ui: { accent: '#b8893a', accent2: '#e8d8b0' },
  energyName: 'Concentración', coinName: 'Monedas',
  units, abilities, items: [], maps: [], upgrades: UPGRADES,
};
