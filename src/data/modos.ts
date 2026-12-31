// Los dos modos del juego. Cada uno es casi un juego aparte (y en el futuro podría separarse en dos):
//  - Universidad: la ULS, sus cursos de programación y las tecnologías. Se invoca en la computadora vieja del
//    laboratorio, solo a célebres de la computación y las matemáticas.
//  - Historia: el Archivo, el prólogo (la caverna, Grecia, Bagdad) y las épocas de los campos culturales (Ciencia, Arte, Historia, Computación, Literatura, Matemáticas, Medicina, Filosofía…).
//    Se invoca en la Sala de los Ecos, a todos los célebres.
// Cada modo tiene su propia partida guardada; no se comparte nada entre ellos. Para separarlos en dos juegos, basta
// quedarse con los campos de `fields` y su `start`.
import type { DialogueLine, Rarity } from './types';

export type ModoId = 'universidad' | 'historia';

export interface ModoDef {
  id: ModoId;
  name: string;
  subtitle: string;
  /** Llave del guardado (la Universidad conserva la de siempre, así las partidas viejas siguen). */
  saveKey: string;
  /** Campos que le pertenecen (lo demás no se alcanza desde este modo). 'comun' va en los dos. */
  fields: string[];
  start: { field: string; zone: string; pos: [number, number] };
  /** Lo que se cuenta al empezar una partida nueva. */
  intro: DialogueLine[];
  /** Campo cuyos colores lleva la pantalla del título al elegirlo. */
  ui: string;
  summon: {
    title: string;
    /** Célebres que pueden salir (null = todos). */
    pool: string[] | null;
    /** Cuándo se abre cada rareza (si falta, siempre). */
    unlock: Partial<Record<Rarity, { flag: string; text: string }>>;
  };
}

export const MODOS: ModoDef[] = [
  {
    id: 'universidad', name: 'Universidad', subtitle: 'La ULS: tus cursos de programación, ciclo por ciclo',
    saveKey: 'codventure.save.v1', fields: ['comun', 'programacion', 'python', 'git', 'web', 'java'],
    start: { field: 'programacion', zone: 'campus', pos: [46, 53] },
    intro: [
      { who: 'narrador', text: 'Primer día de clases en la ULS. Arequipa amanece con sol, como siempre, y el sillar de la fachada brilla.' },
      { who: 'narrador', text: 'Tu primera clase es Introducción a la Programación. La flecha dorada te muestra el camino.' },
    ],
    ui: 'programacion',
    summon: {
      title: 'La computadora vieja',
      pool: ['turing', 'lovelace', 'babbage', 'hopper', 'bernerslee', 'torvalds', 'hamilton', 'ritchie', 'stroustrup', 'lamarr', 'paulet', 'jobs', 'gates', 'cooper', 'pitagoras', 'hipatia', 'ramanujan', 'euclides'],
      unlock: {
        epico: { flag: 'primer_examen', text: 'cuando apruebes tu primer examen final' },
        legendario: { flag: 'aprobado_lp1', text: 'cuando apruebes Lenguaje de Programación I' },
      },
    },
  },
  {
    id: 'historia', name: 'Historia', subtitle: 'El Archivo: viaja a donde nacieron las ideas y libera a los célebres',
    saveKey: 'codventure.historia.v1', fields: ['comun', 'archivo', 'prologo', 'ciencia', 'arte', 'historia', 'computacion', 'literatura', 'matematicas', 'medicina', 'filosofia'],
    start: { field: 'archivo', zone: 'vestibulo', pos: [11, 14] },
    intro: [
      { who: 'narrador', text: 'Es tarde y sigues estudiando. La pantalla de tu computadora parpadea, se llena de una luz dorada… y te traga.' },
      { who: 'narrador', text: 'Despiertas entre estantes infinitos. Alguien te espera en el atrio. La flecha dorada te muestra el camino.' },
    ],
    ui: 'archivo',
    summon: {
      title: 'Ecos del Archivo',
      pool: null,
      unlock: {
        epico: { flag: 'escena_caverna', text: 'cuando salves la caverna' },
        legendario: { flag: 'escena_grecia', text: 'cuando salves Grecia' },
        mito: { flag: 'escena_bagdad', text: 'cuando salves Bagdad' },
      },
    },
  },
];

export const modoById = new Map(MODOS.map((m) => [m.id, m]));
export const getModo = (id: ModoId | undefined) => modoById.get(id ?? 'universidad')!;
