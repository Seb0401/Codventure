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
  },  // Los tres hermanos de la Web: viven en la misma zona (data/fields/web) y cada uno sube con los retos de su lenguaje
  {
    id: 'html', tech: 'web', name: 'HTML', title: 'La estructura', years: '1991', creator: 'Tim Berners-Lee',
    area: 'tecnologia', role: 'defensor', rarity: 'legendario',
    model: { shape: 'giant', skin: '#f8d8c8', body: '#e34f26', legs: '#3a2a2a', accent: '#f8f0e8', top: 'armor', build: 'broad', hair: { style: 'flat', color: '#3a2a2a' }, accessories: ['shoulderpads'], accessoryColor: '#f8f0e8', eyes: '#3a2a2a' },
    bio: 'Lenguaje de marcado creado por Tim Berners-Lee en 1991, junto con la web misma. No calcula nada: dice qué es cada parte de una página (un título, un párrafo, un enlace, un menú). Todo lo que ves en un navegador empieza como HTML.',
    quote: 'Primero, que se entienda qué es cada cosa. Lo bonito viene después.',
    corrupt: '<div><div><div>… ¡Ya no sé qué soy!',
    freed: '¡Por fin con nombre! Yo soy la estructura: digo qué es cada cosa.',
    aura: { def: 3, hp: 4 },
    abilities: [
      atk('tecnologia', { id: 'html_h1', name: '<h1>¡Título!</h1>', description: 'El golpe más importante de la página.', shape: 'single', range: 1, power: 8, cost: 2, cooldown: 2, fx: 'slash', color: '#e34f26' }),
      atk('tecnologia', { id: 'html_div', name: '<div> envolvente', description: 'Envuelve a los enemigos de alrededor en una caja.', shape: 'around', range: 0, area: 2, power: 5, cost: 3, cooldown: 3, fx: 'aura', color: '#e34f26' }),
      buff({ id: 'html_header', name: '<header>', description: 'Se pone adelante como cabecera: el grupo se protege.', color: '#e34f26' }, 'protegido'),
      heal({ id: 'html_alt', name: 'alt="todo bien"', description: 'Describe lo que no se ve y el grupo se recupera.', power: 8, color: '#6fdc8c' }),
    ],
    special: { name: '<!DOCTYPE html>', shout: '¡Que cada cosa tenga su etiqueta!', color: '#e34f26', every: 11, steps: [
      { kind: 'ring', count: 10, power: 4, waves: 2, gap: 0.6 }, { kind: 'rain', at: 1.2, count: 6, power: 5, radius: 3 }] },
    bond: [
      'Todo lo que abres, lo cierras: <p> y </p>. Y en orden: lo que se abrió adentro se cierra adentro.',
      'Un <div> no dice nada. Un <nav>, un <header> o un <button> dicen qué son. Úsalos cuando puedas.',
      'El alt de una imagen lo leen en voz alta los lectores de pantalla. Escríbelo como si se lo contaras a alguien por teléfono.',
      'Berners-Lee me inventó en el CERN para compartir documentos con enlaces. La idea era simple: cualquier página puede apuntar a cualquier otra.',
      'Si una página se ve rara, abre F12 y mírame por dentro. Casi siempre hay una etiqueta sin cerrar.',
    ],
  },
  {
    id: 'css', tech: 'web', name: 'CSS', title: 'El estilo', years: '1996', creator: 'Håkon Wium Lie',
    area: 'tecnologia', role: 'apoyo', rarity: 'legendario',
    model: { shape: 'blob', skin: '#d8e8f8', body: '#264de4', accent: '#80b0e0', eyes: '#ffffff', scale: 0.9 },
    bio: 'Hojas de estilo propuestas por Håkon Wium Lie en 1994 y publicadas en 1996. Separan el aspecto (colores, tamaños, espacios, filas y columnas) del contenido. Con el mismo HTML y otro CSS, la página cambia por completo.',
    quote: 'Lo de adentro es la estructura. Yo decido cómo se ve.',
    corrupt: '!important… !important… ¡Todo es importante y ya nada se puede cambiar!',
    freed: 'Ya puedo respirar. Yo soy el estilo: colores, espacios, filas y columnas.',
    aura: { energy: 2, spd: 1 },
    abilities: [
      atk('tecnologia', { id: 'css_color', name: 'color: red', description: 'Pinta de rojo al enemigo… con fuerza.', shape: 'single', range: 4, power: 6, cost: 2, cooldown: 2, fx: 'bolt', color: '#264de4' }),
      heal({ id: 'css_padding', name: 'padding: 20px', description: 'Le da espacio al grupo para respirar: cura.', power: 10, color: '#6fdc8c' }),
      buff({ id: 'css_bold', name: 'font-weight: bold', description: 'Todo se vuelve más fuerte: el grupo pega más.', color: '#264de4' }, 'potenciado'),
      atk('tecnologia', { id: 'css_flex', name: 'display: flex', description: 'Alinea a los enemigos en fila… y los empuja.', shape: 'line', range: 4, power: 6, cost: 2, cooldown: 2, fx: 'beam', color: '#80b0e0' }),
    ],
    special: { name: '@media (todas)', shout: '¡Que se vea bien en todas las pantallas!', color: '#264de4', every: 11, steps: [
      { kind: 'ring', count: 10, power: 4, waves: 2, gap: 0.6 }, { kind: 'rain', at: 1.2, count: 6, power: 5, radius: 3 }] },
    bond: [
      'padding es por dentro y margin por fuera. Si confundes los dos, la caja nunca queda donde quieres.',
      'Un punto es una clase (.nota) y una almohadilla un id (#menu). La clase se repite; el id, no.',
      'display: flex en el papá, y los hijos se ponen en fila. Después, justify-content y align-items para acomodarlos.',
      'Si una regla no hace nada, revisa que esté bien escrita: yo no te aviso los errores, solo ignoro la línea. Lo siento.',
      'Wium Lie me propuso en 1994 porque cada página ponía sus colores con etiquetas raras. Separar contenido y estilo fue la mejor idea.',
    ],
  },
  {
    id: 'js', tech: 'web', name: 'JavaScript', title: 'La acción', years: '1995', creator: 'Brendan Eich',
    area: 'tecnologia', role: 'atacante', rarity: 'legendario',
    model: { shape: 'beast', skin: '#f8f0a0', body: '#f7df1e', accent: '#3a3a1a', eyes: '#3a3a1a', scale: 0.85 },
    bio: 'Lenguaje creado por Brendan Eich en 1995, en diez días, para que las páginas pudieran reaccionar. Hoy corre en todos los navegadores y también en servidores (Node.js). No tiene nada que ver con Java: el nombre fue cosa de marketing.',
    quote: 'Si algo se mueve en una página, fui yo.',
    corrupt: 'hacer(function() { luego(function() { despues(function() { … ¡no termina nunca!',
    freed: '¡Libre! Yo soy la acción: cuando algo responde a un clic o pide datos, soy yo.',
    aura: { atk: 3 },
    abilities: [
      atk('tecnologia', { id: 'js_click', name: "addEventListener('click')", description: 'Espera el momento y golpea al instante.', shape: 'single', range: 1, power: 9, cost: 2, cooldown: 2, fx: 'slash', color: '#f7df1e' }),
      atk('tecnologia', { id: 'js_foreach', name: 'enemigos.forEach(golpe)', description: 'Un golpe para cada enemigo de alrededor.', shape: 'around', range: 0, area: 2, power: 6, cost: 3, cooldown: 3, fx: 'aura', color: '#f7df1e' }),
      buff({ id: 'js_async', name: 'async / await', description: 'Espera lo justo y vuelve más fuerte: potencia al grupo.', color: '#f7df1e' }, 'potenciado'),
      heal({ id: 'js_try', name: 'try { } catch', description: 'Atrapa el error antes de que duela: cura.', power: 8, color: '#6fdc8c' }),
    ],
    special: { name: 'setInterval(ataque, 0)', shout: '¡Una y otra y otra vez, sin esperar!', color: '#f7df1e', every: 11, steps: [
      { kind: 'ring', count: 10, power: 4, waves: 2, gap: 0.6 }, { kind: 'rain', at: 1.2, count: 6, power: 5, radius: 3 }] },
    bond: [
      'Usa const por defecto y let cuando el valor cambie. var es de otra época: tiene trampas.',
      'Compara con ===. Con ==, "0" == 0 es true y [] == false también. No preguntes.',
      '"5" + 2 da "52" y "5" - 2 da 3. Lo sé. Me hicieron en diez días.',
      'console.log es tu linterna: si no sabes qué vale algo, imprímelo. Y abre la consola con F12.',
      'Eich me escribió en 1995 para Netscape. Hoy corro en todos los navegadores, en servidores y hasta en este juego.',
    ],
  },  {
    id: 'java', tech: 'java', name: 'Java', title: 'El espíritu del café', years: '1995', creator: 'James Gosling',
    area: 'tecnologia', role: 'defensor', rarity: 'legendario',
    model: { skin: '#e8c8a8', body: '#5382a1', legs: '#2a2a3a', accent: '#f89820', top: 'suit', build: 'broad', hair: { style: 'flat', color: '#3a2a1a' }, accessories: ['scarf'], accessoryColor: '#f89820', mouth: 'smile', gear: { main: { shape: 'laptop', color: '#f89820' } } },
    bio: 'Lenguaje creado por James Gosling y su equipo en Sun Microsystems, publicado en 1995. Se compila a bytecode que corre en la máquina virtual (JVM) de cualquier sistema: «escríbelo una vez, córrelo en todas partes». Todo vive en clases. Se usa en bancos, servidores, Android y en Lenguaje de Programación II.',
    quote: 'Cada clase con su trabajo. Y los atributos, private.',
    corrupt: '¡Yo hago todo! Cobro, cocino, sirvo… ¡Tres mil líneas en una sola clase!',
    freed: 'Uf. Gracias. Ahora cada quien hace lo suyo. Así se escribe Java.',
    aura: { def: 2, hp: 4 },
    abilities: [
      atk('tecnologia', { id: 'java_new', name: 'new Golpe()', description: 'Crea un golpe nuevo, recién salido del constructor.', shape: 'single', range: 1, power: 8, cost: 2, cooldown: 2, fx: 'slash', color: '#f89820' }),
      atk('tecnologia', { id: 'java_extends_golpe', name: 'extends Tormenta', description: 'Hereda la fuerza de su madre y la reparte alrededor.', shape: 'around', range: 0, area: 2, power: 6, cost: 3, cooldown: 3, fx: 'aura', color: '#5382a1' }),
      buff({ id: 'java_private', name: 'private', description: 'Nadie toca lo de adentro: el grupo se protege.', color: '#5382a1' }, 'protegido'),
      heal({ id: 'java_garbage', name: 'Recolector de basura', description: 'Limpia lo que sobra y el grupo se recupera.', power: 9, color: '#6fdc8c' }),
    ],
    special: { name: 'public static void main', shout: '¡Todo empieza aquí! ¡Compilado y corriendo en todas partes!', color: '#f89820', every: 11, steps: [
      { kind: 'ring', count: 10, power: 4, waves: 2, gap: 0.6 }, { kind: 'rain', at: 1.2, count: 6, power: 5, radius: 3 }] },
    bond: [
      'Una clase es una receta; un objeto, una taza servida. De la misma receta salen mil tazas, cada una con su leche.',
      'Los atributos van private y se tocan con métodos. Así, si alguien quiere poner -5 tazas, el setter dice que no.',
      'Los String se comparan con equals, nunca con ==. Me lo vas a agradecer en el examen.',
      'Gosling me hizo en 1995 pensando en aparatos de cocina y televisores. Terminé en bancos, servidores y celulares Android.',
      'Herencia es para «es un»: un Latte es un Cafe. Si no es un, usa una interface o pon un objeto adentro.',
    ],
  },
];
