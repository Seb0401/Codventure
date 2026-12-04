// Isla Python: la zona de la tecnología Python. Un campo chico con sus conceptos, retos (en Python 3), enemigos
// (errores típicos de Python) y su jefe, la Pitón 2.7: el espíritu de Python atascado en la versión vieja. Al vencerla
// queda libre y se une como espíritu de tecnología (data/tecnologias/espiritus.ts).
// Se llega desde una computadora del laboratorio de la ULS (tercer piso).
import type { AbilityDef, ChallengeDef, ConceptDef, FieldDef, MapDef, QuestDef, UnitDef } from '../../types';

export const TOPICS = [
  { id: 'py_basico', name: 'Python: lo básico' },
  { id: 'py_control', name: 'Python: control de flujo' },
  { id: 'py_datos', name: 'Python: listas, diccionarios y textos' },
  { id: 'py_funciones', name: 'Python: funciones' },
];

const c = (id: string, topic: string, name: string, summary: string, example?: string[]): ConceptDef =>
  ({ id, field: 'python', topic, name, summary, example });

const concepts: ConceptDef[] = [
  c('py_print', 'py_basico', 'print e input', 'print() muestra en pantalla; input() lee lo que escribe el usuario y siempre lo devuelve como texto (str).',
    ['nombre = input("¿Cómo te llamas? ")', 'print("Hola,", nombre)']),
  c('py_variables', 'py_basico', 'Variables y tipos', 'En Python no se declara el tipo: la variable toma el del valor. int, float, str y bool. Para cambiar de tipo: int("5"), str(19), float("2.5").',
    ['edad = 19          # int', 'nota = 15.5        # float', 'nombre = "Ada"     # str', 'edad = int("20")   # de texto a número']),
  c('py_operadores', 'py_basico', 'Operadores', '/ divide con decimales (7 / 2 da 3.5); // divide y descarta los decimales (7 // 2 da 3); % es el resto y ** la potencia.',
    ['print(7 / 2)    # 3.5', 'print(7 // 2)   # 3', 'print(7 % 2)    # 1', 'print(2 ** 3)   # 8']),
  c('py_sangria', 'py_control', 'Sangría y dos puntos', 'Python no usa llaves: los bloques se marcan con sangría (cuatro espacios). Las líneas que abren un bloque (if, for, while, def) terminan en dos puntos.',
    ['if nota >= 11:', '    print("Aprobado")', 'print("Siempre se imprime")']),
  c('py_if', 'py_control', 'if, elif y else', 'elif es «si no, si…»: se revisan en orden y solo se ejecuta el primer bloque cuya condición se cumple.',
    ['if nota >= 18:', '    print("Excelente")', 'elif nota >= 11:', '    print("Aprobado")', 'else:', '    print("A repasar")']),
  c('py_for', 'py_control', 'for y range', 'for recorre una secuencia. range(n) da 0, 1, …, n-1; range(a, b) va de a hasta b-1.',
    ['for i in range(3):', '    print(i)   # 0, 1, 2']),
  c('py_while', 'py_control', 'while', 'Repite mientras la condición sea verdadera. Algo dentro tiene que acercarla a falsa; si no, no termina.',
    ['i = 0', 'while i < 3:', '    i += 1']),
  c('py_listas', 'py_datos', 'Listas', 'Varias cosas en orden entre corchetes. Se cuenta desde 0, y con -1 se llega a la última. append() agrega al final; len() cuenta.',
    ['notas = [15, 18, 12]', 'notas.append(20)', 'print(notas[0], notas[-1], len(notas))   # 15 20 4']),
  c('py_dict', 'py_datos', 'Diccionarios', 'Pares llave: valor entre llaves. Se busca por la llave, no por la posición.',
    ['edades = {"Ada": 36, "Alan": 41}', 'print(edades["Ada"])   # 36']),
  c('py_strings', 'py_datos', 'Textos', 'Un str se puede recortar (s[0:3]), medir (len), repetir ("ja" * 3) y armar con f-strings: f"Hola, {nombre}".',
    ['s = "Python"', 'print(s[0:2])          # Py', 'print(f"{s} tiene {len(s)} letras")']),
  c('py_def', 'py_funciones', 'def y return', 'def define una función. return devuelve el resultado; sin return, la función devuelve None.',
    ['def doble(x):', '    return x * 2', 'print(doble(4))   # 8']),
  c('py_comprension', 'py_funciones', 'Listas por comprensión', 'Una forma corta de armar una lista a partir de otra: [expresión for x in secuencia].',
    ['cuadrados = [x * x for x in range(4)]', 'print(cuadrados)   # [0, 1, 4, 9]']),
];

type R = Omit<ChallengeDef, 'field'>;
const f = (r: R): ChallengeDef => ({ ...r, field: 'python' });

