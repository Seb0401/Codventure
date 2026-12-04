// El Café de Java: la zona de la tecnología Java (el lenguaje de Lenguaje de Programación II). Una isla cafetera
// (Java es una isla de Indonesia famosa por su café): el cafetal, el patio de la cafetería, donde cada mesa es una
// clase y los pedidos son objetos, y al fondo la cocina, la JVM, donde se esconde la Clase Dios. Al vencerla queda
// libre el espíritu de Java (data/tecnologias/espiritus.ts).
// Convención de los retos de código: las líneas sueltas van dentro de main; las clases e interfaces, afuera; y los
// métodos static, en la clase principal (así los arma validate:java para ejecutarlos).
import type { AbilityDef, ChallengeDef, ConceptDef, FieldDef, MapDef, QuestDef, UnitDef } from '../../types';

export const TOPICS = [
  { id: 'java_basico', name: 'Java: lo básico' },
  { id: 'java_clases', name: 'Java: clases y objetos' },
  { id: 'java_herencia', name: 'Java: herencia y polimorfismo' },
];

const c = (id: string, topic: string, name: string, summary: string, example?: string[]): ConceptDef =>
  ({ id, field: 'java', topic, name, summary, example });

const concepts: ConceptDef[] = [
  c('java_main', 'java_basico', 'Estructura y main', 'Todo en Java vive dentro de una clase. El programa empieza en public static void main(String[] args) y System.out.println muestra en pantalla. Se compila a bytecode, que corre en la máquina virtual (JVM) de cualquier sistema.',
    ['public class Hola {', '    public static void main(String[] args) {', '        System.out.println("Hola, ULS");', '    }', '}']),
  c('java_tipos', 'java_basico', 'Tipos y operadores', 'Como en C++, cada variable declara su tipo: int, double, boolean, char y String (con mayúscula: es una clase). Entre dos int, / corta los decimales. Para leer del teclado se usa Scanner.',
    ['int edad = 19;', 'double nota = 15.5;', 'boolean aprobado = nota >= 11;', 'Scanner sc = new Scanner(System.in);', 'int n = sc.nextInt();']),
  c('java_string', 'java_basico', 'String', 'Un String se mide con length(), se lee letra por letra con charAt(i) y se compara con equals(): == compara si son el mismo objeto, no si dicen lo mismo. + pega textos, de izquierda a derecha.',
    ['String s = "Java";', 's.length();          // 4', 's.charAt(0);         // J', 's.equals("Java");    // true']),
  c('java_arreglos', 'java_basico', 'Arreglos', 'int[] n = new int[3] crea un arreglo de 3 ceros; también {4, 8, 15}. n.length dice el tamaño (sin paréntesis). El for-each recorre todo: for (int x : n).',
    ['int[] n = {4, 8, 15};', 'for (int x : n) {', '    System.out.println(x);', '}']),
  c('java_metodos', 'java_basico', 'Métodos', 'Un método tiene tipo de retorno, nombre y parámetros. Los static pertenecen a la clase y se llaman sin crear objetos, como main o Math.max.',
    ['static int doble(int n) {', '    return n * 2;', '}']),
  c('java_clase_objeto', 'java_clases', 'Clases y objetos', 'Una clase es el molde (qué datos y qué acciones tiene); un objeto es lo que se crea con new a partir de ella. Cada objeto tiene sus propios valores.',
    ['class Taza {', '    int ml = 250;', '}', 'Taza t = new Taza();', 't.ml = 200;']),
  c('java_constructor', 'java_clases', 'Constructores y this', 'El constructor se llama igual que la clase, no tiene tipo de retorno y prepara el objeto al crearlo. this es «este objeto»: this.tipo = tipo distingue el atributo del parámetro.',
    ['class Cafe {', '    String tipo;', '    Cafe(String tipo) {', '        this.tipo = tipo;', '    }', '}']),
  c('java_encapsulamiento', 'java_clases', 'Encapsulamiento', 'Los atributos van private: solo la clase los toca. Desde afuera se usan métodos public, los getters (leer) y setters (cambiar, con sus controles).',
    ['class Taza {', '    private int ml;', '    public int getMl() { return ml; }', '    public void setMl(int ml) {', '        if (ml >= 0) this.ml = ml;', '    }', '}']),
  c('java_static', 'java_clases', 'static', 'Un atributo static es uno solo para toda la clase, compartido por todos los objetos (un contador de pedidos, por ejemplo). Un método static se llama con el nombre de la clase.',
    ['class Pedido {', '    static int total = 0;', '    Pedido() { total++; }', '}', 'Pedido.total;']),
  c('java_extends', 'java_herencia', 'Herencia: extends y super', 'class Latte extends Cafe: Latte hereda lo de Cafe y agrega o cambia cosas. super llama a la clase madre: super(...) a su constructor y super.metodo() a su versión del método. Solo se hereda de una clase.',
    ['class Latte extends Cafe {', '    Latte() { super("Latte"); }', '}']),
  c('java_override', 'java_herencia', 'Polimorfismo y @Override', 'Una clase hija puede reemplazar un método de la madre (@Override). Una variable del tipo madre puede guardar un objeto hijo, y al llamar al método se ejecuta la versión del objeto real.',
    ['Bebida b = new Cafe();', 'b.nombre();   // el nombre() de Cafe']),
  c('java_abstract', 'java_herencia', 'Clases abstractas', 'Una clase abstract no se puede crear con new: es una base. Puede tener métodos abstract (sin cuerpo) que cada hija está obligada a escribir.',
    ['abstract class Bebida {', '    abstract String preparar();', '}']),
  c('java_interface', 'java_herencia', 'Interfaces', 'Una interface dice qué métodos hay que tener, sin decir cómo. Una clase la cumple con implements y puede implementar varias a la vez.',
    ['interface Bebible {', '    String sabor();', '}', 'class Te implements Bebible {', '    public String sabor() { return "suave"; }', '}']),
];

type R = Omit<ChallengeDef, 'field'>;
const f = (r: R): ChallengeDef => ({ ...r, field: 'java' });

