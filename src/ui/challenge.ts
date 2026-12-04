// Interfaz de los retos: opción múltiple, verdadero/falso, ordenar pasos y «¿Qué imprime?». Botones grandes
// (se juega con el dedo) y atajos de teclado (1-4, V/F). Después de responder siempre se explica el porqué.
import { h, mount } from './dom';
import { conceptById, fieldById, getConcept } from '../data/registry';
import type { ChallengeDef, CodeLang } from '../data/types';
import { recordChallenge } from '../game/challenges';
import { audio } from '../audio/audio';

// Resaltado por lenguaje: palabras clave, funciones de entrada y salida, y cómo empiezan los comentarios
const words = (s: string) => new Set(s.split(' '));
const LANGS: Record<CodeLang, { kw: Set<string>; io: Set<string>; comment: string[] }> = {
  cpp: { kw: words('int double char bool string void return if else for while do switch case break default true false nullptr const auto struct new delete'), io: words('cout cin endl'), comment: ['//'] },
  java: { kw: words('int double char boolean String void return if else for while do switch case break default true false null new class public private protected static final abstract extends implements interface this super import throws try catch'), io: words('System.out.println System.out.print Scanner'), comment: ['//'] },
  js: { kw: words('let const var function return if else for while of in true false null undefined new class this async await'), io: words('console.log document alert'), comment: ['//'] },
  python: { kw: words('def return if elif else for while in not and or True False None import from class lambda break continue pass with as try except'), io: words('print input len range int str float list dict'), comment: ['#'] },
  bash: { kw: words('git cd ls mkdir rm cp mv cat echo pwd touch grep sudo chmod'), io: words('commit push pull add status log branch checkout switch merge init clone diff reset stash'), comment: ['#'] },
  html: { kw: words('html head body div span p a img ul ol li h1 h2 h3 title button input form script link style section header footer nav'), io: words('href src class id alt type rel'), comment: ['<!--'] },
  css: { kw: words('color background margin padding display flex grid border font-size width height position top left'), io: words('px em rem auto none block inline'), comment: ['/*'] },
  sql: { kw: words('SELECT FROM WHERE JOIN ON GROUP BY ORDER LIMIT AS AND OR NOT DESC ASC NULL INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE DROP PRIMARY KEY FOREIGN REFERENCES'), io: words('COUNT SUM AVG MIN MAX'), comment: ['--'] },
  texto: { kw: new Set(), io: new Set(), comment: [] },
};
const TOKEN = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\d+(?:\.\d+)?)|([A-Za-z_][\w.-]*)/g;

/** El lenguaje de un reto o concepto: el suyo, el de su concepto, el de su campo o C++. */
export const langOf = (c: { lang?: CodeLang; field?: string; concept?: string }): CodeLang =>
  c.lang ?? (c.concept ? conceptById.get(c.concept)?.lang : undefined) ?? (c.field ? fieldById.get(c.field)?.lang : undefined) ?? 'cpp';

