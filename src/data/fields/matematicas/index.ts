// Matemáticas: el sexto campo cultural (modo Historia). Viajes a donde nacieron las ideas de los números y las figuras
// (Euclides en Alejandría, hacia 300 a. C.…), una época por archivo; aquí se juntan. Se entra por una luz verde
// malaquita del Archivo, en el lado este del vestíbulo, arriba del estanque. Al-Juarismi sigue en el prólogo de Bagdad
// e Hipatia en Ciencia, donde se construyeron primero. Cada época: un mapa, su célebre que enseña, retos, un minijuego
// propio y el eco del célebre como jefe. Al vencerlo, queda libre.
import type { FieldDef } from '../../types';
import { EUCLIDES } from './euclides';

const EPOCAS = [EUCLIDES];

export const MATEMATICAS: FieldDef = {
  id: 'matematicas', name: 'Matemáticas', subtitle: 'Los números y las figuras, donde nacieron', color: '#2a8a6a',
  ui: { accent: '#3aa880', accent2: '#d8f0e4', font: 'Cinzel' },
  energyName: 'Razón', coinName: 'Monedas',
  units: EPOCAS.flatMap((s) => s.units),
  abilities: EPOCAS.flatMap((s) => s.abilities),
  items: EPOCAS.flatMap((s) => s.items),
  maps: EPOCAS.flatMap((s) => s.maps),
  concepts: EPOCAS.flatMap((s) => s.concepts),
  challenges: EPOCAS.flatMap((s) => s.challenges),
  celebrities: EPOCAS.flatMap((s) => s.celebrities),
  landmarks: EPOCAS.flatMap((s) => s.landmarks),
  quests: EPOCAS.flatMap((s) => s.quests),
  topics: [{ id: 'euclides', name: 'Euclides, hacia 300 a. C.' }],
};
