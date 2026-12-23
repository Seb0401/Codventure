// Literatura: el quinto campo cultural (modo Historia). Viajes a donde nacieron los grandes relatos y poemas (Homero
// en Quíos, hacia 750 a. C.…), una época por archivo; aquí se juntan. Se entra por una luz color vino del Archivo, en el
// rincón del noreste del vestíbulo. Shakespeare y Cervantes siguen en Arte, donde se construyeron primero. Cada época:
// un mapa, su célebre que enseña, retos, un minijuego propio y el eco del célebre como jefe. Al vencerlo, queda libre.
import type { FieldDef } from '../../types';
import { HOMERO } from './homero';

const EPOCAS = [HOMERO];

export const LITERATURA: FieldDef = {
  id: 'literatura', name: 'Literatura', subtitle: 'Los relatos y los poemas, donde nacieron', color: '#9a3a6a',
  ui: { accent: '#b84a7a', accent2: '#f4d8e4', font: 'Lora' },
  energyName: 'Voz', coinName: 'Monedas',
  units: EPOCAS.flatMap((s) => s.units),
  abilities: EPOCAS.flatMap((s) => s.abilities),
  items: EPOCAS.flatMap((s) => s.items),
  maps: EPOCAS.flatMap((s) => s.maps),
  concepts: EPOCAS.flatMap((s) => s.concepts),
  challenges: EPOCAS.flatMap((s) => s.challenges),
  celebrities: EPOCAS.flatMap((s) => s.celebrities),
  landmarks: EPOCAS.flatMap((s) => s.landmarks),
  quests: EPOCAS.flatMap((s) => s.quests),
  topics: [{ id: 'homero', name: 'Homero, hacia 750 a. C.' }],
};