const challenges: ChallengeDef[] = ([
  // ----- ¿Qué imprime? (validate:py los ejecuta con python) -----
  { id: 'py_i1', concept: 'py_operadores', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['print(7 // 2)'], options: ['3', '3.5', '4', '3.0'], answer: 0, explain: '// divide y descarta los decimales.' },
  { id: 'py_i2', concept: 'py_operadores', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['print(7 / 2)'], options: ['3.5', '3', '4', '3,5'], answer: 0, explain: 'En Python 3, / siempre divide con decimales (en Python 2 daba 3).' },
  { id: 'py_i3', concept: 'py_strings', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['print("Ja" * 3)'], options: ['JaJaJa', 'Ja3', 'Ja Ja Ja', 'Error'], answer: 0, explain: 'Un texto por un número se repite.' },
  { id: 'py_i4', concept: 'py_listas', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['x = [3, 1, 2]', 'x.append(5)', 'print(len(x))'], options: ['4', '3', '5', '11'], answer: 0, explain: 'append agrega uno al final: ahora hay 4.' },
  { id: 'py_i5', concept: 'py_listas', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['notas = [15, 18, 12]', 'print(notas[-1])'], options: ['12', '15', 'Error', '18'], answer: 0, explain: 'Con -1 se llega al último elemento.' },
  { id: 'py_i6', concept: 'py_for', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['for i in range(3):', '    print(i, end=" ")'], options: ['0 1 2', '1 2 3', '0 1 2 3', '3'], answer: 0, explain: 'range(3) da 0, 1 y 2: el 3 no entra.' },
  { id: 'py_i7', concept: 'py_strings', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['s = "Python"', 'print(s[0:3])'], options: ['Pyt', 'Pyth', 'yth', 'Py'], answer: 0, explain: 's[0:3] toma las posiciones 0, 1 y 2 (el 3 no entra).' },
  { id: 'py_i8', concept: 'py_dict', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['d = {"Ada": 36, "Alan": 41}', 'print(d["Alan"])'], options: ['41', '36', 'Alan', '1'], answer: 0, explain: 'Se busca por la llave "Alan".' },
  { id: 'py_i9', concept: 'py_def', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['def f(x):', '    return x * 2', '', 'print(f(f(3)))'], options: ['12', '6', '9', '36'], answer: 0, explain: 'f(3) es 6 y f(6) es 12.' },
  { id: 'py_i10', concept: 'py_def', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['def g():', '    x = 5', '', 'print(g())'], options: ['None', '5', '(nada)', 'x'], answer: 0, explain: 'g no tiene return: devuelve None.' },
  { id: 'py_i11', concept: 'py_if', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['x = 5', 'if x > 3:', '    print("A")', 'elif x > 1:', '    print("B")', 'else:', '    print("C")'], options: ['A', 'B', 'AB', 'C'], answer: 0, explain: 'Solo se ejecuta el primer bloque que se cumple, aunque el siguiente también se cumpliría.' },
  { id: 'py_i12', concept: 'py_strings', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['nombre = "Ada"', 'print(f"Hola, {nombre}!")'], options: ['Hola, Ada!', 'Hola, {nombre}!', 'Hola, nombre!', 'f"Hola, Ada!"'], answer: 0, explain: 'En un f-string, lo que va entre llaves se reemplaza por su valor.' },
  { id: 'py_i13', concept: 'py_for', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['total = 0', 'for n in [1, 2, 3, 4]:', '    total += n', 'print(total)'], options: ['10', '4', '1234', '0'], answer: 0, explain: '1 + 2 + 3 + 4. El print está fuera del for (sin sangría): se imprime una sola vez.' },
  { id: 'py_i14', concept: 'py_operadores', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['print(2 ** 3)'], options: ['8', '6', '5', '23'], answer: 0, explain: '** es potencia: 2 al cubo.' },
  { id: 'py_i15', concept: 'py_comprension', kind: 'imprime', level: 3, prompt: '¿Qué imprime?', code: ['print([x * 2 for x in range(3)])'], options: ['[0, 2, 4]', '[2, 4, 6]', '[0, 1, 2]', '6'], answer: 0, explain: 'range(3) da 0, 1, 2 y cada uno se multiplica por 2.' },
  { id: 'py_i16', concept: 'py_while', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['i = 0', 'while i < 3:', '    i += 1', 'print(i)'], options: ['3', '2', '0', '4'], answer: 0, explain: 'Suma hasta que i < 3 deja de cumplirse: cuando i vale 3.' },
  { id: 'py_i17', concept: 'py_sangria', kind: 'imprime', level: 3, prompt: '¿Qué imprime? (fíjate en la sangría)', code: ['for i in range(2):', '    print("a", end="")', 'print("b", end="")'], options: ['aab', 'abab', 'ab', 'aabb'], answer: 0, explain: 'Solo la línea con sangría está dentro del for: "a" dos veces y "b" una.' },
  { id: 'py_i18', concept: 'py_variables', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['a = "5"', 'b = 2', 'print(int(a) + b)'], options: ['7', '52', 'Error', '"7"'], answer: 0, explain: 'int("5") convierte el texto en número.' },
  // ----- Opción múltiple y verdadero o falso -----
  { id: 'py_o1', concept: 'py_def', kind: 'opcion', level: 1, prompt: '¿Cómo se define una función en Python?', options: ['def suma(a, b):', 'function suma(a, b)', 'int suma(a, b) {', 'fun suma(a, b):'], answer: 0, explain: 'def, el nombre, los parámetros y dos puntos.' },
  { id: 'py_o2', concept: 'py_def', kind: 'opcion', level: 2, prompt: '¿Qué devuelve una función sin return?', options: ['None', '0', 'Un texto vacío', 'Da error'], answer: 0, explain: 'None es el «nada» de Python.' },
  { id: 'py_o3', concept: 'py_dict', kind: 'opcion', level: 1, prompt: '¿Qué guarda pares llave: valor?', options: ['Un diccionario', 'Una lista', 'Un str', 'Un range'], answer: 0, explain: 'Diccionario: {"llave": valor}.' },
  { id: 'py_o4', concept: 'py_print', kind: 'opcion', level: 1, prompt: '¿Cómo se lee un número entero que escribe el usuario?', options: ['n = int(input())', 'n = input(int)', 'cin >> n', 'n = read()'], answer: 0, explain: 'input() da texto; int() lo convierte en número.' },
  { id: 'py_o5', concept: 'py_if', kind: 'opcion', level: 1, prompt: '¿Cómo se escribe «si no, si…» en Python?', options: ['elif', 'else if', 'elseif', 'elsif'], answer: 0, explain: 'Python lo junta en una palabra: elif.' },
  { id: 'py_v1', concept: 'py_sangria', kind: 'vf', level: 1, prompt: 'En Python, los bloques se marcan con sangría (espacios al inicio de la línea).', answer: true, explain: 'Sin llaves: la sangría manda.' },
  { id: 'py_v2', concept: 'py_listas', kind: 'vf', level: 1, prompt: 'El primer elemento de una lista es lista[1].', answer: false, explain: 'Se cuenta desde 0: el primero es lista[0].' },
  { id: 'py_v3', concept: 'py_print', kind: 'vf', level: 2, prompt: 'input() siempre devuelve texto (str), aunque el usuario escriba un número.', answer: true, explain: 'Por eso se usa int(input()) para números.' },
  { id: 'py_v4', concept: 'py_variables', kind: 'vf', level: 1, prompt: 'En Python hay que escribir el tipo de cada variable, como int x = 5.', answer: false, explain: 'El tipo lo toma del valor: x = 5 ya es int.' },
  // ----- Ordenar -----
  { id: 'py_ord1', concept: 'py_print', kind: 'ordenar', level: 1, prompt: 'Ordena para sumar dos números que escribe el usuario.', steps: ['a = int(input())', 'b = int(input())', 'suma = a + b', 'print(suma)'], explain: 'Primero se leen, después se suman y al final se muestra.' },
  { id: 'py_ord2', concept: 'py_def', kind: 'ordenar', level: 2, prompt: 'Ordena para definir una función y usarla.', steps: ['def doble(x):', '    return x * 2', 'r = doble(4)', 'print(r)'], explain: 'La función se define antes de llamarla.' },
  // ----- Reparar (validate:py ejecuta el código ya arreglado) -----
  { id: 'py_r1', concept: 'py_sangria', kind: 'reparar', level: 1, prompt: 'Da IndentationError. ¿Qué le falta?', code: ['for i in range(3):', 'print(i)'], bug: 1, options: ['    print(i)', 'print(i);', '  print i', 'print(i):'], answer: 0, explain: 'Lo que va dentro del for lleva sangría.' },
  { id: 'py_r2', concept: 'py_if', kind: 'reparar', level: 1, prompt: 'Da SyntaxError. ¿Qué le falta al if?', code: ['x = 4', 'if x > 3', '    print("mayor")'], bug: 1, options: ['if x > 3:', 'if (x > 3)', 'if x > 3 then', 'if x > 3;'], answer: 0, explain: 'Las líneas que abren un bloque terminan en dos puntos.' },
  { id: 'py_r3', concept: 'py_print', kind: 'reparar', level: 1, prompt: 'Así se escribía en Python 2. ¿Cómo va en Python 3?', code: ['nombre = "Ada"', 'print "Hola", nombre'], bug: 1, options: ['print("Hola", nombre)', 'echo("Hola", nombre)', 'print["Hola", nombre]', 'cout << "Hola" << nombre'], answer: 0, explain: 'En Python 3, print es una función: lleva paréntesis.' },
  { id: 'py_r4', concept: 'py_variables', kind: 'reparar', level: 2, prompt: 'Da TypeError: no se puede sumar texto con número.', code: ['edad = 19', 'print("Tengo " + edad + " años")'], bug: 1, options: ['print("Tengo " + str(edad) + " años")', 'print("Tengo " + int(edad) + " años")', 'print("Tengo " - edad - " años")', 'print("Tengo " + edad + " años");'], answer: 0, explain: 'str(edad) convierte el número en texto para poder unirlo.' },
  { id: 'py_r5', concept: 'py_def', kind: 'reparar', level: 2, prompt: 'Da TypeError al sumar 1: la función devuelve None.', code: ['def cuadrado(n):', '    print(n * n)', '', 'r = cuadrado(4) + 1', 'print(r)'], bug: 1, options: ['    return n * n', '    n * n', '    return', '    print(return n * n)'], answer: 0, explain: 'print muestra, pero no devuelve. Para usar el resultado hace falta return.' },
  { id: 'py_r6', concept: 'py_variables', kind: 'reparar', level: 2, prompt: 'Debería imprimir 6.', code: ['a = "5"', 'print(a + 1)'], bug: 1, options: ['print(int(a) + 1)', 'print(a + "1")', 'print(str(a) + 1)', 'print(a + int(1))'], answer: 0, explain: 'a es texto: hay que convertirlo con int() antes de sumar.' },
  { id: 'py_r7', concept: 'py_listas', kind: 'reparar', level: 2, prompt: 'Da IndexError. Debería imprimir la última nota.', code: ['notas = [15, 18, 12]', 'print(notas[3])'], bug: 1, options: ['print(notas[2])', 'print(notas[1])', 'print(notas[len(notas)])', 'print(notas(3))'], answer: 0, explain: 'Con 3 elementos, las posiciones son 0, 1 y 2. También sirve notas[-1].' },
  { id: 'py_r8', concept: 'py_dict', kind: 'reparar', level: 2, prompt: 'Da NameError. ¿Cómo se busca la llave?', code: ['edades = {"Ada": 36}', 'print(edades[Ada])'], bug: 1, options: ['print(edades["Ada"])', 'print(edades.Ada)', 'print(edades[0])', 'print(edades(Ada))'], answer: 0, explain: 'La llave es el texto "Ada": va entre comillas.' },
  { id: 'py_r9', concept: 'py_while', kind: 'reparar', level: 3, prompt: 'Nunca termina. Debería contar 0, 1, 2.', code: ['i = 0', 'while i < 3:', '    print(i)', 'i += 1'], bug: 3, options: ['    i += 1', 'i =+ 1', 'i += 1:', '    i == i + 1'], answer: 0, explain: 'El i += 1 tiene que ir dentro del while (con sangría); afuera nunca se ejecuta.' },
  // ----- Pesca de bugs -----
  { id: 'py_p1', concept: 'py_sangria', kind: 'pesca', level: 1, prompt: 'Atrapa las líneas con error',
    code: ['print("Hola")', 'print "Hola"', 'x = 5', 'if x > 3', 'for i in range(3):', 'nombre = input()', 'def suma(a, b)', 'notas = [1, 2, 3]'],
    bugs: [1, 3, 6], why: ['En Python 3, print lleva paréntesis.', 'Al if le faltan los dos puntos.', 'Al def le faltan los dos puntos.'], explain: 'Paréntesis y dos puntos.' },
  { id: 'py_p2', concept: 'py_variables', kind: 'pesca', level: 2, prompt: 'Atrapa las líneas con error',
    code: ['x = [1, 2, 3]', 'print(x[0])', 'else if x > 1:', 'print(len(x))', 'x = "5" + 5', 'd = {"a": 1}', 'function f():', 'print(d["a"])'],
    bugs: [2, 4, 6], why: ['En Python es elif.', 'No se suma texto con número: str(5) o int("5").', 'Las funciones se definen con def.'], explain: 'Las palabras de Python y los tipos.' },
  { id: 'py_p3', concept: 'py_for', kind: 'pesca', level: 2, prompt: 'Atrapa las líneas con error',
    code: ['for i in range(5):', 'i++', 'x += 1', 'print(f"x = {x}")', 'lista = [1, 2, 3', 'if x == 3:', 'if x = 3:', 's = "hola".upper()'],
    bugs: [1, 4, 6], why: ['En Python no existe ++: se escribe i += 1.', 'Falta cerrar el corchete.', '= asigna; para comparar es ==.'], explain: 'Lo que viene de C++ y no existe en Python.' },
] satisfies R[]).map(f);

