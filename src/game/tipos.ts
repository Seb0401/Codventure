// La caja de tipos (Historia, con Gutenberg en Maguncia, hacia 1450). En la imprenta cada letra es una pieza de metal
// con su cara en relieve, y esa cara está al revés, como en un espejo: así, al apretarla contra el papel, sale al
// derecho. Por eso la forma (las líneas ya compuestas) se lee de derecha a izquierda y con cada letra invertida. Los
// cajistas se confundían las letras que en el espejo se vuelven otra: la b y la d, la p y la q (de ahí el dicho inglés
// «mind your p's and q's»). El jugador compone la forma para que se imprima un texto, o lee una forma y dice qué
// saldrá en el papel. Es simetría de espejo: sirve en geometría, en dibujo, en química (las moléculas quirales) o
// para leer un sello.

export interface TiposDef {
  /** 'componer': armar la forma para que en el papel salga `texto`. 'leer': ver la forma de `texto` y escribir lo que saldrá. */
  modo: 'componer' | 'leer';
  /** Lo que sale en el papel: letras minúsculas sin tilde (a-z) y, si hace falta, espacios entre palabras. */
  texto: string;
  /** Qué se imprime (para el pliego): «el comienzo del Génesis», «un cartel de indulgencia»… */
  que?: string;
}

/** Las letras que en el espejo se vuelven otra. */
export const ESPEJO: Record<string, string> = { b: 'd', d: 'b', p: 'q', q: 'p' };

/** La forma: lo que hay que poner en el componedor, de izquierda a derecha (el texto al revés). */
export const formaDe = (texto: string) => [...texto].reverse().join('');

/** Lo que sale en el papel al imprimir una forma (también es darla vuelta). */
export const impreso = (forma: string) => [...forma].reverse().join('');

/** La respuesta que se arma: la forma (componer) o el texto (leer). */
export const answerOf = (d: TiposDef) => (d.modo === 'componer' ? formaDe(d.texto) : d.texto);

/** Letras de relleno, por si la caja queda corta. */
const RELLENO = 'eaosrnlitucm';

/**
 * Las piezas de la caja: cada letra del texto una vez, sus gemelas de espejo (la b trae la d…) y relleno hasta tener
 * por lo menos tres de más. El orden es el del alfabeto, como en una caja de verdad; el espacio va al final.
 */
export function cajaDe(d: TiposDef): string[] {
  const set = new Set([...d.texto].filter((c) => c !== ' '));
  for (const c of [...set]) if (ESPEJO[c]) set.add(ESPEJO[c]);
  const need = new Set(d.texto.replace(/ /g, '')).size + 3;
  for (const c of RELLENO) { if (set.size >= Math.min(need, 14)) break; set.add(c); }
  const out = [...set].sort();
  if (d.texto.includes(' ')) out.push(' ');
  return out;
}

/** Por qué no salió (para la pista), comparando lo que salió en el papel con lo que se quería. */
export function pistaDe(sale: string, quiere: string): 'reves' | 'espejo' | 'largo' | 'otra' | null {
  if (sale === quiere) return null;
  if (sale.length !== quiere.length) return 'largo';
  if (impreso(sale) === quiere) return 'reves';
  if ([...sale].every((c, i) => c === quiere[i] || ESPEJO[c] === quiere[i])) return 'espejo';
  return 'otra';
}

/** Errores de un reto de tipos. */
export function checkTipos(d: TiposDef): string[] {
  const err: string[] = [];
  if (!['componer', 'leer'].includes(d.modo)) err.push(`modo ${d.modo} no existe`);
  if (!/^[a-z]+( [a-z]+)*$/.test(d.texto)) err.push(`texto «${d.texto}»: solo minúsculas sin tilde y un espacio entre palabras`);
  if (d.texto.length < 2 || d.texto.length > 14) err.push(`texto «${d.texto}»: de 2 a 14 caracteres`);
  if (d.texto === formaDe(d.texto)) err.push(`texto «${d.texto}»: es capicúa, se lee igual al revés`);
  return err;
}