const challenges: ChallengeDef[] = ([
  // ----- ¿Qué imprime? (validate:java los ejecuta) -----
  { id: 'java_i1', concept: 'java_tipos', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['System.out.println(7 / 2);'], options: ['3', '3.5', '4', '3.0'], answer: 0, explain: 'Entre dos int, / corta los decimales (igual que en C++).' },
  { id: 'java_i2', concept: 'java_tipos', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['System.out.println(7 / 2.0);'], options: ['3.5', '3', '4', '3,5'], answer: 0, explain: 'Con un double en la cuenta, el resultado es double.' },
  { id: 'java_i3', concept: 'java_string', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['String s = "Java";', 'System.out.println(s.length());'], options: ['4', '3', '5', 'Java'], answer: 0, explain: 'length() cuenta las letras.' },
  { id: 'java_i4', concept: 'java_string', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['System.out.println("Hola" + 1 + 2);'], options: ['Hola12', 'Hola3', '3Hola', 'Error'], answer: 0, explain: 'Se va de izquierda a derecha: "Hola" + 1 ya es texto, y se le pega el 2.' },
  { id: 'java_i5', concept: 'java_string', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['System.out.println(1 + 2 + "Hola");'], options: ['3Hola', '12Hola', 'Hola3', 'Error'], answer: 0, explain: 'Primero 1 + 2 (dos números: 3) y después se pega "Hola".' },
  { id: 'java_i6', concept: 'java_string', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['String s = "cafe";', 'System.out.println(s.charAt(0));'], options: ['c', 'a', 'e', 'cafe'], answer: 0, explain: 'charAt cuenta desde 0.' },
  { id: 'java_i7', concept: 'java_arreglos', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['int[] n = {4, 8, 15};', 'System.out.println(n.length);'], options: ['3', '2', '27', '15'], answer: 0, explain: 'length (sin paréntesis en los arreglos) dice cuántos hay.' },
  { id: 'java_i8', concept: 'java_arreglos', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['int[] n = {4, 8, 15};', 'int s = 0;', 'for (int x : n) {', '    s += x;', '}', 'System.out.println(s);'], options: ['27', '15', '3', '4815'], answer: 0, explain: 'El for-each pasa por cada elemento: 4 + 8 + 15.' },
  { id: 'java_i9', concept: 'java_tipos', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['int x = 5;', 'x++;', 'System.out.println(x * 2);'], options: ['12', '10', '11', '6'], answer: 0, explain: 'x++ suma uno: 6, y 6 * 2 es 12.' },
  { id: 'java_i10', concept: 'java_tipos', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['boolean b = 3 > 2 && 2 > 5;', 'System.out.println(b);'], options: ['false', 'true', '1', 'Error'], answer: 0, explain: '&& necesita que las dos se cumplan; 2 > 5 no.' },
  { id: 'java_i11', concept: 'java_clase_objeto', kind: 'imprime', level: 1, prompt: '¿Qué imprime?', code: ['class Taza {', '    int ml = 250;', '}', '', 'Taza t = new Taza();', 't.ml = t.ml - 50;', 'System.out.println(t.ml);'], options: ['200', '250', '50', 'Error'], answer: 0, explain: 'El objeto t empieza con 250 y le restamos 50.' },
  { id: 'java_i12', concept: 'java_constructor', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['class Cafe {', '    String tipo;', '    Cafe(String tipo) {', '        this.tipo = tipo;', '    }', '}', '', 'Cafe c = new Cafe("Latte");', 'System.out.println(c.tipo);'], options: ['Latte', 'tipo', 'null', 'Cafe'], answer: 0, explain: 'El constructor guarda el parámetro en el atributo con this.tipo.' },
  { id: 'java_i13', concept: 'java_constructor', kind: 'imprime', level: 3, prompt: '¿Qué imprime? (mira el constructor)', code: ['class Cafe {', '    String tipo;', '    Cafe(String tipo) {', '        tipo = tipo;', '    }', '}', '', 'Cafe c = new Cafe("Latte");', 'System.out.println(c.tipo);'], options: ['null', 'Latte', 'tipo', 'Error'], answer: 0, explain: 'Sin this, tipo = tipo copia el parámetro en sí mismo. El atributo se queda en null.' },
  { id: 'java_i14', concept: 'java_static', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['class Contador {', '    static int total = 0;', '    Contador() { total++; }', '}', '', 'new Contador();', 'new Contador();', 'System.out.println(Contador.total);'], options: ['2', '1', '0', 'Error'], answer: 0, explain: 'total es static: uno solo para toda la clase, y cada new le suma.' },
  { id: 'java_i15', concept: 'java_override', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['class Bebida {', '    String nombre() { return "bebida"; }', '}', 'class Cafe extends Bebida {', '    @Override', '    String nombre() { return "cafe"; }', '}', '', 'Bebida b = new Cafe();', 'System.out.println(b.nombre());'], options: ['cafe', 'bebida', 'null', 'Error'], answer: 0, explain: 'Polimorfismo: la variable es Bebida, pero el objeto es un Cafe, y se usa su versión.' },
  { id: 'java_i16', concept: 'java_extends', kind: 'imprime', level: 3, prompt: '¿Qué imprime?', code: ['class Bebida {', '    int precio() { return 5; }', '}', 'class Latte extends Bebida {', '    @Override', '    int precio() { return super.precio() + 3; }', '}', '', 'System.out.println(new Latte().precio());'], options: ['8', '5', '3', '53'], answer: 0, explain: 'super.precio() es el precio de Bebida (5), más 3.' },
  { id: 'java_i17', concept: 'java_string', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['String a = "hola";', 'String b = new String("hola");', 'System.out.println(a.equals(b));'], options: ['true', 'false', 'hola', 'Error'], answer: 0, explain: 'equals compara lo que dicen: los dos dicen "hola".' },
  { id: 'java_i18', concept: 'java_string', kind: 'imprime', level: 3, prompt: '¿Qué imprime?', code: ['String a = "hola";', 'String b = new String("hola");', 'System.out.println(a == b);'], options: ['false', 'true', 'hola', 'Error'], answer: 0, explain: '== pregunta si son el mismo objeto, y new crea otro. Para textos, siempre equals.' },
  { id: 'java_i19', concept: 'java_interface', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['interface Bebible {', '    String sabor();', '}', 'class Te implements Bebible {', '    public String sabor() { return "suave"; }', '}', '', 'Bebible x = new Te();', 'System.out.println(x.sabor());'], options: ['suave', 'sabor', 'null', 'Error'], answer: 0, explain: 'Una variable de tipo interface guarda cualquier objeto que la implemente.' },
  { id: 'java_i20', concept: 'java_metodos', kind: 'imprime', level: 2, prompt: '¿Qué imprime?', code: ['static int doble(int n) {', '    return n * 2;', '}', '', 'System.out.println(doble(doble(3)));'], options: ['12', '6', '9', '36'], answer: 0, explain: 'doble(3) es 6 y doble(6) es 12.' },
  // ----- Reparar (validate:java ejecuta el arreglado) -----
  { id: 'java_r1', concept: 'java_main', kind: 'reparar', level: 1, prompt: 'No compila: «\';\' expected».', code: ['System.out.println("Hola")'], bug: 0, options: ['System.out.println("Hola");', 'System.out.println("Hola"):', 'System.out.printn("Hola");', 'print("Hola");'], answer: 0, explain: 'Cada instrucción termina en punto y coma.' },
  { id: 'java_r2', concept: 'java_string', kind: 'reparar', level: 2, prompt: 'Siempre dice «distintos», aunque los dos digan hola.', code: ['String a = "hola";', 'String b = new String("hola");', 'if (a == b) System.out.println("iguales");', 'else System.out.println("distintos");'], bug: 2, options: ['if (a.equals(b)) System.out.println("iguales");', 'if (a = b) System.out.println("iguales");', 'if (a === b) System.out.println("iguales");', 'if (a.equal(b)) System.out.println("iguales");'], answer: 0, explain: 'Los String se comparan con equals.' },
  { id: 'java_r3', concept: 'java_arreglos', kind: 'reparar', level: 2, prompt: 'Da ArrayIndexOutOfBoundsException al final.', code: ['int[] n = {4, 8, 15};', 'for (int i = 0; i <= n.length; i++) {', '    System.out.println(n[i]);', '}'], bug: 1, options: ['for (int i = 0; i < n.length; i++) {', 'for (int i = 1; i <= n.length; i++) {', 'for (int i = 0; i <= n.length(); i++) {', 'for (int i = 0; i < n.size(); i++) {'], answer: 0, explain: 'Las posiciones van de 0 a length - 1: con <= se pasa una.' },
  { id: 'java_r4', concept: 'java_constructor', kind: 'reparar', level: 2, prompt: 'Imprime null: el constructor no guarda el nombre.', code: ['class Barista {', '    String nombre;', '    Barista(String nombre) {', '        nombre = nombre;', '    }', '}', '', 'Barista b = new Barista("Granito");', 'System.out.println(b.nombre);'], bug: 3, options: ['        this.nombre = nombre;', '        nombre = this.nombre;', '        String nombre = nombre;', '        super.nombre = nombre;'], answer: 0, explain: 'this.nombre es el atributo; nombre, el parámetro.' },
  { id: 'java_r5', concept: 'java_encapsulamiento', kind: 'reparar', level: 2, prompt: 'No compila: precio es private.', code: ['class Taza {', '    private int precio = 5;', '    public int getPrecio() { return precio; }', '}', '', 'Taza t = new Taza();', 'System.out.println(t.precio);'], bug: 6, options: ['System.out.println(t.getPrecio());', 'System.out.println(t.precio());', 'System.out.println(Taza.precio);', 'System.out.println(t.getprecio());'], answer: 0, explain: 'Lo private se lee desde afuera con su getter.' },
  { id: 'java_r6', concept: 'java_extends', kind: 'reparar', level: 2, prompt: 'No compila: Latte no sabe que es una Bebida.', code: ['class Bebida {', '    int precio() { return 5; }', '}', 'class Latte {', '    int total() { return precio() + 3; }', '}', '', 'System.out.println(new Latte().total());'], bug: 3, options: ['class Latte extends Bebida {', 'class Latte implements Bebida {', 'class Latte extends Bebida() {', 'class Latte inherits Bebida {'], answer: 0, explain: 'Se hereda de una clase con extends; implements es para interfaces.' },
  // ----- Armar la clase (minijuego): del UML al código; validate:java compila cada una -----
  { id: 'java_k1', concept: 'java_encapsulamiento', kind: 'clase', level: 1, prompt: 'Arma la clase Taza: atributo privado, constructor y getter.',
    uml: { name: 'Taza', attrs: ['- ml: int'], methods: ['+ Taza(ml: int)', '+ getMl(): int'] },
    code: ['class Taza {', '    private int ml;', '', '    public Taza(int ml) {', '        this.ml = ml;', '    }', '', '    public int getMl() {', '        return ml;', '    }', '}'],
    blanks: [
      { line: 1, wrong: ['    public int ml;', '    private ml int;', '    int private ml;'] },
      { line: 3, wrong: ['    public void Taza(int ml) {', '    public taza(int ml) {', '    public Taza() {'] },
      { line: 4, wrong: ['        ml = ml;', '        this.ml = this.ml;', '        return ml;'] },
      { line: 7, wrong: ['    public void getMl() {', '    private int getMl() {', '    public int getMl(int ml) {'] },
    ],
    why: ['Primero private (el «-» del UML), después el tipo y el nombre.', 'El constructor se llama igual que la clase, sin tipo de retorno (ni void), y recibe el int ml.', 'this.ml es el atributo y ml el parámetro: this.ml = ml.', 'public (el «+»), devuelve int y no recibe nada.'],
    explain: 'En UML: - es private, + es public, y después de los dos puntos va el tipo. En Java el tipo va antes.' },
  { id: 'java_k2', concept: 'java_encapsulamiento', kind: 'clase', level: 2, prompt: 'Arma la clase Barista.',
    uml: { name: 'Barista', attrs: ['- nombre: String', '- tazas: int'], methods: ['+ Barista(nombre: String)', '+ getNombre(): String', '+ servir(): void   (suma una taza)'] },
    code: ['class Barista {', '    private String nombre;', '    private int tazas;', '', '    public Barista(String nombre) {', '        this.nombre = nombre;', '        this.tazas = 0;', '    }', '', '    public String getNombre() {', '        return nombre;', '    }', '', '    public void servir() {', '        tazas++;', '    }', '}'],
    blanks: [
      { line: 1, wrong: ['    public String nombre;', '    private string nombre;', '    String private nombre;'] },
      { line: 4, wrong: ['    public void Barista(String nombre) {', '    public Barista(nombre) {', '    public Barista(String) {'] },
      { line: 9, wrong: ['    public void getNombre() {', '    public String getNombre(String nombre) {', '    private String getNombre() {'] },
      { line: 13, wrong: ['    public int servir() {', '    public void servir(int tazas) {', '    public static void servir() {'] },
    ],
    why: ['Primero private (el «-»), después String (con mayúscula: es una clase) y el nombre.', 'El constructor: mismo nombre que la clase, sin tipo de retorno, y cada parámetro con su tipo.', 'Un getter es public, no recibe nada y devuelve el atributo (un String).', 'servir es public, no devuelve nada (void), no recibe nada y no es static: suma las tazas de este barista.'],
    explain: 'Atributos private, métodos public, y cada objeto lleva su propia cuenta de tazas.' },
  { id: 'java_k3', concept: 'java_static', kind: 'clase', level: 2, prompt: 'Arma la clase Pedido: cada pedido nuevo toma el siguiente número.',
    uml: { name: 'Pedido', attrs: ['- numero: int', '- total: int  {static}'], methods: ['+ Pedido()   (total++ y numero = total)', '+ getTotal(): int  {static}'] },
    code: ['class Pedido {', '    private int numero;', '    private static int total = 0;', '', '    public Pedido() {', '        total++;', '        numero = total;', '    }', '', '    public static int getTotal() {', '        return total;', '    }', '}'],
    blanks: [
      { line: 2, wrong: ['    private int total = 0;', '    private final int total = 0;', '    static private total = 0;'] },
      { line: 6, wrong: ['        numero++;', '        total = numero;', '        numero = 0;'] },
      { line: 9, wrong: ['    public int getTotal() {', '    public static void getTotal() {', '    static getTotal() {'] },
    ],
    why: ['Si total no es static, cada pedido tendría su propio total y todos serían el número 1.', 'El número del pedido es el total después de sumar.', 'Marcado {static} en el UML y devuelve int: public static int getTotal().'],
    explain: 'static: uno para toda la clase. Por eso sirve para contar cuántos objetos se crearon.' },
  { id: 'java_k4', concept: 'java_extends', kind: 'clase', level: 2, prompt: 'Arma la clase Latte, que hereda de Cafe.',
    uml: { name: 'Latte', parent: 'Cafe', attrs: ['- leche: int'], methods: ['+ Latte(leche: int)   (llama a super("Latte"))', '+ precio(): int   (el de Cafe + 2)'] },
    code: ['class Cafe {', '    protected String tipo;', '    public Cafe(String tipo) { this.tipo = tipo; }', '    public int precio() { return 5; }', '}', '', 'class Latte extends Cafe {', '    private int leche;', '', '    public Latte(int leche) {', '        super("Latte");', '        this.leche = leche;', '    }', '', '    @Override', '    public int precio() {', '        return super.precio() + 2;', '    }', '}'],
    blanks: [
      { line: 6, wrong: ['class Latte implements Cafe {', 'class Latte : Cafe {', 'class Latte extends Cafe() {'] },
      { line: 10, wrong: ['        Cafe("Latte");', '        this("Latte");', '        super = "Latte";'] },
      { line: 14, wrong: ['    @Overload', '    @override', '    override'] },
      { line: 16, wrong: ['        return precio() + 2;', '        return Cafe.precio() + 2;', '        return this.precio + 2;'] },
    ],
    why: ['Se hereda de una clase con extends, sin paréntesis.', 'super("Latte") llama al constructor de la madre, y va primero.', 'La anotación es @Override: con @ y con O mayúscula.', 'super.precio() es el de Cafe; sin super, precio() se llamaría a sí mismo para siempre.'],
    explain: 'La hija llama a la madre con super: al constructor con super(...) y a su método con super.precio().' },
  { id: 'java_k5', concept: 'java_abstract', kind: 'clase', level: 3, prompt: 'Arma la clase abstracta Bebida.',
    uml: { name: 'Bebida', abstract: true, attrs: [], methods: ['+ preparar(): String  {abstract}', '+ servir(): String   ("Servido: " + preparar())'] },
    code: ['abstract class Bebida {', '    public abstract String preparar();', '', '    public String servir() {', '        return "Servido: " + preparar();', '    }', '}'],
    blanks: [
      { line: 0, wrong: ['class Bebida {', 'abstract Bebida {', 'interface class Bebida {'] },
      { line: 1, wrong: ['    public abstract String preparar() { }', '    public String preparar();', '    abstract public void preparar();'] },
      { line: 4, wrong: ['        return "Servido: " + preparar;', '        System.out.println("Servido: " + preparar());', '        return "Servido: " + this.preparar;'] },
    ],
    why: ['Si tiene un método abstract, la clase se declara abstract class.', 'Un método abstract no tiene cuerpo (termina en punto y coma) y aquí devuelve String.', 'servir devuelve (return) el texto, y preparar() es una llamada: lleva paréntesis.'],
    explain: 'La clase abstracta deja el «cómo» de preparar a cada hija, pero ya sabe servir.' },
  { id: 'java_k6', concept: 'java_interface', kind: 'clase', level: 3, prompt: 'Arma la interface Bebible y la clase Te que la cumple.',
    uml: { name: 'Te', iface: 'Bebible', attrs: [], methods: ['+ sabor(): String   (devuelve "suave")'] },
    code: ['interface Bebible {', '    String sabor();', '}', '', 'class Te implements Bebible {', '    @Override', '    public String sabor() {', '        return "suave";', '    }', '}'],
    blanks: [
      { line: 1, wrong: ['    String sabor() { }', '    public String sabor;', '    abstract sabor();'] },
      { line: 4, wrong: ['class Te extends Bebible {', 'class Te implement Bebible {', 'class Te implements Bebible() {'] },
      { line: 6, wrong: ['    String sabor() {', '    public void sabor() {', '    public String Sabor() {'] },
    ],
    why: ['En una interface, el método va sin cuerpo: solo su firma.', 'Una interface se cumple con implements (con s), sin paréntesis.', 'Tiene que ser public (los métodos de una interface lo son), devolver String y llamarse igual: sabor.'],
    explain: 'La interface promete; la clase cumple.' },
  // ----- Opción múltiple y verdadero o falso -----
  { id: 'java_o1', concept: 'java_main', kind: 'opcion', level: 1, prompt: '¿Dónde empieza a ejecutarse un programa de Java?', options: ['En public static void main(String[] args)', 'En la primera línea del archivo', 'En el constructor', 'En la clase más larga'], answer: 0, explain: 'main es la puerta de entrada.' },
  { id: 'java_o2', concept: 'java_tipos', kind: 'opcion', level: 1, prompt: '¿Qué tipo guarda un número con decimales?', options: ['double', 'int', 'boolean', 'char'], answer: 0, explain: 'double (o float, con menos precisión).' },
  { id: 'java_o3', concept: 'java_string', kind: 'opcion', level: 1, prompt: '¿Cómo se comparan dos String por lo que dicen?', options: ['a.equals(b)', 'a == b', 'a = b', 'a.compare(b)'], answer: 0, explain: '== compara si son el mismo objeto.' },
  { id: 'java_o4', concept: 'java_clase_objeto', kind: 'opcion', level: 1, prompt: '¿Qué diferencia hay entre una clase y un objeto?', options: ['La clase es el molde; el objeto, lo que se crea con new', 'Son lo mismo', 'El objeto es el molde', 'La clase solo guarda números'], answer: 0, explain: 'De una clase Taza salen muchas tazas.' },
  { id: 'java_o5', concept: 'java_constructor', kind: 'opcion', level: 1, prompt: '¿Qué tiene de especial un constructor?', options: ['Se llama igual que la clase y no tiene tipo de retorno', 'Siempre se llama main', 'Devuelve void', 'Es static'], answer: 0, explain: 'Se ejecuta con cada new.' },
  { id: 'java_o6', concept: 'java_encapsulamiento', kind: 'opcion', level: 1, prompt: '¿Para qué se ponen los atributos private?', options: ['Para que solo la clase los cambie, con sus métodos', 'Para que corran más rápido', 'Para que no ocupen memoria', 'Para que sean constantes'], answer: 0, explain: 'Así un setter puede controlar, por ejemplo, que no haya precios negativos.' },
  { id: 'java_o7', concept: 'java_static', kind: 'opcion', level: 2, prompt: '¿Qué significa static en un atributo?', options: ['Que es uno solo, compartido por toda la clase', 'Que no se puede cambiar', 'Que es privado', 'Que se borra al terminar'], answer: 0, explain: 'Lo que no se puede cambiar es final.' },
  { id: 'java_o8', concept: 'java_extends', kind: 'opcion', level: 2, prompt: '¿Qué hace super.precio()?', options: ['Llama al precio() de la clase madre', 'Llama al precio más alto', 'Crea una superclase', 'Borra el método'], answer: 0, explain: 'Sirve para ampliar el método de la madre en vez de reescribirlo entero.' },
  { id: 'java_o9', concept: 'java_abstract', kind: 'opcion', level: 2, prompt: '¿Qué es una clase abstracta?', options: ['Una clase que no se puede crear con new y sirve de base', 'Una clase sin atributos', 'Una clase privada', 'Una clase que no compila'], answer: 0, explain: 'new Bebida() da error si Bebida es abstract.' },
  { id: 'java_o10', concept: 'java_interface', kind: 'opcion', level: 3, prompt: '¿Cuál es una diferencia entre interface y clase abstracta?', options: ['Una clase puede implementar varias interfaces, pero heredar de una sola clase', 'La interface se usa con extends', 'La clase abstracta no puede tener métodos', 'Son exactamente lo mismo'], answer: 0, explain: 'Por eso las interfaces sirven para «capacidades»: Bebible, Comparable…' },
  { id: 'java_o11', concept: 'java_override', kind: 'opcion', level: 2, prompt: '¿Qué indica @Override?', options: ['Que el método reemplaza uno de la madre (y el compilador lo revisa)', 'Que el método es privado', 'Que se ejecuta dos veces', 'Que es un método nuevo'], answer: 0, explain: 'Si te equivocas en el nombre, @Override hace que no compile en vez de fallar en silencio.' },
  { id: 'java_v1', concept: 'java_main', kind: 'vf', level: 1, prompt: 'Java y JavaScript son el mismo lenguaje.', answer: false, explain: 'Son muy distintos; JavaScript tomó el nombre por moda en 1995.' },
  { id: 'java_v2', concept: 'java_tipos', kind: 'vf', level: 1, prompt: 'En Java hay que declarar el tipo de cada variable, como en C++.', answer: true, explain: 'Es de tipado estático: el compilador revisa los tipos antes de correr.' },
  { id: 'java_v3', concept: 'java_arreglos', kind: 'vf', level: 1, prompt: 'Un arreglo de Java sabe su tamaño: n.length.', answer: true, explain: 'En C++ hay que llevar la cuenta aparte.' },
  { id: 'java_v4', concept: 'java_extends', kind: 'vf', level: 2, prompt: 'En Java una clase puede heredar (extends) de dos clases a la vez.', answer: false, explain: 'Solo de una; pero puede implementar varias interfaces.' },
  { id: 'java_v5', concept: 'java_main', kind: 'vf', level: 2, prompt: 'Java se compila a bytecode, que corre en la máquina virtual (JVM) de cualquier sistema.', answer: true, explain: '«Escríbelo una vez, córrelo en todas partes».' },
  { id: 'java_v6', concept: 'java_clase_objeto', kind: 'vf', level: 2, prompt: 'Si no escribes ningún constructor, Java pone uno vacío por ti.', answer: true, explain: 'El constructor por defecto, sin parámetros.' },
  // ----- Ordenar -----
  { id: 'java_ord1', concept: 'java_main', kind: 'ordenar', level: 1, prompt: 'Ordena el programa más chico de Java.', steps: ['public class Hola {', '    public static void main(String[] args) {', '        System.out.println("Hola");', '    }', '}'], explain: 'Clase por fuera, main por dentro y la instrucción en el centro.' },
  { id: 'java_ord2', concept: 'java_override', kind: 'ordenar', level: 2, prompt: 'Ordena para mostrar el polimorfismo.', steps: ['class Bebida { String nombre() { return "bebida"; } }', 'class Cafe extends Bebida { String nombre() { return "cafe"; } }', 'Bebida b = new Cafe();', 'System.out.println(b.nombre());'], explain: 'Las clases antes de usarlas; imprime «cafe».' },
  // ----- Pesca de bugs -----
  { id: 'java_p1', concept: 'java_tipos', kind: 'pesca', level: 1, prompt: 'Atrapa las líneas con error',
    code: ['int x = 5;', 'String s = "hola"', 'System.out.println(s);', 'System.out.printn(x);', 'double d = 2.5;', 'boolean b = "true";', "char c = 'a';", 'int[] n = new int[3];'],
    bugs: [1, 3, 5], why: ['Falta el punto y coma.', 'Es println.', '"true" es un String; el boolean es true sin comillas.'], explain: 'El compilador de Java no deja pasar ni uno.' },
  { id: 'java_p2', concept: 'java_encapsulamiento', kind: 'pesca', level: 2, prompt: 'Atrapa las líneas con error',
    code: ['class Taza {', '    private int ml;', '    public Taza(int ml) { this.ml = ml; }', '    public void getMl() { return ml; }', '}', 'Taza t = Taza(250);', 'Taza u = new Taza(300);', 'int m = u.ml;'],
    bugs: [3, 5, 7], why: ['Un método void no puede devolver ml: debería ser int.', 'Para crear un objeto hace falta new.', 'ml es private: desde afuera se usa el getter.'], explain: 'Clases, new y private.' },
  { id: 'java_p3', concept: 'java_extends', kind: 'pesca', level: 2, prompt: 'Atrapa las líneas con error',
    code: ['abstract class Bebida { }', 'class Cafe extends Bebida { }', 'class Te extends Bebida, Hierba { }', 'interface Bebible { String sabor(); }', 'class Moca implements Bebible { public String sabor() { return "dulce"; } }', 'class Latte extend Cafe { }', 'Bebible x = new Bebible();', 'Bebida b = new Cafe();'],
    bugs: [2, 5, 6], why: ['Solo se hereda de una clase.', 'Es extends, con s.', 'Una interface no se puede crear con new.'], explain: 'Herencia simple, interfaces que no se instancian.' },
] satisfies R[]).map(f);