/** Resaltado mínimo: palabras clave, números, textos y comentarios. */
function highlight(line: string, lang: CodeLang = 'cpp'): HTMLElement {
  const el = h('span');
  const L = LANGS[lang];
  // El comentario va hasta el final de la línea (si no está dentro de un texto: basta para retos cortos)
  let code = line, comment = '';
  for (const c of L.comment) { const i = code.indexOf(c); if (i >= 0 && !/["']/.test(code.slice(0, i).replace(/"[^"]*"|'[^']*'/g, ''))) { comment = code.slice(i); code = code.slice(0, i); } }
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    const cls = m[1] ? 'c-str' : m[2] ? 'c-num' : L.kw.has(m[3]) ? 'c-kw' : L.io.has(m[3]) ? 'c-io' : '';
    if (!cls) continue;
    if (m.index! > last) el.append(code.slice(last, m.index));
    el.append(h('span', { class: cls }, m[0]));
    last = m.index! + m[0].length;
  }
  el.append(code.slice(last));
  if (comment) el.append(h('span', { class: 'c-com' }, comment));
  return el;
}

export function codeBlock(lines: string[], opts: { onLine?: (i: number) => void; active?: number; lang?: CodeLang } = {}): HTMLElement {
  return h('pre', { class: `code ${opts.onLine ? 'pickable' : ''}` }, ...lines.map((l, i) =>
    h('div', { class: `cl ${opts.active === i ? 'active' : ''}`, onclick: opts.onLine ? () => opts.onLine!(i) : undefined },
      h('span', { class: 'ln' }, String(i + 1)), highlight(l, opts.lang))));
}

const shuffle = <T>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/**
 * Hace un reto y devuelve si se acertó. `title` va arriba (Definitiva, Examen…); `stakes` explica qué está en juego.
 * `auto` responde solo (pruebas): acierta con esa probabilidad.
 */
export function askChallenge(c: ChallengeDef, opts: { title?: string; stakes?: string; color?: string; auto?: number } = {}): Promise<boolean> {
  if (opts.auto !== undefined) { const ok = Math.random() < opts.auto; recordChallenge(c, ok); return Promise.resolve(ok); }
  return new Promise((resolve) => {
    let answered = false;
    const body = h('div', { class: 'ch-body' });
    const foot = h('div', { class: 'ch-foot' });
    const concept = getConcept(c.concept);
    const box = h('div', { class: 'panel challenge', style: { '--c': opts.color ?? 'var(--accent)' } },
      h('div', { class: 'ch-top' }, h('span', { class: 'ch-title' }, opts.title ?? 'Reto'), h('span', { class: 'ch-concept' }, concept.name), h('span', { class: 'ch-lvl' }, '★'.repeat(c.level))),
      opts.stakes ? h('div', { class: 'ch-stakes' }, opts.stakes) : null,
      h('div', { class: 'ch-prompt' }, c.prompt),
      c.code ? codeBlock(c.code, { lang: langOf(c) }) : null,
      body, foot);
    const el = mount(h('div', { class: 'modal ch-modal' }, box));

    const finish = (ok: boolean) => {
      if (answered) return;
      answered = true;
      recordChallenge(c, ok);
      audio.play(ok ? 'good' : 'bad');
      box.classList.add(ok ? 'ok' : 'bad');
      foot.replaceChildren(
        h('div', { class: 'ch-verdict' }, ok ? '¡Correcto!' : 'No era esa'),
        h('div', { class: 'ch-explain' }, c.explain),
        h('button', { class: 'btn primary big', onclick: () => close(ok) }, 'Continuar'));
      setTimeout(() => (foot.querySelector('button') as HTMLButtonElement | null)?.focus(), 30);
    };
    // Se quita con el mismo «capture» con que se puso: si no, el listener queda vivo y se traga las teclas del juego
    const close = (ok: boolean) => { window.removeEventListener('keydown', onKey, true); el.remove(); resolve(ok); };
    const onKey = (e: KeyboardEvent) => {
      e.stopPropagation();
      if (answered) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); close(box.classList.contains('ok')); } return; }
      const n = Number(e.key);
      if ((c.kind === 'opcion' || c.kind === 'imprime') && n >= 1 && n <= (c.options?.length ?? 0)) (body.querySelectorAll('button')[n - 1] as HTMLButtonElement)?.click();
      if (c.kind === 'vf' && (e.key === 'v' || e.key === 'V')) (body.querySelectorAll('button')[0] as HTMLButtonElement).click();
      if (c.kind === 'vf' && (e.key === 'f' || e.key === 'F')) (body.querySelectorAll('button')[1] as HTMLButtonElement).click();
    };
    window.addEventListener('keydown', onKey, true);

    if (c.kind === 'opcion' || c.kind === 'imprime') {
      // Las opciones se muestran mezcladas (la respuesta no está siempre en el mismo lugar)
      const order = shuffle(c.options!.map((_, i) => i));
      body.replaceChildren(h('div', { class: 'ch-options' }, ...order.map((i, k) => h('button', {
        class: `btn ch-opt ${c.kind === 'imprime' ? 'mono' : ''}`,
        onclick: (e: Event) => {
          if (answered) return;
          const ok = i === c.answer;
          (e.currentTarget as HTMLElement).classList.add(ok ? 'right' : 'wrong');
          if (!ok) body.querySelectorAll('.ch-opt')[order.indexOf(c.answer as number)]?.classList.add('right');
          finish(ok);
        },
      }, h('span', { class: 'kbd' }, String(k + 1)), c.options![i]))));
    } else if (c.kind === 'vf') {
      body.replaceChildren(h('div', { class: 'ch-options two' }, ...[true, false].map((v) => h('button', {
        class: 'btn ch-opt', onclick: (e: Event) => {
          if (answered) return;
          const ok = v === c.answer;
          (e.currentTarget as HTMLElement).classList.add(ok ? 'right' : 'wrong');
          finish(ok);
        },
      }, h('span', { class: 'kbd' }, v ? 'V' : 'F'), v ? 'Verdadero' : 'Falso'))));
    } else {
      // Ordenar: tocar los pasos en orden; se pueden sacar tocándolos arriba
      const steps = c.steps!;
      const pool = shuffle(steps.map((_, i) => i));
      const chosen: number[] = [];
      const render = () => {
        body.replaceChildren(
          h('div', { class: 'ch-order' }, ...steps.map((_, k) => {
            const i = chosen[k];
            return h('button', { class: `ch-slot ${i === undefined ? 'empty' : ''}`, disabled: i === undefined || answered,
              onclick: () => { chosen.splice(k, 1); render(); } }, h('b', null, `${k + 1}.`), i === undefined ? '…' : steps[i]);
          })),
          h('div', { class: 'ch-options' }, ...pool.filter((i) => !chosen.includes(i)).map((i) =>
            h('button', { class: 'btn ch-opt', disabled: answered, onclick: () => { chosen.push(i); render(); if (chosen.length === steps.length) check(); } }, steps[i]))),
        );
      };
      const check = () => {
        const ok = chosen.every((i, k) => i === k);
        body.querySelectorAll('.ch-slot').forEach((s, k) => s.classList.add(chosen[k] === k ? 'right' : 'wrong'));
        if (!ok) foot.prepend(h('div', { class: 'ch-solution' }, 'Orden correcto: ', ...steps.map((s, k) => h('div', null, `${k + 1}. ${s}`))));
        finish(ok);
      };
      render();
    }
  });
}

