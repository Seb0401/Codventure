// Arte: el segundo campo cultural (modo Historia). Viajes a donde nacieron las grandes obras y las ideas del arte
// (Van Gogh en Arlés, 1888, Beethoven en Viena, 1808; Frida Kahlo en Coyoacán, 1938…), una época por archivo; aquí se juntan. Se entra por una luz del Archivo que se abre
// después del prólogo, junto con las de Ciencia. Cada época: un mapa, su célebre que enseña, retos, un minijuego
// propio y el eco del célebre como jefe, que se transforma en su obra hecha monstruo. Al vencerlo, queda libre.
import type { FieldDef } from '../../types';
import { VANGOGH } from './vangogh';
import { LEONARDO } from './leonardo';
import { MIGUELANGEL } from './miguelangel';
import { BEETHOVEN } from './beethoven';
import { SHAKESPEARE } from './shakespeare';
import { CERVANTES } from './cervantes';
import { MOZART } from './mozart';
import { FRIDA } from './frida';

const EPOCAS = [VANGOGH, LEONARDO, MIGUELANGEL, BEETHOVEN, SHAKESPEARE, CERVANTES, MOZART, FRIDA];

export const ARTE: FieldDef = {
  id: 'arte', name: 'Arte', subtitle: 'Los colores y las formas, donde nacieron', color: '#e8a030',
  ui: { accent: '#e8a030', accent2: '#f8e4b8', font: 'Lora' },
  energyName: 'Inspiración', coinName: 'Monedas',
  units: EPOCAS.flatMap((s) => s.units),
  abilities: EPOCAS.flatMap((s) => s.abilities),
  items: EPOCAS.flatMap((s) => s.items),
  maps: EPOCAS.flatMap((s) => s.maps),
  concepts: EPOCAS.flatMap((s) => s.concepts),
  challenges: EPOCAS.flatMap((s) => s.challenges),
  celebrities: EPOCAS.flatMap((s) => s.celebrities),
  landmarks: EPOCAS.flatMap((s) => s.landmarks),
  quests: EPOCAS.flatMap((s) => s.quests),
  topics: [{ id: 'vangogh', name: 'Van Gogh, 1888' }, { id: 'leonardo', name: 'Leonardo, 1503' }, { id: 'miguelangel', name: 'Miguel Ángel, 1508' }, { id: 'beethoven', name: 'Beethoven, 1808' }, { id: 'shakespeare', name: 'Shakespeare, 1599' }, { id: 'cervantes', name: 'Cervantes, 1605' }, { id: 'mozart', name: 'Mozart, 1787' }, { id: 'frida', name: 'Frida Kahlo, 1938' }],
};