// ----- Habilidades de los enemigos -----
const abilities: AbilityDef[] = [
  { id: 'java_npe', name: 'NullPointerException', field: 'java', description: 'Te pide un método… a la nada.', element: 'caos', kind: 'attack', shape: 'single', range: 4, power: 6, cost: 1, cooldown: 2, fx: 'bolt', color: '#c8c8d8' },
  { id: 'java_fuera', name: 'Index 3 out of bounds', field: 'java', description: 'Se pasa una casilla y golpea lo que haya ahí.', element: 'caos', kind: 'attack', shape: 'line', range: 3, power: 5, cost: 1, cooldown: 1, fx: 'beam', color: '#f89820' },
  { id: 'java_cast', name: 'ClassCastException', field: 'java', description: 'Te trata como lo que no eres, a golpes.', element: 'caos', kind: 'attack', shape: 'around', range: 0, area: 1, power: 5, cost: 2, cooldown: 2, fx: 'aura', color: '#5382a1' },
  { id: 'java_todo', name: 'hacerTodo()', field: 'java', description: 'Un método de 3000 líneas que cae entero.', element: 'caos', kind: 'attack', shape: 'area', range: 4, area: 1, power: 6, cost: 2, cooldown: 2, fx: 'blast', color: '#f89820' },
  { id: 'java_static_todo', name: 'static todo', field: 'java', description: 'Todo compartido, todo enredado: un latigazo para cualquiera.', element: 'caos', kind: 'attack', shape: 'line', range: 4, power: 7, cost: 2, cooldown: 2, fx: 'beam', color: '#5382a1', status: [{ id: 'aturdido', turns: 1, chance: 0.25 }] },
];

