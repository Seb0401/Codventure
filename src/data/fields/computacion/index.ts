// Computación: el cuarto campo cultural (modo Historia). Viajes a donde nacieron las ideas de las máquinas que calculan
// y de los programas (Ada Lovelace en Londres, 1843…), una época por archivo; aquí se juntan. Se entra por una luz
// índigo del Archivo, en el rincón del noroeste, junto al estante de Lovelace. Es aparte de Programación, que es la
// carrera del modo Universidad: aquí se cuenta la historia y las ideas, allá se programa. Cada época: un mapa, su
// célebre que enseña, retos, un minijuego propio y el eco del célebre como jefe. Al vencerlo, queda libre.
import type { FieldDef } from '../../types';
import { LOVELACE } from './lovelace';

const EPOCAS = [LOVELACE];

export const COMPUTACION: FieldDef = {
  id: 'computacion', name: 'Computación', subtitle: 'Las máquinas que calculan, donde nacieron', color: '#5a5ad8',
  ui: { accent: '#6a6ae8', accent2: '#dcdcff', font: 'JetBrains Mono' },
  energyName: 'Vapor', coinName: 'Monedas',
  units: EPOCAS.flatMap((s) => s.units),
  abilities: EPOCAS.flatMap((s) => s.abilities),
  items: EPOCAS.flatMap((s) => s.items),
  maps: EPOCAS.flatMap((s) => s.maps),
  concepts: EPOCAS.flatMap((s) => s.concepts),
  challenges: EPOCAS.flatMap((s) => s.challenges),
  celebrities: EPOCAS.flatMap((s) => s.celebrities),
  landmarks: EPOCAS.flatMap((s) => s.landmarks),
  quests: EPOCAS.flatMap((s) => s.quests),
  topics: [{ id: 'lovelace', name: 'Lovelace, 1843' }],
};
