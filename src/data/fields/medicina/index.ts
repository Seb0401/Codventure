// Medicina: el séptimo campo cultural (modo Historia). Viajes a donde se aprendió a cuidar a los enfermos (Hipócrates en
// Cos, hacia 400 a. C.…), una época por archivo; aquí se juntan. Se entra por una luz color coral del Archivo, en el
// lado oeste del vestíbulo. Pasteur sigue en Ciencia, donde se construyó primero. Cada época: un mapa, su célebre que
// enseña, retos, un minijuego propio y el eco del célebre como jefe. Al vencerlo, queda libre.
import type { FieldDef } from '../../types';
import { HIPOCRATES } from './hipocrates';

const EPOCAS = [HIPOCRATES];

export const MEDICINA: FieldDef = {
  id: 'medicina', name: 'Medicina', subtitle: 'Cuidar a los enfermos, y aprender cómo', color: '#e0705a',
  ui: { accent: '#f08a70', accent2: '#fce0d4', font: 'Cinzel' },
  energyName: 'Aliento', coinName: 'Monedas',
  units: EPOCAS.flatMap((s) => s.units),
  abilities: EPOCAS.flatMap((s) => s.abilities),
  items: EPOCAS.flatMap((s) => s.items),
  maps: EPOCAS.flatMap((s) => s.maps),
  concepts: EPOCAS.flatMap((s) => s.concepts),
  challenges: EPOCAS.flatMap((s) => s.challenges),
  celebrities: EPOCAS.flatMap((s) => s.celebrities),
  landmarks: EPOCAS.flatMap((s) => s.landmarks),
  quests: EPOCAS.flatMap((s) => s.quests),
  topics: [{ id: 'hipocrates', name: 'Hipócrates, hacia 400 a. C.' }],
};
