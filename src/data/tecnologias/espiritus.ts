// Espíritus de las tecnologías: se reclutan y suben como un célebre, pero no salen en la invocación ni en la Sala
// de los Ecos. Cada uno vive en su propia zona (un campo chico: data/fields/<tecnología>) y se libera venciendo al
// jefe de esa zona. Su vínculo es la **maestría** (Novato → Maestro): sube peleando juntos y acertando sus retos.
import { atk, buff, heal, type CelebSpec } from '../celebres/roster';

export interface TechSpec extends CelebSpec {
  /** Campo de la tecnología (su zona, sus conceptos y sus retos). */
  tech: string;
  /** Quién la creó (para la Enciclopedia y las charlas). */
  creator: string;
}

/** Nombres de los niveles de maestría (0..5). */
export const MASTERY = ['Novato', 'Aprendiz', 'Competente', 'Avanzado', 'Experto', 'Maestro'];

export const TECHS: TechSpec[] = [
  {
    id: 'python', tech: 'python', name: 'Python', title: 'El espíritu serpiente', years: '1991', creator: 'Guido van Rossum',
    area: 'tecnologia', role: 'tirador', rarity: 'legendario',
    model: { shape: 'serpent', skin: '#ffd43b', body: '#3776ab', accent: '#ffd43b', eyes: '#ffe680', scale: 0.9 },
    bio: 'Lenguaje creado por Guido van Rossum y publicado en 1991. Le puso el nombre por el grupo cómico Monty Python, no por la serpiente. Se lee casi como español: la sangría (los espacios al inicio) marca los bloques, sin llaves. Hoy se usa para enseñar, para datos, ciencia e inteligencia artificial.',
    quote: 'Lo simple es mejor que lo complicado. Y lo legible cuenta.',
    corrupt: 'Hablo en Python 2. print sin paréntesis, divisiones que cortan… ¡Nadie me actualizó!',
    freed: 'Gracias. Ya hablo Python 3. Te enseño lo que sé: empieza con print("Hola") y no le temas a los espacios.',
    aura: { atk: 2, energy: 2 },
    abilities: [
      atk('tecnologia', { id: 'py_lambda', name: 'lambda x: x * 2', description: 'Una función de una línea que sale disparada y duplica el golpe.', shape: 'single', range: 5, power: 7, cost: 2, cooldown: 2, fx: 'bolt', color: '#ffd43b' }),
      atk('tecnologia', { id: 'py_comprension', name: '[x for x in enemigos]', description: 'Lista por comprensión: un golpe para cada enemigo de alrededor.', shape: 'around', range: 0, area: 2, power: 6, cost: 3, cooldown: 3, fx: 'aura', color: '#3776ab' }),
      heal({ id: 'py_pip_install', name: 'pip install curita', description: 'Instala lo que hace falta: cura al grupo.', power: 9, color: '#6fdc8c' }),
      buff({ id: 'py_import_antigravity', name: 'import antigravity', description: 'Un import y todo se vuelve liviano: el grupo pega más fuerte.', color: '#ffd43b' }, 'potenciado'),
    ],
    special: { name: 'import this', shout: 'Lo bonito es mejor que lo feo. ¡Lo explícito, mejor que lo implícito!', color: '#3776ab', every: 11, steps: [
      { kind: 'ring', count: 10, power: 4, waves: 2, gap: 0.6 }, { kind: 'rain', at: 1.2, count: 6, power: 5, radius: 3 }] },
    bond: [
      'En Python no hay llaves: los bloques se marcan con espacios. Cuatro por nivel, siempre los mismos. Si mezclas, me enredo.',
      'Una lista guarda varias cosas en orden: notas = [15, 18, 12]. Se cuenta desde 0, igual que en C++.',
      'Los diccionarios guardan pares llave: valor. edades = {"Ada": 36}. Pides edades["Ada"] y te da 36.',
      'def define una función. Si no pones return, devuelve None, que es «nada». Muchos de mis bugs vienen de ahí.',
      'Guido decía que el código se lee muchas más veces de las que se escribe. Escríbelo para el que viene después.',
    ],
  },
];
