// El Árbol de las Ramas: la zona de la tecnología Git (y la terminal). El tronco es la rama main; dos ramas de trabajo
// (login y arreglo) se separan y vuelven a unirse, como un historial de Git. Los retos son comandos de Bash, con el
// equivalente de Windows (CMD o PowerShell) al lado. Arriba, en el nudo donde todo se une, espera el Conflicto de Merge;
// al vencerlo, el espíritu de Git queda libre (data/tecnologias/espiritus.ts).
import type { AbilityDef, ChallengeDef, ConceptDef, FieldDef, MapDef, QuestDef, TerminalTask, UnitDef } from '../../types';

export const TOPICS = [
  { id: 'git_terminal', name: 'La terminal' },
  { id: 'git_basico', name: 'Git: lo básico' },
  { id: 'git_ramas', name: 'Git: ramas y merge' },
  { id: 'git_remoto', name: 'Git: remoto (GitHub)' },
  { id: 'git_deshacer', name: 'Git: deshacer cosas' },
];

const c = (id: string, topic: string, name: string, summary: string, example?: string[]): ConceptDef =>
  ({ id, field: 'git', topic, name, summary, example });

const concepts: ConceptDef[] = [
  c('sh_navegar', 'git_terminal', 'Moverse por carpetas', 'pwd dice dónde estás, ls muestra qué hay y cd entra a una carpeta (cd .. sube una). En Windows: cd sin nada (o pwd en PowerShell), dir y cd.',
    ['pwd            # /home/estudiante', 'ls             # cursos  fotos  notas.txt', 'cd cursos', 'cd ..          # vuelve arriba']),
  c('sh_archivos', 'git_terminal', 'Crear, ver y borrar', 'mkdir crea una carpeta, touch un archivo vacío, cat muestra un archivo, cp copia, mv mueve o renombra y rm borra (para siempre, sin papelera). En Windows: mkdir, type nul > archivo, type, copy, move y del.',
    ['mkdir proyecto', 'touch main.py', 'cat notas.txt', 'rm -r build    # -r para carpetas']),
  c('git_init', 'git_basico', 'Repositorio: init y status', 'git init convierte una carpeta en repositorio (crea la carpeta oculta .git con todo el historial). git status cuenta qué cambió y qué falta guardar.',
    ['git init', 'git status']),
  c('git_commit', 'git_basico', 'add, commit y log', 'Un commit es una foto del proyecto con un mensaje. Primero se eligen los cambios con git add (el «escenario») y después se guardan con git commit -m "mensaje". git log muestra el historial.',
    ['git add main.py      # o git add . para todo', 'git commit -m "Agrega el menú"', 'git log --oneline']),
  c('git_ignore', 'git_basico', '.gitignore', 'Un archivo de texto con lo que Git no debe seguir: ejecutables, carpetas que se generan solas (node_modules, build) o archivos con claves.',
    ['# .gitignore', '*.exe', 'node_modules/', '.env']),
  c('git_ramas', 'git_ramas', 'Ramas', 'Una rama es una línea de trabajo aparte: puedes probar algo sin tocar main. git branch la crea y git switch (o el viejo git checkout) se cambia a ella; git switch -c hace las dos cosas.',
    ['git branch login', 'git switch login', 'git switch -c arreglo   # crea y entra']),
  c('git_merge', 'git_ramas', 'merge y conflictos', 'git merge trae los commits de otra rama a la actual. Si las dos cambiaron las mismas líneas, hay un conflicto: Git marca las dos versiones con <<<<<<<, ======= y >>>>>>>, y tú eliges cuál queda.',
    ['git switch main', 'git merge login', '<<<<<<< HEAD', 'color = "azul"', '=======', 'color = "rojo"', '>>>>>>> login']),
  c('git_remoto', 'git_remoto', 'clone, push y pull', 'Un remoto es una copia del repositorio en otro lado (GitHub, por ejemplo). git clone lo descarga, git push sube tus commits y git pull trae los nuevos. Git es el programa; GitHub, una página que guarda repositorios.',
    ['git clone https://github.com/uls/codventure', 'git pull', 'git push']),
  c('git_pr', 'git_remoto', 'Fork y pull request', 'Un fork es tu copia de un proyecto ajeno en GitHub. Haces tus cambios en una rama, la subes y abres un pull request: pides que los revisen y los unan.',
    ['# 1. Fork en GitHub', 'git clone https://github.com/tu-usuario/proyecto', 'git switch -c mi-arreglo', 'git push -u origin mi-arreglo', '# 2. Abrir el pull request en GitHub']),
  c('git_deshacer', 'git_deshacer', 'restore, reset y revert', 'git restore descarta cambios sin guardar de un archivo. git revert crea un commit nuevo que deshace otro (seguro si ya lo subiste). git reset mueve la rama hacia atrás (cuidado: reescribe la historia).',
    ['git restore notas.txt', 'git revert HEAD', 'git reset --soft HEAD~1']),
  c('git_stash', 'git_deshacer', 'stash', 'git stash guarda a un lado los cambios a medias y deja todo limpio; git stash pop los devuelve. Sirve para cambiar de rama sin hacer un commit a la mitad.',
    ['git stash', 'git switch main', 'git switch login', 'git stash pop']),
];

type R = Omit<ChallengeDef, 'field'>;
const f = (r: R): ChallengeDef => ({ ...r, field: 'git' });
const T = (goal: string, accept: string[], more: Partial<TerminalTask> = {}): TerminalTask => ({ goal, accept, ...more });

