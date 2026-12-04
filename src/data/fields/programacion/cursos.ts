// Cursos de carrera de segundo y tercer ciclo (malla.ts), en los pisos 4.º y 5.º del pabellón de aulas.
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
  c('seguridad_basica', 'informatica', 'Seguridad básica', 'Contraseñas largas y distintas para cada sitio, verificación en dos pasos, y desconfiar de correos que piden tu clave con urgencia (phishing).'),
];

// ----- Retos -----

type R = Omit<ChallengeDef, 'field'>;
const r = (x: R): ChallengeDef => ({ field: 'programacion', ...x });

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
  r({ id: 'inf_v3', concept: 'seguridad_basica', kind: 'vf', level: 1, prompt: 'Usar la misma contraseña en todos los sitios es seguro si es larga.', answer: false, explain: 'Si se filtra en un sitio, entran a todos.' }),
];

// ----- Ataques firma (malla.ts): el profe los usa en el examen y los enseña al aprobar -----

export const CURSO_ABILITIES: AbilityDef[] = [
  { id: 'seg_fault', name: 'Segmentation Fault', icon: 'estallido', field: 'programacion', description: 'Toca memoria que no es suya y todo revienta. Carga y suelta antes de pasarte del límite.', element: 'logica', kind: 'attack', shape: 'area', range: 3, area: 1, power: 8, cost: 3, cooldown: 2, fx: 'blast', qte: 'cargar', color: '#e8323c' },
  { id: 'funciona_mi_maquina', name: 'Funciona en mi máquina', icon: 'onda', field: 'programacion', description: 'Una onda de excusas que empuja todo lejos. Elige bien el concepto en el QTE.', element: 'ingenio', kind: 'attack', shape: 'around', range: 0, area: 2, power: 5, cost: 2, cooldown: 2, fx: 'aura', qte: 'concepto', concept: 'pruebas_sw', color: '#4a9ad8' },
  { id: 'reiniciarlo', name: '¿Probaste reiniciarlo?', icon: 'onda', field: 'programacion', description: 'Apaga y prende todo lo que hay alrededor. A veces los deja aturdidos.', element: 'logica', kind: 'attack', shape: 'around', range: 0, area: 2, power: 6, cost: 3, cooldown: 2, fx: 'aura', qte: 'cargar', status: [{ id: 'aturdido', turns: 1, chance: 0.3 }], color: '#3ec8c8' },
  { id: 'new_clase', name: 'new Clase()', icon: 'atk', field: 'programacion', description: 'Instancia un golpe desde el molde: constructor, atributos y ¡pum! Escribe las teclas en orden.', element: 'logica', kind: 'attack', shape: 'single', range: 1, power: 9, cost: 2, cooldown: 1, fx: 'slash', qte: 'secuencia', color: '#f89820' },
  { id: 'diagrama_uml', name: 'Diagrama UML', icon: 'lanza', field: 'programacion', description: 'Dibuja las cajitas y las flechas: el rayo sigue el diagrama. Traza la flecha en el QTE.', element: 'ingenio', kind: 'attack', shape: 'line', range: 5, power: 8, cost: 3, cooldown: 2, fx: 'beam', qte: 'trazar', qteFigura: 'v', color: '#8a6ad8' },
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

export const CURSO_MAPS: MapDef[] = [
  piso('aulas_p4', 'ULS: aulas, 4.º piso', 3, CURSOS.slice(0, 3), [
    { kind: 'exit', id: 'bajar_aulas_4', x: 58, z: 10, zone: 'aulas_p3', to: [57, 4], label: 'Bajar al 3.er piso', look: 'escalera' },
    { kind: 'exit', id: 'subir_aulas_4', x: 58, z: 5, zone: 'aulas_p5', to: [57, 11], label: 'Subir al 5.º piso', look: 'escalera', ...LOCK },
  ]),
  piso('aulas_p5', 'ULS: aulas, 5.º piso', 4, CURSOS.slice(3), [
    { kind: 'exit', id: 'bajar_aulas_5', x: 58, z: 10, zone: 'aulas_p4', to: [57, 4], label: 'Bajar al 4.º piso', look: 'escalera' },
  ]),
];

export const CURSO_QUESTS: QuestDef[] = [{
  id: 'segundo_ciclo', name: 'Segundo y tercer ciclo', startIf: { flag: 'clase_2' },
  steps: CURSOS.map((cu) => ({ text: `Aprueba ${CURSO_UNITS.find((u) => u.id === cu.profe)!.title} (${cu.aula})`, done: { flag: `aprobado_${cu.k}` },
    target: `npc_${cu.profe}`, zone: CURSOS.indexOf(cu) < 3 ? 'aulas_p4' : 'aulas_p5' })),
  reward: [{ fichas: 3 }, { coins: 100 }],
}];
