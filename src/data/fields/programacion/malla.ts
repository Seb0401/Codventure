// Malla de Ingeniería de Software (ULS, plan 24): diez ciclos, con créditos y prerrequisitos.
// Cada curso de carrera trae su ataque firma: el que usa el profesor que lo dicta (y que el protagonista puede aprender
// al aprobarlo). Los nombres siguen la regla de «chistes del campo». Los de ciencias ya tienen profe y ataque; los de
// humanidades quedan sin ataque por ahora.
import type { AttackForm, CourseDef, QteKind } from '../../types';

type Sig = [name: string, form: AttackForm, qte: QteKind, text: string];
const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

const rows: [code: string, name: string, credits: number, area: CourseDef['area'], prereq?: string | null, sig?: Sig, elective?: boolean][] = [
  // Ciclo 1
  ['3.1.1.24', 'Introducción a la Programación', 4, 'carrera', null, ['Hola, Mundo', 'proyectil', 'secuencia', 'El primer programa de todos, lanzado con orgullo: escribe las letras en orden.']],
  ['3.1.2.24', 'Introducción a la Computación', 3, 'carrera', null, ['Todo es 0 y 1', 'rafaga', 'ritmo', 'Ráfaga de bits: golpe en los unos, silencio en los ceros.']],
  ['3.1.3.24', 'Algebra y Geometría', 4, 'ciencias', null, ['a² + b² = c²', 'rayo', 'trazar', 'El golpe sigue la hipotenusa: la línea más corta.']],
  ['3.1.4.24', 'Comunicación I', 3, 'humanidades'],
  ['3.1.5.24', 'Metodología del Estudio', 3, 'humanidades'],
  ['3.1.6.24', 'Expresión Artística', 3, 'humanidades'],
  // Ciclo 2
  ['3.2.1.24', 'Lenguaje de Programación I', 4, 'carrera', 'Introducción a la Programación', ['Segmentation Fault', 'estallido', 'cargar', 'Toca memoria que no es suya y todo revienta. Suelta antes de pasarte del límite.']],
  ['3.2.2.24', 'Introducción a la Ingeniería de Software', 3, 'carrera', 'Introducción a la Computación', ['Funciona en mi máquina', 'onda', 'elegir' as QteKind, 'Una onda de excusas que empuja todo lejos.']],
  ['3.2.3.24', 'Cálculo I', 4, 'ciencias', 'Algebra y Geometría', ['Tiende a infinito', 'proyectil', 'cargar', 'Se acerca, se acerca… Suelta antes de llegar al límite.']],
  ['3.2.4.24', 'Algebra Lineal', 4, 'ciencias', null, ['Eliminación gaussiana', 'onda', 'secuencia', 'Ceros debajo de la diagonal… y alrededor.']],
  ['3.2.5.24', 'Economía Política', 3, 'humanidades'],
  ['3.2.6.24', 'Comunicación II', 3, 'humanidades', 'Comunicación I'],
  ['3.2.7.24', 'Doctrina Social de la Iglesia', 3, 'humanidades'],
  // Ciclo 3
  ['3.3.1.24', 'Lenguaje de Programación II', 4, 'carrera', 'Lenguaje de Programación I', ['new Clase()', 'golpe', 'secuencia', 'Instancia un golpe desde el molde: constructor, atributos y ¡pum!']],
  ['3.3.2.24', 'Fundamentos de Diseño de Software', 3, 'carrera', 'Introducción a la Ingeniería de Software', ['Diagrama UML', 'rayo', 'trazar', 'Dibuja las cajitas y las flechas: el rayo sigue el diagrama.']],
  ['3.3.3.24', 'Cálculo II', 4, 'ciencias', 'Cálculo I', ['Área bajo la curva', 'estallido', 'trazar', 'Infinitos rectangulitos que caen juntos.']],
  ['3.3.4.24', 'Matemática Discreta y logica computacional', 4, 'carrera', 'Algebra Lineal', ['Tabla de verdad', 'rafaga', 'memoria', 'V, F, F, V: recuerda la tabla y cada fila es un golpe.']],
  ['3.3.5.24', 'Informática', 3, 'carrera', null, ['¿Probaste reiniciarlo?', 'onda', 'cargar', 'Apaga y prende todo lo que hay alrededor.']],
  ['3.3.6.24', 'Formación Cristiana', 3, 'humanidades'],
  ['3.3.7.24', 'Epistemología', 3, 'humanidades'],
  // Ciclo 4
  ['3.4.1.24', 'Análisis y Diseño de Algoritmos', 4, 'carrera', 'Lenguaje de Programación II', ['O(log n)', 'rayo', 'blancos', 'Parte el problema a la mitad una y otra vez: cada blanco es la mitad del anterior.']],
  ['3.4.2.24', 'Estructura de Datos', 4, 'carrera', 'Lenguaje de Programación I', ['Push y Pop', 'proyectil', 'memoria', 'Apila proyectiles y los dispara al revés: el último en entrar es el primero en salir.']],
  ['3.4.3.24', 'Ecuaciones Diferenciales', 4, 'ciencias', 'Cálculo II', ['Crecimiento exponencial', 'rafaga', 'ritmo', 'Cada golpe trae más golpes.']],
  ['3.4.4.24', 'Teoría de la Computación', 3, 'carrera', 'Matemática Discreta y logica computacional', ['Máquina de Turing', 'rayo', 'secuencia', 'Lee, escribe y mueve la cinta: el rayo avanza celda por celda.']],
  ['3.4.5.24', 'Algebra Abstracta', 3, 'ciencias', 'Algebra Lineal', ['Elemento neutro', 'onda', 'memoria', 'Una onda que no cambia nada… salvo tu vida.']],
  ['3.4.6.24', 'Liderazgo y Trabajo en Equipo', 3, 'humanidades'],
  ['3.4.7.24', 'Derechos Humanos', 3, 'humanidades'],
  // Ciclo 5
  ['3.5.1.24', 'Sistemas Operativos', 3, 'carrera', 'Análisis y Diseño de Algoritmos', ['kill -9', 'golpe', 'ritmo', 'Termina el proceso sin preguntar. Al compás del planificador.']],
  ['3.5.2.24', 'Base de Datos I', 4, 'carrera', 'Estructura de Datos', ['DROP TABLE', 'estallido', 'trazar', 'Borra la tabla entera de un plumazo. Ojalá haya respaldo.']],
  ['3.5.3.24', 'Métodos de Software', 3, 'carrera', 'Fundamentos de Diseño de Software', ['Daily de 15 minutos', 'onda', 'ritmo', 'Una reunión que dura una hora y aturde a todos alrededor.']],
  ['3.5.4.24', 'Métodos Numéricos', 3, 'ciencias', 'Ecuaciones Diferenciales', ['Error de redondeo', 'rafaga', 'blancos', '0.1 + 0.2 = 0.30000000000000004.']],
  ['3.5.5.24', 'Compiladores', 4, 'carrera', 'Teoría de la Computación', ['Error en la línea 1', 'rayo', 'blancos', 'Señala el error exacto… o eso cree: apunta a los blancos que parpadean.']],
  ['3.5.6.24', 'Requisitos y métodos formales de Software', 3, 'carrera', 'Algebra Abstracta', ['El cliente cambió de idea', 'proyectil', 'elegir' as QteKind, 'Un requisito que cambia de rumbo a medio camino.']],
  // Ciclo 6
  ['3.6.1.24', 'Redes y Comunicación de Datos', 3, 'carrera', 'Sistemas Operativos', ['Ping de la muerte', 'proyectil', 'ritmo', 'Paquetes al compás: ¿responde? ¿responde? ¿responde?']],
  ['3.6.2.24', 'Base de Datos II', 4, 'carrera', 'Base de Datos I', ['JOIN a todos', 'onda', 'memoria', 'Une las tablas de todo lo que hay cerca y les pega juntos.']],
  ['3.6.3.24', 'Evaluación de mejora y procesos de Software', 4, 'carrera', 'Métodos de Software', ['Nivel de madurez 5', 'golpe', 'cargar', 'Cinco niveles de proceso cargados en un solo golpe.']],
  ['3.6.4.24', 'Estadística y Probabilidades', 4, 'ciencias', 'Cálculo II', ['Distribución normal', 'estallido', 'blancos', 'Una campana: casi todo cae en el centro.']],
  ['3.6.5.24', 'Arquitectura de Software', 3, 'carrera', 'Requisitos y métodos formales de Software', ['Microservicios', 'rafaga', 'secuencia', 'Diez golpes chiquitos que se hablan por API.']],
  ['3.6.6.24', 'Inglés Aplicado', 3, 'humanidades', 'Liderazgo y Trabajo en Equipo'],
  // Ciclo 7
  ['3.7.1.24', 'Computación Distribuida y Paralela', 3, 'carrera', 'Redes y Comunicación de Datos', ['fork()', 'proyectil', 'blancos', 'Se divide en hilos que atacan a la vez.']],
  ['3.7.2.24', 'Auditoría de Sistemas de Información', 3, 'carrera', 'Base de Datos II', ['Hallazgo crítico', 'rayo', 'memoria', 'Revisa el registro y señala lo que nadie quiso ver.']],
  ['3.7.3.24', 'Interacción Humano - Computador', 3, 'carrera', 'Métodos Numéricos', ['¿Dónde está el botón?', 'estallido', 'blancos', 'Una interfaz tan confusa que aturde. Encuentra los botones a tiempo.']],
  ['3.7.4.24', 'Inteligencia Artificial', 3, 'carrera', 'Estadística y Probabilidades', ['Alucinación', 'proyectil', 'elegir' as QteKind, 'Un proyectil muy seguro de sí mismo… que a veces va a otro lado.']],
  ['3.7.5.24', 'Programación para Dispositivos Móviles', 4, 'carrera', 'Arquitectura de Software', ['Notificación push', 'rafaga', 'ritmo', 'Bzz. Bzz. Bzz. No para de vibrar.']],
  ['3.7.6.24', 'Innovación y Gestión de Empresas Tecnológicas', 4, 'carrera', null, ['Pivotear', 'onda', 'cargar', 'Cambia de modelo de negocio en pleno combate y empuja a todos.'], true],
  ['3.7.7.24', 'Web Semántica y Ontologías', 4, 'carrera', null, ['es_un(Golpe)', 'rayo', 'trazar', 'Relaciona todo con todo: el rayo salta de concepto en concepto.'], true],
  // Ciclo 8
  ['3.8.1.24', 'Ingeniería Web', 4, 'carrera', 'Computación Distribuida y Paralela', ['Error 404', 'proyectil', 'blancos', 'El golpe no fue encontrado… hasta que te encontró.']],
  ['3.8.2.24', 'Ciberseguridad', 4, 'carrera', 'Auditoría de Sistemas de Información', ['Firewall', 'onda', 'secuencia', 'Un muro de fuego alrededor que bloquea y quema.']],
  ['3.8.3.24', 'Calidad y pruebas de Software', 3, 'carrera', 'Evaluación de mejora y procesos de Software', ['assertEquals', 'golpe', 'memoria', 'Si el resultado no es el esperado, el golpe sí lo es.']],
  ['3.8.4.24', 'Inteligencia de Negocios y Minería de Datos', 3, 'carrera', 'Inteligencia Artificial', ['Dashboard', 'estallido', 'trazar', 'Gráficos de torta que explotan en porciones.']],
  ['3.8.5.24', 'Tecnologías de Construcción de Software', 3, 'carrera', 'Compiladores', ['git push --force', 'rayo', 'cargar', 'Sobrescribe todo lo que haya delante. Sin preguntar.']],
  ['3.8.6.24', 'Metodología de la Investigación Científica', 3, 'humanidades', 'Inglés Aplicado'],
  ['3.8.7.24', 'Ética general y aplicada', 3, 'humanidades', 'Informática'],
  // Ciclo 9
  ['3.9.1.24', 'Análisis de Datos', 4, 'carrera', null, ['Outlier', 'proyectil', 'blancos', 'Encuentra al que no encaja y le pega solo a él.'], true],
  ['3.9.2.24', 'Internet de las Cosas y Robótica', 3, 'carrera', 'Programación para Dispositivos Móviles', ['Tostadora conectada', 'estallido', 'ritmo', 'Hasta la tostadora tiene wifi. Y ataca.']],
  ['3.9.3.24', 'Construcción de Software', 4, 'carrera', 'Calidad y pruebas de Software', ['Deploy en viernes', 'estallido', 'cargar', 'Lo más peligroso del oficio. Explota fuerte, a veces en tu cara.']],
  ['3.9.4.24', 'Tópicos Avanzados en Inteligencia Artificial', 3, 'carrera', 'Inteligencia de Negocios y Minería de Datos', ['Red neuronal', 'rafaga', 'trazar', 'Capas y capas de golpes conectados.']],
  ['3.9.5.24', 'Evolución y Mantenimiento de Software', 3, 'carrera', 'Tecnologías de Construcción de Software', ['Código legado', 'onda', 'memoria', 'Nadie sabe qué hace, pero si lo tocas todo tiembla.']],
  ['3.9.6.24', 'Seminario de Tesis', 3, 'humanidades', 'Metodología de la Investigación Científica'],
  ['3.9.7.24', 'Calidad Total y Reingeniería', 4, 'carrera', null, ['Kaizen', 'golpe', 'ritmo', 'Mejora continua: cada golpe un poco mejor que el anterior.'], true],
  // Ciclo 10
  ['3.10.1.24', 'Desarrollo de Videojuegos', 4, 'carrera', 'Internet de las Cosas y Robótica', ['Hitbox injusta', 'golpe', 'blancos', 'Pega aunque claramente no te tocó.']],
  ['3.10.2.24', 'Dirección Estratégica', 4, 'carrera', null, ['FODA', 'onda', 'secuencia', 'Fortalezas, oportunidades… y un golpe en las debilidades.'], true],
  ['3.10.3.24', 'Gestión de Proyectos de Software', 4, 'carrera', 'Construcción de Software', ['Diagrama de Gantt', 'rayo', 'trazar', 'Barras de tiempo que caen como rayos, y siempre atrasadas.']],
  ['3.10.4.24', 'Cloud Computing', 3, 'carrera', 'Tópicos Avanzados en Inteligencia Artificial', ['Escalado automático', 'estallido', 'cargar', 'Cuanto más cargas, más servidores aparecen. Y la factura.']],
  ['3.10.5.24', 'Tópicos Avanzados en Ingeniería de Software', 3, 'carrera', 'Evolución y Mantenimiento de Software', ['Patrón de diseño', 'rafaga', 'memoria', 'Repite la solución que ya funcionó: Singleton, Fábrica, Observador.']],
  ['3.10.6.24', 'Curso Trabajo de Investigación', 4, 'humanidades', 'Seminario de Tesis'],
  ['3.10.7.24', 'Realidad Virtual y Aumentada', 4, 'carrera', null, ['Mareo en VR', 'onda', 'trazar', 'Todo da vueltas alrededor. Literal.'], true],
];

// 'elegir' es un modo del QTE de concepto: en la malla se guarda como 'concepto'
const qteOf = (q: string): QteKind => (q === 'elegir' ? 'concepto' : q as QteKind);

export const MALLA: CourseDef[] = rows.map(([code, name, credits, area, prereq, sig, elective]) => ({
  id: slug(name), code, name, credits, area,
  cycle: Number(code.split('.')[1]),
  ...(prereq ? { prereq: [slug(prereq)] } : {}),
  ...(elective ? { elective: true } : {}),
  ...(sig ? { signature: { name: sig[0], form: sig[1], qte: qteOf(sig[2]), text: sig[3] } } : {}),
}));

export const courseById = new Map(MALLA.map((c) => [c.id, c]));
