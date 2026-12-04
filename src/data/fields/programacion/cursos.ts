// Cursos de carrera de los ciclos 2 a 6 (malla.ts), en los pisos 4.º a 9.º del pabellón de aulas.
// Cada curso es una clase (lección y retos con su profe) y un examen final: el profe pelea como jefe y, al aprobar,
// enseña el ataque firma de su curso. Profes con APODOS PROVISIONALES (inventados): se cambian cuando lleguen los reales.
// Lenguaje de Programación I usa los conceptos de C++ que ya están (punteros, structs, archivos); Lenguaje de
// Programación II, los de Java (el Café de Java).
import type { AbilityDef, ChallengeDef, ConceptDef, DialogueLine, EntityDef, MapDef, MinigameKind, QuestDef, Talk, UnitDef } from '../../types';
import { upper } from './uls';

// ----- Conceptos -----

export const CURSO_TOPICS = [
  { id: 'ing_software', name: 'Ingeniería de software' },
  { id: 'diseno', name: 'Diseño de software' },
  { id: 'discreta', name: 'Matemática discreta y lógica' },
  { id: 'informatica', name: 'Informática' },
  { id: 'estructuras_datos', name: 'Estructuras de datos' },
  { id: 'algoritmos_ada', name: 'Análisis de algoritmos' },
  { id: 'teoria_comp', name: 'Teoría de la computación' },
  { id: 'so', name: 'Sistemas operativos' },
  { id: 'bd', name: 'Bases de datos' },
  { id: 'metodos', name: 'Métodos de software' },
  { id: 'compiladores', name: 'Compiladores' },
  { id: 'req_formales', name: 'Requisitos y métodos formales' },
  { id: 'redes', name: 'Redes y comunicación de datos' },
  { id: 'bd2', name: 'Bases de datos avanzadas' },
  { id: 'procesos_sw', name: 'Mejora de procesos de software' },
  { id: 'arquitectura', name: 'Arquitectura de software' },
];

const c = (id: string, topic: string, name: string, summary: string, example?: string[]): ConceptDef =>
  ({ id, field: 'programacion', topic, name, summary, example });

export const CURSO_CONCEPTS: ConceptDef[] = [
  // Introducción a la Ingeniería de Software
  c('ciclo_vida', 'ing_software', 'Ciclo de vida del software', 'Las etapas por las que pasa un programa: requisitos, diseño, implementación, pruebas, despliegue y mantenimiento. Programar es solo una de ellas.',
    ['1. Requisitos: ¿qué necesita el cliente?', '2. Diseño: ¿cómo lo vamos a hacer?', '3. Implementación: el código', '4. Pruebas', '5. Despliegue', '6. Mantenimiento']),
  c('requisitos', 'ing_software', 'Requisitos', 'Lo que el sistema debe hacer (funcionales: «el usuario puede reservar una sala») y cómo debe ser (no funcionales: rápido, seguro, fácil de usar).',
    ['Funcional: el alumno ve sus notas.', 'No funcional: la página carga en menos de 2 segundos.']),
  c('cascada', 'ing_software', 'Modelo en cascada', 'Las etapas van una detrás de otra, como agua que cae: no se empieza una sin terminar la anterior. Ordenado, pero cuesta volver atrás si el cliente cambia de idea.'),
  c('agil', 'ing_software', 'Métodos ágiles (Scrum)', 'Se trabaja en ciclos cortos (sprints) que entregan algo que funciona. En Scrum hay un dueño del producto, una lista de pendientes (backlog) y una reunión diaria corta (daily).',
    ['Sprint: 2 semanas', 'Daily: 15 minutos, de pie', 'Al final: revisión con el cliente']),
  c('pruebas_sw', 'ing_software', 'Pruebas de software', 'Comprobar que el programa hace lo que debe. Las unitarias prueban una pieza sola; las de integración, piezas juntas; las de aceptación, que el cliente esté conforme.'),
  c('mantenimiento', 'ing_software', 'Mantenimiento', 'El software no se termina al entregarlo: se corrigen errores (correctivo), se adapta a cambios (adaptativo) y se mejora (perfectivo). Suele ser la etapa más larga.'),
  // Fundamentos de Diseño de Software
  c('uml_clases', 'diseno', 'Diagrama de clases (UML)', 'Una caja por clase con tres partes: nombre, atributos y métodos. «-» es privado, «+» público y «#» protegido.',
    ['┌──────────────┐', '│ Alumno       │', '├──────────────┤', '│ - nombre     │', '├──────────────┤', '│ + estudiar() │', '└──────────────┘']),
  c('casos_uso', 'diseno', 'Casos de uso', 'Muestran qué puede hacer cada actor (una persona u otro sistema) con el sistema: el actor es un muñequito y cada caso de uso, un óvalo con un verbo.',
    ['Actor: Alumno', 'Casos de uso: Ver notas, Matricularse']),
  c('relaciones_uml', 'diseno', 'Relaciones entre clases', 'Asociación (una línea: se conocen), agregación (rombo vacío: el todo tiene partes que viven solas), composición (rombo lleno: las partes mueren con el todo) y herencia (flecha con triángulo).'),
  c('cohesion_acoplamiento', 'diseno', 'Cohesión y acoplamiento', 'Una buena clase tiene alta cohesión (todo lo suyo trata de una misma cosa) y bajo acoplamiento (depende poco de las demás). Así un cambio no rompe todo.'),
  c('responsabilidad_unica', 'diseno', 'Responsabilidad única', 'Cada clase debería tener una sola razón para cambiar: una sola responsabilidad. Es la «S» de los principios SOLID.'),
  c('patron_diseno', 'diseno', 'Patrones de diseño', 'Soluciones probadas a problemas que se repiten, con nombre propio: Singleton (una sola instancia), Fábrica (crea objetos sin decir su clase exacta), Observador (avisa a todos los interesados cuando algo cambia).'),
  // Matemática Discreta y lógica computacional
  c('proposicion', 'discreta', 'Proposición', 'Una frase que es verdadera o falsa, sin término medio. «Arequipa está en Perú» es una proposición; «¿Qué hora es?» no lo es.'),
  c('conectivos', 'discreta', 'Conectivos lógicos', 'Unen proposiciones: ∧ (y: verdadero si las dos lo son), ∨ (o: verdadero si alguna lo es) y ¬ (no: invierte el valor). En C++ son &&, || y !.',
    ['p ∧ q   →  p && q', 'p ∨ q   →  p || q', '¬p      →  !p']),
  c('implicacion', 'discreta', 'Implicación', '«Si p, entonces q» (p → q) solo es falsa cuando p es verdadera y q falsa. Equivale a su contrarrecíproco: ¬q → ¬p.',
    ['p | q | p → q', 'V | V |   V', 'V | F |   F', 'F | V |   V', 'F | F |   V']),
  c('tabla_verdad', 'discreta', 'Tabla de verdad', 'Lista todas las combinaciones de valores de las variables y el resultado de la fórmula. Con n variables hay 2ⁿ filas. Si siempre sale V, es una tautología.'),
  c('conjuntos', 'discreta', 'Conjuntos', 'Una colección de elementos sin repetir. Unión (A ∪ B: los de cualquiera), intersección (A ∩ B: los de ambos) y diferencia (A − B: los de A que no están en B).',
    ['A = {1, 2, 3}, B = {2, 3, 4}', 'A ∪ B = {1, 2, 3, 4}', 'A ∩ B = {2, 3}', 'A − B = {1}']),
  c('bases_numericas', 'discreta', 'Bases numéricas', 'Un número se puede escribir en base 10 (decimal), 2 (binario) o 16 (hexadecimal). En binario cada posición vale el doble que la de su derecha.',
    ['1011₂ = 8 + 0 + 2 + 1 = 11', 'FF₁₆ = 255']),
  // Informática
  c('hardware', 'informatica', 'Hardware', 'Las partes físicas: el procesador (CPU) hace los cálculos, la memoria RAM guarda lo que se está usando (y se borra al apagar) y el disco guarda los archivos para siempre.'),
  c('sistema_operativo', 'informatica', 'Sistema operativo', 'El programa que administra la computadora: reparte el procesador y la memoria entre los programas, maneja los archivos y los dispositivos. Windows, Linux, macOS, Android.'),
  c('unidades_info', 'informatica', 'Unidades de información', 'Un bit es un 0 o un 1; un byte son 8 bits. Después vienen el kilobyte (KB), megabyte (MB), gigabyte (GB) y terabyte (TB), cada uno unas mil veces el anterior.'),
  c('rutas_archivos', 'informatica', 'Archivos y rutas', 'Los archivos viven en carpetas, una dentro de otra. La ruta dice dónde está: absoluta desde la raíz (C:\\Users\\ana\\tarea.docx) o relativa desde donde estás (..\\fotos). La extensión dice qué tipo es.'),
  c('redes_basico', 'informatica', 'Redes e internet', 'Cada equipo en una red tiene una dirección IP. El router conecta tu red con internet, y el DNS traduce nombres (ulasalle.edu.pe) a direcciones IP.'),
  // Estructura de Datos
  c('pila', 'estructuras_datos', 'Pila', 'Se mete y se saca por el mismo lado, como una pila de platos: el último en entrar es el primero en salir (LIFO). push mete, pop saca y top mira el de arriba.',
    ['push(3); push(7);', 'pop();   // sale 7', 'top();   // 3']),
  c('cola', 'estructuras_datos', 'Cola', 'Se mete por el final y se saca por el frente, como la cola del banco: el primero en llegar es el primero en salir (FIFO). Una bicola deja meter y sacar por los dos lados.',
    ['encolar(Ana); encolar(Beto);', 'desencolar();   // sale Ana']),
  c('lista_enlazada', 'estructuras_datos', 'Lista enlazada', 'Una cadena de nodos: cada uno guarda un dato y un puntero al siguiente. Insertar en medio es barato (se cambian dos punteros), pero llegar al elemento n obliga a recorrer desde el inicio.',
    ['struct Nodo { int dato; Nodo* sig; };', '[3] -> [7] -> [1] -> nullptr']),
  c('arbol_binario', 'estructuras_datos', 'Árbol binario de búsqueda', 'Cada nodo tiene hasta dos hijos: a la izquierda los menores y a la derecha los mayores. Así se busca descartando una mitad en cada paso.',
    ['      8', '    /   \\', '   3     10', '  / \\      \\', ' 1   6      14']),
  c('tabla_hash', 'estructuras_datos', 'Tabla hash', 'Una función hash convierte la clave en una posición del arreglo, así se encuentra casi al instante. Si dos claves caen en la misma posición hay una colisión, y se resuelve (por ejemplo, con una lista en esa casilla).',
    ['hash("ana") % 10  ->  4', 'tabla[4] = "ana"']),
  c('cola_prioridad', 'estructuras_datos', 'Cola de prioridad', 'Sale primero el más importante (por ejemplo, el de número menor), no el que llegó primero. Como en emergencias de un hospital. Se suele hacer con un montículo (heap).'),
  // Análisis y Diseño de Algoritmos
  c('big_o', 'algoritmos_ada', 'Notación O grande', 'Mide cómo crece el trabajo de un algoritmo cuando crecen los datos, sin importar la computadora: O(1) constante, O(log n), O(n) lineal, O(n log n), O(n²) cuadrático.',
    ['for i en 0..n:            // O(n)', 'for i en 0..n:', '    for j en 0..n:        // O(n²)']),
  c('busqueda_binaria', 'algoritmos_ada', 'Búsqueda binaria', 'En un arreglo ORDENADO, mira el del medio y descarta la mitad donde no puede estar. Con un millón de datos bastan unos 20 pasos: O(log n).'),
  c('divide_venceras', 'algoritmos_ada', 'Divide y vencerás', 'Parte el problema en pedazos más chicos, resuelve cada uno (a veces con recursión) y junta las respuestas. Merge sort parte el arreglo en mitades, las ordena y las mezcla.'),
  c('algoritmo_voraz', 'algoritmos_ada', 'Algoritmo voraz', 'En cada paso elige lo que parece mejor en ese momento, sin mirar atrás. Es rápido, pero no siempre da la mejor respuesta.',
    ['Dar 30 de vuelto con monedas de 25, 10 y 1:', 'voraz: 25 + 1+1+1+1+1 (6 monedas)', 'mejor: 10 + 10 + 10 (3 monedas)']),
  c('prog_dinamica', 'algoritmos_ada', 'Programación dinámica', 'Si un problema repite los mismos subproblemas, se guarda cada respuesta la primera vez y después solo se consulta. Fibonacci pasa de exponencial a lineal.',
    ['memo[0] = 0; memo[1] = 1;', 'memo[n] = memo[n-1] + memo[n-2];']),
  c('ordenamiento_eficiente', 'algoritmos_ada', 'Ordenamientos eficientes', 'Burbuja e inserción hacen O(n²) comparaciones; merge sort y quick sort, O(n log n). Con un millón de datos, la diferencia es de horas a un segundo.'),
  // Teoría de la Computación
  c('alfabeto_cadena', 'teoria_comp', 'Alfabeto, cadena y lenguaje', 'Un alfabeto (Σ) es un conjunto de símbolos; una cadena, una fila de símbolos (ε es la cadena vacía); y un lenguaje, un conjunto de cadenas. Por ejemplo, las cadenas de a y b que terminan en a.'),
  c('automata_finito', 'teoria_comp', 'Autómata finito', 'Una máquina con estados y flechas: lee la cadena letra por letra, sigue la flecha de cada letra y, si termina en un estado final, la acepta. Un semáforo o una máquina de gaseosas también son autómatas.'),
  c('expresion_regular', 'teoria_comp', 'Expresión regular', 'Describe un lenguaje con pocos símbolos: a* es «cero o más a», a|b es «a o b», y ab es «a seguida de b». Se usan para buscar texto, como validar un correo.',
    ['a*b      ->  b, ab, aab, aaab…', '(a|b)*a  ->  las que terminan en a']),
  c('gramatica', 'teoria_comp', 'Gramática', 'Reglas que dicen cómo se arman las cadenas de un lenguaje, reemplazando símbolos. Los compiladores usan gramáticas para entender el código.',
    ['S -> aSb | ε', 'genera: ε, ab, aabb, aaabbb…']),
  c('maquina_turing', 'teoria_comp', 'Máquina de Turing', 'Un autómata con una cinta infinita que puede leer, escribir y moverse a los lados. Es el modelo de todo lo que una computadora puede calcular.'),
  c('indecidible', 'teoria_comp', 'Problemas indecidibles', 'Hay preguntas que ningún programa puede responder siempre. La más famosa: el problema de la parada (¿este programa, con esta entrada, termina o se queda en un bucle para siempre?).'),
  // Sistemas Operativos
  c('proceso', 'so', 'Procesos e hilos', 'Un proceso es un programa en ejecución, con su propia memoria. Un hilo es una línea de ejecución dentro de un proceso: varios hilos comparten la memoria del mismo proceso.'),
  c('planificacion_cpu', 'so', 'Planificación de la CPU', 'El sistema operativo decide qué proceso usa la CPU y por cuánto tiempo. FIFO atiende por orden de llegada, SJF al más corto primero y round robin da turnos iguales (un quantum) a cada uno.'),
  c('interbloqueo', 'so', 'Interbloqueo (deadlock)', 'Dos o más procesos se quedan esperando para siempre porque cada uno tiene algo que el otro necesita. Como dos autos en un puente angosto, cada uno esperando que el otro retroceda.'),
  c('memoria_virtual', 'so', 'Memoria virtual', 'Cada proceso cree que tiene toda la memoria para él. El sistema la divide en páginas y guarda en disco las que no caben en la RAM; si se necesita una que está en disco, hay un fallo de página.'),
  c('concurrencia', 'so', 'Concurrencia y condiciones de carrera', 'Si dos hilos cambian el mismo dato a la vez, el resultado depende de quién llega primero: una condición de carrera. Se evita con un candado (mutex) o un semáforo, para que entren de a uno.',
    ['saldo = saldo + 10;   // hilo 1', 'saldo = saldo - 5;    // hilo 2', '// sin candado, uno puede pisar al otro']),
  c('kernel', 'so', 'El núcleo (kernel)', 'La parte del sistema operativo que manda sobre el hardware. Los programas le piden cosas (abrir un archivo, crear un proceso) con llamadas al sistema.'),
  // Base de Datos I
  c('modelo_relacional', 'bd', 'Modelo relacional', 'Los datos se guardan en tablas: cada fila es un registro y cada columna un atributo. Las tablas se relacionan entre sí por sus llaves.'),
  c('llave_primaria', 'bd', 'Llave primaria', 'La columna (o columnas) que identifica cada fila sin repetirse nunca y sin estar vacía. El código de un alumno, el DNI de una persona.'),
  c('llave_foranea', 'bd', 'Llave foránea', 'Una columna que guarda la llave primaria de otra tabla, para relacionarlas. La tabla Matrícula guarda el código del alumno y el del curso.'),
  c('entidad_relacion', 'bd', 'Modelo entidad-relación', 'Antes de hacer las tablas se dibujan las entidades (cosas: Alumno, Curso), sus atributos y cómo se relacionan, con su cardinalidad: uno a uno, uno a muchos o muchos a muchos.'),
  c('normalizacion', 'bd', 'Normalización', 'Ordenar las tablas para no repetir datos: cada dato en un solo lugar. Si el nombre de un curso aparece en mil filas y cambia, hay que cambiarlo mil veces (y alguna se olvida).'),
  c('sql_select', 'bd', 'Consultas SQL', 'SQL es el lenguaje de las bases de datos. SELECT pide columnas, FROM dice de qué tabla, WHERE filtra filas y ORDER BY ordena.',
    ['SELECT nombre, nota', 'FROM alumno', 'WHERE nota >= 11', 'ORDER BY nota DESC;']),
  // Métodos de Software
  c('scrum_roles', 'metodos', 'Roles de Scrum', 'El dueño del producto decide qué se hace primero, el Scrum Master cuida el proceso y quita obstáculos, y el equipo de desarrollo hace el trabajo.'),
  c('historia_usuario', 'metodos', 'Historias de usuario', 'Un requisito contado desde quien lo usa: «Como alumno, quiero ver mis notas, para saber si aprobé». Lleva criterios de aceptación para saber cuándo está terminada.'),
  c('kanban', 'metodos', 'Kanban', 'Un tablero con columnas (por hacer, haciendo, hecho) y tarjetas que avanzan. Limita cuántas tareas puede haber a la vez en «haciendo» para terminar antes de empezar otras.'),
  c('estimacion', 'metodos', 'Estimación', 'Calcular cuánto cuesta una tarea. En ágil se usan puntos de historia (tamaño relativo, no horas) y el póquer de planificación: todos votan a la vez para no influirse.'),
  c('tdd', 'metodos', 'Desarrollo guiado por pruebas (TDD)', 'Primero se escribe una prueba que falla, después el código mínimo para que pase, y después se mejora el código. Rojo, verde, refactorizar.'),
  c('retrospectiva', 'metodos', 'Retrospectiva', 'Al final de cada sprint el equipo se pregunta: ¿qué salió bien?, ¿qué salió mal?, ¿qué cambiamos? Es la forma de mejorar el proceso, no solo el producto.'),
  // Compiladores
  c('analisis_lexico', 'compiladores', 'Análisis léxico', 'La primera etapa del compilador: lee el código letra por letra y lo parte en tokens (palabras clave, identificadores, números, símbolos). Por dentro es un autómata.',
    ['int x = 42;', '-> [int] [x] [=] [42] [;]']),
  c('analisis_sintactico', 'compiladores', 'Análisis sintáctico', 'Revisa que los tokens sigan la gramática del lenguaje y arma el árbol sintáctico. Aquí salen los errores como «se esperaba ;».'),
  c('analisis_semantico', 'compiladores', 'Análisis semántico', 'Revisa que el programa tenga sentido: que las variables estén declaradas y que los tipos encajen. int x = "hola"; está bien escrito, pero no tiene sentido.'),
  c('tabla_simbolos', 'compiladores', 'Tabla de símbolos', 'Donde el compilador anota cada nombre que aparece (variables, funciones) con su tipo y dónde vive, para consultarlo en las demás etapas.'),
  c('optimizacion', 'compiladores', 'Optimización de código', 'El compilador mejora el código sin cambiar lo que hace: calcula 2 * 3 una sola vez, quita código que nunca se ejecuta, saca cálculos fuera de los bucles.'),
  c('compilador_interprete', 'compiladores', 'Compilador e intérprete', 'Un compilador traduce todo el programa antes de ejecutarlo (C++); un intérprete lo va traduciendo y ejecutando línea por línea (Python). Java hace las dos cosas: compila a bytecode y la JVM lo interpreta.'),
  // Requisitos y métodos formales
  c('elicitacion', 'req_formales', 'Elicitación de requisitos', 'Descubrir qué necesita de verdad el cliente: entrevistas, encuestas, observar cómo trabaja, prototipos. Lo que pide no siempre es lo que necesita.'),
  c('criterios_aceptacion', 'req_formales', 'Criterios de aceptación', 'Condiciones concretas y comprobables para dar por cumplido un requisito. «Rápido» no sirve; «responde en menos de 2 segundos con 100 usuarios», sí.'),
  c('pre_postcondicion', 'req_formales', 'Precondiciones y postcondiciones', 'Lo que tiene que cumplirse antes de usar una operación (precondición) y lo que garantiza al terminar (postcondición). Un contrato entre quien llama y quien responde.',
    ['retirar(monto)', 'pre:  monto > 0 y monto <= saldo', 'post: saldo = saldo anterior - monto']),
  c('invariante', 'req_formales', 'Invariante', 'Algo que siempre es verdad, antes y después de cada operación. En una cuenta bancaria: el saldo nunca es negativo.'),
  c('especificacion_formal', 'req_formales', 'Especificación formal', 'Escribir los requisitos con lógica y matemática en vez de palabras, para que no haya dos formas de entenderlos y hasta se puedan demostrar.'),
  c('trazabilidad', 'req_formales', 'Trazabilidad', 'Poder seguir cada requisito hasta el diseño, el código y las pruebas que lo cumplen (y al revés). Si cambia un requisito, se sabe qué tocar.'),
  // Redes y Comunicación de Datos
  c('modelo_capas_red', 'redes', 'Las capas de una red', 'Mandar un mensaje se divide en capas: la aplicación (HTTP, DNS) arma el mensaje, transporte (TCP, UDP) lo parte y lo numera, red (IP) decide el camino y enlace (Ethernet, Wi-Fi) lo pasa al siguiente aparato. Cada capa le pone su sobre al de la de arriba.'),
  c('direccion_ip', 'redes', 'Direcciones IP', 'Cada aparato en una red tiene una dirección, como una casa: 192.168.1.10. La máscara dice qué parte es la red (la calle) y qué parte el aparato (el número).'),
  c('tcp_udp', 'redes', 'TCP y UDP', 'TCP es como una carta certificada: confirma que llegó todo y en orden (páginas web, correos). UDP manda y no pregunta: más rápido, aunque se pierda algo (videollamadas, juegos).'),
  c('dns', 'redes', 'DNS', 'La guía telefónica de internet: traduce nombres como ulasalle.edu.pe a la dirección IP del servidor.'),
  c('enrutamiento', 'redes', 'Enrutamiento', 'Los routers pasan cada paquete de mano en mano hasta su destino, mirando su tabla de rutas. Un switch, en cambio, conecta aparatos dentro de la misma red.'),
  c('puertos', 'redes', 'Puertos', 'Una IP llega al aparato; el puerto dice a qué programa. Como el número de departamento en un edificio: 80 y 443 para la web, 22 para SSH.'),
  // Base de Datos II
  c('sql_join', 'bd2', 'JOIN', 'Une filas de dos tablas que coinciden en una columna, normalmente la llave foránea con la primaria. Así se juntan el alumno con sus matrículas.',
    ['SELECT a.nombre, m.curso', 'FROM alumno a', 'JOIN matricula m ON a.codigo = m.codigo;']),
  c('sql_group_by', 'bd2', 'GROUP BY y funciones de grupo', 'Agrupa las filas que tienen el mismo valor y resume cada grupo: COUNT cuenta, SUM suma, AVG saca el promedio, MIN y MAX el menor y el mayor.',
    ['SELECT carrera, AVG(nota)', 'FROM alumno', 'GROUP BY carrera;']),
  c('transaccion', 'bd2', 'Transacciones (ACID)', 'Un grupo de operaciones que se hace entero o no se hace: si pasas dinero de una cuenta a otra, no puede salir de una sin llegar a la otra. Si algo falla, ROLLBACK lo deshace todo.'),
  c('indice', 'bd2', 'Índices', 'Como el índice de un libro: en vez de leer todas las filas para encontrar un código, la base va directo. Las búsquedas vuelan, pero cada inserción cuesta un poco más.'),
  c('vista_sql', 'bd2', 'Vistas y procedimientos', 'Una vista es una consulta guardada con nombre, que se usa como si fuera una tabla. Un procedimiento almacenado es un programa que vive dentro de la base.'),
  c('nosql', 'bd2', 'Bases NoSQL', 'No todo es tablas: hay bases de documentos (JSON), de clave-valor, de grafos… Sirven cuando los datos no tienen forma fija o son enormes.'),
  // Evaluación de mejora y procesos de Software
  c('cmmi', 'procesos_sw', 'Niveles de madurez (CMMI)', 'Mide qué tan ordenado trabaja un equipo, del 1 al 5: inicial (caos y héroes), gestionado, definido, gestionado cuantitativamente (con números) y en optimización (mejora siempre).'),
  c('pdca', 'procesos_sw', 'Ciclo de mejora (PDCA)', 'Planificar, hacer, verificar y actuar, y otra vuelta. Se cambia una cosa, se mide si mejoró y se decide si se queda.'),
  c('metricas_sw', 'procesos_sw', 'Métricas de software', 'Números para saber cómo va un proyecto: defectos por cada mil líneas, tiempo de entrega, cobertura de pruebas. Lo que no se mide, no se puede mejorar.'),
  c('calidad_iso', 'procesos_sw', 'Modelos de calidad (ISO)', 'Normas que dicen qué es un buen producto (ISO/IEC 25010: que funcione, sea eficiente, usable, seguro, fácil de mantener…) y un buen proceso (ISO 9001, ISO/IEC 12207).'),
  c('gestion_riesgos', 'procesos_sw', 'Gestión de riesgos', 'Pensar antes qué puede salir mal, qué tan probable es y cuánto dolería, y tener un plan. «¿Y si el único que sabe la base de datos se enferma?»'),
  c('revision_pares', 'procesos_sw', 'Revisiones e inspecciones', 'Que otro lea tu trabajo antes de entregarlo. Encontrar un defecto en una revisión cuesta mucho menos que encontrarlo cuando el cliente ya lo usa.'),
  // Arquitectura de Software
  c('arquitectura_capas', 'arquitectura', 'Arquitectura en capas', 'El sistema se ordena en pisos: presentación (lo que ves), lógica de negocio (las reglas) y acceso a datos (guardar y leer). Cada capa solo le habla a la de abajo.'),
  c('cliente_servidor', 'arquitectura', 'Cliente-servidor', 'Unos piden (el navegador, la app) y otro atiende (el servidor). Así funciona casi toda la web.'),
  c('mvc', 'arquitectura', 'Modelo-Vista-Controlador', 'Separa los datos y sus reglas (modelo), lo que se muestra (vista) y lo que recibe las acciones del usuario y las coordina (controlador).'),
  c('microservicios_arq', 'arquitectura', 'Monolito y microservicios', 'Un monolito es un solo programa grande. Con microservicios, el sistema se parte en servicios chicos que se hablan por la red: se escalan por separado, pero coordinarlos cuesta.'),
  c('api_rest', 'arquitectura', 'APIs REST', 'Una forma de que los sistemas se hablen por HTTP: cada cosa es un recurso con su dirección (/alumnos/42) y se usa GET para leer, POST para crear, PUT para cambiar y DELETE para borrar.'),
  c('acoplamiento', 'arquitectura', 'Acoplamiento y cohesión', 'Bajo acoplamiento: que las partes dependan poco unas de otras. Alta cohesión: que cada parte haga una sola cosa bien. Así un cambio no rompe todo lo demás.'),
  c('seguridad_basica', 'informatica', 'Seguridad básica', 'Contraseñas largas y distintas para cada sitio, verificación en dos pasos, y desconfiar de correos que piden tu clave con urgencia (phishing).'),
];

