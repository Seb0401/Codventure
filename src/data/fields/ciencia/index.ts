// Ciencia: el primer campo cultural (modo Historia). Viajes a las épocas en que nacieron las grandes ideas de la
// ciencia (Newton en 1666, Curie en 1898, Darwin en 1835, Tesla en 1899, Einstein en 1905, Galileo en 1609, Antúnez de Mayolo en 1913, Mendel en 1865, Pasteur en 1885, Tello en 1919, Hipatia hacia el año 400…), una época por archivo; aquí se juntan. Se entra por una
// luz del Archivo que se abre después del prólogo. Cada época: un mapa, su célebre que enseña, retos, un minijuego
// propio y el eco del célebre como jefe, que se transforma en el monstruo de su concepto. Al vencerlo, queda libre.
import type { FieldDef } from '../../types';
import { NEWTON } from './newton';
import { CURIE } from './curie';
import { DARWIN } from './darwin';
import { TESLA } from './tesla';
import { EINSTEIN } from './einstein';
import { GALILEO } from './galileo';
import { ANTUNEZ } from './antunez';
import { MENDEL } from './mendel';
import { PASTEUR } from './pasteur';
import { TELLO } from './tello';
import { HIPATIA } from './hipatia';

// Las épocas se juegan en cualquier orden (todas con enemigos de nivel 3-4 y el jefe en el 5)
const EPOCAS = [NEWTON, CURIE, DARWIN, TESLA, EINSTEIN, GALILEO, ANTUNEZ, MENDEL, PASTEUR, TELLO, HIPATIA];

export const CIENCIA: FieldDef = {
  id: 'ciencia', name: 'Ciencia', subtitle: 'Las leyes de la naturaleza, donde nacieron', color: '#4a9ad8',
  ui: { accent: '#4a9ad8', accent2: '#c8e4f8', font: 'Lora' },
  energyName: 'Curiosidad', coinName: 'Monedas',
  units: EPOCAS.flatMap((s) => s.units),
  abilities: EPOCAS.flatMap((s) => s.abilities),
  items: EPOCAS.flatMap((s) => s.items),
  maps: EPOCAS.flatMap((s) => s.maps),
  concepts: EPOCAS.flatMap((s) => s.concepts),
  challenges: EPOCAS.flatMap((s) => s.challenges),
  celebrities: EPOCAS.flatMap((s) => s.celebrities),
  landmarks: EPOCAS.flatMap((s) => s.landmarks),
  quests: EPOCAS.flatMap((s) => s.quests),
  topics: [{ id: 'newton', name: 'Newton, 1666' }, { id: 'curie', name: 'Curie, 1898' }, { id: 'darwin', name: 'Darwin, 1835' }, { id: 'tesla', name: 'Tesla, 1899' }, { id: 'einstein', name: 'Einstein, 1905' }, { id: 'galileo', name: 'Galileo, 1609' }, { id: 'antunez', name: 'Antúnez de Mayolo, 1913' }, { id: 'mendel', name: 'Mendel, 1865' }, { id: 'pasteur', name: 'Pasteur, 1885' }, { id: 'tello', name: 'Tello, 1919' }, { id: 'hipatia', name: 'Hipatia, hacia 400' }],
};