/** Ronda de varios retos (terminales, profesores). Devuelve cuántos se acertaron. */
export async function challengeRound(list: ChallengeDef[], title: string, pass: number): Promise<{ ok: number; passed: boolean }> {
  let ok = 0;
  for (const [i, c] of list.entries()) {
    if (await askChallenge(c, { title: `${title} · ${i + 1}/${list.length}`, stakes: `Aprueba con ${pass} de ${list.length}. Llevas ${ok}.` })) ok++;
  }
  const passed = ok >= pass;
  // Con un solo reto, el veredicto ya se vio: no hace falta otra pantalla
  if (list.length <= 1) return { ok, passed };
  await new Promise<void>((res) => {
    const done = () => { window.removeEventListener('keydown', onKey, true); el.remove(); res(); };
    const onKey = (e: KeyboardEvent) => { e.stopPropagation(); if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); done(); } };
    const el = mount(h('div', { class: 'modal ch-modal' }, h('div', { class: `panel challenge ${passed ? 'ok' : 'bad'}` },
      h('div', { class: 'ch-verdict big' }, passed ? '¡Aprobado!' : 'Desaprobado'),
      h('div', { class: 'ch-explain' }, `${ok} de ${list.length} correctas.${passed ? '' : ' Puedes volver a intentarlo cuando quieras.'}`),
      h('button', { class: 'btn primary big', onclick: done }, 'Continuar'))));
    window.addEventListener('keydown', onKey, true);
  });
  return { ok, passed };
}
