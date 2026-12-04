// Motor de retos: elige preguntas y guarda cómo te fue. Repaso espaciado sencillo: lo que nunca viste o fallaste
// sale más; lo que acertaste hace poco, menos. La dificultad sube con el nivel (al inicio, solo retos fáciles).
import { ALL_CHALLENGES, conceptById, fieldById, getUnit } from '../data/registry';
import { MASTERY } from '../data/tecnologias/espiritus';
import { toast } from '../ui/dom';
import type { ChallengeDef, ChallengeKind } from '../data/types';
import { rand } from './rng';
import { game } from './state';

export interface ChallengeQuery {
  concepts?: string[];
  topics?: string[];
  /** Dificultad máxima (por defecto, según el nivel del protagonista). */
  maxLevel?: 1 | 2 | 3;
  exclude?: string[];
  /** Qué tipos (por defecto, las preguntas: sin los de minijuego). */
  kinds?: ChallengeKind[];
  /** De qué campo (por defecto, sin conceptos dados, el campo donde estás: un examen de la ULS no pregunta del prólogo). */
  field?: string;
}

const QUESTIONS: ChallengeKind[] = ['opcion', 'vf', 'ordenar', 'imprime'];

/** Dificultad que toca según el nivel: 1-2 fácil, 3-5 media, después difícil. */
export function levelCap(): 1 | 2 | 3 {
  const lv = game.member('yo')?.level ?? 1;
  return lv <= 2 ? 1 : lv <= 5 ? 2 : 3;
}

function weight(c: ChallengeDef): number {
  const h = game.s.retos[c.id];
  if (!h) return 4;
  const since = game.s.answered - h.last;
  const failRate = (h.fail + 1) / (h.ok + h.fail + 2);
  // Recién visto pesa poco; fallado pesa mucho
  return Math.max(0.05, failRate * 3 * Math.min(1, since / 6));
}

export function pickChallenges(q: ChallengeQuery, n: number): ChallengeDef[] {
  const cap = q.maxLevel ?? levelCap();
  const kinds = q.kinds ?? QUESTIONS;
  const field = q.field ?? (q.concepts?.length ? undefined : game.s.field);
  let bank = ALL_CHALLENGES.filter((c) => kinds.includes(c.kind) && (!field || c.field === field));
  // Un campo sin retos de ese tipo usa los de todos
  if (!bank.length) bank = ALL_CHALLENGES.filter((c) => kinds.includes(c.kind));
  let pool = bank.filter((c) => c.level <= cap && !q.exclude?.includes(c.id)
    && (!q.concepts?.length || q.concepts.includes(c.concept))
    && (!q.topics?.length || q.topics.includes(conceptById.get(c.concept)?.topic ?? '')));
  // Si el filtro deja pocos, se relaja la dificultad
  if (pool.length < n) pool = bank.filter((c) => (!q.concepts?.length || q.concepts.includes(c.concept)) && !q.exclude?.includes(c.id));
  if (pool.length < n) pool = bank.filter((c) => !q.exclude?.includes(c.id));
  if (!pool.length) pool = bank.filter((c) => c.level === 1);
  const out: ChallengeDef[] = [];
  const left = [...pool];
  while (out.length < n && left.length) {
    const total = left.reduce((a, c) => a + weight(c), 0);
    let r = rand() * total;
    const i = Math.max(0, left.findIndex((c) => (r -= weight(c)) <= 0));
    out.push(left.splice(i, 1)[0]);
  }
  return out;
}

/** Guarda el resultado y descubre el concepto en la Enciclopedia. */
export function recordChallenge(c: ChallengeDef, ok: boolean) {
  game.s.answered++;
  const h = (game.s.retos[c.id] ??= { ok: 0, fail: 0, last: 0 });
  if (ok) h.ok++; else h.fail++;
  h.last = game.s.answered;
  game.discover(`concepto:${c.concept}`);
  // Maestría: acertar un reto de una tecnología hace crecer a su espíritu (si ya está contigo)
  const fd = fieldById.get(c.field);
  const lang = c.lang ?? conceptById.get(c.concept)?.lang ?? fd?.lang;
  const tech = (lang && fd?.techByLang?.[lang]) || fd?.tech;
  if (ok && tech && game.hasCeleb(tech)) {
    const up = game.addBond(tech, 2 + c.level);
    if (up !== null) toast(`${getUnit(`c_${tech}`).name} sube de maestría`, { label: `Maestría: ${MASTERY[up]}`, color: '#ffd43b' });
  }
}

/** Aciertos y total de un concepto (para la Enciclopedia). */
export function conceptStats(concept: string) {
  let ok = 0, total = 0;
  for (const c of ALL_CHALLENGES) {
    if (c.concept !== concept) continue;
    const h = game.s.retos[c.id];
    if (h) { ok += h.ok; total += h.ok + h.fail; }
  }
  return { ok, total };
}