// ----- Unidades -----
const units: UnitDef[] = [
  {
    id: 'granito', name: 'Granito', title: 'El barista de las clases', field: 'java',
    model: { skin: '#b07850', body: '#6f4e37', legs: '#2a2018', accent: '#f8f0e0', hair: { style: 'curly', color: '#1a1410' }, top: 'vest', build: 'slim', accessories: ['mustache'], accessoryColor: '#1a1410', mouth: 'smile' },
    stats: { hp: 30, atk: 3, def: 2, mov: 3, spd: 5, energy: 4 }, element: 'ingenio', abilities: ['java_npe'], kind: 'veloz',
    bio: 'Prepara cada bebida siguiendo una receta (una clase) y cada taza que sirve es un objeto nuevo. Nunca sirve sin new.',
  },
  {
    id: 'dona_herencia', name: 'Doña Herencia', title: 'La que heredó el cafetal', field: 'java',
    model: { skin: '#c89878', body: '#5382a1', legs: '#3a3a4a', accent: '#f89820', hair: { style: 'bun', color: '#e8e8e8' }, top: 'dress', build: 'slim', accessories: ['glasses'], accessoryColor: '#c8a030', mouth: 'smile' },
    stats: { hp: 30, atk: 3, def: 2, mov: 3, spd: 4, energy: 4 }, element: 'ingenio', abilities: ['java_cast'], kind: 'veloz',
    bio: 'Heredó el cafetal de su madre y se lo dejará a sus hijas, con sus cambios. «Extends», dice, «es quedarte con lo bueno y mejorar lo tuyo».',
  },
  {
    id: 'npe', name: 'NullPointerException', title: 'Una referencia a nada', field: 'java',
    model: { shape: 'monster', monster: 'fantasma_null', skin: '#d8d8e8', body: '#5382a1', eyes: '#f89820' },
    stats: { hp: 14, atk: 7, def: 1, mov: 4, spd: 8, energy: 4 }, growth: { hp: 2, atk: 1.2 },
    element: 'caos', resist: { logica: 1.5, fisico: 0.8 }, abilities: ['java_npe'], kind: 'tirador',
    xp: 14, coins: 5, drops: [{ item: 'cafe', chance: 0.3 }],
    bio: 'El error más famoso de Java. Aparece cuando usas un objeto que nunca se creó.',
    lesson: 'Una variable de objeto sin new vale null. Si le pides un método (taza.getMl()), Java lanza NullPointerException. Crea el objeto o revisa que no sea null antes de usarlo.',
  },
  {
    id: 'fuera_rango', name: 'ArrayIndexOutOfBounds', title: 'Se pasó una casilla', field: 'java',
    model: { shape: 'monster', monster: 'revoltijo', skin: '#f8d8b0', body: '#f89820', accent: '#3a2a1a' },
    stats: { hp: 20, atk: 6, def: 3, mov: 3, spd: 5, energy: 4 }, growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { logica: 1.4, caos: 0.5 }, abilities: ['java_fuera'], kind: 'comun',
    xp: 14, coins: 5, drops: [{ item: 'galleta', chance: 0.3 }],
    bio: 'Siempre cuenta hasta length, una más de la cuenta.',
    lesson: 'Un arreglo de n elementos va de 0 a n - 1. Un for con i <= n.length se pasa una: usa i < n.length.',
  },
  {
    id: 'class_cast', name: 'ClassCastException', title: 'Te confunde con otra clase', field: 'java',
    model: { shape: 'monster', monster: 'bicho', skin: '#c8d8e8', body: '#5382a1', accent: '#f89820' },
    stats: { hp: 22, atk: 6, def: 3, mov: 3, spd: 5, energy: 4 }, growth: { hp: 3, atk: 1, def: 0.6 },
    element: 'caos', resist: { logica: 1.4, caos: 0.5 }, abilities: ['java_cast'], kind: 'comun',
    xp: 15, coins: 5, drops: [{ item: 'galleta', chance: 0.3 }],
    bio: 'Agarró un Te y quiso usarlo como Cafe.',
    lesson: 'Con (Cafe) b le dices a Java «confía, es un Cafe». Si el objeto es otra cosa, explota. Antes se revisa con instanceof.',
  },
  {
    id: 'clase_dios', name: 'La Clase Dios', title: 'Hace todo, sabe todo, no la entiende nadie', field: 'java',
    model: { shape: 'giant', skin: '#e8c8a8', body: '#5382a1', legs: '#2a2a3a', accent: '#f89820', top: 'suit', build: 'broad', hair: { style: 'flat', color: '#e8e8e8' }, accessories: ['tentacles', 'halo', 'extra_eyes'], accessoryColor: '#f89820', eyes: '#ff3b3b', aura: '#f89820', scale: 1.7 },
    stats: { hp: 76, atk: 8, def: 3, mov: 3, spd: 6, energy: 8 }, growth: { hp: 10, atk: 1.2, def: 0.6 },
    element: 'caos', resist: { logica: 1.4, caos: 0.4 }, abilities: ['java_todo', 'java_static_todo'],
    special: { name: 'public static void hacerTodo()', shout: '¡Yo cobro, yo cocino, yo sirvo, yo lavo las tazas! ¡Nadie más!', color: '#f89820', every: 10, steps: [
      { kind: 'ring', count: 8, power: 4, waves: 3, gap: 0.6 }, { kind: 'zones', at: 1.4, pattern: 'lineas', power: 5 }] },
    boss: true, xp: 95, coins: 48, kind: 'jefe',
    phases: [
      { atHp: 0.5, name: 'Refactorizar', text: 'La Clase Dios se parte en pedazos. ¡Arma clases chicas, cada una con su trabajo!', minijuego: 'clase',
        arena: { sky: '#2a1a10', fog: '#3a2618', light: '#f89820' }, haste: 1.15, model: { body: '#6f4e37' } },
    ],
    exam: ['java_encapsulamiento', 'java_static', 'java_extends', 'java_abstract', 'java_interface'],
    bio: 'Una sola clase que hace todo en el café: cobra, cocina, sirve y guarda las cuentas, en tres mil líneas. Se tragó al espíritu de Java.',
    lesson: 'Una «clase Dios» es un error de diseño: una clase que hace demasiado. Lo sano es repartir: cada clase con una sola responsabilidad (Barista, Pedido, Caja), que se usan entre sí.',
  },
];

