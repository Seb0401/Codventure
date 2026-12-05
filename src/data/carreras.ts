// Carreras de la ULS = razas del protagonista. Cada una da un rasgo de base; la especialización (la clase de
// data/classes.ts) se elige más adelante. Por ahora solo Ingeniería de Software tiene contenido: las demás se ven en
// la pantalla de inicio como «próximamente».
import type { CareerDef } from './types';

export const CAREERS: CareerDef[] = [
  { id: 'software', area: 'tecnologia', name: 'Ingeniería de Software', available: true, color: '#5ec8ff',
    trait: { name: 'Depurador nato', text: 'Encuentra el error antes que nadie: +1 de ataque y +1 de concentración.', bonus: { atk: 1, energy: 1 } },
    look: { emblem: '#5ec8ff' } },
  { id: 'industrial', area: 'tecnologia', name: 'Ingeniería Industrial', available: false, color: '#ffb347',
    trait: { name: 'Optimizar procesos', text: 'Hace lo mismo en menos pasos: +1 de velocidad y +1 de concentración.', bonus: { spd: 1, energy: 1 } } },
  { id: 'empresarial', area: 'economia', name: 'Ingeniería Empresarial', available: false, color: '#6fdc8c',
    trait: { name: 'Plan de negocios', text: 'Todo tiene un plan B: +1 de ataque y +1 de defensa.', bonus: { atk: 1, def: 1 } } },
  { id: 'arquitectura', area: 'arte', name: 'Arquitectura y Urbanismo', available: false, color: '#e8c070',
    trait: { name: 'Cimientos sólidos', text: 'Lo que construye no se cae: +6 de vida.', bonus: { hp: 6 } } },
  { id: 'derecho', area: 'poder', name: 'Derecho', available: false, color: '#c23c5a',
    trait: { name: '¡Objeción!', text: 'Siempre tiene un argumento en contra: +2 de defensa.', bonus: { def: 2 } } },
  { id: 'administracion', area: 'economia', name: 'Administración y Negocios Internacionales', available: false, color: '#3ec88a',
    trait: { name: 'Balance general', text: 'Nunca gasta de más: +2 de concentración.', bonus: { energy: 2 } } },
  { id: 'psicologia', area: 'ciencia', name: 'Psicología', available: false, color: '#b07aff',
    trait: { name: 'Escucha activa', text: 'Entiende al rival antes de que ataque: +4 de vida y +1 de velocidad.', bonus: { hp: 4, spd: 1 } } },
  { id: 'relaciones', area: 'exploracion', name: 'Relaciones Internacionales', available: false, color: '#5e8aff',
    trait: { name: 'Diplomacia', text: 'Evita peleas que no valen la pena: +1 de defensa y +1 de velocidad.', bonus: { def: 1, spd: 1 } } },
];

export const careerById = new Map(CAREERS.map((c) => [c.id, c]));