const challenges: ChallengeDef[] = ([
  // ----- La terminal (minijuego): misiones que se cumplen escribiendo comandos -----
  { id: 'git_t1', concept: 'sh_navegar', kind: 'terminal', level: 1, prompt: 'Primer día con la terminal: muévete por tus carpetas.', cwd: '~', explain: 'pwd, ls y cd son el 90 % del día. cd .. siempre sube un nivel.', tasks: [
    T('Muestra en qué carpeta estás', ['pwd'], { out: ['/home/estudiante'], windows: 'cd sin nada (CMD) o pwd (PowerShell)' }),
    T('Mira qué hay aquí', ['ls', 'ls -l', 'ls -a', 'ls -la', 'ls -al'], { out: ['cursos  fotos  notas.txt'], windows: 'dir' }),
    T('Entra a la carpeta cursos', ['cd cursos', 'cd cursos/', 'cd ./cursos'], { cwd: '~/cursos', windows: 'cd cursos' }),
    T('Vuelve a la carpeta de arriba', ['cd ..'], { cwd: '~', windows: 'cd ..' }),
  ] },
  { id: 'git_t2', concept: 'sh_archivos', kind: 'terminal', level: 1, prompt: 'Arma la carpeta de tu proyecto.', cwd: '~', explain: 'mkdir crea carpetas y touch archivos vacíos. En Windows no hay touch: se usa type nul > archivo o ni archivo.', tasks: [
    T('Crea una carpeta llamada proyecto', ['mkdir proyecto'], { windows: 'mkdir proyecto (o md proyecto)' }),
    T('Entra a proyecto', ['cd proyecto', 'cd proyecto/', 'cd ./proyecto'], { cwd: '~/proyecto', windows: 'cd proyecto' }),
    T('Crea un archivo vacío llamado main.py', ['touch main.py'], { windows: 'type nul > main.py (CMD) o ni main.py (PowerShell)' }),
    T('Lista lo que hay ahora', ['ls', 'ls -l', 'ls -a', 'ls -la', 'ls -al'], { out: ['main.py'], windows: 'dir' }),
  ] },
  { id: 'git_t3', concept: 'git_commit', kind: 'terminal', level: 1, prompt: 'Guarda la primera versión de tu proyecto con Git.', cwd: '~/proyecto', explain: 'init (una vez), y después siempre: add para elegir, commit para guardar. Los comandos de Git son iguales en Windows.', tasks: [
    T('Convierte la carpeta en un repositorio', ['git init'], { out: ['Initialized empty Git repository in /home/estudiante/proyecto/.git/'] }),
    T('Mira el estado del repositorio', ['git status'], { out: ['On branch main', 'Untracked files:', '        main.py'] }),
    T('Prepara main.py para el commit', ['git add main.py', 'git add .', 'git add -A', 'git add --all'] ),
    T('Guárdalo en un commit con un mensaje', ['git commit -m "*"'], { out: ['[main (root-commit) a1b2c3d] tu mensaje', ' 1 file changed'] }),
  ] },
  { id: 'git_t4', concept: 'git_ramas', kind: 'terminal', level: 2, prompt: 'Trabaja el login en una rama aparte y después únela a main.', cwd: '~/proyecto', explain: 'Rama nueva, commits ahí, volver a main y merge. git switch -c login crea la rama y entra de una vez.', tasks: [
    T('Crea una rama llamada login', ['git branch login'] ),
    T('Cámbiate a la rama login', ['git switch login', 'git checkout login'], { out: ["Switched to branch 'login'"] }),
    T('Ya hiciste git add: guarda el login en un commit', ['git commit -m "*"'], { out: ['[login 4d5e6f7] tu mensaje'] }),
    T('Vuelve a la rama main', ['git switch main', 'git checkout main'], { out: ["Switched to branch 'main'"] }),
    T('Une la rama login a main', ['git merge login'], { out: ['Updating a1b2c3d..4d5e6f7', 'Fast-forward'] }),
  ] },
  { id: 'git_t5', concept: 'git_remoto', kind: 'terminal', level: 2, prompt: 'Colabora en el proyecto del curso que está en GitHub.', cwd: '~', explain: 'clone una vez; después, pull antes de trabajar y push al terminar.', tasks: [
    T('Descarga el repositorio https://github.com/uls/codventure', ['git clone https://github.com/uls/codventure', 'git clone https://github.com/uls/codventure.git'], { out: ["Cloning into 'codventure'..."] }),
    T('Entra a la carpeta que se creó', ['cd codventure', 'cd codventure/'], { cwd: '~/codventure', windows: 'cd codventure' }),
    T('Trae los cambios nuevos de tus compañeros', ['git pull', 'git pull origin main'], { out: ['Already up to date.'] }),
    T('Ya hiciste add y commit: sube tus commits', ['git push', 'git push origin main'], { out: ['To https://github.com/uls/codventure', '   a1b2c3d..9f8e7d6  main -> main'] }),
  ] },
  { id: 'git_t6', concept: 'git_deshacer', kind: 'terminal', level: 3, prompt: 'Rompiste algo. Arréglalo con Git.', cwd: '~/proyecto', explain: 'diff para ver, restore para descartar, stash para guardar a medias y revert para deshacer un commit sin reescribir la historia.', tasks: [
    T('Mira qué cambiaste sin guardar', ['git diff', 'git diff notas.txt'], { out: ['-nota final: 18', '+nota final: 81'] }),
    T('Descarta los cambios de notas.txt', ['git restore notas.txt', 'git checkout -- notas.txt', 'git checkout notas.txt'] ),
    T('Guarda a un lado tu trabajo a medias', ['git stash', 'git stash push'], { out: ['Saved working directory and index state WIP on main'] }),
    T('Recupera lo que guardaste', ['git stash pop', 'git stash apply'] ),
    T('Deshaz el último commit con uno nuevo que lo revierte', ['git revert HEAD', 'git revert head'], { out: ['[main 7c6b5a4] Revert "tu último commit"'] }),
  ] },
  { id: 'git_t7', concept: 'git_ignore', kind: 'terminal', level: 2, prompt: 'Un a.exe se cuela en cada commit. Que Git lo ignore.', cwd: '~/proyecto', explain: 'Lo que está en .gitignore no aparece en git status ni se sube. Los ejecutables casi nunca van al repositorio.', tasks: [
    T('Mira el historial resumido', ['git log --oneline'], { out: ['4d5e6f7 Agrega el login', 'a1b2c3d Primer commit'] }),
    T('Agrega a.exe al archivo .gitignore con echo', ['echo a.exe >> .gitignore', 'echo "a.exe" >> .gitignore'], { windows: 'echo a.exe >> .gitignore (igual en CMD)' }),
    T('Mira el contenido de .gitignore', ['cat .gitignore'], { out: ['a.exe'], windows: 'type .gitignore' }),
    T('Mira el estado: a.exe ya no aparece', ['git status'], { out: ['On branch main', 'Changes not staged for commit:', '        modified:   .gitignore'] }),
  ] },
  // ----- Opción múltiple -----
  { id: 'git_o1', concept: 'sh_navegar', kind: 'opcion', level: 1, prompt: '¿Qué comando muestra en qué carpeta estás?', options: ['pwd', 'ls', 'cd', 'where'], answer: 0, explain: 'pwd: «print working directory».' },
  { id: 'git_o2', concept: 'sh_navegar', kind: 'opcion', level: 1, prompt: '¿Qué hace cd ..?', options: ['Sube a la carpeta de arriba', 'Borra la carpeta', 'Lista dos carpetas', 'Vuelve al inicio del disco'], answer: 0, explain: '.. es siempre la carpeta de arriba.' },
  { id: 'git_o3', concept: 'sh_archivos', kind: 'opcion', level: 1, prompt: 'En Bash, ¿qué comando equivale a dir de Windows?', options: ['ls', 'cd', 'cat', 'pwd'], answer: 0, explain: 'ls lista lo que hay en la carpeta.' },
  { id: 'git_o4', concept: 'sh_archivos', kind: 'opcion', level: 1, prompt: '¿Qué hace cat notas.txt?', options: ['Muestra el contenido del archivo', 'Borra el archivo', 'Copia el archivo', 'Crea el archivo'], answer: 0, explain: 'En Windows es type notas.txt.' },
  { id: 'git_o5', concept: 'git_commit', kind: 'opcion', level: 1, prompt: '¿Qué hace git add?', options: ['Prepara cambios para el próximo commit', 'Sube los cambios a GitHub', 'Crea un repositorio', 'Crea una rama'], answer: 0, explain: 'add elige qué entra en la foto; commit la toma.' },
  { id: 'git_o6', concept: 'git_commit', kind: 'opcion', level: 1, prompt: '¿Qué es un commit?', options: ['Una foto guardada del proyecto, con un mensaje', 'Un archivo .exe', 'Una rama nueva', 'Una copia en GitHub'], answer: 0, explain: 'Cada commit queda en el historial y se puede volver a él.' },
  { id: 'git_o7', concept: 'git_init', kind: 'opcion', level: 1, prompt: '¿Qué crea git init?', options: ['La carpeta oculta .git, con el historial', 'Una cuenta de GitHub', 'Un archivo README', 'Una rama llamada init'], answer: 0, explain: 'Si borras .git, la carpeta deja de ser repositorio.' },
  { id: 'git_o8', concept: 'git_ramas', kind: 'opcion', level: 1, prompt: '¿Para qué sirve una rama?', options: ['Trabajar en algo sin tocar main', 'Borrar commits viejos', 'Subir el código', 'Ignorar archivos'], answer: 0, explain: 'Si sale mal, main sigue intacta.' },
  { id: 'git_o9', concept: 'git_merge', kind: 'opcion', level: 2, prompt: 'Al hacer merge aparece <<<<<<< HEAD en un archivo. ¿Qué pasó?', options: ['Un conflicto: las dos ramas cambiaron las mismas líneas', 'Se borró el repositorio', 'Git se actualizó', 'El commit no tenía mensaje'], answer: 0, explain: 'Eliges qué versión queda, borras las marcas y haces commit.' },
  { id: 'git_o10', concept: 'git_remoto', kind: 'opcion', level: 1, prompt: '¿Qué diferencia hay entre git push y git pull?', options: ['push sube tus commits; pull trae los del remoto', 'push trae; pull sube', 'Son lo mismo', 'push borra; pull crea'], answer: 0, explain: 'push = empujar hacia allá; pull = jalar hacia acá.' },
  { id: 'git_o11', concept: 'git_pr', kind: 'opcion', level: 2, prompt: '¿Qué es un pull request?', options: ['Pedir que unan tus cambios a otra rama o proyecto, para que los revisen', 'Bajar un repositorio', 'Un error de Git', 'Un commit muy grande'], answer: 0, explain: 'Se discute, se revisa y, si está bien, se une.' },
  { id: 'git_o12', concept: 'git_deshacer', kind: 'opcion', level: 3, prompt: '¿Qué diferencia a git revert de git reset?', options: ['revert crea un commit nuevo que deshace; reset mueve la rama hacia atrás', 'Son iguales', 'revert borra el repositorio', 'reset sube a GitHub'], answer: 0, explain: 'Si ya subiste el commit, usa revert: no reescribe la historia de los demás.' },
  { id: 'git_o13', concept: 'git_stash', kind: 'opcion', level: 2, prompt: '¿Para qué sirve git stash?', options: ['Guardar cambios a medias para recuperarlos después', 'Borrar una rama', 'Unir ramas', 'Ver el historial'], answer: 0, explain: 'git stash pop los devuelve.' },
  { id: 'git_o14', concept: 'git_ignore', kind: 'opcion', level: 1, prompt: '¿Qué va en .gitignore?', options: ['Archivos que Git no debe seguir, como a.exe o node_modules', 'Los mensajes de los commits', 'La lista de ramas', 'Los nombres de los colaboradores'], answer: 0, explain: 'Lo que se genera solo o es secreto no va al repositorio.' },
  // ----- Verdadero o falso -----
  { id: 'git_v1', concept: 'git_commit', kind: 'vf', level: 2, prompt: 'git commit sin -m abre un editor para escribir el mensaje.', answer: true, explain: 'Por eso -m es tan común: el mensaje va en la misma línea.' },
  { id: 'git_v2', concept: 'git_remoto', kind: 'vf', level: 1, prompt: 'Git y GitHub son lo mismo.', answer: false, explain: 'Git es el programa (Linus Torvalds, 2005); GitHub es una página que guarda repositorios de Git.' },
  { id: 'git_v3', concept: 'sh_archivos', kind: 'vf', level: 1, prompt: 'rm borra para siempre: no pasa por la papelera.', answer: true, explain: 'Por eso hay que mirar dos veces antes de un rm.' },
  { id: 'git_v4', concept: 'git_ramas', kind: 'vf', level: 2, prompt: 'git switch -c nueva crea la rama nueva y se cambia a ella.', answer: true, explain: 'Equivale a git checkout -b nueva.' },
  { id: 'git_v5', concept: 'git_deshacer', kind: 'vf', level: 2, prompt: 'git restore notas.txt descarta los cambios sin guardar de ese archivo.', answer: true, explain: 'Vuelve a como estaba en el último commit.' },
  { id: 'git_v6', concept: 'sh_navegar', kind: 'vf', level: 1, prompt: 'En la terminal de Windows (CMD), el equivalente de ls es dir.', answer: true, explain: 'En PowerShell también funciona ls.' },
  // ----- Ordenar -----
  { id: 'git_ord1', concept: 'git_commit', kind: 'ordenar', level: 1, prompt: 'Ordena para crear un repositorio y subirlo a GitHub.', steps: ['git init', 'git add .', 'git commit -m "inicio"', 'git remote add origin https://github.com/uls/proyecto', 'git push -u origin main'], explain: 'Primero existe localmente; después se conecta al remoto y se sube.' },
  { id: 'git_ord2', concept: 'git_merge', kind: 'ordenar', level: 2, prompt: 'Ordena para hacer el login en una rama y unirlo a main.', steps: ['git switch -c login', 'git add .', 'git commit -m "login listo"', 'git switch main', 'git merge login'], explain: 'El merge se hace desde la rama que recibe (main).' },
  { id: 'git_ord3', concept: 'git_pr', kind: 'ordenar', level: 2, prompt: 'Ordena para aportar a un proyecto ajeno en GitHub.', steps: ['Hacer un fork en GitHub', 'git clone de tu fork', 'Crear una rama y hacer tus commits', 'git push de tu rama', 'Abrir un pull request'], explain: 'El fork es tu copia; el pull request, la propuesta.' },
  // ----- Reparar -----
  { id: 'git_r1', concept: 'git_commit', kind: 'reparar', level: 1, prompt: 'Git reclama: falta algo antes del mensaje.', code: ['git add .', 'git commit "primer commit"'], bug: 1, options: ['git commit -m "primer commit"', 'git commit primer commit', 'git save "primer commit"', 'git commit -msg "primer commit"'], answer: 0, explain: '-m indica que lo que sigue es el mensaje.' },
  { id: 'git_r2', concept: 'git_merge', kind: 'reparar', level: 1, prompt: 'Quieres traer la rama login a main.', code: ['git switch main', 'git merge'], bug: 1, options: ['git merge login', 'git merge main', 'git merge --all', 'git join login'], answer: 0, explain: 'Hay que decirle qué rama traer.' },
  { id: 'git_r3', concept: 'git_remoto', kind: 'reparar', level: 2, prompt: 'Primera vez que subes la rama main a GitHub.', code: ['git add .', 'git commit -m "inicio"', 'git push origin'], bug: 2, options: ['git push -u origin main', 'git push main', 'git upload origin main', 'git pull origin main'], answer: 0, explain: '-u deja conectada la rama: las siguientes veces basta con git push.' },
  { id: 'git_r4', concept: 'sh_archivos', kind: 'reparar', level: 2, prompt: 'Da «Is a directory». Quieres borrar la carpeta build.', code: ['cd proyecto', 'rm build'], bug: 1, options: ['rm -r build', 'rm build/', 'del build', 'rmdir --all build'], answer: 0, explain: 'rm solo borra archivos; -r borra la carpeta con todo lo de adentro.' },
  // ----- Pesca de bugs -----
  { id: 'git_p1', concept: 'git_commit', kind: 'pesca', level: 1, prompt: 'Atrapa los comandos con error',
    code: ['git add .', 'git comit -m "inicio"', 'git status', 'cd..', 'git push', 'git log', 'git ad main.py', 'ls -la'],
    bugs: [1, 3, 6], why: ['Es commit, con dos m.', 'En Bash va con espacio: cd .. (cd.. solo sirve en CMD).', 'Es add, con dos d.'], explain: 'Una letra de menos y la terminal no te entiende.' },
  { id: 'git_p2', concept: 'git_merge', kind: 'pesca', level: 2, prompt: 'Atrapa los comandos con error',
    code: ['git commit -m "arreglo"', 'git commit "arreglo"', 'git switch main', 'git merge', 'git switch -c nueva', 'git clone', 'git pull origin main', 'git branch'],
    bugs: [1, 3, 5], why: ['Falta -m antes del mensaje.', 'merge necesita saber qué rama traer.', 'clone necesita la dirección del repositorio.'], explain: 'A varios comandos les falta su dato.' },
] satisfies R[]).map(f);

