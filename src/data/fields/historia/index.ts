// Historia: el tercer campo cultural (modo Historia). Viajes a los momentos en que una sociedad se transformó
// (Pachacútec en el Cusco, hacia 1450; Hemiunu en Giza, hacia 2560 a. C.; Gutenberg en Maguncia, hacia 1450; Cleopatra en Alejandría, 48 a. C.; Nezahualcóyotl en Tenochtitlan, hacia 1450; Túpac Amaru II en Tinta, 1780; Miguel Grau en Arica, 1879…), una época por archivo; aquí se juntan. Se entra por una luz del Archivo que se
// abre después del prólogo, junto con las de Ciencia y Arte. Cada época: un mapa, su célebre que enseña, retos, un
// minijuego propio y el eco del célebre como jefe, que se transforma en su obra hecha monstruo. Al vencerlo, queda libre.
import type { FieldDef } from '../../types';
import { PACHACUTEC } from './pachacutec';
import { HEMIUNU } from './giza';
import { GUTENBERG } from './gutenberg';
import { CLEOPATRA } from './cleopatra';
import { NEZAHUALCOYOTL } from './nezahualcoyotl';
import { TUPACAMARU } from './tupacamaru';
import { GRAU } from './grau';

const EPOCAS = [PACHACUTEC, HEMIUNU, GUTENBERG, CLEOPATRA, NEZAHUALCOYOTL, TUPACAMARU, GRAU];

export const HISTORIA: FieldDef = {
  id: 'historia', name: 'Historia', subtitle: 'Los pueblos y sus obras, donde ocurrieron', color: '#c8302a',
  ui: { accent: '#c8302a', accent2: '#f0d8b8', font: 'Lora' },
  energyName: 'Memoria', coinName: 'Monedas',
  units: EPOCAS.flatMap((s) => s.units),
  abilities: EPOCAS.flatMap((s) => s.abilities),
  items: EPOCAS.flatMap((s) => s.items),
  maps: EPOCAS.flatMap((s) => s.maps),
  concepts: EPOCAS.flatMap((s) => s.concepts),
  challenges: EPOCAS.flatMap((s) => s.challenges),
  celebrities: EPOCAS.flatMap((s) => s.celebrities),
  landmarks: EPOCAS.flatMap((s) => s.landmarks),
  quests: EPOCAS.flatMap((s) => s.quests),
  topics: [{ id: 'pachacutec', name: 'Pachacútec, hacia 1450' }, { id: 'hemiunu', name: 'Hemiunu, hacia 2560 a. C.' }, { id: 'gutenberg', name: 'Gutenberg, hacia 1450' }, { id: 'cleopatra', name: 'Cleopatra, 48 a. C.' }, { id: 'nezahualcoyotl', name: 'Nezahualcóyotl, hacia 1450' }, { id: 'tupacamaru', name: 'Túpac Amaru II, 1780' }, { id: 'grau', name: 'Miguel Grau, 1879' }],
};
