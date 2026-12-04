// Motor SQL chico para el minijuego de consultas (exclusivo del campo de programación). Entiende:
// SELECT item, … FROM tabla [alias] [JOIN tabla [alias] ON a = b]… [WHERE cond] [GROUP BY col] [ORDER BY col [ASC|DESC]] [LIMIT n]
// Items: col, tabla.col, *, COUNT(*), COUNT/SUM/AVG/MIN/MAX(col), con AS alias. Condiciones con =, <>, <, >, <=, >=,
// AND, OR, NOT y paréntesis; textos entre comillas simples. Sin interfaz: lo usan el minijuego y el validador.

export type Val = string | number | null;
export interface SqlTable { name: string; cols: string[]; rows: Val[][] }
export interface SqlResult { cols: string[]; rows: Val[][]; ordered: boolean }

type Env = Map<string, Val>;
type Expr =
  | { k: 'col'; name: string }
  | { k: 'lit'; v: Val }
  | { k: 'cmp'; op: string; a: Expr; b: Expr }
  | { k: 'and' | 'or'; a: Expr; b: Expr }
  | { k: 'not'; a: Expr };
interface Item { agg?: string; star?: boolean; col?: string; label: string }

const AGGS = ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'];

function tokenize(src: string): string[] {
  const out: string[] = [];
  const re = /\s*(\d+(?:\.\d+)?|'[^']*'|[A-Za-zÁÉÍÓÚáéíóúñÑ_][\wÁÉÍÓÚáéíóúñÑ.]*|<=|>=|<>|!=|[(),=<>*;])/y;
  let i = 0;
  while (i < src.length) {
    if (/^\s*$/.test(src.slice(i))) break;
    re.lastIndex = i;
    const m = re.exec(src);
    if (!m) throw new Error(`no entiendo «${src.slice(i).trim().slice(0, 12)}»`);
    out.push(m[1]);
    i = re.lastIndex;
  }
  return out;
}

class Parser {
  i = 0;
  constructor(public t: string[]) {}
  peek(n = 0) { return this.t[this.i + n]; }
  is(word: string) { return this.peek()?.toUpperCase() === word; }
  eat(word?: string): string {
    const tok = this.t[this.i];
    if (tok === undefined) throw new Error(word ? `falta ${word}` : 'la consulta termina antes de tiempo');
    if (word && tok.toUpperCase() !== word) throw new Error(`se esperaba ${word} y vino «${tok}»`);
    this.i++;
    return tok;
  }
  ident(): string {
    const tok = this.eat();
    if (!/^[A-Za-zÁÉÍÓÚáéíóúñÑ_]/.test(tok)) throw new Error(`se esperaba un nombre y vino «${tok}»`);
    return tok;
  }
  item(): Item {
    let it: Item;
    if (this.peek() === '*') { this.eat(); it = { star: true, label: '*' }; }
    else if (AGGS.includes(this.peek()?.toUpperCase()) && this.peek(1) === '(') {
      const agg = this.eat().toUpperCase();
      this.eat('(');
      if (this.peek() === '*') { this.eat(); this.eat(')'); it = { agg, star: true, label: `${agg}(*)` }; }
      else { const col = this.ident(); this.eat(')'); it = { agg, col, label: `${agg}(${col})` }; }
    } else { const col = this.ident(); it = { col, label: col.split('.').pop()! }; }
    if (this.is('AS')) { this.eat(); it.label = this.ident(); }
    return it;
  }
  operand(): Expr {
    const tok = this.eat();
    if (/^\d/.test(tok)) return { k: 'lit', v: Number(tok) };
    if (tok.startsWith("'")) return { k: 'lit', v: tok.slice(1, -1) };
    if (tok.toUpperCase() === 'NULL') return { k: 'lit', v: null };
    return { k: 'col', name: tok };
  }
  factor(): Expr {
    if (this.is('NOT')) { this.eat(); return { k: 'not', a: this.factor() }; }
    if (this.peek() === '(') { this.eat(); const e = this.expr(); this.eat(')'); return e; }
    const a = this.operand();
    const op = this.eat();
    if (!['=', '<>', '!=', '<', '>', '<=', '>='].includes(op)) throw new Error(`se esperaba una comparación y vino «${op}»`);
    return { k: 'cmp', op, a, b: this.operand() };
  }
  term(): Expr { let e = this.factor(); while (this.is('AND')) { this.eat(); e = { k: 'and', a: e, b: this.factor() }; } return e; }
  expr(): Expr { let e = this.term(); while (this.is('OR')) { this.eat(); e = { k: 'or', a: e, b: this.term() }; } return e; }
}

