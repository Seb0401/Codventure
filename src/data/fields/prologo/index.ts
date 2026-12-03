// Prólogo «La Chispa»: el estudiante viaja en el tiempo desde El Archivo para salvar las primeras ideas antes de que
// la Entropía las borre. Cuatro escenas (la caverna, Grecia, Bagdad y Lovelace), una por archivo; aquí se juntan.
import type { FieldDef } from '../../types';
import { CAVERNA } from './caverna';
import { GRECIA } from './grecia';
import { BAGDAD } from './bagdad';

const SCENES = [CAVERNA, GRECIA, BAGDAD];

export const PROLOGO: FieldDef = {
  id: 'prologo', name: 'La Chispa', subtitle: 'Las primeras ideas, antes de que se borren', color: '#d8703a',
  ui: { accent: '#d8703a', accent2: '#f0d0a0', font: 'Cinzel Decorative' },
  energyName: 'Concentración', coinName: 'Monedas',
  units: SCENES.flatMap((s) => s.units),
  abilities: SCENES.flatMap((s) => s.abilities),
  items: SCENES.flatMap((s) => s.items),
  maps: SCENES.flatMap((s) => s.maps),
  concepts: SCENES.flatMap((s) => s.concepts),
  challenges: SCENES.flatMap((s) => s.challenges),
  celebrities: SCENES.flatMap((s) => s.celebrities),
  landmarks: SCENES.flatMap((s) => s.landmarks),
  quests: SCENES.flatMap((s) => s.quests),
  topics: [{ id: 'la_chispa', name: 'La Chispa' }],
};
