// Minijuegos: duelo de preguntas, reparar (u ordenar) y pesca de bugs. Salen del banco de retos de cada campo, así
// que sirven igual en programación que en ciencia o historia: lo que cambia son los datos (retos 'reparar' y 'pesca').
// Se juegan en un reto de un compañero o profe (acción `minijuego`) o en plena pelea (paso de especial o fase).
// `short`: versión corta para la pelea (una ronda, menos tiempo).
import type { ChallengeDef, MinigameDef } from '../data/types';
import { getConcept, getUnit } from '../data/registry';
import { pickChallenges, recordChallenge } from '../game/challenges';
import { audio } from '../audio/audio';
import { askChallenge, codeBlock, langOf } from './challenge';
import { portrait } from './portrait';
import { h, mount } from './dom';
import { commandMatches } from '../game/terminal';
import { applyOp, parseOp, removalIndex, runDfa } from '../game/estructuras';
import { ALGO_NAME, CARDS, schedule, type Card } from '../game/modelos';
import { fillQuery, runSql, sameResult, type SqlResult, type SqlTable } from '../game/sql';
import { ANGLES, SPEEDS, options as trayOptions, shoot, type Shot } from '../game/fisica';
import { answerOf, LIBRETA, pct } from '../game/relatividad';
import { answerOf as lunaAnswer, MOONS, moonAt, SLOTS } from '../game/lunas';
import { complemento, mezcla, PARDO, WHEEL } from '../game/color';
import { alturaLejos, ALTO, ANCHO, DIRS, sombraDe } from '../game/perspectiva';
import { horasPorDia, jornadas, minimoDe, PARTE_COLOR } from '../game/fresco';
import { answerOf as sekedAnswer, PALMOS, palmosTxt, rango as sekedRango, sekedDe, type SekedDef } from '../game/seked';
import { answerOf as culAnswer, cadena as culCadena, type CultivoDef } from '../game/cultivo';
import { alturaDe, barrasDe, cuantos as comCuantos, cuenta as comCuenta, esSilencio, figuraQueFalta, largo as comLargo, NOMBRE as FIG_NOMBRE, NOTAS as FIG_NOTAS, sumas as comSumas, tiempos as comTiempos, total as comTotal, VALOR as FIG_VALOR, type CompasDef, type Figura } from '../game/compas';
import { esquema as versoEsquema, limpio as limpioVerso, medir as versoMedir, rimanCon as versoRimanCon, silabas as versoSilabas, type VersoDef } from '../game/verso';
import { bonita as notaBonita, esTriada, hz as teclaHz, intervalo as acIntervalo, negra as teclaNegra, nombreTriada, opcionesIntervalo, PASOS, posiciones as acPosiciones, teclasTriada, tipoDe, TIPOS, triada, type AcordeDef } from '../game/acorde';
import { fmtAnio, opcionesFecha, ordenBien as corteOrdenBien, respuestaRitmo, secuencia as corteSecuencia, type CorteDef } from '../game/corte';
import { dias as recuaDias, largo as recuaLargo, masCorto as recuaMasCorto, respuestaRecua, vecinos as recuaVecinos, type RecuaDef } from '../game/recua';
import { EJES, ejesDe, opcionesDoblar, parse as simParse, visible as simVisible, type Eje, type Grid as SimGrid, type SimetriaDef } from '../game/simetria';
import { llegada as navLlegada, NOMBRE_RUMBO, recorrido as navRecorrido, respuestaVelocidad, ROSA, rumboFinal, type NavegacionDef, type Rumbo } from '../game/navegacion';
import { alturaDe as astAlturaDe, conicaDe, CONICAS, NOMBRE_CONICA, respuestaAstrolabio, type AstrolabioDef, type Conica } from '../game/astrolabio';
import { acierta, tarjetas, type DialogoDef } from '../game/dialogo';
import { DATOS, diaAcceso, NOMBRE_DATO, opcionesClinica, sanaron, senales, type ClinicaDef } from '../game/clinica';
import { angulosDibujo, esLargo, incognita, mcd, pasosMcd, PIDE_FIGURA, type ReglaDef } from '../game/regla';
import { mezcla as aedoMezcla, NOMBRE_PARTE, ordenBien, paresBien, PARTES, partesBien, type AedoDef, type Parte } from '../game/aedo';
import { conOpcion, correr, opcionCorrecta, secuencia, textoCarta, valorFinal, type Carta, type MaquinaDef } from '../game/maquina';
import { compatibles as repCompatibles, minimo as repMinimo, papeles as repPapeles, primerChoque, repartoCon, type RepartoDef } from '../game/reparto';
import { answerOf as triAnswer, glifos, valor as triValor, GLIFOS, type TributoDef } from '../game/tributo';
import { answerOf as calAnswer, DIAS_EGIPCIO, unidadDe as calUnidad, type CalendarioDef } from '../game/calendario';
import { answerOf as tiposAnswer, cajaDe, formaDe, impreso, pistaDe, type TiposDef } from '../game/tipos';
import { answerOf as quipuAnswer, nudos, POSICIONES, posicionesDe, valor } from '../game/quipu';
import { cuadro, cuantasDom, domDe4, gametos, GENOS, genoTxt, muestra, padresSirven, RASGOS, type Geno, type RasgoId } from '../game/herencia';
import { CAIDAS, CAUDALES, maxCaudal, modoOf, potencia, soluciones, sirve } from '../game/agua';
import { minTurns, parseGrid, sides, solve, solved, type Cell } from '../game/circuito';
import { BEAKS, BEAK_ORDER, FOODS, fits, nextGen, present, survivors, type Beak, type Pop } from '../game/evolucion';
import { COEF, ELEMENTS, balanced, common, parseFormula, pretty, tally } from '../game/quimica';

export interface MinigameOpts { short?: boolean; title?: string; color?: string }

export const MINIGAME_NAMES = { duelo: 'Duelo de preguntas', reparar: 'Reparar el código', pesca: 'Pesca de bugs', terminal: 'La terminal', vista: 'Vista previa', clase: 'Armar la clase', estructura: 'Estructuras de datos', automata: 'El autómata', planificador: 'El planificador', er: 'Entidad-relación', sql: 'La consulta', capas: 'Las capas', trayectoria: 'Trayectoria', ecuacion: 'Balancear la ecuación', pico: 'El pico justo', circuito: 'Cerrar el circuito', relojes: 'Relojes y trenes', lunas: 'Las lunas de Júpiter', agua: 'Agua y energía', color: 'La rueda de colores', herencia: 'El cuadro de los cruces', perspectiva: 'La perspectiva', quipu: 'El quipu', fresco: 'El fresco', seked: 'El seked', tipos: 'La caja de tipos', calendario: 'El calendario', tributo: 'El tributo', cultivo: 'El cultivo', compas: 'El compás', reparto: 'El reparto', verso: 'El verso', acorde: 'El acorde', corte: 'El corte', recua: 'La recua', simetria: 'El papel picado', navegacion: 'La carta náutica', astrolabio: 'El astrolabio', maquina: 'La máquina analítica', aedo: 'El aedo', regla: 'La regla y el compás', clinica: 'La historia clínica', dialogo: 'El diálogo' } as const;
const RULES = {
  duelo: 'Responden los dos a la vez. Si aciertas antes que tu rival, pierde un corazón; si te equivocas o te gana de mano, lo pierdes tú.',
  reparar: 'Toca la línea que tiene el error y elige cómo arreglarla. A veces toca ordenar los pasos.',
  pesca: 'Pasan líneas flotando. Atrapa las que tienen error (tócalas) y deja ir las que están bien.',
  terminal: 'Escribe los comandos que pide cada misión y aprieta Enter. Si te trabas, la terminal te da una pista.',
  clase: 'Pasa el diagrama a código: toca cada hueco y elige la línea correcta (o usa 1-4). Al llenar todos, comprueba.',
  estructura: 'Llegan operaciones una por una. Las que meten algo se hacen solas; cuando toca sacar, toca (o elige con 1-9) el elemento que sale.',
  automata: 'El autómata lee la palabra letra por letra siguiendo las flechas. Si termina en un estado final (doble círculo), la acepta. ¿Acepta o rechaza? (A / R)',
  planificador: 'Llegan procesos. Cada vez que la CPU queda libre, elige (o toca 1-9) el proceso que pondría el algoritmo. Se arma el diagrama de Gantt.',
  er: 'Mira las entidades y elige la cardinalidad de cada relación: uno a uno, uno a muchos, muchos a uno o muchos a muchos. Al terminar, comprueba.',
  sql: 'Mira las tablas y el resultado que se busca. Toca cada hueco de la consulta y elige la línea (o usa 1-4). Al llenarlos, ejecútala: tiene que dar lo mismo.',
  pico: 'Mira qué comida hay en la isla y marca los pinzones que sobreviven esta generación (teclas 1 a 4), luego Enter. Sobreviven los que tienen el pico justo para esa comida: tienen crías y se multiplican; los demás pasan hambre. Puedes equivocarte una vez por isla (ninguna en plena pelea).',
  lunas: 'Mira las noches que anotó Galileo: los puntitos junto a Júpiter van y vienen. Cada luna repite su camino cada vuelta. Pon la luna marcada donde estará la noche siguiente (← → y Enter). Dos intentos por noche (uno en plena pelea).',
  agua: 'El agua que cae mueve la turbina. Potencia (kW) ≈ 10 × caudal (m³/s) × caída (m). Elige cuánta agua dejas pasar (↑ ↓) o desde qué altura cae (← →) para dar justo lo que pide el pueblo, y deja en el río el agua de las chacras. Enter comprueba. Dos intentos por pueblo (uno en plena pelea).',
  perspectiva: 'Dibuja como Leonardo. Las líneas que se alejan se juntan en el punto de fuga, sobre el horizonte: márcalo (toca el lienzo o usa las flechas). Lo lejano se ve más chico: dale a la figura lejana el alto justo (↑ ↓). Y la sombra cae del lado contrario a la luz: elige hacia dónde (← →). Trazar (Enter) comprueba. Dos intentos por boceto (uno en plena pelea).',
  fresco: 'Pinta como Miguel Ángel: sobre yeso fresco. Cada mañana se pone solo el yeso que alcanzas a pintar antes de que se seque: una jornada. Reparte la franja en jornadas sin pasarte de las horas que aguanta el yeso, usando las menos jornadas posibles (toca entre dos partes para cortar, o ← → y Espacio). A veces solo hay que decir cuántas jornadas hacen falta (↑ ↓). Enter comprueba. Dos intentos por franja (uno en plena pelea).',
  tipos: 'Imprime como Gutenberg. Cada letra es una pieza de metal con su cara al revés, como en un espejo: la forma se compone de derecha a izquierda y, al apretarla contra el papel, sale al derecho. Ojo con la b y la d, la p y la q: en el espejo se cambian. Toca las piezas de la caja (o escribe las letras), ⌫ quita la última y Enter imprime. Dos intentos por línea (uno en plena pelea).',
  tributo: 'Cuenta como un tlacuilo. Los mexicas contaban de veinte en veinte, y en las listas de tributo pintaban cada número con cuatro signos: el punto vale 1, la bandera 20, la pluma 400 (20 banderas) y la bolsa 8000 (20 plumas). Lee una cuenta pintada, o píntala tú con la menor cantidad de signos: ◀ ▶ eligen el signo, ↑ ↓ (o − +) suman y quitan, y Enter comprueba. Dos intentos por cuenta (uno en plena pelea).',
  reparto: 'Reparte como Shakespeare. Una compañía tenía pocos actores y muchos papeles, así que cada actor hacía varios. La regla: dos papeles que están juntos en una escena no los puede hacer el mismo actor. Mira la tabla de escenas y elige qué papel puede doblar un actor, cuenta cuántos actores hacen falta como mínimo (− +) o toca cada papel para darle un actor sin que nadie choque (flechas y espacio). Enter comprueba. Dos intentos por obra (uno en plena pelea).',
  verso: 'Mide como Cervantes. Para contar las sílabas de un verso, junta la vocal del final de una palabra con la del principio de la siguiente (sinalefa), y mira la última palabra: si es aguda, suma una; si es esdrújula, resta una. La rima consonante repite todo desde la vocal fuerte; la asonante, solo las vocales.',
  acorde: 'Toca como Mozart. En el teclado, de una tecla a la siguiente (blanca o negra) hay un semitono. Un intervalo se nombra por las letras que abarca (de Do a Mi, tercera) y por los semitonos que mide (cuatro: tercera mayor; tres: tercera menor). Una tríada son tres notas de tercera en tercera: mayor con 4 + 3 semitonos, menor con 3 + 4, disminuida con 3 + 3 y aumentada con 4 + 4.',
  regla: 'Demuestra como Euclides. Los ángulos de un triángulo suman 180°; los de un lado de una recta, también. Los opuestos por el vértice y los alternos entre paralelas son iguales. En el triángulo rectángulo, hipotenusa² = cateto² + cateto². Para la medida común de dos números, quita el menor del mayor todas las veces que se pueda y sigue con lo que sobra, hasta que no sobre nada. Y en una demostración, cada paso se apoya en algo: elige su razón.',
  dialogo: 'Pregunta como Sócrates. Para romper una definición alcanza con un contraejemplo: algo que lo es y ella deja afuera, o algo que no lo es y ella deja entrar. Dos o tres frases se contradicen si no pueden ser todas ciertas a la vez. Y un argumento falla cuando la conclusión no se apoya en lo que dice antes, aunque suene bien. Elige con el ratón o con los números, y responde con Enter.',
  clinica: 'Observa como Hipócrates. Un síntoma lo siente y lo cuenta el enfermo; un signo lo puede ver, tocar u oír otra persona. Una fiebre que vuelve se reconoce contando los días entre un pico y otro. Para diagnosticar, descarta: queda el cuadro que tiene todo lo que tiene el enfermo y nada de lo que no. Y para saber si un remedio sirve, hay que comparar con quienes no lo tomaron. Es un juego: si te sientes mal, consulta a un médico.',
  aedo: 'Canta como un aedo. Une cada epíteto con su héroe, pon los episodios en el orden en que pasaron (el poema no siempre los cuenta así) y di de cada uno si es del planteamiento, del nudo o del desenlace.',
  maquina: 'Programa como Ada Lovelace. El Almacén guarda los números en variables (V1, V2…). Cada tarjeta toma dos variables, hace la cuenta en el Molino y guarda el resultado en la variable de la flecha: lo que había ahí se borra. Sigue las tarjetas en orden; si un grupo de tarjetas se repite, es un ciclo: síguelo tantas veces como dice.',
  astrolabio: 'Mide como Hipatia. Con el polo del cielo, la latitud es su altura sobre el horizonte; con el sol del mediodía, latitud = 90 − altura + declinación. Eratóstenes midió la Tierra: si el sol cambia tantos grados entre dos ciudades, su distancia es esa parte de los 360° de la vuelta. Y un plano que corta un cono da un círculo, una elipse, una parábola o una hipérbola según cuánto se incline.',
  navegacion: 'Navega como Grau. Un nudo es una milla por hora: millas = nudos × horas. Estribor es la derecha y babor la izquierda, mirando a la proa; cada 45° es un rumbo de la rosa. Y para saber dónde quedó el buque, sigue los tramos uno por uno.',
  simetria: 'Recorta como en Coyoacán. Lo que hay de un lado del eje, del otro lado está igual pero al revés, como en un espejo. Al doblar un papel y cortarlo, el corte se repite reflejado del otro lado del doblez.',
  recua: 'Viaja como Túpac Amaru, que era arriero. Si la carga no entra justa, hace falta una mula más. Las mulas caminan unas pocas leguas por día y descansan. Y el camino con menos pueblos no siempre es el más corto: suma las leguas de cada tramo.',
  corte: 'Excava como Tello. La tierra se va juntando en capas: la de abajo llegó primero y es la más antigua. Un hoyo es más nuevo que las capas que corta. Ordena las capas por edad, di entre qué fechas queda una capa o calcula cuánto tiempo pasó según los centímetros de tierra.',
  compas: 'Escribe como Beethoven. Cada figura dura distinto: la redonda 4 tiempos, la blanca 2, la negra 1 y la corchea medio; el puntillo le suma la mitad. En 4/4 caben cuatro tiempos por compás, en 3/4 tres y en 2/4 dos. Pon las barras donde se llena cada compás (toca entre las notas, o las flechas y espacio), elige la figura que le falta al último o cuenta los compases (− +). Escuchar toca el ritmo. Enter comprueba. Dos intentos por pentagrama (uno en plena pelea).',
  cultivo: 'Cuenta como Pasteur. Un microbio no crece: se parte en dos, y cada mitad vuelve a partirse. Cada tanto se duplican: uno, dos, cuatro, ocho… Di cuántos habrá después de un rato o cuántos había antes (con los números o el teclado), o mueve el reloj (− +, o las flechas) hasta el minuto en que llegan a la cuenta. Enter comprueba. Dos intentos por placa (uno en plena pelea).',
  calendario: 'Cuenta como Sosígenes. El año egipcio tiene 365 días, pero el sol tarda 365 y un cuarto: el calendario se atrasa un cuarto de día por año, un día entero cada 4 años, y la salida de Sirio se va corriendo. El calendario juliano lo arregla con un día bisiesto cada 4 años. Halla el atraso, los años o los días: escribe el número (o cambia con ↑ ↓) y Enter comprueba. Dos intentos por cuenta (uno en plena pelea).',
  seked: 'Mide como Hemiunu. Los egipcios no medían ángulos: la pendiente de una pirámide era su seked, cuántos palmos se adelanta la cara por cada codo que sube (un codo real son 7 palmos). Seked = media base × 7 ÷ alto. Halla el seked, el alto o la base: cambia el número con ↑ ↓ (o los botones) o escríbelo, y Enter comprueba. Dos intentos por pirámide (uno en plena pelea).',
  quipu: 'Cuenta como un quipucamayoc. Cada cuerda guarda un número: arriba los millares, luego las centenas y las decenas, con nudos simples; abajo las unidades, con un nudo largo de tantas vueltas como el número (el 1 es un nudo en ocho). Donde no hay nudos, hay un cero. Lee la cuerda, anuda el número o anuda la cuerda de arriba con la suma de todas. Elige la posición (← →), cambia los nudos (↑ ↓ o los botones) y Enter comprueba. Dos intentos por cuerda (uno en plena pelea).',
  herencia: 'Cada planta lleva dos letras para un rasgo, una de cada padre. La mayúscula (dominante) se ve aunque venga sola; la minúscula (recesiva), solo si vienen dos. Llena el cuadro (cada casilla junta la letra de su fila con la de su columna), cuenta cuántos hijos muestran el rasgo o elige a los padres. Toca para cambiar (o ← → y ↑ ↓) y luego Cruzar. Dos intentos por cruce (uno en plena pelea).',
  color: 'Mira lo que pide el cuadro. A veces hay que mezclar dos pinturas de la paleta para lograr un color (dos vecinas en la rueda dan la del medio); otras, elegir en la rueda su complementario, el opuesto, que lo hace brillar. Toca los colores (o usa ← → y Espacio) y luego Pintar. Dos intentos por cuadro (uno en plena pelea).',
  relojes: 'Un tren pasa muy rápido por el andén. Visto desde el andén, el reloj del tren va más lento. Mira la velocidad, busca en la libreta cuántos tics da el reloj del tren por cada 10 del andén, y pon cuánto marca el reloj que falta (← → y Enter). Dos intentos por tren (uno en plena pelea).',
  circuito: 'Toca las piezas de cable para girarlas (o muévete con las flechas y gira con Espacio). La corriente sale del + de la pila y vuelve por el −: prende los focos marcados con ✓ y deja apagados los ✗. Ojo con el cortocircuito. Tienes un límite de giros.',
  ecuacion: 'Cambia los números de adelante (← → eliges la sustancia, ↑ ↓ el número) hasta que haya los mismos átomos de cada color a los dos lados, y comprueba con Enter. Vale la respuesta con los números más chicos. Tienes tres comprobaciones (dos en plena pelea).',
  trayectoria: 'Elige el ángulo (← →) y la fuerza (↑ ↓) y lanza con Enter. La manzana tiene que caer en la canasta: tienes cuatro intentos por tiro (dos en plena pelea), y cada intento deja su estela.',
  capas: 'Llegan piezas una por una. Mándalas a su capa o a su grupo tocándolo (o con 1-7). Lee bien cada pieza: algunas se parecen.',
  vista: 'Escribe (o elige) el pedazo de código que falta hasta que tu página se vea igual a la meta. Tienes tres intentos por página.',
} as const;

const shuffle = <T>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Juega un minijuego y devuelve si se ganó. */
export async function playMinigame(def: MinigameDef, opts: MinigameOpts = {}): Promise<boolean> {
  const shell = new Shell(def, opts);
  try {
    await shell.intro();
    const ok = def.tipo === 'duelo' ? await duel(shell, def, opts) : def.tipo === 'reparar' ? await repair(shell, def, opts)
      : def.tipo === 'terminal' ? await terminal(shell, def, opts) : def.tipo === 'vista' ? await vista(shell, def, opts) : def.tipo === 'clase' ? await armarClase(shell, def, opts)
      : def.tipo === 'estructura' ? await estructuras(shell, def, opts) : def.tipo === 'automata' ? await automata(shell, def, opts)
      : def.tipo === 'planificador' ? await planificador(shell, def, opts) : def.tipo === 'er' ? await entidadRelacion(shell, def, opts) : def.tipo === 'sql' ? await consulta(shell, def, opts) : def.tipo === 'capas' ? await capas(shell, def, opts) : def.tipo === 'trayectoria' ? await trayectoria(shell, def, opts) : def.tipo === 'ecuacion' ? await ecuacion(shell, def, opts) : def.tipo === 'pico' ? await picoJusto(shell, def, opts) : def.tipo === 'circuito' ? await circuito(shell, def, opts) : def.tipo === 'relojes' ? await relojes(shell, def, opts) : def.tipo === 'lunas' ? await lunas(shell, def, opts) : def.tipo === 'agua' ? await aguaEnergia(shell, def, opts) : def.tipo === 'color' ? await ruedaColores(shell, def, opts) : def.tipo === 'herencia' ? await cuadroCruces(shell, def, opts) : def.tipo === 'perspectiva' ? await perspectiva(shell, def, opts) : def.tipo === 'quipu' ? await quipu(shell, def, opts) : def.tipo === 'fresco' ? await fresco(shell, def, opts) : def.tipo === 'seked' ? await seked(shell, def, opts) : def.tipo === 'tipos' ? await tipos(shell, def, opts) : def.tipo === 'calendario' ? await calendario(shell, def, opts) : def.tipo === 'tributo' ? await tributo(shell, def, opts) : def.tipo === 'cultivo' ? await cultivo(shell, def, opts) : def.tipo === 'compas' ? await compas(shell, def, opts) : def.tipo === 'reparto' ? await reparto(shell, def, opts) : def.tipo === 'verso' ? await verso(shell, def, opts) : def.tipo === 'acorde' ? await acorde(shell, def, opts) : def.tipo === 'corte' ? await corte(shell, def, opts) : def.tipo === 'recua' ? await recua(shell, def, opts) : def.tipo === 'simetria' ? await simetria(shell, def, opts) : def.tipo === 'navegacion' ? await navegacion(shell, def, opts) : def.tipo === 'astrolabio' ? await astrolabio(shell, def, opts) : def.tipo === 'maquina' ? await maquina(shell, def, opts) : def.tipo === 'aedo' ? await aedo(shell, def, opts) : def.tipo === 'regla' ? await regla(shell, def, opts) : def.tipo === 'clinica' ? await clinica(shell, def, opts) : def.tipo === 'dialogo' ? await dialogo(shell, def, opts) : await fishing(shell, def, opts);
    await shell.verdict(ok);
    return ok;
  } finally { shell.close(); }
}

/** El marco común: título, rival, cuerpo y teclas (se limpian al cerrar). */
class Shell {
  box: HTMLElement;
  body = h('div', { class: 'mg-body' });
  head = h('div', { class: 'mg-head' });
  private el: HTMLElement;
  private keys: ((e: KeyboardEvent) => void) | null = null;
  private onKey = (e: KeyboardEvent) => {
    // Lo que se escribe en un campo de texto llega al campo (el propio campo frena que siga hacia el juego)
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    e.stopPropagation(); this.keys?.(e);
  };
  constructor(public def: MinigameDef, public opts: MinigameOpts) {
    const rival = def.rival ? getUnit(def.rival) : null;
    this.head.append(h('div', { class: 'mg-title' }, h('small', null, MINIGAME_NAMES[def.tipo]), h('b', null, opts.title ?? def.title ?? MINIGAME_NAMES[def.tipo])),
      ...(rival ? [h('div', { class: 'mg-rival' }, h('img', { src: portrait(`npc:${rival.id}`, rival.model), alt: '' }), h('span', null, rival.name))] : []));
    this.box = h('div', { class: `panel mg mg-${def.tipo}`, style: { '--c': opts.color ?? 'var(--accent)' } }, this.head, this.body);
    this.el = mount(h('div', { class: 'modal ch-modal mg-modal' }, this.box));
    window.addEventListener('keydown', this.onKey, true);
  }
  setKeys(fn: ((e: KeyboardEvent) => void) | null) { this.keys = fn; }
  /** Un botón grande que se aprieta con Enter o Espacio. */
  button(label: string): Promise<void> {
    return new Promise((res) => {
      const b = h('button', { class: 'btn primary big', onclick: () => { this.setKeys(null); res(); } }, label);
      this.body.append(h('div', { class: 'mg-foot' }, b));
      this.setKeys((e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } });
      setTimeout(() => (b as HTMLButtonElement).focus(), 30);
    });
  }
  async intro() {
    this.body.replaceChildren(h('p', { class: 'mg-rules' }, RULES[this.def.tipo]));
    await this.button(this.opts.short ? '¡Acepto el reto!' : '¡Empezar!');
  }
  async verdict(ok: boolean) {
    audio.play(ok ? 'good' : 'bad');
    this.box.classList.add(ok ? 'ok' : 'bad');
    const rival = this.def.rival ? getUnit(this.def.rival).name : '';
    this.body.prepend(h('div', { class: 'ch-verdict big' }, ok ? '¡Ganaste!' : rival ? `Ganó ${rival}` : 'Esta vez no'));
    await this.button('Continuar');
  }
  close() { window.removeEventListener('keydown', this.onKey, true); this.el.remove(); }
}

// ----- Duelo de preguntas -----

async function duel(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const rivalName = def.rival ? getUnit(def.rival).name : 'Tu rival';
  const skill = def.skill ?? 0.5;
  const lives = opts.short ? 1 : 3;
  let me = lives, them = lives, round = 0;
  const seen: string[] = [];
  const hearts = (n: number) => '♥'.repeat(n) + '♡'.repeat(lives - n);
  while (me > 0 && them > 0 && round < 9) {
    round++;
    const [c] = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, exclude: seen, kinds: ['opcion', 'vf', 'imprime'] }, 1);
    if (!c) break;
    seen.push(c.id);
    const limit = opts.short ? 15 : 20;
    // El rival responde más rápido y mejor cuanto más hábil es
    const rivalAt = (12 - skill * 7) * (0.75 + Math.random() * 0.5);
    const rivalRight = Math.random() < 0.45 + skill * 0.45;
    const score = h('div', { class: 'mg-score' }, h('span', { class: 'mg-me' }, `Tú ${hearts(me)}`), h('span', null, `Ronda ${round}`), h('span', { class: 'mg-them' }, `${hearts(them)} ${rivalName}`));
    const bar = h('div', { class: 'mg-timer' }, h('i'));
    const note = h('div', { class: 'mg-note' });
    const opts2 = h('div', { class: `ch-options ${c.kind === 'vf' ? 'two' : ''}` });
    sh.body.replaceChildren(score, bar, h('div', { class: 'ch-prompt' }, c.prompt), c.code ? codeBlock(c.code, { lang: langOf(c) }) : '', opts2, note);
    const result = await new Promise<'me' | 'them' | 'wrong' | 'time'>((res) => {
      let done = false, rivalOut = false;
      const t0 = performance.now();
      const finish = (r: 'me' | 'them' | 'wrong' | 'time') => { if (done) return; done = true; cancelAnimationFrame(raf); res(r); };
      const choices: [string, boolean][] = c.kind === 'vf' ? [['Verdadero', c.answer === true], ['Falso', c.answer === false]]
        : shuffle(c.options!.map((o, i) => [o, i === c.answer] as [string, boolean]));
      const btns = choices.map(([label, right], k) => h('button', { class: `btn ch-opt ${c.kind === 'imprime' ? 'mono' : ''}`, onclick: (e: Event) => {
        if (done) return;
        (e.currentTarget as HTMLElement).classList.add(right ? 'right' : 'wrong');
        finish(right ? 'me' : 'wrong');
      } }, h('span', { class: 'kbd' }, c.kind === 'vf' ? (k ? 'F' : 'V') : String(k + 1)), label));
      opts2.replaceChildren(...btns);
      sh.setKeys((e) => {
        const n = c.kind === 'vf' ? ({ v: 1, f: 2 } as Record<string, number>)[e.key.toLowerCase()] : Number(e.key);
        if (n >= 1 && n <= btns.length) (btns[n - 1] as HTMLButtonElement).click();
      });
      let raf = 0;
      const tick = () => {
        const t = (performance.now() - t0) / 1000;
        (bar.firstChild as HTMLElement).style.width = `${Math.max(0, 100 - (t / limit) * 100)}%`;
        if (!rivalOut && t >= rivalAt) {
          if (rivalRight) { finish('them'); return; }
          rivalOut = true;
          note.textContent = `${rivalName} respondió mal. ¡Ahora es tuya!`;
        }
        if (t >= limit) { finish('time'); return; }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    sh.setKeys(null);
    const ok = result === 'me';
    recordChallenge(c, ok);
    if (ok) them--; else me--;
    audio.play(ok ? 'good' : 'bad');
    // Marcar la correcta y explicar
    opts2.querySelectorAll('.ch-opt').forEach((b) => (b as HTMLButtonElement).disabled = true);
    const rightLabel = c.kind === 'vf' ? (c.answer ? 'Verdadero' : 'Falso') : c.options![c.answer as number];
    opts2.querySelectorAll('.ch-opt').forEach((b) => { if (b.textContent?.slice(1) === rightLabel) b.classList.add('right'); });
    note.replaceChildren(
      h('div', { class: 'ch-verdict' }, ok ? '¡Le ganaste de mano!' : result === 'them' ? `${rivalName} respondió primero` : result === 'time' ? 'Se acabó el tiempo' : 'No era esa'),
      h('div', { class: 'ch-explain' }, c.explain));
    await sh.button(me > 0 && them > 0 ? 'Siguiente' : 'Ver resultado');
  }
  return them < me || them === 0;
}

// ----- Reparar (y ordenar) -----

async function repair(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const n = opts.short ? 1 : 3;
  const fixes = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['reparar'] }, n);
  // Fuera de la pelea, una de las rondas es ordenar los pasos (si hay)
  const order = opts.short ? [] : pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['ordenar'] }, 1);
  const rounds: ChallengeDef[] = order.length && fixes.length >= n ? [...fixes.slice(0, n - 1), order[0]] : fixes;
  let won = 0;
  for (const [i, c] of shuffle(rounds).entries()) {
    const label = `Ronda ${i + 1} de ${rounds.length} · llevas ${won}`;
    if (c.kind === 'ordenar') {
      sh.body.replaceChildren(h('div', { class: 'mg-score' }, label));
      if (await askChallenge(c, { title: 'Ordena los pasos', color: sh.opts.color })) won++;
      continue;
    }
    if (await repairRound(sh, c, label)) won++;
  }
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${won} de ${rounds.length} arreglados`));
  return won >= Math.ceil(rounds.length * 0.6);
}

function repairRound(sh: Shell, c: ChallengeDef, label: string): Promise<boolean> {
  return new Promise((res) => {
    const step = h('div', { class: 'mg-note' }, 'Paso 1: toca la línea con el error.');
    const opts = h('div', { class: 'ch-options' });
    let picked = -1;
    const showCode = () => codeBlock(c.code!, { active: picked, onLine: picked < 0 ? pickLine : undefined, lang: langOf(c) });
    let code = showCode();
    const end = async (ok: boolean) => {
      recordChallenge(c, ok);
      audio.play(ok ? 'good' : 'bad');
      const fixed = [...c.code!]; fixed[c.bug!] = c.options![c.answer as number];
      step.replaceChildren(h('div', { class: 'ch-verdict' }, ok ? '¡Arreglado!' : 'Todavía tiene el error'),
        h('div', { class: 'ch-explain' }, c.explain), h('div', { class: 'small muted' }, 'Así queda bien:'), codeBlock(fixed, { active: c.bug, lang: langOf(c) }));
      opts.replaceChildren();
      await sh.button('Seguir');
      res(ok);
    };
    function pickLine(i: number) {
      picked = i;
      const nc = showCode(); code.replaceWith(nc); code = nc;
      if (i !== c.bug) { code.querySelectorAll('.cl')[i]?.classList.add('wrong'); void end(false); return; }
      step.textContent = 'Paso 2: ¿cómo queda bien esa línea?';
      const order = shuffle(c.options!.map((_, k) => k));
      const btns = order.map((k, j) => h('button', { class: 'btn ch-opt mono', onclick: (e: Event) => {
        sh.setKeys(null);
        (e.currentTarget as HTMLElement).classList.add(k === c.answer ? 'right' : 'wrong');
        void end(k === c.answer);
      } }, h('span', { class: 'kbd' }, String(j + 1)), c.options![k]));
      opts.replaceChildren(...btns);
      sh.setKeys((e) => { const n = Number(e.key); if (n >= 1 && n <= btns.length) (btns[n - 1] as HTMLButtonElement).click(); });
    }
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label), h('div', { class: 'ch-prompt' }, c.prompt, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)), code, step, opts);
    sh.setKeys((e) => { const n = Number(e.key); if (picked < 0 && n >= 1 && n <= c.code!.length) pickLine(n - 1); });
  });
}

// ----- Pesca de bugs -----

interface Fish { text: string; bad: boolean; why?: string; from: ChallengeDef; el?: HTMLElement; x: number; lane: number; state: 'swim' | 'caught' | 'gone' | 'oops' }

async function fishing(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const sets = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['pesca'] }, opts.short ? 1 : 2);
  const fish: Fish[] = shuffle(sets.flatMap((c) => c.code!.map((text, i) => {
    const k = c.bugs!.indexOf(i);
    return { text, bad: k >= 0, why: k >= 0 ? c.why?.[k] : undefined, from: c, x: 0, lane: 0, state: 'swim' as const };
  })));
  const total = fish.filter((f) => f.bad).length;
  const pond = h('div', { class: 'mg-pond' });
  const hud = h('div', { class: 'mg-score' });
  let caught = 0, oops = 0;
  const showHud = () => hud.replaceChildren(h('span', null, `🐛 ${caught} de ${total}`), h('span', { class: oops ? 'mg-them' : '' }, `Errores: ${oops}`));
  showHud();
  sh.body.replaceChildren(hud, h('div', { class: 'ch-prompt' }, sets[0]?.prompt ?? 'Atrapa las líneas con error'), pond);
  const LANES = 4, SPEED = opts.short ? 0.2 : 0.16; // fracción del ancho por segundo
  const gap = opts.short ? 1.1 : 1.35;
  await new Promise<void>((res) => {
    let t = 0, last = performance.now(), next = 0, spawned = 0;
    const lanes = Array<number>(LANES).fill(-9);
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
      if (spawned < fish.length && t >= next) {
        const f = fish[spawned++];
        // El carril que se usó hace más tiempo (para que no se pisen)
        f.lane = lanes.indexOf(Math.min(...lanes)); lanes[f.lane] = t;
        f.x = 1;
        f.el = h('button', { class: `mg-fish ${f.from.code ? 'mono' : ''}`, style: { top: `${8 + f.lane * 23}%` }, onclick: () => {
          if (f.state !== 'swim') return;
          if (f.bad) { f.state = 'caught'; caught++; audio.play('good'); f.el!.classList.add('caught'); }
          else { f.state = 'oops'; oops++; audio.play('bad'); f.el!.classList.add('oops'); }
          showHud();
          setTimeout(() => f.el?.remove(), 500);
        } }, f.text);
        pond.append(f.el);
        next = t + gap * (0.8 + Math.random() * 0.4);
      }
      for (const f of fish) {
        if (!f.el || f.state !== 'swim') continue;
        f.x -= SPEED * dt;
        f.el.style.left = `${f.x * 100}%`;
        if (f.x < -0.9) { f.state = 'gone'; f.el.remove(); }
      }
      if (spawned >= fish.length && fish.every((f) => f.state !== 'swim')) { res(); return; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  // Cada set cuenta como un reto: bien si se pescaron todos sus bugs sin tocar líneas buenas
  for (const c of sets) recordChallenge(c, fish.filter((f) => f.from === c).every((f) => (f.bad ? f.state === 'caught' : f.state !== 'oops')));
  const ok = caught >= Math.ceil(total * 0.6) && oops <= Math.max(1, Math.floor(total / 2));
  sh.body.replaceChildren(hud, h('div', { class: 'mg-catch' }, h('b', null, 'Los bugs que pasaron:'),
    ...fish.filter((f) => f.bad).map((f) => h('div', { class: `mg-bug ${f.state === 'caught' ? 'ok' : 'miss'}` },
      h('code', null, f.text), h('span', null, `${f.state === 'caught' ? '✓' : '✗'} ${f.why ?? ''}`)))));
  await wait(150);
  return ok;
}

// ----- La terminal -----

async function terminal(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const sets = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['terminal'] }, opts.short ? 1 : 2);
  let clean = 0, total = 0;
  for (const [i, c] of sets.entries()) {
    const r = await terminalRound(sh, c, `Sesión ${i + 1} de ${sets.length}`);
    clean += r.clean; total += r.total;
  }
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${clean} de ${total} comandos sin ayuda`));
  return total > 0 && clean >= Math.ceil(total * 0.6);
}

function terminalRound(sh: Shell, c: ChallengeDef, label: string): Promise<{ clean: number; total: number }> {
  return new Promise((res) => {
    const tasks = c.tasks ?? [];
    let k = 0, fails = 0, clean = 0, cwd = c.cwd ?? '~';
    const screen = h('div', { class: 'term-screen' });
    const goal = h('div', { class: 'term-goal' });
    const promptEl = h('span', { class: 'term-prompt' });
    const input = h('input', { class: 'term-input', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Comando' }) as HTMLInputElement;
    const hint = h('button', { class: 'btn small', onclick: () => giveHint() }, 'Pista');
    const line = (text: string, cls = '') => { screen.append(h('div', { class: `term-line ${cls}` }, text)); screen.scrollTop = screen.scrollHeight; };
    const ps = () => `estudiante@uls:${cwd}$ `;
    const showGoal = () => {
      const t = tasks[k];
      goal.replaceChildren(h('b', null, `Misión ${k + 1}/${tasks.length}: `), t.goal);
      promptEl.textContent = ps();
    };
    // La pista no regala el comando: la primera palabra (en git, «git» y el comienzo de la segunda)
    const firstWord = (s: string) => { const w = s.split(' '); return w[0] === 'git' && w[1] ? `git ${w[1].slice(0, 2)}…` : `${w[0]}…`; };
    function giveHint() {
      const t = tasks[k];
      fails = Math.max(fails, 2);
      line(`# Pista: empieza con «${firstWord(t.accept[0])}»`, 'term-hint');
      input.focus();
    }
    const done = async () => {
      input.disabled = true; hint.remove();
      recordChallenge(c, clean === tasks.length);
      audio.play(clean === tasks.length ? 'good' : 'bad');
      goal.replaceChildren(h('div', { class: 'ch-verdict' }, clean === tasks.length ? '¡Todo sin ayuda!' : `${clean} de ${tasks.length} sin ayuda`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res({ clean, total: tasks.length });
    };
    const submit = () => {
      const t = tasks[k], typed = input.value;
      input.value = '';
      if (!typed.trim()) return;
      line(ps() + typed, 'term-cmd');
      if (t.accept.some((a) => commandMatches(typed, a))) {
        audio.play('good');
        for (const o of t.out ?? []) line(o);
        if (t.windows) line(`# En Windows: ${t.windows}`, 'term-win');
        if (fails < 2) clean++;
        if (t.cwd) cwd = t.cwd;
        k++; fails = 0;
        if (k >= tasks.length) void done(); else showGoal();
        return;
      }
      fails++;
      audio.play('bad');
      line(`${typed.split(' ')[0]}: no hace lo que pide la misión`, 'term-err');
      if (fails === 2) giveHint();
      if (fails >= 3) {
        line(`# Así era: ${t.accept[0].replace(/\*/g, 'mensaje')}`, 'term-hint');
        for (const o of t.out ?? []) line(o);
        if (t.cwd) cwd = t.cwd;
        k++; fails = 0;
        if (k >= tasks.length) void done(); else showGoal();
      }
    };
    input.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter') { e.preventDefault(); submit(); }
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), goal, screen,
      h('div', { class: 'term-row' }, promptEl, input, hint));
    showGoal();
    setTimeout(() => input.focus(), 60);
  });
}

// ----- Vista previa en vivo (HTML y CSS) -----

/** La página con el pedazo puesto en su marca (sin scripts ni atributos on…: solo se dibuja). */
export function fillPage(c: ChallengeDef, piece: string) {
  const p = c.page!;
  const clean = (x: string) => x.replace(/<\s*script[\s\S]*?(<\/\s*script\s*>|$)/gi, '').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  return { css: p.css.split(SLOT_CSS).join(piece).replace(/<\/?style/gi, ''), html: clean(p.html.split(SLOT_HTML).join(piece)) };
}
export const SLOT_CSS = '/*?*/';
export const SLOT_HTML = '<!--?-->';

/** Dibuja la página dentro de un shadow root: sus estilos no se escapan al juego. */
export function renderPage(host: HTMLElement, page: { html: string; css: string }) {
  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>:host{all:initial;display:block;contain:content;overflow:hidden;background:#fff;color:#222;font:14px/1.35 system-ui,sans-serif}
    .pv{padding:10px;min-height:100%;box-sizing:border-box} .pv *{box-sizing:border-box} ${page.css}</style><div class="pv">${page.html}</div>`;
}

const LOOK = ['color', 'background-color', 'font-size', 'font-weight', 'font-style', 'text-align', 'text-decoration-line', 'text-transform', 'display',
  'flex-direction', 'justify-content', 'align-items', 'flex-wrap', 'row-gap', 'column-gap', 'grid-template-columns', 'width', 'height',
  'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
  'border-top-width', 'border-top-style', 'border-top-color', 'border-left-width', 'border-top-left-radius', 'list-style-type', 'opacity', 'visibility'];
const ATTRS = ['href', 'src', 'alt', 'type', 'placeholder', 'value'];

/** ¿Se ven igual? Mismos elementos, mismos textos y atributos, y los mismos estilos calculados. */
export function sameLook(a: HTMLElement, b: HTMLElement): boolean {
  const ea = [...a.shadowRoot!.querySelectorAll('.pv *')], eb = [...b.shadowRoot!.querySelectorAll('.pv *')];
  if (ea.length !== eb.length) return false;
  const own = (el: Element) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent!.trim()).join(' ').replace(/\s+/g, ' ');
  return ea.every((x, i) => {
    const y = eb[i];
    if (x.tagName !== y.tagName || own(x) !== own(y)) return false;
    if (ATTRS.some((at) => (x.getAttribute(at) ?? '') !== (y.getAttribute(at) ?? ''))) return false;
    const sa = getComputedStyle(x), sb = getComputedStyle(y);
    return LOOK.every((p) => sa.getPropertyValue(p) === sb.getPropertyValue(p));
  });
}

async function vista(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['vista'] }, opts.short ? 1 : 3);
  let solved = 0;
  for (const [i, c] of list.entries()) if (await vistaRound(sh, c, `Página ${i + 1} de ${list.length}`)) solved++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${solved} de ${list.length} páginas iguales a la meta`));
  return list.length > 0 && solved >= Math.ceil(list.length * 0.6);
}

function vistaRound(sh: Shell, c: ChallengeDef, label: string): Promise<boolean> {
  return new Promise((res) => {
    const answer = c.options![c.answer as number];
    const inCss = c.page!.css.includes(SLOT_CSS);
    const goal = h('div', { class: 'pv-frame' }), mine = h('div', { class: 'pv-frame' });
    const editor = h('textarea', { class: 'pv-editor', spellcheck: 'false', autocapitalize: 'off', rows: 3, 'aria-label': 'Tu código' }) as HTMLTextAreaElement;
    editor.value = c.start ?? '';
    const info = h('div', { class: 'pv-info' }, 'Intentos: 3');
    let tries = 3, done = false, timer = 0;
    const draw = () => renderPage(mine, fillPage(c, editor.value));
    editor.addEventListener('input', () => { clearTimeout(timer); timer = window.setTimeout(draw, 120); });
    editor.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); check(); }
    });
    // El código fijo, con la marca donde va lo tuyo
    const ctx = (inCss ? c.page!.css : c.page!.html).split('\n').map((l) => l.replace(inCss ? SLOT_CSS : SLOT_HTML, inCss ? '/* ← lo tuyo va aquí */' : '<!-- ← lo tuyo va aquí -->'));
    const chips = h('div', { class: 'pv-chips' }, ...shuffle(c.options!).map((o) =>
      h('button', { class: 'btn small mono', onclick: () => { editor.value = o; draw(); editor.focus(); } }, o)));
    const checkBtn = h('button', { class: 'btn primary', onclick: () => check() }, 'Comprobar');
    const finish = async (ok: boolean) => {
      done = true;
      editor.disabled = true; checkBtn.remove(); chips.remove();
      recordChallenge(c, ok);
      audio.play(ok ? 'good' : 'bad');
      if (!ok) { editor.value = answer; draw(); }
      info.replaceChildren(h('div', { class: 'ch-verdict' }, ok ? '¡Igual a la meta!' : 'Así era:'), ...(ok ? [] : [h('code', { class: 'pv-sol' }, answer)]), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(ok);
    };
    function check() {
      if (done) return;
      draw();
      if (sameLook(goal, mine)) { void finish(true); return; }
      tries--;
      audio.play('bad');
      mine.classList.remove('shake'); void mine.offsetWidth; mine.classList.add('shake');
      if (tries <= 0) void finish(false);
      else info.textContent = `Todavía no se ve igual. Intentos: ${tries}`;
    }
    sh.body.replaceChildren(
      h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt),
      h('div', { class: 'pv-panes' }, h('div', null, h('small', null, 'Meta'), goal), h('div', null, h('small', null, 'Tu página'), mine)),
      codeBlock(ctx, { lang: inCss ? 'css' : 'html' }),
      editor, chips, h('div', { class: 'pv-row' }, info, checkBtn));
    renderPage(goal, fillPage(c, answer));
    draw();
    setTimeout(() => editor.focus(), 60);
  });
}

// ----- Armar la clase (del diagrama UML al código) -----

function umlBox(c: ChallengeDef): HTMLElement {
  const u = c.uml!;
  const stereo = u.interface ? '«interface»' : u.abstract ? '«abstract»' : '';
  const rel = [u.parent ? `extends ${u.parent}` : '', u.iface ? `implements ${u.iface}` : ''].filter(Boolean).join(' · ');
  return h('div', { class: 'uml' },
    h('div', { class: 'uml-name' }, stereo ? h('small', null, stereo) : null, h('b', null, u.name), rel ? h('small', null, rel) : null),
    h('div', { class: 'uml-sec' }, ...(u.attrs.length ? u.attrs : ['(sin atributos)']).map((a) => h('div', null, a))),
    h('div', { class: 'uml-sec' }, ...u.methods.map((m) => h('div', null, m))));
}

async function armarClase(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['clase'] }, opts.short ? 1 : 2);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await claseRound(sh, c, `Clase ${i + 1} de ${list.length}`)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} clases bien armadas`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function claseRound(sh: Shell, c: ChallengeDef, label: string): Promise<boolean> {
  return new Promise((res) => {
    const code = c.code!, blanks = c.blanks!;
    const choices = blanks.map((b) => shuffle([code[b.line], ...b.wrong]));
    const chosen: (string | null)[] = blanks.map(() => null);
    let active = 0, checked = false;
    const holder = h('div'), pick = h('div', { class: 'ch-options' }), foot = h('div');
    const lang = langOf(c);
    const indent = (s: string) => s.match(/^\s*/)![0];
    const render = () => {
      const lines = code.map((l, i) => {
        const k = blanks.findIndex((b) => b.line === i);
        if (k < 0) return l;
        return chosen[k] ?? `${indent(l)}▢▢▢  (hueco ${k + 1})`;
      });
      const block = codeBlock(lines, { lang, active: checked ? undefined : blanks[active].line, onLine: checked ? undefined : (i) => { const k = blanks.findIndex((b) => b.line === i); if (k >= 0) { active = k; render(); } } });
      if (checked) blanks.forEach((b, k) => block.children[b.line]?.classList.add(chosen[k] === code[b.line] ? 'good' : 'bad'));
      holder.replaceChildren(block);
      if (checked) return;
      pick.replaceChildren(h('div', { class: 'clase-hint' }, `Hueco ${active + 1} de ${blanks.length}: elige la línea`),
        ...choices[active].map((o, n) => h('button', { class: `btn ch-opt mono ${chosen[active] === o ? 'right' : ''}`, onclick: () => choose(o) }, h('span', { class: 'kbd' }, String(n + 1)), o.trim())));
      foot.replaceChildren(...(chosen.every((x) => x !== null) ? [h('button', { class: 'btn primary', onclick: () => check() }, 'Comprobar')] : []));
    };
    const choose = (o: string) => {
      chosen[active] = o;
      const next = chosen.findIndex((x, k) => x === null && k > active);
      const first = chosen.findIndex((x) => x === null);
      active = next >= 0 ? next : first >= 0 ? first : active;
      audio.play('click');
      render();
    };
    const check = async () => {
      checked = true;
      sh.setKeys(null);
      const wrong = blanks.map((b, k) => (chosen[k] === code[b.line] ? -1 : k)).filter((k) => k >= 0);
      const ok = wrong.length === 0 || (blanks.length >= 4 && wrong.length <= 1);
      recordChallenge(c, wrong.length === 0);
      audio.play(ok ? 'good' : 'bad');
      render();
      pick.className = 'clase-result';
      pick.replaceChildren(
        h('div', { class: 'ch-verdict' }, wrong.length === 0 ? '¡La clase compila!' : ok ? 'Casi: un hueco mal, pero pasa' : `${wrong.length} huecos mal`),
        ...wrong.map((k) => h('div', { class: 'ch-solution' }, `Hueco ${k + 1}: era «${code[blanks[k].line].trim()}»`, c.why?.[k] ? h('div', null, c.why[k]) : null)),
        h('div', { class: 'ch-explain' }, c.explain));
      foot.replaceChildren();
      await sh.button('Seguir');
      res(ok);
    };
    sh.setKeys((e) => {
      const n = Number(e.key);
      if (!checked && n >= 1 && n <= choices[active].length) choose(choices[active][n - 1]);
      else if (!checked && e.key === 'Enter' && chosen.every((x) => x !== null)) void check();
    });
    sh.body.replaceChildren(
      h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt),
      h('div', { class: 'clase-grid' }, umlBox(c), holder), pick, foot);
    render();
  });
}

// ----- Estructuras de datos -----

const DS_NAME = { pila: 'Pila (LIFO)', cola: 'Cola (FIFO)', bicola: 'Bicola', prioridad: 'Cola de prioridad' } as const;

async function estructuras(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['estructura'] }, opts.short ? 1 : 2);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await dsRound(sh, c, `Ronda ${i + 1} de ${list.length}`)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} rondas bien`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function dsRound(sh: Shell, c: ChallengeDef, label: string): Promise<boolean> {
  return new Promise((res) => {
    const ds = c.ds!;
    const ops = ds.ops.map((o) => parseOp(ds.type, o)!);
    let items = [...(ds.start ?? [])], step = 0, mistakes = 0, busy = false;
    const pops = ops.filter((o) => !o.insert).length;
    const box = h('div', { class: `ds ds-${ds.type}` }), opList = h('div', { class: 'ds-ops' }), msg = h('div', { class: 'ds-msg' });
    const render = (mark?: { i: number; cls: string }) => {
      const cells = items.map((x, i) => h('button', { class: `ds-item ${mark?.i === i ? mark.cls : ''}`, onclick: () => pick(i) }, h('span', { class: 'kbd' }, String(i + 1)), x));
      const ends = ds.type === 'pila' ? [h('small', null, 'fondo'), h('small', null, 'arriba')] : ds.type === 'prioridad' ? [] : [h('small', null, 'frente'), h('small', null, 'final')];
      box.replaceChildren(h('div', { class: 'ds-row' }, ends[0] ?? '', ...(cells.length ? cells : [h('i', { class: 'muted' }, '(vacía)')]), ends[1] ?? ''));
      opList.replaceChildren(...ops.map((o, i) => h('span', { class: `ds-op ${i < step ? 'done' : i === step ? 'now' : ''}` }, o.label)));
    };
    const advance = async () => {
      while (step < ops.length && ops[step].insert) {
        busy = true;
        items = applyOp(items, ops[step]).items;
        step++;
        render({ i: ops[step - 1].end === 'front' ? 0 : items.length - 1, cls: 'in' });
        audio.play('click');
        await wait(450);
      }
      busy = false;
      if (step >= ops.length) return finish();
      msg.textContent = `${ops[step].label}: ¿cuál sale?`;
      render();
    };
    const pick = async (i: number) => {
      if (busy || step >= ops.length || ops[step].insert) return;
      busy = true;
      const right = removalIndex(items, ops[step]);
      const good = i === right;
      if (!good) mistakes++;
      audio.play(good ? 'good' : 'bad');
      msg.textContent = good ? `Sale «${items[right]}».` : `No: sale «${items[right]}».`;
      render({ i: right, cls: good ? 'out' : 'miss' });
      await wait(good ? 500 : 1100);
      items = applyOp(items, ops[step]).items;
      step++;
      render();
      void advance();
    };
    const finish = async () => {
      sh.setKeys(null);
      const ok = mistakes === 0 || (pops >= 4 && mistakes <= 1);
      recordChallenge(c, mistakes === 0);
      msg.replaceChildren(h('div', { class: 'ch-verdict' }, mistakes === 0 ? '¡Todo en orden!' : ok ? 'Casi: un error, pero pasa' : `${mistakes} errores`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(ok);
    };
    sh.setKeys((e) => { const n = Number(e.key); if (n >= 1 && n <= items.length) void pick(n - 1); });
    sh.body.replaceChildren(
      h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, `${DS_NAME[ds.type]} · ${getConcept(c.concept).name}`)),
      h('div', { class: 'ch-prompt' }, c.prompt), opList, box, msg);
    render();
    void advance();
  });
}

// ----- Autómata -----

function dfaSvg(d: NonNullable<ChallengeDef['dfa']>, opts: { active?: string; hide?: number } = {}): SVGSVGElement {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const GAP = 120, Y = 120, R = 24, n = d.states.length;
  const W = 70 + GAP * (n - 1) + 60;
  const svg = el('svg', { viewBox: `0 36 ${W} 168`, class: 'dfa-svg' }) as SVGSVGElement;
  const defs = el('defs', {});
  const marker = el('marker', { id: 'dfa-arrow', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
  marker.append(el('path', { d: 'M0,0 L10,5 L0,10 z', class: 'dfa-head' }));
  defs.append(marker);
  svg.append(defs);
  const X = (s: string) => 70 + GAP * d.states.indexOf(s);
  // Flechas (las del mismo par se juntan en una con varios símbolos)
  const groups = new Map<string, { from: string; to: string; syms: string[]; hidden: boolean }>();
  d.trans.forEach(([f, sym, t], i) => {
    const hidden = i === opts.hide;
    const key = hidden ? `hide` : `${f}>${t}`;
    const g = groups.get(key) ?? { from: f, to: hidden ? f : t, syms: [], hidden };
    g.syms.push(sym);
    groups.set(key, g);
  });
  svg.append(el('line', { x1: 10, y1: Y, x2: X(d.start) - R - 2, y2: Y, class: 'dfa-edge', 'marker-end': 'url(#dfa-arrow)' }));
  for (const g of groups.values()) {
    const x1 = X(g.from), x2 = X(g.to), lbl = g.syms.join(', ');
    if (g.hidden) {
      svg.append(el('path', { d: `M${x1},${Y + R} L${x1},${Y + R + 50}`, class: 'dfa-edge dfa-hidden', 'marker-end': 'url(#dfa-arrow)' }));
      svg.append(el('text', { x: x1 + 8, y: Y + R + 44, class: 'dfa-label dfa-hidden-label' }, `${lbl} → ?`));
    } else if (g.from === g.to) {
      svg.append(el('path', { d: `M${x1 - 12},${Y - R + 4} C${x1 - 30},${Y - R - 46} ${x1 + 30},${Y - R - 46} ${x1 + 12},${Y - R + 4}`, class: 'dfa-edge', 'marker-end': 'url(#dfa-arrow)' }));
      svg.append(el('text', { x: x1, y: Y - R - 38, class: 'dfa-label' }, lbl));
    } else {
      const up = x2 > x1, span = Math.abs(x2 - x1) / GAP;
      const bend = (up ? -1 : 1) * (26 + 18 * span);
      const sx = x1 + (up ? 1 : -1) * R * 0.7, ex = x2 - (up ? 1 : -1) * R * 0.7, sy = Y + (up ? -R * 0.7 : R * 0.7);
      const mx = (sx + ex) / 2, my = Y + bend * 1.6;
      svg.append(el('path', { d: `M${sx},${sy} Q${mx},${my} ${ex},${sy}`, class: 'dfa-edge', 'marker-end': 'url(#dfa-arrow)' }));
      svg.append(el('text', { x: mx, y: Y + bend * 0.8 + (up ? -4 : 14), class: 'dfa-label' }, lbl));
    }
  }
  for (const s of d.states) {
    const x = X(s), cls = `dfa-state ${s === opts.active ? 'on' : ''}`;
    svg.append(el('circle', { cx: x, cy: Y, r: R, class: cls }));
    if (d.accept.includes(s)) svg.append(el('circle', { cx: x, cy: Y, r: R - 5, class: `${cls} inner` }));
    svg.append(el('text', { x, y: Y + 5, class: 'dfa-name' }, s));
  }
  return svg;
}

async function automata(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['automata'] }, opts.short ? 1 : 2);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await (c.dfa!.hueco !== undefined ? dfaHueco : dfaWords)(sh, c, `Autómata ${i + 1} de ${list.length}`)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} autómatas bien`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

const shown = (w: string) => (w === '' ? 'ε (vacía)' : w);

/** ¿Acepta o rechaza? Después de cada respuesta se ve el recorrido. */
function dfaWords(sh: Shell, c: ChallengeDef, label: string): Promise<boolean> {
  return new Promise((res) => {
    const d = c.dfa!;
    const words = shuffle(d.words).slice(0, 4);
    let k = 0, mistakes = 0, busy = false;
    const pic = h('div', { class: 'dfa' }), word = h('div', { class: 'dfa-word' }), pick = h('div', { class: 'ch-options' }), msg = h('div', { class: 'ds-msg' });
    const showWord = (pos = -1) => word.replaceChildren(...(words[k][0] === '' ? [h('span', null, 'ε')] : [...words[k][0]].map((ch, i) => h('span', { class: i < pos ? 'done' : i === pos ? 'now' : '' }, ch))));
    const ask = () => {
      pic.replaceChildren(dfaSvg(d, { active: d.start }));
      showWord();
      msg.textContent = `Palabra ${k + 1} de ${words.length}: ${shown(words[k][0])}`;
      pick.replaceChildren(h('button', { class: 'btn ch-opt', onclick: () => answer(true) }, h('span', { class: 'kbd' }, 'A'), 'Acepta'),
        h('button', { class: 'btn ch-opt', onclick: () => answer(false) }, h('span', { class: 'kbd' }, 'R'), 'Rechaza'));
    };
    const answer = async (yes: boolean) => {
      if (busy) return;
      busy = true;
      pick.replaceChildren();
      const run = runDfa(d, words[k][0]);
      for (let i = 0; i < run.path.length; i++) { pic.replaceChildren(dfaSvg(d, { active: run.path[i] })); showWord(i); await wait(420); }
      const good = yes === run.accepted;
      if (!good) mistakes++;
      audio.play(good ? 'good' : 'bad');
      msg.textContent = `${good ? '¡Bien!' : 'No.'} ${run.stuck ? 'Se trabó: no hay flecha para esa letra, así que la rechaza.' : run.accepted ? `Termina en ${run.path.at(-1)}, que es final: la acepta.` : `Termina en ${run.path.at(-1)}, que no es final: la rechaza.`}`;
      await wait(good ? 900 : 1700);
      busy = false;
      k++;
      if (k < words.length) return ask();
      sh.setKeys(null);
      const ok = mistakes === 0 || (words.length >= 4 && mistakes <= 1);
      recordChallenge(c, mistakes === 0);
      pick.replaceChildren(h('div', { class: 'ch-verdict' }, mistakes === 0 ? '¡Leíste como una máquina!' : ok ? 'Casi: un error, pero pasa' : `${mistakes} errores`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(ok);
    };
    sh.setKeys((e) => { const key = e.key.toLowerCase(); if (key === 'a') void answer(true); else if (key === 'r') void answer(false); });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), pic, word, msg, pick);
    ask();
  });
}

/** Falta una flecha: ¿a qué estado va, para que las palabras den lo anotado? */
function dfaHueco(sh: Shell, c: ChallengeDef, label: string): Promise<boolean> {
  return new Promise((res) => {
    const d = c.dfa!, hole = d.trans[d.hueco!];
    const pic = h('div', { class: 'dfa' }, dfaSvg(d, { hide: d.hueco }));
    const pick = h('div', { class: 'ch-options' }), msg = h('div', { class: 'ds-msg' });
    const clues = h('div', { class: 'dfa-clues' }, ...d.words.map(([w, ok]) => h('span', { class: ok ? 'yes' : 'no' }, `${shown(w)}: ${ok ? 'acepta' : 'rechaza'}`)));
    const answer = async (to: string) => {
      sh.setKeys(null);
      const good = to === hole[2];
      audio.play(good ? 'good' : 'bad');
      recordChallenge(c, good);
      pic.replaceChildren(dfaSvg(d));
      pick.replaceChildren(h('div', { class: 'ch-verdict' }, good ? '¡Flecha correcta!' : `No: va a ${hole[2]}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(good);
    };
    msg.textContent = `Desde ${hole[0]}, con «${hole[1]}», ¿a qué estado va?`;
    pick.replaceChildren(...d.states.map((s, i) => h('button', { class: 'btn ch-opt', onclick: () => void answer(s) }, h('span', { class: 'kbd' }, String(i + 1)), s)));
    sh.setKeys((e) => { const n = Number(e.key); if (n >= 1 && n <= d.states.length) void answer(d.states[n - 1]); });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), pic, clues, msg, pick);
  });
}

// ----- Planificador de procesos -----

async function planificador(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['planificador'] }, opts.short ? 1 : 2);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await cpuRound(sh, c, `Ronda ${i + 1} de ${list.length}`)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} rondas bien`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

const CPU_COLORS = ['#e8a83a', '#5ab8d8', '#d84a8a', '#3ec88a', '#8a6ad8', '#e8323c'];

function cpuRound(sh: Shell, c: ChallengeDef, label: string): Promise<boolean> {
  return new Promise((res) => {
    const d = c.cpu!, plan = schedule(d);
    const color = (id: string) => CPU_COLORS[d.procs.findIndex((p) => p.id === id) % CPU_COLORS.length];
    const total = Math.max(...Object.values(plan.finish));
    const left: Record<string, number> = Object.fromEntries(d.procs.map((p) => [p.id, p.dura]));
    let k = 0, mistakes = 0, busy = false;
    const done: { id: string; from: number; to: number }[] = [];
    const gantt = h('div', { class: 'cpu-gantt' }), ready = h('div', { class: 'ch-options cpu-ready' }), msg = h('div', { class: 'ds-msg' });
    const table = h('div', { class: 'cpu-procs' }, ...d.procs.map((p) => h('span', { style: { '--pc': color(p.id) } }, h('b', null, p.id), ` llega ${p.llega} · dura ${p.dura}`)));
    const renderGantt = () => gantt.replaceChildren(...done.map((g) => h('div', { class: 'cpu-bar', style: { left: `${(g.from / total) * 100}%`, width: `${((g.to - g.from) / total) * 100}%`, '--pc': color(g.id) } }, g.id)),
      h('div', { class: 'cpu-axis' }, '0', h('span', null, String(total))));
    const run = (s: (typeof plan.steps)[number]) => { done.push({ id: s.pick, from: s.t, to: s.t + s.run }); left[s.pick] -= s.run; renderGantt(); };
    const ask = async () => {
      // Las decisiones con un solo proceso esperando se hacen solas
      while (k < plan.steps.length && plan.steps[k].ready.length === 1) { run(plan.steps[k++]); await wait(350); }
      if (k >= plan.steps.length) return finish();
      const s = plan.steps[k];
      msg.textContent = `t = ${s.t}: la CPU está libre. ¿Quién entra?`;
      ready.replaceChildren(...s.ready.map((id, n) => h('button', { class: 'btn ch-opt', style: { '--pc': color(id) }, onclick: () => void choose(id) },
        h('span', { class: 'kbd' }, String(n + 1)), h('b', null, id), h('small', null, ` le falta ${left[id]}`))));
      busy = false;
    };
    const choose = async (id: string) => {
      if (busy || k >= plan.steps.length) return;
      busy = true;
      const s = plan.steps[k], good = id === s.pick;
      if (!good) mistakes++;
      audio.play(good ? 'good' : 'bad');
      msg.textContent = good ? `Entra ${s.pick}.` : `No: con ${ALGO_NAME[d.algo]} entra ${s.pick}.`;
      ready.replaceChildren();
      run(s);
      k++;
      await wait(good ? 500 : 1300);
      void ask();
    };
    const finish = async () => {
      sh.setKeys(null);
      const decisions = plan.steps.filter((s) => s.ready.length > 1).length;
      const ok = mistakes === 0 || (decisions >= 4 && mistakes <= 1);
      recordChallenge(c, mistakes === 0);
      msg.replaceChildren(h('div', { class: 'ch-verdict' }, mistakes === 0 ? '¡Planificación perfecta!' : ok ? 'Casi: un error, pero pasa' : `${mistakes} errores`),
        h('div', null, `Espera promedio: ${Number(plan.avgWait.toFixed(2))} (${d.procs.map((p) => `${p.id} esperó ${plan.wait[p.id]}`).join(', ')})`),
        h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(ok);
    };
    sh.setKeys((e) => { const n = Number(e.key), s = plan.steps[k]; if (s && n >= 1 && n <= s.ready.length) void choose(s.ready[n - 1]); });
    sh.body.replaceChildren(
      h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, `${ALGO_NAME[d.algo]}${d.algo === 'rr' ? ` · quantum ${d.quantum}` : ''}`)),
      h('div', { class: 'ch-prompt' }, c.prompt), table, gantt, msg, ready);
    renderGantt();
    void ask();
  });
}

// ----- Entidad-relación -----

async function entidadRelacion(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['er'] }, opts.short ? 1 : 2);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await erRound(sh, c, `Modelo ${i + 1} de ${list.length}`)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} modelos bien`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function erRound(sh: Shell, c: ChallengeDef, label: string): Promise<boolean> {
  return new Promise((res) => {
    const d = c.er!;
    const chosen: (Card | null)[] = d.rels.map(() => null);
    let active = 0, checked = false;
    const rows = h('div', { class: 'er-rels' }), foot = h('div'), result = h('div');
    const ents = h('div', { class: 'er-ents' }, ...d.entities.map((e) => h('div', { class: 'er-ent' }, h('b', null, e.name),
      ...e.attrs.map((a, i) => h('div', { class: i === 0 ? 'pk' : a.includes('(FK)') ? 'fk' : '' }, a)))));
    const render = () => {
      rows.replaceChildren(...d.rels.map((r, i) => {
        const state = checked ? (chosen[i] === r.card ? 'good' : 'bad') : i === active ? 'now' : '';
        return h('div', { class: `er-rel ${state}`, onclick: () => { if (!checked) { active = i; render(); } } },
          h('span', { class: 'er-a' }, r.a), h('span', { class: 'er-verb' }, r.verb), h('span', { class: 'er-b' }, r.b),
          h('span', { class: 'er-card' }, chosen[i] ?? '?'),
          ...(i === active && !checked ? [h('div', { class: 'er-pick' }, ...CARDS.map((cd, n) => h('button', { class: `btn ch-opt ${chosen[i] === cd.id ? 'right' : ''}`, onclick: (ev: Event) => { ev.stopPropagation(); choose(cd.id); } },
            h('span', { class: 'kbd' }, String(n + 1)), `${cd.id} · ${cd.name}`)))] : []),
          ...(checked && chosen[i] !== r.card ? [h('div', { class: 'ch-solution' }, `Era ${r.card}. ${r.why ?? ''}`)] : []));
      }));
      foot.replaceChildren(...(!checked && chosen.every((x) => x) ? [h('button', { class: 'btn primary', onclick: () => void check() }, 'Comprobar')] : []));
    };
    const choose = (card: Card) => {
      chosen[active] = card;
      audio.play('click');
      const next = chosen.findIndex((x) => !x);
      active = next >= 0 ? next : active;
      render();
    };
    const check = async () => {
      checked = true;
      sh.setKeys(null);
      const wrong = d.rels.filter((r, i) => chosen[i] !== r.card).length;
      const ok = wrong === 0 || (d.rels.length >= 4 && wrong <= 1);
      recordChallenge(c, wrong === 0);
      audio.play(ok ? 'good' : 'bad');
      render();
      result.replaceChildren(h('div', { class: 'ch-verdict' }, wrong === 0 ? '¡Modelo correcto!' : ok ? 'Casi: una mal, pero pasa' : `${wrong} relaciones mal`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(ok);
    };
    sh.setKeys((e) => {
      const n = Number(e.key);
      if (!checked && n >= 1 && n <= CARDS.length) choose(CARDS[n - 1].id);
      else if (!checked && e.key === 'Enter' && chosen.every((x) => x)) void check();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), ents, rows, result, foot);
    render();
  });
}

// ----- La consulta SQL -----

async function consulta(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['sql'] }, opts.short ? 1 : 2);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await sqlRound(sh, c, `Consulta ${i + 1} de ${list.length}`)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} consultas bien`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

const cell = (v: unknown) => (v === null ? 'NULL' : String(v));
function sqlTable(name: string, cols: string[], rows: unknown[][], cls = ''): HTMLElement {
  return h('div', { class: `sql-t ${cls}` }, h('b', null, name),
    h('table', null, h('tr', null, ...cols.map((c) => h('th', null, c))), ...rows.map((r) => h('tr', null, ...r.map((v) => h('td', null, cell(v)))))));
}

function sqlRound(sh: Shell, c: ChallengeDef, label: string): Promise<boolean> {
  return new Promise((res) => {
    const d = c.sql!;
    const goal: SqlResult = runSql(d.tables, d.query.join('\n'));
    const choices = d.blanks.map((b) => shuffle([d.query[b.line], ...b.wrong]));
    const chosen: (string | null)[] = d.blanks.map(() => null);
    let active = 0, checked = false;
    const holder = h('div'), pick = h('div', { class: 'ch-options' }), foot = h('div');
    const render = () => {
      const lines = d.query.map((l, i) => { const k = d.blanks.findIndex((b) => b.line === i); return k < 0 ? l : chosen[k] ?? `▢▢▢  (hueco ${k + 1})`; });
      const block = codeBlock(lines, { lang: 'sql', active: checked ? undefined : d.blanks[active].line, onLine: checked ? undefined : (i) => { const k = d.blanks.findIndex((b) => b.line === i); if (k >= 0) { active = k; render(); } } });
      if (checked) d.blanks.forEach((b, k) => block.children[b.line]?.classList.add(chosen[k] === d.query[b.line] ? 'good' : 'bad'));
      holder.replaceChildren(block);
      if (checked) return;
      pick.replaceChildren(h('div', { class: 'clase-hint' }, `Hueco ${active + 1} de ${d.blanks.length}: elige la línea`),
        ...choices[active].map((o, n) => h('button', { class: `btn ch-opt mono ${chosen[active] === o ? 'right' : ''}`, onclick: () => choose(o) }, h('span', { class: 'kbd' }, String(n + 1)), o)));
      foot.replaceChildren(...(chosen.every((x) => x !== null) ? [h('button', { class: 'btn primary', onclick: () => void check() }, 'Ejecutar')] : []));
    };
    const choose = (o: string) => {
      chosen[active] = o;
      const next = chosen.findIndex((x, k) => x === null && k > active), first = chosen.findIndex((x) => x === null);
      active = next >= 0 ? next : first >= 0 ? first : active;
      audio.play('click');
      render();
    };
    const check = async () => {
      checked = true;
      sh.setKeys(null);
      let got: SqlResult | null = null, error = '';
      try { got = runSql(d.tables, fillQuery(d, chosen)); } catch (e) { error = (e as Error).message; }
      // Vale cualquier consulta que dé el mismo resultado, aunque no sea la del profe
      const ok = !!got && sameResult(got, goal);
      recordChallenge(c, ok && chosen.every((x, k) => x === d.query[d.blanks[k].line]));
      audio.play(ok ? 'good' : 'bad');
      render();
      pick.className = 'clase-result';
      pick.replaceChildren(
        h('div', { class: 'ch-verdict' }, ok ? '¡La consulta da lo que se buscaba!' : error ? `Error: ${error}` : 'La consulta corre, pero da otra cosa'),
        ...(got ? [sqlTable('Tu resultado', got.cols, got.rows, ok ? 'good' : 'bad')] : []),
        ...(ok ? [] : d.blanks.filter((b, k) => chosen[k] !== d.query[b.line]).map((b) => h('div', { class: 'ch-solution' }, `Era «${d.query[b.line]}»`))),
        h('div', { class: 'ch-explain' }, c.explain));
      foot.replaceChildren();
      await sh.button('Seguir');
      res(ok);
    };
    sh.setKeys((e) => {
      const n = Number(e.key);
      if (!checked && n >= 1 && n <= choices[active].length) choose(choices[active][n - 1]);
      else if (!checked && e.key === 'Enter' && chosen.every((x) => x !== null)) void check();
    });
    sh.body.replaceChildren(
      h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt),
      h('div', { class: 'sql-tables' }, ...d.tables.map((t: SqlTable) => sqlTable(t.name, t.cols, t.rows)), sqlTable('Se busca', goal.cols, goal.rows, 'goal')),
      holder, pick, foot);
    render();
  });
}

// ----- Las capas -----

async function capas(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['capas'] }, opts.short ? 1 : 2);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await capasRound(sh, c, `Ronda ${i + 1} de ${list.length}`, opts.short)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} rondas bien`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

const LAYER_COLORS = ['#e8a83a', '#5ab8d8', '#3ec88a', '#d84a8a', '#8a6ad8', '#e8c040', '#c87a3a'];

function capasRound(sh: Shell, c: ChallengeDef, label: string, short?: boolean): Promise<boolean> {
  return new Promise((res) => {
    const d = c.capas!;
    const items = shuffle(d.items).slice(0, short ? Math.min(6, d.items.length) : d.items.length);
    const placed: string[][] = d.layers.map(() => []);
    let k = 0, mistakes = 0, busy = false;
    const stack = h('div', { class: 'capas-stack' }), card = h('div', { class: 'capas-card' }), msg = h('div', { class: 'ds-msg' });
    const render = () => {
      stack.replaceChildren(...d.layers.map((name, i) => h('button', { class: 'capas-layer', style: { '--lc': LAYER_COLORS[i % LAYER_COLORS.length] }, onclick: () => void drop(i) },
        h('span', { class: 'kbd' }, String(i + 1)), h('b', null, name), h('span', { class: 'capas-chips' }, ...placed[i].map((t) => h('span', null, t))))));
      card.replaceChildren(...(k < items.length ? [h('small', null, `Pieza ${k + 1} de ${items.length}`), h('div', null, items[k].text)] : []));
    };
    const drop = async (i: number) => {
      if (busy || k >= items.length) return;
      busy = true;
      const it = items[k], good = i === it.layer;
      if (!good) mistakes++;
      audio.play(good ? 'good' : 'bad');
      placed[it.layer].push(it.text);
      msg.replaceChildren(h('b', null, good ? '¡Bien! ' : `No: va en ${d.layers[it.layer]}. `), it.why ?? '');
      k++;
      render();
      stack.children[it.layer]?.classList.add(good ? 'good' : 'bad');
      await wait(good ? 700 : 1800);
      busy = false;
      if (k >= items.length) return finish();
    };
    const finish = async () => {
      sh.setKeys(null);
      const ok = mistakes === 0 || (items.length >= 4 && mistakes <= 1);
      recordChallenge(c, mistakes === 0);
      msg.replaceChildren(h('div', { class: 'ch-verdict' }, mistakes === 0 ? '¡Cada pieza en su capa!' : ok ? 'Casi: una mal, pero pasa' : `${mistakes} piezas mal`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(ok);
    };
    sh.setKeys((e) => { const n = Number(e.key); if (n >= 1 && n <= d.layers.length) void drop(n - 1); });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), card, stack, msg);
    render();
  });
}

// ----- Trayectoria (Ciencia, física): ángulo y fuerza para que la manzana caiga en la canasta -----

async function trayectoria(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['trayectoria'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await trayRound(sh, c, `Tiro ${i + 1} de ${list.length}`, opts.short ? 2 : 4)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} tiros en la canasta`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function trayRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d = c.tray!;
    const { angles, speeds } = trayOptions(d);
    let ai = Math.floor(angles.length / 2), si = Math.floor(speeds.length / 3), left = tries, busy = false;
    const trails: Shot[] = [];
    // Escala: lo que entra en el dibujo (un poco más allá de la canasta y lo bastante alto)
    const W = 640, H = 300, maxX = Math.max(d.target + 4, 10), maxY = Math.max(maxX * 0.45, (d.wall?.h ?? 0) + 2, (d.height ?? 0) + 3);
    const px = (x: number) => 30 + (x / maxX) * (W - 50), py = (y: number) => H - 30 - (y / maxY) * (H - 50);
    const cv = h('canvas', { class: 'tray-canvas', width: W, height: H }) as HTMLCanvasElement;
    const ctx = cv.getContext('2d')!;
    const read = h('div', { class: 'tray-read' }), msg = h('div', { class: 'ds-msg' });
    const draw = (flight?: [number, number][]) => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = d.g < 3 ? '#1a1a2a' : '#cfe6f5'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = d.g < 3 ? '#8a8a94' : '#7aa850'; ctx.fillRect(0, py(0), W, H - py(0));
      // Marcas cada 2 m
      ctx.fillStyle = d.g < 3 ? '#d8d8e0' : '#2a3a1a'; ctx.font = '11px sans-serif';
      for (let m = 0; m <= maxX; m += 2) { ctx.fillRect(px(m), py(0), 1, 5); ctx.fillText(`${m}`, px(m) - 3, py(0) + 17); }
      // Plataforma de lanzamiento
      if (d.height) { ctx.fillStyle = '#8a6a4a'; ctx.fillRect(px(0) - 14, py(d.height), 28, py(0) - py(d.height)); }
      // Muro
      if (d.wall) { ctx.fillStyle = '#6a5a4a'; ctx.fillRect(px(d.wall.x) - 5, py(d.wall.h), 10, py(0) - py(d.wall.h)); }
      // Canasta
      const half = (d.basket ?? 1.2) / 2;
      ctx.fillStyle = '#a8783a'; ctx.fillRect(px(d.target - half), py(0) - 14, px(d.target + half) - px(d.target - half), 14);
      ctx.fillStyle = '#c8985a'; ctx.fillRect(px(d.target - half), py(0) - 16, px(d.target + half) - px(d.target - half), 3);
      // Estelas de los intentos anteriores
      ctx.setLineDash([4, 5]); ctx.lineWidth = 2;
      trails.forEach((t, i) => { ctx.strokeStyle = i === trails.length - 1 ? '#e8323c' : '#9a8a8a'; ctx.beginPath(); t.path.forEach(([x, y], k) => (k ? ctx.lineTo(px(x), py(y)) : ctx.moveTo(px(x), py(y)))); ctx.stroke(); });
      ctx.setLineDash([]);
      // Flecha de la dirección elegida
      const a = (angles[ai] * Math.PI) / 180, len = 20 + speeds[si] * 2.2, x0 = px(0), y0 = py(d.height ?? 0);
      ctx.strokeStyle = '#3a5aa8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + Math.cos(a) * len, y0 - Math.sin(a) * len); ctx.stroke();
      // La manzana (volando o lista)
      const [mx, my] = flight?.[flight.length - 1] ?? [0, d.height ?? 0];
      ctx.fillStyle = '#d83a2a'; ctx.beginPath(); ctx.arc(px(mx), py(my) - 6, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#3a8a2a'; ctx.fillRect(px(mx) - 1, py(my) - 15, 3, 4);
      read.replaceChildren(
        h('span', null, 'Ángulo ', h('b', null, `${angles[ai]}°`), angles.length === 1 ? ' (fijo)' : ''),
        h('span', null, 'Fuerza ', h('b', null, `${speeds[si]} m/s`), speeds.length === 1 ? ' (fija)' : ''),
        h('span', null, `Gravedad: ${String(d.g).replace('.', ',')} m/s² (${d.where})`),
        h('span', null, `Intentos: ${left}`));
    };
    const fire = async () => {
      if (busy || left <= 0) return;
      busy = true; left--;
      const shot = shoot(d, angles[ai], speeds[si]);
      // Animación: el camino en unos 0,9 s
      const n = shot.path.length;
      for (let k = 1; k <= 24; k++) { draw(shot.path.slice(0, Math.max(1, Math.round((k / 24) * n)))); await wait(35); }
      trails.push(shot);
      draw(shot.path);
      audio.play(shot.hit ? 'good' : 'bad');
      const m = Math.abs(shot.off).toFixed(1).replace('.', ',');
      msg.replaceChildren(h('b', null, shot.hit ? '¡En la canasta!' : shot.blocked ? 'Chocó con el muro.' : shot.off < 0 ? `Le faltaron ${m} m.` : `Se pasó ${m} m.`),
        shot.hit || left === 0 ? '' : ` Te quedan ${left} intento${left === 1 ? '' : 's'}.`);
      busy = false;
      if (shot.hit || left === 0) {
        sh.setKeys(null);
        recordChallenge(c, shot.hit && left === tries - 1);
        msg.append(h('div', { class: 'ch-explain' }, c.explain));
        await sh.button('Seguir');
        res(shot.hit);
      }
    };
    const move = (da: number, ds: number) => {
      if (busy) return;
      ai = Math.max(0, Math.min(angles.length - 1, ai + da));
      si = Math.max(0, Math.min(speeds.length - 1, si + ds));
      draw(trails[trails.length - 1]?.path);
    };
    sh.setKeys((e) => {
      const k: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowDown: [0, -1], ArrowUp: [0, 1] };
      if (k[e.key]) { e.preventDefault(); move(...k[e.key]); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); void fire(); }
    });
    const ctl = (lbl: string, fn: () => void, off: boolean) => h('button', { class: 'btn small', disabled: off, onclick: fn }, lbl);
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), cv, read,
      h('div', { class: 'tray-ctl' },
        ctl(`− ${ANGLES.step}°`, () => move(-1, 0), angles.length === 1), ctl(`+ ${ANGLES.step}°`, () => move(1, 0), angles.length === 1),
        ctl(`− ${SPEEDS.step} m/s`, () => move(0, -1), speeds.length === 1), ctl(`+ ${SPEEDS.step} m/s`, () => move(0, 1), speeds.length === 1),
        h('button', { class: 'btn primary', onclick: () => void fire() }, '¡Lanzar!')),
      msg);
    draw();
  });
}


// ----- Balancear la ecuación (Ciencia, química): coeficientes hasta que cuadren los átomos, que se ven como bolitas -----

async function ecuacion(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['ecuacion'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await ecuRound(sh, c, `Reacción ${i + 1} de ${list.length}`, opts.short ? 2 : 3)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} reacciones balanceadas`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function ecuRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d = c.ecu!;
    const forms = [...d.left, ...d.right];
    // Los átomos de cada molécula, en el orden de la fórmula (para dibujarla)
    const atoms = forms.map((f) => Object.entries(parseFormula(f)).flatMap(([el, n]) => new Array<string>(n).fill(el)));
    const coefs = forms.map(() => 1);
    let sel = 0, left = tries, done = false;
    const eq = h('div', { class: 'ecu-eq' }), tal = h('div', { class: 'ecu-tally' }), msg = h('div', { class: 'ds-msg' });
    const ball = (el: string) => h('span', { class: 'ecu-atom', title: ELEMENTS[el].name, style: { background: ELEMENTS[el].color } }, el);
    const render = () => {
      const parts: (HTMLElement | string)[] = [];
      forms.forEach((f, k) => {
        if (k === d.left.length) parts.push(h('span', { class: 'ecu-op' }, '→'));
        else if (k) parts.push(h('span', { class: 'ecu-op' }, '+'));
        parts.push(h('div', { class: `ecu-sp ${k === sel && !done ? 'sel' : ''}`, onclick: () => { if (!done) { sel = k; render(); } } },
          h('div', { class: 'ecu-step' },
            h('button', { class: 'btn small', disabled: done || coefs[k] >= COEF.max, onclick: (e: Event) => { e.stopPropagation(); change(k, 1); } }, '▲'),
            h('b', { class: 'ecu-coef' }, String(coefs[k])),
            h('button', { class: 'btn small', disabled: done || coefs[k] <= COEF.min, onclick: (e: Event) => { e.stopPropagation(); change(k, -1); } }, '▼')),
          h('div', { class: 'ecu-form' }, pretty(f)),
          h('div', { class: 'ecu-mols' }, ...Array.from({ length: coefs[k] }, () => h('span', { class: 'ecu-mol' }, ...atoms[k].map(ball))))));
      });
      eq.replaceChildren(...parts);
      tal.replaceChildren(...tally(d, coefs).map((t) => h('span', { class: `ecu-chip ${t.left === t.right ? 'ok' : 'bad'}` },
        ball(t.el), ` ${ELEMENTS[t.el].name}: ${t.left} | ${t.right}`)),
        h('span', { class: 'ecu-chip' }, `Comprobaciones: ${left}`));
    };
    const change = (k: number, dv: number) => {
      if (done) return;
      sel = k;
      coefs[k] = Math.max(COEF.min, Math.min(COEF.max, coefs[k] + dv));
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      const bal = balanced(d, coefs), g = common(coefs);
      // Balanceada pero con números de más: se avisa sin gastar la comprobación
      if (bal && g > 1) { msg.replaceChildren(h('b', null, 'Cuadra, pero se puede simplificar.'), ` Todos se pueden dividir entre ${g}: usa los números más chicos.`); audio.play('bad'); return; }
      left--;
      const hit = bal;
      audio.play(hit ? 'good' : 'bad');
      const off = tally(d, coefs).filter((t) => t.left !== t.right).map((t) => ELEMENTS[t.el].name);
      msg.replaceChildren(h('b', null, hit ? '¡Balanceada!' : `No cuadra: ${off.join(', ')}.`), hit || left === 0 ? '' : ` Te quedan ${left} comprobacion${left === 1 ? '' : 'es'}.`);
      if (hit || left === 0) {
        done = true;
        sh.setKeys(null);
        render();
        recordChallenge(c, hit && left === tries - 1);
        msg.append(h('div', { class: 'ch-explain' }, c.explain));
        await sh.button('Seguir');
        res(hit);
      } else render();
    };
    sh.setKeys((e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); sel = (sel + (e.key === 'ArrowLeft' ? forms.length - 1 : 1)) % forms.length; render(); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); change(sel, e.key === 'ArrowUp' ? 1 : -1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); void check(); }
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), eq, tal,
      h('div', { class: 'tray-ctl' }, h('button', { class: 'btn primary', onclick: () => void check() }, 'Comprobar')), msg);
    render();
  });
}

// ----- El pico justo (Ciencia, biología): la comida cambia y sobreviven los pinzones con el pico que le sirve -----

async function picoJusto(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['pico'] }, opts.short ? 1 : 2);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await picoRound(sh, c, `Isla ${i + 1} de ${list.length}`, opts.short ? 0 : 1)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} islas bien leídas`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function picoRound(sh: Shell, c: ChallengeDef, label: string, slack: number): Promise<boolean> {
  return new Promise((res) => {
    const d = c.pico!;
    let pop: Pop = { ...d.start }, gen = 0, mistakes = 0, busy = false;
    const picked = new Set<Beak>();
    const box = h('div', { class: 'pico-box' }), msg = h('div', { class: 'ds-msg' });
    const go = h('button', { class: 'btn primary', onclick: () => void confirm() }, 'Siguiente generación') as HTMLButtonElement;
    const finch = (b: Beak, dim = false) => h('span', { class: `pinzon pico-${b} ${dim ? 'dim' : ''}` });
    const render = (prev?: Pop) => {
      const g = d.gens[gen];
      const rows = present(pop).concat(prev ? present(prev).filter((b) => !(pop[b] ?? 0)) : []);
      box.replaceChildren(
        h('div', { class: 'pico-gen' }, h('b', null, `Generación ${gen + 1} de ${d.gens.length}`), ` · Isla ${d.isla}`),
        h('div', { class: 'pico-event' }, g.text),
        h('div', { class: 'pico-food' }, 'Comida: ', ...g.food.map((f) => h('span', { class: 'pico-chip', style: { '--fc': FOODS[f].color } }, FOODS[f].name))),
        ...rows.map((b) => {
          const n = pop[b] ?? 0, was = prev?.[b];
          const k = BEAK_ORDER.indexOf(b) + 1;
          return h('div', { class: `pico-row ${picked.has(b) ? 'on' : ''} ${n ? '' : 'gone'}`, onclick: () => toggle(b) },
            h('span', { class: 'pico-key' }, String(k)),
            h('div', { class: 'pico-name' }, h('b', null, BEAKS[b].name), h('small', null, BEAKS[b].text)),
            h('div', { class: 'pico-flock' }, ...Array.from({ length: Math.max(n, was ?? 0) }, (_, i) => finch(b, i >= n))),
            h('span', { class: 'pico-n' }, was !== undefined && was !== n ? `${was} → ${n}` : String(n)),
            h('span', { class: 'pico-check' }, picked.has(b) ? '✓ sobrevive' : ''));
        }));
    };
    const toggle = (b: Beak) => {
      if (busy || !(pop[b] ?? 0)) return;
      if (picked.has(b)) picked.delete(b); else picked.add(b);
      render();
    };
    const confirm = async () => {
      if (busy) return;
      busy = true;
      go.hidden = true;
      const g = d.gens[gen], right = survivors(pop, g.food);
      const good = right.length === picked.size && right.every((b) => picked.has(b));
      if (!good) mistakes++;
      audio.play(good ? 'good' : 'bad');
      const prev = pop;
      pop = nextGen(pop, g.food);
      picked.clear();
      render(prev);
      const fitNames = fits(g.food).map((b) => BEAKS[b].name.toLowerCase()).join(' y ');
      msg.replaceChildren(h('b', null, good ? '¡Bien leído!' : 'No era así.'), ` Con ${g.food.map((f) => FOODS[f].name.toLowerCase()).join(' y ')}, sobrevive el ${fitNames}: tiene crías y se multiplica. Los demás quedan en la mitad.`);
      await sh.button(gen + 1 < d.gens.length ? 'Siguiente generación' : 'Ver el final');
      gen++;
      msg.replaceChildren();
      if (gen < d.gens.length && mistakes <= slack) { busy = false; go.hidden = false; render(); return; }
      sh.setKeys(null);
      const hit = mistakes <= slack;
      recordChallenge(c, mistakes === 0);
      const total = present(pop).reduce((s, b) => s + pop[b]!, 0);
      box.replaceChildren(h('div', { class: 'pico-gen' }, h('b', null, hit ? 'La isla cambió' : 'Te equivocaste de más'), ` · ${total} pinzones al final`),
        ...present(pop).map((b) => h('div', { class: 'pico-row' }, h('div', { class: 'pico-name' }, h('b', null, BEAKS[b].name)),
          h('div', { class: 'pico-flock' }, ...Array.from({ length: pop[b]! }, () => finch(b))), h('span', { class: 'pico-n' }, String(pop[b])))));
      msg.append(h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const k = Number(e.key);
      if (k >= 1 && k <= 4) { e.preventDefault(); toggle(BEAK_ORDER[k - 1]); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); void confirm(); }
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box,
      h('div', { class: 'tray-ctl' }, go), msg);
    render();
  });
}

// ----- Cerrar el circuito (Ciencia, física): girar cables hasta que prendan los focos justos -----

async function circuito(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['circuito'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await circuitoRound(sh, c, `Circuito ${i + 1} de ${list.length}`, opts.short ? 1 : 3)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} circuitos cerrados`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

/** Una celda del circuito dibujada en SVG: cables, pila o foco (con su brillo y lo que se pide de él). */
function circuitoCell(c: Cell, hot: boolean, short: boolean, current: number, want: boolean | undefined): SVGElement {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
    if (text) e.textContent = text;
    return e;
  };
  const svg = el('svg', { viewBox: '0 0 64 64', class: 'cir-svg' }) as SVGElement;
  const END = [[32, 0], [64, 32], [32, 64], [0, 32]];
  const wire = hot ? (short ? '#ff5a4a' : '#ffd23d') : '#b8784a';
  if (c.p === 'I' || c.p === 'L' || c.p === 'T' || c.p === 'X') {
    for (const s of sides(c)) svg.append(el('line', { x1: 32, y1: 32, x2: END[s][0], y2: END[s][1], stroke: wire, 'stroke-width': 9, 'stroke-linecap': 'round' }));
    svg.append(el('circle', { cx: 32, cy: 32, r: 6, fill: wire }));
  } else if (c.p === 'B') {
    const [pos, neg] = [(1 + c.rot) % 4, (3 + c.rot) % 4];
    for (const s of [pos, neg]) svg.append(el('line', { x1: 32, y1: 32, x2: END[s][0], y2: END[s][1], stroke: '#b8784a', 'stroke-width': 9 }));
    svg.append(el('rect', { x: 14, y: 18, width: 36, height: 28, rx: 5, fill: '#2a2a32', stroke: '#e8c040', 'stroke-width': 3 }));
    const lbl = (s: number, t: string, color: string) => svg.append(el('text', { x: 32 + (END[s][0] - 32) * 0.36, y: 32 + (END[s][1] - 32) * 0.36 + 6, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: color }, t));
    lbl(pos, '+', '#ff8a7a'); lbl(neg, '−', '#8ac8ff');
  } else if (c.p === 'F') {
    for (const s of sides(c)) svg.append(el('line', { x1: 32, y1: 32, x2: END[s][0], y2: END[s][1], stroke: current > 0 ? '#ffd23d' : '#b8784a', 'stroke-width': 9 }));
    const on = current > 0;
    if (on) svg.append(el('circle', { cx: 32, cy: 32, r: 14 + current * 12, fill: '#ffe680', opacity: 0.25 + current * 0.3 }));
    svg.append(el('circle', { cx: 32, cy: 32, r: 15, fill: on ? `hsl(48, 100%, ${50 + current * 30}%)` : '#3a3a44', stroke: '#e8e4dc', 'stroke-width': 3 }));
    svg.append(el('path', { d: 'M24 34 l4 -6 l4 6 l4 -6 l4 6', fill: 'none', stroke: on ? '#8a4a10' : '#8a8a92', 'stroke-width': 2.5 }));
    if (want !== undefined) {
      svg.append(el('circle', { cx: 53, cy: 11, r: 9, fill: want ? '#3ec88a' : '#c23c3a' }));
      svg.append(el('text', { x: 53, y: 16, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 800, fill: '#fff' }, want ? '✓' : '✗'));
    }
  }
  return svg;
}

function circuitoRound(sh: Shell, c: ChallengeDef, label: string, slack: number): Promise<boolean> {
  return new Promise((res) => {
    const d = c.circuito!;
    const grid = parseGrid(d);
    const H = grid.length, W = Math.max(...grid.map((r) => r.length));
    const budget = minTurns(d) + slack;
    let used = 0, done = false;
    let cur = (() => { for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) if (grid[z][x]?.turn) return [x, z]; return [0, 0]; })();
    const board = h('div', { class: 'cir-board', style: { gridTemplateColumns: `repeat(${W}, min(68px, calc((100vw - 80px) / ${W})))` } }), info = h('div', { class: 'ecu-tally' }), msg = h('div', { class: 'ds-msg' });
    const render = () => {
      const r = solve(grid);
      const lampAt = new Map(r.lamps.map((l, i) => [`${l.x},${l.z}`, i]));
      board.replaceChildren(...grid.flatMap((row, z) => Array.from({ length: W }, (_, x) => {
        const cell = row[x] ?? { p: '.', rot: 0, turn: false } as Cell;
        const li = lampAt.get(`${x},${z}`);
        const node = h('div', { class: `cir-cell ${cell.turn ? 'turn' : ''} ${cur[0] === x && cur[1] === z && !done ? 'sel' : ''}`, onclick: () => { cur = [x, z]; rotate(); } });
        node.append(circuitoCell(cell, r.live.has(`${x},${z}`) || (cell.p === 'B' && (r.short || r.lamps.some((l) => l.current > 0))), r.short, li !== undefined ? r.lamps[li].current : 0, li !== undefined ? d.on[li] : undefined));
        return node;
      })));
      info.replaceChildren(
        h('span', { class: `ecu-chip ${used < budget ? '' : 'bad'}` }, `Giros: ${used} de ${budget}`),
        ...(r.short ? [h('span', { class: 'ecu-chip bad' }, '⚡ ¡Cortocircuito! La corriente vuelve a la pila sin pasar por ningún foco')] : []),
        ...r.lamps.map((l, i) => h('span', { class: `ecu-chip ${(l.current > 0) === d.on[i] && !r.short ? 'ok' : 'bad'}` }, `Foco ${i + 1}: ${l.current > 0 ? (l.current > 0.9 ? 'prendido' : 'prendido, débil') : 'apagado'}`)));
    };
    const finish = async (hit: boolean) => {
      done = true;
      sh.setKeys(null);
      render();
      audio.play(hit ? 'good' : 'bad');
      recordChallenge(c, hit && used <= budget - slack);
      msg.replaceChildren(h('b', null, hit ? '¡Circuito cerrado!' : 'Se acabaron los giros.'), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    const rotate = () => {
      if (done) return;
      const cell = grid[cur[1]]?.[cur[0]];
      if (!cell?.turn) return;
      cell.rot = (cell.rot + 1) % 4;
      used++;
      audio.play('click');
      render();
      if (solved(d, grid)) void finish(true);
      else if (used >= budget) void finish(false);
    };
    sh.setKeys((e) => {
      const mv: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      if (mv[e.key]) { e.preventDefault(); cur = [Math.max(0, Math.min(W - 1, cur[0] + mv[e.key][0])), Math.max(0, Math.min(H - 1, cur[1] + mv[e.key][1]))]; render(); }
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); rotate(); }
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), board, info, msg);
    render();
  });
}

// ----- Relojes y trenes (Ciencia, física): visto desde el andén, el reloj del tren va más lento -----

async function relojes(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['relojes'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await relojRound(sh, c, `Tren ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} relojes bien leídos`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

/** Un reloj de estación en SVG: la aguja marca `sec` segundos de una vuelta de 60 (o «?» si está oculto). */
function clockSvg(sec: number | null, label: string, color: string): HTMLElement {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
    if (text) e.textContent = text;
    return e;
  };
  const svg = el('svg', { viewBox: '0 0 100 100', class: 'rel-clock' });
  svg.append(el('circle', { cx: 50, cy: 50, r: 44, fill: '#f8f4ea', stroke: color, 'stroke-width': 6 }));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    svg.append(el('line', { x1: 50 + Math.sin(a) * 34, y1: 50 - Math.cos(a) * 34, x2: 50 + Math.sin(a) * 40, y2: 50 - Math.cos(a) * 40, stroke: '#2a2a32', 'stroke-width': i % 3 ? 2 : 4 }));
  }
  if (sec === null) svg.append(el('text', { x: 50, y: 62, 'text-anchor': 'middle', 'font-size': 34, 'font-weight': 800, fill: color }, '?'));
  else {
    const a = (sec / 60) * Math.PI * 2;
    svg.append(el('line', { x1: 50, y1: 50, x2: 50 + Math.sin(a) * 34, y2: 50 - Math.cos(a) * 34, stroke: '#c23c3a', 'stroke-width': 3, 'stroke-linecap': 'round' }));
    svg.append(el('circle', { cx: 50, cy: 50, r: 4, fill: '#c23c3a' }));
  }
  return h('div', { class: 'rel-clockbox' }, svg as unknown as HTMLElement, h('b', null, label), h('span', null, sec === null ? '¿ ? s' : `${Math.round(sec * 10) / 10} s`));
}

function relojRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d = c.reloj!;
    const right = Math.round(answerOf(d));
    const max = d.ask === 'tren' ? d.t : Math.max(right + 6, Math.ceil(right * 1.5));
    let val = d.ask === 'tren' ? d.t : d.t, left = tries, done = false;
    const scene = h('div', { class: 'rel-scene' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'rel-ctl' });
    const train = h('div', { class: 'rel-train' }, h('span', { class: 'rel-loco' }), h('span', { class: 'rel-car' }), h('span', { class: 'rel-car' }));
    const render = (reveal = false) => {
      const tren = d.ask === 'tren' ? (reveal ? answerOf(d) : null) : d.t;
      const anden = d.ask === 'anden' ? (reveal ? answerOf(d) : null) : d.t;
      scene.replaceChildren(
        h('div', { class: 'rel-speed' }, `El tren va al ${pct(d.v)} de la velocidad de la luz`),
        h('div', { class: 'rel-clocks' }, clockSvg(anden, 'Reloj del andén', '#3a6ab8'), clockSvg(tren, 'Reloj del tren', '#c8783a')),
        h('div', { class: 'rel-track' }, train),
        h('div', { class: 'rel-libreta' }, h('b', null, 'Libreta de Einstein (tics del tren por cada 10 del andén): '),
          ...LIBRETA.map((l) => h('span', { class: `ecu-chip ${l.v === d.v ? 'ok' : ''}` }, l.text))));
      ctl.replaceChildren(
        h('button', { class: 'btn small', disabled: done || val <= 0, onclick: () => change(-1) }, '◀'),
        h('b', { class: 'rel-val' }, `${val} s`),
        h('button', { class: 'btn small', disabled: done || val >= max, onclick: () => change(1) }, '▶'),
        h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Comprobar'),
        h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
    };
    const change = (dv: number) => { if (done) return; val = Math.max(0, Math.min(max, val + dv)); render(); };
    const check = async () => {
      if (done || left <= 0) return;
      left--;
      const hit = val === right;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) {
        const hint = d.ask === 'tren' ? (val > d.t * 0.95 && d.v > 0.2 ? 'El reloj del tren va más lento: tiene que marcar menos.' : 'Busca la velocidad en la libreta.') : (val <= d.t ? 'Visto desde el andén, el tren va lento: en el andén pasó más tiempo.' : 'Busca la velocidad en la libreta.');
        msg.replaceChildren(h('b', null, 'No es así.'), ` ${hint} Te queda ${left} intento${left === 1 ? '' : 's'}.`);
        render();
        return;
      }
      done = true;
      sh.setKeys(null);
      render(true);
      train.classList.add('go');
      recordChallenge(c, hit && left === tries - 1);
      msg.replaceChildren(h('b', null, hit ? '¡Bien leído!' : `Era ${right} s.`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); change(-1); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); change(1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); void check(); }
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), scene, ctl, msg);
    render();
  });
}

// ----- Las lunas de Júpiter (Ciencia, astronomía): predecir dónde estará una luna la noche siguiente -----

async function lunas(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['lunas'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await lunaRound(sh, c, `Observación ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} lunas bien predichas`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

/** Una fila del ocular: Júpiter al centro y los puntitos de las lunas en sus casillas. */
function lunaRow(label: string, dots: { slot: number; color: string; name: string; dim?: boolean }[], cursor?: number, cls = ''): HTMLElement {
  const cells = Array.from({ length: SLOTS * 2 + 1 }, (_, i) => {
    const slot = i - SLOTS;
    const here = dots.filter((d) => d.slot === slot);
    return h('div', { class: `lun-cell ${slot === 0 ? 'jup' : ''} ${cursor === slot ? 'cur' : ''}` },
      slot === 0 ? h('span', { class: 'lun-jupiter' }) : null,
      ...here.map((d) => h('span', { class: `lun-dot ${d.dim ? 'dim' : ''}`, title: d.name, style: { background: d.color, boxShadow: `0 0 6px ${d.color}` } })));
  });
  return h('div', { class: `lun-row ${cls}` }, h('small', { class: 'lun-night' }, label), h('div', { class: 'lun-strip' }, ...cells));
}

function lunaRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d = c.lunas!;
    const right = lunaAnswer(d), m = MOONS[d.ask];
    let cur = 0, left = tries, done = false;
    const scope = h('div', { class: 'lun-scope' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'rel-ctl' });
    const dotsOf = (night: number, only?: number) => MOONS.map((mm, i) => ({ slot: moonAt(d, i, night), color: mm.color, name: mm.name, dim: only !== undefined && i !== only }))
      .filter((_, i) => only === undefined || i === only);
    const render = (reveal = false) => {
      const rows = Array.from({ length: d.nights }, (_, i) => lunaRow(`Noche ${i + 1}`, dotsOf(i + 1)));
      const next = reveal ? lunaRow(`Noche ${d.nights + 1}`, dotsOf(d.nights + 1), undefined, 'next')
        : lunaRow(`Noche ${d.nights + 1}`, [{ slot: cur, color: m.color, name: m.name }], cur, 'next ask');
      scope.replaceChildren(
        h('div', { class: 'lun-legend' }, ...MOONS.map((mm, i) => h('span', { class: `ecu-chip ${i === d.ask ? 'ok' : ''}` }, h('i', { class: 'lun-key', style: { background: mm.color } }), ` ${mm.name}`))),
        ...rows, next);
      ctl.replaceChildren(
        h('button', { class: 'btn small', disabled: done || cur <= -SLOTS, onclick: () => move(-1) }, '◀'),
        h('b', { class: 'rel-val' }, cur === 0 ? 'Junto a Júpiter' : `${Math.abs(cur)} ${cur < 0 ? 'a la izquierda' : 'a la derecha'}`),
        h('button', { class: 'btn small', disabled: done || cur >= SLOTS, onclick: () => move(1) }, '▶'),
        h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Comprobar'),
        h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
    };
    const move = (dv: number) => { if (done) return; cur = Math.max(-SLOTS, Math.min(SLOTS, cur + dv)); render(); };
    const check = async () => {
      if (done || left <= 0) return;
      left--;
      const hit = cur === right;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) {
        msg.replaceChildren(h('b', null, 'No es ahí.'), ` ${m.name} tarda ${m.period} noches en dar la vuelta: busca qué hizo hace ${m.period} noches. Te queda ${left} intento${left === 1 ? '' : 's'}.`);
        render();
        return;
      }
      done = true;
      sh.setKeys(null);
      render(true);
      recordChallenge(c, hit && left === tries - 1);
      msg.replaceChildren(h('b', null, hit ? '¡Justo ahí!' : `Estaba ${right === 0 ? 'junto a Júpiter' : `${Math.abs(right)} ${right < 0 ? 'a la izquierda' : 'a la derecha'}`}.`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); void check(); }
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), scope, ctl, msg);
    render();
  });
}

// ----- Agua y energía (Ciencia, con Antúnez de Mayolo): caudal × caída = potencia -----

async function aguaEnergia(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['agua'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await aguaRound(sh, c, `Pueblo ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} pueblos con luz`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

const FOCOS = 10;

function aguaRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d = c.agua!;
    const modo = modoOf(d), max = maxCaudal(d);
    // Arranca en un punto que no sirve (en el medio de lo posible)
    let q = d.caudal ?? Math.min(max, 3), hh = d.caida ?? 100, left = tries, done = false;
    if (sirve(d, q, hh)) { if (modo === 'caudal') q = q > 1 ? q - 1 : q + 1; else hh = hh > 10 ? hh - 10 : hh + 10; }
    let shown: number | null = null;
    const scene = h('div', { class: 'agu-scene' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'agu-ctl' });
    const render = () => {
      const p = shown, lit = p === null ? 0 : Math.round(Math.min(p, d.need) / d.need * FOCOS), over = p !== null && p > d.need;
      const tubo = h('div', { class: `agu-tubo ${p !== null ? 'flow' : ''}`, style: { height: `${Math.round(20 + hh * 0.38)}px`, width: `${6 + q * 2}px` } });
      const rueda = h('div', { class: `agu-rueda ${p !== null ? 'spin' : ''}`, style: p !== null ? { animationDuration: `${Math.max(0.25, 3 - p / Math.max(d.need, 1) * 2.2)}s` } : {} });
      scene.replaceChildren(
        h('div', { class: 'agu-col' },
          h('div', { class: 'agu-rio' }, d.rio !== undefined ? `Río: ${d.rio} m³/s · chacras: ${d.deja} m³/s` : 'Río Santa'),
          h('div', { class: 'agu-canal' }, `${q} m³/s`),
          h('div', { class: 'agu-cae' }, tubo, h('span', { class: 'agu-alto' }, `${hh} m`)),
          h('div', { class: 'agu-casa' }, rueda, h('small', null, 'Turbina'))),
        h('div', { class: 'agu-col pueblo' },
          h('b', null, `El pueblo pide ${d.need.toLocaleString('es')} kW`),
          h('div', { class: 'agu-focos' }, ...Array.from({ length: FOCOS }, (_, i) => h('span', { class: `agu-foco ${i < lit ? (over ? 'over' : 'on') : ''}` }))),
          p !== null ? h('small', null, `10 × ${q} × ${hh} = ${p.toLocaleString('es')} kW`) : h('small', null, '10 × caudal × caída = ?')));
      const qBtns = modo !== 'caida' ? [
        h('button', { class: 'btn small', disabled: done || q <= CAUDALES[0], onclick: () => move(-1, 0) }, '▼'),
        h('b', { class: 'rel-val' }, `${q} m³/s`),
        h('button', { class: 'btn small', disabled: done || q >= CAUDALES[CAUDALES.length - 1], onclick: () => move(1, 0) }, '▲')] : [h('span', { class: 'ecu-chip' }, `Caudal fijo: ${q} m³/s`)];
      const hBtns = modo !== 'caudal' ? [
        h('button', { class: 'btn small', disabled: done || hh <= CAIDAS[0], onclick: () => move(0, -1) }, '◀'),
        h('b', { class: 'rel-val' }, `${hh} m`),
        h('button', { class: 'btn small', disabled: done || hh >= CAIDAS[CAIDAS.length - 1], onclick: () => move(0, 1) }, '▶')] : [h('span', { class: 'ecu-chip' }, `Caída fija: ${hh} m`)];
      ctl.replaceChildren(h('div', { class: 'rel-ctl' }, ...qBtns), h('div', { class: 'rel-ctl' }, ...hBtns),
        h('div', { class: 'rel-ctl' }, h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Abrir la compuerta'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`)));
    };
    const move = (dq: number, dh: number) => {
      if (done) return;
      if (dq && modo !== 'caida') q = Math.max(CAUDALES[0], Math.min(CAUDALES[CAUDALES.length - 1], q + dq));
      if (dh && modo !== 'caudal') hh = Math.max(CAIDAS[0], Math.min(CAIDAS[CAIDAS.length - 1], hh + dh * 10));
      shown = null;
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      left--;
      const p = potencia(q, hh), hit = sirve(d, q, hh);
      shown = p;
      audio.play(hit ? 'good' : 'bad');
      const why = q > max ? `Da ${p.toLocaleString('es')} kW, pero así el río se queda sin agua para las chacras: puedes usar hasta ${max} m³/s.`
        : p < d.need ? `Da ${p.toLocaleString('es')} kW: faltan ${(d.need - p).toLocaleString('es')}. ${modo === 'caida' ? 'Más caída.' : modo === 'caudal' ? 'Más agua.' : 'Más agua o más caída.'}`
          : p > d.need ? `Da ${p.toLocaleString('es')} kW: sobran ${(p - d.need).toLocaleString('es')} y los cables se recalientan. ${modo === 'caida' ? 'Menos caída.' : modo === 'caudal' ? 'Menos agua.' : 'Menos agua o menos caída.'}` : '';
      if (!hit && left > 0) {
        msg.replaceChildren(h('b', null, 'No da justo.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`);
        render();
        return;
      }
      done = true;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      const [sq, sc] = soluciones(d)[0] ?? [q, hh];
      msg.replaceChildren(h('b', null, hit ? '¡Se prende el pueblo!' : `${why} Servía, por ejemplo, ${sq} m³/s cayendo ${sc} m.`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const k = e.key;
      if (k === 'ArrowUp' || k === 'ArrowDown' || k === 'ArrowLeft' || k === 'ArrowRight') e.preventDefault();
      if (k === 'ArrowUp') move(1, 0); else if (k === 'ArrowDown') move(-1, 0);
      else if (k === 'ArrowRight') move(0, 1); else if (k === 'ArrowLeft') move(0, -1);
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); void check(); }
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), scene, ctl, msg);
    render();
  });
}

// ----- La rueda de colores (Arte, con Van Gogh): mezclar pinturas y elegir complementarios -----

async function ruedaColores(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['color'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await colorRound(sh, c, `Cuadro ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} cuadros pintados`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

const colorName = (r: number | 'pardo' | 'sucio') => r === 'pardo' ? 'un gris pardo, apagado' : r === 'sucio' ? 'un color sucio, entre dos' : WHEEL[r].name;
const colorHex = (r: number | 'pardo' | 'sucio') => r === 'pardo' ? PARDO : r === 'sucio' ? '#8a7a4a' : WHEEL[r].hex;

function colorRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d = c.color!;
    const mez = d.modo === 'mezcla';
    // En la mezcla se eligen dos pinturas de la paleta; en el complemento, una de la rueda
    const opciones = mez ? d.paleta! : WHEEL.map((_, i) => i);
    let cur = 0, picked: number[] = [], left = tries, done = false;
    const lienzo = h('div', { class: 'col-lienzo' }), pots = h('div', { class: mez ? 'col-paleta' : 'col-rueda' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'rel-ctl' });
    const result = (): number | 'pardo' | 'sucio' | null => mez ? (picked.length === 2 ? mezcla(picked[0], picked[1]) : null) : (picked.length ? picked[0] : null);
    const render = () => {
      const r = result();
      // El lienzo: en la mezcla, lo que pide el cuadro y lo que va saliendo; en el complemento, el color del cuadro
      // de fondo con el elegido en el centro (así se ve si «vibra»)
      lienzo.replaceChildren(mez
        ? h('div', { class: 'col-par' },
          h('div', { class: 'col-sw' }, h('span', { style: { background: WHEEL[d.target].hex } }), h('small', null, `Pide: ${WHEEL[d.target].name}`)),
          h('div', { class: 'col-sw' }, h('span', { style: { background: r === null ? 'transparent' : colorHex(r) }, class: r === null ? 'empty' : '' }), h('small', null, r === null ? 'Tu mezcla' : colorName(r))))
        : h('div', { class: 'col-vibra', style: { background: WHEEL[d.target].hex } }, h('span', { style: { background: r === null ? 'transparent' : colorHex(r) }, class: r === null ? 'empty' : '' }), h('small', null, WHEEL[d.target].name)));
      pots.replaceChildren(...opciones.map((ci, k) => {
        const ang = (ci / WHEEL.length) * Math.PI * 2 - Math.PI / 2;
        return h('button', { class: `col-pot ${picked.includes(ci) ? 'on' : ''} ${cur === k ? 'cur' : ''} ${!mez && ci === d.target ? 'tgt' : ''}`, title: WHEEL[ci].name, disabled: done,
          style: { background: WHEEL[ci].hex, ...(mez ? {} : { left: `${50 + Math.cos(ang) * 40}%`, top: `${50 + Math.sin(ang) * 40}%` }) },
          onclick: () => { cur = k; toggle(); } });
      }));
      ctl.replaceChildren(
        h('span', { class: 'ecu-chip' }, mez ? `Elegidas: ${picked.map((p) => WHEEL[p].name).join(' + ') || 'ninguna'}` : `Elegido: ${picked.length ? WHEEL[picked[0]].name : 'ninguno'}`),
        h('button', { class: 'btn primary', disabled: done || picked.length < (mez ? 2 : 1), onclick: () => void check() }, 'Pintar'),
        h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
    };
    const toggle = () => {
      if (done) return;
      const ci = opciones[cur];
      if (picked.includes(ci)) picked = picked.filter((p) => p !== ci);
      else if (mez) picked = [...picked.slice(-1), ci];
      else picked = [ci];
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      const r = result();
      if (r === null) return;
      left--;
      const hit = mez ? r === d.target : r === complemento(d.target);
      audio.play(hit ? 'good' : 'bad');
      const why = mez ? `Salió ${colorName(r)}.${r === 'pardo' ? ' Son opuestas en la rueda: se apagan.' : r === 'sucio' ? ' Para un color limpio, elige dos que estén a 2 o 4 pasos en la rueda.' : ''}`
        : `${WHEEL[r as number].name[0].toUpperCase()}${WHEEL[r as number].name.slice(1)} no es el opuesto del ${WHEEL[d.target].name}: busca el que está del otro lado de la rueda.`;
      if (!hit && left > 0) {
        msg.replaceChildren(h('b', null, 'No es ese.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`);
        picked = [];
        render();
        return;
      }
      done = true;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      const sol = mez ? (() => { const p = d.paleta!; for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) if (mezcla(p[i], p[j]) === d.target) return `${WHEEL[p[i]].name} con ${WHEEL[p[j]].name}`; return ''; })() : WHEEL[complemento(d.target)].name;
      msg.replaceChildren(h('b', null, hit ? '¡Así se pinta!' : `${why} Era ${sol}.`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); cur = (cur - 1 + opciones.length) % opciones.length; render(); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); cur = (cur + 1) % opciones.length; render(); }
      else if (e.key === ' ') { e.preventDefault(); toggle(); }
      else if (e.key === 'Enter') { e.preventDefault(); void check(); }
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), h('div', { class: 'col-scene' }, lienzo, pots), ctl, msg);
    render();
  });
}

// ----- El cuadro de los cruces (Ciencia, con Mendel): llenar el cuadro, contar hijos, adivinar a los padres -----

async function cuadroCruces(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['herencia'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await herenciaRound(sh, c, `Cruce ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} cruces bien hechos`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

/** Un guisante (o una flor, o una planta) que muestra el rasgo. */
function pea(rasgo: RasgoId, dom: boolean, small = false): HTMLElement {
  const f = dom ? RASGOS[rasgo].dom : RASGOS[rasgo].rec;
  return h('span', { class: `her-pea her-${rasgo} ${dom ? 'dom' : 'rec'} ${small ? 'sm' : ''}`, title: f.name, style: { '--pc': f.hex } });
}

function herenciaRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d = c.herencia!;
    const R = RASGOS[d.rasgo];
    const modo = d.modo;
    let padres: [Geno, Geno] = d.padres ? [...d.padres] : [2, 2];
    let celdas: (Geno | null)[] = [null, null, null, null];
    let cuantas = 0, cur = 0, left = tries, done = false;
    const total = d.total ?? 4;
    const bad = new Set<number>();
    const scene = h('div', { class: 'her-scene' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'rel-ctl' });
    const planta = (k: 0 | 1) => {
      const g = padres[k], sel = modo === 'padres' && !done;
      return h(sel ? 'button' : 'div', { class: `her-padre ${sel && cur === k ? 'cur' : ''}`, disabled: done || undefined, onclick: sel ? () => { cur = k; cycle(); } : undefined },
        h('small', null, `Planta ${k + 1}`), pea(d.rasgo, g > 0), h('b', null, genoTxt(g, d.rasgo)), h('small', null, muestra(g, d.rasgo).name), sel ? h('i', null, '▲ ▼') : null);
    };
    // El cuadro: arriba, los factores de la planta 2; a la izquierda, los de la planta 1
    const grid = (show: boolean) => {
      const L = R.letra, l = L.toLowerCase();
      const ga = gametos(padres[0]), gb = gametos(padres[1]), sol = cuadro(padres[0], padres[1]).flat();
      const cells: HTMLElement[] = [h('span', { class: 'her-x' }, '×'), ...gb.map((x) => h('span', { class: 'her-h' }, x ? L : l))];
      ga.forEach((x, i) => {
        cells.push(h('span', { class: 'her-h' }, x ? L : l));
        gb.forEach((_, j) => {
          const k = i * 2 + j;
          const v = modo === 'cuadro' && !show ? celdas[k] : show ? sol[k] : null;
          const txt = v === null ? '?' : genoTxt(v, d.rasgo);
          cells.push(modo === 'cuadro' && !done
            ? h('button', { class: `her-c ${cur === k ? 'cur' : ''} ${bad.has(k) ? 'bad' : ''}`, onclick: () => { cur = k; cycle(); } }, v === null ? '?' : pea(d.rasgo, v > 0, true), v === null ? null : h('b', null, txt))
            : h('span', { class: `her-c ${v === null ? 'empty' : ''}` }, v === null ? '?' : pea(d.rasgo, v > 0, true), v === null ? null : h('b', null, txt)));
        });
      });
      return h('div', { class: 'her-grid' }, ...cells);
    };
    const render = () => {
      const parts: HTMLElement[] = [h('div', { class: 'her-padres' }, planta(0), h('span', { class: 'her-por' }, '×'), planta(1))];
      if (modo === 'cuadro' || done) parts.push(grid(done));
      else if (modo === 'cuantas') {
        const n = Math.min(total, 16), k = Math.round(cuantas * n / total);
        parts.push(h('div', { class: 'her-hijos' }, h('small', null, `${total} hijos`), h('div', { class: 'her-fila' }, ...Array.from({ length: n }, (_, i) => pea(d.rasgo, i < k, true)))));
      } else {
        const hj = d.hijos!;
        parts.push(h('div', { class: 'her-hijos' }, h('small', null, 'Los hijos salieron así'), h('div', { class: 'her-fila' }, pea(d.rasgo, true), h('b', null, `${hj.dom} ${R.dom.name}${hj.dom === 1 ? '' : 's'}`), h('span', null, ' : '), pea(d.rasgo, false), h('b', null, `${hj.rec} ${R.rec.name}${hj.rec === 1 ? '' : 's'}`))));
      }
      scene.replaceChildren(...parts);
      ctl.replaceChildren(
        modo === 'cuantas' ? h('span', { class: 'her-step' },
          h('button', { class: 'btn', disabled: done || cuantas <= 0, onclick: () => { cuantas = Math.max(0, cuantas - total / 4); render(); } }, '−'),
          h('span', { class: 'ecu-chip' }, `${cuantas} ${R.dom.name}${cuantas === 1 ? '' : 's'}, ${total - cuantas} ${R.rec.name}${total - cuantas === 1 ? '' : 's'}`),
          h('button', { class: 'btn', disabled: done || cuantas >= total, onclick: () => { cuantas = Math.min(total, cuantas + total / 4); render(); } }, '+'))
          : h('span', { class: 'ecu-chip' }, modo === 'cuadro' ? 'Toca una casilla para cambiarla' : 'Toca una planta para cambiarla'),
        h('button', { class: 'btn primary', disabled: done || (modo === 'cuadro' && celdas.includes(null)), onclick: () => void check() }, 'Cruzar'),
        h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
    };
    const cycle = (dir = 1) => {
      if (done) return;
      const ord: Geno[] = [2, 1, 0];
      if (modo === 'cuadro') { const v = celdas[cur]; celdas[cur] = v === null ? ord[0] : ord[(ord.indexOf(v) + dir + 3) % 3]; bad.delete(cur); }
      else if (modo === 'padres') { const k = cur as 0 | 1; padres[k] = ord[(ord.indexOf(padres[k]) + dir + 3) % 3]; }
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      const sol = cuadro(padres[0], padres[1]).flat();
      let hit = false, why = '';
      if (modo === 'cuadro') {
        if (celdas.includes(null)) return;
        bad.clear(); celdas.forEach((v, k) => { if (v !== sol[k]) bad.add(k); });
        hit = bad.size === 0;
        why = `${bad.size} casilla${bad.size === 1 ? '' : 's'} no cuadra${bad.size === 1 ? '' : 'n'}: cada una junta la letra de su fila con la de su columna.`;
      } else if (modo === 'cuantas') {
        hit = cuantas === cuantasDom(d);
        why = `Piensa en el cuadro: de cada 4 casillas, ¿cuántas llevan al menos una ${R.letra} mayúscula?`;
      } else {
        hit = padresSirven(d, padres[0], padres[1]);
        const k = domDe4(padres[0], padres[1]);
        why = k === 4 ? `Con esos padres, todos los hijos salen ${R.dom.name}s.` : k === 0 ? `Con esos padres, todos los hijos salen ${R.rec.name}s.` : `Con esos padres salen ${k} ${R.dom.name}${k === 1 ? '' : 's'} por cada ${4 - k} ${R.rec.name}${4 - k === 1 ? '' : 's'}.`;
      }
      left--;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) {
        msg.replaceChildren(h('b', null, 'No es eso.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`);
        render();
        return;
      }
      if (!hit && modo === 'padres') { // Muestra un par que sí sirve
        const ok = GENOS.flatMap((a) => GENOS.map((b) => [a, b] as [Geno, Geno])).find(([a, b]) => padresSirven(d, a, b));
        if (ok) padres = ok;
      }
      done = true;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      const solTxt = modo === 'cuantas' ? ` Eran ${cuantasDom(d)} de ${total}.` : modo === 'padres' ? ` Sirve ${genoTxt(padres[0], d.rasgo)} × ${genoTxt(padres[1], d.rasgo)}.` : ' Así queda el cuadro.';
      msg.replaceChildren(h('b', null, hit ? '¡Así se hereda!' : `${why}${solTxt}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const n = modo === 'cuadro' ? 4 : 2;
      if (e.key === 'ArrowLeft') { e.preventDefault(); if (modo === 'cuantas') cuantas = Math.max(0, cuantas - total / 4); else cur = (cur - 1 + n) % n; render(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); if (modo === 'cuantas') cuantas = Math.min(total, cuantas + total / 4); else cur = (cur + 1) % n; render(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (modo === 'cuantas') { cuantas = Math.min(total, cuantas + total / 4); render(); } else cycle(-1); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); if (modo === 'cuantas') { cuantas = Math.max(0, cuantas - total / 4); render(); } else cycle(1); }
      else if (e.key === ' ') { e.preventDefault(); if (modo !== 'cuantas') cycle(1); }
      else if (e.key === 'Enter') { e.preventDefault(); void check(); }
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), scene, ctl, msg);
    render();
  });
}

// ----- La perspectiva (Arte, con Leonardo): el punto de fuga, el tamaño que da la distancia y la sombra -----

async function perspectiva(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['perspectiva'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await perspectivaRound(sh, c, `Boceto ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} bocetos bien hechos`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function perspectivaRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d = c.perspectiva!;
    const NS = 'http://www.w3.org/2000/svg', U = 36, INK = '#5a3a1a', RED = '#b8402a';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    let pt: [number, number] = [Math.round(ANCHO / 2), Math.round(ALTO / 2)];
    let alto = 1, dir = 0, left = tries, done = false;
    const maxH = d.cerca ? d.cerca.h : 1;
    const box = h('div', { class: 'per-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'rel-ctl' });
    const figura = (svg: SVGElement, x: number, pies: number, hh: number, color: string, dash = false) => {
      const w = hh * 0.32 * U, top = (pies - hh) * U;
      const g = el('g', { stroke: color, 'stroke-width': 2, fill: dash ? 'none' : `${color}33`, ...(dash ? { 'stroke-dasharray': '4 3' } : {}) });
      g.append(el('circle', { cx: x * U, cy: top + hh * 0.11 * U, r: hh * 0.11 * U }));
      g.append(el('rect', { x: x * U - w / 2, y: top + hh * 0.22 * U, width: w, height: hh * 0.78 * U, rx: w * 0.25 }));
      svg.append(g);
    };
    const render = () => {
      const svg = el('svg', { viewBox: `-4 -4 ${ANCHO * U + 8} ${ALTO * U + 8}`, class: 'per-svg' }) as SVGSVGElement;
      svg.append(el('rect', { x: 0, y: 0, width: ANCHO * U, height: ALTO * U, fill: '#f2e6c8', stroke: '#c8b080' }));
      if (d.modo === 'fuga') {
        // Puntos de la cuadrícula (donde se puede marcar) y las líneas a medio camino
        for (let x = 0; x <= ANCHO; x++) for (let y = 0; y <= ALTO; y++) svg.append(el('circle', { cx: x * U, cy: y * U, r: 1.5, fill: '#c8b080' }));
        const [fx, fy] = d.fuga!;
        for (const [x, y] of d.lineas!) {
          const k = done ? 1 : 0.5;
          svg.append(el('line', { x1: x * U, y1: y * U, x2: (x + (fx - x) * k) * U, y2: (y + (fy - y) * k) * U, stroke: INK, 'stroke-width': 3, 'stroke-linecap': 'round' }));
        }
        if (done) { svg.append(el('line', { x1: 0, y1: fy * U, x2: ANCHO * U, y2: fy * U, stroke: '#3a7ab8', 'stroke-width': 1.5, 'stroke-dasharray': '6 4' })); svg.append(el('circle', { cx: fx * U, cy: fy * U, r: 7, fill: '#3a7ab8' })); }
        svg.append(el('circle', { cx: pt[0] * U, cy: pt[1] * U, r: 9, fill: 'none', stroke: RED, 'stroke-width': 3 }));
        svg.append(el('circle', { cx: pt[0] * U, cy: pt[1] * U, r: 2.5, fill: RED }));
        svg.addEventListener('click', (e) => {
          if (done) return;
          const r = svg.getBoundingClientRect(), sx = (ANCHO * U + 8) / r.width;
          pt = [Math.max(0, Math.min(ANCHO, Math.round(((e.clientX - r.left) * sx - 4) / U))), Math.max(0, Math.min(ALTO, Math.round(((e.clientY - r.top) * sx - 4) / U)))];
          render();
        });
      } else if (d.modo === 'tamano') {
        const H = d.horizonte!, cc = d.cerca!, L = d.lejos!;
        svg.append(el('rect', { x: 0, y: H * U, width: ANCHO * U, height: (ALTO - H) * U, fill: '#d8c8a0' }));
        svg.append(el('line', { x1: 0, y1: H * U, x2: ANCHO * U, y2: H * U, stroke: '#3a7ab8', 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }));
        svg.append(el('text', { x: 6, y: H * U - 6, 'font-size': 12, fill: '#3a7ab8' }, 'horizonte'));
        for (let y = 0; y <= ALTO; y++) svg.append(el('text', { x: ANCHO * U - 4, y: y * U + 4, 'font-size': 10, fill: '#a8946a', 'text-anchor': 'end' }, String(y)));
        figura(svg, 3, cc.y, cc.h, INK);
        if (done) figura(svg, 8, L, alturaLejos(d), '#3a7ab8', true);
        figura(svg, 8, L, alto, RED);
      } else {
        const cx = ANCHO / 2 * U, cy = ALTO / 2 * U, L = DIRS[d.luz!];
        if (dir >= 0) { const s = DIRS[dir]; svg.append(el('ellipse', { cx: cx + s.dx * 52, cy: cy + 30 + s.dy * 26, rx: 46, ry: 18, fill: '#5a4a3a', opacity: 0.45 })); }
        svg.append(el('ellipse', { cx, cy: cy + 30, rx: 40, ry: 10, fill: '#c8b090' }));
        const gid = `per-g-${c.id}`;
        const grad = el('radialGradient', { id: gid, cx: 0.5 + L.dx * 0.25, cy: 0.5 + L.dy * 0.25, r: 0.75 });
        grad.append(el('stop', { offset: '0%', 'stop-color': '#fff4dc' }), el('stop', { offset: '55%', 'stop-color': '#c89a6a' }), el('stop', { offset: '100%', 'stop-color': '#4a2e1a' }));
        const defs = el('defs', {}); defs.append(grad); svg.append(defs);
        svg.append(el('circle', { cx, cy, r: 46, fill: `url(#${gid})` }));
        const lx = cx + L.dx * 150, ly = cy + L.dy * 110;
        svg.append(el('circle', { cx: lx, cy: ly, r: 14, fill: '#ffd23d', stroke: '#e8a020', 'stroke-width': 3 }));
        for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; svg.append(el('line', { x1: lx + Math.cos(a) * 18, y1: ly + Math.sin(a) * 18, x2: lx + Math.cos(a) * 25, y2: ly + Math.sin(a) * 25, stroke: '#e8a020', 'stroke-width': 2.5 })); }
        DIRS.forEach((s, k) => {
          const ax = cx + s.dx * 95, ay = cy + s.dy * 95;
          const b = el('g', { class: `per-dir ${k === dir ? 'on' : ''}`, transform: `translate(${ax} ${ay}) rotate(${k * 45})` });
          b.append(el('circle', { cx: 0, cy: 0, r: 13, fill: k === dir ? RED : '#e8dcc0', stroke: INK, 'stroke-width': 1.5 }));
          b.append(el('path', { d: 'M0,-7 L5,3 L-5,3 Z', fill: k === dir ? '#fff' : INK }));
          b.addEventListener('click', () => { if (!done) { dir = k; render(); } });
          svg.append(b);
        });
      }
      box.replaceChildren(svg);
      ctl.replaceChildren(
        d.modo === 'tamano' ? h('span', { class: 'her-step' },
          h('button', { class: 'btn', disabled: done || alto <= 1, onclick: () => { alto--; render(); } }, '−'),
          h('span', { class: 'ecu-chip' }, `Alto: ${alto} casilla${alto === 1 ? '' : 's'}`),
          h('button', { class: 'btn', disabled: done || alto >= maxH, onclick: () => { alto++; render(); } }, '+'))
          : h('span', { class: 'ecu-chip' }, d.modo === 'fuga' ? `Punto: (${pt[0]}, ${pt[1]})` : `La sombra cae hacia ${DIRS[dir].name}`),
        h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Trazar'),
        h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
    };
    const check = async () => {
      if (done || left <= 0) return;
      let hit = false, why = '';
      if (d.modo === 'fuga') {
        hit = pt[0] === d.fuga![0] && pt[1] === d.fuga![1];
        why = 'Prolonga las líneas con la vista: el punto de fuga es donde se cruzan todas.';
      } else if (d.modo === 'tamano') {
        const ok2 = alturaLejos(d);
        hit = alto === ok2;
        why = alto > ok2 ? 'Muy grande: lo lejano se ve más chico.' : 'Muy chica: no está tan lejos.';
        why += ` Fíjate en cuánto le falta a cada una para llegar al horizonte.`;
      } else {
        hit = dir === sombraDe(d.luz!);
        why = 'La sombra cae del lado contrario a la luz.';
      }
      left--;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, 'No es eso.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); render(); return; }
      done = true;
      if (!hit && d.modo === 'sombra') dir = sombraDe(d.luz!);
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      const sol = d.modo === 'fuga' ? ` Era (${d.fuga![0]}, ${d.fuga![1]}), en el horizonte.` : d.modo === 'tamano' ? ` Eran ${alturaLejos(d)} casillas (en azul).` : ` Caía hacia ${DIRS[sombraDe(d.luz!)].name}.`;
      msg.replaceChildren(h('b', null, hit ? '¡Así se dibuja!' : `${why}${sol}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const k = e.key;
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter'].includes(k)) return;
      e.preventDefault();
      if (k === 'Enter') { void check(); return; }
      if (d.modo === 'fuga') {
        if (k === 'ArrowLeft') pt = [Math.max(0, pt[0] - 1), pt[1]]; else if (k === 'ArrowRight') pt = [Math.min(ANCHO, pt[0] + 1), pt[1]];
        else if (k === 'ArrowUp') pt = [pt[0], Math.max(0, pt[1] - 1)]; else pt = [pt[0], Math.min(ALTO, pt[1] + 1)];
      } else if (d.modo === 'tamano') { if (k === 'ArrowUp' || k === 'ArrowRight') alto = Math.min(maxH, alto + 1); else alto = Math.max(1, alto - 1); }
      else dir = (dir + (k === 'ArrowRight' || k === 'ArrowDown' ? 1 : 7)) % 8;
      render();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ----- El quipu (Historia, con Pachacútec): leer y anudar números en base diez, y la cuerda que suma -----

async function quipu(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['quipu'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await quipuRound(sh, c, `Cuerda ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} cuerdas bien contadas`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

/** Colores de las cuerdas colgantes (algodón y lana teñidos). */
const QUIPU_COLORS = ['#c8402a', '#e8c040', '#3a7ab8', '#4a8a4a', '#8a4a8a'];

function quipuRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d = c.quipu!;
    const NS = 'http://www.w3.org/2000/svg';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    const P = posicionesDe(d), first = 4 - P; // índice en POSICIONES de la primera posición visible
    const target = quipuAnswer(d);
    let k = [0, 0, 0, 0], cur = 3, left = tries, done = false;
    const box = h('div', { class: 'qui-tela' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const BAND = 62, TOP = 34;
    /** Dibuja una cuerda colgante con sus nudos en x. */
    const cuerda = (svg: SVGElement, x: number, kn: number[], color: string, opts2: { ghost?: boolean; sel?: number; label?: string } = {}) => {
      const g = el('g', opts2.ghost ? { opacity: 0.55 } : {});
      const bottom = TOP + P * BAND + 16;
      g.append(el('line', { x1: x, y1: TOP, x2: x, y2: bottom, stroke: color, 'stroke-width': 4, 'stroke-linecap': 'round' }));
      for (let i = first; i < 4; i++) {
        const y0 = TOP + (i - first) * BAND + 8, n = kn[i];
        if (opts2.sel === i) g.append(el('rect', { x: x - 20, y: y0 - 6, width: 40, height: BAND - 4, rx: 8, fill: 'none', stroke: '#fff4d0', 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
        if (i < 3) {
          // Nudos simples, en fila hacia abajo
          const sp = Math.min(9, (BAND - 14) / Math.max(1, n - 1));
          for (let j = 0; j < n; j++) g.append(el('circle', { cx: x, cy: y0 + 4 + j * sp, r: 4, fill: color, stroke: '#2a1a0a', 'stroke-width': 1 }));
        } else if (n === 1) {
          // El uno: un nudo en ocho
          g.append(el('ellipse', { cx: x, cy: y0 + 10, rx: 5, ry: 6, fill: 'none', stroke: color, 'stroke-width': 4 }));
          g.append(el('ellipse', { cx: x, cy: y0 + 21, rx: 5, ry: 6, fill: 'none', stroke: color, 'stroke-width': 4 }));
        } else if (n > 1) {
          // Nudo largo: tantas vueltas como el número
          g.append(el('rect', { x: x - 6, y: y0, width: 12, height: n * 5.6 + 2, rx: 5, fill: color, stroke: '#2a1a0a', 'stroke-width': 1 }));
          for (let j = 1; j < n; j++) g.append(el('line', { x1: x - 6, y1: y0 + 1 + j * 5.6, x2: x + 6, y2: y0 + 1 + j * 5.6 - 2, stroke: '#2a1a0a', 'stroke-width': 1 }));
        }
      }
      g.append(el('circle', { cx: x, cy: bottom + 3, r: 3, fill: color }));
      if (opts2.label) g.append(el('text', { x, y: bottom + 22, 'font-size': 13, fill: '#3a2a1a', 'text-anchor': 'middle', 'font-weight': 'bold' }, opts2.label));
      svg.append(g);
    };
    const render = () => {
      const cuerdas = d.modo === 'sumar' ? d.cuerdas! : [];
      const W = d.modo === 'sumar' ? 120 + (cuerdas.length + 1) * 70 : 320;
      const H = TOP + P * BAND + 44;
      const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'qui-svg', style: `width:${Math.min(W * 1.25, 520)}px` });
      svg.append(el('rect', { x: 0, y: 0, width: W, height: H, rx: 10, fill: '#efe2c2' }));
      // Las bandas de cada posición, para guiar el ojo
      for (let i = first; i < 4; i++) {
        const y = TOP + (i - first) * BAND;
        if (i > first) svg.append(el('line', { x1: 6, y1: y + 2, x2: W - 6, y2: y + 2, stroke: '#c8b088', 'stroke-width': 1, 'stroke-dasharray': '3 4' }));
        svg.append(el('text', { x: 8, y: y + BAND / 2 + 4, 'font-size': 11, fill: '#8a6a3a' }, POSICIONES[i]));
      }
      // La cuerda principal, de lado a lado
      svg.append(el('path', { d: `M 70 ${TOP - 10} Q ${W / 2} ${TOP + 4} ${W - 10} ${TOP - 10}`, stroke: '#8a6a3a', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }));
      if (d.modo === 'leer') {
        cuerda(svg, 150, nudos(d.n!), QUIPU_COLORS[(d.n! % 5)], { label: d.que });
        const num = h('div', { class: 'qui-num' }, ...[...Array(P).keys()].map((j) => h('span', { class: first + j === cur && !done ? 'cur' : '' }, String(k[first + j]))));
        box.replaceChildren(svg, num);
      } else if (d.modo === 'anudar') {
        cuerda(svg, 150, k, QUIPU_COLORS[(d.n! % 5)], { sel: done ? undefined : cur, label: d.que });
        if (done) cuerda(svg, 230, nudos(d.n!), '#3a7ab8', { ghost: true, label: 'así era' });
        box.replaceChildren(svg);
      } else {
        cuerdas.forEach((n, j) => cuerda(svg, 100 + j * 70, nudos(n), QUIPU_COLORS[j % 5], { label: done ? String(n) : '' }));
        const xs = 100 + cuerdas.length * 70 + 20;
        svg.append(el('line', { x1: xs - 30, y1: TOP, x2: xs - 30, y2: TOP + P * BAND, stroke: '#a8946a', 'stroke-width': 1.5, 'stroke-dasharray': '2 4' }));
        cuerda(svg, xs, k, '#6a3a1a', { sel: done ? undefined : cur, label: done ? `= ${target}` : 'la suma' });
        box.replaceChildren(svg);
      }
      ctl.replaceChildren(
        h('span', { class: 'her-step' },
          h('button', { class: 'btn', disabled: done || cur <= first, onclick: () => { cur--; render(); } }, '◀'),
          h('span', { class: 'ecu-chip' }, POSICIONES[cur]),
          h('button', { class: 'btn', disabled: done || cur >= 3, onclick: () => { cur++; render(); } }, '▶')),
        h('span', { class: 'her-step' },
          h('button', { class: 'btn', disabled: done || k[cur] <= 0, onclick: () => { k[cur]--; render(); } }, '−'),
          h('span', { class: 'ecu-chip' }, d.modo === 'leer' ? `Cifra: ${k[cur]}` : `Nudos: ${k[cur]}`),
          h('button', { class: 'btn', disabled: done || k[cur] >= 9, onclick: () => { k[cur]++; render(); } }, '+')),
        h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, d.modo === 'leer' ? 'Leer' : 'Anudar'),
        h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
    };
    const check = async () => {
      if (done || left <= 0) return;
      const v = valor(k), hit = v === target;
      left--;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) {
        const t = nudos(target), mal = [0, 1, 2, 3].filter((i) => k[i] !== t[i]).map((i) => POSICIONES[i]);
        const why = d.modo === 'sumar' ? `La suma da ${v > target ? 'menos' : 'más'}.` : v > target ? 'Te pasaste.' : 'Te falta.';
        msg.replaceChildren(h('b', null, 'No es eso.'), ` ${why} Revisa ${mal.length === 1 ? 'las' : 'estas posiciones:'} ${mal.join(', ')}. Te queda ${left} intento${left === 1 ? '' : 's'}.`);
        render();
        return;
      }
      done = true;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      msg.replaceChildren(h('b', null, hit ? '¡Bien contado, quipucamayoc!' : `Era ${target}.`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const key = e.key;
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter'].includes(key)) return;
      e.preventDefault();
      if (key === 'Enter') { void check(); return; }
      if (key === 'ArrowLeft') cur = Math.max(first, cur - 1);
      else if (key === 'ArrowRight') cur = Math.min(3, cur + 1);
      else if (key === 'ArrowUp') k[cur] = Math.min(9, k[cur] + 1);
      else k[cur] = Math.max(0, k[cur] - 1);
      render();
    });
    const pedido = d.modo === 'anudar' ? h('div', { class: 'qui-pide' }, `Anuda: ${d.n}${d.que ? ` ${d.que}` : ''}`) : '';
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), pedido, box, ctl, msg);
    render();
  });
}

// ----- El fresco (Arte, con Miguel Ángel): repartir el trabajo en jornadas antes de que se seque el yeso -----

async function fresco(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['fresco'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await frescoRound(sh, c, `Franja ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} franjas pintadas a tiempo`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function frescoRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d = c.fresco!, n = d.partes.length, min = minimoDe(d);
    const total = d.partes.reduce((a, [, x]) => a + x, 0);
    let cortes = new Set<number>(), cur = 0, guess = 1, left = tries, done = false;
    const strip = h('div', { class: 'fre-strip' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const toggle = (i: number) => { if (done || i < 0 || i >= n - 1) return; cortes.has(i) ? cortes.delete(i) : cortes.add(i); render(); };
    const render = () => {
      // Las jornadas que se ven: las del jugador (cortes) o, al final del modo mínimo, las de la solución
      const shown = d.modo === 'minimo' && done ? new Set(jornadas(d).slice(0, -1).map((g) => g[g.length - 1])) : d.modo === 'cortes' ? cortes : new Set<number>();
      const dias = d.modo === 'minimo' && !done ? [] : horasPorDia(d, shown);
      const row = h('div', { class: 'fre-row' });
      d.partes.forEach(([k, hr], i) => {
        row.append(h('div', { class: 'fre-parte', style: { flex: String(hr), background: PARTE_COLOR[k] } }, h('b', null, `${hr} h`), h('small', null, k)));
        if (i < n - 1) {
          const on = shown.has(i);
          row.append(h('button', { class: `fre-gap${on ? ' on' : ''}${d.modo === 'cortes' && i === cur && !done ? ' cur' : ''}`, disabled: done || d.modo !== 'cortes', onclick: () => { cur = i; toggle(i); } }, on ? '✂' : ''));
        }
      });
      const bars = h('div', { class: 'fre-dias' }, ...dias.map((x, j) => h('span', { class: `ecu-chip${x > d.seca ? ' bad' : ''}` }, `Jornada ${j + 1}: ${x} h${x > d.seca ? ' (¡se secó!)' : ''}`)));
      strip.replaceChildren(h('div', { class: 'fre-yeso' }, `El yeso aguanta ${d.seca} horas · total ${total} h`), row, bars);
      ctl.replaceChildren(
        d.modo === 'minimo' ? h('span', { class: 'her-step' },
          h('button', { class: 'btn', disabled: done || guess <= 1, onclick: () => { guess--; render(); } }, '−'),
          h('span', { class: 'ecu-chip' }, `${guess} jornada${guess === 1 ? '' : 's'}`),
          h('button', { class: 'btn', disabled: done || guess >= n, onclick: () => { guess++; render(); } }, '+'))
          : h('span', { class: 'ecu-chip' }, `${cortes.size + 1} jornada${cortes.size ? 's' : ''}`),
        h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Pintar'),
        h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
    };
    const check = async () => {
      if (done || left <= 0) return;
      let hit: boolean, why = '';
      if (d.modo === 'minimo') {
        hit = guess === min;
        why = guess < min ? 'Con tan pocas, alguna jornada se pasa de las horas del yeso.' : 'Se puede con menos: llena cada día todo lo que aguante el yeso.';
      } else {
        const dias = horasPorDia(d, cortes), over = dias.findIndex((x) => x > d.seca);
        hit = over < 0 && dias.length === min;
        why = over >= 0 ? `La jornada ${over + 1} lleva ${dias[over]} horas: el yeso se seca antes.` : `Usaste ${dias.length} jornadas; se puede con ${min}. Llena cada día todo lo que aguante el yeso.`;
      }
      left--;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, 'No es eso.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); render(); return; }
      done = true;
      if (!hit && d.modo === 'cortes') cortes = new Set(jornadas(d).slice(0, -1).map((g) => g[g.length - 1]));
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      msg.replaceChildren(h('b', null, hit ? '¡Pintado a tiempo!' : `${why} Eran ${min} jornadas.`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const k = e.key;
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' '].includes(k)) return;
      e.preventDefault();
      if (k === 'Enter') { void check(); return; }
      if (d.modo === 'minimo') { if (k === 'ArrowUp' || k === 'ArrowRight') guess = Math.min(n, guess + 1); else if (k === 'ArrowDown' || k === 'ArrowLeft') guess = Math.max(1, guess - 1); }
      else if (k === 'ArrowLeft') cur = Math.max(0, cur - 1);
      else if (k === 'ArrowRight') cur = Math.min(n - 2, cur + 1);
      else { toggle(cur); return; }
      render();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), strip, ctl, msg);
    render();
  });
}

// ----- El seked (Historia, con Hemiunu): la pendiente de una pirámide en palmos por codo, su alto o su base -----

async function seked(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['seked'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await sekedRound(sh, c, `Pirámide ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} pirámides bien medidas`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function sekedRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d = c.seked!, target = sekedAnswer(d), R = sekedRango(d), s = sekedDe(d);
    const NS = 'http://www.w3.org/2000/svg', INK = '#5a3a1a', RED = '#b8402a', SKY = '#3a7ab8';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    // El jugador empieza en un valor que no es la respuesta (a mitad de camino del rango razonable)
    let guess = d.modo === 'seked' ? 4 : d.modo === 'alto' ? Math.max(1, Math.round(target / 20) * 10 || 10) : Math.max(2, Math.round(target / 40) * 20 || 20);
    if (guess === target) guess += R.paso * (d.modo === 'seked' ? 2 : 5);
    let typed = '', left = tries, done = false;
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const fmt = (x: number) => (d.modo === 'seked' ? `${palmosTxt(x)} palmos` : `${x} codos`);
    const setGuess = (x: number) => { guess = Math.max(R.min, Math.min(R.max, x)); typed = ''; render(); };
    const render = () => {
      const W = 520, H = 280, G = 230; // ancho, alto y la línea del suelo
      const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sek-svg' }) as SVGSVGElement;
      svg.append(el('rect', { x: 0, y: 0, width: W, height: G, fill: '#f4e6c4' }));
      svg.append(el('rect', { x: 0, y: G, width: W, height: H - G, fill: '#e0c890' }));
      // La pirámide, a escala (siempre la verdadera: el dibujo no da el número, hay que calcularlo)
      const k = Math.min(300 / d.base, 190 / d.alto), bw = d.base * k, ah = d.alto * k, x0 = 40, xm = x0 + bw / 2;
      svg.append(el('polygon', { points: `${x0},${G} ${xm},${G - ah} ${x0 + bw},${G}`, fill: '#ece2c8', stroke: INK, 'stroke-width': 2 }));
      for (let i = 1; i < 6; i++) { const y = G - (ah * i) / 6, dx = (bw / 2) * (i / 6); svg.append(el('line', { x1: x0 + dx, y1: y, x2: x0 + bw - dx, y2: y, stroke: '#c8b48a', 'stroke-width': 1 })); }
      // Alto (línea punteada al centro) y base
      svg.append(el('line', { x1: xm, y1: G, x2: xm, y2: G - ah, stroke: SKY, 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }));
      const lbl = (x: number, y: number, t: string, col = INK, anchor = 'middle') => svg.append(el('text', { x, y, 'font-size': 14, 'font-weight': 'bold', fill: col, 'text-anchor': anchor }, t));
      const q = (m: SekedDef['modo'], v: string) => (d.modo === m ? (done ? v : '?') : v);
      lbl(xm + 6, G - ah / 2, `alto: ${q('alto', `${d.alto} codos`)}`, d.modo === 'alto' ? RED : SKY, 'start');
      lbl(xm, G + 20, `base: ${q('base', `${d.base} codos`)}`, d.modo === 'base' ? RED : INK);
      lbl(xm, G - ah - 10, d.que ?? 'la pirámide', '#8a6a3a');
      // El triangulito del seked, a la derecha: sube 1 codo, avanza «seked» palmos
      const ux = 390, uy = 190, cu = 84, pw = (s / PALMOS) * cu;
      svg.append(el('polygon', { points: `${ux},${uy} ${ux + pw},${uy} ${ux},${uy - cu}`, fill: '#e8d8b0', stroke: INK, 'stroke-width': 2 }));
      for (let i = 1; i < PALMOS; i++) svg.append(el('line', { x1: ux - 5, y1: uy - (cu * i) / PALMOS, x2: ux + 5, y2: uy - (cu * i) / PALMOS, stroke: INK, 'stroke-width': 1 }));
      lbl(ux - 8, uy - cu / 2, '1 codo', INK, 'end');
      lbl(ux - 8, uy - cu / 2 + 15, '= 7 palmos', '#8a6a3a', 'end');
      lbl(ux + pw / 2, uy + 18, `seked: ${q('seked', `${palmosTxt(s)} palmos`)}`, d.modo === 'seked' ? RED : INK);
      box.replaceChildren(svg);
      const shown = typed || (d.modo === 'seked' ? palmosTxt(guess) : String(guess));
      const pad = d.modo === 'seked' ? [] : [...'1234567890'].map((n) => h('button', { class: 'btn', disabled: done, onclick: () => key(n) }, n)).concat(h('button', { class: 'btn', disabled: done, onclick: () => key('Backspace') }, '⌫'));
      ctl.replaceChildren(
        h('span', { class: 'her-step' },
          h('button', { class: 'btn', disabled: done || guess <= R.min, onclick: () => setGuess(guess - R.paso) }, '−'),
          h('span', { class: 'ecu-chip sek-val' }, `${shown} ${R.unidad}`),
          h('button', { class: 'btn', disabled: done || guess >= R.max, onclick: () => setGuess(guess + R.paso) }, '+')),
        ...(pad.length ? [h('span', { class: 'sek-pad' }, ...pad)] : []),
        h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Medir'),
        h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
    };
    const key = (k: string) => {
      if (done || d.modo === 'seked') return;
      if (k === 'Backspace') typed = typed.slice(0, -1);
      else if (typed.length < 3) typed = (typed + k).replace(/^0+/, '');
      if (typed) guess = Math.max(R.min, Math.min(R.max, Number(typed)));
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      typed = '';
      const hit = guess === target;
      left--;
      audio.play(hit ? 'good' : 'bad');
      const why = d.modo === 'seked'
        ? (guess > target ? 'Más palmos es una cara más tendida: esta sube más empinada.' : 'Menos palmos es una cara más empinada: esta es más tendida.')
        : d.modo === 'alto'
          ? (guess > target ? 'Muy alta: con ese alto la cara quedaría más empinada que su seked.' : 'Muy baja: con ese alto la cara quedaría más tendida que su seked.')
          : (guess > target ? 'Muy ancha: con esa base la cara quedaría más tendida que su seked.' : 'Muy angosta: con esa base la cara quedaría más empinada que su seked.');
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, 'No es eso.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); render(); return; }
      done = true;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      msg.replaceChildren(h('b', null, hit ? '¡Bien medido, escriba!' : `Era ${fmt(target)}.`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const k = e.key;
      if (/^[0-9]$/.test(k) || k === 'Backspace') { e.preventDefault(); key(k); return; }
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter'].includes(k)) return;
      e.preventDefault();
      if (k === 'Enter') { void check(); return; }
      if (done) return;
      setGuess(guess + (k === 'ArrowUp' || k === 'ArrowRight' ? R.paso : -R.paso));
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ----- La caja de tipos (Historia, con Gutenberg): componer la forma al revés, como en un espejo, o leerla -----

async function tipos(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['tipos'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await tiposRound(sh, c, `Línea ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} líneas bien impresas`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function tiposRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: TiposDef = c.tipos!, target = tiposAnswer(d), n = d.texto.length, caja = cajaDe(d);
    const componer = d.modo === 'componer';
    let built = '', left = tries, done = false, sale = '';
    const area = h('div', { class: 'tip-area' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    // Una pieza de metal: la cara (la letra) va al revés si `espejo`
    const pieza = (ch: string, espejo: boolean, extra = '') => h('span', { class: `tip-pieza${extra}` }, h('span', { class: espejo ? 'tip-cara esp' : 'tip-cara' }, ch === ' ' ? '' : ch));
    const papel = (txt: string, extra = '') => h('div', { class: `tip-papel${extra}` }, ...[...txt].map((ch) => h('span', { class: 'tip-letra' }, ch === ' ' ? '\u00a0' : ch)));
    const add = (ch: string) => { if (done || built.length >= n) return; built += ch; render(); };
    const back = () => { if (done) return; built = built.slice(0, -1); render(); };
    const render = () => {
      // Arriba: lo que se pide (componer) o la forma ya compuesta (leer)
      const top = componer
        ? h('div', { class: 'tip-bloque' }, h('small', null, `Tiene que salir en el papel${d.que ? ` (${d.que})` : ''}:`), papel(d.texto))
        : h('div', { class: 'tip-bloque' }, h('small', null, `La forma que dejó el cajista${d.que ? ` (${d.que})` : ''}:`), h('div', { class: 'tip-forma' }, ...[...formaDe(d.texto)].map((ch) => pieza(ch, true))));
      // El componedor (o la hoja en blanco), con sus casillas
      const slots = Array.from({ length: n }, (_, i) => {
        const ch = built[i];
        if (ch === undefined) return h('span', { class: `tip-pieza vacia${i === built.length && !done ? ' cur' : ''}` });
        return componer ? pieza(ch, true) : h('span', { class: 'tip-pieza papel' }, h('span', { class: 'tip-cara' }, ch === ' ' ? '' : ch));
      });
      const mid = h('div', { class: 'tip-bloque' }, h('small', null, componer ? 'Tu forma, en el componedor (de izquierda a derecha):' : '¿Qué saldrá en el papel?'), h('div', { class: componer ? 'tip-forma' : 'tip-forma hoja' }, ...slots));
      // Al imprimir se ve qué salió
      const bottom = sale ? h('div', { class: 'tip-bloque' }, h('small', null, 'Salió en el papel:'), papel(sale, sale === d.texto ? ' ok' : ' bad')) : '';
      area.replaceChildren(top, mid, bottom);
      const cajaEl = h('div', { class: 'tip-caja' }, ...caja.map((ch) => h('button', { class: 'tip-btn', disabled: done, title: ch === ' ' ? 'espacio' : '', onclick: () => add(ch) },
        ch === ' ' ? h('span', { class: 'tip-cara' }, '␣') : h('span', { class: componer ? 'tip-cara esp' : 'tip-cara' }, ch))));
      ctl.replaceChildren(cajaEl,
        h('button', { class: 'btn', disabled: done || !built, onclick: back }, '⌫'),
        h('button', { class: 'btn primary', disabled: done || built.length < n, onclick: () => void check() }, componer ? 'Imprimir' : 'Leer'),
        h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
    };
    const check = async () => {
      if (done || left <= 0 || built.length < n) return;
      // Lo que sale en el papel: al imprimir la forma se da vuelta
      sale = componer ? impreso(built) : built;
      const hit = built === target;
      left--;
      audio.play(hit ? 'good' : 'bad');
      const p = pistaDe(sale, d.texto);
      const why = p === 'reves'
        ? (componer ? 'Salió al revés: en la forma, la primera letra va a la derecha. Se compone de derecha a izquierda.' : 'Lo leíste al revés: la forma se lee de derecha a izquierda.')
        : p === 'espejo' ? 'Casi: alguna letra se cambió por su gemela de espejo. La b y la d, la p y la q: en el metal se ven al revés.'
          : 'Alguna letra no es la que va.';
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, 'No es eso.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); built = ''; render(); return; }
      done = true;
      if (!hit) { built = target; sale = d.texto; }
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      msg.replaceChildren(h('b', null, hit ? '¡Bien impreso, cajista!' : `${why} Era así.`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const k = e.key;
      if (k === 'Enter') { e.preventDefault(); void check(); return; }
      if (k === 'Backspace') { e.preventDefault(); back(); return; }
      const ch = k.toLowerCase();
      if (ch.length === 1 && caja.includes(ch)) { e.preventDefault(); add(ch); }
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), area, ctl, msg);
    render();
  });
}

// ----- El calendario (Historia, con Cleopatra): el año de 365 días que se atrasa un día cada 4 años -----

async function calendario(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['calendario'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await calendarioRound(sh, c, `Cuenta ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} cuentas bien hechas`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function calendarioRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: CalendarioDef = c.calendario!, target = calAnswer(d), unidad = calUnidad(d);
    const NS = 'http://www.w3.org/2000/svg', INK = '#3a2a1a', RED = '#b8402a', BLUE = '#2a6ab8';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    let guess = 0, typed = '', left = tries, done = false;
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const max = d.modo === 'dias' ? 99999 : 9999;
    const render = () => {
      const W = 520, H = 290, cx = 150, cy = 145, R = 112;
      const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sek-svg' }) as SVGSVGElement;
      svg.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f4e8c8' }));
      // La rueda del año civil: tres estaciones de cuatro meses de 30 días y los cinco días de más
      const pt = (day: number, r: number) => { const a = (day / DIAS_EGIPCIO) * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
      const arc = (d0: number, d1: number, col: string) => {
        const [x0, y0] = pt(d0, R), [x1, y1] = pt(d1, R), [x2, y2] = pt(d1, R - 26), [x3, y3] = pt(d0, R - 26), big = d1 - d0 > DIAS_EGIPCIO / 2 ? 1 : 0;
        svg.append(el('path', { d: `M${x0},${y0} A${R},${R} 0 ${big} 1 ${x1},${y1} L${x2},${y2} A${R - 26},${R - 26} 0 ${big} 0 ${x3},${y3} Z`, fill: col, stroke: INK, 'stroke-width': 1 }));
      };
      const EST = [['Akhet', '#7ab0d8', 'crecida'], ['Peret', '#8ac070', 'siembra'], ['Shemu', '#e0c060', 'cosecha']] as const;
      EST.forEach(([, col], i) => arc(i * 120, (i + 1) * 120, col));
      arc(360, 365, '#d89a8a');
      for (let m = 0; m <= 12; m++) { const [x0, y0] = pt(m * 30, R), [x1, y1] = pt(m * 30, R - 26); svg.append(el('line', { x1: x0, y1: y0, x2: x1, y2: y1, stroke: INK, 'stroke-width': m % 4 ? 0.8 : 2 })); }
      EST.forEach(([n, , what], i) => { const [x, y] = pt(i * 120 + 60, R - 46); svg.append(el('text', { x, y, 'font-size': 12, 'font-weight': 'bold', fill: INK, 'text-anchor': 'middle' }, n)); svg.append(el('text', { x, y: y + 13, 'font-size': 10, fill: '#6a5a3a', 'text-anchor': 'middle' }, what)); });
      // El 1 de Thot (año nuevo del calendario) y la salida de Sirio, que se corre lo que se atrasó
      const [tx, ty] = pt(0, R + 10);
      svg.append(el('text', { x: tx, y: ty - 4, 'font-size': 11, 'font-weight': 'bold', fill: INK, 'text-anchor': 'middle' }, '1 de Thot'));
      const lag = d.modo === 'deriva' ? (done ? target : null) : d.modo === 'anos' ? d.n : null;
      if (lag !== null) {
        const [sx, sy] = pt(lag % DIAS_EGIPCIO, R + 6);
        svg.append(el('text', { x: sx, y: sy + 5, 'font-size': 18, fill: BLUE, 'text-anchor': 'middle' }, '✶'));
        svg.append(el('text', { x: cx, y: cy + 4, 'font-size': 13, 'font-weight': 'bold', fill: BLUE, 'text-anchor': 'middle' }, `Sirio: ${lag} día${lag === 1 ? '' : 's'}`));
        svg.append(el('text', { x: cx, y: cy + 18, 'font-size': 11, fill: BLUE, 'text-anchor': 'middle' }, 'de atraso'));
      } else svg.append(el('text', { x: cx, y: cy + 4, 'font-size': 22, 'font-weight': 'bold', fill: RED, 'text-anchor': 'middle' }, d.modo === 'dias' && done ? String(target) : '?'));
      // A la derecha, la cuenta
      const lbl = (y: number, t: string, col = INK, size = 14) => svg.append(el('text', { x: 300, y, 'font-size': size, 'font-weight': 'bold', fill: col }, t));
      lbl(40, d.que ?? 'El calendario', '#8a6a3a', 13);
      lbl(70, 'Año egipcio: 365 días', INK);
      lbl(92, 'Año del sol: 365 ¼ días', INK);
      lbl(114, d.modo === 'dias' ? 'Juliano: 3 de 365 y 1 de 366' : 'Se atrasa ¼ de día por año', '#6a5a3a', 12);
      const q = (v: string) => (done ? v : '?');
      if (d.modo === 'deriva') { lbl(160, `Años: ${d.n}`, BLUE, 16); lbl(186, `Atraso: ${q(`${target} días`)}`, RED, 16); }
      else if (d.modo === 'anos') { lbl(160, `Atraso: ${d.n} días`, BLUE, 16); lbl(186, `Años: ${q(String(target))}`, RED, 16); }
      else { lbl(160, `Años: ${d.n}`, BLUE, 16); lbl(186, `Días: ${q(String(target))}`, RED, 16); }
      // Los años de cuatro en cuatro: el último de cada grupo es bisiesto
      if (d.modo === 'dias') for (let k = 0; k < Math.min(d.n, 40); k++) svg.append(el('rect', { x: 300 + (k % 20) * 10, y: 214 + Math.floor(k / 20) * 14, width: 8, height: 10, fill: k % 4 === 3 ? '#e8c040' : '#c8b890', stroke: INK, 'stroke-width': 0.5 }));
      box.replaceChildren(svg);
      const shown = typed || String(guess);
      const pad = [...'1234567890'].map((n) => h('button', { class: 'btn', disabled: done, onclick: () => key(n) }, n)).concat(h('button', { class: 'btn', disabled: done, onclick: () => key('Backspace') }, '⌫'));
      ctl.replaceChildren(
        h('span', { class: 'her-step' },
          h('button', { class: 'btn', disabled: done || guess <= 0, onclick: () => setGuess(guess - 1) }, '−'),
          h('span', { class: 'ecu-chip sek-val' }, `${shown} ${unidad}`),
          h('button', { class: 'btn', disabled: done || guess >= max, onclick: () => setGuess(guess + 1) }, '+')),
        h('span', { class: 'sek-pad' }, ...pad),
        h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Contar'),
        h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
    };
    const setGuess = (x: number) => { guess = Math.max(0, Math.min(max, x)); typed = ''; render(); };
    const key = (k: string) => {
      if (done) return;
      if (k === 'Backspace') typed = typed.slice(0, -1);
      else if (typed.length < String(max).length) typed = (typed + k).replace(/^0+/, '');
      guess = Number(typed || 0);
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      typed = '';
      const hit = guess === target;
      left--;
      audio.play(hit ? 'good' : 'bad');
      const why = d.modo === 'deriva'
        ? 'Cada año se atrasa un cuarto de día: un día entero cada 4 años. Divide los años entre 4.'
        : d.modo === 'anos'
          ? 'Un día de atraso son 4 años. Multiplica los días por 4.'
          : 'Cada año tiene 365 días, y uno de cada 4 tiene uno más: años × 365, más años ÷ 4.';
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, guess > target ? 'Te pasaste.' : 'Te falta.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); render(); return; }
      done = true;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      msg.replaceChildren(h('b', null, hit ? '¡Bien contado, como Sosígenes!' : `Eran ${target} ${unidad}.`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const k = e.key;
      if (/^[0-9]$/.test(k) || k === 'Backspace') { e.preventDefault(); key(k); return; }
      if (!['ArrowUp', 'ArrowDown', 'Enter'].includes(k)) return;
      e.preventDefault();
      if (k === 'Enter') { void check(); return; }
      if (!done) setGuess(guess + (k === 'ArrowUp' ? 1 : -1));
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ----- El tributo (Historia, con Nezahualcóyotl): contar de veinte en veinte con los signos de las listas de tributo -----

async function tributo(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['tributo'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await tributoRound(sh, c, `Cuenta ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} cuentas bien pintadas`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function tributoRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: TributoDef = c.tributo!, target = triAnswer(d);
    const NS = 'http://www.w3.org/2000/svg', INK = '#2a1a10', RED = '#b8302a', BLUE = '#2a6ab8';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    /** Un signo, centrado en (x, y), de unos 14 px. */
    const glifo = (g: SVGElement, i: number, x: number, y: number) => {
      if (i === 3) g.append(el('circle', { cx: x, cy: y, r: 4.5, fill: BLUE, stroke: INK, 'stroke-width': 1 }));
      else if (i === 2) {
        g.append(el('line', { x1: x - 5, y1: y + 8, x2: x - 5, y2: y - 8, stroke: INK, 'stroke-width': 1.6 }));
        g.append(el('rect', { x: x - 5, y: y - 8, width: 11, height: 8, fill: RED, stroke: INK, 'stroke-width': 1 }));
        g.append(el('rect', { x: x - 5, y: y - 8, width: 5.5, height: 4, fill: '#f4ead0', 'stroke-width': 0 }));
      } else if (i === 1) {
        g.append(el('line', { x1: x, y1: y + 8, x2: x, y2: y - 8, stroke: INK, 'stroke-width': 1.2 }));
        g.append(el('path', { d: `M${x},${y - 9} Q${x + 7},${y - 2} ${x},${y + 6} Q${x - 7},${y - 2} ${x},${y - 9} Z`, fill: '#3a9a5a', stroke: INK, 'stroke-width': 1 }));
        for (const dy of [-4, 0, 3]) g.append(el('line', { x1: x, y1: y + dy, x2: x + 4, y2: y + dy - 3, stroke: '#1a5a3a', 'stroke-width': 0.8 }));
      } else {
        g.append(el('path', { d: `M${x - 6},${y - 2} Q${x - 7},${y + 9} ${x},${y + 9} Q${x + 7},${y + 9} ${x + 6},${y - 2} Z`, fill: '#c89a5a', stroke: INK, 'stroke-width': 1 }));
        g.append(el('path', { d: `M${x - 4},${y - 2} L${x - 3},${y - 7} L${x + 3},${y - 7} L${x + 4},${y - 2}`, fill: '#d8b070', stroke: INK, 'stroke-width': 1 }));
        g.append(el('line', { x1: x - 4, y1: y - 3, x2: x + 4, y2: y - 3, stroke: RED, 'stroke-width': 1.5 }));
        for (const [dx, dy] of [[-2, 3], [2, 5], [0, 1]]) g.append(el('circle', { cx: x + dx, cy: y + dy, r: 0.9, fill: INK }));
      }
    };
    /** Pinta una cuenta (signos de cada clase en filas, hasta 10 por renglón) desde (x, y); devuelve el alto usado. */
    const cuenta = (svg: SVGElement, x: number, y: number, k: number[], o: { sel?: number; ghost?: boolean; labels?: boolean } = {}) => {
      const g = el('g', o.ghost ? { opacity: 0.55 } : {});
      let yy = y;
      for (let i = 0; i < 4; i++) {
        const n = k[i], lines = Math.max(1, Math.ceil(n / 10)), hh = lines * 20 + 4;
        if (n === 0 && o.sel === undefined) continue;
        if (o.sel === i) g.append(el('rect', { x: x - 6, y: yy - 2, width: 214, height: hh, rx: 6, fill: '#fff4d0', stroke: '#c8a050', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }));
        if (o.labels) g.append(el('text', { x: x + 210, y: yy + 14, 'font-size': 10, fill: '#8a6a3a', 'text-anchor': 'end' }, n ? `${n} × ${GLIFOS[i].v}` : `× ${GLIFOS[i].v}`));
        for (let j = 0; j < n; j++) glifo(g, i, x + 8 + (j % 10) * 16, yy + 10 + Math.floor(j / 10) * 20);
        yy += hh;
      }
      svg.append(g);
      return yy - y;
    };
    let k = [0, 0, 0, 0], cur = 3, guess = 0, typed = '', left = tries, done = false;
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const que = d.que ?? 'cargas';
    const render = () => {
      const W = 520, H = 300;
      const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sek-svg' }) as SVGSVGElement;
      // El papel de amate, con su borde rojo como en los códices
      svg.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#e8d4a8' }));
      svg.append(el('rect', { x: 5, y: 5, width: W - 10, height: H - 10, fill: 'none', stroke: RED, 'stroke-width': 2 }));
      const head = (x: number, t: string, col = '#8a5a2a') => svg.append(el('text', { x, y: 26, 'font-size': 13, 'font-weight': 'bold', fill: col }, t));
      // Los signos, de referencia, abajo
      GLIFOS.forEach((gd, i) => { const x = 34 + i * 122; glifo(svg, i, x, H - 26); svg.append(el('text', { x: x + 13, y: H - 28, 'font-size': 12, 'font-weight': 'bold', fill: INK }, `${gd.name} = ${gd.v}`)); svg.append(el('text', { x: x + 13, y: H - 15, 'font-size': 10, fill: '#8a5a2a', 'font-style': 'italic' }, gd.nahuatl)); });
      if (d.modo === 'leer') {
        head(24, `Lo que entrega el pueblo: ${que}`);
        cuenta(svg, 28, 40, glifos(d.n!), { labels: done });
        svg.append(el('text', { x: 360, y: 120, 'font-size': 13, fill: INK, 'text-anchor': 'middle' }, 'Son'));
        svg.append(el('text', { x: 360, y: 156, 'font-size': 32, 'font-weight': 'bold', fill: done ? BLUE : RED, 'text-anchor': 'middle' }, typed || String(guess)));
        svg.append(el('text', { x: 360, y: 178, 'font-size': 13, fill: INK, 'text-anchor': 'middle' }, que));
      } else {
        const right = d.modo === 'pagar' ? 24 : 270;
        if (d.modo === 'pagar') {
          svg.append(el('text', { x: 400, y: 70, 'font-size': 13, fill: INK, 'text-anchor': 'middle' }, 'Hay que pintar'));
          svg.append(el('text', { x: 400, y: 106, 'font-size': 32, 'font-weight': 'bold', fill: BLUE, 'text-anchor': 'middle' }, String(d.n)));
          svg.append(el('text', { x: 400, y: 128, 'font-size': 13, fill: INK, 'text-anchor': 'middle' }, que));
          svg.append(el('text', { x: 400, y: 170, 'font-size': 12, fill: '#6a4a2a', 'text-anchor': 'middle' }, `Llevas: ${triValor(k)}`));
        } else {
          head(24, `Cada pueblo entrega:`);
          cuenta(svg, 28, 40, glifos(d.cada!), { labels: true });
          svg.append(el('text', { x: 130, y: 210, 'font-size': 20, 'font-weight': 'bold', fill: BLUE, 'text-anchor': 'middle' }, `× ${d.pueblos} pueblos`));
          svg.append(el('line', { x1: 258, y1: 36, x2: 258, y2: 240, stroke: '#a88a5a', 'stroke-width': 1, 'stroke-dasharray': '3 4' }));
          svg.append(el('text', { x: 495, y: 26, 'font-size': 11, fill: '#6a4a2a', 'text-anchor': 'end' }, `Llevas: ${triValor(k)}`));
        }
        head(right, d.modo === 'pagar' ? `Tu cuenta de ${que}:` : 'El total:', RED);
        cuenta(svg, right + 4, 40, k, { sel: done ? undefined : cur, labels: true });
        if (done && triValor(k) !== target) { head(right + 150, 'Así era:', BLUE); cuenta(svg, right + 4, 160, glifos(target), { ghost: true }); }
      }
      box.replaceChildren(svg);
      if (d.modo === 'leer') {
        const pad = [...'1234567890'].map((n) => h('button', { class: 'btn', disabled: done, onclick: () => key(n) }, n)).concat(h('button', { class: 'btn', disabled: done, onclick: () => key('Backspace') }, '⌫'));
        ctl.replaceChildren(
          h('span', { class: 'her-step' },
            h('button', { class: 'btn', disabled: done || guess <= 0, onclick: () => setGuess(guess - 1) }, '−'),
            h('span', { class: 'ecu-chip sek-val' }, `${typed || guess} ${que}`),
            h('button', { class: 'btn', disabled: done, onclick: () => setGuess(guess + 1) }, '+')),
          h('span', { class: 'sek-pad' }, ...pad),
          h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Leer'),
          h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      } else {
        ctl.replaceChildren(
          h('span', { class: 'her-step' },
            h('button', { class: 'btn', disabled: done || cur <= 0, onclick: () => { cur--; render(); } }, '◀'),
            h('span', { class: 'ecu-chip' }, `${GLIFOS[cur].name} (${GLIFOS[cur].v})`),
            h('button', { class: 'btn', disabled: done || cur >= 3, onclick: () => { cur++; render(); } }, '▶')),
          h('span', { class: 'her-step' },
            h('button', { class: 'btn', disabled: done || k[cur] <= 0, onclick: () => bump(-1) }, '−'),
            h('span', { class: 'ecu-chip' }, `Signos: ${k[cur]}`),
            h('button', { class: 'btn', disabled: done || k[cur] >= 19, onclick: () => bump(1) }, '+')),
          h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Pintar'),
          h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      }
    };
    const bump = (dv: number) => { if (done) return; k[cur] = Math.max(0, Math.min(19, k[cur] + dv)); render(); };
    const setGuess = (x: number) => { guess = Math.max(0, Math.min(99999, x)); typed = ''; render(); };
    const key = (kk: string) => {
      if (done) return;
      if (kk === 'Backspace') typed = typed.slice(0, -1);
      else if (typed.length < 5) typed = (typed + kk).replace(/^0+/, '');
      guess = Number(typed || 0);
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      typed = '';
      const v = d.modo === 'leer' ? guess : triValor(k), hit = v === target;
      left--;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) {
        const why = d.modo === 'leer'
          ? 'Cada signo vale lo suyo: suma bolsas × 8000, plumas × 400, banderas × 20 y los puntos.'
          : d.modo === 'pagar'
            ? 'Empieza por el signo más grande: ¿cuántas veces cabe? Lo que sobra pásalo al siguiente.'
            : 'Junta los signos de todos los pueblos y cambia: cada 20 puntos, una bandera; cada 20 banderas, una pluma.';
        msg.replaceChildren(h('b', null, v > target ? 'Te pasaste.' : 'Te falta.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`);
        render();
        return;
      }
      done = true;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      msg.replaceChildren(h('b', null, hit ? '¡Bien pintado, tlacuilo!' : `Eran ${target} ${que}.`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const kk = e.key;
      if (d.modo === 'leer' && (/^[0-9]$/.test(kk) || kk === 'Backspace')) { e.preventDefault(); key(kk); return; }
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter'].includes(kk)) return;
      e.preventDefault();
      if (kk === 'Enter') { void check(); return; }
      if (done) return;
      if (d.modo === 'leer') { if (kk === 'ArrowUp' || kk === 'ArrowDown') setGuess(guess + (kk === 'ArrowUp' ? 1 : -1)); return; }
      if (kk === 'ArrowLeft') cur = Math.max(0, cur - 1);
      else if (kk === 'ArrowRight') cur = Math.min(3, cur + 1);
      else { bump(kk === 'ArrowUp' ? 1 : -1); return; }
      render();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ---------- El cultivo (Ciencia, con Pasteur): microbios que se duplican ----------
async function cultivo(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['cultivo'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await cultivoRound(sh, c, `Placa ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} cultivos bien contados`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function cultivoRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: CultivoDef = c.cultivo!, target = culAnswer(d), que = d.que ?? 'microbios';
    const NS = 'http://www.w3.org/2000/svg', INK = '#1e2a30', BLUE = '#2a6ab8', RED = '#b8302a';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    const fmt = (n: number) => n.toLocaleString('es');
    const minutos = d.modo === 'cuando';
    let guess = minutos ? d.cada : 0, typed = '', left = tries, done = false;
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const render = () => {
      const W = 520, H = 300;
      const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sek-svg' }) as SVGSVGElement;
      svg.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#eef2ee' }));
      // La placa de vidrio con el caldo de agar
      const cx = 140, cy = 150;
      svg.append(el('circle', { cx, cy, r: 120, fill: '#dfe8ec', stroke: '#8aa0aa', 'stroke-width': 3 }));
      svg.append(el('circle', { cx, cy, r: 108, fill: '#e8d890', stroke: '#c8b870', 'stroke-width': 1.5 }));
      // Las colonias: en espiral, siempre en el mismo lugar (las nuevas aparecen al lado de las viejas)
      const shown = done ? (d.modo === 'antes' ? target : d.modo === 'cuantos' ? target : d.n!) : d.inicio;
      const dots = Math.min(shown, 256);
      for (let i = 0; i < dots; i++) {
        const r = 6.2 * Math.sqrt(i), a = i * 2.39996;
        svg.append(el('ellipse', { cx: cx + Math.cos(a) * r, cy: cy + Math.sin(a) * r, rx: 3.4, ry: 2.2, transform: `rotate(${(i * 47) % 180} ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r})`, fill: i % 3 ? '#8aa83a' : '#6a8a2a', stroke: '#4a6a1a', 'stroke-width': 0.6 }));
      }
      if (shown > 256) svg.append(el('circle', { cx, cy, r: 104, fill: '#7a9a2a', opacity: 0.35 }));
      svg.append(el('ellipse', { cx: cx - 50, cy: cy - 70, rx: 30, ry: 10, fill: '#ffffff', opacity: 0.45, transform: `rotate(-30 ${cx - 50} ${cy - 70})` }));
      svg.append(el('text', { x: cx, y: 290, 'font-size': 12, fill: '#4a5a60', 'text-anchor': 'middle' }, shown > 256 ? `${fmt(shown)} ${que}: ya no se pueden contar a ojo` : `${fmt(shown)} ${que}`));
      // A la derecha, la ficha del cultivo
      const t = (y: number, s: string, o: Record<string, string | number> = {}) => svg.append(el('text', { x: 280, y, 'font-size': 13, fill: INK, ...o }, s));
      t(32, d.modo === 'antes' ? `Ahora hay: ${fmt(d.inicio)} ${que}` : `Al empezar: ${fmt(d.inicio)} ${que}`, { 'font-weight': 'bold' });
      t(52, `Se duplican cada ${d.cada} minutos`);
      const ask = d.modo === 'cuantos' ? `¿Cuántos habrá a los ${d.t} minutos?` : d.modo === 'cuando' ? `¿A los cuántos minutos llegan a ${fmt(d.n!)}?` : `¿Cuántos había hace ${d.t} minutos?`;
      t(80, ask, { fill: BLUE, 'font-weight': 'bold' });
      const shownGuess = typed || String(guess);
      svg.append(el('text', { x: 395, y: 122, 'font-size': 30, 'font-weight': 'bold', fill: done ? (guess === target ? BLUE : RED) : RED, 'text-anchor': 'middle' }, minutos ? `${shownGuess} min` : fmt(Number(shownGuess))));
      if (done) {
        // La cuenta, paso a paso
        const ch = culCadena(d), rows = ch.length <= 8 ? ch : [...ch.slice(0, 3), null, ...ch.slice(-3)];
        rows.forEach((p, i) => t(150 + i * 17, p ? `${p[0]} min: ${fmt(p[1])}` : '⋮', { 'font-size': 12, fill: p && p === ch[ch.length - 1] ? BLUE : '#4a5a60', 'font-weight': p === ch[ch.length - 1] ? 'bold' : 'normal' }));
      } else {
        // El reloj del laboratorio
        svg.append(el('circle', { cx: 330, cy: 200, r: 34, fill: '#fffaf0', stroke: INK, 'stroke-width': 2 }));
        for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; svg.append(el('line', { x1: 330 + Math.cos(a) * 28, y1: 200 + Math.sin(a) * 28, x2: 330 + Math.cos(a) * 32, y2: 200 + Math.sin(a) * 32, stroke: INK, 'stroke-width': 1.5 })); }
        const m = minutos ? guess : d.t!, am = (m / 60) * Math.PI * 2 - Math.PI / 2;
        svg.append(el('line', { x1: 330, y1: 200, x2: 330 + Math.cos(am) * 26, y2: 200 + Math.sin(am) * 26, stroke: RED, 'stroke-width': 2.5 }));
        svg.append(el('circle', { cx: 330, cy: 200, r: 3, fill: INK }));
        t(196, d.modo === 'antes' ? `hace ${d.t} min` : minutos ? `${guess} min` : `${d.t} min`, { x: 378, 'font-size': 14, 'font-weight': 'bold' });
        t(214, `(un paso = ${d.cada} min)`, { x: 378, 'font-size': 11, fill: '#4a5a60' });
      }
      box.replaceChildren(svg);
      if (minutos) {
        ctl.replaceChildren(
          h('span', { class: 'her-step' },
            h('button', { class: 'btn', disabled: done || guess <= d.cada, onclick: () => setGuess(guess - d.cada) }, '−'),
            h('span', { class: 'ecu-chip sek-val' }, `${guess} minutos`),
            h('button', { class: 'btn', disabled: done || guess >= d.cada * 24, onclick: () => setGuess(guess + d.cada) }, '+')),
          h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Aquí'),
          h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      } else {
        const pad = [...'1234567890'].map((n) => h('button', { class: 'btn', disabled: done, onclick: () => key(n) }, n)).concat(h('button', { class: 'btn', disabled: done, onclick: () => key('Backspace') }, '⌫'));
        ctl.replaceChildren(
          h('span', { class: 'ecu-chip sek-val' }, `${fmt(Number(typed || guess))} ${que}`),
          h('span', { class: 'sek-pad' }, ...pad),
          h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Contar'),
          h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      }
    };
    const setGuess = (x: number) => { guess = Math.max(d.cada, Math.min(d.cada * 24, x)); render(); };
    const key = (kk: string) => {
      if (done) return;
      if (kk === 'Backspace') typed = typed.slice(0, -1);
      else if (typed.length < 8) typed = (typed + kk).replace(/^0+/, '');
      guess = Number(typed || 0);
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      typed = '';
      const hit = guess === target;
      left--;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) {
        const why = d.modo === 'cuantos'
          ? `En ${d.t} minutos, ¿cuántas veces caben ${d.cada}? Ésas son las veces que se duplican: multiplica por 2 cada vez.`
          : d.modo === 'cuando'
            ? `Duplica desde ${fmt(d.inicio)} hasta llegar a ${fmt(d.n!)} y cuenta los pasos: cada paso son ${d.cada} minutos.`
            : `Ve hacia atrás: ${d.cada} minutos antes había la mitad, y antes, la mitad de la mitad.`;
        msg.replaceChildren(h('b', null, guess > target ? 'Te pasaste.' : 'Te falta.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`);
        render();
        return;
      }
      done = true;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      msg.replaceChildren(h('b', null, hit ? '¡Bien contado!' : minutos ? `Era a los ${target} minutos.` : `Eran ${fmt(target)} ${que}.`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const kk = e.key;
      if (!minutos && (/^[0-9]$/.test(kk) || kk === 'Backspace')) { e.preventDefault(); key(kk); return; }
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter'].includes(kk)) return;
      e.preventDefault();
      if (kk === 'Enter') { void check(); return; }
      if (done || !minutos) return;
      setGuess(guess + (kk === 'ArrowUp' || kk === 'ArrowRight' ? d.cada : -d.cada));
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ---------- El compás (Arte, con Beethoven): figuras que llenan compases ----------
async function compas(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['compas'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await compasRound(sh, c, `Pentagrama ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} pentagramas en su compás`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

/** Las notas del pentagrama de clave de sol, de la primera línea (mi) a la quinta (fa). */
const PENTA_HZ = [329.6, 349.2, 392, 440, 493.9, 523.3, 587.3, 659.3, 698.5];

function compasRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: CompasDef = c.compas!, n = d.notas.length, L = comLargo(d), T = comTotal(d);
    const sol = barrasDe(d) ?? [], solSet = new Set(sol), falta = figuraQueFalta(d), nComp = comCuantos(d);
    const NS = 'http://www.w3.org/2000/svg', INK = '#2a2420', BLUE = '#2a5ab8', RED = '#b8302a';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    let barras = new Set<number>(), cur = 0, pick = 0, guess = 1, left = tries, done = false;
    // En 'falta', las barras de los compases llenos ya están puestas
    if (d.modo === 'falta') barras = new Set(sol);
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const yOf = (a: number) => 108 - a * 6;
    /** Dibuja una figura con la cabeza en (x, y); `col` para el color. */
    const figura = (g: SVGElement, f: Figura, x: number, a: number, col: string) => {
      if (esSilencio(f)) {
        if (f === 'sb') g.append(el('rect', { x: x - 7, y: 78, width: 14, height: 6, fill: col }));
        else if (f === 'sn') g.append(el('path', { d: `M${x - 3} 68 l6 7 l-5 6 l6 7 q-7 -2 -4 6`, fill: 'none', stroke: col, 'stroke-width': 2.4, 'stroke-linejoin': 'round' }));
        else { g.append(el('circle', { cx: x - 2, cy: 80, r: 2.6, fill: col })); g.append(el('path', { d: `M${x - 2} 82 q4 1 6 -3 l-6 15`, fill: 'none', stroke: col, 'stroke-width': 1.8 })); }
        return;
      }
      const y = yOf(a), hollow = FIG_VALOR[f] >= 4, up = a < 4;
      g.append(el('ellipse', { cx: x, cy: y, rx: 6.2, ry: 4.4, transform: `rotate(-20 ${x} ${y})`, fill: hollow ? '#fffdf6' : col, stroke: col, 'stroke-width': 1.8 }));
      if (f !== 'r') {
        const sx = up ? x + 5.6 : x - 5.6, ey = up ? y - 34 : y + 34;
        g.append(el('line', { x1: sx, y1: y, x2: sx, y2: ey, stroke: col, 'stroke-width': 1.6 }));
        if (f === 'c') g.append(el('path', { d: up ? `M${sx} ${ey} q10 8 6 20` : `M${sx} ${ey} q10 -8 6 -20`, fill: 'none', stroke: col, 'stroke-width': 2 }));
      }
      if (f.endsWith('.')) g.append(el('circle', { cx: x + 11, cy: a % 2 ? y : y - 3, r: 2, fill: col }));
    };
    const render = () => {
      const W = 580, H = 190, x0 = 66, x1 = W - 22;
      const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sek-svg' }) as SVGSVGElement;
      svg.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#fbf6e8' }));
      for (let k = 0; k < 5; k++) svg.append(el('line', { x1: 14, y1: 60 + k * 12, x2: x1, y2: 60 + k * 12, stroke: '#8a7a68', 'stroke-width': 1.2 }));
      svg.append(el('line', { x1: 14, y1: 60, x2: 14, y2: 108, stroke: INK, 'stroke-width': 1.5 }));
      // El compás al principio: los tiempos arriba y el 4 (la negra) abajo
      for (const [t, y] of [[String(d.compas), 81], ['4', 105]] as const) svg.append(el('text', { x: 36, y, 'font-size': 26, 'font-weight': 'bold', 'font-family': 'serif', fill: INK, 'text-anchor': 'middle' }, t));
      // Lugar de cada figura: más ancho cuanto más dura
      const slots = d.notas.map((f) => 20 + FIG_VALOR[f] * 7);
      const extra = d.modo === 'falta' ? 20 + FIG_VALOR[falta ?? 'n'] * 7 : 0;
      const k = (x1 - x0 - 10) / (slots.reduce((a, b) => a + b, 0) + extra);
      const xs: number[] = [];
      let x = x0;
      slots.forEach((w) => { xs.push(x + Math.min(14, w * k * 0.35)); x += w * k; });
      const g = el('g', {});
      const cnt = comCuenta(d);
      d.notas.forEach((f, i) => {
        figura(g, f, xs[i], alturaDe(d, i), INK);
        if (done || d.modo === 'falta') svg.append(el('text', { x: xs[i], y: 160, 'font-size': 12, fill: cnt[i] === 'y' ? '#8a7a68' : BLUE, 'text-anchor': 'middle', 'font-weight': cnt[i] === 'y' ? 'normal' : 'bold' }, cnt[i]));
      });
      svg.append(g);
      // Las barras: las del jugador (o, al final, las de la solución)
      const shown = done ? solSet : barras;
      for (let i = 0; i < n - 1; i++) {
        const bx = (xs[i] + xs[i + 1]) / 2 + 4;
        if (shown.has(i)) svg.append(el('line', { x1: bx, y1: 60, x2: bx, y2: 108, stroke: done && !barras.has(i) && d.modo === 'barras' ? RED : INK, 'stroke-width': 2 }));
        if (d.modo === 'barras' && !done) {
          if (i === cur) svg.append(el('rect', { x: bx - 6, y: 52, width: 12, height: 64, fill: BLUE, opacity: 0.14, rx: 3 }));
          const hit = el('rect', { x: bx - 9, y: 44, width: 18, height: 80, fill: 'transparent', style: 'cursor:pointer' });
          hit.addEventListener('click', () => { cur = i; toggle(i); });
          svg.append(hit);
        }
      }
      // El final: la doble barra; en 'falta', el hueco con la figura elegida
      if (d.modo === 'falta') {
        const fx = x + 8 + Math.min(14, extra * k * 0.35), fig = done ? falta! : FIG_NOTAS[pick];
        svg.append(el('rect', { x: fx - 14, y: 48, width: 34, height: 74, fill: 'none', stroke: done ? BLUE : RED, 'stroke-dasharray': done ? '' : '4 3', rx: 4 }));
        figura(svg, fig, fx, alturaDe(d, n), done ? BLUE : RED);
      }
      svg.append(el('line', { x1: x1 - 6, y1: 60, x2: x1 - 6, y2: 108, stroke: INK, 'stroke-width': 1.5 }), el('line', { x1: x1 - 1, y1: 60, x2: x1 - 1, y2: 108, stroke: INK, 'stroke-width': 4 }));
      svg.append(el('text', { x: 14, y: 26, 'font-size': 13, fill: INK, 'font-weight': 'bold' },
        d.modo === 'barras' ? `Compás de ${d.compas}/4: ${d.compas} tiempos por compás. ¿Dónde va cada barra?` : d.modo === 'falta' ? `Compás de ${d.compas}/4. Al último compás le falta una figura.` : `Compás de ${d.compas}/4. ¿Cuántos compases ocupa?`));
      if (done) svg.append(el('text', { x: 14, y: 182, 'font-size': 11, fill: '#6a5a48' }, `Todo junto: ${comTiempos(T + (d.modo === 'falta' ? FIG_VALOR[falta!] : 0))} tiempos, en compases de ${d.compas}.`));
      box.replaceChildren(svg);
      const play = h('button', { class: 'btn', onclick: () => escuchar() }, '♪ Escuchar');
      if (d.modo === 'falta') {
        ctl.replaceChildren(h('span', { class: 'sek-pad' }, ...FIG_NOTAS.map((f, j) => h('button', { class: `btn${j === pick ? ' primary' : ''}`, disabled: done, onclick: () => { pick = j; render(); } }, FIG_NOMBRE[f]))),
          play, h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Poner'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      } else if (d.modo === 'cuantos') {
        ctl.replaceChildren(h('span', { class: 'her-step' },
          h('button', { class: 'btn', disabled: done || guess <= 1, onclick: () => { guess--; render(); } }, '−'),
          h('span', { class: 'ecu-chip sek-val' }, `${guess} compás${guess === 1 ? '' : 'es'}`.replace('compáses', 'compases')),
          h('button', { class: 'btn', disabled: done || guess >= 8, onclick: () => { guess++; render(); } }, '+')),
          play, h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Contar'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      } else {
        ctl.replaceChildren(h('span', { class: 'ecu-chip' }, `${barras.size + 1} compás${barras.size ? 'es' : ''}`.replace('compáses', 'compases')),
          play, h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Listo'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      }
    };
    const escuchar = () => {
      const seq: [number, number][] = d.notas.map((f, i) => [esSilencio(f) ? 0 : PENTA_HZ[alturaDe(d, i)], FIG_VALOR[f] * 0.25]);
      if (d.modo === 'falta') seq.push([PENTA_HZ[alturaDe(d, n)], FIG_VALOR[done ? falta! : FIG_NOTAS[pick]] * 0.25]);
      audio.melodia(seq);
    };
    const toggle = (i: number) => { if (done || i < 0 || i >= n - 1) return; barras.has(i) ? barras.delete(i) : barras.add(i); render(); };
    const check = async () => {
      if (done || left <= 0) return;
      let hit: boolean, why: string;
      if (d.modo === 'barras') {
        const s = comSumas(d, barras), bad = s.findIndex((x) => x !== L);
        hit = bad < 0;
        why = bad < 0 ? '' : `El compás ${bad + 1} tiene ${comTiempos(s[bad])} tiempo${s[bad] === 2 ? '' : 's'}, y en ${d.compas}/4 caben ${d.compas}.`;
      } else if (d.modo === 'falta') {
        hit = FIG_NOTAS[pick] === falta;
        const ya = T % L;
        why = `El último compás ya tiene ${comTiempos(ya)} tiempo${ya === 2 ? '' : 's'}; en ${d.compas}/4 caben ${d.compas}. Con la ${FIG_NOMBRE[FIG_NOTAS[pick]]} ${FIG_VALOR[FIG_NOTAS[pick]] + ya > L ? 'se pasa' : 'no se llena'}.`;
      } else {
        hit = guess === nComp;
        why = `Suma lo que dura cada figura y reparte de a ${d.compas} tiempos. ${guess > nComp ? 'Son menos.' : 'Son más.'}`;
      }
      left--;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, 'No es eso.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); render(); return; }
      done = true;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      const right = d.modo === 'barras' ? `Las barras van donde se llenan ${d.compas} tiempos.` : d.modo === 'falta' ? `Faltaba una ${FIG_NOMBRE[falta!]}.` : `Eran ${nComp} compases.`;
      msg.replaceChildren(h('b', null, hit ? '¡En su compás!' : `${why} ${right}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const kk = e.key;
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' '].includes(kk)) return;
      e.preventDefault();
      if (kk === 'Enter') { void check(); return; }
      if (done) return;
      const fwd = kk === 'ArrowRight' || kk === 'ArrowUp';
      if (d.modo === 'barras') {
        if (kk === ' ') { toggle(cur); return; }
        if (kk === 'ArrowLeft' || kk === 'ArrowRight') cur = Math.max(0, Math.min(n - 2, cur + (fwd ? 1 : -1)));
      } else if (d.modo === 'falta') { if (kk !== ' ') pick = (pick + (fwd ? 1 : FIG_NOTAS.length - 1)) % FIG_NOTAS.length; }
      else if (kk !== ' ') guess = Math.max(1, Math.min(8, guess + (fwd ? 1 : -1)));
      render();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ---------- El reparto (Arte, con Shakespeare): pocos actores para muchos papeles ----------
async function reparto(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['reparto'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await repartoRound(sh, c, `Obra ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} repartos sin choques`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

/** Colores de los actores en el reparto. */
const ACTOR_COLOR = ['#c8302a', '#2a6ab8', '#3a8a3a', '#c8862a', '#8a3ab8'];

function repartoRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: RepartoDef = c.reparto!, ps = repPapeles(d), k = repMinimo(d), sol = repartoCon(d, k)!;
    const otro = d.doble ? repCompatibles(d, d.doble)[0] : '';
    // 'repartir': cada papel empieza en su propio actor si se puede; si no, en el primero
    let actor = ps.map((_, i) => Math.min(i, k - 1)), cur = 0, pick = -1, guess = 1, left = tries, done = false, bad: { escena: number; a: string; b: string } | null = null;
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const cell = (style: Record<string, string>, ...kids: (Node | string)[]) => h('td', { style: { padding: '3px 2px', textAlign: 'center', borderBottom: '1px solid #d8c8a8', ...style } }, ...kids);
    const render = () => {
      const shown = done && d.modo === 'repartir' ? sol : actor;
      const head = h('tr', null, cell({}, ''),
        ...ps.map((p, i) => {
          const fixed = d.modo === 'doblar' && p === d.doble, sel = d.modo === 'doblar' && (done ? p === otro : i === pick);
          const col = d.modo === 'repartir' ? ACTOR_COLOR[shown[i]] : fixed ? '#6a5a48' : sel ? '#2a6ab8' : '#fffaf0';
          const look = { background: col, color: d.modo === 'repartir' || fixed || sel ? '#fff' : '#2a2420', padding: '3px 5px', fontSize: '11px', lineHeight: '1.15', whiteSpace: 'normal', maxWidth: '84px', outline: !done && i === cur && d.modo !== 'minimo' ? '2px solid #2a2420' : 'none' };
          if (d.modo === 'minimo') return cell({ verticalAlign: 'bottom', fontWeight: 'bold', fontSize: '12px' }, p);
          const b = h('button', {
            class: 'btn', disabled: done || fixed,
            style: { ...look, opacity: '1' },
            onclick: () => { cur = i; tap(i); },
          }, p, d.modo === 'repartir' ? h('small', { style: { display: 'block', opacity: '0.85' } }, `actor ${shown[i] + 1}`) : '');
          return cell({ verticalAlign: 'bottom' }, b);
        }));
      const rows = d.escenas.map((e, j) => h('tr', { style: { background: bad?.escena === j ? '#f8d0c8' : j % 2 ? '#f4ecd8' : '#fbf6e8' } },
        cell({ textAlign: 'left', color: '#6a5a48', whiteSpace: 'nowrap', fontSize: '12px' }, `Escena ${j + 1}`),
        ...ps.map((p, i) => cell({}, e.includes(p) ? h('span', { style: { display: 'inline-block', width: '14px', height: '14px', borderRadius: '7px', background: d.modo === 'repartir' ? ACTOR_COLOR[shown[i]] : '#2a2420' } }) : ''))));
      box.replaceChildren(h('div', { style: { background: '#fbf6e8', borderRadius: '10px', padding: '10px', overflowX: 'auto', color: '#2a2420' } },
        h('div', { style: { fontSize: '13px', fontWeight: 'bold', marginBottom: '6px' } },
          `${d.obra}. ` + (d.modo === 'doblar' ? `El actor de ${d.doble} busca un segundo papel. ¿Cuál puede hacer?` : d.modo === 'minimo' ? `${ps.length} papeles. ¿Cuántos actores hacen falta como mínimo?` : `Reparte los papeles entre ${k} actores (toca un papel para cambiarle el actor).`)),
        h('table', { style: { borderCollapse: 'collapse', width: '100%', fontSize: '13px' } }, head, ...rows),
        h('div', { style: { fontSize: '11px', color: '#6a5a48', marginTop: '6px' } }, 'Un punto: el personaje está en esa escena. Dos papeles que están juntos en una escena no los puede hacer el mismo actor.')));
      if (d.modo === 'minimo') {
        ctl.replaceChildren(h('span', { class: 'her-step' },
          h('button', { class: 'btn', disabled: done || guess <= 1, onclick: () => { guess--; render(); } }, '−'),
          h('span', { class: 'ecu-chip sek-val' }, `${guess} actor${guess === 1 ? '' : 'es'}`),
          h('button', { class: 'btn', disabled: done || guess >= ps.length, onclick: () => { guess++; render(); } }, '+')),
          h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Contratar'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      } else ctl.replaceChildren(h('button', { class: 'btn primary', disabled: done || (d.modo === 'doblar' && pick < 0), onclick: () => void check() }, d.modo === 'doblar' ? 'Doblar' : 'Al escenario'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
    };
    const tap = (i: number) => {
      if (done) return;
      if (d.modo === 'repartir') actor[i] = (actor[i] + 1) % k;
      else if (d.modo === 'doblar' && ps[i] !== d.doble) pick = i;
      bad = null;
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      let hit: boolean, why = '';
      if (d.modo === 'doblar') {
        if (pick < 0) return;
        const p = ps[pick], e = d.escenas.findIndex((s) => s.includes(p) && s.includes(d.doble!));
        hit = p === otro;
        if (!hit) { bad = { escena: e, a: p, b: d.doble! }; why = `${p} y ${d.doble} están juntos en la escena ${e + 1}: el actor no puede estar dos veces.`; }
      } else if (d.modo === 'minimo') {
        hit = guess === k;
        why = guess < k ? `Con ${guess} no alcanza: en alguna escena, dos papeles del mismo actor se encuentran.` : `Se puede con menos: busca papeles que nunca coinciden y dáselos al mismo actor.`;
      } else {
        bad = primerChoque(d, actor);
        hit = !bad;
        if (bad) why = `En la escena ${bad.escena + 1}, el actor ${actor[ps.indexOf(bad.a)] + 1} tendría que hacer de ${bad.a} y de ${bad.b} a la vez.`;
      }
      left--;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, 'No es eso.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); render(); return; }
      done = true;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      const right = d.modo === 'doblar' ? `Podía doblar a ${otro}.` : d.modo === 'minimo' ? `Hacían falta ${k} actores.` : 'Así queda un reparto sin choques.';
      msg.replaceChildren(h('b', null, hit ? '¡Al escenario!' : `${why} ${right}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const kk = e.key;
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' '].includes(kk)) return;
      e.preventDefault();
      if (kk === 'Enter') { void check(); return; }
      if (done) return;
      const fwd = kk === 'ArrowRight' || kk === 'ArrowUp';
      if (d.modo === 'minimo') { if (kk !== ' ') guess = Math.max(1, Math.min(ps.length, guess + (fwd ? 1 : -1))); render(); return; }
      if (kk === ' ' || kk === 'ArrowUp' || kk === 'ArrowDown') { tap(cur); return; }
      cur = Math.max(0, Math.min(ps.length - 1, cur + (fwd ? 1 : -1)));
      render();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ---------- El verso (Arte, con Cervantes): medir versos, buscar la rima y el esquema de una estrofa ----------
async function verso(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['verso'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await versoRound(sh, c, `Verso ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} versos bien medidos`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

const LETRAS_RIMA = ['-', 'A', 'B', 'C', 'D'];
const LETRA_COLOR: Record<string, string> = { '-': '#8a7a68', A: '#c8302a', B: '#2a6ab8', C: '#3a8a3a', D: '#c8862a' };

function versoRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: VersoDef = c.verso!, m = versoMedir(d.versos[0]), sol = d.modo === 'esquema' ? versoEsquema(d) : [], bien = d.modo === 'rima' ? versoRimanCon(d)[0] : -1;
    let guess = 8, pick = -1, cur = 0, left = tries, done = false;
    const marcadas = new Set<string>(), letras = d.versos.map(() => '-');
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const chip = (txt: string, style: Record<string, string> = {}, onclick?: () => void) => h(onclick ? 'button' : 'span', { class: onclick ? 'btn' : '', onclick, style: { display: 'inline-block', padding: '3px 6px', margin: '2px 1px', borderRadius: '6px', fontSize: '15px', background: '#fffaf0', color: '#2a2420', border: '1px solid #d8c8a8', ...style } }, txt);
    const ultimaPal = (v: string) => { const ws = v.trim().split(/\s+/); return { antes: limpioVerso(ws.slice(0, -1).join(' ')), fin: limpioVerso(ws[ws.length - 1]) }; };
    const render = () => {
      const kids: Node[] = [];
      if (d.modo === 'medir') {
        // Las sílabas como fichas: tocar una la marca (ayuda para contar). Al terminar se ven las sinalefas.
        const line = h('div', { style: { lineHeight: '2.2' } });
        m.palabras.forEach((w, i) => {
          const ss = versoSilabas(w);
          ss.forEach((s, j) => {
            const key = `${i}.${j}`, on = marcadas.has(key);
            const joinL = done && j === 0 && i > 0 && m.sinalefas[i - 1], joinR = done && j === ss.length - 1 && m.sinalefas[i];
            line.append(chip(s, { background: on ? '#f0d890' : '#fffaf0', borderColor: joinL || joinR ? '#c8302a' : '#d8c8a8', marginRight: joinR ? '0' : j === ss.length - 1 ? '10px' : '1px' },
              done ? undefined : () => { if (on) marcadas.delete(key); else marcadas.add(key); render(); }));
            if (joinR) line.append(h('span', { style: { color: '#c8302a', fontWeight: 'bold', margin: '0 1px' } }, '‿'));
          });
        });
        kids.push(h('div', { style: { fontSize: '13px', fontWeight: 'bold', marginBottom: '4px' } }, `«${limpioVerso(d.versos[0])}». ¿Cuántas sílabas tiene el verso?`), line,
          h('div', { style: { fontSize: '12px', color: '#6a5a48', marginTop: '4px' } }, `Marcadas: ${marcadas.size}. Toca las sílabas para contarlas. Ojo con las sinalefas y con la última palabra.`));
        if (done) kids.push(h('div', { style: { fontSize: '13px', marginTop: '6px' } },
          `${m.fonologicas} sílabas` + (m.nSinalefas ? ` − ${m.nSinalefas} sinalefa${m.nSinalefas === 1 ? '' : 's'}` : '') + (m.ajuste > 0 ? ' + 1 (termina en aguda)' : m.ajuste < 0 ? ' − 1 (termina en esdrújula)' : ' (termina en llana)') + ` = ${m.cuenta}.`));
      } else if (d.modo === 'rima') {
        const { antes, fin } = ultimaPal(d.versos[0]);
        kids.push(h('div', { style: { fontSize: '13px', fontWeight: 'bold', marginBottom: '6px' } }, `¿Qué palabra tiene rima ${d.tipo} con «${fin.replace(/[^\p{L}]/gu, '')}»?`),
          h('div', { style: { fontSize: '17px', fontStyle: 'italic', marginBottom: '8px' } }, `${antes} `, h('b', { style: { color: '#c8302a' } }, fin)),
          h('div', null, ...(d.opciones ?? []).map((o, i) => chip(limpioVerso(o), {
            background: done ? (i === bien ? '#3a8a3a' : i === pick ? '#c8302a' : '#fffaf0') : i === pick ? '#2a6ab8' : '#fffaf0',
            color: (done && (i === bien || i === pick)) || i === pick ? '#fff' : '#2a2420', outline: !done && i === cur ? '2px solid #2a2420' : 'none', margin: '3px',
          }, done ? undefined : () => { pick = i; cur = i; render(); }))));
      } else {
        kids.push(h('div', { style: { fontSize: '13px', fontWeight: 'bold', marginBottom: '6px' } }, `Ponle a cada verso su letra: la misma a los que riman entre sí (rima ${d.tipo ?? 'consonante'}), y «-» al que no rima con ninguno.`));
        d.versos.forEach((v, i) => {
          const { antes, fin } = ultimaPal(v), L = done ? sol[i] : letras[i];
          kids.push(h('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', margin: '2px 0' } },
            h('button', { class: 'btn', disabled: done, onclick: () => { cur = i; letras[i] = LETRAS_RIMA[(LETRAS_RIMA.indexOf(letras[i]) + 1) % LETRAS_RIMA.length]; render(); },
              style: { minWidth: '34px', background: LETRA_COLOR[L], color: '#fff', opacity: '1', outline: !done && i === cur ? '2px solid #2a2420' : 'none' } }, L),
            h('span', { style: { fontSize: '15px', fontStyle: 'italic', color: done && letras[i] !== sol[i] ? '#c8302a' : '#2a2420' } }, `${antes} `, h('b', { style: { color: '#8a3a1a' } }, fin))));
        });
      }
      if (d.autor) kids.push(h('div', { style: { fontSize: '11px', color: '#6a5a48', marginTop: '6px', textAlign: 'right' } }, d.autor));
      box.replaceChildren(h('div', { style: { background: '#fbf6e8', borderRadius: '10px', padding: '10px 12px', color: '#2a2420' } }, ...kids));
      const intentos = h('span', { class: 'ecu-chip' }, `Intentos: ${left}`);
      if (d.modo === 'medir') ctl.replaceChildren(h('span', { class: 'her-step' },
        h('button', { class: 'btn', disabled: done || guess <= 4, onclick: () => { guess--; render(); } }, '−'),
        h('span', { class: 'ecu-chip sek-val' }, `${guess} sílabas`),
        h('button', { class: 'btn', disabled: done || guess >= 16, onclick: () => { guess++; render(); } }, '+')),
        h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Medir'), intentos);
      else ctl.replaceChildren(h('button', { class: 'btn primary', disabled: done || (d.modo === 'rima' && pick < 0), onclick: () => void check() }, d.modo === 'rima' ? 'Rimar' : 'Comprobar'), intentos);
    };
    const check = async () => {
      if (done || left <= 0) return;
      let hit: boolean, why = '';
      if (d.modo === 'medir') {
        hit = guess === m.cuenta;
        why = guess > m.cuenta ? 'Son menos: ¿juntaste las vocales entre palabras (sinalefa)?' : `Son más: cuenta otra vez${m.ajuste > 0 ? ', y mira cómo termina el verso' : ''}.`;
      } else if (d.modo === 'rima') {
        if (pick < 0) return;
        hit = pick === bien;
        why = d.tipo === 'asonante' ? 'En la asonante solo cuentan las vocales desde la sílaba fuerte.' : 'En la consonante tiene que sonar igual todo, desde la vocal fuerte hasta el final.';
      } else {
        // Vale cualquier nombre de letras, mientras agrupe igual: lo que importa es qué versos riman juntos
        const norm = (xs: string[]) => { const mp = new Map<string, string>(); return xs.map((x) => (x === '-' ? '-' : mp.get(x) ?? (mp.set(x, String.fromCharCode(65 + mp.size)), mp.get(x)!))).join(''); };
        hit = norm(letras) === sol.join('');
        why = 'Mira la última palabra de cada verso, desde la vocal fuerte.';
      }
      left--;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, 'No es eso.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); render(); return; }
      done = true;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      const right = d.modo === 'medir' ? `Tiene ${m.cuenta} sílabas.` : d.modo === 'rima' ? `Rima con «${limpioVerso(d.opciones![bien])}».` : `El esquema es ${sol.join('')}.`;
      msg.replaceChildren(h('b', null, hit ? '¡Bien medido!' : `${why} ${right}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const kk = e.key;
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' '].includes(kk)) return;
      e.preventDefault();
      if (kk === 'Enter') { void check(); return; }
      if (done) return;
      const fwd = kk === 'ArrowRight' || kk === 'ArrowDown';
      if (d.modo === 'medir') { if (kk !== ' ') guess = Math.max(4, Math.min(16, guess + (kk === 'ArrowRight' || kk === 'ArrowUp' ? 1 : -1))); }
      else if (d.modo === 'rima') { cur = Math.max(0, Math.min((d.opciones?.length ?? 1) - 1, cur + (kk === ' ' ? 0 : fwd ? 1 : -1))); if (kk === ' ') pick = cur; }
      else if (kk === ' ' || kk === 'ArrowLeft' || kk === 'ArrowRight') letras[cur] = LETRAS_RIMA[(LETRAS_RIMA.indexOf(letras[cur]) + (kk === 'ArrowLeft' ? LETRAS_RIMA.length - 1 : 1)) % LETRAS_RIMA.length];
      else cur = Math.max(0, Math.min(d.versos.length - 1, cur + (fwd ? 1 : -1)));
      render();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ---------- El acorde (Arte, con Mozart): intervalos y tríadas en el teclado ----------
async function acorde(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['acorde'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await acordeRound(sh, c, `Acorde ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} acordes afinados`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

/** Las teclas blancas del teclado del acorde (dos octavas y el Do de arriba), por su lugar en semitonos. */
const BLANCAS = Array.from({ length: 25 }, (_, i) => i).filter((p) => !teclaNegra(p));
const NOMBRE_TECLA = ['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'];

function acordeRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: AcordeDef = c.acorde!, ns = d.notas ?? [];
    const pos = d.modo === 'construir' ? [] : acPosiciones(ns);
    const raizPos = d.modo === 'construir' ? acPosiciones([d.raiz!])[0] : -1;
    const iv = d.modo === 'intervalo' ? acIntervalo(ns[0], ns[1]) : null;
    const opciones = d.modo === 'intervalo' ? opcionesIntervalo(iv!.semis) : d.modo === 'reconocer' ? [...TIPOS] : [];
    const bien = d.modo === 'intervalo' ? opciones.indexOf(iv!.nombre) : d.modo === 'reconocer' ? opciones.indexOf(tipoDe(ns)!) : -1;
    const sol = d.modo === 'construir' ? teclasTriada(d.raiz!, d.tipo!) : [];
    const NS = 'http://www.w3.org/2000/svg', INK = '#2a2420', BLUE = '#2a5ab8', GOLD = '#d8a030', GREEN = '#3a8a3a', RED = '#b8302a';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    // 'construir': las teclas que toca el jugador (la raíz ya está puesta). En los otros, marcas para contar.
    const toc = new Set<number>(d.modo === 'construir' ? [raizPos] : []), marcas = new Set<number>();
    let cur = d.modo === 'construir' ? raizPos : 0, pick = -1, left = tries, done = false, acerto = false, conTeclas = false;
    const escrita = d.modo === 'construir' ? triada(d.raiz!, d.tipo!)! : [];
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const KW = 34, KH = 128, X0 = 10, Y0 = 34;
    const xBlanca = (p: number) => X0 + BLANCAS.indexOf(p) * KW;
    const xNegra = (p: number) => X0 + BLANCAS.indexOf(p - 1) * KW + KW - 11;
    const tocar = (p: number) => {
      audio.acorde([teclaHz(p)]);
      if (done) return;
      if (d.modo === 'construir') { if (p === raizPos) return; toc.has(p) ? toc.delete(p) : toc.size < 3 && toc.add(p); }
      else if (!pos.includes(p)) { marcas.has(p) ? marcas.delete(p) : marcas.add(p); }
      render();
    };
    const colorDe = (p: number): string | null => {
      if (d.modo === 'construir') {
        if (done) return toc.has(p) ? (sol.some((s) => s % 12 === p % 12) ? GREEN : RED) : !acerto && sol.includes(p) ? GREEN : null;
        return p === raizPos ? BLUE : toc.has(p) ? GOLD : null;
      }
      return pos.includes(p) ? BLUE : marcas.has(p) ? GOLD : null;
    };
    const render = () => {
      const W = X0 * 2 + BLANCAS.length * KW, H = Y0 + KH + 46;
      const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sek-svg' }) as SVGSVGElement;
      svg.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#fbf6e8' }));
      svg.append(el('rect', { x: X0 - 4, y: Y0 - 8, width: W - X0 * 2 + 8, height: 10, fill: '#5a3420', rx: 2 }));
      const tecla = (p: number, black: boolean) => {
        const x = black ? xNegra(p) : xBlanca(p), w = black ? 22 : KW, hh = black ? 80 : KH, col = colorDe(p);
        const r = el('rect', { x, y: Y0, width: w - (black ? 0 : 1), height: hh, rx: 3, fill: col ?? (black ? '#1e1a18' : '#fffdf6'), stroke: INK, 'stroke-width': 1.2, style: 'cursor:pointer' });
        r.addEventListener('click', () => { cur = p; tocar(p); });
        svg.append(r);
        if (p === cur && !done && (conTeclas || d.modo === 'construir')) svg.append(el('rect', { x: x + 3, y: Y0 + hh - 10, width: w - 7, height: 5, rx: 2, fill: black ? '#f4f0e8' : BLUE, opacity: 0.6, 'pointer-events': 'none' }));
        // El nombre de las notas que se ven: las dadas, las tocadas y, al final, las de la solución
        if (col && (col !== GOLD || d.modo === 'construir')) {
          const k = sol.findIndex((s) => s % 12 === p % 12);
          const name = pos.includes(p) ? notaBonita(ns[pos.indexOf(p)]) : k >= 0 ? notaBonita(escrita[k]) : NOMBRE_TECLA[p % 12];
          svg.append(el('text', { x: x + w / 2, y: Y0 + KH + 18, 'font-size': 13, 'font-weight': 'bold', fill: col === GOLD ? '#8a5a10' : col, 'text-anchor': 'middle', 'pointer-events': 'none' }, name));
        }
      };
      for (const p of BLANCAS) tecla(p, false);
      for (let p = 0; p < 24; p++) if (teclaNegra(p)) tecla(p, true);
      // Al terminar, los semitonos contados sobre las teclas
      const tramo = (a: number, b: number, color: string) => {
        for (let p = a + 1; p <= b; p++) {
          const black = teclaNegra(p), x = (black ? xNegra(p) + 11 : xBlanca(p) + KW / 2);
          svg.append(el('text', { x, y: Y0 - 12, 'font-size': 11, fill: color, 'text-anchor': 'middle', 'font-weight': 'bold' }, String(p - a)));
        }
      };
      if (done && d.modo === 'intervalo') tramo(pos[0], pos[1], BLUE);
      if (done && d.modo === 'reconocer') { tramo(pos[0], pos[1], BLUE); tramo(pos[1], pos[2], GREEN); }
      if (done && d.modo === 'construir') { tramo(sol[0], sol[1], BLUE); tramo(sol[1], sol[2], GREEN); }
      const head = d.modo === 'intervalo' ? `De ${notaBonita(ns[0])} a ${notaBonita(ns[1])}: ¿qué intervalo es?`
        : d.modo === 'reconocer' ? `${ns.map(notaBonita).join(', ')}: ¿qué acorde es?`
          : `Toca el acorde de ${nombreTriada(d.raiz!, d.tipo!)}: la raíz ya está.`;
      svg.append(el('text', { x: X0, y: 18, 'font-size': 13, fill: INK, 'font-weight': 'bold' }, head));
      if (marcas.size && !done) svg.append(el('text', { x: W - X0, y: 18, 'font-size': 12, fill: '#8a5a10', 'text-anchor': 'end' }, `Marcaste ${marcas.size} tecla${marcas.size === 1 ? '' : 's'}`));
      box.replaceChildren(svg);
      const play = h('button', { class: 'btn', onclick: () => escuchar() }, '♪ Escuchar');
      if (d.modo === 'construir') {
        ctl.replaceChildren(h('span', { class: 'ecu-chip' }, `Teclas: ${toc.size} de 3`),
          h('button', { class: 'btn', disabled: done, onclick: () => { toc.clear(); toc.add(raizPos); render(); } }, 'Borrar'),
          play, h('button', { class: 'btn primary', disabled: done || toc.size !== 3, onclick: () => void check() }, 'Listo'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      } else {
        ctl.replaceChildren(h('span', { class: 'sek-pad' }, ...opciones.map((o, j) => h('button', { class: `btn${j === pick ? ' primary' : ''}`, disabled: done, onclick: () => { pick = j; render(); } }, o))),
          play, h('button', { class: 'btn primary', disabled: done || pick < 0, onclick: () => void check() }, 'Elegir'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      }
    };
    const escuchar = () => {
      const ps = d.modo === 'construir' ? (done ? sol : [...toc].sort((a, b) => a - b)) : pos;
      const fs = ps.map(teclaHz);
      audio.acorde(fs, true);
      setTimeout(() => audio.acorde(fs), ps.length * 320 + 250);
    };
    const check = async () => {
      if (done || left <= 0) return;
      let hit: boolean, why: string;
      if (d.modo === 'construir') {
        hit = esTriada([...toc], d.raiz!, d.tipo!);
        const [a, b] = PASOS[d.tipo!];
        why = `Sube desde la raíz: ${a} semitonos hasta la tercera y ${b} más hasta la quinta. Cuenta todas las teclas, blancas y negras.`;
      } else if (d.modo === 'intervalo') {
        hit = pick === bien;
        why = `Cuenta las teclas desde la siguiente a ${notaBonita(ns[0])} hasta ${notaBonita(ns[1])}, blancas y negras: cada una es un semitono.`;
      } else {
        hit = pick === bien;
        why = `Cuenta los semitonos de la primera nota a la segunda, y de la segunda a la tercera. Mayor: 4 y 3. Menor: 3 y 4.`;
      }
      left--;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, 'Suena raro.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); render(); return; }
      done = true;
      acerto = hit;
      sh.setKeys(null);
      render();
      escuchar();
      recordChallenge(c, hit && left === tries - 1);
      const right = d.modo === 'construir' ? `Eran ${triada(d.raiz!, d.tipo!)!.map(notaBonita).join(', ')}.`
        : d.modo === 'intervalo' ? `Mide ${iv!.semis} semitonos: ${iv!.nombre}.` : `Es un acorde ${tipoDe(ns)}.`;
      msg.replaceChildren(h('b', null, hit ? '¡Afinado!' : `${why} ${right}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const kk = e.key;
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' '].includes(kk)) return;
      e.preventDefault();
      if (kk === 'Enter') { if (d.modo === 'construir' ? toc.size === 3 : pick >= 0) void check(); return; }
      if (done) return;
      const fwd = kk === 'ArrowRight' || kk === 'ArrowDown';
      if (kk === ' ' && d.modo === 'construir') { tocar(cur); return; }
      if (kk === 'ArrowLeft' || kk === 'ArrowRight') { conTeclas = true; cur = Math.max(0, Math.min(24, cur + (fwd ? 1 : -1))); }
      else if (d.modo === 'construir') return;
      else if (kk === ' ') { if (pick < 0) pick = 0; }
      else pick = pick < 0 ? (fwd ? 0 : opciones.length - 1) : (pick + (fwd ? 1 : opciones.length - 1)) % opciones.length;
      render();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ---------- El corte (Ciencia, con Tello): las capas de la tierra, de la más antigua a la más nueva ----------
async function corte(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['corte'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await corteRound(sh, c, `Corte ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} cortes bien leídos`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

/** Colores de tierra para las capas que no traen el suyo (de arriba hacia abajo). */
const TIERRAS = ['#7a5a3a', '#a88a5a', '#8a6a4a', '#c8a878', '#6a5040', '#b89868', '#9a7a52'];

function corteRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: CorteDef = c.corte!, capas = d.capas ?? [], n = capas.length, pozo = d.pozo;
    const NS = 'http://www.w3.org/2000/svg', INK = '#2a2018', BLUE = '#2a5ab8', GOLD = '#d8a030', GREEN = '#3a8a3a', RED = '#b8302a';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    const sol = d.modo === 'ordenar' ? corteSecuencia(d) : [];
    const fe = d.modo === 'fechar' ? opcionesFecha(d) : null;
    const target = d.modo === 'ritmo' ? respuestaRitmo(d) : 0, pideAnios = d.prof !== undefined;
    const orden: number[] = [];
    const items = n + (pozo ? 1 : 0);
    let cur = 0, pick = -1, left = tries, done = false, acerto = false, conTeclas = false, typed = '', guess = 0;
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const nombreDe = (i: number) => (i === n ? pozo!.nombre : capas[i].nombre);
    const tocar = (i: number) => {
      if (done || d.modo !== 'ordenar') return;
      const k = orden.indexOf(i);
      if (k >= 0) orden.splice(k); else orden.push(i);
      audio.play('click');
      render();
    };
    const render = () => {
      const W = 580, X0 = 44, X1 = 400, TOP = 44;
      const LH = d.modo === 'ritmo' ? 44 : Math.min(46, Math.floor(230 / Math.max(n, 1)));
      const bands = d.modo === 'ritmo' ? 5 : n, H = TOP + bands * LH + 40;
      const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sek-svg' }) as SVGSVGElement;
      svg.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f4ecd8' }));
      // El pasto de arriba y el cielo
      svg.append(el('rect', { x: X0 - 6, y: TOP - 8, width: X1 - X0 + 12, height: 8, fill: '#6a9a4a' }));
      for (let x = X0 - 4; x < X1 + 6; x += 7) svg.append(el('line', { x1: x, y1: TOP - 8, x2: x + 2, y2: TOP - 14, stroke: '#5a8a3a', 'stroke-width': 1.5 }));
      // Las capas
      for (let i = 0; i < bands; i++) {
        const y = TOP + i * LH, col = capas[i]?.color ?? TIERRAS[i % TIERRAS.length];
        const isObj = d.modo === 'fechar' && i === d.objetivo, isCur = d.modo === 'ordenar' && !done && conTeclas && cur === i;
        const r = el('rect', { x: X0, y, width: X1 - X0, height: LH, fill: col, stroke: isObj ? GOLD : isCur ? BLUE : '#3a2a1a', 'stroke-width': isObj || isCur ? 3 : 0.6, style: d.modo === 'ordenar' ? 'cursor:pointer' : '' });
        r.addEventListener('click', () => { cur = i; tocar(i); });
        svg.append(r);
        // Piedritas, siempre en el mismo lugar
        for (let k = 0; k < 14; k++) {
          const px = X0 + 8 + ((k * 97 + i * 53) % (X1 - X0 - 16)), py = y + 5 + ((k * 31 + i * 17) % Math.max(LH - 10, 1));
          svg.append(el('circle', { cx: px, cy: py, r: 1.2 + ((k + i) % 3) * 0.6, fill: '#000', opacity: 0.18, 'pointer-events': 'none' }));
        }
        if (d.modo === 'ritmo') continue;
        const cap = capas[i];
        svg.append(el('text', { x: X0 + 8, y: y + LH / 2 + (cap.hallazgo && LH >= 36 ? -2 : 4), 'font-size': 12, 'font-weight': 'bold', fill: '#fffaf0', 'pointer-events': 'none', style: 'paint-order:stroke', stroke: '#2a1a10', 'stroke-width': 2.5 }, cap.nombre));
        if (cap.hallazgo && LH >= 36) svg.append(el('text', { x: X0 + 8, y: y + LH / 2 + 13, 'font-size': 10, 'font-style': 'italic', fill: '#fffaf0', 'pointer-events': 'none', style: 'paint-order:stroke', stroke: '#2a1a10', 'stroke-width': 2 }, cap.hallazgo));
        // La fecha, si se sabe (y la del objetivo, al final)
        const f = cap.fecha;
        if (f !== undefined || isObj) {
          const txt = f !== undefined ? fmtAnio(f) : '¿?';
          svg.append(el('rect', { x: X1 + 10, y: y + LH / 2 - 11, width: 92, height: 22, rx: 11, fill: f !== undefined ? '#fffaf0' : GOLD, stroke: INK, 'stroke-width': 1 }));
          svg.append(el('text', { x: X1 + 56, y: y + LH / 2 + 4, 'font-size': 12, 'font-weight': 'bold', fill: INK, 'text-anchor': 'middle' }, txt));
          svg.append(el('line', { x1: X1, y1: y + LH / 2, x2: X1 + 10, y2: y + LH / 2, stroke: INK, 'stroke-width': 1 }));
        }
        // El número que le puso el jugador (y, al final, el bueno)
        if (d.modo === 'ordenar') {
          const k = orden.indexOf(i), good = sol.indexOf(i);
          if (k >= 0 || done) {
            const col2 = done ? (k === good ? GREEN : RED) : GOLD;
            svg.append(el('circle', { cx: X0 - 22, cy: y + LH / 2, r: 11, fill: col2, stroke: INK, 'stroke-width': 1 }));
            svg.append(el('text', { x: X0 - 22, y: y + LH / 2 + 4, 'font-size': 12, 'font-weight': 'bold', fill: '#fff', 'text-anchor': 'middle' }, String((done ? good : k) + 1)));
          }
        }
      }
      // El pozo que atraviesa capas
      if (pozo) {
        const y0 = TOP + pozo.desde * LH, y1 = TOP + (pozo.hasta + 1) * LH - 6, cx = 300;
        const isCur = !done && conTeclas && cur === n;
        const pg = el('path', { d: `M ${cx - 46} ${y0} L ${cx + 46} ${y0} L ${cx + 30} ${y1} Q ${cx} ${y1 + 10} ${cx - 30} ${y1} Z`, fill: '#4a3424', stroke: isCur ? BLUE : '#1a1008', 'stroke-width': isCur ? 3 : 1.5, 'stroke-dasharray': isCur ? '' : '5 3', style: 'cursor:pointer' });
        pg.addEventListener('click', () => { cur = n; tocar(n); });
        svg.append(pg);
        svg.append(el('text', { x: cx, y: (y0 + y1) / 2 + 4, 'font-size': 11, 'font-weight': 'bold', fill: '#fffaf0', 'text-anchor': 'middle', 'pointer-events': 'none' }, pozo.nombre));
        const k = orden.indexOf(n), good = sol.indexOf(n);
        if (k >= 0 || done) {
          const col2 = done ? (k === good ? GREEN : RED) : GOLD;
          svg.append(el('circle', { cx, cy: y0 + 14, r: 11, fill: col2, stroke: INK, 'stroke-width': 1, 'pointer-events': 'none' }));
          svg.append(el('text', { x: cx, y: y0 + 18, 'font-size': 12, 'font-weight': 'bold', fill: '#fff', 'text-anchor': 'middle', 'pointer-events': 'none' }, String((done ? good : k) + 1)));
        }
      }
      // 'ritmo': la regla y la vasija enterrada
      if (d.modo === 'ritmo') {
        const prof = pideAnios ? d.prof! : target, total = Math.max(10, Math.ceil((prof * 1.3) / 10) * 10), px = (cm: number) => TOP + (cm / total) * bands * LH;
        const paso = total <= 50 ? 5 : total <= 120 ? 10 : total <= 300 ? 25 : total <= 600 ? 50 : 100;
        svg.append(el('line', { x1: X0 - 14, y1: TOP, x2: X0 - 14, y2: TOP + bands * LH, stroke: INK, 'stroke-width': 1.5 }));
        for (let cm = 0; cm <= total; cm += paso) {
          svg.append(el('line', { x1: X0 - 18, y1: px(cm), x2: X0 - 10, y2: px(cm), stroke: INK, 'stroke-width': 1 }));
          svg.append(el('text', { x: X0 - 21, y: px(cm) + 4, 'font-size': 9, fill: INK, 'text-anchor': 'end' }, String(cm)));
        }
        svg.append(el('text', { x: 6, y: TOP - 14, 'font-size': 10, fill: INK }, 'cm'));
        if (pideAnios || done) {
          const vy = px(prof);
          svg.append(el('line', { x1: X0 - 10, y1: vy, x2: 210, y2: vy, stroke: GOLD, 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }));
          svg.append(el('path', { d: `M 214 ${vy - 12} q -10 6 -8 14 q 4 8 16 8 q 12 0 16 -8 q 2 -8 -8 -14 Z`, fill: '#b8683a', stroke: '#5a2a10', 'stroke-width': 1.2 }));
          svg.append(el('rect', { x: 216, y: vy - 16, width: 12, height: 5, fill: '#b8683a', stroke: '#5a2a10', 'stroke-width': 1 }));
          svg.append(el('text', { x: 248, y: vy + 4, 'font-size': 12, 'font-weight': 'bold', fill: '#fffaf0', style: 'paint-order:stroke', stroke: '#2a1a10', 'stroke-width': 2.5 }, `${prof} cm`));
        }
        const t = (y: number, s: string, o: Record<string, string | number> = {}) => svg.append(el('text', { x: X1 + 14, y, 'font-size': 12.5, fill: INK, ...o }, s));
        t(TOP + 8, 'La tierra se junta:', { 'font-weight': 'bold' });
        t(TOP + 26, `${d.ritmo} cm cada siglo`);
        t(TOP + 44, '(un siglo = 100 años)', { 'font-size': 11, fill: '#6a5a4a' });
        t(TOP + 76, pideAnios ? `¿Hace cuántos años quedó` : `¿A qué profundidad está`, { fill: BLUE, 'font-weight': 'bold' });
        t(TOP + 92, pideAnios ? `${d.que ?? 'la vasija'}?` : `${d.que ?? 'algo'} de hace ${d.anios!.toLocaleString('es')} años?`, { fill: BLUE, 'font-weight': 'bold' });
        const shownGuess = typed || String(guess);
        svg.append(el('text', { x: X1 + 80, y: TOP + 140, 'font-size': 26, 'font-weight': 'bold', fill: done ? (guess === target ? BLUE : RED) : RED, 'text-anchor': 'middle' }, pideAnios ? `${Number(shownGuess).toLocaleString('es')} años` : `${shownGuess} cm`));
        if (done) {
          const siglos = pideAnios ? d.prof! / d.ritmo! : d.anios! / 100;
          t(TOP + 172, pideAnios ? `${d.prof} ÷ ${d.ritmo} = ${siglos} siglos` : `${d.anios!.toLocaleString('es')} años = ${siglos} siglos`, { 'font-size': 12 });
          t(TOP + 190, pideAnios ? `${siglos} × 100 = ${target.toLocaleString('es')} años` : `${siglos} × ${d.ritmo} = ${target} cm`, { 'font-size': 12, fill: BLUE, 'font-weight': 'bold' });
        }
      }
      const head = d.modo === 'ordenar' ? `Toca las capas${pozo ? ' (y el hoyo)' : ''} de la más antigua a la más nueva` : d.modo === 'fechar' ? '¿De cuándo es la capa marcada?' : 'Un corte en la tierra';
      svg.append(el('text', { x: 8, y: 18, 'font-size': 13, fill: INK, 'font-weight': 'bold' }, head));
      if (d.modo === 'ordenar' && !done) svg.append(el('text', { x: W - 8, y: 18, 'font-size': 12, fill: '#8a5a10', 'text-anchor': 'end' }, `${orden.length} de ${items}`));
      box.replaceChildren(svg);
      if (d.modo === 'ordenar') {
        ctl.replaceChildren(h('span', { class: 'ecu-chip' }, orden.length ? `Primero: ${nombreDe(orden[0])}` : 'Empieza por la más antigua'),
          h('button', { class: 'btn', disabled: done || !orden.length, onclick: () => { orden.length = 0; render(); } }, 'Borrar'),
          h('button', { class: 'btn primary', disabled: done || orden.length !== items, onclick: () => void check() }, 'Listo'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      } else if (d.modo === 'fechar') {
        ctl.replaceChildren(h('span', { class: 'sek-pad' }, ...fe!.opciones.map((o, j) => h('button', { class: `btn${j === pick ? ' primary' : ''}`, disabled: done, onclick: () => { pick = j; render(); } }, o))),
          h('button', { class: 'btn primary', disabled: done || pick < 0, onclick: () => void check() }, 'Elegir'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      } else {
        const pad = [...'1234567890'].map((k) => h('button', { class: 'btn', disabled: done, onclick: () => key(k) }, k)).concat(h('button', { class: 'btn', disabled: done, onclick: () => key('Backspace') }, '⌫'));
        ctl.replaceChildren(h('span', { class: 'sek-pad' }, ...pad), h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Medir'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      }
    };
    const key = (kk: string) => {
      if (done) return;
      if (kk === 'Backspace') typed = typed.slice(0, -1);
      else if (typed.length < 6) typed = (typed + kk).replace(/^0+/, '');
      guess = Number(typed || 0);
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      let hit: boolean, why: string;
      if (d.modo === 'ordenar') {
        hit = corteOrdenBien(d, orden);
        why = pozo ? 'Abajo está lo más antiguo. Y un hoyo es más nuevo que todas las capas que corta, pero más antiguo que las que lo tapan.' : 'La tierra se deposita de abajo hacia arriba: la capa de más abajo es la más antigua.';
      } else if (d.modo === 'fechar') {
        hit = pick === fe!.bien;
        why = 'La capa de abajo es más antigua que la marcada; la de arriba, más nueva. Busca la fecha más cercana por debajo y la más cercana por encima.';
      } else {
        hit = guess === target;
        why = pideAnios ? `Cuenta cuántos siglos caben: ${d.prof} cm, a ${d.ritmo} cm por siglo. Después pásalos a años.` : `Pasa los años a siglos (de a 100) y multiplica por los ${d.ritmo} cm de cada siglo.`;
      }
      left--;
      typed = '';
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, 'La tierra dice otra cosa.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); if (d.modo === 'ordenar') orden.length = 0; render(); return; }
      done = true;
      acerto = hit;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      const right = d.modo === 'ordenar' ? `De la más antigua a la más nueva: ${sol.map(nombreDe).join(', ')}.`
        : d.modo === 'fechar' ? `Es «${fe!.opciones[fe!.bien]}».` : pideAnios ? `Eran ${target.toLocaleString('es')} años.` : `Eran ${target} cm.`;
      msg.replaceChildren(h('b', null, acerto ? '¡Bien leído!' : `${why} ${right}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const kk = e.key;
      if (d.modo === 'ritmo') {
        if (/^[0-9]$/.test(kk)) key(kk); else if (kk === 'Backspace') key(kk); else if (kk === 'Enter') void check(); else return;
        e.preventDefault();
        return;
      }
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' '].includes(kk)) return;
      e.preventDefault();
      if (kk === 'Enter') { if (d.modo === 'ordenar' ? orden.length === items : pick >= 0) void check(); return; }
      if (done) return;
      const fwd = kk === 'ArrowRight' || kk === 'ArrowDown';
      if (d.modo === 'ordenar') {
        if (kk === ' ') { if (conTeclas) tocar(cur); conTeclas = true; render(); return; }
        conTeclas = true;
        cur = (cur + (fwd ? 1 : items - 1)) % items;
      } else {
        const m = fe!.opciones.length;
        pick = pick < 0 ? (fwd ? 0 : m - 1) : (pick + (fwd ? 1 : m - 1)) % m;
      }
      render();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ---------- La recua (Historia, con Túpac Amaru II): mulas, jornadas y caminos ----------
async function recua(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['recua'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await recuaRound(sh, c, `Viaje ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} viajes bien hechos`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function recuaRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: RecuaDef = c.recua!, ruta = d.modo === 'ruta';
    const NS = 'http://www.w3.org/2000/svg', INK = '#2a2018', BLUE = '#2a5ab8', GOLD = '#d8a030', GREEN = '#3a8a3a', RED = '#b8302a';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    const target = respuestaRecua(d), best = ruta ? recuaMasCorto(d) : null;
    const nodos = d.nodos ?? [], byId = new Map(nodos.map((n) => [n.id, n]));
    const camino: string[] = ruta ? [d.desde!] : [];
    let cur = 0, left = tries, done = false, acerto = false, typed = '', guess = 0;
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const mula = (svg: SVGSVGElement, x: number, y: number, s: number, col: string) => {
      svg.append(el('rect', { x, y: y + 4 * s, width: 16 * s, height: 7 * s, rx: 3 * s, fill: col }));
      svg.append(el('rect', { x: x + 14 * s, y, width: 5 * s, height: 7 * s, rx: 2 * s, fill: col }));
      svg.append(el('rect', { x: x + 17 * s, y: y - 3 * s, width: 1.5 * s, height: 4 * s, fill: col }));
      for (const lx of [1, 4, 11, 14]) svg.append(el('rect', { x: x + lx * s, y: y + 10 * s, width: 1.8 * s, height: 5 * s, fill: col }));
      svg.append(el('rect', { x: x + 3 * s, y: y + 1 * s, width: 9 * s, height: 5 * s, rx: 1.5 * s, fill: '#c8a868', stroke: '#7a5a2a', 'stroke-width': 0.6 }));
    };
    const render = () => {
      const W = 580, H = 300;
      const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sek-svg' }) as SVGSVGElement;
      svg.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f4ecd8' }));
      const t = (x: number, y: number, s: string, o: Record<string, string | number> = {}) => svg.append(el('text', { x, y, 'font-size': 13, fill: INK, ...o }, s));
      if (d.modo === 'carga') {
        // Los fardos a la izquierda y, a la derecha, las mulas que el jugador va pidiendo
        const fardos = Math.min(60, Math.ceil(d.total! / d.porMula!) * 2);
        for (let i = 0; i < fardos; i++) { const x = 20 + (i % 10) * 22, y = 200 - Math.floor(i / 10) * 18; svg.append(el('rect', { x, y, width: 19, height: 15, rx: 3, fill: i % 3 ? '#c8a868' : '#b89858', stroke: '#7a5a2a', 'stroke-width': 1 })); }
        t(20, 240, `${d.total!.toLocaleString('es')} arrobas de ${d.que ?? 'carga'}`, { 'font-weight': 'bold' });
        t(20, 258, `Cada mula carga ${d.porMula} arrobas`, { fill: '#6a5a4a' });
        const n = done ? target : guess, shown = Math.min(n, 48);
        for (let i = 0; i < shown; i++) mula(svg, 280 + (i % 8) * 36, 40 + Math.floor(i / 8) * 32, 1.4, done ? (n === guess ? GREEN : BLUE) : '#6a4a2a');
        if (n > 48) t(430, 250, `… y ${n - 48} más`, { 'text-anchor': 'middle' });
        if (done) {
          const q = Math.floor(d.total! / d.porMula!), r = d.total! % d.porMula!;
          t(280, 270, `${d.total} ÷ ${d.porMula} = ${q}${r ? `, y sobran ${r} arrobas` : ' justo'}`, { 'font-size': 12 });
          t(280, 288, r ? `Esas ${r} van en otra mula: ${q} + 1 = ${q + 1} mulas` : `${q} mulas`, { 'font-size': 12, fill: BLUE, 'font-weight': 'bold' });
        }
      } else if (d.modo === 'jornadas') {
        // El camino, con una marca por legua, y la recua avanzando de a una jornada
        const L = d.leguas!, x0 = 30, x1 = 550, y = 120, px = (l: number) => x0 + (l / L) * (x1 - x0);
        svg.append(el('rect', { x: x0, y: y - 6, width: x1 - x0, height: 12, rx: 6, fill: '#c8b08a' }));
        const paso = L <= 40 ? 1 : L <= 120 ? 5 : 10;
        for (let l = 0; l <= L; l += paso) svg.append(el('line', { x1: px(l), y1: y - 9, x2: px(l), y2: y + 9, stroke: '#8a6a4a', 'stroke-width': l % (paso * 5) === 0 ? 2 : 0.8 }));
        t(x0, y + 30, '0', { 'font-size': 11, 'text-anchor': 'middle' }); t(x1, y + 30, `${L} leguas`, { 'font-size': 11, 'text-anchor': 'end' });
        mula(svg, x0 - 10, y - 40, 1.6, '#6a4a2a');
        if (done) {
          const { camino: dc } = recuaDias(d);
          for (let k = 1; k <= dc; k++) {
            const l = Math.min(L, k * d.porDia!);
            svg.append(el('circle', { cx: px(l), cy: y, r: 5, fill: GOLD, stroke: INK, 'stroke-width': 1 }));
            if (dc <= 25) t(px(l), y - 16, String(k), { 'font-size': 10, 'text-anchor': 'middle', fill: '#8a5a10' });
          }
        }
        t(30, 200, `${L} leguas de camino`, { 'font-weight': 'bold' });
        t(30, 218, `La recua camina ${d.porDia} leguas por día${d.descanso ? `, y descansa un día cada ${d.descanso} días de camino` : ''}`, { fill: '#6a5a4a' });
        t(30, 246, '¿Cuántos días tarda en llegar?', { fill: BLUE, 'font-weight': 'bold' });
        if (done) {
          const dd = recuaDias(d), q = Math.floor(L / d.porDia!), r = L % d.porDia!;
          t(30, 270, `${L} ÷ ${d.porDia} = ${q}${r ? `, y faltan ${r} leguas: un día más, ${dd.camino} días de camino` : ` días de camino`}`, { 'font-size': 12 });
          if (d.descanso) t(30, 288, `Descansos: ${dd.total - dd.camino} (después de cada ${d.descanso} días, sin contar la llegada). Total: ${dd.total} días`, { 'font-size': 12, fill: BLUE, 'font-weight': 'bold' });
        }
      } else {
        // El mapa: los pueblos, los tramos con sus leguas y el camino que va armando el jugador
        const P = (n: { x: number; y: number }) => [30 + n.x * 3.4, 30 + n.y * 2.2];
        const enCamino = (a: string, b: string) => camino.some((v, i) => i > 0 && ((camino[i - 1] === a && v === b) || (camino[i - 1] === b && v === a)));
        const enBest = (a: string, b: string) => best!.camino.some((v, i) => i > 0 && ((best!.camino[i - 1] === a && v === b) || (best!.camino[i - 1] === b && v === a)));
        for (const [a, b, l] of d.tramos!) {
          const [ax, ay] = P(byId.get(a)!), [bx, by] = P(byId.get(b)!);
          const col = enCamino(a, b) ? (done ? (acerto ? GREEN : RED) : GOLD) : done && enBest(a, b) ? GREEN : '#b8a888';
          svg.append(el('line', { x1: ax, y1: ay, x2: bx, y2: by, stroke: col, 'stroke-width': enCamino(a, b) || (done && enBest(a, b)) ? 5 : 3, 'stroke-linecap': 'round' }));
          svg.append(el('rect', { x: (ax + bx) / 2 - 13, y: (ay + by) / 2 - 9, width: 26, height: 17, rx: 8, fill: '#fffaf0', stroke: '#8a7a5a', 'stroke-width': 0.8 }));
          t((ax + bx) / 2, (ay + by) / 2 + 4, String(l), { 'font-size': 11, 'text-anchor': 'middle', 'font-weight': 'bold' });
        }
        const last = camino[camino.length - 1], ady = new Set(recuaVecinos(d, last).map(([w]) => w));
        nodos.forEach((n, i) => {
          const [x, y] = P(n), isEnd = n.id === d.desde || n.id === d.hasta, puede = !done && ady.has(n.id);
          const g = el('g', { style: puede ? 'cursor:pointer' : '' });
          g.append(el('circle', { cx: x, cy: y, r: isEnd ? 11 : 8, fill: n.id === last ? GOLD : isEnd ? BLUE : '#fffaf0', stroke: i === cur && !done ? BLUE : INK, 'stroke-width': i === cur && !done ? 3 : 1.5 }));
          if (puede) g.append(el('circle', { cx: x, cy: y, r: 14, fill: 'none', stroke: GOLD, 'stroke-width': 1.5, 'stroke-dasharray': '3 2' }));
          g.append(el('text', { x, y: y - 15, 'font-size': 12, 'font-weight': 'bold', fill: INK, 'text-anchor': 'middle', style: 'paint-order:stroke', stroke: '#f4ecd8', 'stroke-width': 3 }, n.nombre));
          g.addEventListener('click', () => { cur = i; ir(n.id); });
          svg.append(g);
        });
        const lg = recuaLargo(d, camino) ?? 0;
        t(W - 10, H - 12, `Tu camino: ${lg} leguas`, { 'text-anchor': 'end', 'font-weight': 'bold', fill: done ? (acerto ? GREEN : RED) : INK });
        if (done) t(10, H - 12, `Lo más corto: ${best!.leguas} leguas`, { fill: GREEN, 'font-weight': 'bold' });
      }
      const head = d.modo === 'carga' ? '¿Cuántas mulas hacen falta?' : d.modo === 'jornadas' ? 'Una jornada tras otra' : `De ${byId.get(d.desde!)!.nombre} a ${byId.get(d.hasta!)!.nombre}, por el camino más corto`;
      t(10, 18, head, { 'font-weight': 'bold' });
      box.replaceChildren(svg);
      if (ruta) {
        ctl.replaceChildren(h('button', { class: 'btn', disabled: done || camino.length < 2, onclick: () => { camino.pop(); render(); } }, 'Deshacer'),
          h('button', { class: 'btn', disabled: done || camino.length < 2, onclick: () => { camino.length = 1; render(); } }, 'Borrar'),
          h('button', { class: 'btn primary', disabled: done || camino[camino.length - 1] !== d.hasta, onclick: () => void check() }, 'Llegué'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      } else {
        const pad = [...'1234567890'].map((k) => h('button', { class: 'btn', disabled: done, onclick: () => key(k) }, k)).concat(h('button', { class: 'btn', disabled: done, onclick: () => key('Backspace') }, '⌫'));
        ctl.replaceChildren(h('span', { class: 'ecu-chip sek-val' }, d.modo === 'carga' ? `${typed || guess} mulas` : `${typed || guess} días`), h('span', { class: 'sek-pad' }, ...pad),
          h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Listo'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      }
    };
    const ir = (id: string) => {
      if (done) return;
      const last = camino[camino.length - 1];
      if (camino.length > 1 && id === camino[camino.length - 2]) camino.pop();
      else if (recuaVecinos(d, last).some(([w]) => w === id) && last !== d.hasta) camino.push(id);
      else return;
      audio.play('click');
      render();
    };
    const key = (kk: string) => {
      if (done) return;
      if (kk === 'Backspace') typed = typed.slice(0, -1);
      else if (typed.length < 5) typed = (typed + kk).replace(/^0+/, '');
      guess = Number(typed || 0);
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      let hit: boolean, why: string;
      if (ruta) {
        hit = recuaLargo(d, camino) === target;
        why = `Suma las leguas de cada tramo. A veces el camino con menos pueblos no es el más corto: prueba los otros.`;
      } else {
        hit = guess === target;
        why = d.modo === 'carga' ? `Divide las ${d.total} arrobas entre las ${d.porMula} de cada mula. Si sobra algo, aunque sea poco, hace falta una mula más.`
          : `Divide las leguas entre las de cada día; si sobra un pedazo, es un día más.${d.descanso ? ' Después suma los descansos: uno cada tantos días, pero no el día que llegan.' : ''}`;
      }
      left--;
      typed = '';
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, 'La recua no llega así.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); if (ruta) camino.length = 1; render(); return; }
      done = true;
      acerto = hit;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      const right = ruta ? `Lo más corto: ${best!.camino.map((id) => byId.get(id)!.nombre).join(', ')} (${target} leguas).` : d.modo === 'carga' ? `Eran ${target} mulas.` : `Eran ${target} días.`;
      msg.replaceChildren(h('b', null, acerto ? '¡Buen viaje!' : `${why} ${right}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const kk = e.key;
      if (!ruta) {
        if (/^[0-9]$/.test(kk) || kk === 'Backspace') key(kk); else if (kk === 'Enter') void check(); else return;
        e.preventDefault();
        return;
      }
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' ', 'Backspace'].includes(kk)) return;
      e.preventDefault();
      if (done) return;
      if (kk === 'Enter') { if (camino[camino.length - 1] === d.hasta) void check(); return; }
      if (kk === 'Backspace') { if (camino.length > 1) { camino.pop(); render(); } return; }
      if (kk === ' ') { ir(nodos[cur].id); return; }
      const fwd = kk === 'ArrowRight' || kk === 'ArrowDown';
      cur = (cur + (fwd ? 1 : nodos.length - 1)) % nodos.length;
      render();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ---------- El papel picado (Arte, con Frida Kahlo): espejos, ejes y papel doblado ----------
async function simetria(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['simetria'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await simetriaRound(sh, c, `Papel ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} papeles bien picados`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

const PICADO = ['#e8307a', '#ff8a1a', '#2a9ad8', '#8a3ac8', '#3ab05a', '#e8c020'];

function simetriaRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: SimetriaDef = c.simetria!, fig = simParse(d.figura), H = fig.length, W = fig[0].length;
    const NS = 'http://www.w3.org/2000/svg', BLUE = '#2a5ab8', GREEN = '#3a8a3a', RED = '#b8302a';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    const color = PICADO[Math.abs([...c.id].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7)) % PICADO.length];
    const ejesBien = d.modo === 'ejes' ? ejesDe(d) : [];
    const opciones = d.modo === 'doblar' ? shuffle(opcionesDoblar(d)) : [];
    // 'espejo': lo que pinta el jugador (empieza con la parte visible); 'ejes': los que marca; 'doblar': la opción elegida
    const pint: SimGrid = fig.map((r, z) => r.map((v, x) => (d.modo === 'espejo' && simVisible(d, x, z) ? v : false)));
    const marc = new Set<Eje>();
    let elegida = -1, cx = 0, cz = 0, left = tries, done = false, acerto = false;
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    // Una hoja de papel picado: la tira de cordel arriba y los huecos recortados
    const hoja = (svg: SVGSVGElement, g: SimGrid, x0: number, y0: number, cell: number, col: string, opt: { cursor?: boolean; clic?: (x: number, z: number) => void; fijo?: (x: number, z: number) => boolean; mal?: SimGrid } = {}) => {
      const gh = g.length, gw = g[0].length;
      svg.append(el('line', { x1: x0 - 8, y1: y0 - 6, x2: x0 + gw * cell + 8, y2: y0 - 6, stroke: '#8a6a4a', 'stroke-width': 2 }));
      for (let z = 0; z < gh; z++) for (let x = 0; x < gw; x++) {
        const on = g[z][x], bad = opt.mal && opt.mal[z][x] !== on;
        const r = el('rect', { x: x0 + x * cell, y: y0 + z * cell, width: cell, height: cell, fill: on ? col : '#fffaf0', 'fill-opacity': on ? 1 : 0.35, stroke: bad ? RED : opt.fijo?.(x, z) ? '#00000022' : '#00000018', 'stroke-width': bad ? 3 : 1 });
        if (opt.clic && !(opt.fijo?.(x, z))) { r.setAttribute('style', 'cursor:pointer'); r.addEventListener('click', () => opt.clic!(x, z)); }
        svg.append(r);
      }
      if (opt.cursor) svg.append(el('rect', { x: x0 + cx * cell + 2, y: y0 + cz * cell + 2, width: cell - 4, height: cell - 4, fill: 'none', stroke: BLUE, 'stroke-width': 3, rx: 3 }));
    };
    const ejeLinea = (svg: SVGSVGElement, e: Eje, x0: number, y0: number, w: number, hh: number, col: string, dash = '6 4') => {
      const [a, b, cc, dd] = e === 'v' ? [x0 + w / 2, y0 - 10, x0 + w / 2, y0 + hh + 10] : e === 'h' ? [x0 - 10, y0 + hh / 2, x0 + w + 10, y0 + hh / 2] : e === 'd1' ? [x0 - 8, y0 - 8, x0 + w + 8, y0 + hh + 8] : [x0 + w + 8, y0 - 8, x0 - 8, y0 + hh + 8];
      svg.append(el('line', { x1: a, y1: b, x2: cc, y2: dd, stroke: col, 'stroke-width': 3, 'stroke-dasharray': dash }));
    };
    const render = () => {
      const VW = 580, VH = 320;
      const svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, class: 'sek-svg' }) as SVGSVGElement;
      svg.append(el('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#2a6ab0' }));
      svg.append(el('rect', { x: 0, y: 0, width: VW, height: VH, fill: '#3a7ac0', opacity: 0.5 }));
      const t = (x: number, y: number, s: string, o: Record<string, string | number> = {}) => svg.append(el('text', { x, y, 'font-size': 13, fill: '#fffaf0', ...o }, s));
      if (d.modo === 'espejo') {
        const cell = Math.min(30, Math.floor(240 / H), Math.floor(420 / W)), x0 = (VW - W * cell) / 2, y0 = 40;
        hoja(svg, pint, x0, y0, cell, color, { cursor: !done, fijo: (x, z) => simVisible(d, x, z), clic: done ? undefined : (x, z) => { cx = x; cz = z; tog(); }, mal: done ? fig : undefined });
        for (const e of d.ejes ?? ['v']) ejeLinea(svg, e, x0, y0, W * cell, H * cell, '#ffe070');
        t(10, VH - 12, 'Lo de un lado está igual del otro, al revés. Pinta lo que falta.', { 'font-size': 12 });
      } else if (d.modo === 'ejes') {
        const cell = Math.min(40, Math.floor(230 / H)), x0 = (VW - W * cell) / 2, y0 = 44;
        hoja(svg, fig, x0, y0, cell, color);
        for (const e of EJES) {
          if (marc.has(e)) ejeLinea(svg, e, x0, y0, W * cell, H * cell, done ? (ejesBien.includes(e) ? GREEN : RED) : '#ffe070');
          else if (done && ejesBien.includes(e)) ejeLinea(svg, e, x0, y0, W * cell, H * cell, GREEN, '2 3');
        }
        t(10, VH - 12, done ? `Tiene ${ejesBien.length} eje${ejesBien.length === 1 ? '' : 's'}: ${ejesBien.length ? ejesBien.map(EJE_NOMBRE).join(', ') : 'ninguno'}` : 'Marca todos los ejes por donde el dibujo se puede doblar y queda igual.', { 'font-size': 12, 'font-weight': done ? 'bold' : 'normal' });
      } else {
        // El papel doblado a la izquierda, con su doblez marcado, y las opciones a la derecha
        const pcell = Math.min(22, Math.floor(110 / Math.max(W, H))), px0 = 30, py0 = 70;
        hoja(svg, fig, px0, py0, pcell, color);
        const ej = d.ejes ?? ['v'];
        if (ej.includes('v')) svg.append(el('line', { x1: px0 + W * pcell, y1: py0 - 4, x2: px0 + W * pcell, y2: py0 + H * pcell + 4, stroke: '#ffe070', 'stroke-width': 4 }));
        if (ej.includes('h')) svg.append(el('line', { x1: px0 - 4, y1: py0 + H * pcell, x2: px0 + W * pcell + 4, y2: py0 + H * pcell, stroke: '#ffe070', 'stroke-width': 4 }));
        t(px0, py0 - 22, 'Doblado', { 'font-weight': 'bold' });
        t(px0, py0 + H * pcell + 22, 'Amarillo: el doblez', { 'font-size': 11, fill: '#ffe070' });
        const n = opciones.length, ow = (VW - 190) / n;
        opciones.forEach((o, i) => {
          const gw = o.grid[0].length, gh = o.grid.length, cell = Math.min(24, Math.floor((ow - 24) / gw), Math.floor((VH - 120) / gh));
          const ox = 180 + i * ow + (ow - gw * cell) / 2, oy = 30 + (VH - 90 - gh * cell) / 2;
          const sel = i === elegida, cur = i === cx && !done;
          const fr = el('rect', { x: 180 + i * ow + 4, y: 30, width: ow - 8, height: VH - 60, rx: 10, fill: sel ? '#ffffff30' : '#ffffff10', stroke: done && o.bien ? GREEN : sel ? '#ffe070' : cur ? '#ffffff' : '#ffffff40', 'stroke-width': sel || (done && o.bien) || cur ? 3 : 1, style: done ? '' : 'cursor:pointer' });
          if (!done) fr.addEventListener('click', () => { cx = i; elegida = i; audio.play('click'); render(); });
          svg.append(fr);
          hoja(svg, o.grid, ox, oy, cell, color);
          t(180 + i * ow + ow / 2, VH - 40, String.fromCharCode(65 + i), { 'text-anchor': 'middle', 'font-weight': 'bold', 'font-size': 15 });
        });
      }
      t(10, 18, d.modo === 'espejo' ? `Completa ${d.que ?? 'el dibujo'}` : d.modo === 'ejes' ? `Los ejes de ${d.que ?? 'la figura'}` : `¿Cómo queda ${d.que ?? 'el papel'} al abrirlo?`, { 'font-weight': 'bold' });
      box.replaceChildren(svg);
      const parts: HTMLElement[] = [];
      if (d.modo === 'ejes') for (const e of EJES) parts.push(h('button', { class: `btn ${marc.has(e) ? 'primary' : ''}`, disabled: done, onclick: () => { if (marc.has(e)) marc.delete(e); else marc.add(e); audio.play('click'); render(); } }, EJE_NOMBRE(e)));
      if (d.modo === 'espejo') parts.push(h('button', { class: 'btn', disabled: done, onclick: () => { for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) if (!simVisible(d, x, z)) pint[z][x] = false; render(); } }, 'Borrar'));
      parts.push(h('button', { class: 'btn primary', disabled: done || (d.modo === 'doblar' && elegida < 0), onclick: () => void check() }, d.modo === 'ejes' && !marc.size ? 'No tiene ejes' : 'Listo'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      ctl.replaceChildren(...parts);
    };
    const tog = () => {
      if (done || simVisible(d, cx, cz)) return;
      pint[cz][cx] = !pint[cz][cx];
      audio.play('click');
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      let hit: boolean, why: string;
      if (d.modo === 'espejo') {
        hit = pint.every((r, z) => r.every((v, x) => v === fig[z][x]));
        why = 'Cuenta la distancia al eje: una casilla pintada a dos del eje tiene su gemela a dos del otro lado.';
      } else if (d.modo === 'ejes') {
        hit = ejesBien.length === marc.size && ejesBien.every((e) => marc.has(e));
        why = 'Para cada eje, imagina que doblas el dibujo por ahí: si las dos mitades coinciden en todo, es un eje.';
      } else {
        hit = opciones[elegida]?.bien ?? false;
        why = opciones[elegida]?.por || 'Mira el doblez: el corte se repite del otro lado, al revés.';
      }
      left--;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, 'El papel no quedó así.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); elegida = -1; render(); return; }
      done = true;
      acerto = hit;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      msg.replaceChildren(h('b', null, acerto ? '¡Qué bonito papel picado!' : `${why}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const k = e.key;
      if (done) return;
      if (d.modo === 'espejo') {
        if (k === 'ArrowLeft') cx = Math.max(0, cx - 1); else if (k === 'ArrowRight') cx = Math.min(W - 1, cx + 1);
        else if (k === 'ArrowUp') cz = Math.max(0, cz - 1); else if (k === 'ArrowDown') cz = Math.min(H - 1, cz + 1);
        else if (k === ' ') { e.preventDefault(); tog(); return; } else if (k === 'Enter') { e.preventDefault(); void check(); return; } else return;
        e.preventDefault(); render(); return;
      }
      if (d.modo === 'ejes') {
        const i = ['1', '2', '3', '4'].indexOf(k);
        if (i >= 0) { const ee = EJES[i]; if (marc.has(ee)) marc.delete(ee); else marc.add(ee); render(); } else if (k === 'Enter') void check(); else return;
        e.preventDefault(); return;
      }
      if (k === 'ArrowLeft' || k === 'ArrowRight') { cx = (cx + (k === 'ArrowRight' ? 1 : opciones.length - 1)) % opciones.length; elegida = cx; }
      else if (k === 'Enter' && elegida >= 0) void check(); else return;
      e.preventDefault(); render();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

const EJE_NOMBRE = (e: Eje) => ({ v: 'Vertical |', h: 'Horizontal —', d1: 'Diagonal \\', d2: 'Diagonal /' })[e];

// ---------- La carta náutica (Historia, con Miguel Grau): nudos, rumbos y estima ----------
async function navegacion(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['navegacion'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await navegacionRound(sh, c, `Singladura ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} singladuras bien hechas`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function navegacionRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: NavegacionDef = c.navegacion!;
    const NS = 'http://www.w3.org/2000/svg', SEA = '#1e4a7a', SEA2 = '#2a5a8a', PAPER = '#f0e6cc', INK = '#2a2018', GOLD = '#e8c040', GREEN = '#3ab05a', RED = '#d84a3a';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    const objetivo = d.modo === 'velocidad' ? respuestaVelocidad(d) : 0, rumboBien = d.modo === 'rumbo' ? rumboFinal(d) : 'N';
    const meta = d.modo === 'estima' ? navLlegada(d) : [0, 0];
    let typed = '', guess = 0, elegido: Rumbo | null = null, cx = d.inicio?.[0] ?? 0, cz = d.inicio?.[1] ?? 0, marca: [number, number] | null = null;
    let left = tries, done = false, acerto = false;
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    // Un buque visto desde arriba, que apunta hacia `ang` (0 = norte), con su torre y su chimenea
    const buque = (svg: SVGSVGElement, x: number, y: number, s: number, ang: number, col = '#2a2a30') => {
      const g = el('g', { transform: `translate(${x} ${y}) rotate(${ang}) scale(${s})` });
      g.append(el('path', { d: 'M0,-14 L5,-6 L5,10 L3,13 L-3,13 L-5,10 L-5,-6 Z', fill: col, stroke: '#f0f0f0', 'stroke-width': 0.8 }));
      g.append(el('circle', { cx: 0, cy: -4, r: 2.6, fill: '#5a5a62' }));
      g.append(el('rect', { x: -1.2, y: 1, width: 2.4, height: 3, fill: GOLD }));
      svg.append(g);
    };
    const rosa = (svg: SVGSVGElement, x: number, y: number, r: number, interactive: boolean) => {
      svg.append(el('circle', { cx: x, cy: y, r: r + 14, fill: PAPER, stroke: INK, 'stroke-width': 1.5 }));
      ROSA.forEach((p, i) => {
        const a = (i * Math.PI) / 4, px = x + Math.sin(a) * r, py = y - Math.cos(a) * r, big = i % 2 === 0;
        svg.append(el('path', { d: `M${x},${y} L${x + Math.sin(a - 0.18) * r * 0.3},${y - Math.cos(a - 0.18) * r * 0.3} L${x + Math.sin(a) * (r - 14)},${y - Math.cos(a) * (r - 14)} L${x + Math.sin(a + 0.18) * r * 0.3},${y - Math.cos(a + 0.18) * r * 0.3} Z`, fill: big ? INK : '#8a7a5a' }));
        const sel = elegido === p, ok = done && p === rumboBien, bad = done && sel && p !== rumboBien;
        const g = el('g', { style: interactive && !done ? 'cursor:pointer' : '' });
        g.append(el('circle', { cx: px, cy: py, r: 13, fill: ok ? GREEN : bad ? RED : sel ? GOLD : '#fffaf0', stroke: INK, 'stroke-width': 1.2 }));
        g.append(el('text', { x: px, y: py + 4, 'font-size': 11, 'font-weight': 'bold', 'text-anchor': 'middle', fill: INK }, p));
        if (interactive && !done) g.addEventListener('click', () => { elegido = p; audio.play('click'); render(); });
        svg.append(g);
      });
    };
    const render = () => {
      const W = 580, H = 320;
      const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sek-svg' }) as SVGSVGElement;
      const t = (x: number, y: number, s: string, o: Record<string, string | number> = {}) => svg.append(el('text', { x, y, 'font-size': 13, fill: '#f0f0f0', ...o }, s));
      svg.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: SEA }));
      for (let y = 30; y < H; y += 26) svg.append(el('path', { d: `M0,${y} q15,-5 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0 t30,0`, fill: 'none', stroke: SEA2, 'stroke-width': 2 }));
      if (d.modo === 'velocidad') {
        // La estela: una regla de millas con una marca por hora
        const x0 = 40, x1 = 540, y = 130, hrs = d.horas ?? (d.pide === 'horas' ? (done ? objetivo : 0) : 0);
        const mill = d.millas ?? (done ? objetivo : 0), nud = d.nudos ?? (done ? objetivo : 0);
        svg.append(el('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: '#a8c8e8', 'stroke-width': 3, 'stroke-dasharray': '8 6' }));
        const total = d.millas ?? (d.nudos! * d.horas!);
        if (done && nud && hrs && hrs <= 40) for (let k = 1; k <= hrs; k++) { const px = x0 + ((k * nud) / Math.max(total, 1)) * (x1 - x0); svg.append(el('circle', { cx: px, cy: y, r: 4, fill: GOLD })); if (hrs <= 16) t(px, y - 12, `${k} h`, { 'font-size': 10, 'text-anchor': 'middle', fill: GOLD }); }
        buque(svg, done ? x1 : x0 + 10, y, 1.6, 90);
        t(x0, y + 34, '0', { 'font-size': 11 }); t(x1, y + 34, `${d.millas ?? (done ? mill : '?')} millas`, { 'font-size': 11, 'text-anchor': 'end' });
        const dato = (k: string, v: number | undefined, u: string) => `${k}: ${v !== undefined ? `${v} ${u}` : '?'}`;
        t(40, 210, dato('Velocidad', d.nudos, 'nudos (millas por hora)'), { 'font-weight': d.pide === 'nudos' ? 'bold' : 'normal', fill: d.pide === 'nudos' ? GOLD : '#f0f0f0' });
        t(40, 232, dato('Tiempo', d.horas, 'horas'), { 'font-weight': d.pide === 'horas' ? 'bold' : 'normal', fill: d.pide === 'horas' ? GOLD : '#f0f0f0' });
        t(40, 254, dato('Distancia', d.millas, 'millas'), { 'font-weight': d.pide === 'millas' ? 'bold' : 'normal', fill: d.pide === 'millas' ? GOLD : '#f0f0f0' });
        if (done) t(40, 290, d.pide === 'millas' ? `${d.nudos} × ${d.horas} = ${objetivo} millas` : d.pide === 'horas' ? `${d.millas} ÷ ${d.nudos} = ${objetivo} horas` : `${d.millas} ÷ ${d.horas} = ${objetivo} nudos`, { 'font-weight': 'bold', fill: GOLD });
      } else if (d.modo === 'rumbo') {
        // La rosa a la izquierda, con el buque en el centro; los giros a la derecha
        const cx0 = 150, cy0 = 165;
        rosa(svg, cx0, cy0, 105, true);
        let i = ROSA.indexOf(d.inicial!);
        buque(svg, cx0, cy0, 2, i * 45, '#2a2a30');
        if (done) buque(svg, cx0, cy0, 2, ROSA.indexOf(rumboBien) * 45, acerto ? GREEN : RED);
        t(310, 60, `La proa apunta al ${NOMBRE_RUMBO[d.inicial!]} (${d.inicial}).`, { 'font-weight': 'bold' });
        (d.giros ?? []).forEach(([lado, g], k) => {
          i = (i + (lado === 'estribor' ? 1 : -1) * (g / 45) + 80) % 8;
          t(310, 90 + k * 26, `${k + 1}. Gira ${g}° a ${lado} (${lado === 'estribor' ? 'derecha' : 'izquierda'})${done ? `: queda al ${ROSA[i]}` : ''}`, { fill: done ? GOLD : '#f0f0f0' });
        });
        t(310, 90 + (d.giros ?? []).length * 26 + 20, '¿Hacia dónde apunta ahora?', { 'font-weight': 'bold', fill: GOLD });
      } else {
        // La carta en cuadrícula, con la costa, los puertos, la salida y los tramos a la derecha
        const AW = d.ancho!, AH = d.alto!, cell = Math.min(34, Math.floor(360 / AW), Math.floor(270 / AH)), x0 = 20, y0 = 30;
        svg.append(el('rect', { x: x0 - 4, y: y0 - 4, width: AW * cell + 8, height: AH * cell + 8, fill: PAPER, rx: 4 }));
        for (let z = 0; z < AH; z++) for (let x = 0; x < AW; x++) {
          const land = d.costa?.[z]?.[x] === '#';
          const r = el('rect', { x: x0 + x * cell, y: y0 + z * cell, width: cell, height: cell, fill: land ? '#c8a868' : '#a8c8e0', stroke: '#6a8aa8', 'stroke-width': 0.6, style: !done && !land ? 'cursor:pointer' : '' });
          if (!done && !land) r.addEventListener('click', () => { cx = x; cz = z; marca = [x, z]; audio.play('click'); render(); });
          svg.append(r);
        }
        for (const p of d.puertos ?? []) { svg.append(el('circle', { cx: x0 + p.x * cell + cell / 2, cy: y0 + p.z * cell + cell / 2, r: 4, fill: INK })); svg.append(el('text', { x: x0 + p.x * cell + cell / 2, y: y0 + p.z * cell + cell / 2 - 7, 'font-size': 10, 'font-weight': 'bold', 'text-anchor': 'middle', fill: INK }, p.nombre)); }
        if (done) {
          const pts = navRecorrido(d).map(([x, z]) => `${x0 + x * cell + cell / 2},${y0 + z * cell + cell / 2}`).join(' ');
          svg.append(el('polyline', { points: pts, fill: 'none', stroke: GREEN, 'stroke-width': 3, 'stroke-dasharray': '6 3' }));
          svg.append(el('rect', { x: x0 + meta[0] * cell + 2, y: y0 + meta[1] * cell + 2, width: cell - 4, height: cell - 4, fill: 'none', stroke: GREEN, 'stroke-width': 3 }));
        }
        if (marca) svg.append(el('rect', { x: x0 + marca[0] * cell + 4, y: y0 + marca[1] * cell + 4, width: cell - 8, height: cell - 8, fill: done ? (acerto ? GREEN : RED) : GOLD, opacity: 0.8, rx: 3 }));
        if (!done) svg.append(el('rect', { x: x0 + cx * cell + 1, y: y0 + cz * cell + 1, width: cell - 2, height: cell - 2, fill: 'none', stroke: '#1a3a9a', 'stroke-width': 2.5 }));
        buque(svg, x0 + d.inicio![0] * cell + cell / 2, y0 + d.inicio![1] * cell + cell / 2, cell / 34, 0);
        const tx = x0 + AW * cell + 24;
        t(tx, 46, `Cada casilla: ${d.escala} millas`, { 'font-size': 12 });
        d.tramos!.forEach(([r, n], k) => t(tx, 76 + k * 24, `${k + 1}. ${n * d.escala!} millas al ${NOMBRE_RUMBO[r]}`, { 'font-size': 12, fill: done ? GOLD : '#f0f0f0' }));
        t(tx, 76 + d.tramos!.length * 24 + 16, '¿Dónde quedó el buque?', { 'font-size': 12, 'font-weight': 'bold', fill: GOLD });
      }
      t(10, 20, d.modo === 'velocidad' ? 'La corredera: nudos, horas y millas' : d.modo === 'rumbo' ? 'La rosa de los vientos' : 'Navegación por estima', { 'font-weight': 'bold' });
      box.replaceChildren(svg);
      if (d.modo === 'velocidad') {
        const pad = [...'1234567890'].map((k) => h('button', { class: 'btn', disabled: done, onclick: () => key(k) }, k)).concat(h('button', { class: 'btn', disabled: done, onclick: () => key('Backspace') }, '⌫'));
        ctl.replaceChildren(h('span', { class: 'ecu-chip sek-val' }, `${typed || guess} ${d.pide}`), h('span', { class: 'sek-pad' }, ...pad),
          h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Listo'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      } else {
        ctl.replaceChildren(h('button', { class: 'btn primary', disabled: done || (d.modo === 'rumbo' ? !elegido : !marca), onclick: () => void check() }, 'Listo'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      }
    };
    const key = (k: string) => {
      if (done) return;
      if (k === 'Backspace') typed = typed.slice(0, -1); else if (typed.length < 5) typed = (typed + k).replace(/^0+/, '');
      guess = Number(typed || 0);
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      let hit: boolean, why: string;
      if (d.modo === 'velocidad') {
        hit = guess === objetivo;
        why = d.pide === 'millas' ? 'Multiplica: cada hora avanza tantas millas como nudos.' : d.pide === 'horas' ? 'Divide las millas entre los nudos: cuántas horas de tantas millas caben.' : 'Divide las millas entre las horas: cuántas millas en cada hora.';
      } else if (d.modo === 'rumbo') {
        hit = elegido === rumboBien;
        why = 'Cada 45° es un rumbo de la rosa. Estribor gira como las agujas del reloj; babor, al revés.';
      } else {
        hit = !!marca && marca[0] === meta[0] && marca[1] === meta[1];
        why = 'Sigue los tramos uno por uno desde el buque: divide las millas entre la escala para saber cuántas casillas.';
      }
      left--;
      typed = '';
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, 'Así el buque se pierde.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); render(); return; }
      done = true;
      acerto = hit;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      const right = d.modo === 'velocidad' ? `Eran ${objetivo} ${d.pide}.` : d.modo === 'rumbo' ? `Queda al ${NOMBRE_RUMBO[rumboBien]}.` : 'La casilla verde.';
      msg.replaceChildren(h('b', null, acerto ? '¡Buena guardia, timonel!' : `${why} ${right}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const k = e.key;
      if (done) return;
      if (d.modo === 'velocidad') { if (/^[0-9]$/.test(k) || k === 'Backspace') key(k); else if (k === 'Enter') void check(); else return; e.preventDefault(); return; }
      if (d.modo === 'rumbo') {
        const i = elegido ? ROSA.indexOf(elegido) : ROSA.indexOf(d.inicial!);
        if (k === 'ArrowRight') elegido = ROSA[(i + 1) % 8]; else if (k === 'ArrowLeft') elegido = ROSA[(i + 7) % 8]; else if (k === 'Enter' && elegido) void check(); else return;
        e.preventDefault(); render(); return;
      }
      if (k === 'ArrowLeft') cx = Math.max(0, cx - 1); else if (k === 'ArrowRight') cx = Math.min(d.ancho! - 1, cx + 1);
      else if (k === 'ArrowUp') cz = Math.max(0, cz - 1); else if (k === 'ArrowDown') cz = Math.min(d.alto! - 1, cz + 1);
      else if (k === ' ') { if (d.costa?.[cz]?.[cx] !== '#') marca = [cx, cz]; } else if (k === 'Enter' && marca) { e.preventDefault(); void check(); return; } else return;
      e.preventDefault(); render();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ---------- El astrolabio (Ciencia, con Hipatia): altura y latitud, la medida de la Tierra y las cónicas ----------
async function astrolabio(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['astrolabio'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await astrolabioRound(sh, c, `Medida ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} medidas bien hechas`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function astrolabioRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: AstrolabioDef = c.astrolabio!;
    const NS = 'http://www.w3.org/2000/svg', NIGHT = '#141a3a', DAY = '#5a8ac8', BRASS = '#d8a848', PAPER = '#f0e6cc', INK = '#2a2018', GOLD = '#ffd86a', GREEN = '#3ab05a', RED = '#d84a3a', TXT = '#f0f0f0';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    const numerico = d.modo !== 'conica';
    const objetivo = numerico ? respuestaAstrolabio(d) : 0, curva: Conica = d.modo === 'conica' ? conicaDe(d) : 'circulo';
    const UNIDAD: Record<string, string> = { altura: 'grados', latitud: 'grados', grados: 'grados', distancia: d.unidad ?? 'estadios', vuelta: d.unidad ?? 'estadios' };
    let typed = '', guess = 0, elegida: Conica | null = null, left = tries, done = false, acerto = false;
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const rad = (g: number) => (g * Math.PI) / 180;
    const render = () => {
      const W = 580, H = 320;
      const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sek-svg' }) as SVGSVGElement;
      const t = (x: number, y: number, s: string, o: Record<string, string | number> = {}) => svg.append(el('text', { x, y, 'font-size': 13, fill: TXT, ...o }, s));
      const dato = (y: number, k: string, v: number | undefined, u: string, pedido: boolean) =>
        t(330, y, `${k}: ${v !== undefined ? `${v} ${u}` : done ? `${objetivo} ${u}` : '?'}`, { 'font-weight': pedido ? 'bold' : 'normal', fill: pedido ? GOLD : TXT });
      if (d.modo === 'altura') {
        const sol = d.astro === 'sol';
        svg.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: sol ? DAY : NIGHT }));
        if (!sol) for (let k = 0; k < 40; k++) svg.append(el('circle', { cx: (k * 137) % 310 + 10, cy: (k * 71) % 240 + 8, r: k % 5 === 0 ? 1.6 : 0.9, fill: '#fff', opacity: 0.7 }));
        svg.append(el('rect', { x: 0, y: 270, width: W, height: 50, fill: sol ? '#c8a878' : '#2a2a1a' }));
        // El cuadrante del astrolabio, de 0 a 90 grados
        const ox = 60, oy = 270, R = 200;
        svg.append(el('path', { d: `M${ox + R},${oy} A${R},${R} 0 0 0 ${ox},${oy - R}`, fill: 'none', stroke: BRASS, 'stroke-width': 3 }));
        for (let g = 0; g <= 90; g += 10) {
          const x1 = ox + Math.cos(rad(g)) * R, y1 = oy - Math.sin(rad(g)) * R, x2 = ox + Math.cos(rad(g)) * (R - 10), y2 = oy - Math.sin(rad(g)) * (R - 10);
          svg.append(el('line', { x1, y1, x2, y2, stroke: BRASS, 'stroke-width': 2 }));
          t(ox + Math.cos(rad(g)) * (R + 14), oy - Math.sin(rad(g)) * (R + 14) + 4, `${g}`, { 'font-size': 10, 'text-anchor': 'middle', fill: BRASS });
        }
        svg.append(el('circle', { cx: ox, cy: oy, r: 6, fill: BRASS }));
        const alt = d.altura ?? (done ? alturaFinal() : undefined);
        if (alt !== undefined) {
          const sx = ox + Math.cos(rad(alt)) * (R - 30), sy = oy - Math.sin(rad(alt)) * (R - 30);
          svg.append(el('line', { x1: ox, y1: oy, x2: sx, y2: sy, stroke: GOLD, 'stroke-width': 2.5 }));
          svg.append(el('path', { d: `M${ox + 50},${oy} A50,50 0 0 0 ${ox + Math.cos(rad(alt)) * 50},${oy - Math.sin(rad(alt)) * 50}`, fill: 'none', stroke: GOLD, 'stroke-width': 2 }));
          t(ox + 58, oy - 14, `${alt}°`, { 'font-weight': 'bold', fill: GOLD });
          if (sol) svg.append(el('circle', { cx: sx, cy: sy, r: 13, fill: '#ffe070', stroke: '#ffb030', 'stroke-width': 3 }));
          else { svg.append(el('circle', { cx: sx, cy: sy, r: 6, fill: '#fff' })); svg.append(el('path', { d: `M${sx - 12},${sy} L${sx + 12},${sy} M${sx},${sy - 12} L${sx},${sy + 12}`, stroke: '#fff', 'stroke-width': 1.5 })); }
        } else t(ox + 58, oy - 14, '¿?', { 'font-weight': 'bold', fill: GOLD });
        t(330, 60, sol ? 'El sol al mediodía' : 'El polo del cielo', { 'font-weight': 'bold' });
        if (sol) t(330, 84, `Declinación del día: ${d.declinacion ?? 0}°`, { 'font-size': 12 });
        dato(sol ? 112 : 90, 'Altura sobre el horizonte', d.altura, 'grados', d.pide === 'altura');
        dato(sol ? 136 : 114, 'Latitud', d.latitud, 'grados', d.pide === 'latitud');
        t(330, sol ? 172 : 150, sol ? 'Latitud = 90 − altura + declinación' : 'Latitud = altura del polo', { 'font-size': 12, fill: '#d8e0f0' });
        t(10, 20, 'El astrolabio: la altura de los astros', { 'font-weight': 'bold' });
      } else if (d.modo === 'tierra') {
        svg.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: NIGHT }));
        const cx = 120, cy = 170, R = 95, g = d.grados ?? (done ? objetivo : 20), vis = Math.min(Math.max(g, 14), 60);
        // Los rayos del sol llegan paralelos, desde la derecha
        for (let y = 70; y <= 270; y += 25) {
          svg.append(el('line', { x1: 305, y1: y, x2: 250, y2: y, stroke: '#ffe070', 'stroke-width': 1.5, opacity: 0.7 }));
          svg.append(el('path', { d: `M250,${y} l7,-4 l0,8 Z`, fill: '#ffe070', opacity: 0.7 }));
        }
        t(278, 58, 'Sol', { 'font-size': 11, 'text-anchor': 'middle', fill: '#ffe070' });
        svg.append(el('circle', { cx, cy, r: R, fill: '#2a6a9a', stroke: '#a8c8e8', 'stroke-width': 2 }));
        const [sur, norte] = d.ciudades ?? ['Siena', 'Alejandría'];
        const a0 = -vis / 2, a1 = vis / 2;
        for (const [a, n] of [[a0, sur], [a1, norte]] as [number, string][]) {
          const px = cx + Math.cos(rad(a)) * R, py = cy - Math.sin(rad(a)) * R;
          svg.append(el('line', { x1: cx, y1: cy, x2: cx + Math.cos(rad(a)) * (R + 22), y2: cy - Math.sin(rad(a)) * (R + 22), stroke: '#e8dcb8', 'stroke-width': 1.2, 'stroke-dasharray': '4 3' }));
          svg.append(el('circle', { cx: px, cy: py, r: 5, fill: '#e8c040' }));
          t(px - 6, py + (a > 0 ? -12 : 22), n, { 'font-size': 11, 'font-weight': 'bold', 'text-anchor': 'end' });
        }
        svg.append(el('path', { d: `M${cx + Math.cos(rad(a0)) * R},${cy - Math.sin(rad(a0)) * R} A${R},${R} 0 0 0 ${cx + Math.cos(rad(a1)) * R},${cy - Math.sin(rad(a1)) * R}`, fill: 'none', stroke: GOLD, 'stroke-width': 4 }));
        svg.append(el('path', { d: `M${cx},${cy} L${cx + Math.cos(rad(a0)) * 40},${cy - Math.sin(rad(a0)) * 40} A40,40 0 0 0 ${cx + Math.cos(rad(a1)) * 40},${cy - Math.sin(rad(a1)) * 40} Z`, fill: GOLD, opacity: 0.4 }));
        t(cx - 36, cy + 4, d.grados !== undefined || done ? `${g}°` : '¿?', { 'font-weight': 'bold', fill: GOLD });
        t(330, 60, 'La medida de Eratóstenes', { 'font-weight': 'bold' });
        dato(90, 'El sol cambia', d.grados, 'grados', d.pide === 'grados');
        dato(114, `${sur} a ${norte}`.length > 22 ? 'Distancia entre las dos' : `De ${sur} a ${norte}`, d.distancia, UNIDAD.distancia, d.pide === 'distancia');
        dato(138, 'La vuelta entera', d.vuelta, UNIDAD.vuelta, d.pide === 'vuelta');
        t(330, 174, 'vuelta = distancia × 360 ÷ grados', { 'font-size': 12, fill: '#d8e0f0' });
        t(10, 20, 'La medida de la Tierra', { 'font-weight': 'bold' });
      } else {
        svg.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#2a2440' }));
        const ax = 190, ay = 150, hh = 125, p = d.pendiente!, a = d.inclinacion!, dx = hh / Math.tan(rad(p));
        // El cono doble, visto de lado
        svg.append(el('path', { d: `M${ax - dx},${ay + hh} L${ax},${ay} L${ax + dx},${ay + hh} Z`, fill: PAPER, opacity: 0.85, stroke: INK, 'stroke-width': 1.5 }));
        svg.append(el('path', { d: `M${ax - dx},${ay - hh} L${ax},${ay} L${ax + dx},${ay - hh} Z`, fill: PAPER, opacity: 0.55, stroke: INK, 'stroke-width': 1.5 }));
        svg.append(el('ellipse', { cx: ax, cy: ay + hh, rx: dx, ry: 10, fill: '#e0d4b0', stroke: INK }));
        // El plano, que pasa por un punto de la pared derecha
        const px = ax + dx * 0.45, py = ay + hh * 0.45, L = 170;
        const clip = el('clipPath', { id: 'ast-clip' });
        clip.append(el('rect', { x: 20, y: 28, width: 300, height: 285 }));
        svg.append(clip);
        svg.append(el('line', { 'clip-path': 'url(#ast-clip)', x1: px - Math.cos(rad(a)) * L, y1: py + Math.sin(rad(a)) * L, x2: px + Math.cos(rad(a)) * L, y2: py - Math.sin(rad(a)) * L, stroke: done ? (acerto ? GREEN : RED) : GOLD, 'stroke-width': 6, opacity: 0.8, 'stroke-linecap': 'round' }));
        t(330, 60, 'Un plano corta el cono', { 'font-weight': 'bold' });
        t(330, 88, `Pared del cono: ${p}° desde el piso`);
        t(330, 112, `Plano: ${a}° desde el piso`, { fill: GOLD, 'font-weight': 'bold' });
        t(330, 140, a === 0 ? 'El plano está acostado.' : a < p ? 'El plano está menos inclinado que la pared.' : a === p ? 'El plano va justo como la pared.' : 'El plano está más inclinado que la pared.', { 'font-size': 12, fill: '#d8e0f0' });
        if (done) {
          const gx = 440, gy = 240;
          const forma = curva === 'circulo' ? el('circle', { cx: gx, cy: gy, r: 34 }) : curva === 'elipse' ? el('ellipse', { cx: gx, cy: gy, rx: 52, ry: 28 })
            : curva === 'parabola' ? el('path', { d: `M${gx - 48},${gy - 40} Q${gx},${gy + 76} ${gx + 48},${gy - 40}` }) : el('path', { d: `M${gx - 70},${gy - 44} Q${gx - 18},${gy} ${gx - 70},${gy + 44} M${gx + 70},${gy - 44} Q${gx + 18},${gy} ${gx + 70},${gy + 44}` });
          for (const [k, v] of Object.entries({ fill: 'none', stroke: GREEN, 'stroke-width': 3 })) forma.setAttribute(k, v as string);
          svg.append(forma);
          t(gx, gy + 66, NOMBRE_CONICA[curva], { 'text-anchor': 'middle', 'font-weight': 'bold', fill: GREEN });
        }
        t(10, 20, 'Las cónicas de Apolonio', { 'font-weight': 'bold' });
      }
      box.replaceChildren(svg);
      if (numerico) {
        const pad = [...'1234567890'].map((k) => h('button', { class: 'btn', disabled: done, onclick: () => key(k) }, k)).concat(h('button', { class: 'btn', disabled: done, onclick: () => key('Backspace') }, '⌫'));
        ctl.replaceChildren(h('span', { class: 'ecu-chip sek-val' }, `${typed || guess} ${UNIDAD[d.pide!]}`), h('span', { class: 'sek-pad' }, ...pad),
          h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Listo'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      } else {
        const ops = CONICAS.map((k, i) => h('button', { class: `btn${elegida === k ? ' primary' : ''}`, disabled: done, onclick: () => { elegida = k; audio.play('click'); render(); } }, `${i + 1}. ${NOMBRE_CONICA[k]}`));
        ctl.replaceChildren(...ops, h('button', { class: 'btn primary', disabled: done || !elegida, onclick: () => void check() }, 'Cortar'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      }
    };
    function alturaFinal() { return d.pide === 'altura' ? objetivo : astAlturaDe(d, d.latitud!); }
    const key = (k: string) => {
      if (done) return;
      if (k === 'Backspace') typed = typed.slice(0, -1); else if (typed.length < 6) typed = (typed + k).replace(/^0+/, '');
      guess = Number(typed || 0);
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      let hit: boolean, why: string;
      if (d.modo === 'altura') {
        hit = guess === objetivo;
        why = d.astro === 'polar' ? 'El polo del cielo, donde giran todas las estrellas, está en la prolongación del eje de la Tierra: su altura es tu latitud.' : 'Al mediodía, latitud = 90 − altura del sol + declinación del día.';
      } else if (d.modo === 'tierra') {
        hit = guess === objetivo;
        why = d.pide === 'vuelta' ? 'Cuántas veces caben los grados en 360: tantas veces la distancia.' : d.pide === 'distancia' ? 'La distancia es la misma parte de la vuelta que los grados son de 360.' : 'Cuántas veces cabe la distancia en la vuelta: entre eso se divide 360.';
      } else {
        hit = elegida === curva;
        why = 'Compara el plano con la pared: acostado, círculo; menos inclinado, elipse; igual, parábola; más, hipérbola.';
      }
      left--;
      typed = '';
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, 'La medida no cuadra.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); render(); return; }
      done = true;
      acerto = hit;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      const right = numerico ? `Eran ${objetivo} ${UNIDAD[d.pide!]}.` : `Sale una ${NOMBRE_CONICA[curva].toLowerCase()}.`.replace('una círculo', 'un círculo');
      msg.replaceChildren(h('b', null, acerto ? '¡Bien medido!' : `${why} ${right}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const k = e.key;
      if (done) return;
      if (numerico) { if (/^[0-9]$/.test(k) || k === 'Backspace') key(k); else if (k === 'Enter') void check(); else return; e.preventDefault(); return; }
      if (/^[1-4]$/.test(k)) { elegida = CONICAS[Number(k) - 1]; render(); } else if (k === 'Enter' && elegida) void check(); else return;
      e.preventDefault();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ---------- La máquina analítica (Computación, con Ada Lovelace): el Almacén, las tarjetas y los ciclos ----------
async function maquina(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['maquina'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await maquinaRound(sh, c, `Programa ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} programas bien seguidos`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function maquinaRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: MaquinaDef = c.maquina!;
    const NS = 'http://www.w3.org/2000/svg', BG = '#2a2620', BRASS = '#c8a050', BRASS_D = '#8a6a30', CARD = '#efe4c8', INK = '#2a2018', GOLD = '#ffd86a', GREEN = '#3ab05a', RED = '#d84a3a', TXT = '#f0ead8';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text !== undefined) e.textContent = text;
      return e;
    };
    const completar = d.modo === 'completar';
    const objetivo = completar ? 0 : valorFinal(d)!, buena = completar ? opcionCorrecta(d) : -1;
    let typed = '', guess = 0, elegida: number | null = null, left = tries, done = false, acerto = false;
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    // Una tarjeta perforada: cartón crema con agujeros y la operación escrita
    const tarjeta = (svg: SVGSVGElement, x: number, y: number, w: number, carta: Carta | null, o: { idx?: number; color?: string; dashed?: boolean } = {}) => {
      const g = el('g', {});
      g.append(el('rect', { x, y, width: w, height: 58, rx: 4, fill: carta ? CARD : '#4a4238', stroke: o.color ?? INK, 'stroke-width': o.color ? 3 : 1.2, 'stroke-dasharray': o.dashed ? '5 3' : 'none' }));
      if (carta) {
        for (let k = 0; k < 7; k++) for (let r = 0; r < 2; r++) if ((k * 3 + r + carta[1] + carta[3]) % 3 !== 0) g.append(el('circle', { cx: x + 7 + k * ((w - 14) / 6), cy: y + 8 + r * 8, r: 2, fill: INK }));
        g.append(el('text', { x: x + w / 2, y: y + 44, 'font-size': w < 70 ? 11 : 13, 'font-weight': 'bold', 'text-anchor': 'middle', fill: INK, 'font-family': 'JetBrains Mono, monospace' }, textoCarta(carta)));
      } else g.append(el('text', { x: x + w / 2, y: y + 36, 'font-size': 20, 'font-weight': 'bold', 'text-anchor': 'middle', fill: GOLD }, '?'));
      if (o.idx !== undefined) g.append(el('text', { x: x + 4, y: y - 4, 'font-size': 10, fill: '#c8bca0' }, `${o.idx + 1}`));
      svg.append(g);
    };
    const render = () => {
      const W = 580, H = 320;
      const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sek-svg' }) as SVGSVGElement;
      const t = (x: number, y: number, s: string, o: Record<string, string | number> = {}) => svg.append(el('text', { x, y, 'font-size': 13, fill: TXT, ...o }, s));
      svg.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: BG }));
      // El Almacén: una columna de ruedas por variable
      const n = d.vars.length, cw = Math.min(80, 540 / n), x0 = (W - cw * n) / 2;
      const prog = completar ? (elegida !== null && done ? conOpcion(d, elegida) : d.cartas) : d.cartas;
      const fin = done ? (correr(d, completar ? conOpcion(d, buena) : d.cartas).pasos.at(-1) ?? d.vars) : null;
      t(16, 22, 'El Almacén', { 'font-weight': 'bold', fill: BRASS });
      d.vars.forEach((v, i) => {
        const x = x0 + i * cw, pedida = i + 1 === d.pide;
        svg.append(el('rect', { x: x + 6, y: 32, width: cw - 12, height: 70, rx: 6, fill: '#3a342a', stroke: pedida ? GOLD : BRASS_D, 'stroke-width': pedida ? 3 : 1.5 }));
        // Los dientes de las ruedas, a los costados, para que no tapen el número
        for (let k = 0; k < 6; k++) for (const sx of [x + 9, x + cw - 15]) svg.append(el('rect', { x: sx, y: 38 + k * 10, width: 6, height: 6, rx: 1.5, fill: BRASS, opacity: 0.45 }));
        t(x + cw / 2, 50, `V${i + 1}`, { 'text-anchor': 'middle', 'font-weight': 'bold', fill: pedida ? GOLD : TXT });
        t(x + cw / 2, 76, `${v}`, { 'text-anchor': 'middle', 'font-size': 16, 'font-family': 'JetBrains Mono, monospace' });
        if (fin) t(x + cw / 2, 96, `→ ${fin[i]}`, { 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 'bold', fill: pedida ? GREEN : '#c8bca0', 'font-family': 'JetBrains Mono, monospace' });
        else if (pedida) t(x + cw / 2, 96, completar ? `meta: ${d.meta}` : '¿al final?', { 'text-anchor': 'middle', 'font-size': 11, fill: GOLD });
      });
      // Las tarjetas, en orden, con la llave del ciclo
      t(16, 130, 'Las tarjetas', { 'font-weight': 'bold', fill: BRASS });
      const m = prog.length, tw = Math.min(110, (540 - (m - 1) * 8) / m), tx0 = (W - (tw * m + (m - 1) * 8)) / 2, ty = 160;
      if (d.modo === 'repetir' && d.ciclo) {
        const [i, j] = d.ciclo, a = tx0 + i * (tw + 8) - 4, b = tx0 + j * (tw + 8) + tw + 4;
        svg.append(el('path', { d: `M${a},${ty + 70} L${a},${ty + 80} L${b},${ty + 80} L${b},${ty + 70}`, fill: 'none', stroke: GOLD, 'stroke-width': 2.5 }));
        svg.append(el('path', { d: `M${b},${ty + 80} q14,0 14,-40 q0,-40 -14,-40`, fill: 'none', stroke: GOLD, 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
        t((a + b) / 2, ty + 98, `se repite ${d.veces} veces`, { 'text-anchor': 'middle', 'font-weight': 'bold', fill: GOLD });
      }
      prog.forEach((cc, i) => {
        const hueco = completar && i === d.falta && !(done && elegida !== null);
        tarjeta(svg, tx0 + i * (tw + 8), ty, tw, hueco ? null : cc, { idx: i, color: completar && i === d.falta ? (done ? (acerto ? GREEN : RED) : GOLD) : undefined, dashed: hueco });
      });
      if (done && !completar) {
        const pasos = secuencia(d).length;
        t(W / 2, 300, `Se usaron ${pasos} tarjetas. V${d.pide} termina en ${objetivo}.`, { 'text-anchor': 'middle', 'font-weight': 'bold', fill: GREEN });
      }
      if (done && completar && !acerto) t(W / 2, 300, `La buena era ${textoCarta(d.opciones![buena])}.`, { 'text-anchor': 'middle', 'font-weight': 'bold', fill: GREEN });
      box.replaceChildren(svg);
      if (!completar) {
        const pad = [...'1234567890'].map((k) => h('button', { class: 'btn', disabled: done, onclick: () => key(k) }, k)).concat(h('button', { class: 'btn', disabled: done, onclick: () => key('Backspace') }, '⌫'));
        ctl.replaceChildren(h('span', { class: 'ecu-chip sek-val' }, `V${d.pide} = ${typed || guess}`), h('span', { class: 'sek-pad' }, ...pad),
          h('button', { class: 'btn primary', disabled: done, onclick: () => void check() }, 'Correr'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      } else {
        const ops = d.opciones!.map((k, i) => h('button', { class: `btn${elegida === i ? ' primary' : ''}`, disabled: done, onclick: () => { elegida = i; audio.play('click'); render(); } }, `${i + 1}. ${textoCarta(k)}`));
        ctl.replaceChildren(...ops, h('button', { class: 'btn primary', disabled: done || elegida === null, onclick: () => void check() }, 'Correr'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      }
    };
    const key = (k: string) => {
      if (done) return;
      if (k === 'Backspace') typed = typed.slice(0, -1); else if (typed.length < 6) typed = (typed + k).replace(/^0+(?=\d)/, '');
      guess = Number(typed || 0);
      render();
    };
    const check = async () => {
      if (done || left <= 0) return;
      const hit = completar ? elegida === buena : guess === objetivo;
      const why = completar ? 'Pon cada tarjeta en el hueco y sigue el programa: solo una deja la meta en la variable marcada.'
        : d.modo === 'repetir' ? 'Sigue el ciclo una vuelta por vez y anota cómo cambia cada variable; después repite.' : 'Sigue las tarjetas en orden y anota cada resultado en su variable: lo de antes se borra.';
      left--;
      typed = '';
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) { msg.replaceChildren(h('b', null, 'La máquina dio otro número.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); render(); return; }
      done = true;
      acerto = hit;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      msg.replaceChildren(h('b', null, acerto ? '¡La máquina obedece!' : `${why}${completar ? '' : ` Era ${objetivo}.`}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const k = e.key;
      if (done) return;
      if (!completar) { if (/^[0-9]$/.test(k) || k === 'Backspace') key(k); else if (k === 'Enter') void check(); else return; e.preventDefault(); return; }
      if (/^[1-4]$/.test(k)) { elegida = Number(k) - 1; render(); } else if (k === 'Enter' && elegida !== null) void check(); else return;
      e.preventDefault();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ---------- El aedo (Literatura, con Homero): los epítetos, el orden del relato y sus partes ----------
async function aedo(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['aedo'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await aedoRound(sh, c, `Canto ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} cantos sin perder el hilo`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function aedoRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: AedoDef = c.aedo!;
    const css = (s: string) => Object.fromEntries(s.split(';').filter((x) => x.includes(':')).map((x) => { const k = x.indexOf(':'); return [x.slice(0, k).trim().replace(/-([a-z])/g, (_m, ch: string) => ch.toUpperCase()), x.slice(k + 1).trim()]; }));
    // Los colores de un vaso griego: fondo de barro, figuras negras, blanco y rojo de los detalles
    const CLAY = '#c8703a', CLAY_L = '#e0925a', BLACK = '#1e140e', CREAM = '#f4e4c8', GOLD = '#ffd86a', GREEN = '#3ab05a', RED = '#d84a3a';
    const PAIR = ['#ffd86a', '#6ac8ff', '#ff8ac8', '#8ae86a', '#c8a0ff'];
    let left = tries, done = false, acerto = false;
    const box = h('div', { class: 'sek-lienzo', style: css(`background:${BLACK};border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:10px`) });
    const msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const card = (txt: string, o: { sel?: boolean; color?: string; badge?: string; dim?: boolean; onclick?: () => void } = {}) =>
      h('button', {
        class: 'btn', disabled: done || !o.onclick,
        style: css(`background:${o.dim ? '#5a3a24' : CLAY};color:${BLACK};border:3px solid ${o.color ?? (o.sel ? GOLD : BLACK)};font-weight:bold;text-align:left;padding:8px 10px;min-height:40px;display:flex;gap:8px;align-items:center;opacity:${o.dim ? 0.7 : 1}`),
        onclick: () => { if (o.onclick) { audio.play('click'); o.onclick(); } },
      }, o.badge ? h('span', { style: css(`background:${o.color ?? BLACK};color:${o.color ? BLACK : CREAM};border-radius:50%;min-width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;font-size:12px`) }, o.badge) : null, txt);
    const meander = () => h('div', { style: css(`height:8px;background:repeating-linear-gradient(90deg, ${CLAY} 0 12px, ${BLACK} 12px 16px);border-radius:2px;opacity:.8`) });
    const titulo = (s: string) => h('div', { style: css(`color:${CLAY_L};font-weight:bold;font-size:13px;letter-spacing:.05em`) }, s);

    // Estado de cada modo
    const nE = d.pares?.length ?? 0, orden = aedoMezcla(d.pares ?? []);
    const union: (number | null)[] = Array(nE).fill(null);
    let selE: number | null = d.modo === 'epitetos' ? 0 : null;
    const elegido: number[] = [];
    const partes: (Parte | null)[] = (d.partes ?? []).map(() => null);
    const lleno = () => d.modo === 'epitetos' ? union.every((u) => u !== null) : d.modo === 'orden' ? elegido.length === d.episodios!.length : partes.every((p) => p !== null);
    const bien = () => d.modo === 'epitetos' ? paresBien(d, union as number[]) : d.modo === 'orden' ? ordenBien(d, elegido) : partesBien(d, partes);

    const render = () => {
      const rows: HTMLElement[] = [meander()];
      if (d.obra) rows.push(titulo(d.obra.toUpperCase()));
      if (d.modo === 'epitetos') {
        const colA = h('div', { style: css('display:flex;flex-direction:column;gap:6px;flex:1') }, titulo('Epítetos'));
        const colB = h('div', { style: css('display:flex;flex-direction:column;gap:6px;flex:1') }, titulo('Personajes'));
        d.pares!.forEach(([e], i) => {
          const u = union[i], col = u !== null ? PAIR[i % PAIR.length] : undefined;
          const mal = done && u !== null && d.pares![u][1] !== d.pares![i][1];
          colA.append(card(e, { sel: selE === i, color: done ? (mal ? RED : GREEN) : col, badge: u !== null ? `${i + 1}` : undefined,
            onclick: done ? undefined : () => { if (union[i] !== null) union[i] = null; selE = selE === i ? null : i; render(); } }));
        });
        orden.forEach((j) => {
          const de = union.indexOf(j), col = de >= 0 ? PAIR[de % PAIR.length] : undefined;
          colB.append(card(d.pares![j][1], { color: done ? undefined : col, badge: de >= 0 ? `${de + 1}` : undefined, dim: de >= 0 && selE === null && !done,
            onclick: done || selE === null ? undefined : () => { const k = union.indexOf(j); if (k >= 0) union[k] = null; union[selE!] = j; selE = union.findIndex((u) => u === null); if (selE < 0) selE = null; render(); } }));
        });
        rows.push(h('div', { style: css('display:flex;gap:14px') }, colA, colB));
        if (done && !acerto) rows.push(h('div', { style: css(`color:${GREEN};font-weight:bold`) }, d.pares!.map(([e, n]) => `${n}: ${e}`).join(' · ')));
      } else if (d.modo === 'orden') {
        rows.push(titulo(d.enPoema ? 'Así lo canta el poema: toca los episodios en el orden en que pasaron' : 'Desordenados: toca los episodios en el orden en que pasaron'));
        const wrap = h('div', { style: css('display:flex;flex-direction:column;gap:6px') });
        d.contado!.forEach((ep, k) => {
          const pos = elegido.indexOf(ep);
          const bad = done && pos >= 0 && pos !== ep;
          wrap.append(card(`${d.episodios![ep]}`, { badge: pos >= 0 ? `${pos + 1}` : '·', color: done ? (bad ? RED : GREEN) : pos >= 0 ? GOLD : undefined, dim: pos >= 0 && !done,
            onclick: done || pos >= 0 ? undefined : () => { elegido.push(ep); render(); } }));
          void k;
        });
        rows.push(wrap);
        if (done && !acerto) rows.push(h('div', { style: css(`color:${GREEN};font-weight:bold`) }, 'Lo que pasó, en orden: ' + d.episodios!.map((e, i) => `${i + 1}. ${e}`).join(' · ')));
      } else {
        rows.push(titulo('¿Planteamiento, nudo o desenlace?'));
        d.partes!.forEach(([ep, buena], i) => {
          const btns = PARTES.map((p) => {
            const sel = partes[i] === p, col = done ? (p === buena ? GREEN : sel ? RED : undefined) : sel ? GOLD : undefined;
            return h('button', { class: `btn${sel ? ' primary' : ''}`, disabled: done, style: css(col ? `border:3px solid ${col}` : ''), onclick: () => { partes[i] = p; audio.play('click'); render(); } }, NOMBRE_PARTE[p]);
          });
          rows.push(h('div', { style: css(`display:flex;gap:8px;align-items:center;background:${CLAY};color:${BLACK};border-radius:6px;padding:6px 8px;font-weight:bold`) },
            h('span', { style: css('flex:1') }, ep), ...btns));
        });
      }
      rows.push(meander());
      box.replaceChildren(...rows);
      const extra = d.modo === 'orden' ? [h('button', { class: 'btn', disabled: done || !elegido.length, onclick: () => { elegido.pop(); render(); } }, 'Deshacer')] : [];
      ctl.replaceChildren(...extra, h('button', { class: 'btn primary', disabled: done || !lleno(), onclick: () => void check() }, 'Cantar'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
    };
    const check = async () => {
      if (done || left <= 0 || !lleno()) return;
      const hit = bien();
      const why = d.modo === 'epitetos' ? 'Cada héroe tiene su epíteto: piensa en lo que lo hace único.'
        : d.modo === 'orden' ? 'El poema no cuenta las cosas en el orden en que pasaron: busca lo que ocurrió primero.' : 'El planteamiento presenta, el nudo complica y el desenlace resuelve.';
      left--;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && left > 0) {
        msg.replaceChildren(h('b', null, 'El público se queda callado.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`);
        if (d.modo === 'orden') elegido.length = 0;
        render(); return;
      }
      done = true;
      acerto = hit;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries - 1);
      msg.replaceChildren(h('b', null, acerto ? '¡El público aplaude!' : why), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      if (done) return;
      if (e.key === 'Enter') void check();
      else if (e.key === 'Backspace' && d.modo === 'orden' && elegido.length) { elegido.pop(); render(); }
      else return;
      e.preventDefault();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ---------- La regla y el compás (Matemáticas, con Euclides): figuras, el algoritmo de Euclides y las demostraciones ----------
async function regla(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['regla'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await reglaRound(sh, c, `Figura ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} figuras demostradas`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function reglaRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: ReglaDef = c.regla!;
    const NS = 'http://www.w3.org/2000/svg';
    // El tablero de arena de la escuela: arena clara, trazos de vara oscuros, lo que se busca en dorado
    const SAND = '#e8d4a0', SAND_D = '#c8b080', INK = '#4a3420', GOLD = '#c88a10', GREEN = '#2a8a4a', RED = '#c83a2a', BLUE = '#2a5a9a';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    const rad = (g: number) => (g * Math.PI) / 180;
    const numerico = d.modo !== 'pasos';
    const pasos = d.modo === 'mcd' ? pasosMcd(d.a!, d.b!) : [];
    // En 'mcd' se escribe el resto de cada paso y, al final, el máximo común divisor
    const metas = d.modo === 'figura' ? [incognita(d)] : d.modo === 'mcd' ? [...pasos.map((p) => p[2]), mcd(d.a!, d.b!)] : [];
    let paso = 0, typed = '', left = tries, done = false, acerto = false;
    const razon: (number | null)[] = (d.pasos ?? []).map(() => null);
    let cursor = 0;
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });

    const render = () => {
      const W = 580, H = 300;
      const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sek-svg' }) as SVGSVGElement;
      svg.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: SAND, rx: 8 }));
      for (let k = 0; k < 60; k++) svg.append(el('circle', { cx: (k * 97) % W, cy: (k * 53) % H, r: 1.2, fill: SAND_D, opacity: 0.6 }));
      const t = (x: number, y: number, s: string, o: Record<string, string | number> = {}) => svg.append(el('text', { x, y, 'font-size': 13, fill: INK, ...o }, s));
      const ln = (a: number[], b: number[], o: Record<string, string | number> = {}) => svg.append(el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: INK, 'stroke-width': 3, 'stroke-linecap': 'round', ...o }));
      if (d.titulo) t(14, 22, d.titulo, { 'font-weight': 'bold', 'font-style': 'italic' });
      if (d.modo === 'figura') {
        const f = d.figura!, x = d.datos!, meta = metas[0], fin = done ? `${meta}` : typed || 'x';
        // Un arco del ángulo en V, entre las direcciones hacia P y hacia Q; con la etiqueta en la bisectriz
        const arco = (V: number[], P: number[], Q: number[], txt: string, pedido: boolean, r = 30) => {
          const u = [P[0] - V[0], P[1] - V[1]], w = [Q[0] - V[0], Q[1] - V[1]];
          const nu = Math.hypot(u[0], u[1]), nw = Math.hypot(w[0], w[1]);
          const a = [u[0] / nu, u[1] / nu], b = [w[0] / nw, w[1] / nw];
          const sweep = a[0] * b[1] - a[1] * b[0] > 0 ? 1 : 0;
          const col = pedido ? (done ? (acerto ? GREEN : RED) : GOLD) : BLUE;
          svg.append(el('path', { d: `M${V[0] + a[0] * r},${V[1] + a[1] * r} A${r},${r} 0 0 ${sweep} ${V[0] + b[0] * r},${V[1] + b[1] * r}`, fill: 'none', stroke: col, 'stroke-width': 2.5 }));
          // En los ángulos agudos y finos, la etiqueta va más lejos del vértice para que no pise los lados
          const m = [a[0] + b[0], a[1] + b[1]], nm = Math.hypot(m[0], m[1]) || 1, fino = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1]))) < 0.8;
          const dl = r + 16 + (fino ? 22 : 0);
          t(V[0] + (m[0] / nm) * dl, V[1] + (m[1] / nm) * dl + 5, txt, { 'text-anchor': 'middle', 'font-weight': 'bold', fill: col, 'font-size': 15 });
        };
        const recto = (V: number[], P: number[], Q: number[]) => {
          const u = [P[0] - V[0], P[1] - V[1]], w = [Q[0] - V[0], Q[1] - V[1]];
          const nu = Math.hypot(u[0], u[1]), nw = Math.hypot(w[0], w[1]), s = 16;
          const a = [V[0] + (u[0] / nu) * s, V[1] + (u[1] / nu) * s], b = [V[0] + (w[0] / nw) * s, V[1] + (w[1] / nw) * s];
          svg.append(el('path', { d: `M${a[0]},${a[1]} L${a[0] + b[0] - V[0]},${a[1] + b[1] - V[1]} L${b[0]},${b[1]}`, fill: 'none', stroke: BLUE, 'stroke-width': 2 }));
        };
        const lado = (P: number[], Q: number[], txt: string, pedido: boolean, fuera: number[]) => {
          const m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
          const col = pedido ? (done ? (acerto ? GREEN : RED) : GOLD) : BLUE;
          if (pedido) ln(P, Q, { stroke: col, 'stroke-width': 4 });
          t(m[0] + fuera[0], m[1] + fuera[1] + 5, txt, { 'text-anchor': 'middle', 'font-weight': 'bold', fill: col, 'font-size': 15 });
        };
        const enCaja = (pts: number[][]) => {
          // Ajusta los puntos (y hacia arriba) a la caja de dibujo, a la izquierda
          const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
          const w = Math.max(...xs) - Math.min(...xs) || 1, hh = Math.max(...ys) - Math.min(...ys) || 1;
          const s = Math.min(270 / w, 200 / hh), ox = 40 + (270 - w * s) / 2 - Math.min(...xs) * s, oy = 260;
          return pts.map((p) => [ox + p[0] * s, oy - (p[1] - Math.min(...ys)) * s]);
        };
        if (f === 'llano' || f === 'cruce' || f === 'paralelas') {
          const A = x[0];
          if (f === 'llano') {
            const O = [180, 210], R = [320, 210], L = [40, 210], P = [O[0] + Math.cos(rad(A)) * 150, O[1] - Math.sin(rad(A)) * 150];
            ln(L, R); ln(O, P);
            arco(O, R, P, `${A}°`, false, 34); arco(O, P, L, `${fin}°`.replace('x°', 'x'), true, 46);
          } else if (f === 'cruce') {
            const O = [180, 150], k = 140, a1 = rad(A / 2);
            const P1 = [O[0] + Math.cos(a1) * k, O[1] - Math.sin(a1) * k], P2 = [O[0] + Math.cos(a1) * k, O[1] + Math.sin(a1) * k];
            const Q1 = [O[0] - Math.cos(a1) * k, O[1] + Math.sin(a1) * k], Q2 = [O[0] - Math.cos(a1) * k, O[1] - Math.sin(a1) * k];
            ln(Q1, P1); ln(Q2, P2);
            arco(O, P2, P1, `${A}°`, false, 40); arco(O, Q2, Q1, `${fin}°`.replace('x°', 'x'), true, 40);
          } else {
            const y1 = 100, y2 = 220, dx = (y2 - y1) / 2 / Math.tan(rad(A));
            const Q1 = [180 + dx, y1], Q2 = [180 - dx, y2];
            ln([40, y1], [320, y1]); ln([40, y2], [320, y2]);
            for (const y of [y1, y2]) svg.append(el('path', { d: `M290,${y - 7} L300,${y} L290,${y + 7}`, fill: 'none', stroke: INK, 'stroke-width': 2.5 }));
            const dir = [Q1[0] - Q2[0], Q1[1] - Q2[1]];
            ln([Q2[0] - dir[0] * 0.35, Q2[1] - dir[1] * 0.35], [Q1[0] + dir[0] * 0.35, Q1[1] + dir[1] * 0.35]);
            arco(Q2, [320, y2], Q1, `${A}°`, false, 30); arco(Q1, [40, y1], Q2, `${fin}°`.replace('x°', 'x'), true, 30);
          }
        } else if (esLargo(f)) {
          const [p, q] = x;
          const base = f === 'hipotenusa' ? p : q, alto = f === 'hipotenusa' ? q : Math.sqrt(p * p - q * q);
          const [L, R, P] = enCaja([[0, 0], [base, 0], [base, alto]]);
          ln(L, R); ln(R, P); ln(P, L); recto(R, L, P);
          lado(L, R, `${base}`, false, [0, 20]);
          if (f === 'hipotenusa') { lado(R, P, `${alto}`, false, [22, 0]); lado(L, P, fin, true, [-18, -10]); }
          else { lado(R, P, fin, true, [22, 0]); lado(L, P, `${p}`, false, [-18, -10]); }
        } else {
          const [A, B, C] = angulosDibujo(d), b = Math.sin(rad(B)) / Math.sin(rad(C));
          const ext = f === 'exterior' ? 0.45 : 0;
          const [L, R, P, E] = enCaja([[0, 0], [1, 0], [Math.cos(rad(A)) * b, Math.sin(rad(A)) * b], [1 + ext, 0]]);
          ln(L, R); ln(R, P); ln(P, L);
          if (f === 'triangulo') { arco(L, R, P, `${x[0]}°`, false); arco(R, P, L, `${x[1]}°`, false); arco(P, L, R, `${fin}°`.replace('x°', 'x'), true, 24); }
          else if (f === 'exterior') { ln(R, E, { 'stroke-dasharray': '6 5' }); arco(L, R, P, `${x[0]}°`, false); arco(P, L, R, `${x[1]}°`, false, 24); arco(R, E, P, `${fin}°`.replace('x°', 'x'), true, 34); }
          else if (f === 'isosceles') {
            arco(P, L, R, `${x[0]}°`, false, 24); arco(L, R, P, `${fin}°`.replace('x°', 'x'), true); arco(R, P, L, `${fin}°`.replace('x°', 'x'), true);
            // Las marcas de los dos lados iguales
            for (const Q of [L, R]) { const m = [(Q[0] + P[0]) / 2, (Q[1] + P[1]) / 2], u = [P[0] - Q[0], P[1] - Q[1]], n = Math.hypot(u[0], u[1]); ln([m[0] - (u[1] / n) * 8, m[1] + (u[0] / n) * 8], [m[0] + (u[1] / n) * 8, m[1] - (u[0] / n) * 8], { 'stroke-width': 2 }); }
          } else { recto(R, L, P); arco(L, R, P, `${x[0]}°`, false); arco(P, L, R, `${fin}°`.replace('x°', 'x'), true, 24); }
        }
        const REGLA: Record<string, string> = {
          triangulo: 'Los tres ángulos de un triángulo suman 180°.', exterior: 'El exterior vale lo que los dos interiores de enfrente.',
          isosceles: 'Dos lados iguales: los ángulos de la base son iguales. Y los tres suman 180°.', rectangulo: 'Uno es recto (90°): los otros dos suman 90°.',
          llano: 'De un lado de una recta, los ángulos suman 180°.', cruce: 'Dos rectas que se cortan: los ángulos opuestos son iguales.',
          paralelas: 'Una recta que corta dos paralelas: los ángulos alternos son iguales.', hipotenusa: 'hipotenusa² = cateto² + cateto²', cateto: 'cateto² = hipotenusa² − cateto²',
        };
        t(350, 60, `Busca ${PIDE_FIGURA[f]}`, { 'font-weight': 'bold' });
        t(350, 88, `x = ${done ? meta : typed || '?'}${esLargo(f) ? '' : '°'}`, { 'font-weight': 'bold', fill: done ? (acerto ? GREEN : RED) : GOLD, 'font-size': 20 });
        const palabras = REGLA[f].split(' ');
        let linea = '', y = 124;
        for (const p of palabras) { if ((linea + ' ' + p).length > 30) { t(350, y, linea.trim(), { 'font-size': 12 }); y += 18; linea = ''; } linea += ' ' + p; }
        t(350, y, linea.trim(), { 'font-size': 12 });
        if (f === 'hipotenusa' || f === 'cateto') t(350, y + 26, 'Si no sale exacto, revisa la cuenta.', { 'font-size': 11, opacity: 0.7 });
      } else if (d.modo === 'mcd') {
        // Las dos varas: la más larga arriba. Cada paso se quita la corta de la larga todas las veces que se pueda.
        const cur = pasos[Math.min(paso, pasos.length - 1)], [A, B] = cur, s = 520 / d.a!;
        const vara = (y: number, len: number, col: string, txt: string) => { svg.append(el('rect', { x: 30, y, width: Math.max(len * s, 3), height: 18, fill: col, stroke: INK, 'stroke-width': 1.5, rx: 3 })); t(30 + len * s + 8, y + 14, txt, { 'font-weight': 'bold' }); };
        if (paso < pasos.length) {
          vara(46, A, '#b8864a', `${A}`); vara(78, B, '#7a9a4a', `${B}`);
          t(30, 128, `De ${A} quita ${B} todas las veces que se pueda. ¿Cuánto sobra?`, { 'font-size': 14, 'font-weight': 'bold' });
        } else {
          const g = mcd(d.a!, d.b!);
          vara(46, d.a!, '#b8864a', `${d.a}`); vara(78, d.b!, '#7a9a4a', `${d.b}`);
          // Las marcas de la medida común en las dos varas (si se ve)
          if (done && g * s >= 4) for (const [y, n] of [[46, d.a!], [78, d.b!]] as [number, number][]) for (let k = g; k < n; k += g) ln([30 + k * s, y], [30 + k * s, y + 18], { stroke: GREEN, 'stroke-width': 1.5 });
          t(30, 128, 'El resto dio cero. ¿Cuál es la medida común más grande?', { 'font-size': 14, 'font-weight': 'bold' });
        }
        // Lo que va saliendo
        pasos.slice(0, paso).forEach(([a, b, r], i) => t(30, 160 + i * 22, `${a} = ${Math.floor(a / b)} × ${b} + ${r}`, { fill: r === 0 ? GREEN : INK, 'font-family': 'monospace', 'font-size': 14 }));
        const y0 = 160 + Math.min(paso, pasos.length) * 22;
        if (paso < pasos.length) t(30, y0, `${A} = ${Math.floor(A / B)} × ${B} + ${typed || '?'}`, { fill: GOLD, 'font-family': 'monospace', 'font-size': 14, 'font-weight': 'bold' });
        else t(30, y0 + 4, `MCD(${d.a}, ${d.b}) = ${done ? metas[metas.length - 1] : typed || '?'}`, { fill: done ? (acerto ? GREEN : RED) : GOLD, 'font-family': 'monospace', 'font-size': 16, 'font-weight': 'bold' });
      }
      if (d.modo !== 'pasos') box.replaceChildren(svg);
      else {
        // Una demostración: las razones arriba, como en un papiro, y cada paso con sus botones
        box.replaceChildren(h('div', { style: { background: SAND, color: INK, borderRadius: '8px', padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: '4px' } },
          d.titulo ? h('i', { style: { fontWeight: 'bold' } }, d.titulo) : null, h('small', null, 'Las razones (elige una para cada paso):'),
          ...d.razones!.map((r, i) => h('div', { style: { color: BLUE, fontWeight: 'bold', fontSize: '14px' } }, `${i + 1}. ${r}`))));

        const rows = d.pasos!.map(([txt, buena], i) => {
          const btns = d.razones!.map((_, k) => {
            const sel = razon[i] === k, col = done ? (k === buena ? GREEN : sel ? RED : undefined) : sel ? GOLD : undefined;
            return h('button', { class: `btn${sel ? ' primary' : ''}`, disabled: done, style: col ? { border: `3px solid ${col}` } : {}, onclick: () => { razon[i] = k; cursor = Math.min(i + 1, razon.length - 1); audio.play('click'); render(); } }, `${k + 1}`);
          });
          return h('div', { style: { display: 'flex', gap: '6px', alignItems: 'center', background: cursor === i && !done ? '#f4e4b8' : SAND, color: INK, borderRadius: '6px', padding: '5px 8px', fontWeight: 'bold', border: `2px solid ${cursor === i && !done ? GOLD : SAND_D}` } },
            h('span', { style: { minWidth: '20px' } }, `${i + 1}.`), h('span', { style: { flex: '1' } }, txt), ...btns);
        });
        box.append(h('div', { style: { display: 'flex', flexDirection: 'column', gap: '5px', marginTop: '6px' } }, ...rows));
        ctl.replaceChildren(h('button', { class: 'btn primary', disabled: done || razon.some((r) => r === null), onclick: () => void check() }, 'Demostrar'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      }
      if (numerico) {
        const pad = [...'1234567890'].map((k) => h('button', { class: 'btn', disabled: done, onclick: () => key(k) }, k)).concat(h('button', { class: 'btn', disabled: done, onclick: () => key('Backspace') }, '⌫'));
        ctl.replaceChildren(h('span', { class: 'ecu-chip sek-val' }, typed || '?'), h('span', { class: 'sek-pad' }, ...pad),
          h('button', { class: 'btn primary', disabled: done || !typed, onclick: () => void check() }, 'Listo'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
      }
    };
    const key = (k: string) => {
      if (done) return;
      if (k === 'Backspace') typed = typed.slice(0, -1); else if (typed.length < 4) typed = (typed + k).replace(/^0+(?=\d)/, '');
      render();
    };
    const terminar = async (hit: boolean, why: string) => {
      done = true;
      acerto = hit;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries);
      const right = d.modo === 'figura' ? `x = ${metas[0]}${esLargo(d.figura!) ? '' : '°'}.` : d.modo === 'mcd' ? `El máximo común divisor es ${metas[metas.length - 1]}.` : '';
      msg.replaceChildren(h('b', null, hit ? '¡Queda demostrado!' : `${why} ${right}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    const check = async () => {
      if (done || left <= 0) return;
      if (d.modo === 'pasos') {
        if (razon.some((r) => r === null)) return;
        const hit = d.pasos!.every(([, k], i) => razon[i] === k);
        audio.play(hit ? 'good' : 'bad');
        if (hit) { await terminar(true, ''); return; }
        left--;
        const malos = d.pasos!.filter(([, k], i) => razon[i] !== k).length;
        if (left > 0) { msg.replaceChildren(h('b', null, `Hay ${malos} paso${malos === 1 ? '' : 's'} sin buena razón.`), ` Cada paso tiene que apoyarse en algo que ya se sabe. Te queda ${left} intento${left === 1 ? '' : 's'}.`); render(); return; }
        await terminar(false, 'La demostración no se sostiene.');
        return;
      }
      if (!typed) return;
      const n = Number(typed), meta = metas[paso];
      typed = '';
      if (n === meta) {
        audio.play('good');
        paso++;
        if (paso >= metas.length) { await terminar(true, ''); return; }
        msg.replaceChildren(h('b', null, pasos[paso - 1]?.[2] === 0 ? '¡Exacto, no sobra nada!' : 'Bien.'), pasos[paso - 1]?.[2] === 0 ? ' La última vara que usaste mide a las dos.' : ' Ahora sigue con la vara corta y lo que sobró.');
        render(); return;
      }
      audio.play('bad');
      left--;
      const why = d.modo === 'figura' ? 'La cuenta no cierra.' : paso < pasos.length ? `Lo que sobra tiene que ser menor que ${pasos[paso][1]}.` : 'Es la última vara que midió exacto, la del resto cero.';
      if (left > 0) { msg.replaceChildren(h('b', null, 'No cuadra.'), ` ${why} Te queda ${left} intento${left === 1 ? '' : 's'}.`); render(); return; }
      await terminar(false, why);
    };
    sh.setKeys((e) => {
      const k = e.key;
      if (done) return;
      if (numerico) { if (/^[0-9]$/.test(k) || k === 'Backspace') key(k); else if (k === 'Enter') void check(); else return; e.preventDefault(); return; }
      const n = Number(k);
      if (n >= 1 && n <= d.razones!.length) { razon[cursor] = n - 1; cursor = Math.min(cursor + 1, razon.length - 1); render(); }
      else if (k === 'ArrowUp') { cursor = Math.max(0, cursor - 1); render(); } else if (k === 'ArrowDown') { cursor = Math.min(razon.length - 1, cursor + 1); render(); }
      else if (k === 'Enter') void check(); else return;
      e.preventDefault();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)),
      h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ---------- La historia clínica (Medicina, con Hipócrates): signos y síntomas, fiebres que vuelven, descarte y pruebas ----------
async function clinica(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['clinica'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await clinicaRound(sh, c, `Caso ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} casos resueltos`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function clinicaRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: ClinicaDef = c.clinica!;
    const NS = 'http://www.w3.org/2000/svg';
    // La tablilla del médico: papiro claro, tinta oscura, lo elegido en dorado
    const PAP = '#f0e4c8', PAP_D = '#d8c8a0', INK = '#3a2a20', GOLD = '#c88a10', GREEN = '#2a8a4a', RED = '#c83a2a', CORAL = '#c8503e', BLUE = '#2a5a9a';
    const el = (tag: string, attrs: Record<string, string | number>, text?: string) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
      if (text) e.textContent = text;
      return e;
    };
    const ops = opcionesClinica(d), numerico = d.modo === 'fiebre' && !!d.cual, filas = d.modo === 'signos';
    const meta = numerico ? diaAcceso(d, d.cual!) : 0;
    const clase: (number | null)[] = (d.datos ?? []).map(() => null);
    let cursor = 0, typed = '', elegida = -1, left = tries, done = false, acerto = false;
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const hoja = (...kids: (Node | string | null)[]) => h('div', { style: { background: PAP, color: INK, borderRadius: '8px', padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: '6px' } },
      d.caso ? h('i', { style: { fontWeight: 'bold' } }, d.caso) : null, ...kids);

    /** La tabla de la fiebre: un pico por cada acceso, día por día. */
    const tablaFiebre = () => {
      const W = 580, H = 220, n = 14, x = (dia: number) => 40 + (dia - 0.5) * ((W - 60) / n);
      const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'sek-svg' }) as SVGSVGElement;
      svg.append(el('rect', { x: 0, y: 0, width: W, height: H, fill: PAP, rx: 8 }));
      const accesos = Array.from({ length: d.vistos! }, (_, i) => diaAcceso(d, i + 1)), hasta = accesos[accesos.length - 1];
      svg.append(el('text', { x: 14, y: 22, 'font-size': 13, 'font-weight': 'bold', 'font-style': 'italic', fill: INK }, d.caso ?? 'Calor del enfermo, día por día'));
      for (let k = 1; k <= n; k++) {
        const visto = k <= hasta, pico = accesos.includes(k);
        svg.append(el('rect', { x: x(k) - 17, y: 40, width: 34, height: 140, fill: pico ? '#f4b8a0' : visto ? '#e8dab8' : 'none', stroke: PAP_D, ...(visto ? {} : { 'stroke-dasharray': '4 4' }) }));
        svg.append(el('text', { x: x(k), y: 200, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': pico ? 'bold' : 'normal', fill: pico ? CORAL : INK }, `${k}`));
        if (!visto) svg.append(el('text', { x: x(k), y: 116, 'text-anchor': 'middle', 'font-size': 16, fill: PAP_D, 'font-weight': 'bold' }, '?'));
      }
      let p = `M${x(1) - 17},165`;
      for (let k = 1; k <= hasta; k++) p += accesos.includes(k) ? ` C${x(k) - 8},165 ${x(k) - 6},58 ${x(k)},58 C${x(k) + 6},58 ${x(k) + 8},165 ${x(k) + 17},165` : ` L${x(k) + 17},165`;
      svg.append(el('path', { d: p, fill: 'none', stroke: CORAL, 'stroke-width': 3.5, 'stroke-linejoin': 'round' }));
      svg.append(el('text', { x: W / 2, y: 215, 'text-anchor': 'middle', 'font-size': 11, fill: INK }, 'día de la enfermedad'));
      return svg;
    };

    /** Las señales de cada cuadro, y arriba lo que tiene y no tiene el enfermo. */
    const tablaCuadros = () => {
      const s = senales(d), cel = { padding: '3px 6px', textAlign: 'center', borderBottom: `1px solid ${PAP_D}` };
      const estado = (x: string) => d.tiene!.includes(x) ? 'sí' : d.noTiene?.includes(x) ? 'no' : '?';
      const head = h('tr', null, h('th', { style: { ...cel, textAlign: 'left' } }, 'Señal'), h('th', { style: { ...cel, color: CORAL } }, 'Enfermo'), ...d.cuadros!.map(([n], i) => h('th', { style: { ...cel, color: done && i === ops!.buena ? GREEN : i === elegida ? GOLD : INK } }, n)));
      const rows = s.map((x) => {
        const e = estado(x);
        return h('tr', null, h('td', { style: { ...cel, textAlign: 'left' } }, x), h('td', { style: { ...cel, fontWeight: 'bold', color: e === 'sí' ? CORAL : e === 'no' ? BLUE : '#9a8a70' } }, e === '?' ? 'no se sabe' : e),
          ...d.cuadros!.map(([, sg]) => {
            const hay = sg.includes(x), choca = done && ((e === 'sí' && !hay) || (e === 'no' && hay));
            return h('td', { style: { ...cel, fontWeight: 'bold', background: choca ? '#f4b8a0' : 'transparent' } }, hay ? '●' : '–');
          }));
      });
      return hoja(h('table', { style: { borderCollapse: 'collapse', width: '100%', fontSize: '13px' } }, head, ...rows), h('small', null, '● suele aparecer · – no suele aparecer (cuadros simplificados para el juego)'));
    };

    /** Los dos grupos: con remedio y sin remedio, con una barra de los que sanaron. */
    const tablaPrueba = () => {
      const grupo = (t: string, g: [number, number] | undefined) => h('div', null, h('b', null, t), g
        ? h('div', null, h('div', null, `Sanaron ${g[0]} de ${g[1]}`, done ? ` (${Math.round(sanaron(g))} de cada 100)` : ''),
          // La barra delataría la respuesta: solo aparece al terminar
          done ? h('div', { style: { height: '18px', background: PAP_D, borderRadius: '4px', overflow: 'hidden' } }, h('div', { style: { height: '100%', width: `${sanaron(g)}%`, background: CORAL } })) : null)
        : h('div', { style: { border: `2px dashed ${PAP_D}`, borderRadius: '4px', padding: '6px' } }, 'Nadie lo anotó.'));
      return hoja(grupo(`Con ${d.remedio}`, d.con), grupo(`Sin ${d.remedio}`, d.sin), h('small', null, 'Números inventados para practicar.'));
    };

    const render = () => {
      const intentos = h('span', { class: 'ecu-chip' }, `Intentos: ${left}`);
      if (filas) {
        box.replaceChildren(hoja(h('small', null, 'Síntoma: lo que el enfermo siente y cuenta. Signo: lo que otro puede ver, tocar u oír. Entorno: dónde y cómo vive.'),
          ...d.datos!.map(([txt, k], i) => {
            const buena = DATOS.indexOf(k), aqui = cursor === i && !done;
            return h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center', background: aqui ? '#f8ecc0' : 'transparent', borderRadius: '6px', padding: '4px 8px', border: `2px solid ${aqui ? GOLD : PAP_D}` } },
              h('span', { style: { flex: '1 1 220px', fontWeight: 'bold' } }, txt), ...DATOS.map((n, j) => {
                const sel = clase[i] === j, col = done ? (j === buena ? GREEN : sel ? RED : undefined) : sel ? GOLD : undefined;
                return h('button', { class: `btn small${sel ? ' primary' : ''}`, disabled: done, style: { border: col ? `3px solid ${col}` : `1px solid ${INK}` }, onclick: () => poner(i, j) }, NOMBRE_DATO[n]);
              }));
          })));
        ctl.replaceChildren(h('button', { class: 'btn primary', disabled: done || clase.some((x) => x === null), onclick: () => void check() }, 'Anotar el caso'), intentos);
        return;
      }
      box.replaceChildren(d.modo === 'fiebre' ? tablaFiebre() : d.modo === 'descarte' ? tablaCuadros() : tablaPrueba());
      if (numerico) {
        const pad = [...'1234567890'].map((k) => h('button', { class: 'btn', disabled: done, onclick: () => key(k) }, k)).concat(h('button', { class: 'btn', disabled: done, onclick: () => key('Backspace') }, '⌫'));
        ctl.replaceChildren(h('span', { class: 'ecu-chip sek-val' }, `Día ${typed || '?'}`), h('span', { class: 'sek-pad' }, ...pad), h('button', { class: 'btn primary', disabled: done || !typed, onclick: () => void check() }, 'Listo'), intentos);
      } else {
        ctl.replaceChildren(...ops!.textos.map((t, i) => {
          const col = done ? (i === ops!.buena ? GREEN : i === elegida ? RED : undefined) : i === elegida ? GOLD : undefined;
          return h('button', { class: `btn${i === elegida ? ' primary' : ''}`, disabled: done, style: col ? { border: `3px solid ${col}` } : {}, onclick: () => { elegida = i; audio.play('click'); render(); } }, `${i + 1}. ${t}`);
        }), h('button', { class: 'btn primary', disabled: done || elegida < 0, onclick: () => void check() }, 'Decidir'), intentos);
      }
    };
    const poner = (i: number, j: number) => { clase[i] = j; cursor = Math.min(i + 1, clase.length - 1); audio.play('click'); render(); };
    const key = (k: string) => { if (done) return; typed = k === 'Backspace' ? typed.slice(0, -1) : typed.length < 2 ? (typed + k).replace(/^0+/, '') : typed; render(); };
    const pista = () => d.modo === 'fiebre' ? 'Cuenta los días de un pico al siguiente.' : d.modo === 'descarte' ? 'Tacha los cuadros a los que les falta algo que el enfermo tiene, y los que tienen algo que él no.' : 'No mires cuántos sanaron, sino cuántos de cada cien. Y fíjate si hay con quién comparar.';
    const check = async () => {
      if (done || (filas ? clase.some((x) => x === null) : numerico ? !typed : elegida < 0)) return;
      const malos = filas ? d.datos!.filter(([, k], i) => DATOS[clase[i]!] !== k).length : 0;
      const hit = filas ? malos === 0 : numerico ? Number(typed) === meta : elegida === ops!.buena;
      audio.play(hit ? 'good' : 'bad');
      if (!hit && --left > 0) {
        msg.replaceChildren(h('b', null, filas ? `Hay ${malos} dato${malos === 1 ? '' : 's'} en otro lugar.` : 'No cuadra.'), ` ${filas ? 'Piensa quién lo sabe: ¿lo siente el enfermo o lo ve el médico?' : pista()} Te queda ${left} intento${left === 1 ? '' : 's'}.`);
        typed = ''; render(); return;
      }
      done = true; acerto = hit;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries);
      const right = filas ? '' : numerico ? `Era el día ${meta}.` : `Era: ${ops!.textos[ops!.buena]}.`;
      msg.replaceChildren(h('b', { style: { color: acerto ? GREEN : RED } }, hit ? '¡Bien observado!' : `Todavía no. ${right}`), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const k = e.key, n = Number(k);
      if (done) return;
      if (k === 'Enter') void check();
      else if (numerico) { if (/^[0-9]$/.test(k) || k === 'Backspace') key(k); else return; }
      else if (filas) {
        if (n >= 1 && n <= 3) poner(cursor, n - 1);
        else if (k === 'ArrowUp') { cursor = Math.max(0, cursor - 1); render(); } else if (k === 'ArrowDown') { cursor = Math.min(clase.length - 1, cursor + 1); render(); } else return;
      } else if (n >= 1 && n <= ops!.textos.length) { elegida = n - 1; render(); } else return;
      e.preventDefault();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)), h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}

// ---------- El diálogo (Filosofía, con Sócrates): contraejemplos, contradicciones y falacias ----------
async function dialogo(sh: Shell, def: MinigameDef, opts: MinigameOpts): Promise<boolean> {
  const list = pickChallenges({ concepts: def.concepts, topics: def.topics, maxLevel: def.level, kinds: ['dialogo'] }, opts.short ? 1 : 3);
  let ok = 0;
  for (const [i, c] of list.entries()) if (await dialogoRound(sh, c, `Diálogo ${i + 1} de ${list.length}`, opts.short ? 1 : 2)) ok++;
  sh.body.replaceChildren(h('div', { class: 'mg-score' }, `${ok} de ${list.length} diálogos resueltos`));
  return list.length > 0 && ok >= Math.ceil(list.length * 0.6);
}

function dialogoRound(sh: Shell, c: ChallengeDef, label: string, tries: number): Promise<boolean> {
  return new Promise((res) => {
    const d: DialogoDef = c.dialogo!;
    const PAP = '#efe8d6', PAP_D = '#c8bc9c', INK = '#33291e', GOLD = '#b8860b', GREEN = '#2a8a4a', RED = '#c83a2a';
    const { textos, buenas } = tarjetas(d), cuantas = buenas.length;
    let elegidas: number[] = [], left = tries, done = false;
    const box = h('div', { class: 'sek-lienzo' }), msg = h('div', { class: 'ds-msg' }), ctl = h('div', { class: 'qui-ctl' });
    const elegir = (i: number) => {
      if (done) return;
      // Con una sola respuesta, elegir otra la cambia; con varias, se marcan y se desmarcan
      if (elegidas.includes(i)) elegidas = elegidas.filter((x) => x !== i);
      else elegidas = cuantas === 1 ? [i] : [...elegidas, i].slice(-cuantas);
      audio.play('click');
      render();
    };
    const render = () => {
      const pide = d.modo === 'definicion' ? 'Elige el caso que la rompe:' : d.modo === 'contradiccion' ? `Elige las ${cuantas === 2 ? 'dos' : 'tres'} frases que no pueden ser ciertas a la vez:` : '¿Qué falla?';
      box.replaceChildren(h('div', { style: { background: PAP, color: INK, borderRadius: '8px', padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: '6px' } },
        d.quien ? h('i', { style: { fontWeight: 'bold' } }, d.quien) : null,
        d.tesis ? h('div', { style: { fontSize: '17px', fontWeight: 'bold', borderLeft: `4px solid ${GOLD}`, padding: '2px 10px' } }, d.tesis) : null,
        h('small', null, pide),
        ...textos.map((t, i) => {
          const sel = elegidas.includes(i), col = done ? (buenas.includes(i) ? GREEN : sel ? RED : PAP_D) : sel ? GOLD : PAP_D;
          const caso = done && d.modo === 'definicion' ? d.casos![i] : null;
          return h('button', { disabled: done, style: { textAlign: 'left', font: 'inherit', color: INK, background: sel ? '#f8ecc0' : '#fbf7ec', border: `2px solid ${col}`, borderRadius: '6px', padding: '7px 10px', cursor: done ? 'default' : 'pointer' }, onclick: () => elegir(i) },
            h('b', null, `${i + 1}. `), t, caso ? h('small', { style: { display: 'block', color: caso[1] === caso[2] ? '#6a5a48' : GREEN, fontWeight: 'bold' } }, `La definición dice que ${caso[1] ? 'sí' : 'no'}; en verdad, ${caso[2] ? 'sí' : 'no'}.`) : null);
        })));
      ctl.replaceChildren(h('button', { class: 'btn primary', disabled: done || elegidas.length !== cuantas, onclick: () => void check() }, 'Responder'), h('span', { class: 'ecu-chip' }, `Intentos: ${left}`));
    };
    const check = async () => {
      if (done || elegidas.length !== cuantas) return;
      const hit = acierta(d, elegidas);
      audio.play(hit ? 'good' : 'bad');
      if (!hit && --left > 0) {
        const pista = d.modo === 'definicion' ? 'Para cada caso pregunta dos cosas: ¿entra en la definición? ¿Y lo es de verdad?' : d.modo === 'contradiccion' ? 'Imagina que una es cierta y mira cuál deja de poder serlo.' : 'Pregúntate en qué se apoya la conclusión.';
        msg.replaceChildren(h('b', null, '¿Seguro? '), `${pista} Te queda ${left} intento${left === 1 ? '' : 's'}.`);
        elegidas = []; render(); return;
      }
      done = true;
      sh.setKeys(null);
      render();
      recordChallenge(c, hit && left === tries);
      msg.replaceChildren(h('b', { style: { color: hit ? GREEN : RED } }, hit ? '¡Buena pregunta!' : cuantas === 1 ? 'Todavía no: mira la marcada en verde.' : 'Todavía no: mira las marcadas en verde.'), h('div', { class: 'ch-explain' }, c.explain));
      await sh.button('Seguir');
      res(hit);
    };
    sh.setKeys((e) => {
      const n = Number(e.key);
      if (e.key === 'Enter') void check(); else if (n >= 1 && n <= textos.length) elegir(n - 1); else return;
      e.preventDefault();
    });
    sh.body.replaceChildren(h('div', { class: 'mg-score' }, label, h('span', { class: 'ch-concept' }, getConcept(c.concept).name)), h('div', { class: 'ch-prompt' }, c.prompt), box, ctl, msg);
    render();
  });
}
