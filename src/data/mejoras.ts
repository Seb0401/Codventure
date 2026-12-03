// Mejoras permanentes que se compran en las tiendas, por niveles. Son de todos los campos (van en el campo común).
import type { UpgradeDef } from './types';

export const UPGRADES: UpgradeDef[] = [
  { id: 'm_vida', name: 'Resistencia', description: 'Dormir bien y comer mejor: más vida.', stats: { hp: 6 }, max: 5, cost: 40, growth: 1.55 },
  { id: 'm_fuerza', name: 'Práctica', description: 'Cada ejercicio hecho pega más fuerte.', stats: { atk: 1 }, max: 5, cost: 55, growth: 1.6 },
  { id: 'm_defensa', name: 'Paciencia', description: 'Los errores ya no te tumban tan fácil.', stats: { def: 1 }, max: 5, cost: 50, growth: 1.6 },
  { id: 'm_concentracion', name: 'Concentración', description: 'Más cartas seguidas antes de cansarte.', stats: { energy: 1 }, max: 3, cost: 80, growth: 1.8 },
  { id: 'm_critico', name: 'Ojo para el detalle', description: 'Encuentras el punto débil más seguido.', perks: { crit: 0.03 }, max: 3, cost: 90, growth: 1.7 },
  { id: 'm_botin', name: 'Buen ahorro', description: 'Sacas más monedas de cada pelea.', perks: { coins: 0.1 }, max: 3, cost: 60, growth: 1.7 },
  { id: 'm_equipo', name: 'Entrenar juntos', description: 'Tu célebre se vuelve más fuerte.', perks: { allyPower: 0.05 }, max: 4, cost: 70, growth: 1.6 },
  { id: 'm_sintonia', name: 'Sintonía', description: 'La barra del ataque combinado se llena antes.', perks: { sync: 0.15 }, max: 3, cost: 90, growth: 1.7 },
];
