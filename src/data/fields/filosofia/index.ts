// Filosofía: el octavo campo cultural (modo Historia). Viajes a donde se aprendió a preguntar (Sócrates en Atenas, hacia
// 420 a. C.…), una época por archivo; aquí se juntan. Se entra por una luz verde oliva del Archivo, en el jardín entre
// los dos caminos del vestíbulo. Aristóteles y su lógica siguen en el prólogo (La Chispa: Grecia). Cada época: un mapa,
// su célebre que enseña, retos, un minijuego propio y el eco del célebre como jefe. Al vencerlo, queda libre.
import type { FieldDef } from '../../types';
import { SOCRATES } from './socrates';

const EPOCAS = [SOCRATES];

export const FILOSOFIA: FieldDef = {
  id: 'filosofia', name: 'Filosofía', subtitle: 'Preguntar bien, y dudar de lo que uno ya sabía', color: '#8a9a3a',
  ui: { accent: '#b8c850', accent2: '#f2f4d4', font: 'Cinzel' },
  energyName: 'Asombro', coinName: 'Dracmas',
  units: EPOCAS.flatMap((s) => s.units),
  abilities: EPOCAS.flatMap((s) => s.abilities),
  items: EPOCAS.flatMap((s) => s.items),
  maps: EPOCAS.flatMap((s) => s.maps),
  concepts: EPOCAS.flatMap((s) => s.concepts),
  challenges: EPOCAS.flatMap((s) => s.challenges),
  celebrities: EPOCAS.flatMap((s) => s.celebrities),
  landmarks: EPOCAS.flatMap((s) => s.landmarks),
  quests: EPOCAS.flatMap((s) => s.quests),
  topics: [{ id: 'socrates', name: 'Sócrates, hacia 420 a. C.' }],
};
