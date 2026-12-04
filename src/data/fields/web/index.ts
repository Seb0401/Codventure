// La Ciudad de las Etiquetas: la zona de la Web (HTML, CSS y JavaScript). La ciudad se construye como una página:
// el barrio oeste es la estructura (HTML), el norte el estilo (CSS) y el este la acción (JavaScript). En cada barrio
// un jefe tiene atrapado a uno de los tres espíritus hermanos; se liberan en orden (HTML, CSS, JS), como se aprende.
// Cada concepto dice su lenguaje: el resaltado, las comprobaciones y la maestría que sube salen de ahí.
import type { AbilityDef, ChallengeDef, CodeLang, ConceptDef, FieldDef, MapDef, QuestDef, UnitDef } from '../../types';

export const TOPICS = [
  { id: 'web_html', name: 'HTML: la estructura' },
  { id: 'web_css', name: 'CSS: el estilo' },
  { id: 'web_js', name: 'JavaScript: la acción' },
];

const c = (lang: CodeLang, id: string, topic: string, name: string, summary: string, example?: string[]): ConceptDef =>
  ({ id, field: 'web', topic, name, summary, example, lang });

const concepts: ConceptDef[] = [
  // HTML
  c('html', 'html_etiquetas', 'web_html', 'Etiquetas y anidar', 'HTML describe qué es cada cosa con etiquetas que abren y cierran: <p>texto</p>. Unas van dentro de otras, como cajas: lo que se abre adentro se cierra adentro.',
    ['<!DOCTYPE html>', '<html>', '  <head><title>Mi página</title></head>', '  <body>', '    <h1>Hola</h1>', '    <p>Un párrafo.</p>', '  </body>', '</html>']),
  c('html', 'html_atributos', 'web_html', 'Atributos: enlaces e imágenes', 'Los atributos dan datos extra dentro de la etiqueta de apertura: href dice a dónde lleva un enlace; src qué imagen mostrar y alt qué dice la imagen para quien no la ve.',
    ['<a href="https://ejemplo.edu">Mi universidad</a>', '<img src="gato.png" alt="Un gato durmiendo">']),
  c('html', 'html_listas', 'web_html', 'Listas', '<ul> es una lista con viñetas y <ol> una numerada; cada elemento va en un <li>.',
    ['<ul>', '  <li>Cálculo</li>', '  <li>Física</li>', '</ul>']),
  c('html', 'html_formularios', 'web_html', 'Formularios', '<input> crea cajas para escribir (type="text", "password", "email"…), <label> las nombra y <button> envía. placeholder es el texto de ayuda gris.',
    ['<label>Nombre: <input type="text" placeholder="Tu nombre"></label>', '<button>Enviar</button>']),
  c('html', 'html_semantica', 'web_html', 'Etiquetas con significado', '<header>, <nav>, <main>, <section> y <footer> se ven como un <div>, pero dicen qué es cada parte. Ayudan a los lectores de pantalla y a los buscadores.',
    ['<header>Codventure</header>', '<nav><a href="#">Inicio</a></nav>', '<main>…</main>', '<footer>2026</footer>']),
  // CSS
  c('css', 'css_selectores', 'web_css', 'Selectores', 'Una regla CSS elige elementos y les cambia el estilo. p elige todos los párrafos, .nota los que tienen class="nota" y #menu el que tiene id="menu".',
    ['p { color: gray; }', '.nota { color: green; }', '#menu { color: purple; }']),
  c('css', 'css_colores', 'web_css', 'Color y texto', 'color pinta el texto y background-color el fondo. Los colores van por nombre (red), en hexadecimal (#ff0000) o rgb(255, 0, 0). text-align alinea y font-size da el tamaño.',
    ['h1 {', '  color: #c0392b;', '  background-color: yellow;', '  text-align: center;', '  font-size: 32px;', '}']),
  c('css', 'css_caja', 'web_css', 'El modelo de caja', 'Todo elemento es una caja: el contenido, el padding (espacio por dentro), el border (el borde) y el margin (espacio por fuera, hacia los vecinos).',
    ['.caja {', '  padding: 20px;', '  border: 2px solid #333;', '  margin: 10px;', '}']),
  c('css', 'css_flex', 'web_css', 'Flexbox', 'display: flex pone a los hijos en fila. justify-content los reparte a lo largo (center, space-between…) y align-items los alinea en el otro sentido. flex-direction: column los apila.',
    ['.fila {', '  display: flex;', '  justify-content: center;', '  gap: 8px;', '}']),
  c('css', 'css_responsive', 'web_css', 'Grid y responsive', 'display: grid arma cuadrículas: grid-template-columns: 1fr 1fr da dos columnas iguales. Con @media se cambian estilos según el ancho de la pantalla (celular o computadora).',
    ['.grilla { display: grid; grid-template-columns: 1fr 1fr; }', '@media (max-width: 600px) {', '  .grilla { grid-template-columns: 1fr; }', '}']),
  // JavaScript
  c('js', 'js_variables', 'web_js', 'Variables y tipos', 'let guarda algo que puede cambiar y const algo que no se reasigna. Los tipos básicos: number, string, boolean, undefined. typeof dice el tipo.',
    ['let vidas = 3;', 'const nombre = "Ada";', 'vidas = vidas - 1;', 'console.log(typeof nombre); // string']),
  c('js', 'js_operadores', 'web_js', 'Operadores y comparaciones', '+ con un texto pega en vez de sumar ("5" + 2 da "52"). === compara valor y tipo; == convierte antes de comparar y da sorpresas. Por eso se usa ===.',
    ['console.log("5" + 2);   // 52', 'console.log("5" - 2);   // 3', 'console.log(5 === "5"); // false']),
  c('js', 'js_control', 'web_js', 'if y bucles', 'if, else if y else eligen; for y while repiten. La condición va entre paréntesis y el bloque entre llaves, como en C++.',
    ['for (let i = 0; i < 3; i++) {', '  if (i % 2 === 0) console.log(i, "par");', '}']),
  c('js', 'js_funciones', 'web_js', 'Funciones', 'function nombre(params) { return … } define una función. También hay funciones flecha: (a, b) => a + b. Sin return, devuelve undefined.',
    ['function doble(n) {', '  return n * 2;', '}', 'const suma = (a, b) => a + b;']),
  c('js', 'js_arreglos', 'web_js', 'Arreglos y objetos', 'Un arreglo guarda cosas en orden ([15, 18, 12], desde la posición 0) y .length dice cuántas. Un objeto guarda pares nombre: valor ({ nombre: "Ada" }) y se lee con punto: persona.nombre.',
    ['const notas = [15, 18, 12];', 'console.log(notas.length);  // 3', 'const ada = { nombre: "Ada", edad: 36 };', 'console.log(ada.nombre);    // Ada']),
];

type R = Omit<ChallengeDef, 'field'>;
const f = (r: R): ChallengeDef => ({ ...r, field: 'web' });
// Páginas de la vista previa: la marca /*?*/ (en CSS) o <!--?--> (en HTML) es donde va lo que se escribe
const page = (html: string, css = '') => ({ html, css });
const CAJAS = '<div class="fila"><div class="c">1</div><div class="c">2</div><div class="c">3</div></div>';
const C_CSS = '.c { background: #8ad; padding: 6px 12px; margin: 2px; }';