// ----- Retos -----

type R = Omit<ChallengeDef, 'field'>;
const r = (x: R): ChallengeDef => ({ field: 'programacion', ...x });

// Tablas de los retos de consultas (Base de Datos II)
const ALUMNO = { name: 'alumno', cols: ['codigo', 'nombre', 'carrera', 'nota'], rows: [[1, 'Ana', 'Software', 15], [2, 'Beto', 'Software', 9], [3, 'Cira', 'Industrial', 18], [4, 'Dani', 'Industrial', 12], [5, 'Eli', 'Software', 17], [6, 'Fede', 'Industrial', 11]] };
const MATRICULA = { name: 'matricula', cols: ['codigo', 'curso'], rows: [[1, 'Redes'], [1, 'BD II'], [3, 'BD II'], [4, 'Redes'], [5, 'BD II'], [5, 'Arquitectura']] };
const PEDIDO = { name: 'pedido', cols: ['id', 'cliente', 'plato', 'precio'], rows: [[1, 'Granito', 'menú', 12], [2, 'Granito', 'jugo', 5], [3, 'Doña Herencia', 'menú', 12], [4, 'Granito', 'menú', 12], [5, 'Doña Herencia', 'café', 4]] };
const OBRA = { name: 'obra', cols: ['id', 'titulo', 'id_autor', 'año'], rows: [[1, 'La noche estrellada', 2, 1889], [2, 'Guernica', 1, 1937], [3, 'Los girasoles', 2, 1888], [4, 'Las meninas', 3, 1656]] };
const AUTOR = { name: 'autor', cols: ['id', 'nombre', 'pais'], rows: [[1, 'Picasso', 'España'], [2, 'Van Gogh', 'Países Bajos'], [3, 'Velázquez', 'España']] };