const KEYWORDS = ['JOIN', 'ON', 'WHERE', 'GROUP', 'ORDER', 'LIMIT', 'AS'];

function lookup(env: Env, name: string): Val {
  if (env.has(name)) return env.get(name)!;
  if (env.has(`?${name}`)) throw new Error(`«${name}» está en las dos tablas: hay que decir de cuál (tabla.${name})`);
  const low = name.toLowerCase();
  for (const [k, v] of env) if (k.toLowerCase() === low) return v;
  for (const k of env.keys()) if (k.toLowerCase() === `?${low}`) throw new Error(`«${name}» está en las dos tablas: hay que decir de cuál (tabla.${name})`);
  throw new Error(`no existe la columna «${name}»`);
}

function evalExpr(e: Expr, env: Env): Val | boolean {
  switch (e.k) {
    case 'lit': return e.v;
    case 'col': return lookup(env, e.name);
    case 'not': return !evalExpr(e.a, env);
    case 'and': return !!evalExpr(e.a, env) && !!evalExpr(e.b, env);
    case 'or': return !!evalExpr(e.a, env) || !!evalExpr(e.b, env);
    case 'cmp': {
      const a = evalExpr(e.a, env) as Val, b = evalExpr(e.b, env) as Val;
      if (a === null || b === null) return false;
      switch (e.op) {
        case '=': return a === b;
        case '<>': case '!=': return a !== b;
        case '<': return a < b;
        case '>': return a > b;
        case '<=': return a <= b;
        default: return a >= b;
      }
    }
  }
}

function tableEnv(t: SqlTable, alias: string, row: Val[]): Env {
  const env: Env = new Map();
  t.cols.forEach((c, i) => { env.set(`${alias}.${c}`, row[i]); env.set(`${t.name}.${c}`, row[i]); if (!env.has(c)) env.set(c, row[i]); });
  return env;
}

function merge(a: Env, b: Env): Env {
  const env: Env = new Map(a);
  // Una columna sin prefijo que existe en las dos tablas queda ambigua: se borra y hay que usar tabla.col
  for (const [k, v] of b) { if (!k.includes('.') && !k.startsWith('?') && env.has(k)) { env.delete(k); env.set(`?${k}`, null); } else if (!env.has(`?${k}`)) env.set(k, v); }
  return env;
}