// ----- Habilidades de los enemigos -----
const abilities: AbilityDef[] = [
  { id: 'git_untracked', name: 'Untracked', field: 'git', description: 'Un archivo que nadie sigue te cae encima.', element: 'caos', kind: 'attack', shape: 'single', range: 3, power: 5, cost: 1, cooldown: 1, fx: 'bolt', color: '#d8d0b8' },
  { id: 'git_detached', name: 'detached HEAD', field: 'git', description: 'Se suelta de su rama y flota hacia ti.', element: 'caos', kind: 'attack', shape: 'line', range: 4, power: 6, cost: 1, cooldown: 2, fx: 'beam', color: '#9a8ad8' },
  { id: 'git_asdf', name: 'commit -m "asdf"', field: 'git', description: 'Un mensaje que no dice nada, lanzado alrededor.', element: 'caos', kind: 'attack', shape: 'around', range: 0, area: 1, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#f05033' },
  { id: 'git_marcadores', name: '<<<<<<< =======', field: 'git', description: 'Las marcas del conflicto caen en bloque.', element: 'caos', kind: 'attack', shape: 'area', range: 4, area: 1, power: 6, cost: 2, cooldown: 2, fx: 'blast', color: '#f05033' },
  { id: 'git_force_push', name: 'push --force', field: 'git', description: 'Empuja su versión sin preguntar y borra la tuya.', element: 'caos', kind: 'attack', shape: 'line', range: 4, power: 8, cost: 2, cooldown: 2, fx: 'beam', color: '#ff3b3b', status: [{ id: 'aturdido', turns: 1, chance: 0.25 }] },
];

// ----- Unidades -----
const units: UnitDef[] = [
  {
    id: 'commitin', name: 'Commitín', title: 'El que guarda cada versión', field: 'git',
    model: { skin: '#d8a880', body: '#f05033', legs: '#3a3030', accent: '#f8f0e0', hair: { style: 'buzz', color: '#2a2020' }, top: 'vest', build: 'slim', accessories: ['glasses'], accessoryColor: '#f8f0e0', mouth: 'smile', gear: { main: { shape: 'laptop', color: '#3a3030' } } },
    stats: { hp: 30, atk: 3, def: 2, mov: 3, spd: 5, energy: 4 }, element: 'ingenio', abilities: ['git_untracked'], kind: 'veloz',
    bio: 'Vive en las raíces del árbol y anota cada cambio con fecha, autor y mensaje. Se pone nervioso con los mensajes «asdf».',
  },
  {
    id: 'remota', name: 'Remota', title: 'La que vive en la nube', field: 'git',
    model: { skin: '#a87858', body: '#6e5494', legs: '#2a2a3a', accent: '#c8d8f0', hair: { style: 'long', color: '#1a1a2a' }, top: 'jacket', build: 'slim', accessories: ['antenna'], accessoryColor: '#c8d8f0', mouth: 'smile' },
    stats: { hp: 30, atk: 3, def: 2, mov: 3, spd: 5, energy: 4 }, element: 'ingenio', abilities: ['git_detached'], kind: 'veloz',
    bio: 'Guarda copias de todo en un servidor lejano. Dice que un repositorio sin remoto es un cuaderno sin respaldo.',
  },
  {
    id: 'untracked', name: 'Archivo sin seguimiento', title: 'Nadie lo agregó', field: 'git',
    model: { shape: 'monster', monster: 'pergamino', skin: '#e8e0c8', body: '#b8a888', accent: '#f05033', eyes: '#3a3030' },
    stats: { hp: 18, atk: 6, def: 2, mov: 3, spd: 6, energy: 4 }, growth: { hp: 3, atk: 1, def: 0.5 },
    element: 'caos', resist: { logica: 1.5, caos: 0.5 }, abilities: ['git_untracked'], kind: 'comun',
    xp: 13, coins: 4, drops: [{ item: 'galleta', chance: 0.3 }],
    bio: 'Aparece en rojo en cada git status. Nadie lo agregó y nadie lo ignoró.',
    lesson: 'git status muestra los archivos sin seguimiento (untracked). O los agregas con git add, o los pones en .gitignore.',
  },
  {
    id: 'detached_head', name: 'HEAD desacoplado', title: 'Se soltó de su rama', field: 'git',
    model: { shape: 'monster', monster: 'fantasma_null', skin: '#d0c8f0', body: '#6e5494', eyes: '#f05033' },
    stats: { hp: 14, atk: 7, def: 1, mov: 4, spd: 8, energy: 4 }, growth: { hp: 2, atk: 1.2 },
    element: 'caos', resist: { logica: 1.5, fisico: 0.8 }, abilities: ['git_detached'], kind: 'tirador',
    xp: 14, coins: 5, drops: [{ item: 'cafe', chance: 0.3 }],
    bio: 'Alguien hizo checkout a un commit viejo y se quedó flotando, sin rama.',
    lesson: 'HEAD es «dónde estás». Si haces checkout a un commit (no a una rama), HEAD queda desacoplado: los commits que hagas ahí se pierden si no creas una rama con git switch -c.',
  },
  {
    id: 'commit_asdf', name: 'Commit «asdf»', title: 'El mensaje que no dice nada', field: 'git',
    model: { shape: 'monster', monster: 'bicho', skin: '#f8b8a0', body: '#f05033', accent: '#3a3030' },
    stats: { hp: 22, atk: 6, def: 3, mov: 3, spd: 5, energy: 4 }, growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { logica: 1.4, caos: 0.5 }, abilities: ['git_asdf'], kind: 'comun',
    xp: 15, coins: 5, drops: [{ item: 'galleta', chance: 0.3 }],
    bio: 'Nació de un git commit -m "asdf" a las 3 de la mañana. Nadie sabe qué cambió.',
    lesson: 'El mensaje de un commit cuenta qué cambió y por qué, en una línea: «Agrega el login», «Arregla la suma de notas». Tu yo del futuro lo va a leer.',
  },
  {
    id: 'conflicto_merge', name: 'El Conflicto de Merge', title: 'Dos versiones en un solo cuerpo', field: 'git',
    model: { shape: 'monster', monster: 'mascara', skin: '#f8e8d8', body: '#f05033', accent: '#6e5494', eyes: '#ff3b3b', aura: '#f05033', scale: 1.4 },
    stats: { hp: 82, atk: 8, def: 3, mov: 3, spd: 6, energy: 8 }, growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { logica: 1.4, caos: 0.4 }, abilities: ['git_marcadores', 'git_force_push'],
    special: { name: '>>>>>>> la mía', shout: '¡Mi versión! ¡No, la MÍA! ¡Las dos a la vez!', color: '#f05033', every: 10, steps: [
      { kind: 'ring', count: 8, power: 4, waves: 3, gap: 0.6 }, { kind: 'zones', at: 1.4, pattern: 'lineas', power: 5 }] },
    boss: true, xp: 95, coins: 48, kind: 'jefe',
    phases: [
      { atHp: 0.5, name: '<<<<<<< HEAD', text: 'Las dos caras gritan a la vez. ¡Resuelve el conflicto en la terminal!', minijuego: 'terminal',
        arena: { sky: '#2a1a1a', fog: '#3a2020', light: '#f05033' }, haste: 1.15, model: { body: '#6e5494', aura: '#6e5494' } },
    ],
    exam: ['git_commit', 'git_ramas', 'git_merge'],
    bio: 'Nació cuando dos ramas cambiaron las mismas líneas y nadie quiso elegir. Tiene la cara de las dos versiones y no deja que el árbol se una.',
    lesson: 'Un conflicto no es un error: es Git preguntándote cuál versión queda. Abres el archivo, eliges (o mezclas), borras las marcas <<<<<<< ======= >>>>>>>, y haces git add y git commit.',
  },
];

// El árbol: main sube por el centro; login (oeste) y arreglo (este) se separan y vuelven; arriba, el nudo del merge
const ROWS = [
  'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
  'TT,TTTX,TT,T,TTT,T.,ffff,.,,,,,TTTTX,T,TTTTT',
  'TT,XTTXTTT,TTT,TT,.ffffff,,TT,,T,,,T,TT,X,TT',
  'TTTTTT,,,TT,,T,TT,fffppfff.TTTXTT,,T,,T,,TTT',
  'TTTT,TTT,TTT,TTT..fffppfff,.TTTT,TTT,T,X,,TT',
  'TTTTTTXTTT,,,,TX,ffffppffff.TTT,TTT,,TTT,,TT',
  'TTTTTT,,,TT,T,TT,.fffppfff,.,TTTT,,TTTT,,TTT',
  'TTTTTTTTT,TTT,TT,.fffppfff.TTTT,,T,TTT,T,TTT',
  'TTTTTTT,T,,,,T,,T.,ffppff..TTTTT,T,TX,T,,,TT',
  'TTT,,TTT,,T,,TXTT,,.fppf,.T,,,TXTT,XT,,TT,TT',
  'TTTT,TTT,T,TXT,,...rrrr,.TT,,TTT,T,T,X,T,TTT',
  'TTT,,TT...,,.,,.rrrr.pp,TTT,X,TTT,TT,TTTXXTT',
  'TTTT,T,,ffffrrrrr.,..pp..,,T,T,TTTT,TTT,,TTT',
  'TTTT,X,.ffff,,.,..,T,ggggg.......,.,..TT,TTT',
  'TT,TTTX.ffff,TT,T,,,.pp,,ggggggg.ffff.T,TTTT',
  'TT,,,,T..rr..T,T,XTT.pp,.......gggggf,,,TTTT',
  'TT,,TT,.,rr..TTT,,T,,pp,.T,TTT,,.fggf,,,,,TT',
  'TTT,T,,,ffff.TTTTTT,fppf.,T,,TTT,.gg,,TTTTTT',
  'TTTT,T,,ffff,,TXT,,.fppf,TTTTTTT,.gg..TTTTTT',
  'TTXTTTT,ffff.T,,,X,,fppf,,TTTT,,,fggf.TT,,TT',
  'TT,TTTT,.rr.,TT,,TT..pp...,.,,,gggggf.T,TTTT',
  'TTT,TT,T.rr,TTTT,TTT,pp.,ggggggg.ffff.TTXTTT',
  'TT,TX,T,.rr,,,,,TXT,.ggggg.,,.,,,..,,,TT,,TT',
  'TT,T,XT.ffff,.TTT,T,fppf.,,,,T,,,T,,,T,T,,TT',
  'TTTTTT,.ffffr,..,,T.fppf.T,TTTTT,TTT,TX,,,TT',
  'TTT,,,T.ffffrrrr,,,,fppf.TT,TTT,T,TT,TT,X,TT',
  'TTT,T,T...,,,,,rrrrrrpp.,,,TT,TTTTTTTTTTT,TT',
  'TTT,T,TTTT,TTT...,..rrr.,,,T,TTTTT,,TT,T,TTT',
  'TTTTTTTTTTTTX,,TTT,,,pp.XT,TT,,,TT,,TTTTT,TT',
  'TTTXTXTX,,,TTTTTT,T,,pp.,XT,T,T,T,TT,TT,,,TT',
  'TTTTTT,,TTTXT,TT,T,,fppf,TTTTTTT,TXTTT,TTTTT',
  'TTTTT,TT,,XTTTT,TTT,fppf.XTTXTT,,,TT,TTTTTTT',
  'TT,T,T,TTT,TTTTT,,,.fppf.TXT,T,TTTT,,,,,TTTT',
  'TTTX,TTT,,TT,,TT,,,,,bb,.T,T,,TT,TTTTTTTT,TT',
  'TTT,T,XTTTT,,TT,T,TT,bb.TTTXTT,T,TTTT,,,TTTT',
  'TTT,TTTTTTTXTTTTT,TT,bb,,TT,,T,T,,,,,TTTTTTT',
  'TTTTTTTTTTTTTTTTTTTTTbbTTTTTTTTTTTTTTTTTTTTT',
];

const arbol: MapDef = {
  id: 'arbol', name: 'El Árbol de las Ramas', rows: ROWS, spawn: [21, 33],
  theme: {
    sky: '#cfe0d8', fog: '#d8e8dc', fogDensity: 0.014, ambient: '#5a6a5a', sun: '#fff0dc',
    tiles: { '.': '#4f9a48', ',': '#5aa852', p: '#c87a4a', r: '#6e5494', g: '#3a9a8a', f: '#d8c8a8', b: '#7a5232', X: '#7a7270' },
    props: { tree: '#2f7a3a', trunk: '#5a3a22', rock: '#7a7270', building: '#f05033', roof: '#3a3030' },
  },
  places: [
    { id: 'raices', name: 'Las raíces', text: 'La computadora te dejó al pie de un árbol enorme. Cada rama tiene un nombre tallado.', x: 21, z: 32, r: 3 },
    { id: 'tronco_main', name: 'El tronco: main', text: 'La rama principal. Lo que llega aquí tiene que funcionar.', x: 21, z: 20, r: 3 },
    { id: 'rama_login', name: 'Rama login', text: 'Alguien está probando un login aquí, lejos de main.', x: 9, z: 18, r: 4 },
    { id: 'rama_arreglo', name: 'Rama arreglo', text: 'Una rama corta: nació para arreglar algo y volver.', x: 34, z: 17, r: 4 },
    { id: 'nudo', name: 'El nudo del merge', text: 'Aquí las ramas deberían unirse… pero algo grita con dos voces.', x: 21, z: 5, r: 5 },
  ],
  entities: [
    { kind: 'exit', id: 'volver_uls', x: 21, z: 35, field: 'programacion', zone: 'aulas_p3', to: [52, 15], label: 'Volver al laboratorio de la ULS' },
    {
      kind: 'npc', id: 'npc_commitin', x: 23, z: 31, unit: 'commitin', facing: 0,
      talks: [
        { if: { notFlag: 'commitin_hablo' }, lines: [
          { who: 'commitin', text: '¡Un commit nuevo! Digo… una persona nueva. Bienvenido al Árbol de las Ramas. Yo soy Commitín y anoto cada versión.' },
          { who: 'commitin', text: 'Este árbol es un repositorio de Git: el tronco es la rama main y a los costados crecen las ramas de trabajo. Cada claro redondo es un commit.' },
          { who: 'commitin', text: 'Arriba, en el nudo, dos versiones se pelean y ninguna rama puede unirse. Para llegar, primero tienes que dominar la consola de la rama login.' },
          { who: 'commitin', text: 'Aquí todo se hace escribiendo comandos. Te muestro también cómo se dice en Windows, por si en tu máquina usas CMD o PowerShell.' },
        ], actions: [{ flag: 'commitin_hablo' }, { codex: 'concepto:git_commit' }] },
        { lines: [{ who: 'commitin', text: '¿Practicamos en la terminal? Te doy misiones y tú escribes los comandos.' }],
          choices: [
            { text: 'La terminal', actions: [{ minijuego: { tipo: 'terminal', rival: 'commitin', title: 'Práctica con Commitín' }, onWin: [{ coins: 15 }, { toast: 'git commit -m "bien hecho": +15' }] }] },
            { text: 'Duelo de Git', actions: [{ minijuego: { tipo: 'duelo', rival: 'commitin', skill: 0.5, title: 'Duelo con Commitín' }, onWin: [{ coins: 12 }] }] },
            { text: 'Ahora no' },
          ] },
      ],
    },
    { kind: 'sign', id: 'consola_login', x: 8, z: 24, model: 'terminal',
      talks: [
        { if: { notFlag: 'git_consola' }, lines: [{ who: 'narrador', text: 'estudiante@arbol:~$ _  La consola espera. «Muévete, crea y guarda: así se abre el nudo.»' }],
          actions: [{ minijuego: { tipo: 'terminal', topics: ['git_terminal', 'git_basico'], title: 'La consola de la rama login' },
            onWin: [{ flag: 'git_consola' }, { coins: 15 }, { toast: '$ git switch nudo: el camino se abrió' }], onLose: [{ toast: 'bash: command not found. Inténtalo de nuevo.' }] }] },
        { lines: [{ who: 'narrador', text: '$ echo "Ya pasaste por aquí"' }], actions: [{ heal: true }] },
      ] },
    {
      kind: 'npc', id: 'npc_remota', x: 36, z: 15, unit: 'remota', facing: 0,
      talks: [
        { if: { notFlag: 'remota_hablo' }, lines: [
          { who: 'remota', text: 'Hola. Yo soy Remota: guardo una copia de este árbol en un servidor lejano. Si algún día se quema tu laptop, el código sigue aquí.' },
          { who: 'remota', text: 'Tú haces commits en tu máquina; con git push me los mandas, y con git pull te traes los de tus compañeros. Git es el programa; GitHub, un lugar como yo.' },
        ], actions: [{ flag: 'remota_hablo' }, { codex: 'concepto:git_remoto' }] },
        { lines: [{ who: 'remota', text: 'Mis servidores se llenan de comandos rotos. ¿Me ayudas a pescarlos?' }],
          choices: [
            { text: 'Pesca de comandos', actions: [{ minijuego: { tipo: 'pesca', rival: 'remota', title: 'Comandos rotos en la nube' }, onWin: [{ coins: 12 }] }] },
            { text: 'Ahora no' },
          ] },
      ],
    },
    { kind: 'sign', id: 'tallado_main', x: 20, z: 17, model: 'sign',
      talks: [{ lines: [
        { who: 'narrador', text: 'Tallado en la corteza, como un git log:' },
        { who: 'narrador', text: '«a1b2c3d Primer commit · 4d5e6f7 Agrega el login · 9f8e7d6 Arregla la suma de notas · 0000000 asdf»' },
        { who: 'narrador', text: 'El último está rayado encima: «¿quién escribió asdf?»' },
      ], actions: [{ codex: 'concepto:git_init' }] }] },
    { kind: 'sign', id: 'tallado_arreglo', x: 33, z: 20, model: 'sign',
      talks: [{ lines: [{ who: 'narrador', text: 'Una flecha tallada: «Esta rama vuelve al tronco. Las buenas ramas siempre vuelven: se llama merge».' }], actions: [{ codex: 'concepto:git_merge' }] }] },
    { kind: 'chest', id: 'cofre_login', x: 9, z: 13, items: [{ id: 'galleta', qty: 2 }], coins: 20 },
    { kind: 'chest', id: 'cofre_arreglo', x: 35, z: 20, items: [{ id: 'cafe', qty: 1 }], coins: 15, hidden: true },
    { kind: 'enemy', id: 'git_untracked_grupo', x: 21, z: 24, group: ['untracked', 'untracked'], level: 2, spread: 2 },
    { kind: 'enemy', id: 'git_heads', x: 9, z: 18, group: ['detached_head', 'detached_head'], level: 2, spread: 2 },
    { kind: 'enemy', id: 'git_asdf_grupo', x: 34, z: 17, group: ['commit_asdf', 'untracked'], level: 3, spread: 2 },
    {
      kind: 'enemy', id: 'jefe_conflicto', x: 21, z: 4, group: ['conflicto_merge'], level: 4, boss: true, if: { flag: 'git_consola' },
      intro: [
        { who: 'conflicto_merge', text: '<<<<<<< HEAD ¡Esta línea es mía! ======= ¡No, es MÍA! >>>>>>> login' },
        { who: 'narrador', text: 'Es el espíritu de Git, partido en dos por un conflicto que nadie resolvió. Véncelo y elige: así queda libre.' },
      ],
      onWin: [{ flag: 'git_libre' }, { celebre: 'git' }, { fichas: 2 }, { codex: 'concepto:git_merge' }],
    },
    { kind: 'sign', id: 'nudo_cerrado', x: 21, z: 9, model: 'oculto', if: { notFlag: 'git_consola' },
      talks: [{ lines: [{ who: 'narrador', text: 'Las ramas están enredadas y no dejan pasar. Una etiqueta: «Primero, la consola de la rama login».' }] }] },
    {
      kind: 'npc', id: 'git_libre_npc', x: 24, z: 5, unit: 'c_git', facing: 0, if: { flag: 'git_libre' },
      talks: [{ lines: [
        { who: 'c_git', text: 'Por fin una sola versión. Gracias por elegir. Ahora el árbol puede crecer: cada rama vuelve al tronco.' },
        { who: 'narrador', text: 'Git se une a ti como espíritu de tecnología. Llévalo contigo desde «Célebres» → «Tecnologías». Su maestría sube peleando juntos y acertando retos de Git y la terminal.' },
      ] }],
    },
  ],
};

const quests: QuestDef[] = [{
  id: 'arbol_git', name: 'Las ramas enredadas', startIf: { flag: 'zona:arbol' },
  steps: [
    { text: 'Habla con Commitín en las raíces', done: { flag: 'commitin_hablo' }, target: 'npc_commitin', zone: 'arbol' },
    { text: 'Domina la consola de la rama login', done: { flag: 'git_consola' }, target: 'consola_login', zone: 'arbol' },
    { text: 'Resuelve el Conflicto de Merge en el nudo', done: { flag: 'git_libre' }, target: 'jefe_conflicto', zone: 'arbol' },
  ],
  reward: [{ fichas: 1 }, { coins: 30 }],
}];

export const GIT: FieldDef = {
  id: 'git', name: 'El Árbol de las Ramas', subtitle: 'Tecnología: Git y la terminal', color: '#f05033',
  ui: { accent: '#f05033', accent2: '#6e5494' },
  energyName: 'Concentración', coinName: 'Créditos', lang: 'bash', tech: 'git',
  units, abilities, items: [], maps: [arbol], concepts, challenges, topics: TOPICS, quests,
};