export const CURSO_CHALLENGES: ChallengeDef[] = [
  // Lenguaje de Programación I (C++: punteros, memoria, structs, archivos)
  r({ id: 'lp1_o1', concept: 'puntero', kind: 'opcion', level: 2, prompt: 'int x = 5; int* p = &x; ¿Qué guarda p?', options: ['La dirección de memoria de x', 'El valor 5', 'Una copia de x', 'Nada hasta que se use'], answer: 0, explain: '& da la dirección; un puntero guarda direcciones.' }),
  r({ id: 'lp1_o2', concept: 'puntero', kind: 'opcion', level: 2, prompt: 'int x = 5; int* p = &x; *p = 9; ¿Cuánto vale x?', options: ['9', '5', 'La dirección de p', 'No compila'], answer: 0, explain: '*p es «lo apuntado»: cambiar *p cambia x.' }),
  r({ id: 'lp1_v1', concept: 'puntero', kind: 'vf', level: 2, prompt: 'Usar un puntero que vale nullptr (desreferenciarlo) es seguro.', answer: false, explain: 'Desreferenciar nullptr rompe el programa (a veces con un Segmentation Fault).' }),
  r({ id: 'lp1_o3', concept: 'memoria_dinamica', kind: 'opcion', level: 2, prompt: 'Si haces int* v = new int[10]; ¿cómo liberas esa memoria?', options: ['delete[] v;', 'delete v;', 'free(v[10]);', 'Se libera sola al terminar la función'], answer: 0, explain: 'Lo que se pide con new[] se devuelve con delete[].' }),
  r({ id: 'lp1_v2', concept: 'memoria_dinamica', kind: 'vf', level: 2, prompt: 'Si pides memoria con new y nunca la liberas, tienes una fuga de memoria.', answer: true, explain: 'La memoria queda ocupada aunque ya no la uses.' }),
  r({ id: 'lp1_o4', concept: 'referencia', kind: 'opcion', level: 2, prompt: 'void doble(int& n) { n = n * 2; } — si a = 4 y llamas doble(a), ¿cuánto vale a?', options: ['8', '4', '2', 'No compila'], answer: 0, explain: 'Con & se pasa por referencia: la función trabaja sobre la variable original.' }),
  r({ id: 'lp1_v3', concept: 'referencia', kind: 'vf', level: 2, prompt: 'Pasar por valor (sin &) le da a la función una copia: los cambios no salen de la función.', answer: true, explain: 'Por valor se copia; por referencia se comparte.' }),
  r({ id: 'lp1_o5', concept: 'struct', kind: 'opcion', level: 2, prompt: 'struct Alumno { string nombre; int nota; }; Alumno a; ¿Cómo cambias su nota?', options: ['a.nota = 18;', 'a->nota = 18;', 'Alumno.nota = 18;', 'nota(a) = 18;'], answer: 0, explain: 'Con un struct (no un puntero) se usa el punto. La flecha es para punteros.' }),
  r({ id: 'lp1_o6', concept: 'struct', kind: 'opcion', level: 3, prompt: 'Alumno* p = &a; ¿Cuál de estas cambia la nota de a?', options: ['p->nota = 18;', 'p.nota = 18;', '*p.nota = 18;', '&p.nota = 18;'], answer: 0, explain: 'p->nota es lo mismo que (*p).nota.' }),
  r({ id: 'lp1_o7', concept: 'archivos', kind: 'opcion', level: 2, prompt: '¿Qué clase de C++ abre un archivo para leerlo?', options: ['ifstream', 'ofstream', 'cout', 'string'], answer: 0, explain: 'ifstream (input) lee; ofstream (output) escribe.' }),
  r({ id: 'lp1_o8', concept: 'matriz', kind: 'opcion', level: 2, prompt: 'int m[3][4]; ¿Cuántos enteros guarda?', options: ['12', '7', '3', '4'], answer: 0, explain: '3 filas por 4 columnas.' }),
  // Introducción a la Ingeniería de Software
  r({ id: 'iis_o1', concept: 'ciclo_vida', kind: 'opcion', level: 1, prompt: '¿Qué etapa va primero en el ciclo de vida del software?', options: ['Requisitos', 'Pruebas', 'Implementación', 'Mantenimiento'], answer: 0, explain: 'Primero hay que saber qué se necesita.' }),
  r({ id: 'iis_o2', concept: 'ciclo_vida', kind: 'opcion', level: 2, prompt: '¿Cuál suele ser la etapa más larga (y cara) en la vida de un sistema?', options: ['El mantenimiento', 'La implementación', 'El diseño', 'Los requisitos'], answer: 0, explain: 'Un sistema se usa (y se corrige) durante años.' }),
  r({ id: 'iis_ord1', concept: 'ciclo_vida', kind: 'ordenar', level: 1, prompt: 'Ordena las etapas del ciclo de vida.', steps: ['Requisitos', 'Diseño', 'Implementación', 'Pruebas', 'Despliegue', 'Mantenimiento'], explain: 'Qué, cómo, hacerlo, probarlo, entregarlo y cuidarlo.' }),
  r({ id: 'iis_o3', concept: 'requisitos', kind: 'opcion', level: 1, prompt: '¿Cuál es un requisito NO funcional?', options: ['La página carga en menos de 2 segundos', 'El alumno puede ver sus notas', 'El profe puede subir notas', 'El alumno puede matricularse'], answer: 0, explain: 'Los no funcionales dicen cómo debe ser el sistema (rapidez, seguridad), no qué hace.' }),
  r({ id: 'iis_v1', concept: 'requisitos', kind: 'vf', level: 1, prompt: '«El sistema permite reservar una sala» es un requisito funcional.', answer: true, explain: 'Dice algo que el sistema hace.' }),
  r({ id: 'iis_o4', concept: 'cascada', kind: 'opcion', level: 1, prompt: '¿Cuál es el problema típico del modelo en cascada?', options: ['Cuesta volver atrás si el cliente cambia de idea', 'No tiene etapa de pruebas', 'No se puede documentar', 'Solo sirve para videojuegos'], answer: 0, explain: 'Cada etapa se cierra antes de la siguiente.' }),
  r({ id: 'iis_v2', concept: 'cascada', kind: 'vf', level: 1, prompt: 'En cascada, se empieza a programar antes de terminar los requisitos.', answer: false, explain: 'Una etapa empieza cuando la anterior terminó.' }),
  r({ id: 'iis_o5', concept: 'agil', kind: 'opcion', level: 1, prompt: 'En Scrum, ¿qué es un sprint?', options: ['Un ciclo corto que entrega algo que funciona', 'Una carrera de programadores', 'El documento de requisitos', 'La última prueba antes de entregar'], answer: 0, explain: 'Suele durar de 1 a 4 semanas.' }),
  r({ id: 'iis_o6', concept: 'agil', kind: 'opcion', level: 2, prompt: '¿Cuánto debería durar la daily de Scrum?', options: ['Unos 15 minutos', 'Una hora', 'Todo el día', 'Lo que dure el sprint'], answer: 0, explain: 'Corta y de pie: qué hice, qué haré, qué me bloquea.' }),
  r({ id: 'iis_ord2', concept: 'agil', kind: 'ordenar', level: 2, prompt: 'Ordena un sprint de Scrum.', steps: ['Planificación del sprint', 'Trabajo con dailies', 'Revisión con el cliente', 'Retrospectiva del equipo'], explain: 'Planear, trabajar, mostrar y mejorar.' }),
  r({ id: 'iis_o7', concept: 'pruebas_sw', kind: 'opcion', level: 1, prompt: '¿Qué prueba una prueba unitaria?', options: ['Una pieza del código, sola', 'El sistema completo con el cliente', 'Que el servidor no se caiga', 'La interfaz en todos los navegadores'], answer: 0, explain: 'Una función o una clase, aislada.' }),
  r({ id: 'iis_v3', concept: 'pruebas_sw', kind: 'vf', level: 2, prompt: 'Si todas las pruebas pasan, el programa no tiene errores.', answer: false, explain: 'Las pruebas muestran errores, no prueban que no haya ninguno.' }),
  r({ id: 'iis_o8', concept: 'mantenimiento', kind: 'opcion', level: 2, prompt: 'Adaptar un sistema porque cambió la ley de impuestos es mantenimiento…', options: ['Adaptativo', 'Correctivo', 'Perfectivo', 'Preventivo de hardware'], answer: 0, explain: 'Se adapta a un cambio de afuera.' }),
  r({ id: 'iis_v4', concept: 'mantenimiento', kind: 'vf', level: 1, prompt: 'Corregir un error que encontró un usuario es mantenimiento correctivo.', answer: true, explain: 'Corregir = correctivo.' }),
  // Fundamentos de Diseño de Software
  r({ id: 'dis_o1', concept: 'uml_clases', kind: 'opcion', level: 1, prompt: 'En un diagrama de clases, ¿qué significa «-» delante de un atributo?', options: ['Que es privado', 'Que es público', 'Que es estático', 'Que está borrado'], answer: 0, explain: '«-» privado, «+» público, «#» protegido.' }),
  r({ id: 'dis_o2', concept: 'uml_clases', kind: 'opcion', level: 1, prompt: '¿Cuáles son las tres partes de una clase en UML?', options: ['Nombre, atributos y métodos', 'Inicio, medio y fin', 'Actor, caso y sistema', 'Tabla, fila y columna'], answer: 0, explain: 'Una caja con tres secciones.' }),
  r({ id: 'dis_v1', concept: 'uml_clases', kind: 'vf', level: 1, prompt: '«+ getNombre(): String» es un método público que devuelve un String.', answer: true, explain: '«+» público y el tipo de retorno va después de los dos puntos.' }),
  r({ id: 'dis_o3', concept: 'casos_uso', kind: 'opcion', level: 1, prompt: 'En un diagrama de casos de uso, ¿qué es un actor?', options: ['Alguien (o algo) que usa el sistema', 'Una clase con atributos', 'Un método público', 'Un error del sistema'], answer: 0, explain: 'Una persona u otro sistema, dibujado como un muñequito.' }),
  r({ id: 'dis_v2', concept: 'casos_uso', kind: 'vf', level: 1, prompt: 'Un caso de uso se nombra con un verbo: «Matricularse», «Ver notas».', answer: true, explain: 'Describe algo que el actor hace.' }),
  r({ id: 'dis_o4', concept: 'relaciones_uml', kind: 'opcion', level: 2, prompt: 'Una Casa y sus Habitaciones: si se destruye la casa, desaparecen las habitaciones. ¿Qué relación es?', options: ['Composición', 'Agregación', 'Herencia', 'Dependencia'], answer: 0, explain: 'Composición (rombo lleno): las partes mueren con el todo.' }),
  r({ id: 'dis_o5', concept: 'relaciones_uml', kind: 'opcion', level: 2, prompt: 'Un Equipo y sus Jugadores: si el equipo se disuelve, los jugadores siguen existiendo. ¿Qué relación es?', options: ['Agregación', 'Composición', 'Herencia', 'Ninguna'], answer: 0, explain: 'Agregación (rombo vacío): las partes viven solas.' }),
  r({ id: 'dis_o6', concept: 'relaciones_uml', kind: 'opcion', level: 1, prompt: '¿Cómo se dibuja la herencia en UML?', options: ['Una flecha con triángulo vacío hacia la madre', 'Un rombo lleno', 'Una línea punteada sin punta', 'Un óvalo'], answer: 0, explain: 'La flecha apunta a la clase de la que se hereda.' }),
  r({ id: 'dis_o7', concept: 'cohesion_acoplamiento', kind: 'opcion', level: 2, prompt: '¿Qué buscamos en un buen diseño?', options: ['Alta cohesión y bajo acoplamiento', 'Baja cohesión y alto acoplamiento', 'Todo en una sola clase', 'Que cada clase conozca a todas las demás'], answer: 0, explain: 'Clases enfocadas y poco dependientes entre sí.' }),
  r({ id: 'dis_v3', concept: 'cohesion_acoplamiento', kind: 'vf', level: 2, prompt: 'Si cambiar una clase obliga a cambiar otras diez, el acoplamiento es bajo.', answer: false, explain: 'Es alto: están demasiado atadas.' }),
  r({ id: 'dis_o8', concept: 'responsabilidad_unica', kind: 'opcion', level: 2, prompt: 'Una clase Reporte calcula las notas, las imprime y las guarda en la base de datos. ¿Qué principio rompe?', options: ['Responsabilidad única', 'Encapsulamiento', 'Herencia', 'Ninguno: está bien'], answer: 0, explain: 'Tiene tres razones para cambiar: mejor tres clases.' }),
  r({ id: 'dis_v4', concept: 'responsabilidad_unica', kind: 'vf', level: 1, prompt: 'La «S» de SOLID es el principio de responsabilidad única.', answer: true, explain: 'Single Responsibility.' }),
  r({ id: 'dis_o9', concept: 'patron_diseno', kind: 'opcion', level: 2, prompt: '¿Qué patrón asegura que una clase tenga una sola instancia?', options: ['Singleton', 'Observador', 'Fábrica', 'Adaptador'], answer: 0, explain: 'Por ejemplo, una sola conexión a la base de datos.' }),
  r({ id: 'dis_o10', concept: 'patron_diseno', kind: 'opcion', level: 3, prompt: 'Cuando cambia el precio, hay que avisar a la vitrina, al carrito y al historial. ¿Qué patrón encaja?', options: ['Observador', 'Singleton', 'Fábrica', 'Ninguno'], answer: 0, explain: 'El sujeto avisa a todos sus observadores.' }),
  // Matemática Discreta y lógica computacional
  r({ id: 'mdl_o1', concept: 'proposicion', kind: 'opcion', level: 1, prompt: '¿Cuál de estas es una proposición?', options: ['7 es un número primo', '¿Ya almorzaste?', '¡Cierra la puerta!', 'x + 1'], answer: 0, explain: 'Es verdadera o falsa. Las preguntas y órdenes no lo son.' }),
  r({ id: 'mdl_v1', concept: 'proposicion', kind: 'vf', level: 1, prompt: 'Una proposición puede ser verdadera y falsa a la vez.', answer: false, explain: 'Es una o la otra, nunca las dos.' }),
  r({ id: 'mdl_o2', concept: 'conectivos', kind: 'opcion', level: 1, prompt: 'Si p es V y q es F, ¿cuánto vale p ∧ q?', options: ['F', 'V', 'Depende', 'No se puede saber'], answer: 0, explain: '∧ (y) solo es V si las dos lo son.' }),
  r({ id: 'mdl_o3', concept: 'conectivos', kind: 'opcion', level: 1, prompt: 'Si p es V y q es F, ¿cuánto vale p ∨ q?', options: ['V', 'F', 'Depende', 'No se puede saber'], answer: 0, explain: '∨ (o) es V si alguna lo es.' }),
  r({ id: 'mdl_v2', concept: 'conectivos', kind: 'vf', level: 2, prompt: '¬(p ∧ q) es lo mismo que ¬p ∨ ¬q.', answer: true, explain: 'Es una ley de De Morgan.' }),
  r({ id: 'mdl_o4', concept: 'implicacion', kind: 'opcion', level: 2, prompt: '¿Cuándo es falsa p → q?', options: ['Cuando p es V y q es F', 'Cuando p es F y q es V', 'Cuando las dos son F', 'Nunca'], answer: 0, explain: 'Solo se «rompe la promesa» si se cumple p y no q.' }),
  r({ id: 'mdl_o5', concept: 'implicacion', kind: 'opcion', level: 3, prompt: '«Si llueve, entonces el patio está mojado». ¿Cuál dice lo mismo?', options: ['Si el patio no está mojado, entonces no llueve', 'Si el patio está mojado, entonces llueve', 'Si no llueve, el patio no está mojado', 'Llueve y el patio está seco'], answer: 0, explain: 'Es el contrarrecíproco: ¬q → ¬p.' }),
  r({ id: 'mdl_o6', concept: 'tabla_verdad', kind: 'opcion', level: 1, prompt: '¿Cuántas filas tiene la tabla de verdad de una fórmula con 3 variables?', options: ['8', '3', '6', '9'], answer: 0, explain: '2³ = 8 combinaciones.' }),
  r({ id: 'mdl_o7', concept: 'tabla_verdad', kind: 'opcion', level: 2, prompt: '¿Cuál de estas es una tautología (siempre V)?', options: ['p ∨ ¬p', 'p ∧ ¬p', 'p → ¬p', 'p ∧ q'], answer: 0, explain: 'O llueve o no llueve: siempre se cumple.' }),
  r({ id: 'mdl_v3', concept: 'tabla_verdad', kind: 'vf', level: 2, prompt: 'p ∧ ¬p es una contradicción: siempre es F.', answer: true, explain: 'Nada puede ser V y F a la vez.' }),
  r({ id: 'mdl_o8', concept: 'conjuntos', kind: 'opcion', level: 1, prompt: 'A = {1, 2, 3} y B = {2, 3, 4}. ¿Cuánto es A ∩ B?', options: ['{2, 3}', '{1, 2, 3, 4}', '{1}', '{4}'], answer: 0, explain: 'La intersección: los que están en los dos.' }),
  r({ id: 'mdl_o9', concept: 'conjuntos', kind: 'opcion', level: 2, prompt: 'A = {1, 2, 3} y B = {2, 3, 4}. ¿Cuánto es A − B?', options: ['{1}', '{4}', '{2, 3}', '{1, 4}'], answer: 0, explain: 'Los de A que no están en B.' }),
  r({ id: 'mdl_o10', concept: 'bases_numericas', kind: 'opcion', level: 1, prompt: '¿Cuánto es 1011 (binario) en decimal?', options: ['11', '1011', '13', '9'], answer: 0, explain: '8 + 0 + 2 + 1 = 11.' }),
  r({ id: 'mdl_o11', concept: 'bases_numericas', kind: 'opcion', level: 2, prompt: '¿Cuánto es FF (hexadecimal) en decimal?', options: ['255', '256', '1515', '16'], answer: 0, explain: '15 × 16 + 15 = 255.' }),
  // Informática
  r({ id: 'inf_o1', concept: 'hardware', kind: 'opcion', level: 1, prompt: '¿Qué memoria se borra al apagar la computadora?', options: ['La RAM', 'El disco duro', 'El SSD', 'Una USB'], answer: 0, explain: 'La RAM es rápida pero volátil.' }),
  r({ id: 'inf_o2', concept: 'hardware', kind: 'opcion', level: 1, prompt: '¿Qué pieza hace los cálculos?', options: ['El procesador (CPU)', 'El monitor', 'La fuente de poder', 'El teclado'], answer: 0, explain: 'La CPU ejecuta las instrucciones.' }),
  r({ id: 'inf_o3', concept: 'sistema_operativo', kind: 'opcion', level: 1, prompt: '¿Cuál de estos NO es un sistema operativo?', options: ['Google Chrome', 'Linux', 'Windows', 'Android'], answer: 0, explain: 'Chrome es un navegador: un programa que corre sobre el sistema operativo.' }),
  r({ id: 'inf_v1', concept: 'sistema_operativo', kind: 'vf', level: 1, prompt: 'El sistema operativo reparte el procesador y la memoria entre los programas abiertos.', answer: true, explain: 'Es su trabajo principal.' }),
  r({ id: 'inf_o4', concept: 'unidades_info', kind: 'opcion', level: 1, prompt: '¿Cuántos bits tiene un byte?', options: ['8', '2', '10', '1024'], answer: 0, explain: '8 bits = 1 byte.' }),
  r({ id: 'inf_o5', concept: 'unidades_info', kind: 'opcion', level: 1, prompt: '¿Qué es más grande?', options: ['1 terabyte', '1 gigabyte', '1 megabyte', '1 kilobyte'], answer: 0, explain: 'KB < MB < GB < TB.' }),
  r({ id: 'inf_o6', concept: 'rutas_archivos', kind: 'opcion', level: 1, prompt: '¿Cuál es una ruta absoluta?', options: ['C:\\Users\\ana\\tarea.docx', '..\\tarea.docx', 'tarea.docx', '.\\fotos'], answer: 0, explain: 'Empieza desde la raíz (C:\\).' }),
  r({ id: 'inf_o7', concept: 'rutas_archivos', kind: 'opcion', level: 1, prompt: 'En una ruta, ¿qué significa «..»?', options: ['La carpeta de arriba (la madre)', 'La carpeta actual', 'Todos los archivos', 'Un archivo oculto'], answer: 0, explain: '«.» es aquí; «..» es un nivel arriba.' }),
  r({ id: 'inf_o8', concept: 'redes_basico', kind: 'opcion', level: 1, prompt: '¿Qué hace el DNS?', options: ['Traduce nombres como google.com a direcciones IP', 'Acelera el wifi', 'Guarda tus contraseñas', 'Bloquea los virus'], answer: 0, explain: 'Es como la agenda de contactos de internet.' }),
  r({ id: 'inf_v2', concept: 'redes_basico', kind: 'vf', level: 1, prompt: 'Cada equipo conectado a una red tiene una dirección IP.', answer: true, explain: 'Es su «dirección postal» en la red.' }),
  r({ id: 'inf_o9', concept: 'seguridad_basica', kind: 'opcion', level: 1, prompt: 'Te llega un correo «urgente» del banco pidiendo tu clave. ¿Qué es?', options: ['Phishing: no la des', 'Un aviso normal', 'Una actualización', 'Un virus de hardware'], answer: 0, explain: 'Ningún banco pide tu clave por correo.' }),
  // Estructura de Datos
  r({ id: 'ed_o1', concept: 'pila', kind: 'opcion', level: 1, prompt: 'push(1), push(2), push(3), pop(). ¿Qué salió?', options: ['3', '1', '2', 'Nada'], answer: 0, explain: 'En una pila sale el último que entró.' }),
  r({ id: 'ed_o2', concept: 'pila', kind: 'opcion', level: 2, prompt: '¿Qué usa una pila por dentro?', options: ['El «deshacer» de un editor', 'La fila de la impresora', 'El turno de atención del banco', 'Una lista de contactos ordenada'], answer: 0, explain: 'Deshacer quita lo último que hiciste: LIFO.' }),
  r({ id: 'ed_o3', concept: 'cola', kind: 'opcion', level: 1, prompt: 'encolar(A), encolar(B), encolar(C), desencolar(). ¿Quién salió?', options: ['A', 'C', 'B', 'Nadie'], answer: 0, explain: 'En una cola sale el primero que llegó.' }),
  r({ id: 'ed_v1', concept: 'cola', kind: 'vf', level: 1, prompt: 'Una cola sigue la regla FIFO: el primero en entrar es el primero en salir.', answer: true, explain: 'First In, First Out.' }),
  r({ id: 'ed_o4', concept: 'lista_enlazada', kind: 'opcion', level: 2, prompt: '¿Qué guarda cada nodo de una lista enlazada simple?', options: ['Un dato y un puntero al siguiente', 'Solo un dato', 'Un dato y su posición', 'Dos datos'], answer: 0, explain: 'El puntero une cada nodo con el que sigue.' }),
  r({ id: 'ed_v2', concept: 'lista_enlazada', kind: 'vf', level: 2, prompt: 'En una lista enlazada se llega al elemento 1000 directo, como en un arreglo.', answer: false, explain: 'Hay que recorrer nodo por nodo desde el inicio.' }),
  r({ id: 'ed_o5', concept: 'arbol_binario', kind: 'opcion', level: 2, prompt: 'En un árbol binario de búsqueda con raíz 8, ¿dónde va el 5?', options: ['A la izquierda del 8', 'A la derecha del 8', 'Arriba del 8', 'En cualquier lado'], answer: 0, explain: 'Los menores van a la izquierda.' }),
  r({ id: 'ed_o6', concept: 'arbol_binario', kind: 'opcion', level: 3, prompt: 'Recorrer en inorden (izquierda, raíz, derecha) un árbol binario de búsqueda da los datos…', options: ['Ordenados de menor a mayor', 'En el orden en que se insertaron', 'De mayor a menor', 'Al azar'], answer: 0, explain: 'Primero todos los menores, después la raíz, después los mayores.' }),
  r({ id: 'ed_o7', concept: 'tabla_hash', kind: 'opcion', level: 2, prompt: '¿Qué es una colisión en una tabla hash?', options: ['Dos claves que caen en la misma posición', 'Una clave repetida', 'Que la tabla esté llena', 'Un error de compilación'], answer: 0, explain: 'La función hash les dio el mismo lugar.' }),
  r({ id: 'ed_v3', concept: 'tabla_hash', kind: 'vf', level: 2, prompt: 'Buscar una clave en una buena tabla hash toma, en promedio, tiempo casi constante.', answer: true, explain: 'La función hash dice dónde mirar.' }),
  r({ id: 'ed_o8', concept: 'cola_prioridad', kind: 'opcion', level: 2, prompt: 'En emergencias llegan: tos (prioridad 5), fractura (2), desmayo (1). ¿A quién atienden primero?', options: ['Al desmayo', 'A la tos', 'A la fractura', 'Al que llegó primero'], answer: 0, explain: 'Sale el de prioridad más alta (aquí, el número menor).' }),
  // Retos del minijuego de estructuras
  r({ id: 'ed_s1', concept: 'pila', kind: 'estructura', level: 1, prompt: 'Una pila de platos recién lavados.', ds: { type: 'pila', ops: ['push 3', 'push 7', 'pop', 'push 1', 'pop', 'pop'] }, explain: 'Siempre sale el de arriba: el último que pusiste.' }),
  r({ id: 'ed_s2', concept: 'pila', kind: 'estructura', level: 2, prompt: 'Una pila que ya tenía A y B.', ds: { type: 'pila', start: ['A', 'B'], ops: ['push C', 'pop', 'pop', 'push D', 'push E', 'pop', 'pop'] }, explain: 'LIFO: lo último en entrar es lo primero en salir.' }),
  r({ id: 'ed_s3', concept: 'pila', kind: 'estructura', level: 1, prompt: 'El «deshacer» de un editor: cada acción se apila y Ctrl+Z la saca.', ds: { type: 'pila', ops: ['push escribir', 'push negrita', 'push pegar', 'pop', 'pop', 'push borrar', 'pop'] }, explain: 'Deshacer quita la última acción, después la anterior…' }),
  r({ id: 'ed_s4', concept: 'cola', kind: 'estructura', level: 1, prompt: 'La cola de la ventanilla de pagos.', ds: { type: 'cola', start: ['Ana', 'Beto'], ops: ['push Ciro', 'pop', 'push Dina', 'pop', 'pop', 'pop'] }, explain: 'Sale el que está adelante: el que llegó primero.' }),
  r({ id: 'ed_s5', concept: 'cola', kind: 'estructura', level: 1, prompt: 'La cola de impresión del laboratorio.', ds: { type: 'cola', ops: ['push tarea1', 'push tarea2', 'pop', 'push tarea3', 'pop', 'pop'] }, explain: 'La impresora atiende en orden de llegada (FIFO).' }),
  r({ id: 'ed_s6', concept: 'cola', kind: 'estructura', level: 2, prompt: 'Una bicola: se mete y se saca por los dos lados.', ds: { type: 'bicola', start: ['2', '5'], ops: ['push_front 1', 'push_back 8', 'pop_back', 'pop_front', 'push_front 4', 'pop_front', 'pop_back'] }, explain: 'Fíjate en qué lado dice cada operación: front es el frente y back el final.' }),
  r({ id: 'ed_s7', concept: 'cola_prioridad', kind: 'estructura', level: 2, prompt: 'Emergencias: sale el de número más bajo (el más grave).', ds: { type: 'prioridad', start: ['5', '2', '8'], ops: ['pop', 'push 1', 'pop', 'pop', 'push 3', 'pop'] }, explain: 'No importa quién llegó primero: sale el de mayor prioridad.' }),
  r({ id: 'ed_s8', concept: 'cola_prioridad', kind: 'estructura', level: 3, prompt: 'Tareas con prioridad: la de número menor va primero.', ds: { type: 'prioridad', ops: ['push 9', 'push 4', 'push 6', 'pop', 'push 2', 'pop', 'pop', 'pop'] }, explain: 'Un heap encuentra el menor rápido aunque lleguen desordenados.' }),
  // Análisis y Diseño de Algoritmos
  r({ id: 'ada_o1', concept: 'big_o', kind: 'opcion', level: 1, prompt: 'Un for dentro de otro for, los dos de 0 a n. ¿Qué complejidad tiene?', options: ['O(n²)', 'O(n)', 'O(log n)', 'O(1)'], answer: 0, explain: 'n vueltas por cada una de las n vueltas.' }),
  r({ id: 'ada_o2', concept: 'big_o', kind: 'opcion', level: 2, prompt: '¿Cuál crece MÁS LENTO cuando n es muy grande?', options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'], answer: 0, explain: 'log n crece muy despacio: duplicar n suma un solo paso.' }),
  r({ id: 'ada_v1', concept: 'big_o', kind: 'vf', level: 1, prompt: 'Leer un elemento de un arreglo por su posición (v[i]) es O(1).', answer: true, explain: 'Toma lo mismo con 10 o con un millón de datos.' }),
  r({ id: 'ada_o3', concept: 'busqueda_binaria', kind: 'opcion', level: 1, prompt: '¿Qué necesita la búsqueda binaria?', options: ['Que el arreglo esté ordenado', 'Que el arreglo sea chico', 'Que no haya números negativos', 'Una tabla hash'], answer: 0, explain: 'Si no está ordenado, no se puede descartar una mitad.' }),
  r({ id: 'ada_o4', concept: 'busqueda_binaria', kind: 'opcion', level: 2, prompt: 'Con 1024 datos ordenados, ¿cuántos pasos da como mucho la búsqueda binaria?', options: ['Unos 10', 'Unos 1024', 'Unos 512', 'Unos 100'], answer: 0, explain: '2¹⁰ = 1024: cada paso parte a la mitad.' }),
  r({ id: 'ada_o5', concept: 'divide_venceras', kind: 'opcion', level: 2, prompt: '¿Qué hace merge sort?', options: ['Parte en mitades, ordena cada una y las mezcla', 'Compara cada par vecino y los cambia', 'Elige el menor y lo pone al inicio', 'Ordena al azar hasta que quede'], answer: 0, explain: 'Divide y vencerás: O(n log n).' }),
  r({ id: 'ada_v2', concept: 'divide_venceras', kind: 'vf', level: 2, prompt: 'La búsqueda binaria también es un ejemplo de divide y vencerás.', answer: true, explain: 'Parte el problema en mitades y se queda con una.' }),
  r({ id: 'ada_o6', concept: 'algoritmo_voraz', kind: 'opcion', level: 2, prompt: '¿Cuál es el riesgo de un algoritmo voraz?', options: ['Que no dé la mejor respuesta', 'Que nunca termine', 'Que use demasiada memoria siempre', 'Que solo funcione con números'], answer: 0, explain: 'Elegir lo mejor en cada paso no siempre lleva a lo mejor al final.' }),
  r({ id: 'ada_o7', concept: 'prog_dinamica', kind: 'opcion', level: 2, prompt: '¿Cuál es la idea de la programación dinámica?', options: ['Guardar las respuestas de los subproblemas para no repetirlos', 'Programar mientras corre el programa', 'Usar variables globales', 'Elegir siempre lo más barato'], answer: 0, explain: 'Se calcula una vez y se consulta después (memoización).' }),
  r({ id: 'ada_v3', concept: 'prog_dinamica', kind: 'vf', level: 3, prompt: 'Fibonacci recursivo sin memoria recalcula los mismos valores muchísimas veces.', answer: true, explain: 'fib(5) llama a fib(3) dos veces, a fib(2) tres veces…' }),
  r({ id: 'ada_o8', concept: 'ordenamiento_eficiente', kind: 'opcion', level: 1, prompt: '¿Cuál ordena más rápido un millón de datos?', options: ['Merge sort', 'Burbuja', 'Inserción', 'Selección'], answer: 0, explain: 'O(n log n) contra O(n²).' }),
  r({ id: 'ada_ord1', concept: 'busqueda_binaria', kind: 'ordenar', level: 2, prompt: 'Ordena los pasos de la búsqueda binaria.', steps: ['Mirar el elemento del medio', 'Si es el buscado, terminar', 'Si el buscado es menor, quedarse con la mitad izquierda', 'Si es mayor, quedarse con la mitad derecha', 'Repetir con la mitad que queda'], explain: 'Cada vuelta descarta la mitad.' }),
  // Teoría de la Computación
  r({ id: 'tc_o1', concept: 'alfabeto_cadena', kind: 'opcion', level: 1, prompt: '¿Qué es ε (épsilon)?', options: ['La cadena vacía', 'Un estado final', 'El alfabeto', 'Un error'], answer: 0, explain: 'La cadena sin ningún símbolo.' }),
  r({ id: 'tc_v1', concept: 'alfabeto_cadena', kind: 'vf', level: 1, prompt: 'Un lenguaje es un conjunto de cadenas.', answer: true, explain: 'Puede ser finito o infinito.' }),
  r({ id: 'tc_o2', concept: 'automata_finito', kind: 'opcion', level: 1, prompt: '¿Cuándo acepta una cadena un autómata finito?', options: ['Si al terminar de leerla está en un estado final', 'Si pasa por un estado final en algún momento', 'Si la cadena es corta', 'Siempre'], answer: 0, explain: 'Cuenta dónde termina, no por dónde pasó.' }),
  r({ id: 'tc_o3', concept: 'expresion_regular', kind: 'opcion', level: 1, prompt: '¿Qué cadenas describe a*b?', options: ['b, ab, aab, aaab…', 'Solo ab', 'a, aa, aaa…', 'ba, baa, baaa…'], answer: 0, explain: 'a* es cero o más a, y después una b.' }),
  r({ id: 'tc_o4', concept: 'expresion_regular', kind: 'opcion', level: 2, prompt: '¿Cuál de estas cadenas NO está en (a|b)*a?', options: ['ab', 'a', 'ba', 'bba'], answer: 0, explain: '(a|b)*a son las que terminan en a.' }),
  r({ id: 'tc_o5', concept: 'gramatica', kind: 'opcion', level: 2, prompt: 'Con la regla S → aSb | ε, ¿cuál se puede generar?', options: ['aabb', 'abab', 'aab', 'ba'], answer: 0, explain: 'Siempre tantas a al inicio como b al final.' }),
  r({ id: 'tc_o6', concept: 'maquina_turing', kind: 'opcion', level: 2, prompt: '¿Qué tiene una máquina de Turing que no tiene un autómata finito?', options: ['Una cinta donde puede leer, escribir y moverse', 'Estados', 'Un estado inicial', 'Un alfabeto'], answer: 0, explain: 'La cinta le da memoria ilimitada.' }),
  r({ id: 'tc_v2', concept: 'maquina_turing', kind: 'vf', level: 2, prompt: 'Lo que puede calcular una computadora moderna, también lo puede calcular una máquina de Turing (con tiempo).', answer: true, explain: 'Es la tesis de Church-Turing.' }),
  r({ id: 'tc_o7', concept: 'indecidible', kind: 'opcion', level: 3, prompt: '¿Qué dice el problema de la parada?', options: ['Ningún programa puede decir siempre si otro programa termina', 'Todo programa termina', 'Los bucles infinitos se detectan fácil', 'Las máquinas de Turing siempre paran'], answer: 0, explain: 'Turing lo demostró en 1936.' }),
  // Retos del minijuego de autómatas
  r({ id: 'tc_a1', concept: 'automata_finito', kind: 'automata', level: 1, prompt: 'Este autómata acepta las cadenas de a y b que terminan en a.',
    dfa: { states: ['q0', 'q1'], start: 'q0', accept: ['q1'], trans: [['q0', 'a', 'q1'], ['q0', 'b', 'q0'], ['q1', 'a', 'q1'], ['q1', 'b', 'q0']], words: [['a', true], ['ab', false], ['ba', true], ['bb', false], ['', false], ['aba', true]] },
    explain: 'q1 significa «la última letra fue a».' }),
  r({ id: 'tc_a2', concept: 'automata_finito', kind: 'automata', level: 2, prompt: 'Este autómata cuenta las a: ¿par o impar?',
    dfa: { states: ['par', 'impar'], start: 'par', accept: ['par'], trans: [['par', 'a', 'impar'], ['par', 'b', 'par'], ['impar', 'a', 'par'], ['impar', 'b', 'impar']], words: [['', true], ['a', false], ['aa', true], ['aba', true], ['ab', false], ['baaa', false]] },
    explain: 'Cada a cambia de estado; las b no cambian nada. Acepta si hay un número par de a.' }),
  r({ id: 'tc_a3', concept: 'automata_finito', kind: 'automata', level: 2, prompt: 'Este autómata busca «ab» en la cadena.',
    dfa: { states: ['q0', 'q1', 'q2'], start: 'q0', accept: ['q2'], trans: [['q0', 'a', 'q1'], ['q0', 'b', 'q0'], ['q1', 'a', 'q1'], ['q1', 'b', 'q2'], ['q2', 'a', 'q2'], ['q2', 'b', 'q2']], words: [['ab', true], ['ba', false], ['aab', true], ['bbb', false], ['aaa', false], ['bab', true]] },
    explain: 'Una vez que encontró «ab», se queda en q2 para siempre.' }),
  r({ id: 'tc_a4', concept: 'automata_finito', kind: 'automata', level: 3, prompt: 'Este autómata lee un número en binario: ¿es múltiplo de 3? (cada estado es el resto)',
    dfa: { states: ['r0', 'r1', 'r2'], start: 'r0', accept: ['r0'], trans: [['r0', '0', 'r0'], ['r0', '1', 'r1'], ['r1', '0', 'r2'], ['r1', '1', 'r0'], ['r2', '0', 'r1'], ['r2', '1', 'r2']], words: [['11', true], ['110', true], ['10', false], ['111', false], ['1001', true], ['101', false]] },
    explain: '11 = 3, 110 = 6 y 1001 = 9 son múltiplos de 3; 10 = 2, 111 = 7 y 101 = 5, no.' }),
  r({ id: 'tc_a5', concept: 'expresion_regular', kind: 'automata', level: 2, prompt: 'Este autómata reconoce la expresión a*b.',
    dfa: { states: ['q0', 'q1'], start: 'q0', accept: ['q1'], trans: [['q0', 'a', 'q0'], ['q0', 'b', 'q1']], words: [['b', true], ['aab', true], ['ab', true], ['ba', false], ['a', false], ['abb', false]] },
    explain: 'Después de la b no hay flechas: si llega otra letra, se traba y rechaza.' }),
  r({ id: 'tc_a6', concept: 'automata_finito', kind: 'automata', level: 1, prompt: 'Un semáforo también es un autómata: cada «t» es un tic del reloj. ¿Termina en rojo?',
    dfa: { states: ['Rojo', 'Verde', 'Ámbar'], start: 'Rojo', accept: ['Rojo'], trans: [['Rojo', 't', 'Verde'], ['Verde', 't', 'Ámbar'], ['Ámbar', 't', 'Rojo']], words: [['', true], ['t', false], ['tt', false], ['ttt', true], ['tttt', false], ['tttttt', true]] },
    explain: 'Da la vuelta cada 3 tics: vuelve a rojo con 3, 6, 9…' }),
  r({ id: 'tc_h1', concept: 'automata_finito', kind: 'automata', level: 2, prompt: 'Falta una flecha del autómata que acepta las cadenas que terminan en a.',
    dfa: { states: ['q0', 'q1'], start: 'q0', accept: ['q1'], trans: [['q0', 'a', 'q1'], ['q0', 'b', 'q0'], ['q1', 'a', 'q1'], ['q1', 'b', 'q0']], words: [['a', true], ['ab', false], ['ba', true], ['aba', true]], hueco: 3 },
    explain: 'Si después de una a llega una b, la cadena ya no termina en a: vuelve a q0.' }),
  r({ id: 'tc_h2', concept: 'automata_finito', kind: 'automata', level: 2, prompt: 'Falta una flecha del autómata que acepta un número par de a.',
    dfa: { states: ['par', 'impar'], start: 'par', accept: ['par'], trans: [['par', 'a', 'impar'], ['par', 'b', 'par'], ['impar', 'a', 'par'], ['impar', 'b', 'impar']], words: [['', true], ['a', false], ['aa', true], ['aab', true]], hueco: 2 },
    explain: 'Con otra a, de impar se pasa a par.' }),
  r({ id: 'tc_h3', concept: 'automata_finito', kind: 'automata', level: 3, prompt: 'Falta una flecha del autómata que busca «ab».',
    dfa: { states: ['q0', 'q1', 'q2'], start: 'q0', accept: ['q2'], trans: [['q0', 'a', 'q1'], ['q0', 'b', 'q0'], ['q1', 'a', 'q1'], ['q1', 'b', 'q2'], ['q2', 'a', 'q2'], ['q2', 'b', 'q2']], words: [['ab', true], ['b', false], ['aab', true], ['ba', false]], hueco: 3 },
    explain: 'Venía una a (q1) y llega la b: ¡encontró «ab»!' }),
  // Sistemas Operativos
  r({ id: 'so_o1', concept: 'proceso', kind: 'opcion', level: 1, prompt: '¿Qué es un proceso?', options: ['Un programa en ejecución', 'Un archivo .exe en el disco', 'Una carpeta del sistema', 'Un tipo de memoria'], answer: 0, explain: 'El .exe es el programa; al ejecutarlo nace un proceso.' }),
  r({ id: 'so_v1', concept: 'proceso', kind: 'vf', level: 2, prompt: 'Los hilos de un mismo proceso comparten su memoria.', answer: true, explain: 'Por eso son livianos… y por eso hay que cuidar la concurrencia.' }),
  r({ id: 'so_o2', concept: 'planificacion_cpu', kind: 'opcion', level: 1, prompt: '¿Qué algoritmo da a cada proceso un turno de tiempo fijo, por vueltas?', options: ['Round robin', 'FIFO', 'SJF', 'Ninguno'], answer: 0, explain: 'Cada uno corre un quantum y vuelve al final de la cola.' }),
  r({ id: 'so_o3', concept: 'planificacion_cpu', kind: 'opcion', level: 2, prompt: '¿Qué algoritmo da el menor tiempo de espera promedio (si se conocen las duraciones)?', options: ['SJF: el más corto primero', 'FIFO', 'Round robin', 'El más largo primero'], answer: 0, explain: 'Los cortos salen rápido y hacen esperar a menos gente.' }),
  r({ id: 'so_o4', concept: 'interbloqueo', kind: 'opcion', level: 2, prompt: 'El proceso A tiene la impresora y espera el escáner; B tiene el escáner y espera la impresora. ¿Qué pasa?', options: ['Interbloqueo: esperan para siempre', 'A termina primero', 'B termina primero', 'El sistema se apaga'], answer: 0, explain: 'Cada uno tiene lo que el otro necesita.' }),
  r({ id: 'so_o5', concept: 'memoria_virtual', kind: 'opcion', level: 2, prompt: '¿Qué es un fallo de página?', options: ['Pedir una página que no está en RAM y hay que traerla del disco', 'Un error al imprimir', 'Que la RAM se malogre', 'Una página web caída'], answer: 0, explain: 'No es un error: el sistema la trae y sigue (aunque es lento).' }),
  r({ id: 'so_o6', concept: 'concurrencia', kind: 'opcion', level: 2, prompt: 'Dos hilos suman 1 al mismo contador mil veces cada uno, sin candado. ¿Qué puede pasar?', options: ['Que termine en menos de 2000', 'Siempre da 2000', 'Siempre da 1000', 'No compila'], answer: 0, explain: 'Condición de carrera: a veces uno pisa la suma del otro.' }),
  r({ id: 'so_v2', concept: 'concurrencia', kind: 'vf', level: 2, prompt: 'Un mutex deja que solo un hilo a la vez entre a la sección crítica.', answer: true, explain: 'Mutex = exclusión mutua.' }),
  r({ id: 'so_o7', concept: 'kernel', kind: 'opcion', level: 2, prompt: '¿Cómo le pide un programa al sistema operativo que abra un archivo?', options: ['Con una llamada al sistema', 'Escribiendo directo en el disco', 'Reiniciando', 'Con un virus'], answer: 0, explain: 'El núcleo es el único que toca el hardware.' }),
  // Retos del minijuego del planificador
  r({ id: 'so_p1', concept: 'planificacion_cpu', kind: 'planificador', level: 1, prompt: 'FIFO: la CPU atiende en orden de llegada.', cpu: { algo: 'fifo', procs: [{ id: 'A', llega: 0, dura: 5 }, { id: 'B', llega: 1, dura: 3 }, { id: 'C', llega: 2, dura: 1 }, { id: 'D', llega: 3, dura: 2 }] }, explain: 'FIFO es justo con el orden, pero C (que dura 1) espera mucho detrás de los largos.' }),
  r({ id: 'so_p2', concept: 'planificacion_cpu', kind: 'planificador', level: 2, prompt: 'Los mismos procesos, ahora con SJF: el más corto primero (sin interrumpir al que corre).', cpu: { algo: 'sjf', procs: [{ id: 'A', llega: 0, dura: 5 }, { id: 'B', llega: 1, dura: 3 }, { id: 'C', llega: 2, dura: 1 }, { id: 'D', llega: 3, dura: 2 }] }, explain: 'Compara con FIFO: la espera promedio baja porque los cortos salen antes.' }),
  r({ id: 'so_p3', concept: 'planificacion_cpu', kind: 'planificador', level: 2, prompt: 'Round robin con quantum 2: cada uno corre 2 y, si le falta, vuelve al final de la cola.', cpu: { algo: 'rr', quantum: 2, procs: [{ id: 'A', llega: 0, dura: 4 }, { id: 'B', llega: 0, dura: 3 }, { id: 'C', llega: 1, dura: 2 }] }, explain: 'Los que llegan mientras alguien corre entran a la cola antes que el que vuelve.' }),
  r({ id: 'so_p4', concept: 'planificacion_cpu', kind: 'planificador', level: 1, prompt: 'La cocina de la cafetería con SJF: primero el pedido más rápido de preparar.', cpu: { algo: 'sjf', procs: [{ id: 'sopa', llega: 0, dura: 6 }, { id: 'jugo', llega: 1, dura: 1 }, { id: 'arroz', llega: 1, dura: 4 }, { id: 'postre', llega: 2, dura: 2 }] }, explain: 'Planificar no es solo de computadoras: una cocina también decide qué pedido va primero.' }),
  r({ id: 'so_p5', concept: 'planificacion_cpu', kind: 'planificador', level: 1, prompt: 'La misma cocina, ahora en orden de llegada (FIFO).', cpu: { algo: 'fifo', procs: [{ id: 'sopa', llega: 0, dura: 6 }, { id: 'jugo', llega: 1, dura: 1 }, { id: 'arroz', llega: 1, dura: 4 }, { id: 'postre', llega: 2, dura: 2 }] }, explain: 'El postre, que es rápido, espera detrás del arroz.' }),
  r({ id: 'so_p6', concept: 'planificacion_cpu', kind: 'planificador', level: 3, prompt: 'Round robin con quantum 3.', cpu: { algo: 'rr', quantum: 3, procs: [{ id: 'P1', llega: 0, dura: 5 }, { id: 'P2', llega: 1, dura: 4 }, { id: 'P3', llega: 2, dura: 2 }] }, explain: 'Nadie espera demasiado: todos avanzan un poco en cada vuelta.' }),
  // Base de Datos I
  r({ id: 'bd_o1', concept: 'modelo_relacional', kind: 'opcion', level: 1, prompt: 'En una tabla, ¿qué es una fila?', options: ['Un registro (por ejemplo, un alumno)', 'Un atributo', 'Una tabla chica', 'Una consulta'], answer: 0, explain: 'Filas = registros; columnas = atributos.' }),
  r({ id: 'bd_o2', concept: 'llave_primaria', kind: 'opcion', level: 1, prompt: '¿Cuál es la mejor llave primaria para una tabla Alumno?', options: ['El código de alumno', 'El nombre', 'La edad', 'La carrera'], answer: 0, explain: 'Debe ser única y no cambiar: puede haber dos alumnos con el mismo nombre.' }),
  r({ id: 'bd_v1', concept: 'llave_primaria', kind: 'vf', level: 1, prompt: 'Una llave primaria puede repetirse si los demás datos son distintos.', answer: false, explain: 'Nunca se repite: identifica cada fila.' }),
  r({ id: 'bd_o3', concept: 'llave_foranea', kind: 'opcion', level: 2, prompt: 'La tabla Matrícula tiene codigo_alumno, que apunta a Alumno. ¿Qué es codigo_alumno en Matrícula?', options: ['Una llave foránea', 'Una llave primaria de Alumno', 'Un índice', 'Un atributo calculado'], answer: 0, explain: 'Guarda la llave de otra tabla para relacionarlas.' }),
  r({ id: 'bd_o4', concept: 'entidad_relacion', kind: 'opcion', level: 2, prompt: 'Un alumno lleva muchos cursos y un curso tiene muchos alumnos. ¿Cómo se guarda en tablas?', options: ['Con una tabla intermedia (Matrícula)', 'Con una columna «cursos» en Alumno', 'No se puede', 'Con una sola tabla gigante'], answer: 0, explain: 'Muchos a muchos necesita una tabla en el medio.' }),
  r({ id: 'bd_o5', concept: 'normalizacion', kind: 'opcion', level: 2, prompt: '¿Para qué se normaliza una base de datos?', options: ['Para no repetir datos y evitar inconsistencias', 'Para que sea más grande', 'Para que las consultas sean más largas', 'Para borrar datos viejos'], answer: 0, explain: 'Cada dato en un solo lugar.' }),
  r({ id: 'bd_v2', concept: 'normalizacion', kind: 'vf', level: 2, prompt: 'Guardar «teléfonos: 999111, 999222» en una sola celda cumple la primera forma normal.', answer: false, explain: 'La 1FN pide valores atómicos: un dato por celda.' }),
  r({ id: 'bd_o6', concept: 'sql_select', kind: 'opcion', level: 1, prompt: '¿Qué parte de una consulta SQL filtra las filas?', options: ['WHERE', 'SELECT', 'FROM', 'ORDER BY'], answer: 0, explain: 'WHERE nota >= 11 deja solo a los aprobados.' }),
  r({ id: 'bd_o7', concept: 'sql_select', kind: 'opcion', level: 2, prompt: '¿Qué hace SELECT nombre FROM alumno ORDER BY nota DESC?', options: ['Los nombres, del de mejor nota al de peor', 'Los nombres en orden alfabético', 'Solo el de mejor nota', 'Borra las notas'], answer: 0, explain: 'DESC es de mayor a menor.' }),
  r({ id: 'bd_v3', concept: 'sql_select', kind: 'vf', level: 1, prompt: 'DROP TABLE alumno; borra la tabla entera, con todos sus datos.', answer: true, explain: 'Por eso existen los respaldos (y el ataque firma del curso).' }),
  // Retos del minijuego entidad-relación
  r({ id: 'bd_e1', concept: 'entidad_relacion', kind: 'er', level: 1, prompt: 'La universidad: alumnos, cursos y profesores.',
    er: { entities: [{ name: 'Alumno', attrs: ['codigo', 'nombre'] }, { name: 'Curso', attrs: ['id_curso', 'nombre', 'creditos'] }, { name: 'Profesor', attrs: ['dni', 'nombre'] }],
      rels: [{ a: 'Alumno', b: 'Curso', verb: 'se matricula en', card: 'N:M', why: 'Un alumno lleva muchos cursos y un curso tiene muchos alumnos.' }, { a: 'Profesor', b: 'Curso', verb: 'dicta', card: '1:N', why: 'Cada curso tiene un profesor, que puede dictar varios.' }] },
    explain: 'La relación muchos a muchos se vuelve una tabla Matrícula con las dos llaves.' }),
  r({ id: 'bd_e2', concept: 'entidad_relacion', kind: 'er', level: 2, prompt: 'La biblioteca: autores, libros, editoriales y ejemplares.',
    er: { entities: [{ name: 'Autor', attrs: ['id_autor', 'nombre'] }, { name: 'Libro', attrs: ['isbn', 'titulo'] }, { name: 'Editorial', attrs: ['id_editorial', 'nombre'] }, { name: 'Ejemplar', attrs: ['id_ejemplar', 'isbn (FK)', 'estado'] }],
      rels: [{ a: 'Autor', b: 'Libro', verb: 'escribe', card: 'N:M', why: 'Un autor escribe muchos libros y un libro puede tener varios autores.' }, { a: 'Editorial', b: 'Libro', verb: 'publica', card: '1:N', why: 'Cada libro tiene una editorial; una editorial publica muchos.' }, { a: 'Libro', b: 'Ejemplar', verb: 'tiene', card: '1:N', why: 'De un libro hay varios ejemplares en el estante.' }] },
    explain: 'El Libro es la idea; el Ejemplar es cada copia física que se presta.' }),
  r({ id: 'bd_e3', concept: 'entidad_relacion', kind: 'er', level: 1, prompt: 'Geografía: países, ciudades y ciudadanos.',
    er: { entities: [{ name: 'País', attrs: ['codigo', 'nombre'] }, { name: 'Ciudad', attrs: ['id_ciudad', 'nombre', 'codigo_pais (FK)'] }, { name: 'Ciudadano', attrs: ['dni', 'nombre'] }, { name: 'Pasaporte', attrs: ['numero', 'vence'] }],
      rels: [{ a: 'País', b: 'Ciudad', verb: 'tiene', card: '1:N', why: 'Un país tiene muchas ciudades; cada ciudad está en un país.' }, { a: 'Ciudad', b: 'País', verb: 'es capital de', card: '1:1', why: 'Un país tiene una capital, y una ciudad es capital de un solo país.' }, { a: 'Ciudadano', b: 'Pasaporte', verb: 'tiene', card: '1:1', why: 'Cada persona tiene un pasaporte vigente, y cada pasaporte es de una persona.' }] },
    explain: 'El modelo entidad-relación sirve para cualquier tema, no solo para sistemas.' }),
  r({ id: 'bd_e4', concept: 'entidad_relacion', kind: 'er', level: 2, prompt: 'La tienda en línea: clientes, pedidos, productos, categorías y pagos.',
    er: { entities: [{ name: 'Cliente', attrs: ['id_cliente', 'nombre'] }, { name: 'Pedido', attrs: ['id_pedido', 'fecha', 'id_cliente (FK)'] }, { name: 'Producto', attrs: ['id_producto', 'nombre', 'precio'] }, { name: 'Categoría', attrs: ['id_categoria', 'nombre'] }, { name: 'Pago', attrs: ['id_pago', 'monto'] }],
      rels: [{ a: 'Cliente', b: 'Pedido', verb: 'hace', card: '1:N', why: 'Un cliente hace muchos pedidos; cada pedido es de un cliente.' }, { a: 'Pedido', b: 'Producto', verb: 'incluye', card: 'N:M', why: 'Un pedido trae varios productos y un producto está en muchos pedidos.' }, { a: 'Producto', b: 'Categoría', verb: 'pertenece a', card: 'N:1', why: 'Muchos productos, una categoría cada uno.' }, { a: 'Pedido', b: 'Pago', verb: 'se paga con', card: '1:1', why: 'Cada pedido tiene su pago.' }] },
    explain: 'Fíjate en el sentido: «Producto pertenece a Categoría» es muchos a uno; leído al revés sería uno a muchos.' }),
  r({ id: 'bd_e5', concept: 'entidad_relacion', kind: 'er', level: 2, prompt: 'El hospital: pacientes, historias clínicas, médicos y especialidades.',
    er: { entities: [{ name: 'Paciente', attrs: ['dni', 'nombre'] }, { name: 'Historia clínica', attrs: ['numero', 'dni (FK)'] }, { name: 'Médico', attrs: ['colegiatura', 'nombre'] }, { name: 'Especialidad', attrs: ['id', 'nombre'] }],
      rels: [{ a: 'Paciente', b: 'Historia clínica', verb: 'tiene', card: '1:1', why: 'Cada paciente tiene una historia clínica, y cada historia es de un paciente.' }, { a: 'Médico', b: 'Paciente', verb: 'atiende a', card: 'N:M', why: 'Un médico atiende a muchos pacientes y un paciente ve a varios médicos.' }, { a: 'Médico', b: 'Especialidad', verb: 'trabaja en', card: 'N:1', why: 'Cada médico tiene una especialidad; una especialidad tiene muchos médicos.' }] },
    explain: 'Leer la relación en voz alta en los dos sentidos ayuda: «un médico atiende a muchos pacientes; un paciente es atendido por muchos médicos».' }),
  r({ id: 'bd_e6', concept: 'entidad_relacion', kind: 'er', level: 3, prompt: 'Historia: imperios, provincias, emperadores y batallas.',
    er: { entities: [{ name: 'Imperio', attrs: ['id', 'nombre'] }, { name: 'Provincia', attrs: ['id', 'nombre', 'id_imperio (FK)'] }, { name: 'Emperador', attrs: ['id', 'nombre', 'id_imperio (FK)'] }, { name: 'Batalla', attrs: ['id', 'nombre', 'año'] }],
      rels: [{ a: 'Imperio', b: 'Provincia', verb: 'tiene', card: '1:N', why: 'Un imperio tiene muchas provincias.' }, { a: 'Emperador', b: 'Imperio', verb: 'gobierna', card: 'N:1', why: 'A lo largo del tiempo, muchos emperadores gobiernan el mismo imperio (cada uno, uno).' }, { a: 'Batalla', b: 'Imperio', verb: 'enfrenta a', card: 'N:M', why: 'En una batalla pelean dos o más imperios, y un imperio pelea muchas batallas.' }] },
    explain: 'Hasta la historia se puede modelar: así se arman los archivos digitales de museos y bibliotecas.' }),
  // Métodos de Software
  r({ id: 'met_o1', concept: 'scrum_roles', kind: 'opcion', level: 1, prompt: 'En Scrum, ¿quién decide qué se hace primero?', options: ['El dueño del producto (Product Owner)', 'El Scrum Master', 'El programador más rápido', 'El cliente final, en cada daily'], answer: 0, explain: 'Ordena el backlog según lo que más valor da.' }),
  r({ id: 'met_o2', concept: 'scrum_roles', kind: 'opcion', level: 2, prompt: '¿Cuál es el trabajo del Scrum Master?', options: ['Cuidar el proceso y quitar obstáculos al equipo', 'Mandar a los programadores', 'Escribir todo el código', 'Decidir el precio del producto'], answer: 0, explain: 'Es un facilitador, no un jefe.' }),
  r({ id: 'met_o3', concept: 'historia_usuario', kind: 'opcion', level: 1, prompt: '¿Cuál está escrita como historia de usuario?', options: ['Como alumno, quiero ver mis notas, para saber si aprobé', 'El sistema usará MySQL', 'Hacer la base de datos', 'Arreglar el bug 42'], answer: 0, explain: 'Quién, qué quiere y para qué.' }),
  r({ id: 'met_o4', concept: 'kanban', kind: 'opcion', level: 1, prompt: '¿Para qué limita Kanban las tareas en «haciendo»?', options: ['Para terminar lo empezado antes de empezar más', 'Para trabajar menos', 'Para que el tablero se vea ordenado', 'Para despedir gente'], answer: 0, explain: 'Muchas cosas a medias = nada terminado.' }),
  r({ id: 'met_o5', concept: 'estimacion', kind: 'opcion', level: 2, prompt: 'En el póquer de planificación, ¿por qué todos muestran su carta a la vez?', options: ['Para que nadie se deje influir por los demás', 'Para ir más rápido', 'Porque así son las reglas del póquer', 'Para que gane el que más sabe'], answer: 0, explain: 'Si uno habla primero, los demás tienden a copiarlo.' }),
  r({ id: 'met_v1', concept: 'estimacion', kind: 'vf', level: 2, prompt: 'Los puntos de historia son horas de trabajo.', answer: false, explain: 'Son tamaño relativo: una historia de 8 es más o menos el doble de una de 4.' }),
  r({ id: 'met_o6', concept: 'tdd', kind: 'opcion', level: 2, prompt: '¿En qué orden se trabaja en TDD?', options: ['Prueba que falla, código que la pasa, mejorar', 'Código, prueba, entregar', 'Diseño, código, prueba', 'Mejorar, probar, programar'], answer: 0, explain: 'Rojo, verde, refactorizar.' }),
  r({ id: 'met_o7', concept: 'retrospectiva', kind: 'opcion', level: 1, prompt: '¿De qué se habla en una retrospectiva?', options: ['De cómo trabajó el equipo y qué mejorar', 'Del código línea por línea', 'De quién tuvo la culpa', 'Del próximo producto'], answer: 0, explain: 'Se mejora el proceso, sin buscar culpables.' }),
  r({ id: 'met_ord1', concept: 'tdd', kind: 'ordenar', level: 2, prompt: 'Ordena un ciclo de TDD.', steps: ['Escribir una prueba que falla (rojo)', 'Escribir el código mínimo para que pase (verde)', 'Mejorar el código sin romper la prueba (refactorizar)', 'Repetir con la siguiente prueba'], explain: 'Las pruebas guían qué código escribir.' }),
  // Compiladores
  r({ id: 'cmp_o1', concept: 'analisis_lexico', kind: 'opcion', level: 1, prompt: '¿Qué produce el análisis léxico?', options: ['Tokens', 'El árbol sintáctico', 'El ejecutable', 'Los errores de tipos'], answer: 0, explain: 'Parte el código en palabras con significado.' }),
  r({ id: 'cmp_o2', concept: 'analisis_lexico', kind: 'opcion', level: 2, prompt: '¿Cuántos tokens hay en: x = y + 12;', options: ['6', '4', '5', '9'], answer: 0, explain: 'x, =, y, +, 12 y ;.' }),
  r({ id: 'cmp_o3', concept: 'analisis_sintactico', kind: 'opcion', level: 2, prompt: 'Olvidaste un punto y coma. ¿Qué etapa lo detecta?', options: ['El análisis sintáctico', 'El análisis léxico', 'La optimización', 'El enlazador'], answer: 0, explain: 'Los tokens están bien, pero no siguen la gramática.' }),
  r({ id: 'cmp_o4', concept: 'analisis_semantico', kind: 'opcion', level: 2, prompt: 'int x = "hola"; ¿Qué etapa se queja?', options: ['El análisis semántico (los tipos no encajan)', 'El análisis léxico', 'El análisis sintáctico', 'Ninguna'], answer: 0, explain: 'Está bien escrito, pero no tiene sentido: un texto no es un int.' }),
  r({ id: 'cmp_o5', concept: 'tabla_simbolos', kind: 'opcion', level: 2, prompt: '¿Qué guarda la tabla de símbolos?', options: ['Cada nombre (variables, funciones) con su tipo y alcance', 'Los símbolos del teclado', 'Los errores', 'El código ya compilado'], answer: 0, explain: 'Las demás etapas la consultan.' }),
  r({ id: 'cmp_o6', concept: 'optimizacion', kind: 'opcion', level: 2, prompt: 'El compilador cambia x = 2 * 60 * 60; por x = 7200;. ¿Qué es eso?', options: ['Una optimización (plegado de constantes)', 'Un error', 'Análisis léxico', 'Interpretación'], answer: 0, explain: 'Lo calcula una vez al compilar, no cada vez que corre.' }),
  r({ id: 'cmp_o7', concept: 'compilador_interprete', kind: 'opcion', level: 1, prompt: '¿Cuál de estos se suele interpretar línea por línea?', options: ['Python', 'C++', 'C', 'Rust'], answer: 0, explain: 'C, C++ y Rust se compilan antes de correr.' }),
  r({ id: 'cmp_v1', concept: 'compilador_interprete', kind: 'vf', level: 2, prompt: 'Java compila a bytecode, y la JVM lo ejecuta.', answer: true, explain: 'Por eso el mismo .class corre en Windows, Linux o Mac.' }),
  r({ id: 'cmp_ord1', concept: 'analisis_sintactico', kind: 'ordenar', level: 2, prompt: 'Ordena las etapas de un compilador.', steps: ['Análisis léxico (tokens)', 'Análisis sintáctico (árbol)', 'Análisis semántico (tipos)', 'Optimización', 'Generación de código'], explain: 'De letras a palabras, de palabras a frases, de frases a sentido y de sentido a máquina.' }),
  r({ id: 'cmp_a1', concept: 'analisis_lexico', kind: 'automata', level: 2, prompt: 'El analizador léxico reconoce identificadores (l = letra, d = dígito): empiezan con letra y siguen con letras o dígitos.',
    dfa: { states: ['inicio', 'id'], start: 'inicio', accept: ['id'], trans: [['inicio', 'l', 'id'], ['id', 'l', 'id'], ['id', 'd', 'id']], words: [['l', true], ['ld', true], ['dl', false], ['lld', true], ['', false], ['d', false]] },
    explain: 'Por eso x1 es un nombre válido y 1x no: el autómata se traba con un dígito al inicio.' }),
  r({ id: 'cmp_a2', concept: 'analisis_lexico', kind: 'automata', level: 3, prompt: 'Y este reconoce números (d = dígito): enteros como dd y decimales como d.dd.',
    dfa: { states: ['inicio', 'entero', 'punto', 'decimal'], start: 'inicio', accept: ['entero', 'decimal'], trans: [['inicio', 'd', 'entero'], ['entero', 'd', 'entero'], ['entero', '.', 'punto'], ['punto', 'd', 'decimal'], ['decimal', 'd', 'decimal']], words: [['dd', true], ['d.d', true], ['d.', false], ['.d', false], ['d.dd', true], ['d.d.d', false]] },
    explain: '«3.» y «.5» se traban: después del punto tiene que venir un dígito, y antes también.' }),
  // Requisitos y métodos formales
  r({ id: 'req_o1', concept: 'elicitacion', kind: 'opcion', level: 1, prompt: '¿Cuál es una técnica de elicitación de requisitos?', options: ['Entrevistar a los usuarios', 'Compilar el código', 'Optimizar consultas', 'Hacer el despliegue'], answer: 0, explain: 'También encuestas, observar el trabajo y prototipos.' }),
  r({ id: 'req_v1', concept: 'elicitacion', kind: 'vf', level: 1, prompt: 'Lo que el cliente pide siempre es exactamente lo que necesita.', answer: false, explain: 'Por eso se pregunta, se observa y se muestran prototipos.' }),
  r({ id: 'req_o2', concept: 'criterios_aceptacion', kind: 'opcion', level: 2, prompt: '¿Cuál es un buen criterio de aceptación?', options: ['La búsqueda responde en menos de 2 segundos con 100 usuarios', 'La búsqueda es rápida', 'La búsqueda funciona bien', 'Al cliente le gusta la búsqueda'], answer: 0, explain: 'Tiene que poder comprobarse con una prueba.' }),
  r({ id: 'req_o3', concept: 'pre_postcondicion', kind: 'opcion', level: 2, prompt: 'retirar(monto): ¿cuál es una precondición razonable?', options: ['monto > 0 y monto <= saldo', 'saldo = saldo - monto', 'El cajero tiene billetes de 100', 'El cliente sonríe'], answer: 0, explain: 'Lo que debe cumplirse antes de llamar. Lo de restar es la postcondición.' }),
  r({ id: 'req_o4', concept: 'invariante', kind: 'opcion', level: 2, prompt: '¿Cuál es un invariante de una pila?', options: ['El tamaño nunca es negativo', 'Siempre tiene 10 elementos', 'El de arriba es el mayor', 'Nunca está vacía'], answer: 0, explain: 'Se cumple antes y después de cada push y pop.' }),
  r({ id: 'req_o5', concept: 'especificacion_formal', kind: 'opcion', level: 2, prompt: '¿Qué gana una especificación formal frente a una en palabras?', options: ['No hay dos formas de entenderla, y se puede demostrar', 'Es más corta de leer para el cliente', 'No necesita pruebas nunca', 'Se programa sola'], answer: 0, explain: 'La lógica no es ambigua; el castellano, a veces sí.' }),
  r({ id: 'req_o6', concept: 'trazabilidad', kind: 'opcion', level: 2, prompt: 'Cambia el requisito R7. ¿Qué te dice la trazabilidad?', options: ['Qué diseño, código y pruebas dependen de R7', 'Quién escribió R7', 'Cuánto cuesta el proyecto', 'Nada'], answer: 0, explain: 'Cada requisito queda unido a lo que lo cumple.' }),
  // Redes y Comunicación de Datos
  r({ id: 'red_o1', concept: 'modelo_capas_red', kind: 'opcion', level: 1, prompt: '¿En qué capa trabaja HTTP, el protocolo de las páginas web?', options: ['Aplicación', 'Transporte', 'Red', 'Enlace'], answer: 0, explain: 'Es lo que hablan el navegador y el servidor; las capas de abajo solo lo transportan.' }),
  r({ id: 'red_o2', concept: 'direccion_ip', kind: 'opcion', level: 1, prompt: '¿Cuál es una dirección IPv4 válida?', options: ['192.168.1.20', '192.168.1.300', '192.168.1', 'www.ulasalle.edu.pe'], answer: 0, explain: 'Cuatro números del 0 al 255. El último es un nombre, que el DNS traduce.' }),
  r({ id: 'red_o3', concept: 'tcp_udp', kind: 'opcion', level: 1, prompt: 'Una videollamada prefiere perder un cuadro a quedarse esperando. ¿Qué usa?', options: ['UDP', 'TCP', 'DNS', 'HTTP'], answer: 0, explain: 'UDP no reenvía lo perdido: mejor seguir que congelarse.' }),
  r({ id: 'red_v1', concept: 'tcp_udp', kind: 'vf', level: 2, prompt: 'TCP garantiza que los datos lleguen completos y en orden.', answer: true, explain: 'Numera, confirma y reenvía lo que se pierde.' }),
  r({ id: 'red_o4', concept: 'dns', kind: 'opcion', level: 1, prompt: '¿Qué hace el DNS?', options: ['Traduce nombres de dominio a direcciones IP', 'Cifra la conexión', 'Reparte las IP en la red local', 'Bloquea virus'], answer: 0, explain: 'Repartir IP es trabajo del DHCP.' }),
  r({ id: 'red_o5', concept: 'enrutamiento', kind: 'opcion', level: 2, prompt: '¿Qué aparato decide por dónde sigue un paquete entre redes distintas?', options: ['El router', 'El switch', 'El cable', 'La impresora'], answer: 0, explain: 'El switch conecta dentro de una misma red; el router, entre redes.' }),
  r({ id: 'red_o6', concept: 'puertos', kind: 'opcion', level: 2, prompt: 'https://… usa por defecto el puerto…', options: ['443', '80', '22', '21'], answer: 0, explain: '80 es HTTP sin cifrar, 22 es SSH, 21 es FTP.' }),
  r({ id: 'red_o7', concept: 'modelo_capas_red', kind: 'opcion', level: 2, prompt: '¿Qué hace el comando ping?', options: ['Pregunta si un aparato responde y cuánto tarda', 'Descarga una página', 'Cambia tu IP', 'Apaga el router'], answer: 0, explain: 'Manda mensajes ICMP de eco: «¿estás ahí?»' }),
  r({ id: 'red_ord1', concept: 'dns', kind: 'ordenar', level: 2, prompt: 'Escribes una dirección en el navegador. Ordena lo que pasa.', steps: ['El DNS traduce el nombre a una IP', 'Se abre una conexión TCP con el servidor', 'El navegador manda el pedido HTTP', 'El servidor responde con la página', 'El navegador la dibuja'], explain: 'Antes de pedir la página, hay que saber dónde está y conectarse.' }),
  r({ id: 'red_c1', concept: 'modelo_capas_red', kind: 'capas', level: 1, prompt: 'Manda cada protocolo o aparato a su capa (modelo TCP/IP).',
    capas: { layers: ['Aplicación', 'Transporte', 'Red', 'Enlace'], items: [
      { text: 'HTTP', layer: 0, why: 'El idioma de la web.' }, { text: 'DNS', layer: 0, why: 'Un servicio que usan los programas.' }, { text: 'TCP', layer: 1, why: 'Conexión confiable entre programas.' },
      { text: 'UDP', layer: 1, why: 'Transporte rápido, sin confirmar.' }, { text: 'IP', layer: 2, why: 'Direcciones y camino entre redes.' }, { text: 'Router', layer: 2, why: 'Decide la ruta mirando la IP.' },
      { text: 'Ethernet', layer: 3, why: 'El cable de la red local.' }, { text: 'Switch', layer: 3, why: 'Conecta aparatos de la misma red, por su MAC.' }, { text: 'Dirección MAC', layer: 3, why: 'La dirección de fábrica de la tarjeta de red.' }] },
    explain: 'Cada capa resuelve un problema y confía en la de abajo.' }),
  r({ id: 'red_c2', concept: 'modelo_capas_red', kind: 'capas', level: 2, prompt: 'El mensaje baja por las capas y cada una le pone su sobre. ¿Qué agrega cada capa?',
    capas: { layers: ['Aplicación', 'Transporte', 'Red', 'Enlace'], items: [
      { text: 'El mensaje: «GET /notas»', layer: 0, why: 'Lo que el programa quiere decir.' }, { text: 'El puerto de destino (443)', layer: 1, why: 'A qué programa del servidor va.' },
      { text: 'El número de secuencia', layer: 1, why: 'Para rearmar el mensaje en orden.' }, { text: 'La IP de destino', layer: 2, why: 'A qué aparato de internet va.' },
      { text: 'El TTL (saltos que le quedan)', layer: 2, why: 'Para que un paquete perdido no dé vueltas para siempre.' }, { text: 'La MAC del siguiente aparato', layer: 3, why: 'A quién se lo pasa en este tramo.' }] },
    explain: 'Segmento dentro de paquete dentro de trama: como cartas dentro de sobres dentro de sacos de correo.' }),
  r({ id: 'red_c3', concept: 'modelo_capas_red', kind: 'capas', level: 2, prompt: 'Las redes se parecen al correo. Ubica cada paso del envío de una carta en la capa que le corresponde.',
    capas: { layers: ['Aplicación', 'Transporte', 'Red', 'Enlace'], items: [
      { text: 'Escribir la carta', layer: 0, why: 'El contenido, lo que importa a quien la lee.' }, { text: 'Pedir acuse de recibo', layer: 1, why: 'Confirmar que llegó, como TCP.' },
      { text: 'Escribir la dirección del destinatario', layer: 2, why: 'La dirección final, como la IP.' }, { text: 'El centro de clasificación elige la ruta', layer: 2, why: 'Como un router.' },
      { text: 'El camión que la lleva a la siguiente oficina', layer: 3, why: 'Un tramo del camino, como Ethernet o Wi-Fi.' }] },
    explain: 'Pensar en capas sirve para cualquier sistema de envío: correo, paquetería o internet.' }),
  // Base de Datos II
  r({ id: 'bd2_o1', concept: 'sql_join', kind: 'opcion', level: 1, prompt: '¿Para qué sirve un JOIN?', options: ['Para juntar filas de dos tablas que coinciden', 'Para borrar tablas', 'Para ordenar resultados', 'Para crear una llave'], answer: 0, explain: 'Normalmente se une la llave foránea con la primaria.' }),
  r({ id: 'bd2_o2', concept: 'sql_group_by', kind: 'opcion', level: 2, prompt: '¿Qué da SELECT carrera, COUNT(*) FROM alumno GROUP BY carrera?', options: ['Cuántos alumnos hay en cada carrera', 'El total de alumnos', 'Los nombres por carrera', 'Un error'], answer: 0, explain: 'Una fila por grupo, con su resumen.' }),
  r({ id: 'bd2_o3', concept: 'transaccion', kind: 'opcion', level: 2, prompt: 'Pasas 50 soles de una cuenta a otra y se va la luz a la mitad. ¿Qué garantiza una transacción?', options: ['Que se haga entera o nada', 'Que se pierdan los 50 soles', 'Que se duplique el dinero', 'Nada'], answer: 0, explain: 'Atomicidad: la A de ACID.' }),
  r({ id: 'bd2_v1', concept: 'transaccion', kind: 'vf', level: 2, prompt: 'ROLLBACK deshace los cambios de la transacción en curso.', answer: true, explain: 'Y COMMIT los deja grabados.' }),
  r({ id: 'bd2_o4', concept: 'indice', kind: 'opcion', level: 2, prompt: '¿Qué gana una tabla con un índice en la columna codigo?', options: ['Búsquedas por código mucho más rápidas', 'Ocupa menos espacio', 'Inserciones más rápidas', 'Nada'], answer: 0, explain: 'A cambio, ocupa algo más y cada inserción actualiza el índice.' }),
  r({ id: 'bd2_o5', concept: 'vista_sql', kind: 'opcion', level: 2, prompt: '¿Qué es una vista?', options: ['Una consulta guardada que se usa como tabla', 'Una copia de seguridad', 'La pantalla del programa', 'Un índice'], answer: 0, explain: 'Sirve para no repetir consultas largas y para mostrar solo algunas columnas.' }),
  r({ id: 'bd2_o6', concept: 'nosql', kind: 'opcion', level: 2, prompt: '¿Cuándo conviene una base NoSQL de documentos?', options: ['Cuando cada registro tiene una forma distinta', 'Siempre', 'Nunca', 'Cuando hay pocas tablas'], answer: 0, explain: 'Un documento JSON puede tener los campos que necesite.' }),
  r({ id: 'bd2_s1', concept: 'sql_select', kind: 'sql', level: 1, prompt: 'Los nombres de los aprobados (nota 11 o más), de la mejor nota a la peor.',
    sql: { tables: [ALUMNO], query: ['SELECT nombre', 'FROM alumno', 'WHERE nota >= 11', 'ORDER BY nota DESC;'],
      blanks: [{ line: 2, wrong: ['WHERE nota > 11', 'WHERE nota <= 11'] }, { line: 3, wrong: ['ORDER BY nota ASC;', 'ORDER BY nombre;'] }] },
    explain: '«11 o más» es >=. Con > 11, Fede (que sacó 11 justo) se quedaría fuera.' }),
  r({ id: 'bd2_s2', concept: 'sql_join', kind: 'sql', level: 2, prompt: 'Quiénes llevan BD II (nombre del alumno).',
    sql: { tables: [ALUMNO, MATRICULA], query: ['SELECT a.nombre', 'FROM alumno a', 'JOIN matricula m ON a.codigo = m.codigo', "WHERE m.curso = 'BD II';"],
      blanks: [{ line: 2, wrong: ['JOIN matricula m ON a.nota = m.codigo', 'JOIN matricula m ON a.nombre = m.curso'] }, { line: 3, wrong: ["WHERE m.curso = 'Redes';", "WHERE a.carrera = 'Software';"] }] },
    explain: 'El JOIN se hace por la llave: el código del alumno está en las dos tablas.' }),
  r({ id: 'bd2_s3', concept: 'sql_group_by', kind: 'sql', level: 2, prompt: 'Cuántos alumnos hay en cada carrera.',
    sql: { tables: [ALUMNO], query: ['SELECT carrera, COUNT(*)', 'FROM alumno', 'GROUP BY carrera;'],
      blanks: [{ line: 0, wrong: ['SELECT carrera, SUM(nota)', 'SELECT carrera, MAX(nota)'] }, { line: 2, wrong: ['GROUP BY nombre;', 'GROUP BY nota;'] }] },
    explain: 'COUNT(*) cuenta filas; SUM sumaría las notas.' }),
  r({ id: 'bd2_s4', concept: 'sql_group_by', kind: 'sql', level: 2, prompt: 'En el Café de Java: cuánto gastó cada cliente.',
    sql: { tables: [PEDIDO], query: ['SELECT cliente, SUM(precio)', 'FROM pedido', 'GROUP BY cliente;'],
      blanks: [{ line: 0, wrong: ['SELECT cliente, COUNT(*)', 'SELECT cliente, AVG(precio)'] }, { line: 2, wrong: ['GROUP BY plato;', 'GROUP BY precio;'] }] },
    explain: 'Granito gastó 29 y Doña Herencia 16. COUNT diría cuántos pedidos, no cuánto dinero.' }),
  r({ id: 'bd2_s5', concept: 'sql_join', kind: 'sql', level: 3, prompt: 'Cuántos cursos lleva cada alumno, por nombre.',
    sql: { tables: [ALUMNO, MATRICULA], query: ['SELECT a.nombre, COUNT(*)', 'FROM alumno a', 'JOIN matricula m ON a.codigo = m.codigo', 'GROUP BY a.nombre;'],
      blanks: [{ line: 2, wrong: ['JOIN matricula m ON a.nota = m.codigo'] }, { line: 3, wrong: ['GROUP BY m.curso;', 'GROUP BY a.carrera;'] }] },
    explain: 'Primero se juntan las tablas, después se agrupa: Beto no aparece porque no tiene matrículas.' }),
  r({ id: 'bd2_s6', concept: 'sql_join', kind: 'sql', level: 2, prompt: 'Historia del arte: las obras de pintores españoles, de la más antigua a la más nueva.',
    sql: { tables: [OBRA, AUTOR], query: ['SELECT o.titulo, a.nombre', 'FROM obra o', 'JOIN autor a ON o.id_autor = a.id', "WHERE a.pais = 'España'", 'ORDER BY o.año;'],
      blanks: [{ line: 2, wrong: ['JOIN autor a ON o.id = a.id'] }, { line: 3, wrong: ["WHERE a.pais <> 'España'", "WHERE o.año < 1900"] }, { line: 4, wrong: ['ORDER BY o.año DESC;', 'ORDER BY o.titulo;'] }] },
    explain: 'Una base de datos sirve igual para un museo: obras y autores relacionados por una llave.' }),
  // Evaluación de mejora y procesos de Software
  r({ id: 'pro_o1', concept: 'cmmi', kind: 'opcion', level: 1, prompt: 'Un equipo donde todo depende de que un «héroe» se quede de madrugada está en el nivel CMMI…', options: ['1, inicial', '3, definido', '4, cuantitativo', '5, en optimización'], answer: 0, explain: 'Sin proceso, el éxito depende de personas sueltas.' }),
  r({ id: 'pro_ord1', concept: 'cmmi', kind: 'ordenar', level: 2, prompt: 'Ordena los niveles de madurez de CMMI, del 1 al 5.', steps: ['Inicial', 'Gestionado', 'Definido', 'Gestionado cuantitativamente', 'En optimización'], explain: 'Del caos a la mejora continua, un escalón por vez.' }),
  r({ id: 'pro_ord2', concept: 'pdca', kind: 'ordenar', level: 1, prompt: 'Ordena el ciclo de mejora PDCA.', steps: ['Planificar el cambio', 'Hacerlo (en pequeño)', 'Verificar si mejoró', 'Actuar: quedárselo o ajustar'], explain: 'Y después, otra vuelta.' }),
  r({ id: 'pro_o2', concept: 'metricas_sw', kind: 'opcion', level: 2, prompt: '¿Cuál es una métrica útil de calidad?', options: ['Defectos encontrados por cada mil líneas', 'Cantidad de cafés del equipo', 'Colores de la interfaz', 'Número de reuniones'], answer: 0, explain: 'Se puede medir, comparar y mejorar.' }),
  r({ id: 'pro_o3', concept: 'calidad_iso', kind: 'opcion', level: 2, prompt: 'Según ISO/IEC 25010, «se puede cambiar sin romper otras cosas» es…', options: ['Mantenibilidad', 'Usabilidad', 'Portabilidad', 'Seguridad'], answer: 0, explain: 'La usabilidad es que sea fácil de usar; la portabilidad, que corra en otros sitios.' }),
  r({ id: 'pro_o4', concept: 'gestion_riesgos', kind: 'opcion', level: 2, prompt: 'Un riesgo es muy probable y dolería mucho. ¿Qué haces?', options: ['Atenderlo primero, con un plan', 'Ignorarlo', 'Esperar a que pase', 'Anotarlo y olvidarlo'], answer: 0, explain: 'Probabilidad por impacto dice qué atender antes.' }),
  r({ id: 'pro_o5', concept: 'revision_pares', kind: 'opcion', level: 1, prompt: '¿Cuándo es más barato encontrar un defecto?', options: ['En una revisión, antes de entregar', 'Cuando lo encuentra el cliente', 'Da igual', 'Nunca hay que buscarlos'], answer: 0, explain: 'Mientras más tarde aparece, más cuesta arreglarlo.' }),
  r({ id: 'pro_v1', concept: 'pdca', kind: 'vf', level: 2, prompt: 'En PDCA conviene cambiar muchas cosas a la vez para mejorar más rápido.', answer: false, explain: 'Si cambias todo junto, no sabes qué funcionó.' }),
  r({ id: 'pro_v2', concept: 'metricas_sw', kind: 'vf', level: 2, prompt: 'Medir líneas de código escritas por persona es una buena forma de premiar la productividad.', answer: false, explain: 'Premia escribir de más: el mejor código a veces borra líneas.' }),
  // Arquitectura de Software
  r({ id: 'arq_o1', concept: 'arquitectura_capas', kind: 'opcion', level: 1, prompt: 'En una arquitectura en capas, ¿dónde va «un alumno no puede matricularse en más de 22 créditos»?', options: ['En la lógica de negocio', 'En la presentación', 'En el acceso a datos', 'En el CSS'], answer: 0, explain: 'Es una regla del negocio, no de cómo se ve ni de cómo se guarda.' }),
  r({ id: 'arq_o2', concept: 'cliente_servidor', kind: 'opcion', level: 1, prompt: 'En la web, ¿quién es el cliente?', options: ['El navegador', 'La base de datos', 'El servidor', 'El cable'], answer: 0, explain: 'El navegador pide; el servidor atiende.' }),
  r({ id: 'arq_o3', concept: 'mvc', kind: 'opcion', level: 2, prompt: 'En MVC, ¿qué parte recibe el clic del usuario y decide qué hacer?', options: ['El controlador', 'El modelo', 'La vista', 'La base de datos'], answer: 0, explain: 'Coordina: le pide al modelo y le dice a la vista qué mostrar.' }),
  r({ id: 'arq_o4', concept: 'microservicios_arq', kind: 'opcion', level: 2, prompt: '¿Qué ganan los microservicios frente a un monolito?', options: ['Cada servicio se despliega y escala por separado', 'Son siempre más simples', 'No necesitan red', 'No fallan nunca'], answer: 0, explain: 'A cambio: más piezas, más red y más cosas que coordinar.' }),
  r({ id: 'arq_o5', concept: 'api_rest', kind: 'opcion', level: 2, prompt: 'En una API REST, ¿qué pide GET /alumnos/42?', options: ['Los datos del alumno 42', 'Borrar al alumno 42', 'Crear 42 alumnos', 'La lista de cursos'], answer: 0, explain: 'GET lee; DELETE borraría.' }),
  r({ id: 'arq_o6', concept: 'acoplamiento', kind: 'opcion', level: 2, prompt: 'Cambias el formato de las notas y se rompen diez módulos. ¿Qué pasa?', options: ['Hay alto acoplamiento', 'Hay alta cohesión', 'Está bien diseñado', 'Falta un índice'], answer: 0, explain: 'Las partes dependen demasiado unas de otras.' }),
  r({ id: 'arq_v1', concept: 'acoplamiento', kind: 'vf', level: 1, prompt: 'Lo ideal es bajo acoplamiento y alta cohesión.', answer: true, explain: 'Partes independientes que hacen una sola cosa bien.' }),
  r({ id: 'arq_c1', concept: 'arquitectura_capas', kind: 'capas', level: 1, prompt: 'El sistema de matrícula en tres capas. ¿Dónde va cada pieza?',
    capas: { layers: ['Presentación', 'Lógica de negocio', 'Acceso a datos'], items: [
      { text: 'El botón «Matricularme»', layer: 0, why: 'Es lo que ve y toca el alumno.' }, { text: 'El formulario de cursos', layer: 0, why: 'Interfaz.' },
      { text: 'Máximo 22 créditos por ciclo', layer: 1, why: 'Una regla de la universidad.' }, { text: 'Revisar que aprobó el prerrequisito', layer: 1, why: 'Otra regla del negocio.' },
      { text: 'Calcular la pensión', layer: 1, why: 'Lógica, no interfaz.' }, { text: 'INSERT INTO matricula …', layer: 2, why: 'Guardar es trabajo de la capa de datos.' },
      { text: 'Leer el historial de notas', layer: 2, why: 'Consultar la base.' }] },
    explain: 'Si mañana la matrícula se hace desde una app, solo cambia la presentación: las reglas y los datos siguen iguales.' }),
  r({ id: 'arq_c2', concept: 'mvc', kind: 'capas', level: 2, prompt: 'Modelo-Vista-Controlador en una app de biblioteca. ¿De quién es cada pieza?',
    capas: { layers: ['Vista', 'Controlador', 'Modelo'], items: [
      { text: 'La pantalla con la lista de libros', layer: 0, why: 'Lo que se muestra.' }, { text: 'El color del botón «Prestar»', layer: 0, why: 'Apariencia.' },
      { text: 'Recibir el clic en «Prestar» y decidir qué hacer', layer: 1, why: 'Coordina la acción.' }, { text: 'Elegir qué pantalla mostrar después', layer: 1, why: 'El controlador dirige el flujo.' },
      { text: 'La clase Libro con su estado', layer: 2, why: 'Los datos.' }, { text: 'Un libro prestado no se puede volver a prestar', layer: 2, why: 'Las reglas de los datos viven en el modelo.' }] },
    explain: 'Separar las tres permite cambiar la pantalla sin tocar las reglas.' }),
  r({ id: 'arq_c3', concept: 'cliente_servidor', kind: 'capas', level: 2, prompt: 'Una tienda en línea: ¿qué corre en el cliente, en el servidor y en la base de datos?',
    capas: { layers: ['Cliente (navegador)', 'Servidor (API)', 'Base de datos'], items: [
      { text: 'Mostrar el carrito', layer: 0, why: 'Interfaz en el navegador.' }, { text: 'Validar que el correo tenga @ (rápido, antes de enviar)', layer: 0, why: 'Ayuda al usuario, aunque el servidor debe volver a revisarlo.' },
      { text: 'Cobrar con la tarjeta', layer: 1, why: 'Nunca en el cliente: cualquiera podría hacer trampa.' }, { text: 'Calcular el precio final con descuentos', layer: 1, why: 'Si lo calcula el navegador, se puede alterar.' },
      { text: 'Guardar el pedido', layer: 2, why: 'Persistencia.' }, { text: 'El índice por código de producto', layer: 2, why: 'Para buscar rápido.' }] },
    explain: 'Regla de oro: no confíes en el cliente. Lo importante se decide en el servidor.' }),
  r({ id: 'inf_v3', concept: 'seguridad_basica', kind: 'vf', level: 1, prompt: 'Usar la misma contraseña en todos los sitios es seguro si es larga.', answer: false, explain: 'Si se filtra en un sitio, entran a todos.' }),
];

// ----- Ataques firma (malla.ts): el profe los usa en el examen y los enseña al aprobar -----

export const CURSO_ABILITIES: AbilityDef[] = [
  { id: 'seg_fault', name: 'Segmentation Fault', icon: 'estallido', field: 'programacion', description: 'Toca memoria que no es suya y todo revienta. Carga y suelta antes de pasarte del límite.', element: 'logica', kind: 'attack', shape: 'area', range: 3, area: 1, power: 8, cost: 3, cooldown: 2, fx: 'blast', qte: 'cargar', color: '#e8323c' },
  { id: 'funciona_mi_maquina', name: 'Funciona en mi máquina', icon: 'onda', field: 'programacion', description: 'Una onda de excusas que empuja todo lejos. Elige bien el concepto en el QTE.', element: 'ingenio', kind: 'attack', shape: 'around', range: 0, area: 2, power: 5, cost: 2, cooldown: 2, fx: 'aura', qte: 'concepto', concept: 'pruebas_sw', color: '#4a9ad8' },
  { id: 'reiniciarlo', name: '¿Probaste reiniciarlo?', icon: 'onda', field: 'programacion', description: 'Apaga y prende todo lo que hay alrededor. A veces los deja aturdidos.', element: 'logica', kind: 'attack', shape: 'around', range: 0, area: 2, power: 6, cost: 3, cooldown: 2, fx: 'aura', qte: 'cargar', status: [{ id: 'aturdido', turns: 1, chance: 0.3 }], color: '#3ec8c8' },
  { id: 'new_clase', name: 'new Clase()', icon: 'atk', field: 'programacion', description: 'Instancia un golpe desde el molde: constructor, atributos y ¡pum! Escribe las teclas en orden.', element: 'logica', kind: 'attack', shape: 'single', range: 1, power: 9, cost: 2, cooldown: 1, fx: 'slash', qte: 'secuencia', color: '#f89820' },
  { id: 'diagrama_uml', name: 'Diagrama UML', icon: 'lanza', field: 'programacion', description: 'Dibuja las cajitas y las flechas: el rayo sigue el diagrama. Traza la flecha en el QTE.', element: 'ingenio', kind: 'attack', shape: 'line', range: 5, power: 8, cost: 3, cooldown: 2, fx: 'beam', qte: 'trazar', qteFigura: 'v', color: '#8a6ad8' },
  { id: 'push_pop', name: 'Push y Pop', icon: 'proyectil', field: 'programacion', description: 'Apila proyectiles y los dispara al revés: el último en entrar es el primero en salir. Recuérdalos en el QTE.', element: 'logica', kind: 'attack', shape: 'single', range: 5, power: 4, hits: 2, cost: 2, cooldown: 1, fx: 'bolt', qte: 'memoria', color: '#e8a83a' },
  { id: 'o_log_n', name: 'O(log n)', icon: 'lanza', field: 'programacion', description: 'Parte el problema a la mitad una y otra vez: cada blanco es la mitad del anterior.', element: 'logica', kind: 'attack', shape: 'line', range: 6, power: 8, cost: 3, cooldown: 2, fx: 'beam', qte: 'blancos', color: '#d84a8a' },
  { id: 'maquina_turing', name: 'Máquina de Turing', icon: 'lanza', field: 'programacion', description: 'Lee, escribe y mueve la cinta: el rayo avanza celda por celda. Escribe las teclas en orden.', element: 'logica', kind: 'attack', shape: 'line', range: 5, power: 8, cost: 3, cooldown: 2, fx: 'beam', qte: 'secuencia', color: '#5ab8d8' },
  { id: 'stack_overflow', name: 'Stack Overflow', field: 'programacion', description: 'Demasiadas llamadas apiladas: la pila revienta encima tuyo.', element: 'logica', kind: 'attack', shape: 'area', range: 4, area: 1, power: 6, cost: 2, cooldown: 2, fx: 'blast', color: '#e8a83a' },
  { id: 'fuerza_bruta', name: 'Fuerza bruta O(n²)', field: 'programacion', description: 'Prueba todas las combinaciones, una por una, contra todo lo que tiene cerca.', element: 'fisico', kind: 'attack', shape: 'around', range: 0, area: 1, power: 6, cost: 2, cooldown: 2, fx: 'aura', color: '#d84a8a' },
  { id: 'se_detiene', name: '¿Se detiene?', field: 'programacion', description: 'Una pregunta que nadie puede responder: te deja pensando (y a veces aturdido).', element: 'logica', kind: 'attack', shape: 'single', range: 4, power: 6, cost: 2, cooldown: 1, fx: 'bolt', status: [{ id: 'aturdido', turns: 1, chance: 0.25 }], color: '#5ab8d8' },
  { id: 'kill_9', name: 'kill -9', icon: 'atk', field: 'programacion', description: 'Termina el proceso sin preguntar. Al compás del planificador.', element: 'logica', kind: 'attack', shape: 'single', range: 1, power: 10, cost: 2, cooldown: 1, fx: 'slash', qte: 'ritmo', color: '#5a8a3a' },
  { id: 'drop_table', name: 'DROP TABLE', icon: 'estallido', field: 'programacion', description: 'Borra la tabla entera de un plumazo. Ojalá haya respaldo. Traza el zigzag en el QTE.', element: 'logica', kind: 'attack', shape: 'area', range: 3, area: 1, power: 9, cost: 3, cooldown: 2, fx: 'blast', qte: 'trazar', qteFigura: 'zigzag', color: '#3a7ab8' },
  { id: 'daily_15', name: 'Daily de 15 minutos', icon: 'onda', field: 'programacion', description: 'Una reunión que dura una hora y aturde a todos alrededor.', element: 'ingenio', kind: 'attack', shape: 'around', range: 0, area: 2, power: 5, cost: 3, cooldown: 2, fx: 'aura', qte: 'ritmo', status: [{ id: 'aturdido', turns: 1, chance: 0.35 }], color: '#c87a3a' },
  { id: 'error_linea_1', name: 'Error en la línea 1', icon: 'lanza', field: 'programacion', description: 'Señala el error exacto… o eso cree: apunta a los blancos que parpadean.', element: 'logica', kind: 'attack', shape: 'line', range: 6, power: 8, cost: 3, cooldown: 2, fx: 'beam', qte: 'blancos', color: '#b84a3a' },
  { id: 'cliente_cambio', name: 'El cliente cambió de idea', icon: 'proyectil', field: 'programacion', description: 'Un requisito que cambia de rumbo a medio camino. Elige bien el concepto en el QTE.', element: 'ingenio', kind: 'attack', shape: 'single', range: 5, power: 7, cost: 2, cooldown: 1, fx: 'bolt', qte: 'concepto', concept: 'criterios_aceptacion', color: '#6a8aa8' },
  { id: 'deadlock', name: 'Deadlock', field: 'programacion', description: 'Te deja esperando algo que nunca llega. Puede aturdirte.', element: 'logica', kind: 'attack', shape: 'single', range: 4, power: 6, cost: 2, cooldown: 1, fx: 'bolt', status: [{ id: 'aturdido', turns: 1, chance: 0.25 }], color: '#5a8a3a' },
  { id: 'select_estrella', name: 'SELECT *', field: 'programacion', description: 'Trae todas las columnas de todo lo que tiene cerca. Pesadísimo.', element: 'logica', kind: 'attack', shape: 'around', range: 0, area: 2, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#3a7ab8' },
  { id: 'story_points', name: 'Ocho puntos de historia', field: 'programacion', description: '«Esto es un ocho, mínimo». Una estimación que cae pesada.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 6, cost: 2, cooldown: 1, fx: 'bolt', color: '#c87a3a' },
  { id: 'se_esperaba', name: 'Se esperaba «;»', field: 'programacion', description: 'Un error de compilación que te frena en seco.', element: 'logica', kind: 'attack', shape: 'single', range: 4, power: 6, cost: 2, cooldown: 1, fx: 'bolt', color: '#b84a3a' },
  { id: 'clausula', name: 'Cláusula 4.2.b', field: 'programacion', description: 'La letra chica del contrato, en línea recta hacia ti.', element: 'ingenio', kind: 'attack', shape: 'line', range: 4, power: 6, cost: 2, cooldown: 2, fx: 'beam', color: '#6a8aa8' },
  { id: 'ping_muerte', name: 'Ping de la muerte', icon: 'proyectil', field: 'programacion', description: 'Paquetes al compás: ¿responde? ¿responde? ¿responde?', element: 'logica', kind: 'attack', shape: 'single', range: 5, power: 2, hits: 3, cost: 2, cooldown: 2, fx: 'bolt', qte: 'ritmo', color: '#3ec8c8' },
  { id: 'join_todos', name: 'JOIN a todos', icon: 'onda', field: 'programacion', description: 'Une las tablas de todo lo que hay cerca y les pega juntos. Recuerda las columnas en el QTE.', element: 'logica', kind: 'attack', shape: 'around', range: 0, area: 2, power: 7, cost: 3, cooldown: 2, fx: 'aura', qte: 'memoria', color: '#3a7ab8' },
  { id: 'madurez_5', name: 'Nivel de madurez 5', icon: 'atk', field: 'programacion', description: 'Cinco niveles de proceso cargados en un solo golpe. Carga y suelta a tiempo.', element: 'ingenio', kind: 'attack', shape: 'single', range: 1, power: 12, cost: 3, cooldown: 2, fx: 'slash', qte: 'cargar', color: '#8a6ad8' },
  { id: 'microservicios', name: 'Microservicios', icon: 'triple', field: 'programacion', description: 'Diez golpes chiquitos que se hablan por API. Escribe las teclas en orden.', element: 'logica', kind: 'attack', shape: 'single', range: 3, power: 2, hits: 5, cost: 3, cooldown: 2, fx: 'bolt', qte: 'secuencia', color: '#3ec88a' },
  { id: 'timeout', name: 'Tiempo de espera agotado', field: 'programacion', description: 'La respuesta nunca llega. Puede dejarte aturdido.', element: 'logica', kind: 'attack', shape: 'single', range: 4, power: 5, cost: 2, cooldown: 2, fx: 'bolt', status: [{ id: 'aturdido', turns: 1, chance: 0.15 }], color: '#3ec8c8' },
  { id: 'rollback', name: 'ROLLBACK', field: 'programacion', description: 'Deshace el último golpe que recibió: se cura un poco.', element: 'logica', kind: 'heal', shape: 'self', range: 0, power: 8, cost: 3, cooldown: 3, fx: 'heal', color: '#3a7ab8' },
  { id: 'no_conformidad', name: 'No conformidad', field: 'programacion', description: 'Un hallazgo de auditoría, en línea recta.', element: 'ingenio', kind: 'attack', shape: 'line', range: 4, power: 6, cost: 2, cooldown: 2, fx: 'beam', color: '#8a6ad8' },
  { id: 'acoplamiento_alto', name: 'Acoplamiento alto', field: 'programacion', description: 'Todo depende de todo: el golpe salpica alrededor.', element: 'logica', kind: 'attack', shape: 'around', range: 0, area: 2, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#3ec88a' },
  { id: 'tabla_verdad', name: 'Tabla de verdad', icon: 'triple', field: 'programacion', description: 'V, F, F, V: recuerda la tabla y cada fila es un golpe.', element: 'logica', kind: 'attack', shape: 'single', range: 1, power: 3, hits: 4, cost: 2, cooldown: 1, fx: 'slash', qte: 'memoria', color: '#3ec88a' },
  // Solo de los profes en el examen
  { id: 'puntero_colgante', name: 'Puntero colgante', field: 'programacion', description: 'Apunta a memoria que ya se liberó: el rayo pega donde no debería.', element: 'logica', kind: 'attack', shape: 'line', range: 4, power: 6, cost: 2, cooldown: 2, fx: 'beam', color: '#e8323c' },
  { id: 'requisito_nuevo', name: 'Requisito de último minuto', field: 'programacion', description: '«Ah, y también tiene que funcionar sin internet». Llega volando.', element: 'ingenio', kind: 'attack', shape: 'single', range: 4, power: 6, cost: 2, cooldown: 1, fx: 'bolt', color: '#4a9ad8' },
  { id: 'pantallazo_azul', name: 'Pantallazo azul', field: 'programacion', description: 'Todo se pone azul de golpe. Puede dejarte aturdido.', element: 'logica', kind: 'attack', shape: 'area', range: 4, area: 1, power: 6, cost: 2, cooldown: 2, fx: 'blast', status: [{ id: 'aturdido', turns: 1, chance: 0.2 }], color: '#2a5ad8' },
  { id: 'get_set', name: 'get() y set()', field: 'programacion', description: 'Dos llamadas seguidas, una para leer y otra para cambiar.', element: 'logica', kind: 'attack', shape: 'single', range: 4, power: 3, hits: 2, cost: 2, cooldown: 1, fx: 'bolt', color: '#f89820' },
  { id: 'flecha_herencia', name: 'Flecha de herencia', field: 'programacion', description: 'Una flecha con triángulo que atraviesa todo hasta la clase madre.', element: 'ingenio', kind: 'attack', shape: 'line', range: 5, power: 6, cost: 2, cooldown: 2, fx: 'beam', color: '#8a6ad8' },
  { id: 'contrarreciproco', name: 'Contrarrecíproco', field: 'programacion', description: 'Si no q, entonces no p: el golpe cae justo donde no lo esperabas.', element: 'logica', kind: 'attack', shape: 'area', range: 4, area: 1, power: 6, cost: 2, cooldown: 2, fx: 'blast', color: '#3ec88a' },
];

// ----- Profes (apodos provisionales) -----

const jefe = { boss: true as const, kind: 'jefe' as const, growth: { hp: 9, atk: 1.1, def: 0.5 } };

export const CURSO_UNITS: UnitDef[] = [
  {
    id: 'profe_puntero', name: 'El Profe Puntero', title: 'Lenguaje de Programación I', field: 'programacion',
    model: { skin: '#c89070', body: '#3a3a48', legs: '#2a2a34', accent: '#e8323c', hair: { style: 'buzz', color: '#3a2a1a' }, top: 'jacket', accessories: ['glasses', 'goatee'], mouth: 'serious', brow: 'thick', gear: { main: { shape: 'marker', color: '#e8323c' } } },
    stats: { hp: 66, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 80, coins: 40,
    element: 'logica', resist: { logica: 1.2 }, abilities: ['seg_fault', 'puntero_colgante'],
    special: { name: 'delete[] todo', shout: '¡Esa memoria no es suya! ¡Libere lo que pidió!', color: '#e8323c', every: 10, steps: [
      { kind: 'zones', pattern: 'ajedrez', power: 5 }, { kind: 'ring', at: 1.2, count: 8, power: 4, waves: 2, gap: 0.6 }] },
    phases: [{ atHp: 0.5, name: 'Depurador', text: 'El profe abre el depurador: «Línea por línea. ¿Dónde está el error?»', minijuego: 'reparar',
      arena: { sky: '#1a1014', fog: '#2a1418', light: '#e8323c' }, haste: 1.1 }],
    exam: ['puntero', 'memoria_dinamica', 'referencia', 'struct', 'archivos'],
    bio: 'Señala todo con el dedo, hasta cuando saluda. Su pregunta favorita: «¿Y eso a dónde apunta?». Revisa que cada new tenga su delete.',
    lesson: 'Un puntero guarda una dirección de memoria. Con * se llega a lo apuntado; con new se pide memoria y con delete se devuelve. Si tocas memoria que no es tuya, el programa revienta: Segmentation Fault.',
  },
  {
    id: 'profe_cascada', name: 'La Profe Cascada', title: 'Introducción a la Ingeniería de Software', field: 'programacion',
    model: { skin: '#d8a882', body: '#2a5a8a', legs: '#2a2a38', accent: '#4a9ad8', hair: { style: 'long', color: '#5a3a1a' }, top: 'suit', accessories: ['earrings'], mouth: 'smile', lashes: true, gear: { main: { shape: 'clipboard', color: '#e8e8e8' } } },
    stats: { hp: 62, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 80, coins: 40,
    element: 'ingenio', resist: { ingenio: 1.2 }, abilities: ['funciona_mi_maquina', 'requisito_nuevo'],
    special: { name: 'Modelo en cascada', shout: 'Primero requisitos, después diseño, después código. ¡En ese orden!', color: '#4a9ad8', every: 10, steps: [
      { kind: 'rain', count: 3, power: 5, target: 'player' }, { kind: 'rain', at: 0.8, count: 3, power: 5, target: 'player' }, { kind: 'rain', at: 1.6, count: 3, power: 5, target: 'player' }] },
    phases: [{ atHp: 0.5, name: 'Cambio de requisitos', text: '«El cliente cambió de idea». La profe cambia de método: ¡ahora todo es ágil y en sprints!', minijuego: 'duelo',
      arena: { sky: '#101a2a', fog: '#14243a', light: '#4a9ad8' }, haste: 1.15 }],
    exam: ['ciclo_vida', 'requisitos', 'cascada', 'agil', 'pruebas_sw', 'mantenimiento'],
    bio: 'Ama los procesos ordenados: todo en etapas, todo documentado. Lleva un portapapeles con el cronograma del semestre al día.',
    lesson: 'Programar es solo una parte de hacer software: antes hay que entender qué se necesita (requisitos) y pensar cómo hacerlo; después, probarlo y mantenerlo. Cascada lo hace en orden; los métodos ágiles, en ciclos cortos.',
  },
  {
    id: 'profe_reinicio', name: 'El Profe Reinicio', title: 'Informática', field: 'programacion',
    model: { skin: '#b07a52', body: '#e8e8e8', legs: '#3a3a44', accent: '#3ec8c8', hair: { style: 'bald', color: '#2a1a12' }, top: 'vest', build: 'fat', accessories: ['mustache', 'glasses'], mouth: 'grin', gear: { main: { shape: 'laptop', color: '#3ec8c8' } } },
    stats: { hp: 62, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 80, coins: 40,
    element: 'logica', resist: { logica: 1.2 }, abilities: ['reiniciarlo', 'pantallazo_azul'],
    special: { name: 'Ctrl + Alt + Supr', shout: '¿Probaste apagarlo y volverlo a prender?', color: '#3ec8c8', every: 10, steps: [
      { kind: 'pull', duration: 1 }, { kind: 'zones', at: 1, pattern: 'anillos', power: 6 }] },
    phases: [{ atHp: 0.5, name: 'Modo consola', text: 'El profe cierra las ventanas: «Ahora, sin mouse. Todo por la terminal».', minijuego: 'terminal',
      arena: { sky: '#0a1a1a', fog: '#102828', light: '#3ec8c8' }, haste: 1.1 }],
    exam: ['hardware', 'sistema_operativo', 'unidades_info', 'rutas_archivos', 'redes_basico', 'seguridad_basica', 'sh_navegar', 'sh_archivos'],
    bio: 'Arregla todo reiniciándolo, y casi siempre funciona. Sabe de memoria qué hace cada cable del laboratorio.',
    lesson: 'Una computadora es hardware (procesador, memoria, disco) y software (el sistema operativo y los programas). Los archivos viven en carpetas, y la ruta dice dónde están.',
  },
  {
    id: 'profe_instancia', name: 'La Profe Instancia', title: 'Lenguaje de Programación II', field: 'programacion',
    model: { skin: '#e0b894', body: '#5382a1', legs: '#2a2a3a', accent: '#f89820', hair: { style: 'bob', color: '#1a1410' }, top: 'turtleneck', accessories: ['glasses', 'scarf'], accessoryColor: '#f89820', mouth: 'smile', lashes: true, gear: { main: { shape: 'mug', color: '#f89820' } } },
    stats: { hp: 64, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 95, coins: 48,
    element: 'logica', resist: { logica: 1.2 }, abilities: ['new_clase', 'get_set'],
    special: { name: 'new, new, new', shout: '¡Todo es un objeto! Hasta usted. Hasta yo. ¡new!', color: '#f89820', every: 10, steps: [
      { kind: 'clones', count: 2, duration: 5 }, { kind: 'ring', at: 0.5, count: 6, power: 3 }] },
    phases: [{ atHp: 0.5, name: 'Excepción', text: 'Algo lanzó una excepción. «Encuentre la línea mala antes de que llegue a main».', minijuego: 'reparar',
      arena: { sky: '#1a140a', fog: '#2a2010', light: '#f89820' }, haste: 1.1 }],
    exam: ['java_clase_objeto', 'java_constructor', 'java_encapsulamiento', 'java_extends', 'java_override', 'java_interface'],
    bio: 'Siempre con una taza de café y un ejemplo de objetos: «Un Perro es una clase; Firulais, una instancia». Manda las prácticas al Café de Java.',
    lesson: 'Una clase es el molde y un objeto es lo que sale del molde con new. Los atributos van privados y se tocan con métodos; las clases hijas heredan con extends y cambian lo suyo con @Override.',
  },
  {
    id: 'profe_diagrama', name: 'El Profe Diagrama', title: 'Fundamentos de Diseño de Software', field: 'programacion',
    model: { skin: '#c89070', body: '#4a3a6a', legs: '#2a2a38', accent: '#8a6ad8', hair: { style: 'curly', color: '#2a1a12' }, top: 'shirt', accessories: ['bowtie', 'stubble'], accessoryColor: '#8a6ad8', mouth: 'serious', brow: 'raised', gear: { main: { shape: 'chalk', color: '#ffffff' } } },
    stats: { hp: 64, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 95, coins: 48,
    element: 'ingenio', resist: { ingenio: 1.2 }, abilities: ['diagrama_uml', 'flecha_herencia'],
    special: { name: 'Diagrama de clases', shout: 'Antes de escribir una línea, ¡dibújeme las cajitas!', color: '#8a6ad8', every: 10, steps: [
      { kind: 'beams', count: 3, power: 5, duration: 3 }] },
    phases: [{ atHp: 0.5, name: 'Del diagrama al código', text: 'El profe pega un diagrama UML en la pizarra: «Ahora pásemelo a código, hueco por hueco».', minijuego: 'clase',
      arena: { sky: '#140a1a', fog: '#20142a', light: '#8a6ad8' }, haste: 1.1 }],
    exam: ['uml_clases', 'casos_uso', 'relaciones_uml', 'cohesion_acoplamiento', 'responsabilidad_unica', 'patron_diseno', 'java_encapsulamiento', 'java_extends', 'java_interface'],
    bio: 'Dibuja cajitas y flechas en todo: en la pizarra, en las mesas, en las servilletas de la cafetería. Dice que un buen diagrama ahorra mil líneas.',
    lesson: 'Diseñar es decidir qué clases hay, qué hace cada una y cómo se relacionan, antes de programar. Lo bueno: clases con una sola responsabilidad, que dependan poco entre sí.',
  },
  {
    id: 'profe_tautologia', name: 'La Profe Tautología', title: 'Matemática Discreta y lógica computacional', field: 'programacion',
    model: { skin: '#b88a68', body: '#2a6a4a', legs: '#2a2a38', accent: '#3ec88a', hair: { style: 'ponytail', color: '#2a1a12' }, top: 'labcoat', accessories: ['glasses'], mouth: 'smile', lashes: true, gear: { main: { shape: 'book', color: '#3ec88a' } } },
    stats: { hp: 70, atk: 8, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 95, coins: 48,
    element: 'logica', resist: { logica: 1.2 }, abilities: ['tabla_verdad', 'contrarreciproco'],
    special: { name: 'p ∧ ¬p', shout: 'Si llueve, entonces hay nubes. ¿Y al revés? ¡Piénselo!', color: '#3ec88a', every: 10, steps: [
      { kind: 'zones', pattern: 'cruz', power: 5 }, { kind: 'zones', at: 1.2, pattern: 'x', power: 5 }] },
    phases: [{ atHp: 0.5, name: 'Demostración', text: '«Demuéstrelo». La profe responde más rápido que nunca: duelo de lógica.', minijuego: 'duelo',
      arena: { sky: '#0a1a12', fog: '#10281a', light: '#3ec88a' }, haste: 1.15 }],
    exam: ['proposicion', 'conectivos', 'implicacion', 'tabla_verdad', 'conjuntos', 'bases_numericas'],
    bio: 'Responde todo con lógica, hasta «¿vamos a almorzar?» («depende del valor de verdad de tener hambre»). Nunca se equivoca en una tabla de verdad.',
    lesson: 'La lógica es la base de las condiciones de un programa: ∧ es &&, ∨ es || y ¬ es !. Una tabla de verdad prueba todas las combinaciones, como un buen conjunto de pruebas.',
  },
  {
    id: 'profe_pila', name: 'La Profe Pila', title: 'Estructura de Datos', field: 'programacion',
    model: { skin: '#d8a882', body: '#8a5a2a', legs: '#2a2a38', accent: '#e8a83a', hair: { style: 'bun', color: '#3a2a1a' }, top: 'jacket', accessories: ['glasses', 'earrings'], mouth: 'smile', lashes: true, gear: { main: { shape: 'book', color: '#e8a83a' } } },
    stats: { hp: 64, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 110, coins: 55,
    element: 'logica', resist: { logica: 1.2 }, abilities: ['push_pop', 'stack_overflow'],
    special: { name: 'Stack Overflow', shout: '¡Lo último que entra es lo primero que sale! ¡Push, push, push… pop!', color: '#e8a83a', every: 10, steps: [
      { kind: 'ring', count: 6, power: 3, waves: 3, gap: 0.6, spin: 0.3 }] },
    phases: [{ atHp: 0.5, name: 'Pilas y colas', text: 'La profe apila los exámenes y los reparte: «¿Cuál sale ahora? ¡Rápido!»', minijuego: 'estructura',
      arena: { sky: '#1a140a', fog: '#2a2010', light: '#e8a83a' }, haste: 1.1 }],
    exam: ['pila', 'cola', 'lista_enlazada', 'arbol_binario', 'tabla_hash', 'cola_prioridad'],
    bio: 'Tiene una pila de exámenes en el escritorio y los revisa de arriba hacia abajo: «el último que entregó es el primero que reviso». Nadie sabe si es justo.',
    lesson: 'Una estructura de datos es una forma de guardar datos pensada para cierto uso: la pila saca el último, la cola el primero, el árbol busca rápido y la tabla hash encuentra al instante.',
  },
  {
    id: 'profe_bigo', name: 'El Profe Big O', title: 'Análisis y Diseño de Algoritmos', field: 'programacion',
    model: { skin: '#b88a68', body: '#3a2a4a', legs: '#2a2a34', accent: '#d84a8a', hair: { style: 'sidepart', color: '#1a1410' }, top: 'suit', accessories: ['glasses', 'full_beard'], mouth: 'serious', brow: 'raised', gear: { main: { shape: 'chalk', color: '#ffffff' } } },
    stats: { hp: 64, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 110, coins: 55,
    element: 'logica', resist: { logica: 1.2 }, abilities: ['o_log_n', 'fuerza_bruta'],
    special: { name: 'Divide y vencerás', shout: '¡Su algoritmo es O(n²)! Le enseño uno O(log n).', color: '#d84a8a', every: 10, steps: [
      { kind: 'rain', count: 2, power: 4, target: 'player' }, { kind: 'rain', at: 0.7, count: 4, power: 4, target: 'player' }, { kind: 'rain', at: 1.4, count: 6, power: 4, target: 'arena' }] },
    phases: [{ atHp: 0.5, name: 'Peor caso', text: '«Analicemos el peor caso». El profe acelera: duelo de complejidades.', minijuego: 'duelo',
      arena: { sky: '#1a0a14', fog: '#2a1020', light: '#d84a8a' }, haste: 1.15 }],
    exam: ['big_o', 'busqueda_binaria', 'divide_venceras', 'algoritmo_voraz', 'prog_dinamica', 'ordenamiento_eficiente'],
    bio: 'Mide todo en complejidad, hasta la fila de la cafetería («O(n), qué lentitud»). Escribe con tiza y nunca borra: sobreescribe.',
    lesson: 'No basta con que un programa funcione: tiene que escalar. La notación O dice cómo crece el trabajo con los datos, y las técnicas (divide y vencerás, voraz, dinámica) ayudan a bajarlo.',
  },
  {
    id: 'profe_cinta', name: 'La Profe Cinta', title: 'Teoría de la Computación', field: 'programacion',
    model: { skin: '#e0b894', body: '#2a4a5a', legs: '#2a2a38', accent: '#5ab8d8', hair: { style: 'curly', color: '#5a3a1a' }, top: 'coat', accessories: ['scarf', 'glasses'], accessoryColor: '#5ab8d8', mouth: 'smile', lashes: true, gear: { main: { shape: 'scroll', color: '#f4f0e8' } } },
    stats: { hp: 64, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 110, coins: 55,
    element: 'logica', resist: { logica: 1.2 }, abilities: ['maquina_turing', 'se_detiene'],
    special: { name: 'El problema de la parada', shout: '¿Este ataque termina o sigue para siempre? ¡Nadie puede saberlo!', color: '#5ab8d8', every: 10, steps: [
      { kind: 'slow', duration: 1.5 }, { kind: 'zones', at: 0.4, pattern: 'lineas', power: 5 }] },
    phases: [{ atHp: 0.5, name: 'Estados', text: 'La profe se vuelve un autómata: «Lea la cadena. ¿Acepta o rechaza?»', minijuego: 'automata',
      arena: { sky: '#0a141a', fog: '#10202a', light: '#5ab8d8' }, haste: 1.1 }],
    exam: ['alfabeto_cadena', 'automata_finito', 'expresion_regular', 'gramatica', 'maquina_turing', 'indecidible'],
    bio: 'Lleva una cinta de papel larguísima enrollada y la lee símbolo por símbolo. Dice que todo, hasta una conversación, es un autómata con estados.',
    lesson: 'La teoría de la computación pregunta qué se puede calcular. Los autómatas reconocen lenguajes simples, las máquinas de Turing todo lo calculable, y hay problemas que ninguna máquina resuelve.',
  },
  {
    id: 'profe_kernel', name: 'El Profe Kernel', title: 'Sistemas Operativos', field: 'programacion',
    model: { skin: '#c89070', body: '#2a2a30', legs: '#2a2a34', accent: '#5a8a3a', hair: { style: 'messy', color: '#2a1a12' }, top: 'jacket', accessories: ['beard', 'glasses'], mouth: 'serious', brow: 'thick', gear: { main: { shape: 'laptop', color: '#5a8a3a' } } },
    stats: { hp: 64, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 125, coins: 60,
    element: 'logica', resist: { logica: 1.2 }, abilities: ['kill_9', 'deadlock'],
    special: { name: 'Cambio de contexto', shout: '¡Se le acabó el quantum! ¡Al final de la cola!', color: '#5a8a3a', every: 10, steps: [
      { kind: 'charge', times: 2, power: 4 }, { kind: 'zones', at: 1.6, pattern: 'ajedrez', power: 4 }] },
    phases: [{ atHp: 0.5, name: 'Planificador', text: 'El profe abre el administrador de tareas: «¿Quién usa la CPU ahora? Decida usted».', minijuego: 'planificador',
      arena: { sky: '#0a140a', fog: '#102010', light: '#5a8a3a' }, haste: 1.1 }],
    exam: ['proceso', 'planificacion_cpu', 'interbloqueo', 'memoria_virtual', 'concurrencia', 'kernel'],
    bio: 'Usa Linux desde que tiene memoria y la terminal es su casa. Cuando algo se cuelga, no reinicia: lo mata con kill -9.',
    lesson: 'El sistema operativo reparte la computadora entre todos los programas: decide quién usa la CPU, cuánta memoria le toca a cada uno y evita que se pisen.',
  },
  {
    id: 'profe_llave', name: 'La Profe Llave', title: 'Base de Datos I', field: 'programacion',
    model: { skin: '#d8a882', body: '#2a4a6a', legs: '#2a2a38', accent: '#3a7ab8', hair: { style: 'ponytail', color: '#1a1410' }, top: 'suit', accessories: ['glasses', 'collar'], accessoryColor: '#e8c040', mouth: 'smile', lashes: true, gear: { main: { shape: 'tablet', color: '#3a7ab8' } } },
    stats: { hp: 72, atk: 8, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 125, coins: 60,
    element: 'logica', resist: { logica: 1.2 }, abilities: ['drop_table', 'select_estrella'],
    special: { name: 'Normalizar', shout: '¡Ese dato está repetido! ¡Cada cosa en su tabla!', color: '#3a7ab8', every: 10, steps: [
      { kind: 'zones', pattern: 'lineas', power: 5 }, { kind: 'zones', at: 1.2, pattern: 'cruz', power: 5 }] },
    phases: [{ atHp: 0.5, name: 'Modelo entidad-relación', text: 'La profe dibuja cajas y rombos en el aire: «Antes de las tablas, el modelo. ¿Uno a muchos o muchos a muchos?»', minijuego: 'er',
      arena: { sky: '#0a1020', fog: '#101a30', light: '#3a7ab8' }, haste: 1.1 }],
    exam: ['modelo_relacional', 'llave_primaria', 'llave_foranea', 'entidad_relacion', 'normalizacion', 'sql_select'],
    bio: 'Lleva un llavero enorme colgado del cuello: «cada tabla tiene su llave». Se sabe la base de datos de la universidad de memoria, con sus llaves foráneas.',
    lesson: 'Una base de datos guarda la información en tablas relacionadas por llaves. Primero se modela (entidades y relaciones), después se normaliza para no repetir datos y al final se consulta con SQL.',
  },
  {
    id: 'profe_sprint', name: 'El Profe Sprint', title: 'Métodos de Software', field: 'programacion',
    model: { skin: '#b07850', body: '#c87a3a', legs: '#2a2a38', accent: '#f4f0e8', hair: { style: 'undercut', color: '#1a1410' }, top: 'shirt', build: 'slim', accessories: ['cap'], accessoryColor: '#c87a3a', mouth: 'grin', gear: { main: { shape: 'clipboard', color: '#f4f0e8' } } },
    stats: { hp: 64, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 125, coins: 60,
    element: 'ingenio', resist: { ingenio: 1.2 }, abilities: ['daily_15', 'story_points'],
    special: { name: 'Sprint de dos semanas', shout: '¡Lo que no está en el tablero, no existe! ¡Sprint!', color: '#c87a3a', every: 10, steps: [
      { kind: 'charge', times: 3, power: 5 }] },
    phases: [{ atHp: 0.5, name: 'Retrospectiva', text: '«¿Qué salió mal en esta pelea?» El profe se para frente a la pizarra: duelo de métodos.', minijuego: 'duelo',
      arena: { sky: '#1a100a', fog: '#2a1a10', light: '#c87a3a' }, haste: 1.15 }],
    exam: ['scrum_roles', 'historia_usuario', 'kanban', 'estimacion', 'tdd', 'retrospectiva'],
    bio: 'Da clase de pie, como en una daily, y todo lo anota en post-its de colores. Tiene un tablero Kanban hasta para su almuerzo.',
    lesson: 'Los métodos de software organizan cómo trabaja un equipo: qué se hace primero, cuánto cuesta, cómo se sabe que está terminado y cómo se mejora el proceso en cada vuelta.',
  },
  {
    id: 'profe_token', name: 'La Profe Token', title: 'Compiladores', field: 'programacion',
    model: { skin: '#e0b894', body: '#5a2a2a', legs: '#2a2a34', accent: '#b84a3a', hair: { style: 'bangs', color: '#3a1a12' }, top: 'turtleneck', accessories: ['glasses'], mouth: 'serious', lashes: true, gear: { main: { shape: 'marker', color: '#b84a3a' } } },
    stats: { hp: 58, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 125, coins: 60,
    element: 'logica', resist: { logica: 1.2 }, abilities: ['error_linea_1', 'se_esperaba'],
    special: { name: 'Árbol sintáctico', shout: '¡Token, token, token! ¡Y ahora, el árbol!', color: '#b84a3a', every: 10, steps: [
      { kind: 'beams', count: 3, power: 4, duration: 3 }] },
    phases: [{ atHp: 0.5, name: 'Analizador léxico', text: 'La profe parte su ataque en tokens: «Léalo como un autómata. ¿Es un token válido o no?»', minijuego: 'automata',
      arena: { sky: '#1a0a0a', fog: '#2a1010', light: '#b84a3a' }, haste: 1.1 }],
    exam: ['analisis_lexico', 'analisis_sintactico', 'analisis_semantico', 'tabla_simbolos', 'optimizacion', 'compilador_interprete'],
    bio: 'Lee todo partiéndolo en tokens, hasta los avisos del pasillo. Corrige los exámenes con un marcador rojo y una sola frase: «error en la línea 1».',
    lesson: 'Un compilador traduce el código a lo que entiende la máquina, en etapas: tokens (léxico), árbol (sintáctico), sentido (semántico), mejoras (optimización) y código final.',
  },
  {
    id: 'profe_contrato', name: 'El Profe Contrato', title: 'Requisitos y métodos formales de Software', field: 'programacion',
    model: { skin: '#c89070', body: '#3a3a3a', legs: '#2a2a2a', accent: '#6a8aa8', hair: { style: 'sidepart', color: '#8a8a88' }, top: 'suit', accessories: ['bowtie', 'mustache'], accessoryColor: '#6a8aa8', mouth: 'serious', brow: 'raised', gear: { main: { shape: 'scroll', color: '#f4f0e8' } } },
    stats: { hp: 60, atk: 6, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 125, coins: 60,
    element: 'ingenio', resist: { ingenio: 1.2 }, abilities: ['cliente_cambio', 'clausula'],
    special: { name: 'Requisitos cambiantes', shout: '¿Rápido? ¿Qué es «rápido»? ¡Defínamelo con un número!', color: '#6a8aa8', every: 10, steps: [
      { kind: 'pull', duration: 0.8 }, { kind: 'ring', at: 0.9, count: 8, power: 3 }] },
    phases: [{ atHp: 0.5, name: 'Letra chica', text: '«Precondición: usted responde bien». El profe saca el contrato: duelo de especificaciones.', minijuego: 'duelo',
      arena: { sky: '#0a0e14', fog: '#141a22', light: '#6a8aa8' }, haste: 1.15 }],
    exam: ['elicitacion', 'criterios_aceptacion', 'pre_postcondicion', 'invariante', 'especificacion_formal', 'trazabilidad'],
    bio: 'Habla como un contrato: con precondiciones y postcondiciones. Si le dices «rápido», te pregunta cuántos milisegundos.',
    lesson: 'Un requisito vago produce un sistema equivocado. Se descubren hablando con el cliente, se escriben de forma comprobable y, cuando importa mucho, se especifican con lógica para no dejar dudas.',
  },
  {
    id: 'profe_ping', name: 'El Profe Ping', title: 'Redes y Comunicación de Datos', field: 'programacion',
    model: { skin: '#c89070', body: '#2a5a5a', legs: '#2a2a34', accent: '#3ec8c8', hair: { style: 'buzz', color: '#2a1a12' }, top: 'jacket', accessories: ['antenna'], accessoryColor: '#3ec8c8', mouth: 'grin', gear: { main: { shape: 'whip', color: '#3ec8c8' } } },
    stats: { hp: 50, atk: 6, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 140, coins: 70,
    element: 'logica', resist: { logica: 1.2 }, abilities: ['ping_muerte', 'timeout'],
    special: { name: 'Tormenta de broadcast', shout: '¡Mensaje para todos los de la red! ¡Todos! ¡A la vez!', color: '#3ec8c8', every: 10, steps: [
      { kind: 'ring', count: 8, power: 3 }] },
    phases: [{ atHp: 0.5, name: 'Encapsulado', text: 'El profe se envuelve en sobres: «Cada capa pone el suyo. ¿Cuál va dónde?»', minijuego: 'capas',
      arena: { sky: '#0a1414', fog: '#102020', light: '#3ec8c8' }, haste: 1.1 }],
    exam: ['modelo_capas_red', 'direccion_ip', 'tcp_udp', 'dns', 'enrutamiento', 'puertos'],
    bio: 'Siempre con audífonos y un cable de red enrollado en la muñeca. Cuando le hablas, tarda un poquito en responder: «latencia», dice.',
    lesson: 'Una red manda mensajes en capas: la aplicación dice qué, el transporte cuida que llegue entero, la red busca el camino y el enlace lo lleva tramo a tramo.',
  },
  {
    id: 'profe_join', name: 'La Profe Join', title: 'Base de Datos II', field: 'programacion',
    model: { skin: '#d8a882', body: '#3a4a7a', legs: '#2a2a38', accent: '#3a7ab8', hair: { style: 'bun', color: '#4a2a1a' }, top: 'suit', accessories: ['glasses', 'earrings'], accessoryColor: '#e8c040', mouth: 'smile', lashes: true, gear: { main: { shape: 'tablet', color: '#3a7ab8' } } },
    stats: { hp: 74, atk: 8, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 140, coins: 70,
    element: 'logica', resist: { logica: 1.2 }, abilities: ['join_todos', 'rollback'],
    special: { name: 'Producto cartesiano', shout: '¡JOIN sin ON! ¡Todas las filas con todas las filas!', color: '#3a7ab8', every: 10, steps: [
      { kind: 'zones', pattern: 'ajedrez', power: 5 }, { kind: 'zones', at: 1.4, pattern: 'lineas', power: 4 }] },
    phases: [{ atHp: 0.5, name: 'Consulta en vivo', text: 'La profe proyecta dos tablas: «Arme la consulta. Si no da el resultado, no cuenta».', minijuego: 'sql',
      arena: { sky: '#0a0e1a', fog: '#10162a', light: '#3a7ab8' }, haste: 1.1 }],
    exam: ['sql_join', 'sql_group_by', 'transaccion', 'indice', 'vista_sql', 'nosql'],
    bio: 'Discípula de la Profe Llave. Junta todo con todo: a la cafetería va con tres grupos distintos y los presenta entre ellos.',
    lesson: 'Con varias tablas bien diseñadas, el trabajo está en consultarlas: JOIN las une, GROUP BY las resume, y las transacciones cuidan que nada quede a medias.',
  },
  {
    id: 'profe_madurez', name: 'El Profe Madurez', title: 'Evaluación de mejora y procesos de Software', field: 'programacion',
    model: { skin: '#b07850', body: '#4a3a6a', legs: '#2a2a2a', accent: '#8a6ad8', hair: { style: 'bald', color: '#2a1a12' }, top: 'suit', accessories: ['glasses', 'collar'], accessoryColor: '#8a6ad8', mouth: 'serious', brow: 'thick', gear: { main: { shape: 'clipboard', color: '#f4f0e8' } } },
    stats: { hp: 74, atk: 8, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 140, coins: 70,
    element: 'ingenio', resist: { ingenio: 1.2 }, abilities: ['madurez_5', 'no_conformidad'],
    special: { name: 'Auditoría sorpresa', shout: '¡Evidencias! ¿Dónde están las evidencias?', color: '#8a6ad8', every: 10, steps: [
      { kind: 'charge', times: 2, power: 5 }, { kind: 'zones', at: 1.4, pattern: 'cruz', power: 4 }] },
    phases: [{ atHp: 0.5, name: 'Nivel 3: definido', text: '«Su proceso está en nivel 1: puro heroísmo». El profe saca la lista de chequeo: duelo de procesos.', minijuego: 'duelo',
      arena: { sky: '#100a1a', fog: '#1a1028', light: '#8a6ad8' }, haste: 1.15 }],
    exam: ['cmmi', 'pdca', 'metricas_sw', 'calidad_iso', 'gestion_riesgos', 'revision_pares'],
    bio: 'Audita hasta su almuerzo con una lista de chequeo. Les pone nivel de madurez a los equipos, a los cursos y a las personas.',
    lesson: 'Un buen software sale de un buen proceso: se mide, se revisa, se aprende de los errores y se mejora un paso a la vez.',
  },
  {
    id: 'profe_monolito', name: 'El Profe Monolito', title: 'Arquitectura de Software', field: 'programacion',
    model: { skin: '#e0b894', body: '#5a5a5a', legs: '#3a3a3a', accent: '#3ec88a', hair: { style: 'sidepart', color: '#5a5a58' }, top: 'jacket', build: 'broad', accessories: ['beard'], mouth: 'smile', brow: 'raised', gear: { main: { shape: 'marker', color: '#3ec88a' } } },
    stats: { hp: 66, atk: 7, def: 3, mov: 3, spd: 6, energy: 8 }, ...jefe, xp: 140, coins: 70,
    element: 'logica', resist: { logica: 1.2 }, abilities: ['microservicios', 'acoplamiento_alto'],
    special: { name: 'Migración a microservicios', shout: '¡Me parto en diez! ¡Y cada uno con su base de datos!', color: '#3ec88a', every: 10, steps: [
      { kind: 'beams', count: 3, power: 4, duration: 3 }, { kind: 'ring', at: 1.2, count: 6, power: 2 }] },
    phases: [{ atHp: 0.5, name: 'Tres capas', text: 'El profe se divide en pisos: presentación, negocio y datos. «¿Dónde va cada cosa?»', minijuego: 'capas',
      arena: { sky: '#0a140e', fog: '#102018', light: '#3ec88a' }, haste: 1.1 }],
    exam: ['arquitectura_capas', 'cliente_servidor', 'mvc', 'microservicios_arq', 'api_rest', 'acoplamiento'],
    bio: 'Grande, tranquilo y difícil de mover. Defiende el monolito bien hecho («un buen monolito le gana a diez microservicios mal hechos»), aunque enseña los dos.',
    lesson: 'La arquitectura es cómo se reparte un sistema en partes y cómo se hablan. Bien repartido, un cambio toca una sola parte; mal repartido, rompe todo.',
  },
];

// ----- Aulas: clase y examen de cada curso -----

const DIA = { franja: ['manana', 'mediodia', 'tarde'] as ('manana' | 'mediodia' | 'tarde')[] };

interface Curso {
  /** Clave corta (flags curso_K, examen_K, aprobado_K). */
  k: string;
  profe: string;
  aula: string;
  x: number; z: number;
  level: number;
  /** Ataque firma que enseña al aprobar. */
  firma: string;
  /** Requisito para llevar el curso, con lo que dice el profe si falta. */
  req?: { flag: string; text: string };
  clase: DialogueLine[];
  reto: { concepts?: string[]; topics?: string[] };
  /** Lo que dice antes del examen final. */
  final: string;
  intro: DialogueLine[];
  /** Después de aprobar: una práctica opcional. */
  practica: { text: string; tipo: MinigameKind; title: string; concepts?: string[] };
}

const CURSOS: Curso[] = [
  {
    k: 'inf', profe: 'profe_reinicio', aula: 'Aula 403', x: 56, z: 15, level: 3, firma: 'reiniciarlo',
    clase: [
      { who: 'profe_reinicio', text: 'Informática. Antes de programar una computadora, hay que entenderla. Esto de aquí es la CPU: piensa. Esto, la RAM: recuerda, pero se olvida al apagar.' },
      { who: 'profe_reinicio', text: 'Y el disco guarda todo para siempre… hasta que se malogra. Por eso: copias de seguridad. Y contraseñas distintas, por favor.' },
      { who: 'profe_reinicio', text: 'A ver, unas preguntas. Si no sabe, reinicie la cabeza y vuelva a intentar.' },
    ],
    reto: { topics: ['informatica'] },
    final: 'El final de Informática es práctico: usted contra mí, y una terminal. ¿Listo?',
    intro: [{ who: 'profe_reinicio', text: 'Examen final. Si se le cuelga algo, ya sabe qué hacer. ¡Apagar y prender!' }],
    practica: { text: 'Duelo de preguntas de informática. Si se cuelga, reinicie.', tipo: 'duelo', title: 'Duelo de informática', concepts: ['hardware', 'sistema_operativo', 'unidades_info', 'rutas_archivos', 'redes_basico', 'seguridad_basica'] },
  },
  {
    k: 'lp1', profe: 'profe_puntero', aula: 'Aula 401', x: 47, z: 6, level: 3, firma: 'seg_fault',
    req: { flag: 'clase_1', text: 'Lenguaje de Programación I se lleva después de Introducción a la Programación. Primero apruebe con el Profe Punto y Coma, en el aula 201.' },
    clase: [
      { who: 'profe_puntero', text: 'Lenguaje de Programación I. Ya saben hacer variables. Hoy: ¿dónde viven? En la memoria, y cada casilla tiene una dirección.' },
      { who: 'profe_puntero', text: 'Un puntero guarda esa dirección. Con & la pido, con * llego a lo apuntado. Y si apunta a donde no debe…' },
      { who: 'profe_puntero', text: '…Segmentation Fault. Todo revienta. A ver, ¿a dónde apunta usted? Preguntas.' },
    ],
    reto: { concepts: ['puntero', 'memoria_dinamica', 'referencia', 'struct'] },
    final: 'El final es en esta aula. Traiga sus punteros bien inicializados. ¿Empezamos?',
    intro: [{ who: 'profe_puntero', text: 'Examen final. Todo lo que pida con new, me lo devuelve con delete. ¡Empiece!' }],
    practica: { text: 'Le dejé código con errores en la pizarra. Arréglelo antes de que reviente.', tipo: 'reparar', title: 'La pizarra de punteros', concepts: ['puntero', 'memoria_dinamica', 'referencia', 'struct', 'archivos'] },
  },
  {
    k: 'iis', profe: 'profe_cascada', aula: 'Aula 402', x: 47, z: 15, level: 3, firma: 'funciona_mi_maquina',
    clase: [
      { who: 'profe_cascada', text: 'Introducción a la Ingeniería de Software. Pregunta: ¿qué es lo primero que se hace en un proyecto? …No, no es programar.' },
      { who: 'profe_cascada', text: 'Es entender qué necesita el cliente: los requisitos. Después se diseña, se programa, se prueba, se entrega y se mantiene. Ese es el ciclo de vida.' },
      { who: 'profe_cascada', text: 'En cascada se hace en orden, una etapa tras otra. En ágil, en ciclos cortos. Hoy, preguntas. En ese orden.' },
    ],
    reto: { topics: ['ing_software'] },
    final: 'Según mi cronograma, hoy toca el examen final. ¿Requisitos cumplidos? ¿Empezamos?',
    intro: [{ who: 'profe_cascada', text: 'Fase uno del examen: usted contra mí. Fase dos: cuando el cliente cambie de idea. Siempre cambia.' }],
    practica: { text: 'Duelo de preguntas de ingeniería de software. El que responde primero y bien, gana.', tipo: 'duelo', title: 'Duelo de procesos', concepts: ['ciclo_vida', 'requisitos', 'cascada', 'agil', 'pruebas_sw', 'mantenimiento'] },
  },
  {
    k: 'lp2', profe: 'profe_instancia', aula: 'Aula 501', x: 47, z: 6, level: 4, firma: 'new_clase',
    req: { flag: 'aprobado_lp1', text: 'Lenguaje de Programación II se lleva después de Lenguaje de Programación I. Apruebe con el Profe Puntero, en el aula 401, y lo espero con café.' },
    clase: [
      { who: 'profe_instancia', text: 'Lenguaje de Programación II: Java y objetos. Una clase es un molde; un objeto, lo que sale del molde. new Perro() y ya tiene un perro.' },
      { who: 'profe_instancia', text: 'Los atributos van privados y se tocan con métodos: encapsulamiento. Y una clase puede heredar de otra con extends.' },
      { who: 'profe_instancia', text: 'Las prácticas son en el Café de Java: la computadora con la taza, en el laboratorio. Ahora, preguntas.' },
    ],
    reto: { topics: ['java_clases', 'java_herencia'] },
    final: 'El final de Programación II. Le aviso que yo instancio rápido. ¿Empezamos?',
    intro: [{ who: 'profe_instancia', text: 'Examen final. ¿Usted es una clase o un objeto? Hoy lo averiguamos. ¡new Examen()!' }],
    practica: { text: 'Le dejé código Java con errores en la pizarra. Arréglelo.', tipo: 'reparar', title: 'La pizarra de Java', concepts: ['java_clase_objeto', 'java_constructor', 'java_encapsulamiento', 'java_extends', 'java_override', 'java_interface'] },
  },
  {
    k: 'dis', profe: 'profe_diagrama', aula: 'Aula 502', x: 47, z: 15, level: 4, firma: 'diagrama_uml',
    req: { flag: 'aprobado_iis', text: 'Fundamentos de Diseño se lleva después de Introducción a la Ingeniería de Software. Apruebe con la Profe Cascada, en el aula 402.' },
    clase: [
      { who: 'profe_diagrama', text: 'Fundamentos de Diseño de Software. Antes de escribir código, se dibuja. Una caja por clase: nombre, atributos, métodos.' },
      { who: 'profe_diagrama', text: 'Las flechas dicen cómo se relacionan: herencia, composición, agregación. Y una regla de oro: cada clase, una sola responsabilidad.' },
      { who: 'profe_diagrama', text: 'Si su clase hace de todo, no es una clase: es un problema. Preguntas.' },
    ],
    reto: { topics: ['diseno'] },
    final: 'El final de Diseño: usted, yo, y un diagrama por pasar a código. ¿Empezamos?',
    intro: [{ who: 'profe_diagrama', text: 'Examen final. Usted es una caja; yo, una flecha de herencia. ¡Veamos quién hereda de quién!' }],
    practica: { text: 'Duelo de diseño: cajitas, flechas y patrones.', tipo: 'duelo', title: 'Duelo de diagramas', concepts: ['uml_clases', 'casos_uso', 'relaciones_uml', 'cohesion_acoplamiento', 'responsabilidad_unica', 'patron_diseno'] },
  },
  {
    k: 'mdl', profe: 'profe_tautologia', aula: 'Aula 503', x: 56, z: 15, level: 4, firma: 'tabla_verdad',
    clase: [
      { who: 'profe_tautologia', text: 'Matemática Discreta y lógica computacional. Una proposición es verdadera o falsa. «Hoy hay clase» es V. Lamentablemente.' },
      { who: 'profe_tautologia', text: 'Con ∧, ∨ y ¬ se arman fórmulas. Ustedes ya las usan: son el &&, el || y el ! de sus if. Una tabla de verdad prueba todas las combinaciones.' },
      { who: 'profe_tautologia', text: 'Si usted responde bien, entonces aprueba. ¿Y si aprueba, respondió bien? Piénselo. Preguntas.' },
    ],
    reto: { topics: ['discreta'] },
    final: 'Si está listo, entonces empezamos. ¿Está listo?',
    intro: [{ who: 'profe_tautologia', text: 'Examen final. Proposición: «usted aprueba». Vamos a calcular su valor de verdad.' }],
    practica: { text: 'Duelo de lógica: tablas de verdad, conjuntos y bases.', tipo: 'duelo', title: 'Duelo de lógica', concepts: ['proposicion', 'conectivos', 'implicacion', 'tabla_verdad', 'conjuntos', 'bases_numericas'] },
  },
  {
    k: 'ed', profe: 'profe_pila', aula: 'Aula 601', x: 47, z: 6, level: 5, firma: 'push_pop',
    req: { flag: 'aprobado_lp1', text: 'Estructura de Datos se lleva después de Lenguaje de Programación I: aquí todo son punteros. Apruebe con el Profe Puntero, en el aula 401.' },
    clase: [
      { who: 'profe_pila', text: 'Estructura de Datos. Hasta ahora guardaban todo en arreglos. Hoy aprenden que la forma de guardar cambia todo.' },
      { who: 'profe_pila', text: 'Una pila saca lo último que entró, como mis exámenes. Una cola saca lo primero, como la fila del banco. Y hay árboles, listas, tablas hash…' },
      { who: 'profe_pila', text: 'Pregunta: ¿qué examen reviso primero? …El último que llegó. Ahora, preguntas.' },
    ],
    reto: { topics: ['estructuras_datos'] },
    final: 'El final de Estructura de Datos. Apilo sus respuestas y las reviso al revés. ¿Empezamos?',
    intro: [{ who: 'profe_pila', text: 'Examen final. push(usted). Veamos cuánto aguanta antes del pop.' }],
    practica: { text: 'Le dejé pilas y colas para ordenar. ¿Cuál sale primero?', tipo: 'estructura', title: 'Pilas y colas', concepts: ['pila', 'cola', 'cola_prioridad'] },
  },
  {
    k: 'ada', profe: 'profe_bigo', aula: 'Aula 602', x: 47, z: 15, level: 5, firma: 'o_log_n',
    req: { flag: 'aprobado_lp2', text: 'Análisis y Diseño de Algoritmos se lleva después de Lenguaje de Programación II. Apruebe con la Profe Instancia, en el aula 501.' },
    clase: [
      { who: 'profe_bigo', text: 'Análisis y Diseño de Algoritmos. Su programa funciona. Felicitaciones. Ahora, ¿cuánto tarda con un millón de datos?' },
      { who: 'profe_bigo', text: 'Eso mide la O grande. Buscar uno por uno es O(n); partir a la mitad cada vez, O(log n). Con un millón: un millón de pasos contra veinte.' },
      { who: 'profe_bigo', text: 'El peor caso siempre llega, normalmente en el examen. Preguntas.' },
    ],
    reto: { topics: ['algoritmos_ada'] },
    final: 'El final de Algoritmos. Le advierto: mi peor caso es muy malo. ¿Empezamos?',
    intro: [{ who: 'profe_bigo', text: 'Examen final. Su tiempo de respuesta debe ser O(1). El mío es O(log n). Empiece.' }],
    practica: { text: 'Duelo de complejidades. El que calcula más rápido, gana.', tipo: 'duelo', title: 'Duelo de algoritmos', concepts: ['big_o', 'busqueda_binaria', 'divide_venceras', 'algoritmo_voraz', 'prog_dinamica', 'ordenamiento_eficiente'] },
  },
  {
    k: 'tc', profe: 'profe_cinta', aula: 'Aula 603', x: 56, z: 15, level: 5, firma: 'maquina_turing',
    req: { flag: 'aprobado_mdl', text: 'Teoría de la Computación se lleva después de Matemática Discreta. Apruebe con la Profe Tautología, en el aula 503.' },
    clase: [
      { who: 'profe_cinta', text: 'Teoría de la Computación. La pregunta del curso: ¿qué puede calcular una máquina? Y lo más raro: ¿qué NO puede?' },
      { who: 'profe_cinta', text: 'Empezamos por la máquina más simple: un autómata. Estados, flechas y una cadena que se lee letra por letra. Si termina en un estado final, la acepta.' },
      { who: 'profe_cinta', text: 'Un semáforo es un autómata. Una máquina de gaseosas, también. Usted, en esta clase, está en el estado «pregunta». Preguntas.' },
    ],
    reto: { topics: ['teoria_comp'] },
    final: 'El final de Teoría. Estado actual: «listo para el examen». ¿Acepta?',
    intro: [{ who: 'profe_cinta', text: 'Examen final. Leo su respuesta símbolo por símbolo. Si termina en un estado final, aprueba.' }],
    practica: { text: 'Le dejé autómatas en la pizarra. Léalos: ¿aceptan o rechazan?', tipo: 'automata', title: 'Autómatas en la pizarra' },
  },
  {
    k: 'so', profe: 'profe_kernel', aula: 'Aula 701', x: 47, z: 6, level: 6, firma: 'kill_9',
    req: { flag: 'aprobado_ada', text: 'Sistemas Operativos se lleva después de Análisis y Diseño de Algoritmos. Apruebe con el Profe Big O, en el aula 602.' },
    clase: [
      { who: 'profe_kernel', text: 'Sistemas Operativos. Abra el administrador de tareas: cientos de procesos, y una sola CPU con pocos núcleos. ¿Cómo se turnan?' },
      { who: 'profe_kernel', text: 'Eso decide el planificador. Y además: memoria para todos, archivos, y que dos procesos no se peleen por lo mismo… o se quedan trabados para siempre.' },
      { who: 'profe_kernel', text: 'Si algo no responde, se mata. kill -9. Pero primero, preguntas.' },
    ],
    reto: { topics: ['so'] },
    final: 'El final de Sistemas Operativos. Le asigno la CPU por un quantum. ¿Empezamos?',
    intro: [{ who: 'profe_kernel', text: 'Examen final. Proceso «usted» en estado listo. Pasando a ejecución…' }],
    practica: { text: 'Llegan procesos a la CPU. Planifíquelos usted.', tipo: 'planificador', title: 'El planificador', concepts: ['planificacion_cpu'] },
  },
  {
    k: 'bd', profe: 'profe_llave', aula: 'Aula 702', x: 47, z: 15, level: 6, firma: 'drop_table',
    req: { flag: 'aprobado_ed', text: 'Base de Datos I se lleva después de Estructura de Datos. Apruebe con la Profe Pila, en el aula 601.' },
    clase: [
      { who: 'profe_llave', text: 'Base de Datos I. Toda la universidad vive en tablas: alumnos, cursos, notas. Cada fila con su llave, que nunca se repite.' },
      { who: 'profe_llave', text: 'Antes de hacer tablas, se modela: entidades, relaciones y cardinalidad. Un alumno lleva muchos cursos; un curso tiene muchos alumnos. Muchos a muchos.' },
      { who: 'profe_llave', text: 'Y nunca, nunca, escriban DROP TABLE sin respaldo. Preguntas.' },
    ],
    reto: { topics: ['bd'] },
    final: 'El final de Base de Datos. SELECT * FROM usted WHERE preparado = true. ¿Empezamos?',
    intro: [{ who: 'profe_llave', text: 'Examen final. Si se le cae una tabla, espero que tenga respaldo.' }],
    practica: { text: 'Le dejé modelos para completar: ¿uno a muchos o muchos a muchos?', tipo: 'er', title: 'Modelos entidad-relación' },
  },
  {
    k: 'cmp', profe: 'profe_token', aula: 'Aula 703', x: 56, z: 15, level: 6, firma: 'error_linea_1',
    req: { flag: 'aprobado_tc', text: 'Compiladores se lleva después de Teoría de la Computación: aquí los autómatas trabajan de verdad. Apruebe con la Profe Cinta, en el aula 603.' },
    clase: [
      { who: 'profe_token', text: 'Compiladores. Cuando ustedes compilan, el código pasa por una fábrica: primero se parte en tokens, después se arma un árbol y después se revisa que tenga sentido.' },
      { who: 'profe_token', text: 'El que parte en tokens es un autómata, como los de Teoría. El que arma el árbol sigue una gramática. Y si algo falla… error en la línea 1.' },
      { who: 'profe_token', text: 'Token por token. Preguntas.' },
    ],
    reto: { topics: ['compiladores'] },
    final: 'El final de Compiladores. Su respuesta pasa por las cinco etapas. ¿Empezamos?',
    intro: [{ who: 'profe_token', text: 'Examen final. Análisis léxico de su estrategia: token inválido detectado. ¡Empiece!' }],
    practica: { text: 'Le dejé autómatas de un analizador léxico. ¿Ese token es válido?', tipo: 'automata', title: 'El analizador léxico', concepts: ['analisis_lexico', 'automata_finito'] },
  },
  {
    k: 'met', profe: 'profe_sprint', aula: 'Aula 801', x: 47, z: 6, level: 6, firma: 'daily_15',
    req: { flag: 'aprobado_dis', text: 'Métodos de Software se lleva después de Fundamentos de Diseño. Apruebe con el Profe Diagrama, en el aula 502.' },
    clase: [
      { who: 'profe_sprint', text: 'Métodos de Software. De pie, por favor: esto es una daily. ¿Qué hicieron ayer? ¿Qué harán hoy? ¿Qué los bloquea?' },
      { who: 'profe_sprint', text: 'Hoy: Scrum y Kanban, historias de usuario, estimar con puntos y no con horas, y probar antes de programar.' },
      { who: 'profe_sprint', text: 'Quince minutos, prometido. Preguntas.' },
    ],
    reto: { topics: ['metodos'] },
    final: 'El final de Métodos. Está en el backlog y le toca este sprint. ¿Empezamos?',
    intro: [{ who: 'profe_sprint', text: 'Examen final. Esta daily dura lo que yo diga. ¡Empiece!' }],
    practica: { text: 'Duelo de métodos ágiles. El que termina su sprint primero, gana.', tipo: 'duelo', title: 'Duelo de sprints', concepts: ['scrum_roles', 'historia_usuario', 'kanban', 'estimacion', 'tdd', 'retrospectiva'] },
  },
  {
    k: 'req', profe: 'profe_contrato', aula: 'Aula 802', x: 47, z: 15, level: 6, firma: 'cliente_cambio',
    req: { flag: 'aprobado_mdl', text: 'Requisitos y métodos formales se lleva después de Matemática Discreta: aquí la lógica se vuelve contrato. Apruebe con la Profe Tautología, en el aula 503.' },
    clase: [
      { who: 'profe_contrato', text: 'Requisitos y métodos formales. El cliente dice «quiero que sea rápido». ¿Cuánto es rápido? Si no tiene número, no es un requisito.' },
      { who: 'profe_contrato', text: 'Hoy: descubrir lo que el cliente necesita, escribirlo de forma comprobable y, cuando hace falta, con lógica: precondiciones, postcondiciones e invariantes.' },
      { who: 'profe_contrato', text: 'Precondición de esta clase: atender. Preguntas.' },
    ],
    reto: { topics: ['req_formales'] },
    final: 'El final de Requisitos. Firme aquí: precondición, haber estudiado. ¿Empezamos?',
    intro: [{ who: 'profe_contrato', text: 'Examen final. Cláusula primera: el que pierde, repite.' }],
    practica: { text: 'Duelo de especificaciones. Cada respuesta, comprobable.', tipo: 'duelo', title: 'Duelo de contratos', concepts: ['elicitacion', 'criterios_aceptacion', 'pre_postcondicion', 'invariante', 'especificacion_formal', 'trazabilidad'] },
  },
  {
    k: 'red', profe: 'profe_ping', aula: 'Aula 803', x: 56, z: 15, level: 7, firma: 'ping_muerte',
    req: { flag: 'aprobado_so', text: 'Redes se lleva después de Sistemas Operativos. Apruebe con el Profe Kernel, en el aula 701.' },
    clase: [
      { who: 'profe_ping', text: 'Redes y Comunicación de Datos. Cuando abres una página, tu mensaje viaja por diez aparatos en menos de lo que parpadeas. ¿Cómo no se pierde?' },
      { who: 'profe_ping', text: 'Por capas: la aplicación dice qué, el transporte cuida que llegue entero, la red busca el camino y el enlace lo lleva de un aparato al siguiente.' },
      { who: 'profe_ping', text: '¿Me escuchan? ¿Me escuchan? Ping. Preguntas.' },
    ],
    reto: { topics: ['redes'] },
    final: 'El final de Redes. Le mando un ping: si responde, empezamos. ¿Listo?',
    intro: [{ who: 'profe_ping', text: 'Examen final. Tiempo de respuesta: el que usted tarde.' }],
    practica: { text: 'Le dejé capas para ordenar. Cada protocolo, a su sitio.', tipo: 'capas', title: 'Las capas de la red' },
  },
  {
    k: 'bd2', profe: 'profe_join', aula: 'Aula 901', x: 47, z: 6, level: 7, firma: 'join_todos',
    req: { flag: 'aprobado_bd', text: 'Base de Datos II se lleva después de Base de Datos I. Apruebe con la Profe Llave, en el aula 702.' },
    clase: [
      { who: 'profe_join', text: 'Base de Datos II. En el ciclo pasado diseñaron tablas; ahora las vamos a hacer hablar.' },
      { who: 'profe_join', text: 'JOIN para juntarlas por su llave, GROUP BY para resumirlas, y transacciones para que, si algo falla a la mitad, no quede nada a medias.' },
      { who: 'profe_join', text: 'Y siempre con ON, por favor: un JOIN sin ON junta todo con todo. Preguntas.' },
    ],
    reto: { topics: ['bd2'] },
    final: 'El final de Base de Datos II. BEGIN TRANSACTION. ¿Empezamos?',
    intro: [{ who: 'profe_join', text: 'Examen final. Si se equivoca, no hay ROLLBACK.' }],
    practica: { text: 'Le dejé consultas a medio escribir. Complételas hasta que den el resultado.', tipo: 'sql', title: 'Consultas en vivo' },
  },
  {
    k: 'pro', profe: 'profe_madurez', aula: 'Aula 902', x: 47, z: 15, level: 7, firma: 'madurez_5',
    req: { flag: 'aprobado_met', text: 'Evaluación de procesos se lleva después de Métodos de Software. Apruebe con el Profe Sprint, en el aula 801.' },
    clase: [
      { who: 'profe_madurez', text: 'Evaluación de mejora y procesos. Pregunta: si el único que sabe cómo se despliega el sistema se va de vacaciones, ¿qué pasa?' },
      { who: 'profe_madurez', text: 'Eso es nivel 1: puro heroísmo. Hoy: niveles de madurez, el ciclo de mejora, métricas, normas de calidad y riesgos.' },
      { who: 'profe_madurez', text: 'Todo con evidencia. Preguntas.' },
    ],
    reto: { topics: ['procesos_sw'] },
    final: 'El final de Procesos. Traiga sus evidencias. ¿Empezamos?',
    intro: [{ who: 'profe_madurez', text: 'Examen final. Esto queda registrado en el acta.' }],
    practica: { text: 'Duelo de procesos. Gana el más maduro.', tipo: 'duelo', title: 'Duelo de madurez', concepts: ['cmmi', 'pdca', 'metricas_sw', 'calidad_iso', 'gestion_riesgos', 'revision_pares'] },
  },
  {
    k: 'arq', profe: 'profe_monolito', aula: 'Aula 903', x: 56, z: 15, level: 7, firma: 'microservicios',
    req: { flag: 'aprobado_req', text: 'Arquitectura de Software se lleva después de Requisitos y métodos formales. Apruebe con el Profe Contrato, en el aula 802.' },
    clase: [
      { who: 'profe_monolito', text: 'Arquitectura de Software. Un edificio tiene planos antes de los ladrillos; un sistema también.' },
      { who: 'profe_monolito', text: 'Capas, cliente y servidor, MVC, APIs… y la pelea de moda: monolito o microservicios. Spoiler: depende.' },
      { who: 'profe_monolito', text: 'Lo importante es que cada parte haga una cosa y dependa poco de las demás. Preguntas.' },
    ],
    reto: { topics: ['arquitectura'] },
    final: 'El final de Arquitectura. Le voy a pedir que se reparta en capas. ¿Empezamos?',
    intro: [{ who: 'profe_monolito', text: 'Examen final. Bien acoplado, bien cohesionado. ¡Empiece!' }],
    practica: { text: 'Le dejé sistemas para repartir en capas.', tipo: 'capas', title: 'Repartir en capas', concepts: ['arquitectura_capas', 'mvc', 'cliente_servidor'] },
  },
];

const unitName = (id: string) => CURSO_UNITS.find((u) => u.id === id)!.name;
const abilityName = (id: string) => CURSO_ABILITIES.find((a) => a.id === id)!.name;

function cursoEntities(cu: Curso): EntityDef[] {
  const { k, profe } = cu;
  const talks: Talk[] = [];
  if (cu.req) talks.push({ if: { notFlag: cu.req.flag }, lines: [{ who: profe, text: cu.req.text }] });
  talks.push(
    { if: { notFlag: `curso_${k}` }, lines: cu.clase,
      actions: [{ reto: { ...cu.reto, count: 3, pass: 2, title: `Clase: ${unitName(profe).replace(/^(El|La) /, '')}` },
        onPass: [{ flag: `curso_${k}` }, { toast: '¡Clase aprobada! Cuando quieras, el examen final.' }],
        onFail: [{ toast: '«Repase y vuelva. La clase sigue aquí.»' }] }] },
    { if: { notFlag: `aprobado_${k}` }, lines: [{ who: profe, text: cu.final }],
      choices: [
        { text: 'Dar el examen final', actions: [{ heal: true }, { flag: `examen_${k}` }] },
        { text: 'Todavía no', lines: [{ who: profe, text: 'Repase. Aquí lo espero.' }] },
      ] },
    { lines: [{ who: profe, text: cu.practica.text }],
      actions: [{ minijuego: { tipo: cu.practica.tipo, rival: profe, title: cu.practica.title, concepts: cu.practica.concepts },
        onWin: [{ coins: 15 }, { toast: 'Práctica: +15 créditos' }],
        onLose: [{ toast: '«Siga practicando.»' }] }] },
  );
  return [
    { kind: 'npc', id: `npc_${profe}`, x: cu.x, z: cu.z, unit: profe, facing: 0,
      if: { all: [DIA, { any: [{ notFlag: `examen_${k}` }, { flag: `aprobado_${k}` }] }] }, talks },
    { kind: 'enemy', id: `final_${k}`, x: cu.x, z: cu.z, group: [profe], level: cu.level, boss: true,
      if: { all: [{ flag: `examen_${k}` }, { notFlag: `aprobado_${k}` }] }, intro: cu.intro,
      onWin: [{ flag: `aprobado_${k}` }, { learn: cu.firma }, { coins: 40 }, { fichas: 2 },
        { toast: `¡Curso aprobado! Nueva carta: ${abilityName(cu.firma)}` }] },
  ];
}

// ----- Pisos 4.º y 5.º -----
// Mismo casco que el 3.er piso: aula A al norte (x 44-53), pasillo con la escalera al este, y aulas B y C al sur
// (sus puertas quedan al costado de la pizarra).
function floorRows(): string[] {
  const W = 64, H = 63;
  const g: string[][] = Array.from({ length: H }, () => Array(W).fill('x'));
  for (let z = 3; z <= 22; z++) for (let x = 42; x <= 60; x++) g[z][x] = 'o';
  const k = (x: number, z: number) => { g[z][x] = 'k'; };
  // Casco: paredes, balcón al oeste (con sus dos puertas) y el hueco de la escalera
  for (let x = 42; x <= 60; x++) { k(x, 3); k(x, 22); }
  for (let z = 3; z <= 22; z++) { k(60, z); if (z !== 8 && z !== 17) k(43, z); }
  for (const z of [7, 11, 15, 19]) k(42, z);
  for (let z = 6; z <= 9; z++) for (let x = 56; x <= 58; x++) k(x, z);
  // Aula A (norte), aulas B y C (sur)
  for (let z = 4; z <= 10; z++) if (z !== 5) k(54, z);
  for (let x = 44; x <= 54; x++) k(x, 10);
  for (let x = 44; x <= 59; x++) if (x !== 50 && x !== 51 && x !== 59) k(x, 12);
  for (let z = 13; z <= 21; z++) k(52, z);
  return g.map((r) => r.join(''));
}

const PISO = floorRows();

function piso(id: string, name: string, level: number, cursos: Curso[], extra: EntityDef[]): MapDef {
  const aulas = cursos.map((cu) => cu.z < 10 ? { x: 45, z: 4, w: 5 } : cu.x < 52 ? { x: 45, z: 13, w: 4 } : { x: 54, z: 13, w: 4 });
  const pupitres = cursos.flatMap((cu) => cu.z < 10 ? [[46, 8], [50, 8]] : cu.x < 52 ? [[45, 18], [49, 18], [45, 20], [49, 20]] : [[54, 18], [58, 18], [54, 20], [58, 20]]);
  return {
    ...upper(id, name, level, PISO, [57, 11]),
    structures: [
      ...aulas.map((a) => ({ kind: 'pizarra', ...a, solid: true })),
      ...pupitres.map(([x, z]) => ({ kind: 'pupitre', x, z, solid: true })),
      { kind: 'banca', x: 44, z: 11, w: 2, solid: true },
      // Tabiques (las casillas de pared ya bloquean el paso; esto las dibuja)
      { kind: 'tabique', x: 54, z: 4, w: 1, d: 1 }, { kind: 'tabique', x: 54, z: 6, w: 1, d: 5 }, { kind: 'tabique', x: 44, z: 10, w: 10, d: 1 },
      { kind: 'tabique', x: 44, z: 12, w: 6, d: 1 }, { kind: 'tabique', x: 52, z: 12, w: 7, d: 1 }, { kind: 'tabique', x: 52, z: 13, w: 1, d: 9 },
    ],
    places: cursos.map((cu) => ({ id: `aula_${cu.k}`, name: cu.aula, text: `${unitName(cu.profe).replace(/^(El|La) /, '')}: ${CURSO_UNITS.find((u) => u.id === cu.profe)!.title}.`, x: cu.x, z: cu.z + 2, r: 3 })),
    wanderers: [{ unit: 'estudiante_b', lines: ['¿Ya diste el final? Dicen que el profe pelea de verdad.', 'Si repruebas, vuelves a hablar con el profe y das el final otra vez.'] }],
    entities: [...cursos.flatMap(cursoEntities), ...extra],
  };
}

const LOCK = { lockedUnless: { flag: 'clase_2' }, locked: '«Aulas de segundo ciclo». Primero aprueba Introducción a la Computación.' };

// Tres aulas por piso: 4.º (ciclo 2), 5.º (ciclo 3) y 6.º (ciclo 4). Se sube por la escalera del noreste.
const PISOS = [
  { id: 'aulas_p4', name: 'ULS: aulas, 4.º piso', n: '4.º', cursos: CURSOS.slice(0, 3) },
  { id: 'aulas_p5', name: 'ULS: aulas, 5.º piso', n: '5.º', cursos: CURSOS.slice(3, 6) },
  { id: 'aulas_p6', name: 'ULS: aulas, 6.º piso', n: '6.º', cursos: CURSOS.slice(6, 9) },
  { id: 'aulas_p7', name: 'ULS: aulas, 7.º piso', n: '7.º', cursos: CURSOS.slice(9, 12) },
  { id: 'aulas_p8', name: 'ULS: aulas, 8.º piso', n: '8.º', cursos: CURSOS.slice(12, 15) },
  { id: 'aulas_p9', name: 'ULS: aulas, 9.º piso', n: '9.º', cursos: CURSOS.slice(15, 18) },
];
const zoneOf = (cu: Curso) => PISOS.find((p) => p.cursos.includes(cu))!.id;

export const CURSO_MAPS: MapDef[] = PISOS.map((p, i) => piso(p.id, p.name, i + 3, p.cursos, [
  { kind: 'exit', id: `bajar_${p.id}`, x: 58, z: 10, zone: i ? PISOS[i - 1].id : 'aulas_p3', to: [57, 4], label: `Bajar al ${i ? PISOS[i - 1].n : '3.er'} piso`, look: 'escalera' },
  ...(PISOS[i + 1] ? [{ kind: 'exit' as const, id: `subir_${p.id}`, x: 58, z: 5, zone: PISOS[i + 1].id, to: [57, 11] as [number, number], label: `Subir al ${PISOS[i + 1].n} piso`, look: 'escalera' as const, ...LOCK }] : []),
]));

const pasos = (cursos: Curso[]) => cursos.map((cu) => ({ text: `Aprueba ${CURSO_UNITS.find((u) => u.id === cu.profe)!.title} (${cu.aula})`, done: { flag: `aprobado_${cu.k}` },
  target: `npc_${cu.profe}`, zone: zoneOf(cu) }));

export const CURSO_QUESTS: QuestDef[] = [
  { id: 'segundo_ciclo', name: 'Segundo y tercer ciclo', startIf: { flag: 'clase_2' }, steps: pasos(CURSOS.slice(0, 6)), reward: [{ fichas: 3 }, { coins: 100 }] },
  { id: 'cuarto_ciclo', name: 'Cuarto ciclo', startIf: { flag: 'aprobado_lp1' }, steps: pasos(CURSOS.slice(6, 9)), reward: [{ fichas: 3 }, { coins: 150 }] },
  { id: 'quinto_ciclo', name: 'Quinto ciclo', startIf: { flag: 'aprobado_ed' }, steps: pasos(CURSOS.slice(9, 14)), reward: [{ fichas: 4 }, { coins: 200 }] },
  { id: 'sexto_ciclo', name: 'Sexto ciclo', startIf: { flag: 'aprobado_so' }, steps: pasos(CURSOS.slice(14, 18)), reward: [{ fichas: 4 }, { coins: 250 }] },
];
