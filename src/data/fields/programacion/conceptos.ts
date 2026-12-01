// Conceptos de Fundamentos de programación (C++). Temario típico de un primer curso; se ajusta al sílabo real.
import type { ConceptDef } from '../../types';

export const TOPICS = [
  { id: 'algoritmos', name: 'Algoritmos' },
  { id: 'variables', name: 'Variables y tipos' },
  { id: 'operadores', name: 'Operadores' },
  { id: 'condicionales', name: 'Condicionales' },
  { id: 'bucles', name: 'Bucles' },
  { id: 'funciones', name: 'Funciones' },
  { id: 'arreglos', name: 'Arreglos' },
  { id: 'recursion', name: 'Recursión' },
];

const c = (id: string, topic: string, name: string, summary: string, example?: string[], ability?: string): ConceptDef =>
  ({ id, field: 'programacion', topic, name, summary, example, ability });

export const CONCEPTS: ConceptDef[] = [
  c('algoritmo', 'algoritmos', 'Algoritmo', 'Una lista finita de pasos claros que resuelve un problema. La palabra viene de Al-Juarismi, un matemático de Bagdad.',
    ['1. Leer dos números', '2. Sumarlos', '3. Mostrar el resultado']),
  c('secuencia', 'algoritmos', 'Secuencia', 'Las instrucciones se ejecutan una tras otra, de arriba hacia abajo. El orden importa: cambiarlo cambia el resultado.',
    ['int a = 2;', 'a = a * 3;   // a vale 6', 'a = a + 1;   // a vale 7'], 'secuencia'),
  c('variable', 'variables', 'Variable', 'Una caja con nombre que guarda un valor. Se puede leer y cambiar mientras el programa corre.',
    ['int vidas = 3;', 'vidas = vidas - 1;', 'cout << vidas;   // 2']),
  c('tipo_dato', 'variables', 'Tipos de dato', 'Cada variable tiene un tipo que dice qué guarda: int (enteros), double (decimales), char (un carácter), bool (verdadero o falso), string (texto).',
    ['int edad = 19;', 'double nota = 15.5;', "char letra = 'A';", 'bool aprobado = true;', 'string nombre = "Ada";']),
  c('aritmeticos', 'operadores', 'Operadores aritméticos', '+, -, *, / y % (resto). Entre enteros, / descarta los decimales: 7 / 2 da 3. Primero se hacen * / %, después + -.',
    ['cout << 7 / 2;    // 3', 'cout << 7 % 2;    // 1', 'cout << 7.0 / 2;  // 3.5']),
  c('logicos', 'operadores', 'Operadores lógicos', '&& (y), || (o) y ! (no) combinan condiciones. && pide que las dos se cumplan; || que al menos una.',
    ['bool puede = edad >= 18 && tieneDni;', 'bool libre = esSabado || esDomingo;']),
  c('condicional', 'condicionales', 'Condicional', 'if ejecuta un bloque solo si la condición es verdadera; else, si es falsa. else if prueba otra condición.',
    ['if (nota >= 11) cout << "Aprobado";', 'else cout << "Desaprobado";']),
  c('switch', 'condicionales', 'switch', 'Elige un caso según el valor de una variable. Sin break, la ejecución sigue con el caso siguiente.',
    ['switch (opcion) {', '  case 1: cout << "Jugar"; break;', '  case 2: cout << "Salir"; break;', '  default: cout << "?";', '}']),
  c('bucle_for', 'bucles', 'Bucle for', 'Repite un bloque un número conocido de veces: for (inicio; condición; paso).',
    ['for (int i = 0; i < 3; i++)', '  cout << i;   // 012']),
  c('bucle_while', 'bucles', 'Bucle while', 'Repite mientras la condición sea verdadera. do-while ejecuta al menos una vez y pregunta al final.',
    ['int n = 8;', 'while (n > 1) n = n / 2;']),
  c('bucle_infinito', 'bucles', 'Bucle infinito', 'Un bucle cuya condición nunca se vuelve falsa: el programa se queda atrapado. Algo dentro del bucle tiene que acercar la salida.',
    ['int i = 0;', 'while (i < 5) {', '  cout << i;', '  // falta i++: nunca termina', '}']),
  c('funcion', 'funciones', 'Función', 'Un bloque con nombre que recibe datos (parámetros), hace algo y puede devolver un valor con return. Se escribe una vez y se llama muchas.',
    ['int doble(int x) {', '  return x * 2;', '}', 'cout << doble(5);   // 10']),
  c('parametros', 'funciones', 'Paso por valor y por referencia', 'Por valor (int a) la función recibe una copia: cambiarla no cambia la original. Por referencia (int &a) trabaja sobre la original.',
    ['void sube(int &a) { a++; }', 'int n = 1;', 'sube(n);   // n vale 2']),
  c('arreglo', 'arreglos', 'Arreglo', 'Varias variables del mismo tipo, una al lado de otra, a las que se llega por posición. La primera posición es 0.',
    ['int v[3] = {4, 7, 9};', 'cout << v[0];   // 4', 'cout << v[2];   // 9']),
  c('recursion', 'recursion', 'Recursión', 'Una función que se llama a sí misma con un problema más pequeño, hasta llegar a un caso base que se resuelve directo.',
    ['int fact(int n) {', '  if (n == 0) return 1;   // caso base', '  return n * fact(n - 1);', '}']),
];