/** Ejecuta la consulta sobre las tablas. Lanza un Error con un mensaje para el jugador si algo no se entiende. */
export function runSql(tables: SqlTable[], src: string): SqlResult {
  const p = new Parser(tokenize(src));
  const table = (name: string) => {
    const t = tables.find((x) => x.name.toLowerCase() === name.toLowerCase());
    if (!t) throw new Error(`no existe la tabla «${name}»`);
    return t;
  };
  const tref = () => { const t = table(p.ident()); const alias = p.peek() && !KEYWORDS.includes(p.peek().toUpperCase()) && p.peek() !== ';' ? p.ident() : t.name; return { t, alias }; };
  p.eat('SELECT');
  const items = [p.item()];
  while (p.peek() === ',') { p.eat(); items.push(p.item()); }
  p.eat('FROM');
  const first = tref();
  let envs = first.t.rows.map((r) => tableEnv(first.t, first.alias, r));
  const starCols = first.t.cols.map((c) => `${first.alias}.${c}`);
  while (p.is('JOIN')) {
    p.eat();
    const j = tref();
    p.eat('ON');
    const cond = p.factor();
    const next: Env[] = [];
    for (const env of envs) for (const r of j.t.rows) { const m = merge(env, tableEnv(j.t, j.alias, r)); if (evalExpr(cond, m)) next.push(m); }
    envs = next;
    starCols.push(...j.t.cols.map((c) => `${j.alias}.${c}`));
  }
  if (p.is('WHERE')) { p.eat(); const cond = p.expr(); envs = envs.filter((e) => !!evalExpr(cond, e)); }
  let groupBy: string | null = null;
  if (p.is('GROUP')) { p.eat(); p.eat('BY'); groupBy = p.ident(); }
  let order: { col: string; desc: boolean } | null = null;
  if (p.is('ORDER')) { p.eat(); p.eat('BY'); const col = p.ident(); let desc = false; if (p.is('DESC')) { p.eat(); desc = true; } else if (p.is('ASC')) p.eat(); order = { col, desc }; }
  let limit = Infinity;
  if (p.is('LIMIT')) { p.eat(); limit = Number(p.eat()); }
  if (p.peek() === ';') p.eat();
  if (p.peek() !== undefined) throw new Error(`sobra «${p.peek()}»`);

  const cols = items.flatMap((it) => (it.star && !it.agg ? starCols.map((c) => c.split('.')[1]) : [it.label]));
  const aggregate = groupBy !== null || items.some((it) => it.agg);
  let out: { row: Val[]; env: Env }[];
  if (aggregate) {
    const groups = new Map<string, Env[]>();
    for (const e of envs) { const key = groupBy ? String(lookup(e, groupBy)) : ''; groups.set(key, [...(groups.get(key) ?? []), e]); }
    if (!groupBy && !groups.size) groups.set('', []);
    out = [...groups.values()].map((g) => {
      const row = items.map((it): Val => {
        if (!it.agg) {
          if (it.star) throw new Error('con GROUP BY no se puede pedir *');
          if (groupBy && it.col!.toLowerCase() !== groupBy.toLowerCase() && it.col!.split('.').pop()!.toLowerCase() !== groupBy.split('.').pop()!.toLowerCase()) throw new Error(`«${it.col}» tiene que estar en el GROUP BY o dentro de una función`);
          return g.length ? lookup(g[0], it.col!) : null;
        }
        if (it.star) return g.length;
        const vals = g.map((e) => lookup(e, it.col!)).filter((v) => v !== null) as Val[];
        if (it.agg === 'COUNT') return vals.length;
        if (!vals.length) return null;
        const nums = vals as number[];
        if (it.agg === 'SUM') return nums.reduce((a, b) => a + b, 0);
        if (it.agg === 'AVG') return Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100;
        return (it.agg === 'MIN' ? [...vals].sort((a, b) => (a! < b! ? -1 : 1))[0] : [...vals].sort((a, b) => (a! > b! ? -1 : 1))[0]);
      });
      return { row, env: g[0] ?? new Map() };
    });
  } else {
    out = envs.map((e) => ({ env: e, row: items.flatMap((it) => (it.star ? starCols.map((c) => lookup(e, c)) : [lookup(e, it.col!)])) }));
  }
  if (order) {
    const o = order;
    const idx = cols.findIndex((c) => c.toLowerCase() === o.col.toLowerCase() || c.toLowerCase() === o.col.split('.').pop()!.toLowerCase());
    const key = (x: { row: Val[]; env: Env }) => (idx >= 0 ? x.row[idx] : lookup(x.env, o.col));
    out = [...out].sort((a, b) => { const ka = key(a), kb = key(b); const c = ka === kb ? 0 : ka! < kb! ? -1 : 1; return o.desc ? -c : c; });
  }
  return { cols, rows: out.slice(0, limit).map((x) => x.row), ordered: !!order };
}

/** ¿Dan lo mismo? (sin ORDER BY, el orden de las filas no importa). */
export function sameResult(a: SqlResult, b: SqlResult): boolean {
  if (a.cols.length !== b.cols.length || a.rows.length !== b.rows.length) return false;
  const key = (r: Val[]) => JSON.stringify(r);
  const ra = a.rows.map(key), rb = b.rows.map(key);
  if (!(a.ordered || b.ordered)) { ra.sort(); rb.sort(); }
  return ra.every((x, i) => x === rb[i]);
}

/** Reto de consulta: tablas, la consulta correcta (por líneas) y las líneas que el jugador completa (con trampas). */
export interface SqlDef { tables: SqlTable[]; query: string[]; blanks: { line: number; wrong: string[] }[] }

export const fillQuery = (d: SqlDef, picks: (string | null)[]) =>
  d.query.map((l, i) => { const k = d.blanks.findIndex((b) => b.line === i); return k >= 0 ? picks[k] ?? '' : l; }).join('\n');

/** Problemas de un reto de consulta (vacío si está bien). */
export function checkSql(d: SqlDef): string[] {
  const errs: string[] = [];
  let goal: SqlResult;
  try { goal = runSql(d.tables, d.query.join('\n')); } catch (e) { return [`la consulta correcta falla: ${(e as Error).message}`]; }
  if (!goal.rows.length) errs.push('la consulta correcta no devuelve filas');
  if (!d.blanks.length) errs.push('no hay líneas para completar');
  d.blanks.forEach((b, k) => {
    if (b.line < 0 || b.line >= d.query.length) { errs.push(`hueco fuera de la consulta (línea ${b.line})`); return; }
    for (const w of b.wrong) {
      const picks = d.blanks.map((x, j) => (j === k ? w : d.query[x.line]));
      try { if (sameResult(runSql(d.tables, fillQuery(d, picks)), goal)) errs.push(`la trampa «${w}» da el mismo resultado que la correcta`); } catch { /* una trampa que no corre también enseña */ }
    }
  });
  return errs;
}
