// Química de los minijuegos de Ciencia. Balancear la ecuación (con Curie): se eligen los coeficientes hasta que haya
// los mismos átomos de cada elemento a los dos lados, porque en una reacción los átomos no se crean ni se destruyen,
// solo se reordenan (Lavoisier). Los átomos se ven como bolitas de colores.
// Exclusivo de Ciencia (química); el resto de campos no lo usa.

export interface EcuDef {
  /** Fórmulas de los reactivos, como se escriben («H2», «O2», «Ca(OH)2»). */
  left: string[];
  /** Fórmulas de los productos. */
  right: string[];
}

export const COEF = { min: 1, max: 6 };

/** Elementos que se pueden usar: nombre y color de su bolita (colores de los modelos de química, más o menos). */
export const ELEMENTS: Record<string, { name: string; color: string }> = {
  H: { name: 'hidrógeno', color: '#f4f4f4' },
  O: { name: 'oxígeno', color: '#e8323c' },
  C: { name: 'carbono', color: '#3a3a3a' },
  N: { name: 'nitrógeno', color: '#3a5aff' },
  Cl: { name: 'cloro', color: '#3ec84a' },
  Na: { name: 'sodio', color: '#9a5ae8' },
  K: { name: 'potasio', color: '#c85ae8' },
  Mg: { name: 'magnesio', color: '#7ac8a8' },
  Al: { name: 'aluminio', color: '#b8c0c8' },
  Ca: { name: 'calcio', color: '#e8d8a8' },
  Fe: { name: 'hierro', color: '#d8782a' },
  S: { name: 'azufre', color: '#ffd23d' },
  Ba: { name: 'bario', color: '#c8a03a' },
  Ra: { name: 'radio', color: '#5aff8a' },
};

/** Átomos de una fórmula: «Ca(OH)2» → { Ca: 1, O: 2, H: 2 }. Lanza un error si no se entiende. */
export function parseFormula(f: string): Record<string, number> {
  let i = 0;
  const num = () => { let s = ''; while (i < f.length && /\d/.test(f[i])) s += f[i++]; return s ? Number(s) : 1; };
  const group = (): Record<string, number> => {
    const out: Record<string, number> = {};
    const add = (el: string, n: number) => { out[el] = (out[el] ?? 0) + n; };
    while (i < f.length && f[i] !== ')') {
      if (f[i] === '(') {
        i++;
        const inner = group();
        if (f[i] !== ')') throw new Error(`falta cerrar el paréntesis en ${f}`);
        i++;
        const n = num();
        for (const [el, k] of Object.entries(inner)) add(el, k * n);
      } else if (/[A-Z]/.test(f[i])) {
        let el = f[i++];
        while (i < f.length && /[a-z]/.test(f[i])) el += f[i++];
        if (!ELEMENTS[el]) throw new Error(`elemento desconocido «${el}» en ${f}`);
        add(el, num());
      } else throw new Error(`no se entiende «${f[i]}» en ${f}`);
    }
    return out;
  };
  const r = group();
  if (i < f.length) throw new Error(`sobra un paréntesis en ${f}`);
  return r;
}

/** La fórmula con subíndices de verdad: «Ca(OH)2» → «Ca(OH)₂». */
export function pretty(f: string): string {
  return f.replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[Number(d)]);
}

/** Cuántos átomos de cada elemento hay a cada lado, con los coeficientes elegidos (en el orden en que aparecen). */
export function tally(d: EcuDef, coefs: number[]): { el: string; left: number; right: number }[] {
  const els: string[] = [];
  const count = (forms: string[], off: number) => {
    const out: Record<string, number> = {};
    forms.forEach((f, k) => { for (const [el, n] of Object.entries(parseFormula(f))) { if (!els.includes(el)) els.push(el); out[el] = (out[el] ?? 0) + n * coefs[off + k]; } });
    return out;
  };
  const L = count(d.left, 0), R = count(d.right, d.left.length);
  return els.map((el) => ({ el, left: L[el] ?? 0, right: R[el] ?? 0 }));
}

export const balanced = (d: EcuDef, coefs: number[]) => tally(d, coefs).every((t) => t.left === t.right);

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
/** Si todos los coeficientes se pueden dividir por un mismo número, ese número (si no, 1). */
export const common = (coefs: number[]) => coefs.reduce((g, c) => gcd(g, c), 0);

/** Todas las combinaciones de coeficientes balanceadas y simplificadas (con coeficientes de 1 a 6). */
export function solutions(d: EcuDef): number[][] {
  const n = d.left.length + d.right.length, out: number[][] = [];
  const c = new Array(n).fill(COEF.min);
  const rec = (k: number) => {
    if (k === n) { if (balanced(d, c) && common(c) === 1) out.push([...c]); return; }
    for (let v = COEF.min; v <= COEF.max; v++) { c[k] = v; rec(k + 1); }
  };
  rec(0);
  return out;
}

/** Errores de un reto de ecuación: tiene que entenderse, tener una sola respuesta y no venir ya balanceada. */
export function checkEcu(d: EcuDef): string[] {
  const err: string[] = [];
  if (!d.left.length || !d.right.length) return ['hacen falta reactivos y productos'];
  if (d.left.length + d.right.length > 5) err.push('a lo más cinco sustancias');
  try { for (const f of [...d.left, ...d.right]) parseFormula(f); } catch (e) { return [(e as Error).message]; }
  const ones = new Array(d.left.length + d.right.length).fill(1);
  const L = new Set(tally(d, ones).map((t) => t.el));
  for (const t of tally(d, ones)) if (!t.left || !t.right) err.push(`el ${ELEMENTS[t.el].name} aparece en un solo lado`);
  if (!L.size) err.push('sin elementos');
  if (balanced(d, ones)) err.push('ya viene balanceada');
  const sols = solutions(d);
  if (!sols.length) err.push(`no se puede balancear con coeficientes de ${COEF.min} a ${COEF.max}`);
  else if (sols.length > 1) err.push(`tiene ${sols.length} respuestas`);
  return err;
}