const challenges: ChallengeDef[] = ([
  // ----- Vista previa (minijuego): escribir el pedazo que falta hasta que se vea igual a la meta -----
  { id: 'web_vh1', concept: 'html_etiquetas', kind: 'vista', level: 1, prompt: 'Agrega un título principal que diga «Codventure».', page: page('<!--?-->\n<p>Un juego para aprender.</p>', 'h1 { color: #c0392b; }'), start: '<h1></h1>',
    options: ['<h1>Codventure</h1>', '<h6>Codventure</h6>', '<p>Codventure</p>', '<b>Codventure</b>'], answer: 0, explain: '<h1> es el título más importante; de <h1> a <h6> van bajando.' },
  { id: 'web_vh2', concept: 'html_atributos', kind: 'vista', level: 1, prompt: 'Haz un enlace a https://ejemplo.edu que diga «Mi universidad».', page: page('<p>Visita: <!--?--></p>'), start: '<a></a>',
    options: ['<a href="https://ejemplo.edu">Mi universidad</a>', '<a src="https://ejemplo.edu">Mi universidad</a>', '<a href="ejemplo.edu">Mi universidad</a>', '<a>https://ejemplo.edu</a>'], answer: 0, explain: 'El enlace es <a> y la dirección va en href. Sin https:// el navegador la busca dentro de tu sitio.' },
  { id: 'web_vh3', concept: 'html_listas', kind: 'vista', level: 2, prompt: 'Haz una lista con viñetas de dos cursos: Cálculo y Física.', page: page('<p>Mis cursos:</p>\n<!--?-->'), start: '',
    options: ['<ul><li>Cálculo</li><li>Física</li></ul>', '<ol><li>Cálculo</li><li>Física</li></ol>', '<ul><p>Cálculo</p><p>Física</p></ul>', '<li>Cálculo</li><li>Física</li>'], answer: 0, explain: '<ul> lleva viñetas (<ol> numera) y cada elemento va en su <li>.' },
  { id: 'web_vh4', concept: 'html_formularios', kind: 'vista', level: 2, prompt: 'Agrega una caja de texto con el texto de ayuda «Tu nombre».', page: page('<label>Nombre: <!--?--></label>'), start: '<input>',
    options: ['<input type="text" placeholder="Tu nombre">', '<input type="text" value="Tu nombre">', '<textarea>Tu nombre</textarea>', '<input type="password" placeholder="Tu nombre">'], answer: 0, explain: 'placeholder es el texto gris que desaparece al escribir; value sería texto ya escrito.' },
  { id: 'web_vh5', concept: 'html_semantica', kind: 'vista', level: 2, prompt: 'Envuelve el enlace en la etiqueta que significa «menú de navegación».', page: page('<!--?-->\n<p>Bienvenida.</p>', 'a { color: #2a6; }'), start: '<a href="#">Inicio</a>',
    options: ['<nav><a href="#">Inicio</a></nav>', '<div><a href="#">Inicio</a></div>', '<header><a href="#">Inicio</a></header>', '<menu-nav><a href="#">Inicio</a></menu-nav>'], answer: 0, explain: '<nav> se ve como un <div>, pero dice qué es: el menú.' },
  { id: 'web_vc1', concept: 'css_colores', kind: 'vista', level: 1, prompt: 'Pinta el título de rojo.', page: page('<h1>Hola, ULS</h1>', 'h1 { /*?*/ }'), start: 'color: ;',
    options: ['color: red;', 'background-color: red;', 'font-color: red;', 'color: blue;'], answer: 0, explain: 'color pinta el texto. font-color no existe: el navegador la ignora sin avisar.' },
  { id: 'web_vc2', concept: 'css_colores', kind: 'vista', level: 1, prompt: 'Dale fondo amarillo a la caja.', page: page('<div class="caja">Aviso importante</div>', '.caja { padding: 8px; /*?*/ }'), start: '',
    options: ['background-color: yellow;', 'color: yellow;', 'border-color: yellow;', 'background-color: gold;'], answer: 0, explain: 'background-color es el fondo; también sirve background: yellow.' },
  { id: 'web_vc3', concept: 'css_colores', kind: 'vista', level: 1, prompt: 'Centra el texto del título.', page: page('<h1>Bienvenida</h1>', 'h1 { /*?*/ }'), start: '',
    options: ['text-align: center;', 'align: center;', 'justify-content: center;', 'text-align: right;'], answer: 0, explain: 'text-align alinea el texto; justify-content es para flexbox.' },
  { id: 'web_vc4', concept: 'css_caja', kind: 'vista', level: 2, prompt: 'Deja 20px de espacio por dentro de la caja, entre el borde y el texto.', page: page('<div class="caja">Contenido</div>', '.caja { border: 2px solid #333; /*?*/ }'), start: '',
    options: ['padding: 20px;', 'margin: 20px;', 'border-width: 20px;', 'padding: 2px;'], answer: 0, explain: 'padding es por dentro; margin, por fuera.' },
  { id: 'web_vc5', concept: 'css_caja', kind: 'vista', level: 2, prompt: 'Ponle a la caja un borde azul, sólido, de 3px.', page: page('<div class="caja">Recuadro</div>', '.caja { padding: 8px; /*?*/ }'), start: 'border: ;',
    options: ['border: 3px solid blue;', 'border: 3px blue;', 'border: 3px dashed blue;', 'border: 1px solid blue;'], answer: 0, explain: 'border junta grosor, estilo y color. Sin el estilo (solid) el borde no se dibuja.' },
  { id: 'web_vc6', concept: 'css_selectores', kind: 'vista', level: 2, prompt: 'Escribe el selector para pintar de verde solo el párrafo con class="nota".', page: page('<p>Uno</p>\n<p class="nota">Dos</p>\n<p>Tres</p>', '/*?*/ { color: green; }'), start: '',
    options: ['.nota', 'p', '#nota', 'nota'], answer: 0, explain: 'El punto elige por clase; la almohadilla, por id.' },
  { id: 'web_vc7', concept: 'css_selectores', kind: 'vista', level: 2, prompt: 'Escribe el selector para pintar de morado el menú (id="menu").', page: page('<ul id="menu"><li>Inicio</li><li>Cursos</li></ul>\n<p>Pie de página</p>', '/*?*/ { color: purple; }'), start: '',
    options: ['#menu', '.menu', 'menu', 'li p'], answer: 0, explain: '#menu elige el elemento con id="menu" (y sus <li> heredan el color).' },
  { id: 'web_vc8', concept: 'css_flex', kind: 'vista', level: 2, prompt: 'Pon las tres cajas en fila.', page: page(CAJAS, `${C_CSS}\n.fila { /*?*/ }`), start: 'display: ;',
    options: ['display: flex;', 'display: block;', 'flex-direction: column;', 'float: left;'], answer: 0, explain: 'display: flex en el contenedor pone a sus hijos en fila.' },
  { id: 'web_vc9', concept: 'css_flex', kind: 'vista', level: 3, prompt: 'Centra las cajas a lo largo de la fila.', page: page(CAJAS, `${C_CSS}\n.fila { display: flex; /*?*/ }`), start: '',
    options: ['justify-content: center;', 'align-items: center;', 'text-align: center;', 'justify-content: space-between;'], answer: 0, explain: 'justify-content reparte a lo largo de la fila; align-items, en el otro sentido.' },
  { id: 'web_vc10', concept: 'css_responsive', kind: 'vista', level: 3, prompt: 'Haz una cuadrícula de dos columnas iguales.', page: page('<div class="grilla"><div class="c">A</div><div class="c">B</div><div class="c">C</div><div class="c">D</div></div>', `${C_CSS}\n.grilla { display: grid; /*?*/ }`), start: 'grid-template-columns: ;',
    options: ['grid-template-columns: 1fr 1fr;', 'grid-template-rows: 1fr 1fr;', 'grid-template-columns: 1fr;', 'grid-template-columns: 1fr 2fr;'], answer: 0, explain: '1fr es «una parte del espacio libre»: 1fr 1fr son dos columnas iguales. También vale repeat(2, 1fr).' },
  // ----- ¿Qué imprime? (JavaScript: validate:js los ejecuta con node) -----
  { id: 'web_i1', concept: 'js_variables', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['let x = 5;', 'x = x + 2;', 'console.log(x);'], options: ['7', '5', '52', 'x'], answer: 0, explain: 'let deja cambiar el valor: 5 + 2.' },
  { id: 'web_i2', concept: 'js_operadores', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['console.log("5" + 2);'], options: ['52', '7', 'Error', 'NaN'], answer: 0, explain: '+ con un texto pega: "5" + 2 es "52".' },
  { id: 'web_i3', concept: 'js_operadores', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['console.log("5" - 2);'], options: ['3', '52', 'Error', 'NaN'], answer: 0, explain: '- solo resta: convierte "5" en número. Con + pegaría.' },
  { id: 'web_i4', concept: 'js_operadores', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['console.log(5 === "5");'], options: ['false', 'true', 'Error', 'undefined'], answer: 0, explain: '=== compara también el tipo: number no es string.' },
  { id: 'web_i5', concept: 'js_operadores', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['console.log(5 == "5");'], options: ['true', 'false', 'Error', '5'], answer: 0, explain: '== convierte antes de comparar. Por eso se prefiere ===.' },
  { id: 'web_i6', concept: 'js_variables', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['console.log(typeof "hola");'], options: ['string', 'text', 'hola', 'object'], answer: 0, explain: 'typeof dice el tipo; los textos son string.' },
  { id: 'web_i7', concept: 'js_funciones', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['function doble(n) {', '  return n * 2;', '}', 'console.log(doble(doble(3)));'], options: ['12', '6', '9', '36'], answer: 0, explain: 'doble(3) es 6 y doble(6) es 12.' },
  { id: 'web_i8', concept: 'js_funciones', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['const suma = (a, b) => a + b;', 'console.log(suma(2, 3));'], options: ['5', '23', 'undefined', 'a + b'], answer: 0, explain: 'Una función flecha de una línea devuelve su expresión.' },
  { id: 'web_i9', concept: 'js_arreglos', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['const notas = [15, 18, 12];', 'console.log(notas.length);'], options: ['3', '2', '45', '12'], answer: 0, explain: '.length cuenta los elementos.' },
  { id: 'web_i10', concept: 'js_arreglos', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['const notas = [15, 18, 12];', 'console.log(notas[3]);'], options: ['undefined', '12', 'Error', 'null'], answer: 0, explain: 'Las posiciones van de 0 a 2. Pedir una que no existe da undefined (sin error).' },
  { id: 'web_i11', concept: 'js_arreglos', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['const ada = { nombre: "Ada", edad: 36 };', 'console.log(ada.nombre);'], options: ['Ada', '36', 'nombre', 'undefined'], answer: 0, explain: 'Con el punto se lee una propiedad del objeto.' },
  { id: 'web_i12', concept: 'js_control', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['let t = "";', 'for (let i = 0; i < 3; i++) {', '  t += i;', '}', 'console.log(t);'], options: ['012', '3', '0 1 2', '123'], answer: 0, explain: 't es un texto: cada número se pega al final.' },
  { id: 'web_i13', concept: 'js_control', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['const n = 7;', 'console.log(n % 2 === 0 ? "par" : "impar");'], options: ['impar', 'par', 'true', '1'], answer: 0, explain: '7 % 2 es 1, no 0. El ? : es un if de una línea.' },
  { id: 'web_i14', concept: 'js_funciones', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['function f() {}', 'console.log(f());'], options: ['undefined', 'null', '0', '(nada)'], answer: 0, explain: 'Sin return, una función devuelve undefined.' },
  { id: 'web_i15', concept: 'js_arreglos', kind: 'imprime', level: 3, prompt: '¿Qué imprime?', code: ['const l = [1, 2, 3].map((x) => x * 10);', 'console.log(l.join(","));'], options: ['10,20,30', '1,2,3', '60', '10 20 30'], answer: 0, explain: 'map arma un arreglo nuevo aplicando la función a cada elemento; join los une con comas.' },
  { id: 'web_i16', concept: 'js_operadores', kind: 'imprime', level: 3, prompt: '¿Qué imprime?', code: ['console.log(0.1 + 0.2 === 0.3);'], options: ['false', 'true', '0.3', 'Error'], answer: 0, explain: 'Los decimales se guardan en binario: 0.1 + 0.2 da 0.30000000000000004. Pasa en casi todos los lenguajes.' },
  // ----- Reparar (JavaScript: validate:js ejecuta el arreglado) -----
  { id: 'web_r1', concept: 'js_variables', kind: 'reparar', level: 1, prompt: 'Da TypeError: no se puede reasignar una constante.', code: ['const vidas = 3;', 'vidas = vidas - 1;', 'console.log(vidas);'], bug: 0, options: ['let vidas = 3;', 'const vidas = 2;', 'vidas := 3;', 'const vidas == 3;'], answer: 0, explain: 'Si el valor va a cambiar, let. const es para lo que no se reasigna.' },
  { id: 'web_r2', concept: 'js_operadores', kind: 'reparar', level: 2, prompt: 'Debería imprimir 7 y imprime 52.', code: ['const a = "5";', 'console.log(a + 2);'], bug: 1, options: ['console.log(Number(a) + 2);', 'console.log(a + "2");', 'console.log(String(a) + 2);', 'console.log(a + 2 + 0);'], answer: 0, explain: 'Number("5") convierte el texto en número y + vuelve a sumar.' },
  { id: 'web_r3', concept: 'js_funciones', kind: 'reparar', level: 2, prompt: 'Imprime undefined. Debería imprimir 9.', code: ['function cuadrado(n) {', '  n * n;', '}', 'console.log(cuadrado(3));'], bug: 1, options: ['  return n * n;', '  n = n * n;', '  console.log(n * n);', '  print(n * n);'], answer: 0, explain: 'Calcular no basta: return devuelve el resultado.' },
  { id: 'web_r4', concept: 'js_arreglos', kind: 'reparar', level: 2, prompt: 'Debería imprimir la última nota (12).', code: ['const notas = [15, 18, 12];', 'console.log(notas[notas.length]);'], bug: 1, options: ['console.log(notas[notas.length - 1]);', 'console.log(notas[-1]);', 'console.log(notas.last);', 'console.log(notas[3]);'], answer: 0, explain: 'Con 3 elementos, la última posición es 2: length - 1.' },
  // ----- Opción múltiple y verdadero o falso -----
  { id: 'web_o1', concept: 'html_etiquetas', kind: 'opcion', level: 1, prompt: '¿Qué etiqueta es el título más importante de la página?', options: ['<h1>', '<h6>', '<title>', '<head>'], answer: 0, explain: '<title> es el nombre de la pestaña; <h1>, el título que se ve.' },
  { id: 'web_o2', concept: 'html_atributos', kind: 'opcion', level: 1, prompt: '¿Qué atributo dice a dónde lleva un enlace?', options: ['href', 'src', 'link', 'to'], answer: 0, explain: '<a href="…">. src es para imágenes y scripts.' },
  { id: 'web_o3', concept: 'html_semantica', kind: 'opcion', level: 2, prompt: '¿Para qué sirven <header>, <nav> y <footer>?', options: ['Dicen qué es cada parte (cabecera, menú, pie)', 'Le dan color a la página', 'Hacen que cargue más rápido', 'Son obligatorias para que funcione'], answer: 0, explain: 'Se ven como un <div>, pero tienen significado.' },
  { id: 'web_o4', concept: 'html_formularios', kind: 'opcion', level: 1, prompt: '¿Qué etiqueta crea un botón?', options: ['<button>', '<btn>', '<click>', '<boton>'], answer: 0, explain: '<button>Enviar</button>.' },
  { id: 'web_o5', concept: 'css_selectores', kind: 'opcion', level: 1, prompt: '¿Qué elige el selector .boton?', options: ['Los elementos con class="boton"', 'El elemento con id="boton"', 'Las etiquetas <boton>', 'Nada'], answer: 0, explain: 'Punto = clase; almohadilla = id.' },
  { id: 'web_o6', concept: 'css_caja', kind: 'opcion', level: 1, prompt: 'En el modelo de caja, ¿qué es el padding?', options: ['El espacio por dentro, entre el contenido y el borde', 'El espacio por fuera del borde', 'El grosor del borde', 'El color de fondo'], answer: 0, explain: 'De adentro hacia afuera: contenido, padding, border, margin.' },
  { id: 'web_o7', concept: 'css_flex', kind: 'opcion', level: 2, prompt: '¿Qué hace display: flex en un contenedor?', options: ['Pone a sus hijos en fila (o columna) y deja alinearlos', 'Esconde el contenedor', 'Lo vuelve una tabla', 'Lo hace elástico al tocarlo'], answer: 0, explain: 'Después se alinea con justify-content y align-items.' },
  { id: 'web_o8', concept: 'css_responsive', kind: 'opcion', level: 2, prompt: '¿Para qué sirve @media (max-width: 600px) { … }?', options: ['Aplicar estilos solo en pantallas angostas, como un celular', 'Poner un video', 'Cargar una fuente', 'Que las imágenes nunca pasen de 600px'], answer: 0, explain: 'Así una misma página se acomoda al celular y a la computadora.' },
  { id: 'web_o9', concept: 'js_variables', kind: 'opcion', level: 1, prompt: '¿Qué diferencia hay entre let y const?', options: ['const no se puede reasignar; let sí', 'let es más rápido', 'const solo guarda textos', 'Ninguna'], answer: 0, explain: 'Usa const por defecto y let cuando el valor cambie.' },
  { id: 'web_o10', concept: 'js_operadores', kind: 'opcion', level: 2, prompt: '¿Por qué se recomienda === en vez de ==?', options: ['=== compara también el tipo, sin conversiones raras', '=== es más corto', '== no existe', '=== asigna un valor'], answer: 0, explain: 'Con ==, 0 == "" es true. Con ===, no.' },
  { id: 'web_o11', concept: 'js_funciones', kind: 'opcion', level: 1, prompt: '¿Qué devuelve una función de JavaScript sin return?', options: ['undefined', 'null', '0', 'Da error'], answer: 0, explain: 'undefined: «no hay valor».' },
  { id: 'web_v1', concept: 'html_etiquetas', kind: 'vf', level: 1, prompt: 'HTML es un lenguaje de programación.', answer: false, explain: 'Es un lenguaje de marcado: describe qué es cada cosa, no hace cálculos. La acción la pone JavaScript.' },
  { id: 'web_v2', concept: 'html_atributos', kind: 'vf', level: 1, prompt: 'El atributo alt de una imagen sirve a quien no puede verla y cuando no carga.', answer: true, explain: 'Los lectores de pantalla leen el alt en voz alta.' },
  { id: 'web_v3', concept: 'css_selectores', kind: 'vf', level: 2, prompt: 'Si dos reglas chocan, la de un id (#menu) gana a la de una clase (.menu).', answer: true, explain: 'Es la especificidad: id pesa más que clase, y clase más que etiqueta.' },
  { id: 'web_v4', concept: 'css_colores', kind: 'vf', level: 1, prompt: 'La propiedad color cambia el color del fondo.', answer: false, explain: 'color pinta el texto; el fondo es background-color.' },
  { id: 'web_v5', concept: 'js_variables', kind: 'vf', level: 1, prompt: 'JavaScript y Java son el mismo lenguaje.', answer: false, explain: 'Solo comparten parte del nombre: en 1995 «Java» estaba de moda.' },
  { id: 'web_v6', concept: 'js_arreglos', kind: 'vf', level: 1, prompt: 'En JavaScript, el primer elemento de un arreglo está en la posición 0.', answer: true, explain: 'Igual que en C++ y Python.' },
  // ----- Ordenar -----
  { id: 'web_ord1', concept: 'html_etiquetas', kind: 'ordenar', level: 1, prompt: 'Ordena el esqueleto de una página.', steps: ['<!DOCTYPE html>', '<html>', '<head><title>Mi página</title></head>', '<body><h1>Hola</h1></body>', '</html>'], explain: 'head lleva datos de la página (el título de la pestaña); body, lo que se ve.' },
  { id: 'web_ord2', concept: 'js_funciones', kind: 'ordenar', level: 1, prompt: 'Ordena para definir una función y usarla.', steps: ['function saludar(nombre) {', '  return "Hola, " + nombre;', '}', 'console.log(saludar("Ada"));'], explain: 'Se define (con sus llaves) y después se llama.' },
  // ----- Pesca de bugs -----
  { id: 'web_p1', concept: 'html_etiquetas', kind: 'pesca', level: 1, prompt: 'Atrapa las líneas de HTML con error',
    code: ['<h1>Título</h2>', '<p>Un párrafo.</p>', '<a src="x.html">Ir</a>', '<img src="gato.png" alt="Gato">', '<ul><li>Uno</li></ul>', '<button>Enviar</buton>', '<br>', '<div class="caja"></div>'],
    bugs: [0, 2, 5], why: ['Abre <h1> y cierra </h2>.', 'El destino de un enlace va en href.', '</buton> está mal escrito: es </button>.'], explain: 'Lo que se abre se cierra con el mismo nombre.' },
  { id: 'web_p2', concept: 'css_colores', kind: 'pesca', level: 2, prompt: 'Atrapa las líneas de CSS con error',
    code: ['h1 { color: red; }', 'p { colour: blue; }', '.caja { padding: 10px; }', '#menu { display: flex; }', 'div { background-color: #ffcc00; }', 'h2 { font-size: 20; }', 'a { text-decoration: none; }', '.nota { margin 4px; }'],
    bugs: [1, 5, 7], why: ['Es color, en inglés de Estados Unidos.', 'Falta la unidad: 20px.', 'Faltan los dos puntos: margin: 4px.'], explain: 'CSS no avisa los errores: simplemente ignora la línea.' },
  { id: 'web_p3', concept: 'js_variables', kind: 'pesca', level: 2, prompt: 'Atrapa las líneas de JavaScript con error',
    code: ['let x = 5;', 'const y = 10;', 'y = 11;', 'console.log(x + y);', 'if (x = 3) {', 'function f() { return 1; }', 'let lista = [1, 2, 3];', 'console.log(lista.lenght);'],
    bugs: [2, 4, 7], why: ['y es const: no se reasigna.', '= asigna; para comparar es ===.', 'Es length (lenght da undefined).'], explain: 'Los errores más comunes de JavaScript.' },
] satisfies R[]).map(f);