// ----- Habilidades de los enemigos -----
const abilities: AbilityDef[] = [
  { id: 'py_espacio_de_mas', name: 'Un espacio de más', field: 'python', description: 'Una línea mal sangrada que corta como látigo.', element: 'caos', kind: 'attack', shape: 'line', range: 3, power: 5, cost: 1, cooldown: 1, fx: 'beam', color: '#9ad04a' },
  { id: 'py_none', name: "'NoneType' no tiene eso", field: 'python', description: 'Pide algo a la nada… y la nada contesta con un golpe.', element: 'caos', kind: 'attack', shape: 'single', range: 4, power: 5, cost: 1, cooldown: 2, fx: 'bolt', color: '#c8c8d8' },
  { id: 'py_llave_perdida', name: 'KeyError', field: 'python', description: 'Busca una llave que no está y patalea alrededor.', element: 'caos', kind: 'attack', shape: 'around', range: 0, area: 1, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#d8a03a' },
  { id: 'py2_print', name: 'print "sin paréntesis"', field: 'python', description: 'Imprime a la antigua: el texto cae por todas partes.', element: 'caos', kind: 'attack', shape: 'area', range: 4, area: 1, power: 7, cost: 2, cooldown: 2, fx: 'blast', color: '#c8a030' },
  { id: 'py2_division', name: '7 / 2 = 3', field: 'python', description: 'Una división que corta los decimales… y lo que se ponga enfrente.', element: 'caos', kind: 'attack', shape: 'line', range: 4, power: 8, cost: 2, cooldown: 2, fx: 'beam', color: '#ff5d3b', status: [{ id: 'aturdido', turns: 1, chance: 0.25 }] },
];

// ----- Unidades -----
const units: UnitDef[] = [
  {
    id: 'pip', name: 'Pip', title: 'El que instala todo', field: 'python',
    model: { skin: '#e8b890', body: '#3776ab', legs: '#2a3a5a', accent: '#ffd43b', hair: { style: 'messy', color: '#3a2a1a' }, top: 'jacket', build: 'slim', accessories: ['glasses', 'backpack'], accessoryColor: '#ffd43b', mouth: 'grin', gear: { main: { shape: 'laptop', color: '#3776ab' } } },
    stats: { hp: 30, atk: 3, def: 2, mov: 3, spd: 5, energy: 4 }, element: 'ingenio', abilities: ['py_none'], kind: 'veloz',
    bio: 'Vive en la isla y lleva una mochila llena de paquetes. Si te falta algo, «pip install» y listo. Casi siempre.',
  },
  {
    id: 'indentation_error', name: 'IndentationError', title: 'Culebrita mal sangrada', field: 'python',
    model: { shape: 'serpent', skin: '#c8e080', body: '#6a9a3a', accent: '#e8e050', eyes: '#ff3b3b', scale: 0.5 },
    stats: { hp: 18, atk: 6, def: 2, mov: 3, spd: 6, energy: 4 }, growth: { hp: 3, atk: 1, def: 0.5 },
    element: 'caos', resist: { logica: 1.5, caos: 0.5 }, abilities: ['py_espacio_de_mas'], kind: 'comun',
    xp: 13, coins: 4, drops: [{ item: 'galleta', chance: 0.3 }],
    bio: 'Le sobra un espacio. O le falta. Se enreda sola.',
    lesson: 'En Python la sangría es parte del código: todas las líneas de un bloque llevan los mismos espacios (cuatro por nivel). Mezclar espacios o sangrar de más da IndentationError.',
  },
  {
    id: 'none_type', name: 'NoneType', title: 'La nada con forma', field: 'python',
    model: { shape: 'monster', monster: 'fantasma_null', skin: '#c8d8f0', body: '#3776ab', eyes: '#ffd43b' },
    stats: { hp: 14, atk: 7, def: 1, mov: 4, spd: 8, energy: 4 }, growth: { hp: 2, atk: 1.2 },
    element: 'caos', resist: { logica: 1.5, fisico: 0.8 }, abilities: ['py_none'], kind: 'tirador',
    xp: 14, coins: 5, drops: [{ item: 'cafe', chance: 0.3 }],
    bio: 'Es lo que devuelve una función que se olvidó del return.',
    lesson: 'None es «nada». Una función sin return devuelve None; si después le pides algo (sumarle, recorrerlo), Python reclama: \'NoneType\' object…',
  },
  {
    id: 'key_error', name: 'KeyError', title: 'Busca una llave que no existe', field: 'python',
    model: { shape: 'monster', monster: 'bicho', skin: '#f0d088', body: '#d8a03a', accent: '#6a4a1a' },
    stats: { hp: 22, atk: 6, def: 3, mov: 3, spd: 5, energy: 4 }, growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { logica: 1.4, caos: 0.5 }, abilities: ['py_llave_perdida'], kind: 'comun',
    xp: 15, coins: 5, drops: [{ item: 'galleta', chance: 0.3 }],
    bio: 'Revuelve el diccionario buscando una llave con otro nombre. «Ada» no es «ada».',
    lesson: 'Pedir d["llave"] cuando la llave no está da KeyError. Las llaves distinguen mayúsculas. d.get("llave") devuelve None en vez de fallar.',
  },
  {
    id: 'piton_27', name: 'La Pitón 2.7', title: 'El espíritu de Python, atascado en la versión vieja', field: 'python',
    model: { shape: 'serpent', skin: '#b8b8a8', body: '#5a5a6a', accent: '#c8a030', eyes: '#ff5d3b', aura: '#c8a030', scale: 1.5 },
    stats: { hp: 84, atk: 8, def: 3, mov: 3, spd: 6, energy: 8 }, growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { logica: 1.4, caos: 0.4 }, abilities: ['py2_print', 'py2_division'],
    special: { name: 'from __past__ import todo', shout: '¡Lo viejo funciona! ¡No me actualicen!', color: '#c8a030', every: 10, steps: [
      { kind: 'ring', count: 8, power: 4, waves: 3, gap: 0.6 }, { kind: 'zones', at: 1.4, pattern: 'lineas', power: 5 }] },
    boss: true, xp: 90, coins: 45, kind: 'jefe',
    phases: [
      { atHp: 0.5, name: 'Fin del soporte', text: 'Python 2 dejó de recibir arreglos en 2020. La Pitón se retuerce: ¡arregla su código para actualizarla!', minijuego: 'reparar',
        arena: { sky: '#1a2a3a', fog: '#203448', light: '#ffd43b' }, haste: 1.15, model: { body: '#3776ab', aura: '#ffd43b' } },
    ],
    exam: ['py_print', 'py_operadores', 'py_sangria'],
    bio: 'El espíritu de Python, que se quedó en la versión 2.7: print sin paréntesis y divisiones que cortan los decimales. Python 2 dejó de tener soporte el 1 de enero de 2020.',
    lesson: 'Python 3 cambió cosas que rompían el código viejo: print pasó a ser una función con paréntesis, / divide con decimales y // corta. Actualizar duele, pero deja todo más claro.',
  },
];

// Isla ovalada: muelle al sur, sendero por la selva, aldea (oeste), ruinas (noroeste), arboleda (este) y el templo arriba
const ROWS = [
  '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~~ssssssssss~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~s##############s~~~~~~~~~~~~',
  '~~~~~~~~~~sss#ffffffffffff#sss~~~~~~~~~~',
  '~~~~~~~~ssssT#ffffffffffff#.ssss~~~~~~~~',
  '~~~~~~~sssT,,#ffffffffffff#X..sss~~~~~~~',
  '~~~~~~sssTTX.#ffffffffffff#....sss~~~~~~',
  '~~~~~ss,T..,.#ffffffffffff#.X,,.,ss~~~~~',
  '~~~~sss...T..#ffffffffffff#,T.T..sss~~~~',
  '~~~~ss,.T.T.T######ff######,..T.TTss~~~~',
  '~~~ssTTT,T..TTT,....pp,.T...T..T...ss~~~',
  '~~~ss.,,..,,.,TT..,,pp.,,...TT.TT.Tss~~~',
  '~~ss.X,,,XT,T.,...T..pppp,...,...,.Tss~~',
  '~~ss.,,,,,,,,,.T.TT.....pp..TTTTT,..ss~~',
  '~~ss,,,,,,,T,,.X.TT,.T.,pp.T..T.....ss~~',
  '~~sT,,,,,,....T,TT..T,..pp...,,,.T.,.s~~',
  '~~s.,X,,,X,...,T..T..T.,pp..,,,,,,.TTs~~',
  '~~s,XT,,..,..,.TT......ppp,,,,,,,,,.,s~~',
  '~~s.T,TT..,,,..,.,pppppp.,.,,,,,,,T.Ts~~',
  '~~ssT....T,....pppp,..,...,,,,,,,,..ss~~',
  '~~ss,.T...T.pppp....T.,..T,.,,,,,.,.ss~~',
  '~~ss,TT.,,,,pp.,..T...,....X.,,,.,..ss~~',
  '~~~ssT.,,,,,pp..TT..T.T.,TT,,.T,.TTss~~~',
  '~~~ssT,,,,,,pp..,.T.,.T..X,.,T.,TT,ss~~~',
  '~~~~ss,,,,,,pppp.,,.....XT.,,,....ss~~~~',
  '~~~~sss,,,,,,..pppp....T.X,,,,,X.sss~~~~',
  '~~~~~sww,,,,..,...pppp..,.,,,,,..ss~~~~~',
  '~~~~~~wss,,.T.T.T...pp,.TT,,,,,sss~~~~~~',
  '~~~~~~~sss...T.XXT.bbp,.X..,,,sss~~~~~~~',
  '~~~~~~~~ssss...,,T.bbp.T..TTssss~~~~~~~~',
  '~~~~~~~~~~ssss...T.bb,,,.,ssss~~~~~~~~~~',
  '~~~~~~~~~~~~sssssssbbsssssss~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~~ssssbbssss~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~~~~~~bb~~~~~~~~~~~~~~~~~~~',
];

const isla: MapDef = {
  id: 'isla', name: 'Isla Python', rows: ROWS, spawn: [20, 29],
  theme: {
    sky: '#bfe4ff', fog: '#d8eef8', fogDensity: 0.012, ambient: '#5a7a6a', sun: '#fff4d0',
    tiles: { '.': '#5aa84a', ',': '#6abf5a', s: '#f0dc9a', p: '#d8c08a', b: '#8a6a4a', f: '#e8d8a0', '#': '#3776ab', X: '#8a8278', w: '#5fb6e8', '~': '#2f8fd8' },
    props: { tree: '#3a8a3a', trunk: '#6a4a2a', rock: '#8a8278', building: '#3776ab', roof: '#ffd43b' },
  },
  places: [
    { id: 'muelle', name: 'El muelle', text: 'La pantalla te dejó aquí. Huele a mar y a código nuevo.', x: 20, z: 30, r: 3 },
    { id: 'aldea_pip', name: 'Aldea de los paquetes', text: 'Cajas por todas partes. Cada una dice «pip install» algo.', x: 9, z: 24, r: 4 },
    { id: 'ruinas_zen', name: 'Ruinas del Zen', text: 'Columnas con frases grabadas.', x: 7, z: 14, r: 4 },
    { id: 'arboleda', name: 'La arboleda de los None', text: 'Aquí las cosas no devuelven nada.', x: 30, z: 18, r: 4 },
    { id: 'templo', name: 'Templo del Zen de Python', text: 'Adentro, algo grande se enrosca y murmura en Python 2.', x: 19, z: 6, r: 5 },
  ],
  entities: [
    { kind: 'exit', id: 'volver_uls', x: 19, z: 32, field: 'programacion', zone: 'aulas_p3', to: [50, 15], label: 'Volver al laboratorio de la ULS' },
    {
      kind: 'npc', id: 'npc_pip', x: 9, z: 24, unit: 'pip', facing: 0,
      talks: [
        { if: { notFlag: 'pip_hablo' }, lines: [
          { who: 'pip', text: '¡Llegó alguien por la pantalla! Bienvenido a la Isla Python. Yo soy Pip: si te falta algo, lo instalo.' },
          { who: 'pip', text: 'Aquí todo se escribe en Python. Sin llaves, sin punto y coma: los bloques se marcan con espacios. Raro, ¿no? Te acostumbras.' },
          { who: 'pip', text: 'El problema es el templo de arriba. El espíritu de Python se quedó atascado en la versión 2.7 y desde entonces los errores andan sueltos.' },
          { who: 'pip', text: 'Prueba la terminal del camino y lee las columnas de las ruinas. Cuando entiendas cómo piensa Python, sube al templo.' },
        ], actions: [{ flag: 'pip_hablo' }, { codex: 'concepto:py_sangria' }] },
        { if: { notFlag: 'python_libre' }, lines: [{ who: 'pip', text: '¿Practicamos? Te paso preguntas rápidas de Python. Si me ganas, te instalo un premio.' }],
          choices: [
            { text: 'Duelo de Python', actions: [{ minijuego: { tipo: 'duelo', rival: 'pip', skill: 0.45, title: 'Duelo con Pip' }, onWin: [{ coins: 15 }, { toast: 'pip install premio: +15' }] }] },
            { text: 'Ahora no' },
          ] },
        { lines: [{ who: 'pip', text: '¡Python 3 por fin! Ahora hay que practicar: cada reto de Python que aciertes hace crecer su maestría.' }],
          choices: [
            { text: 'Duelo de Python', actions: [{ minijuego: { tipo: 'duelo', rival: 'pip', skill: 0.6, title: 'Duelo con Pip' }, onWin: [{ coins: 10 }] }] },
            { text: 'Pesca de bugs', actions: [{ minijuego: { tipo: 'pesca', rival: 'pip', title: 'Bugs en la orilla' }, onWin: [{ coins: 10 }] }] },
            { text: 'Ahora no' },
          ] },
      ],
    },
    { kind: 'sign', id: 'terminal_python', x: 11, z: 20, model: 'terminal',
      talks: [
        { if: { notFlag: 'py_terminal' }, lines: [{ who: 'narrador', text: '>>> La terminal de Python parpadea. «Responde para abrir el templo.»' }],
          actions: [{ reto: { topics: ['py_basico'], count: 3, pass: 2, title: 'La terminal de Python' },
            onPass: [{ flag: 'py_terminal' }, { coins: 15 }, { toast: '>>> Acceso concedido: el templo se abrió' }], onFail: [{ toast: '>>> SyntaxError. Inténtalo de nuevo.' }] }] },
        { lines: [{ who: 'narrador', text: '>>> print("Ya pasaste por aquí")' }], actions: [{ heal: true }] },
      ] },
    { kind: 'sign', id: 'zen_columnas', x: 7, z: 14, model: 'sign',
      talks: [{ lines: [
        { who: 'narrador', text: 'Grabado en la columna, en Python: import this. Debajo, frases sueltas:' },
        { who: 'narrador', text: '«Lo bonito es mejor que lo feo. Lo explícito, mejor que lo implícito. Lo simple, mejor que lo complicado.»' },
        { who: 'narrador', text: '«La legibilidad cuenta. Y debería haber una, y preferiblemente solo una, forma obvia de hacerlo.»' },
      ], actions: [{ codex: 'concepto:py_variables' }] }] },
    { kind: 'sign', id: 'zen_templo', x: 15, z: 3, model: 'sign',
      talks: [{ lines: [{ who: 'narrador', text: '«Los errores nunca deberían pasar en silencio.» Alguien rayó abajo, con letra de Python 2: «salvo los míos».' }] }] },
    { kind: 'chest', id: 'cofre_ruinas', x: 6, z: 13, items: [{ id: 'galleta', qty: 2 }], coins: 20 },
    { kind: 'chest', id: 'cofre_arboleda', x: 28, z: 26, items: [{ id: 'cafe', qty: 1 }], coins: 15, hidden: true },
    { kind: 'enemy', id: 'py_culebritas', x: 14, z: 22, group: ['indentation_error', 'indentation_error'], level: 2, spread: 2 },
    { kind: 'enemy', id: 'py_nones', x: 30, z: 18, group: ['none_type', 'none_type'], level: 2, spread: 2 },
    { kind: 'enemy', id: 'py_llaves', x: 23, z: 13, group: ['key_error', 'indentation_error'], level: 3, spread: 2 },
    {
      kind: 'enemy', id: 'jefe_piton', x: 19, z: 4, group: ['piton_27'], level: 4, boss: true, if: { flag: 'py_terminal' },
      intro: [
        { who: 'piton_27', text: 'print "¿Quién anda ahí?"… ¿Por qué nadie entiende mis prints? ¡Funcionaban perfecto en 2008!' },
        { who: 'narrador', text: 'Es el espíritu de Python, atascado en la versión 2.7. Véncelo y actualízalo para liberarlo.' },
      ],
      onWin: [{ flag: 'python_libre' }, { celebre: 'python' }, { fichas: 2 }, { codex: 'concepto:py_print' }],
    },
    { kind: 'sign', id: 'templo_cerrado', x: 20, z: 10, model: 'oculto', if: { notFlag: 'py_terminal' },
      talks: [{ lines: [{ who: 'narrador', text: 'La puerta del templo no se abre. Una inscripción: «Primero, la terminal del camino».' }] }] },
    {
      kind: 'npc', id: 'python_libre', x: 20, z: 6, unit: 'c_python', facing: 0, if: { flag: 'python_libre' },
      talks: [{ lines: [
        { who: 'c_python', text: 'Gracias. Ya hablo Python 3. Te enseño lo que sé: empieza con print("Hola") y no le temas a los espacios.' },
        { who: 'narrador', text: 'Python se une a ti como espíritu de tecnología. Llévalo contigo desde el menú, en «Célebres» → «Tecnologías». Su maestría sube peleando juntos y acertando retos de Python.' },
      ] }],
    },
  ],
};

const quests: QuestDef[] = [{
  id: 'isla_python', name: 'La serpiente atascada', startIf: { flag: 'zona:isla' },
  steps: [
    { text: 'Habla con Pip en la aldea', done: { flag: 'pip_hablo' }, target: 'npc_pip', zone: 'isla' },
    { text: 'Aprueba la terminal de Python', done: { flag: 'py_terminal' }, target: 'terminal_python', zone: 'isla' },
    { text: 'Libera al espíritu de Python en el templo', done: { flag: 'python_libre' }, target: 'jefe_piton', zone: 'isla' },
  ],
  reward: [{ fichas: 1 }, { coins: 30 }],
}];

export const PYTHON: FieldDef = {
  id: 'python', name: 'Isla Python', subtitle: 'Tecnología: Python', color: '#3776ab',
  ui: { accent: '#3776ab', accent2: '#ffd43b' },
  energyName: 'Concentración', coinName: 'Créditos', lang: 'python', tech: 'python',
  units, abilities, items: [], maps: [isla], concepts, challenges, topics: TOPICS, quests,
};
