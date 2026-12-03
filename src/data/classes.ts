// Clases del personaje, en doble sentido: de RPG y de POO. Una subclase hereda de su `parent` (stats y habilidades)
// y suma lo suyo. Se usan desde la etapa 5 (POO); aquí queda el árbol para que el modelo exista desde ya.
import type { ClassDef, Rarity } from './types';

export const CLASSES: ClassDef[] = [
  { id: 'estudiante', name: 'Estudiante', description: 'La clase base de todos: aprende de cualquier campo.' },
  { id: 'programador', name: 'Programador', parent: 'estudiante', description: 'Piensa en pasos, datos y estructuras.', bonus: { atk: 1 } },
  { id: 'backend', name: 'Backend', parent: 'programador', description: 'Sostiene lo que no se ve: resiste y protege.', bonus: { def: 2 } },
  { id: 'frontend', name: 'Frontend', parent: 'programador', description: 'Lo que se ve y se toca: rápido y vistoso.', bonus: { spd: 2 } },
  { id: 'datos', name: 'Datos', parent: 'programador', description: 'Encuentra patrones: golpes certeros.', bonus: { atk: 2 } },
  { id: 'ia', name: 'IA', parent: 'programador', description: 'Aprende del rival mientras pelea.', bonus: { energy: 2 } },
  { id: 'cientifico', name: 'Científico', parent: 'estudiante', description: 'Hipótesis, experimento y conclusión.' },
  { id: 'artista', name: 'Artista', parent: 'estudiante', description: 'Crea lo que no existía.' },
  { id: 'historiador', name: 'Historiador', parent: 'estudiante', description: 'Aprende del pasado para no repetirlo.' },
  { id: 'filosofo', name: 'Filósofo', parent: 'estudiante', description: 'Duda de todo, incluso de la duda.' },
];

/** Cadena de herencia de una clase, de la raíz a ella. */
export function classChain(id: string): ClassDef[] {
  const out: ClassDef[] = [];
  let c = CLASSES.find((x) => x.id === id);
  while (c) { out.unshift(c); c = c.parent ? CLASSES.find((x) => x.id === c!.parent) : undefined; }
  return out;
}

export const RARITIES: { id: Rarity; name: string; color: string }[] = [
  { id: 'comun', name: 'Común', color: '#c8c0b0' },
  { id: 'poco_comun', name: 'Poco común', color: '#6fdc8c' },
  { id: 'raro', name: 'Raro', color: '#5ec8ff' },
  { id: 'epico', name: 'Épico', color: '#b07aff' },
  { id: 'legendario', name: 'Legendario', color: '#ffb347' },
  { id: 'historico', name: 'Histórico', color: '#e8c070' },
  { id: 'mito', name: 'Mito', color: '#ff6ad5' },
];