const ROWS = [
  '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~w~wwwwwsw~w~~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~wwsssssssssssss~~~~~~~~~~~~~',
  '~~~~~~~~~~wwwssssssssssssssssw~~~~~~~~~~',
  '~~~~~~~~~wsss##############sssww~~~~~~~~',
  '~~~~~~wwwsss,#ffffffffffff#ssssww~~~~~~~',
  '~~~~~~wwss,s,#ffffffffffff#,,ssssw~~~~~~',
  '~~~~~~sss,,,,#ffffffffffff#,,,,sss~~~~~~',
  '~~~~wwss,,,,,#ffffffffffff#,,,,,ssww~~~~',
  '~~~wwssTT,T,,#ffffffffffff#,,,,TTsss~~~~',
  '~~~wss,,,,,,,#ffffffffffff#,,,,,,ssss~~~',
  '~~wwss,,,,,,,#ffffffffffff#,,,,,,,ssw~~~',
  '~~wsss,,,,,,,#ffffffffffff#,,,,,,,,ssw~~',
  '~~sss,,,,,,,#######ff#######,,,,,,,ssw~~',
  '~wwss,,,,,,,#bbbbbbbbbbbbbb#,,,,,,,,sw~~',
  '~wws,,,,,,,,#bbbbbbbbbbbbbb#,,,,,,,,ssw~',
  '~wss,,,,,,,,#bbbbbbbbbbbbbb#,,,,,,,,ssw~',
  '~wss,,,,,,,,#bbXbbbbbbbbXbb#,,,,,,,,sss~',
  '~wsss,,,,,,,#bbbbbbbbbbbbbb#,,,,,,,,ssw~',
  '~sss,,,,,,,,#bbbbbbbbbbbbbb#,,,,,,,sssw~',
  '~wws,,,,,,,,#bbbbbbbbbbbbbb#,,,,,,,,ssw~',
  '~~wsT,,T,,T,#bbXbbbbbbbbXbb#,,,TT,Tsssw~',
  '~wsss,,,,,,,#bbbbbbbbbbbbbb#,,,,,,,,ssw~',
  '~~wss,,,,,,,#bbbbbbbbbbbbbb#,,,,,,,ssw~~',
  '~~wsss,,,,,,#bbbbbbbbbbbbbb#,,,,,,,ss~~~',
  '~~~wss,,,,,,#######bb#######,,,,,,sss~~~',
  '~~~~wsss,,,,,,,,,,,pp,,,,,,,,,,,,sssw~~~',
  '~~~~~sss,,,,,,,,,,,pp,,,,,,,,,,,sssw~~~~',
  '~~~~wwsss,,,,,,,,,,pp,,,,,,,,,,sssw~~~~~',
  '~~~~~~wsss,,,,,,,,,pp,,,,,,,sssssww~~~~~',
  '~~~~~~~wwssss,,,,,,pp,,,,,,sssssww~~~~~~',
  '~~~~~~~~wwssss,ss,,bb,,,sssssss~~~~~~~~~',
  '~~~~~~~~~w~wsssssssbb,sssssww~~~~~~~~~~~',
  '~~~~~~~~~~~~wswssssbbsssww~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~~ww~wbbww~~w~~~~~~~~~~~~~~',
  '~~~~~~~~~~~~~~~~~~~bb~~~~~~~~~~~~~~~~~~~',
];

