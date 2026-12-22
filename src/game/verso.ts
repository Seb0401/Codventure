// El verso: medir versos y buscar rimas, como en el Siglo de Oro. Cada verso viene escrito con sus sílabas
// separadas por «·» dentro de cada palabra («En un lu·gar de la Man·cha»): así el autor del reto decide la
// división (los diptongos y los hiatos) y el juego solo cuenta. Las reglas son las de la métrica escolar:
//  - Sinalefa: si una palabra termina en vocal y la siguiente empieza por vocal (o por h y vocal), las dos sílabas se
//    cuentan como una. La «y» sola es vocal.
//  - Última palabra: si es aguda se suma una sílaba; si es esdrújula, se resta una.
//  - Rima consonante: iguales todos los sonidos desde la vocal tónica de la última palabra. Asonante: solo las vocales
//    (la tónica y la última; en las agudas, solo la tónica).
// Sirve para cualquier lengua con acento y sílabas; los retos de esta época están en castellano.

export interface VersoDef {
  /** 'medir': cuántas sílabas tiene el verso; 'rima': qué palabra rima con el final; 'esquema': la letra de cada verso. */
  modo: 'medir' | 'rima' | 'esquema';
  /** Los versos, con las sílabas separadas por «·». */
  versos: string[];
  /** De quién es (se muestra debajo). */
  autor?: string;
  /** 'medir': las sílabas que tiene (se comprueba contra la cuenta). */
  metro?: number;
  /** 'rima': las palabras para elegir, también con «·». */
  opciones?: string[];
  /** 'rima' y 'esquema': qué rima se busca (en 'esquema', por defecto la consonante). */
  tipo?: 'consonante' | 'asonante';
}

const VOCAL = 'aeiouáéíóúü';
const FUERTE = 'aeoáéó';
const TILDE: Record<string, string> = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u' };
const sinTilde = (s: string) => s.replace(/[áéíóúü]/g, (c) => TILDE[c]);

/** Las palabras del verso, sin signos (se quedan las letras y los «·»). */
export function palabras(verso: string): string[] {
  return verso.split(/\s+/).map((w) => w.toLowerCase().replace(/[^a-záéíóúüñ·]/g, '')).filter((w) => w.length > 0);
}

/** Lo que se ve: el verso sin los «·». */
export const limpio = (verso: string) => verso.replace(/·/g, '');

export const silabas = (palabra: string) => palabra.split('·').filter((s) => s.length > 0);

/** La sílaba tónica de una palabra (índice). Con tilde, la de la tilde; si no, llana si termina en vocal, n o s. */
export function tonica(palabra: string): number {
  const s = silabas(palabra);
  const t = s.findIndex((x) => /[áéíóú]/.test(x));
  if (t >= 0) return t;
  if (s.length === 1) return 0;
  return /[aeiouns]$/.test(s[s.length - 1]) ? s.length - 2 : s.length - 1;
}

export type Acento = 'aguda' | 'llana' | 'esdrujula';
export function acento(palabra: string): Acento {
  const n = silabas(palabra).length, t = tonica(palabra);
  return t === n - 1 ? 'aguda' : t === n - 2 ? 'llana' : 'esdrujula';
}

const terminaEnVocal = (w: string) => w === 'y' || VOCAL.includes(w[w.length - 1]);
const empiezaEnVocal = (w: string) => w === 'y' || VOCAL.includes(w[0]) || (w[0] === 'h' && VOCAL.includes(w[1] ?? ''));

/** La cuenta de un verso, paso a paso. `sinalefas[i]` = hay sinalefa entre la palabra i y la i+1. */
export function medir(verso: string) {
  const ws = palabras(verso);
  const fonologicas = ws.reduce((n, w) => n + silabas(w).length, 0);
  const sinalefas = ws.slice(0, -1).map((w, i) => terminaEnVocal(w) && empiezaEnVocal(ws[i + 1]));
  const ac = acento(ws[ws.length - 1]);
  const ajuste = ac === 'aguda' ? 1 : ac === 'esdrujula' ? -1 : 0;
  return { palabras: ws, fonologicas, sinalefas, nSinalefas: sinalefas.filter(Boolean).length, acento: ac, ajuste, cuenta: fonologicas - sinalefas.filter(Boolean).length + ajuste };
}

