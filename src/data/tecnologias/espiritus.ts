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
  {
    id: 'git', tech: 'git', name: 'Git', title: 'El espíritu de las ramas', years: '2005', creator: 'Linus Torvalds',
    area: 'tecnologia', role: 'apoyo', rarity: 'legendario',
    model: { shape: 'drone', skin: '#f8f0e0', body: '#f05033', accent: '#3a3030', eyes: '#ffe0c0', scale: 0.9 },
    bio: 'Programa creado por Linus Torvalds en 2005 para manejar el código de Linux, en unas pocas semanas. Guarda cada versión de un proyecto (commits), deja trabajar en ramas y unirlas después. Hoy lo usa casi todo el mundo que programa; GitHub y GitLab son páginas que guardan repositorios de Git.',
    quote: 'Haz commits chicos y con buenos mensajes. Tu yo del futuro te lo va a agradecer.',
    corrupt: '<<<<<<< HEAD ¡Esta versión! ======= ¡No, esta! >>>>>>> ¡Nadie elige!',
    freed: 'Por fin una sola versión. Gracias por elegir. Ahora el árbol puede crecer: cada rama vuelve al tronco.',
    aura: { def: 2, energy: 2 },
    abilities: [
      atk('tecnologia', { id: 'git_commit_golpe', name: 'git commit -m "golpe"', description: 'Guarda el golpe en el historial y lo suelta.', shape: 'single', range: 4, power: 7, cost: 2, cooldown: 2, fx: 'bolt', color: '#f05033' }),
      atk('tecnologia', { id: 'git_merge_ramas', name: 'git merge', description: 'Une las ramas alrededor en un solo latigazo.', shape: 'around', range: 0, area: 2, power: 6, cost: 3, cooldown: 3, fx: 'aura', color: '#6e5494' }),
      heal({ id: 'git_restore', name: 'git restore', description: 'Vuelve al grupo a su última versión buena: cura.', power: 10, color: '#6fdc8c' }),
      buff({ id: 'git_stash_escudo', name: 'git stash', description: 'Guarda el daño a un lado: el grupo se protege.', color: '#f05033' }, 'protegido'),
    ],
    special: { name: 'git revert HEAD', shout: '¡Eso nunca pasó! ¡Deshecho, con su commit y todo!', color: '#f05033', every: 11, steps: [
      { kind: 'ring', count: 10, power: 4, waves: 2, gap: 0.6 }, { kind: 'rain', at: 1.2, count: 6, power: 5, radius: 3 }] },
    bond: [
      'Un commit es una foto. git add elige qué sale en la foto; git commit la toma. Y el mensaje dice qué cambió.',
      'Las ramas son baratas: crea una para cada cosa que pruebes. Si sale mal, la borras y main ni se entera.',
      'Un conflicto no es un error. Soy yo preguntándote: «estas dos versiones tocaron lo mismo, ¿cuál queda?».',
      'Me escribieron en semanas, en 2005, porque la herramienta que usaban para Linux dejó de ser gratis. A veces las urgencias salen bien.',
      'git revert deshace sin borrar la historia. git reset la reescribe. Si ya lo subiste, revert: los demás te lo agradecerán.',
    ],
  },
];