const cafe: MapDef = {
  id: 'cafe', name: 'El Café de Java', rows: ROWS, spawn: [19, 31],
  theme: {
    sky: '#f0dcc0', fog: '#f0e0c8', fogDensity: 0.012, ambient: '#6a5a4a', sun: '#fff0d8',
    tiles: { ',': '#5a9a48', '.': '#4e8e40', s: '#e8d4a0', b: '#8a5a3a', f: '#c8b8a0', p: '#a08060', '#': '#5382a1', X: '#6f4e37', w: '#6ab8d8', '~': '#3a90c0' },
    props: { tree: '#2f6a2a', trunk: '#5a3a22', rock: '#6f4e37', building: '#5382a1', roof: '#f89820' },
  },
  places: [
    { id: 'muelle_java', name: 'El muelle', text: 'La pantalla te dejó en una isla que huele a café tostado.', x: 19, z: 31, r: 3 },
    { id: 'cafetal', name: 'El cafetal', text: 'Hileras de cafetos, todos iguales: salieron de la misma clase.', x: 7, z: 18, r: 5 },
    { id: 'patio', name: 'El patio de la cafetería', text: 'Cada mesa tiene una receta pegada: una clase. Cada taza servida es un objeto.', x: 19, z: 19, r: 5 },
    { id: 'cocina', name: 'La cocina (la JVM)', text: 'Aquí se ejecuta todo. Huele a algo quemado: una clase que hace demasiado.', x: 19, z: 8, r: 5 },
  ],
  entities: [
    { kind: 'exit', id: 'volver_uls', x: 19, z: 35, field: 'programacion', zone: 'aulas_p3', to: [46, 15], label: 'Volver al laboratorio de la ULS' },
    {
      kind: 'npc', id: 'npc_granito', x: 20, z: 15, unit: 'granito', facing: 0,
      talks: [
        { if: { notFlag: 'granito_hablo' }, lines: [
          { who: 'granito', text: '¡Bienvenido al Café de Java! Soy Granito, el barista. ¿Sabías que Java se llama así por el café de una isla de Indonesia?' },
          { who: 'granito', text: 'Aquí todo es una clase. La receta del latte es la clase Latte; cada latte que sirvo es un objeto nuevo: new Latte().' },
          { who: 'granito', text: 'El problema es la cocina. Una clase se volvió tan grande que hace todo sola, y se tragó al espíritu de Java. La llamamos la Clase Dios.' },
          { who: 'granito', text: 'Para entrar a la cocina, arma bien la receta del menú (el cartel de al lado). Si sabes pasar un diagrama a código, la cocina te abre.' },
        ], actions: [{ flag: 'granito_hablo' }, { codex: 'concepto:java_clase_objeto' }] },
        { lines: [{ who: 'granito', text: '¿Armamos una clase? Yo te paso el diagrama y tú la escribes.' }],
          choices: [
            { text: 'Armar la clase', actions: [{ minijuego: { tipo: 'clase', rival: 'granito', title: 'Las recetas de Granito' }, onWin: [{ coins: 15 }, { toast: 'new Propina(15)' }] }] },
            { text: 'Duelo de Java', actions: [{ minijuego: { tipo: 'duelo', rival: 'granito', skill: 0.5, title: 'Duelo con Granito' }, onWin: [{ coins: 12 }] }] },
            { text: 'Ahora no' },
          ] },
      ],
    },
    { kind: 'sign', id: 'menu_uml', x: 16, z: 14, model: 'sign',
      talks: [
        { if: { notFlag: 'java_receta' }, lines: [{ who: 'narrador', text: 'El menú del día está dibujado como un diagrama de clases. Abajo: «Quien lo pase a Java, entra a la cocina».' }],
          actions: [{ minijuego: { tipo: 'clase', topics: ['java_clases'], title: 'El menú del día' },
            onWin: [{ flag: 'java_receta' }, { coins: 15 }, { toast: 'La puerta de la cocina se abrió' }], onLose: [{ toast: 'error: cannot find symbol. Inténtalo de nuevo.' }] }] },
        { lines: [{ who: 'narrador', text: 'El menú ya está en Java, enmarcado. Alguien le dejó un café encima.' }], actions: [{ heal: true }] },
      ] },
    {
      kind: 'npc', id: 'npc_herencia', x: 8, z: 20, unit: 'dona_herencia', facing: 0,
      talks: [
        { if: { notFlag: 'herencia_hablo' }, lines: [
          { who: 'dona_herencia', text: 'Este cafetal era de mi madre. Yo lo heredé tal cual… y le cambié el riego. Eso es extends: quedarte con lo de la madre y cambiar lo que haga falta.' },
          { who: 'dona_herencia', text: 'Y si mi hija me pide «riega», yo riego a mi manera aunque ella me haya llamado «madre». Eso es polimorfismo, mijito.' },
        ], actions: [{ flag: 'herencia_hablo' }, { codex: 'concepto:java_extends' }] },
        { lines: [{ who: 'dona_herencia', text: 'Mis recetas viejas tienen errores. ¿Me ayudas?' }],
          choices: [
            { text: 'Reparar recetas', actions: [{ minijuego: { tipo: 'reparar', rival: 'dona_herencia', title: 'Las recetas de Doña Herencia' }, onWin: [{ coins: 12 }] }] },
            { text: 'Pesca de bugs', actions: [{ minijuego: { tipo: 'pesca', rival: 'dona_herencia', title: 'Bichos en el cafetal' }, onWin: [{ coins: 10 }] }] },
            { text: 'Ahora no' },
          ] },
      ],
    },
    { kind: 'sign', id: 'cartel_jvm', x: 18, z: 12, model: 'sign',
      talks: [{ lines: [
        { who: 'narrador', text: 'En la puerta de la cocina: «JVM: Java Virtual Machine».' },
        { who: 'narrador', text: '«Aquí se cocina el bytecode. Da igual si la máquina es Windows, Linux o Mac: la receta es la misma.»' },
      ], actions: [{ codex: 'concepto:java_main' }] }] },
    { kind: 'chest', id: 'cofre_cafetal', x: 10, z: 23, items: [{ id: 'cafe', qty: 2 }], coins: 20 },
    { kind: 'chest', id: 'cofre_playa', x: 30, z: 26, items: [{ id: 'galleta', qty: 2 }], coins: 15, hidden: true },
    { kind: 'enemy', id: 'java_nulls', x: 8, z: 16, group: ['npe', 'npe'], level: 2, spread: 2 },
    { kind: 'enemy', id: 'java_indices', x: 32, z: 10, group: ['fuera_rango', 'fuera_rango'], level: 2, spread: 2 },
    { kind: 'enemy', id: 'java_casts', x: 31, z: 22, group: ['class_cast', 'npe'], level: 3, spread: 2 },
    { kind: 'enemy', id: 'java_patio', x: 22, z: 22, group: ['class_cast', 'fuera_rango'], level: 3, spread: 2 },
    {
      kind: 'enemy', id: 'jefe_clase_dios', x: 19, z: 7, group: ['clase_dios'], level: 4, boss: true, if: { flag: 'java_receta' },
      intro: [
        { who: 'clase_dios', text: '¡Yo hago todo! Cobro, cocino, sirvo y lavo. ¿Separar en clases? ¡Para qué, si yo puedo sola!' },
        { who: 'narrador', text: 'Dentro de la Clase Dios brilla el espíritu de Java. Véncela y repártela en clases chicas para liberarlo.' },
      ],
      onWin: [{ flag: 'java_libre' }, { celebre: 'java' }, { fichas: 2 }, { codex: 'concepto:java_abstract' }],
    },
    { kind: 'sign', id: 'cocina_cerrada', x: 20, z: 13, model: 'oculto', if: { notFlag: 'java_receta' },
      talks: [{ lines: [{ who: 'narrador', text: 'La puerta de la cocina no abre: «Solo personal que sepa leer el menú (el diagrama del patio)».' }] }] },
    {
      kind: 'npc', id: 'java_libre_npc', x: 22, z: 7, unit: 'c_java', facing: 0, if: { flag: 'java_libre' },
      talks: [{ lines: [
        { who: 'c_java', text: 'Uf. Gracias. Ahora cada quien hace lo suyo: el barista sirve, la caja cobra, la cocina cocina. Así se escribe Java.' },
        { who: 'narrador', text: 'Java se une a ti como espíritu de tecnología (Célebres → Tecnologías). Su maestría sube peleando juntos y acertando retos de Java.' },
      ] }],
    },
  ],
};

const quests: QuestDef[] = [{
  id: 'cafe_java', name: 'La Clase Dios', startIf: { flag: 'zona:cafe' },
  steps: [
    { text: 'Habla con Granito en la cafetería', done: { flag: 'granito_hablo' }, target: 'npc_granito', zone: 'cafe' },
    { text: 'Pasa a Java el menú del día', done: { flag: 'java_receta' }, target: 'menu_uml', zone: 'cafe' },
    { text: 'Vence a la Clase Dios en la cocina', done: { flag: 'java_libre' }, target: 'jefe_clase_dios', zone: 'cafe' },
  ],
  reward: [{ fichas: 1 }, { coins: 30 }],
}];

export const JAVA: FieldDef = {
  id: 'java', name: 'El Café de Java', subtitle: 'Tecnología: Java', color: '#5382a1',
  ui: { accent: '#5382a1', accent2: '#f89820' },
  energyName: 'Concentración', coinName: 'Créditos', lang: 'java', tech: 'java',
  units, abilities, items: [], maps: [cafe], concepts, challenges, topics: TOPICS, quests,
};
