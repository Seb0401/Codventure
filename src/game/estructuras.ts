// Lógica de los minijuegos de estructuras y de autómatas, sin interfaz (la usan el minijuego y el validador).
// Sirve para cualquier campo: una pila de platos, la cola del banco, un semáforo como máquina de estados.

export type DsType = 'pila' | 'cola' | 'bicola' | 'prioridad';
export interface DsDef { type: DsType; start?: string[]; ops: string[] }

/** Una operación leída: insertar (por dónde) o sacar (de dónde). */
export interface DsOp { insert: boolean; end: 'front' | 'back' | 'min'; value?: string; label: string }

const LABELS: Record<DsType, { push: string; pop: string }> = {
  pila: { push: 'push', pop: 'pop' },
  cola: { push: 'encolar', pop: 'desencolar' },
  prioridad: { push: 'insertar', pop: 'sacarMin' },
  bicola: { push: 'push', pop: 'pop' },
};

/**
 * Lee una operación. Pila: «push X» y «pop» (arriba = final de la lista). Cola: «push X» entra por el final y «pop»
 * sale por el frente. Prioridad: «push X» y «pop» saca el menor. Bicola: «push_front X», «push_back X», «pop_front»,
 * «pop_back». Devuelve null si no se entiende.
 */
export function parseOp(type: DsType, op: string): DsOp | null {
  const [cmd, ...rest] = op.trim().split(/\s+/);
  const value = rest.join(' ') || undefined;
  const L = LABELS[type];
  if (type === 'bicola') {
    const m = cmd.match(/^(push|pop)_(front|back)$/);
    if (!m) return null;
    const insert = m[1] === 'push';
    if (insert !== !!value) return null;
    return { insert, end: m[2] as 'front' | 'back', value, label: insert ? `${cmd}(${value})` : `${cmd}()` };
  }
  if (cmd === 'push' && value) return { insert: true, end: 'back', value, label: `${L.push}(${value})` };
  if (cmd === 'pop' && !value) return { insert: false, end: type === 'pila' ? 'back' : type === 'cola' ? 'front' : 'min', label: `${L.pop}()` };
  return null;
}

const num = (s: string) => (/^-?\d+(\.\d+)?$/.test(s) ? Number(s) : NaN);

/** Índice del elemento que sale (en la lista tal como se muestra), o -1 si está vacía. */
export function removalIndex(items: string[], op: DsOp): number {
  if (!items.length) return -1;
  if (op.end === 'front') return 0;
  if (op.end === 'back') return items.length - 1;
  // El menor: números si todos lo son; si no, orden alfabético. Con empate, el que llegó primero.
  const allNum = items.every((x) => !Number.isNaN(num(x)));
  let best = 0;
  items.forEach((x, i) => { if (allNum ? num(x) < num(items[best]) : x.localeCompare(items[best]) < 0) best = i; });
  return best;
}

/** Aplica una operación y devuelve la lista nueva (y qué salió). */
export function applyOp(items: string[], op: DsOp): { items: string[]; out?: string; index?: number } {
  if (op.insert) return { items: op.end === 'front' ? [op.value!, ...items] : [...items, op.value!] };
  const i = removalIndex(items, op);
  if (i < 0) return { items };
  return { items: items.filter((_, k) => k !== i), out: items[i], index: i };
}

/** Problemas de un reto de estructuras (vacío si está bien). */
export function checkDs(ds: DsDef): string[] {
  const errs: string[] = [];
  if (!(ds.type in LABELS)) return [`tipo de estructura desconocido «${ds.type}»`];
  let items = [...(ds.start ?? [])], pops = 0;
  ds.ops.forEach((o, i) => {
    const op = parseOp(ds.type, o);
    if (!op) { errs.push(`operación ${i + 1} («${o}») no se entiende`); return; }
    if (!op.insert) { pops++; if (!items.length) errs.push(`operación ${i + 1} saca de una estructura vacía`); }
    if (op.end === 'min' && items.some((x) => Number.isNaN(num(x))) && items.some((x) => !Number.isNaN(num(x)))) errs.push(`operación ${i + 1}: la prioridad mezcla números y textos`);
    items = applyOp(items, op).items;
  });
  if (!pops) errs.push('no saca nada (el jugador no tendría qué elegir)');
  return errs;
}

// ----- Autómatas finitos -----

export interface DfaDef {
  states: string[];
  start: string;
  accept: string[];
  /** Flechas: [desde, símbolo, hacia]. Si falta una flecha, la palabra se rechaza. */
  trans: [string, string, string][];
  /** Palabras con lo que hace el autómata (acepta o no). '' es la palabra vacía. */
  words: [string, boolean][];
  /** Índice de una flecha cuyo destino se oculta: el jugador lo completa. */
  hueco?: number;
}

/** Recorre una palabra: los estados por los que pasa y si la acepta. */
export function runDfa(d: Pick<DfaDef, 'start' | 'accept' | 'trans'>, word: string): { path: string[]; accepted: boolean; stuck: boolean } {
  const path = [d.start];
  let cur = d.start;
  for (const ch of word) {
    const t = d.trans.find(([from, sym]) => from === cur && sym === ch);
    if (!t) return { path, accepted: false, stuck: true };
    cur = t[2];
    path.push(cur);
  }
  return { path, accepted: d.accept.includes(cur), stuck: false };
}

/** Problemas de un reto de autómata (vacío si está bien). */
export function checkDfa(d: DfaDef): string[] {
  const errs: string[] = [];
  const st = new Set(d.states);
  if (st.size !== d.states.length) errs.push('estados repetidos');
  if (!st.has(d.start)) errs.push(`el inicio «${d.start}» no es un estado`);
  for (const a of d.accept) if (!st.has(a)) errs.push(`el final «${a}» no es un estado`);
  const seen = new Set<string>();
  for (const [f, s, t] of d.trans) {
    if (!st.has(f) || !st.has(t)) errs.push(`flecha ${f} --${s}--> ${t} con estados que no existen`);
    if (s.length !== 1) errs.push(`flecha ${f} --${s}--> ${t}: el símbolo debe ser una sola letra`);
    if (seen.has(`${f}|${s}`)) errs.push(`dos flechas salen de ${f} con «${s}» (no es determinista)`);
    seen.add(`${f}|${s}`);
  }
  if (d.words.length < 2) errs.push('necesita al menos 2 palabras');
  for (const [w, ok] of d.words) if (runDfa(d, w).accepted !== ok) errs.push(`la palabra «${w || 'ε'}» ${ok ? 'no es aceptada' : 'sí es aceptada'}, al revés de lo anotado`);
  if (d.hueco !== undefined) {
    const h = d.trans[d.hueco];
    if (!h) errs.push('el hueco no es una flecha');
    else for (const other of d.states) {
      if (other === h[2]) continue;
      const alt = { ...d, trans: d.trans.map((t, i) => (i === d.hueco ? [t[0], t[1], other] as [string, string, string] : t)) };
      if (d.words.every(([w, ok]) => runDfa(alt, w).accepted === ok)) errs.push(`el hueco también funciona yendo a «${other}»: agrega una palabra que los distinga`);
    }
  }
  return errs;
}