// ----- Habilidades de los enemigos -----
const abilities: AbilityDef[] = [
  { id: 'web_div_abierto', name: '<div> sin cerrar', field: 'web', description: 'Todo lo que viene después queda adentro… y aplastado.', element: 'caos', kind: 'attack', shape: 'around', range: 0, area: 1, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#e34f26' },
  { id: 'web_huerfana', name: '</p>', field: 'web', description: 'Una etiqueta de cierre sin pareja, lanzada al azar.', element: 'caos', kind: 'attack', shape: 'single', range: 3, power: 5, cost: 1, cooldown: 1, fx: 'bolt', color: '#f0a080' },
  { id: 'web_margen', name: 'margin: -50px', field: 'web', description: 'Un margen negativo que te empuja encima de otro.', element: 'caos', kind: 'attack', shape: 'line', range: 3, power: 5, cost: 1, cooldown: 2, fx: 'beam', color: '#1572b6' },
  { id: 'web_zindex', name: 'z-index: 9999', field: 'web', description: 'Se pone delante de todo y te tapa.', element: 'caos', kind: 'attack', shape: 'single', range: 4, power: 6, cost: 1, cooldown: 2, fx: 'bolt', color: '#5aa0e0' },
  { id: 'web_nan', name: 'NaN', field: 'web', description: '«Not a Number»: una cuenta que no da nada… salvo daño.', element: 'caos', kind: 'attack', shape: 'single', range: 4, power: 6, cost: 1, cooldown: 2, fx: 'bolt', color: '#f7df1e' },
  { id: 'web_undefined', name: 'undefined', field: 'web', description: 'Pide algo que no existe y estalla alrededor.', element: 'caos', kind: 'attack', shape: 'around', range: 0, area: 1, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#c8b020' },
  { id: 'web_anidado', name: '<div><div><div>', field: 'web', description: 'Cajas dentro de cajas dentro de cajas que caen en bloque.', element: 'caos', kind: 'attack', shape: 'area', range: 4, area: 1, power: 6, cost: 2, cooldown: 2, fx: 'blast', color: '#e34f26' },
  { id: 'web_important', name: '!important', field: 'web', description: 'Gana a cualquier otra regla, sin razón.', element: 'caos', kind: 'attack', shape: 'line', range: 4, power: 7, cost: 2, cooldown: 2, fx: 'beam', color: '#1572b6', status: [{ id: 'aturdido', turns: 1, chance: 0.25 }] },
  { id: 'web_callback', name: 'callback(callback(callback()))', field: 'web', description: 'Una función que llama a otra que llama a otra… y todas golpean.', element: 'caos', kind: 'attack', shape: 'area', range: 4, area: 1, power: 6, cost: 2, cooldown: 2, fx: 'blast', color: '#f7df1e' },
];

const boss = (hp: number, id: string, name: string, title: string, monster: 'columna' | 'esfinge' | 'ouroboros', colors: { skin: string; body: string; accent: string },
  abilities: string[], special: UnitDef['special'], phase: { name: string; text: string; minijuego: 'vista' | 'reparar' }, exam: string[], bio: string, lesson: string): UnitDef => ({
  id, name, title, field: 'web',
  model: { shape: 'monster', monster, ...colors, eyes: '#ff3b3b', aura: colors.body, scale: 1.35 },
  stats: { hp, atk: 8, def: 3, mov: 3, spd: 6, energy: 8 }, growth: { hp: 10, atk: 1.2, def: 0.6 },
  element: 'caos', resist: { logica: 1.4, caos: 0.4 }, abilities, special,
  boss: true, xp: 90, coins: 45, kind: 'jefe',
  phases: [{ atHp: 0.5, ...phase, arena: { sky: '#1a1a2a', fog: '#202038', light: colors.body }, haste: 1.15 }],
  exam, bio, lesson,
});

// ----- Unidades -----
const units: UnitDef[] = [
  {
    id: 'maqueta', name: 'Maqueta', title: 'La que dibuja la ciudad', field: 'web',
    model: { skin: '#c89070', body: '#264de4', legs: '#2a2a3a', accent: '#f7df1e', hair: { style: 'bob', color: '#e34f26' }, top: 'jacket', build: 'slim', accessories: ['glasses'], accessoryColor: '#f7df1e', mouth: 'grin', gear: { main: { shape: 'laptop', color: '#e8e8f0' } } },
    stats: { hp: 30, atk: 3, def: 2, mov: 3, spd: 5, energy: 4 }, element: 'ingenio', abilities: ['web_huerfana'], kind: 'veloz',
    bio: 'Diseña cada calle de la ciudad antes de que exista. Tiene una opinión sobre cada color y la dice en hexadecimal.',
  },
  {
    id: 'div_sin_cerrar', name: '<div> sin cerrar', title: 'Se traga todo lo que viene después', field: 'web',
    model: { shape: 'monster', monster: 'bicho', skin: '#f8c8b0', body: '#e34f26', accent: '#3a2a2a' },
    stats: { hp: 20, atk: 6, def: 3, mov: 3, spd: 5, energy: 4 }, growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { logica: 1.4, caos: 0.5 }, abilities: ['web_div_abierto'], kind: 'comun',
    xp: 13, coins: 4, drops: [{ item: 'galleta', chance: 0.3 }],
    bio: 'Alguien escribió <div> y se olvidó del </div>. Desde entonces, todo lo que sigue vive adentro.',
    lesson: 'Cada etiqueta que se abre se cierra, en orden inverso: <div><p>…</p></div>. Si una queda abierta, el navegador adivina dónde cerrarla, y suele adivinar mal.',
  },
  {
    id: 'etiqueta_huerfana', name: '</p> huérfana', title: 'Un cierre sin apertura', field: 'web',
    model: { shape: 'monster', monster: 'pergamino', skin: '#f8e8d8', body: '#e34f26', accent: '#3a2a2a', eyes: '#3a2a2a' },
    stats: { hp: 16, atk: 6, def: 2, mov: 3, spd: 6, energy: 4 }, growth: { hp: 2.5, atk: 1, def: 0.4 },
    element: 'caos', resist: { logica: 1.5, caos: 0.5 }, abilities: ['web_huerfana'], kind: 'tirador',
    xp: 13, coins: 4, drops: [{ item: 'cafe', chance: 0.25 }],
    bio: 'Busca a su <p> por toda la ciudad. Nunca lo tuvo.',
    lesson: 'Un cierre sin apertura no hace nada, pero avisa que algo se movió o se borró mal. Los editores marcan las parejas: úsalos.',
  },
  {
    id: 'margen_colapsado', name: 'Margen colapsado', title: 'Dos márgenes que se volvieron uno', field: 'web',
    model: { shape: 'monster', monster: 'polvo', skin: '#c8e0f8', body: '#1572b6', accent: '#f8f8f8' },
    stats: { hp: 20, atk: 6, def: 3, mov: 3, spd: 5, energy: 4 }, growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { logica: 1.4, caos: 0.5 }, abilities: ['web_margen'], kind: 'comun',
    xp: 14, coins: 5, drops: [{ item: 'galleta', chance: 0.3 }],
    bio: 'Le pusiste 20px de margen abajo al título y 20px arriba al párrafo, y quedaron 20, no 40.',
    lesson: 'Los márgenes verticales de dos bloques vecinos se juntan: queda el mayor, no la suma. Con padding, flexbox o grid no pasa.',
  },
  {
    id: 'zindex', name: 'z-index: 9999', title: 'Siempre adelante', field: 'web',
    model: { shape: 'monster', monster: 'fantasma_null', skin: '#d0e4f8', body: '#1572b6', eyes: '#ffffff' },
    stats: { hp: 14, atk: 7, def: 1, mov: 4, spd: 8, energy: 4 }, growth: { hp: 2, atk: 1.2 },
    element: 'caos', resist: { logica: 1.5, fisico: 0.8 }, abilities: ['web_zindex'], kind: 'tirador',
    xp: 14, coins: 5, drops: [{ item: 'cafe', chance: 0.3 }],
    bio: 'Cada vez que algo lo tapa, le suma un nueve.',
    lesson: 'z-index ordena qué va delante, pero solo entre elementos posicionados y en el mismo contexto. Subirlo sin entender por qué no se ve suele no arreglar nada.',
  },
  {
    id: 'nan', name: 'NaN', title: 'Not a Number', field: 'web',
    model: { shape: 'monster', monster: 'revoltijo', skin: '#f8f0b0', body: '#c8b020', accent: '#3a3a1a' },
    stats: { hp: 18, atk: 7, def: 2, mov: 3, spd: 6, energy: 4 }, growth: { hp: 2.5, atk: 1.2, def: 0.4 },
    element: 'caos', resist: { logica: 1.5, caos: 0.5 }, abilities: ['web_nan'], kind: 'tirador',
    xp: 15, coins: 5, drops: [{ item: 'cafe', chance: 0.3 }],
    bio: 'Nació de "hola" * 2. No es un número, pero su tipo dice number. No le preguntes.',
    lesson: 'Una cuenta imposible da NaN, y NaN contagia: NaN + 1 sigue siendo NaN. Para revisarlo se usa Number.isNaN(x) (ni siquiera NaN === NaN es true).',
  },
  {
    id: 'undefined_js', name: 'undefined', title: 'Lo que nunca se definió', field: 'web',
    model: { shape: 'monster', monster: 'polvo', skin: '#f8f0c0', body: '#f7df1e', accent: '#3a3a1a' },
    stats: { hp: 22, atk: 6, def: 3, mov: 3, spd: 5, energy: 4 }, growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { logica: 1.4, caos: 0.5 }, abilities: ['web_undefined'], kind: 'comun',
    xp: 15, coins: 5, drops: [{ item: 'galleta', chance: 0.3 }],
    bio: 'Aparece cuando pides una posición que no existe o una función olvida su return.',
    lesson: 'undefined es «no tiene valor todavía». Si después le pides algo (undefined.nombre), JavaScript da TypeError. Revisa de dónde vino.',
  },
  boss(80, 'div_infinito', 'El Div Infinito', 'Cajas dentro de cajas, para siempre', 'columna', { skin: '#f8d8c8', body: '#e34f26', accent: '#3a2a2a' },
    ['web_anidado', 'web_div_abierto'],
    { name: '<div><div><div><div>', shout: '¡Más cajas! ¡Nadie sabe qué hay adentro!', color: '#e34f26', every: 10, steps: [
      { kind: 'ring', count: 8, power: 4, waves: 3, gap: 0.6 }, { kind: 'zones', at: 1.4, pattern: 'lineas', power: 5 }] },
    { name: 'Sin etiquetas', text: 'El Div Infinito se desarma en cajas sin nombre. ¡Arma la página con las etiquetas correctas!', minijuego: 'vista' },
    ['html_etiquetas', 'html_atributos', 'html_listas', 'html_formularios', 'html_semantica'],
    'Una página hecha solo de <div>: no se sabe dónde está el título, el menú ni el pie. Tiene atrapado al espíritu de HTML.',
    'Con etiquetas que dicen qué es cada cosa (<h1>, <nav>, <ul>, <button>) la página se entiende: la lee mejor un buscador, un lector de pantalla y tu compañero.'),
  boss(56, 'important_jefe', 'El !important', 'Gana siempre, sin razón', 'esfinge', { skin: '#d8e8f8', body: '#1572b6', accent: '#f8f8f8' },
    ['web_important', 'web_zindex'],
    { name: 'color: red !important', shout: '¡Mi regla gana! ¡Siempre! ¡Aunque no tenga sentido!', color: '#1572b6', every: 10, steps: [
      { kind: 'ring', count: 8, power: 4, waves: 3, gap: 0.6 }, { kind: 'zones', at: 1.4, pattern: 'lineas', power: 5 }] },
    { name: 'Especificidad', text: 'Las reglas del !important se derrumban. ¡Dale estilo a la página tú, con la regla justa!', minijuego: 'vista' },
    ['css_selectores', 'css_colores', 'css_caja', 'css_flex', 'css_responsive'],
    'Una regla que se puso por encima de todas «para que funcione» y ahora nadie puede cambiar nada. Tiene atrapado al espíritu de CSS.',
    '!important le gana a la especificidad normal (etiqueta < clase < id). Sirve en casos raros; usado para «arreglar» algo, deja la hoja de estilos imposible de cambiar.'),
  boss(68, 'callback_hell', 'El Callback Infinito', 'Una función que llama a otra que llama a otra…', 'ouroboros', { skin: '#f8f0a0', body: '#f7df1e', accent: '#3a3a1a' },
    ['web_callback', 'web_nan'],
    { name: '})})})})', shout: '¡Una llamada dentro de otra dentro de otra! ¡Nadie sabe dónde termina!', color: '#f7df1e', every: 10, steps: [
      { kind: 'ring', count: 8, power: 4, waves: 3, gap: 0.6 }, { kind: 'zones', at: 1.4, pattern: 'lineas', power: 5 }] },
    { name: 'Pila de llamadas', text: 'El Callback Infinito se muerde la cola. ¡Arregla su código para cortar el círculo!', minijuego: 'reparar' },
    ['js_variables', 'js_operadores', 'js_funciones', 'js_arreglos'],
    'Un nudo de funciones anidadas, cada una esperando a la de adentro. Tiene atrapado al espíritu de JavaScript.',
    'Cuando el código se anida demasiado («callback hell»), se separa en funciones con nombre, y para lo que tarda (pedir datos) se usan promesas con async y await.'),
];

const ROWS = [
  'UUHHHHHUUUUHUUHHUHHHHUUUHUHUUUHUUHUUUUHHUHHUHUHH',
  'HUHHHHHHHHHHUHUHUUHUHUUHUHHUUUUHUUHUHUUHUHUHUHHU',
  'UUrrrrrrrrrrggggggggggfffffgggggggggssssssssssUU',
  'HUrUUUrrUUUrgQQQgggggfffffffgggggQQQssQQQssHHHHU',
  'UUrUUUrrUUUrgQQQggggfffffffffggggQQQssQQQssHHHUH',
  'HUrUUUrrUUUrgQQQggggfffffffffggggQQQssQQQssHHHHH',
  'HHrrrrrrrrrrggggggggfffffffffgggggggssssssssssUU',
  'UHrrrrrrrrrrggggggggfffffffffgggggggssssssssssUU',
  'UHrQQQrrUUUrgHHHggggfffffffffggggUUUssHHHssHHHUH',
  'UUrQQQrrUUUrgHHHgggggfffffffgggggUUUssHHHssHHHUU',
  'UUrQQQrrUUUrgHHHggggggfffffggggggUUUssHHHssHHHHU',
  'UUrrrrrrrrrrgggggggggggppgggggggggggssssssssssUU',
  'UUrrrrrrrrrrgggggggggggppgggggggggggssssssssssUH',
  'UHrHHHrrrrrrgHHHgggggggppgggQQQggHHHsssssssUUUHU',
  'HUrHHHrrrrrrrHHHrrrr,,,pp,,,QQQssHHHsssssssUUUHH',
  'HUrHHHrrrrrrrHHHrrrr,,,pp,,,QQQssHHHsssssssUUUHU',
  'HHrrrrfffffrrrrrrrrr,,,pp,,,,sssssssssfffffsssHU',
  'HUrrrfffffffrrrrrrrr,,,fff,,,ssssssssfffffffssUH',
  'HHrrfffffffffrrrrrrr,,fffff,,sssssssfffffffffsHU',
  'UUrrfffffffffrrrrrrr,fffffff,sssssssfffffffffsUU',
  'HUrpfffffffffppppppppfffffffppppppppfffffffffsUU',
  'UHrpfffffffffppppppppfffffffppppppppfffffffffsUU',
  'HUrrfffffffffrrrrrrr,,fffff,,sssssssfffffffffsUH',
  'UUrrrfffffffrUUUrrHHH,,fff,,HHHssHHHsfffffffssHH',
  'HUrrrrfffffrrUUUrrHHH,,pp,,,HHHssHHHssfffffsssHH',
  'UUrrrrrrrrrrrUUUrrHHH,,pp,,,HHHssHHHssssssssssUU',
  'UHrrrrrrrrrrrrrrrrrr,,,pp,,,,sssssssssssssssssUU',
  'UHrrrrrrrrrrrrrrrrrr,,,pp,,,,sssssssssssssssssHU',
  'HUrrrrrrQQQrrHHHrrUUU,,pp,,,UUUssUUUssQQQssUUUUU',
  'HUrrrrrrQQQrrHHHrrUUU,,pp,,,UUUssUUUssQQQssUUUUH',
  'UHrrrrrrQQQrrHHHrrUUU,,pp,,,UUUssUUUssQQQssUUUUH',
  'HUrrrrrrrrrrrrrrrrrrfffppfff,sssssssssssssssssUH',
  'HUrrrrrrrrrrrrrrrrrrfffppfff,sssssssssssssssssHU',
  'UHrUUUrrHHHrrHHHrrrrfffppfff,ssssHHHssUUUssUUUUU',
  'UUrUUUrrHHHrrHHHrrrrfffppfff,ssssHHHssUUUssUUUHH',
  'HUrUUUrrHHHrrHHHrrrrfffppfff,ssssHHHssUUUssUUUUU',
  'HHrrrrrrrrrrrrrrrrrrfffbbfff,sssssssssssssssssUU',
  'HUrrrrrrrrrrrrrrrrrrfffbbfff,sssssssssssssssssHH',
  'HHHHHHUHUUHUHHHUHHUHUHUbbHUUUHHUHUUHUUHHHUHHUUHH',
  'HUUHUHUUHHHUUHHUHHHUUUHbbHUHUUUUUUHHUHHHUUHHHHUH',
];

const ciudad: MapDef = {
  id: 'ciudad', name: 'La Ciudad de las Etiquetas', rows: ROWS, spawn: [23, 34],
  theme: {
    sky: '#d8e4f8', fog: '#e0e8f8', fogDensity: 0.012, ambient: '#5a5a6a', sun: '#fff8e8',
    tiles: { r: '#f0a080', g: '#80b0e0', s: '#f0e080', ',': '#b8c8b0', p: '#4a4a58', f: '#e8e4dc', b: '#6a6a78', H: '#e34f26', U: '#264de4', Q: '#c8b020' },
    props: { tree: '#3a8a4a', trunk: '#5a3a22', rock: '#8a8a98', building: '#f0ebe0', roof: '#c8603a' },
  },
  places: [
    { id: 'plaza_body', name: 'Plaza <body>', text: 'El centro de la ciudad. Todo lo que se ve vive aquí adentro.', x: 24, z: 20, r: 4 },
    { id: 'barrio_html', name: 'Barrio Estructura (HTML)', text: 'Edificios naranjas apilados como etiquetas. Algunos no tienen techo: alguien no los cerró.', x: 8, z: 20, r: 6 },
    { id: 'barrio_css', name: 'Barrio Estilo (CSS)', text: 'Aquí todo combina… o combinaba. Una sola regla grita más fuerte que las demás.', x: 24, z: 6, r: 6 },
    { id: 'barrio_js', name: 'Barrio Acción (JavaScript)', text: 'Las puertas se abren solas, las luces parpadean. Algo se llama a sí mismo sin parar.', x: 40, z: 20, r: 6 },
    { id: 'entrada_web', name: 'La entrada', text: 'La pantalla te dejó en la calle principal. Huele a café y a código recién guardado.', x: 23, z: 34, r: 3 },
  ],
  entities: [
    { kind: 'exit', id: 'volver_uls', x: 23, z: 38, field: 'programacion', zone: 'aulas_p3', to: [48, 15], label: 'Volver al laboratorio de la ULS' },
    {
      kind: 'npc', id: 'npc_maqueta', x: 21, z: 33, unit: 'maqueta', facing: 0,
      talks: [
        { if: { notFlag: 'maqueta_hablo' }, lines: [
          { who: 'maqueta', text: 'Bienvenido a la Ciudad de las Etiquetas. Yo soy Maqueta: dibujo cada calle antes de que exista.' },
          { who: 'maqueta', text: 'Esta ciudad es una página web. Tiene tres barrios, como tres lenguajes: HTML al oeste (qué es cada cosa), CSS al norte (cómo se ve) y JavaScript al este (qué hace).' },
          { who: 'maqueta', text: 'Los tres espíritus de la Web son hermanos, pero cada uno quedó atrapado en su barrio. Libéralos en orden: primero la estructura, después el estilo y al final la acción.' },
          { who: 'maqueta', text: 'Si quieres practicar, te reto a copiar páginas: yo te muestro la meta y tú escribes el código hasta que se vea igual.' },
        ], actions: [{ flag: 'maqueta_hablo' }, { codex: 'concepto:html_etiquetas' }] },
        { lines: [{ who: 'maqueta', text: '¿Copiamos una página? O si prefieres, preguntas rápidas.' }],
          choices: [
            { text: 'Vista previa', actions: [{ minijuego: { tipo: 'vista', rival: 'maqueta', title: 'Copia la página de Maqueta' }, onWin: [{ coins: 15 }, { toast: 'Pixel perfect: +15' }] }] },
            { text: 'Duelo de la Web', actions: [{ minijuego: { tipo: 'duelo', rival: 'maqueta', skill: 0.5, title: 'Duelo con Maqueta' }, onWin: [{ coins: 12 }] }] },
            { text: 'Pesca de bugs', actions: [{ minijuego: { tipo: 'pesca', rival: 'maqueta', title: 'Bugs en la vitrina' }, onWin: [{ coins: 10 }] }] },
            { text: 'Ahora no' },
          ] },
      ],
    },
    { kind: 'sign', id: 'cartel_inspector', x: 12, z: 25, model: 'terminal',
      talks: [{ lines: [
        { who: 'narrador', text: 'Un cartel: «Clic derecho → Inspeccionar». Abajo, en letra chica:' },
        { who: 'narrador', text: '«Cualquier página se puede abrir por dentro con F12: se ve su HTML, su CSS y la consola de JavaScript. Toda la web está hecha de esto.»' },
      ], actions: [{ codex: 'concepto:html_semantica' }, { heal: true }] }] },
    { kind: 'sign', id: 'cartel_paleta', x: 19, z: 12, model: 'sign',
      talks: [{ lines: [
        { who: 'narrador', text: 'Una paleta pintada en la pared: #e34f26, #264de4, #f7df1e. Debajo: «Rojo, verde y azul, de 00 a ff cada uno».' },
      ], actions: [{ codex: 'concepto:css_colores' }] }] },
    { kind: 'sign', id: 'cartel_consola', x: 31, z: 25, model: 'terminal',
      talks: [{ lines: [
        { who: 'narrador', text: '> console.log("Hola desde la consola")' },
        { who: 'narrador', text: 'Hola desde la consola. «console.log es la linterna de JavaScript: si no sabes qué vale algo, imprímelo.»' },
      ], actions: [{ codex: 'concepto:js_variables' }, { heal: true }] }] },
    { kind: 'chest', id: 'cofre_html', x: 6, z: 27, items: [{ id: 'galleta', qty: 2 }], coins: 20 },
    { kind: 'chest', id: 'cofre_css', x: 31, z: 7, items: [{ id: 'cafe', qty: 1 }], coins: 15 },
    { kind: 'chest', id: 'cofre_js', x: 44, z: 26, items: [{ id: 'cafe', qty: 1 }], coins: 15, hidden: true },
    { kind: 'enemy', id: 'web_divs', x: 15, z: 17, group: ['div_sin_cerrar', 'etiqueta_huerfana'], level: 2, spread: 2 },
    { kind: 'enemy', id: 'web_huerfanas', x: 6, z: 12, group: ['etiqueta_huerfana', 'etiqueta_huerfana'], level: 2, spread: 2 },
    { kind: 'enemy', id: 'web_margenes', x: 16, z: 7, group: ['margen_colapsado', 'zindex'], level: 3, spread: 2, if: { flag: 'html_libre' } },
    { kind: 'enemy', id: 'web_zindex', x: 31, z: 12, group: ['zindex', 'zindex'], level: 3, spread: 2, if: { flag: 'html_libre' } },
    { kind: 'enemy', id: 'web_nans', x: 37, z: 26, group: ['nan', 'undefined_js'], level: 3, spread: 2, if: { flag: 'css_libre' } },
    { kind: 'enemy', id: 'web_undefineds', x: 39, z: 12, group: ['undefined_js', 'nan'], level: 3, spread: 2, if: { flag: 'css_libre' } },
    {
      kind: 'enemy', id: 'jefe_div', x: 8, z: 20, group: ['div_infinito'], level: 3, boss: true,
      intro: [
        { who: 'div_infinito', text: '<div><div><div>¿Quién eres?</div></div></div> ¿Título? ¿Menú? ¡Todo es div!' },
        { who: 'narrador', text: 'Dentro de la columna de cajas brilla el espíritu de HTML. Véncela para liberarlo.' },
      ],
      onWin: [{ flag: 'html_libre' }, { celebre: 'html' }, { fichas: 1 }, { codex: 'concepto:html_semantica' }],
    },
    {
      kind: 'enemy', id: 'jefe_important', x: 24, z: 6, group: ['important_jefe'], level: 4, boss: true, if: { flag: 'html_libre' },
      intro: [
        { who: 'important_jefe', text: 'color: red !important; background: red !important; TODO: red !important;' },
        { who: 'narrador', text: 'El espíritu de CSS está atrapado bajo una regla que nadie puede cambiar.' },
      ],
      onWin: [{ flag: 'css_libre' }, { celebre: 'css' }, { fichas: 1 }, { codex: 'concepto:css_selectores' }],
    },
    {
      kind: 'enemy', id: 'jefe_callback', x: 40, z: 20, group: ['callback_hell'], level: 5, boss: true, if: { flag: 'css_libre' },
      intro: [
        { who: 'callback_hell', text: 'hacer(function() { luego(function() { despues(function() { …' },
        { who: 'narrador', text: 'El espíritu de JavaScript da vueltas dentro de la serpiente que se muerde la cola.' },
      ],
      onWin: [{ flag: 'js_libre' }, { celebre: 'js' }, { fichas: 2 }, { codex: 'concepto:js_funciones' }],
    },
    { kind: 'sign', id: 'css_cerrado', x: 24, z: 12, model: 'oculto', if: { notFlag: 'html_libre' },
      talks: [{ lines: [{ who: 'narrador', text: 'Una pared invisible: «No hay estilo sin estructura. Primero, el barrio HTML (al oeste)».' }] }] },
    { kind: 'sign', id: 'js_cerrado', x: 33, z: 20, model: 'oculto', if: { notFlag: 'css_libre' },
      talks: [{ lines: [{ who: 'narrador', text: 'Las puertas del barrio JavaScript no responden: «Primero la estructura y el estilo; la acción va al final».' }] }] },
    { kind: 'npc', id: 'html_libre_npc', x: 11, z: 20, unit: 'c_html', facing: 0, if: { flag: 'html_libre' },
      talks: [{ lines: [
        { who: 'c_html', text: '¡Por fin con nombre! Yo soy la estructura: digo qué es cada cosa. Mis hermanos están en los otros barrios.' },
        { who: 'narrador', text: 'HTML se une a ti como espíritu de tecnología (Célebres → Tecnologías). Su maestría sube con los retos de HTML.' },
      ] }] },
    { kind: 'npc', id: 'css_libre_npc', x: 27, z: 6, unit: 'c_css', facing: 0, if: { flag: 'css_libre' },
      talks: [{ lines: [
        { who: 'c_css', text: 'Ah, ya puedo respirar. Yo soy el estilo: colores, espacios, filas y columnas. Sin mí, la web sería texto negro sobre blanco.' },
        { who: 'narrador', text: 'CSS se une a ti. Su maestría sube con los retos de CSS.' },
      ] }] },
    { kind: 'npc', id: 'js_libre_npc', x: 43, z: 20, unit: 'c_js', facing: 0, if: { flag: 'js_libre' },
      talks: [{ lines: [
        { who: 'c_js', text: '¡Libre! Yo soy la acción: cuando algo se mueve, responde a un clic o pide datos, soy yo. Me hicieron en diez días, y se nota a veces.' },
        { who: 'narrador', text: 'JavaScript se une a ti. Los tres hermanos de la Web están libres.' },
      ] }] },
  ],
};

const quests: QuestDef[] = [{
  id: 'ciudad_web', name: 'Los tres hermanos de la Web', startIf: { flag: 'zona:ciudad' },
  steps: [
    { text: 'Habla con Maqueta en la entrada', done: { flag: 'maqueta_hablo' }, target: 'npc_maqueta', zone: 'ciudad' },
    { text: 'Libera a HTML en el barrio oeste', done: { flag: 'html_libre' }, target: 'jefe_div', zone: 'ciudad' },
    { text: 'Libera a CSS en el barrio norte', done: { flag: 'css_libre' }, target: 'jefe_important', zone: 'ciudad' },
    { text: 'Libera a JavaScript en el barrio este', done: { flag: 'js_libre' }, target: 'jefe_callback', zone: 'ciudad' },
  ],
  reward: [{ fichas: 1 }, { coins: 40 }],
}];

export const WEB: FieldDef = {
  id: 'web', name: 'La Ciudad de las Etiquetas', subtitle: 'Tecnología: HTML, CSS y JavaScript', color: '#e34f26',
  ui: { accent: '#e34f26', accent2: '#264de4' },
  energyName: 'Concentración', coinName: 'Créditos', lang: 'html', techByLang: { html: 'html', css: 'css', js: 'js' },
  units, abilities, items: [], maps: [ciudad], concepts, challenges, topics: TOPICS, quests,
};