/** Dónde está la vocal que manda en una sílaba: la de la tilde, si no la fuerte, y si no la última (ui → i, iu → u). */
function nucleoEn(sil: string): number {
  const cs = [...sil], vs = cs.map((c, i) => (VOCAL.includes(c) ? i : -1)).filter((i) => i >= 0);
  return vs.find((i) => /[áéíóú]/.test(cs[i])) ?? vs.find((i) => FUERTE.includes(cs[i])) ?? vs[vs.length - 1] ?? 0;
}
const nucleo = (sil: string) => sinTilde([...sil][nucleoEn(sil)] ?? '');

/** Lo que suena desde la vocal tónica: la clave de la rima consonante (b y v suenan igual; la h no suena). */
export function rimaConsonante(palabra: string): string {
  const s = silabas(palabra.toLowerCase()), t = tonica(palabra);
  return sinTilde([...s[t]].slice(nucleoEn(s[t])).join('') + s.slice(t + 1).join('')).replace(/(?<!c)h/g, '').replace(/v/g, 'b');
}

/** Las vocales que riman en la asonante: la tónica y la última (en las agudas, solo la tónica). */
export function rimaAsonante(palabra: string): string {
  const s = silabas(palabra.toLowerCase()), t = tonica(palabra);
  return t === s.length - 1 ? nucleo(s[t]) : nucleo(s[t]) + nucleo(s[s.length - 1]);
}

const ultima = (verso: string) => { const ws = palabras(verso); return ws[ws.length - 1]; };
const clave = (w: string, tipo: 'consonante' | 'asonante') => (tipo === 'consonante' ? rimaConsonante(w) : rimaAsonante(w));

/** 'rima': los índices de las opciones que riman con el final del verso. */
export function rimanCon(d: VersoDef, tipo = d.tipo ?? 'consonante'): number[] {
  const k = clave(ultima(d.versos[0]), tipo);
  return (d.opciones ?? []).map((o, i) => (clave(o.toLowerCase(), tipo) === k ? i : -1)).filter((i) => i >= 0);
}

/** 'esquema': la letra de cada verso (A, B, C… por orden de aparición; «-» si no rima con ningún otro). */
export function esquema(d: VersoDef): string[] {
  const tipo = d.tipo ?? 'consonante';
  const ks = d.versos.map((v) => clave(ultima(v), tipo));
  const letra = new Map<string, string>();
  return ks.map((k) => {
    if (ks.filter((x) => x === k).length < 2) return '-';
    if (!letra.has(k)) letra.set(k, String.fromCharCode(65 + letra.size));
    return letra.get(k)!;
  });
}

/** Lo que valida el reto (validate). */
export function checkVerso(d: VersoDef): string[] {
  const e: string[] = [];
  if (!d.versos?.length) return ['sin versos'];
  for (const v of d.versos) {
    const ws = palabras(v);
    if (!ws.length) e.push(`verso vacío: «${v}»`);
    if (ws.some((w) => silabas(w).some((s) => ![...s].some((c) => VOCAL.includes(c) || c === 'y')))) e.push(`sílaba sin vocal en «${v}»`);
  }
  if (d.modo === 'medir') {
    if (d.versos.length !== 1) e.push('medir: un solo verso');
    const m = medir(d.versos[0]);
    if (d.metro === undefined) e.push('medir: falta metro');
    else if (m.cuenta !== d.metro) e.push(`medir: la cuenta da ${m.cuenta}, no ${d.metro} («${d.versos[0]}»)`);
    if (m.cuenta < 4 || m.cuenta > 14) e.push('medir: de 4 a 14 sílabas');
  } else if (d.modo === 'rima') {
    if (d.versos.length !== 1) e.push('rima: un solo verso');
    if (!d.tipo) e.push('rima: falta tipo');
    const o = d.opciones ?? [];
    if (o.length < 3 || o.length > 4) e.push('rima: de 3 a 4 opciones');
    const fin = ultima(d.versos[0]);
    if (o.some((x) => limpio(x).toLowerCase() === limpio(fin))) e.push('rima: una opción es la misma palabra');
    const r = rimanCon(d);
    if (r.length !== 1) e.push(`rima: riman ${r.length} opciones (${d.tipo})`);
    if (d.tipo === 'asonante' && rimanCon(d, 'consonante').length) e.push('rima: la asonante no puede ser también consonante');
  } else {
    if (d.versos.length < 4 || d.versos.length > 8) e.push('esquema: de 4 a 8 versos');
    const s = esquema(d);
    if (new Set(s.filter((x) => x !== '-')).size < 1) e.push('esquema: ningún verso rima');
    if (new Set(s).size > 4) e.push('esquema: más de tres rimas');
  }
  return e;
}
