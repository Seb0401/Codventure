// QTE al lanzar una carta especial. Mientras dura, el mundo va en cámara lenta (action/sim.ts) y aquí se juega un
// desafío corto de reflejos. Devuelve un puntaje de 0 (fallado: la carta sale normal) a 1 (perfecto: sale con todo).
//
// Todo se juega igual con teclado o con el dedo:
// - 'ritmo': círculos que se cierran sobre el blanco; tocar (o Espacio/J) justo cuando coinciden.
// - 'secuencia': flechas en orden; flechas/WASD, deslizar el dedo o tocar las flechas de pantalla.
// - 'concepto': el QTE imita la idea de la carta (genérico para cualquier campo; se elige por el concepto):
//     orden (Secuencia, Algoritmo): los pasos 1, 2, 3 aparecen en distintas direcciones; hay que seguirlos en orden.
//     repetir (bucles, recursión): el código dice cuántas veces repetir; tocar justo esas veces (pasarse también falla).
//     elegir (condicionales, lógica): el código decide una rama; elegir la que se ejecuta.
import type { AbilityDef, QteKind } from '../data/types';
import { codeBlock } from './challenge';
import { h, mount } from './dom';
import { audio } from '../audio/audio';
import { conceptById } from '../data/registry';
import { glyph } from './glyph';

type Dir = 'up' | 'right' | 'down' | 'left';
const DIRS: Dir[] = ['up', 'right', 'down', 'left'];
const ARROW: Record<Dir, string> = { up: '↑', right: '→', down: '↓', left: '←' };
const KEY_DIR: Record<string, Dir> = { arrowup: 'up', w: 'up', arrowright: 'right', d: 'right', arrowdown: 'down', s: 'down', arrowleft: 'left', a: 'left' };
const TAP_KEYS = new Set([' ', 'j', 'enter', 'k', 'l', 'i', '1', '2', '3']);

/** Qué QTE de concepto toca según el concepto de la carta. */
export function conceptQte(concept?: string): 'orden' | 'repetir' | 'elegir' | null {
  if (!concept) return null;
  // Primero lo que dicen los datos del concepto; si no dicen, se deduce de los conceptos conocidos
  const own = conceptById.get(concept)?.qte;
  if (own) return own;
  if (concept === 'secuencia' || concept === 'algoritmo') return 'orden';
  if (concept.startsWith('bucle') || concept === 'recursion') return 'repetir';
  if (concept === 'condicional' || concept === 'switch' || concept === 'logicos') return 'elegir';
  return null;
}

const pick = <T>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const shuffled = <T>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

/** Entrada común: toques, deslizamientos y teclas. Cada QTE se queda con lo que le sirve. */
interface Input { tap?: () => void; dir?: (d: Dir) => void }

/** Juega el QTE de una carta. */
export function runQte(a: AbilityDef, kind: QteKind): Promise<number> {
  const mode = kind === 'concepto' ? (conceptQte(a.concept) ?? 'ritmo') : kind;
  const color = a.color ?? '#5ec8ff';
  const title = h('div', { class: 'qte-title' }, glyph(a, 28), h('b', null, a.name));
  const hint = h('div', { class: 'qte-hint' });
  const stage = h('div', { class: 'qte-stage' });
  const timer = h('div', { class: 'qte-timer' }, h('div'));
  const verdict = h('div', { class: 'qte-verdict' });
  const box = h('div', { class: 'qte-box' }, title, hint, stage, timer, verdict);
  const ov = mount(h('div', { class: 'qte-ov', style: { '--c': color } }, box));
  const input: Input = {};

  // ----- Entrada -----
  let down: { x: number; y: number } | null = null;
  ov.addEventListener('pointerdown', (e) => { e.preventDefault(); down = { x: e.clientX, y: e.clientY }; });
  ov.addEventListener('pointerup', (e) => {
    if (!down) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y;
    down = null;
    // Si tocó un botón de flecha o una opción, eso manda
    const btn = (e.target as HTMLElement).closest('[data-dir]') as HTMLElement | null;
    if (btn) { input.dir?.(btn.dataset.dir as Dir); return; }
    if (Math.hypot(dx, dy) > 28) input.dir?.(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
    else input.tap?.();
  });
  const onKey = (e: KeyboardEvent) => {
    const k = e.key.toLowerCase();
    e.preventDefault();
    e.stopPropagation();
    if (e.repeat) return;
    if (KEY_DIR[k]) input.dir?.(KEY_DIR[k]);
    else if (TAP_KEYS.has(k)) input.tap?.();
  };
  window.addEventListener('keydown', onKey, true);

  return new Promise<number>((resolve) => {
    let done = false;
    let raf = 0;
    const finish = (score: number, text?: string) => {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      const s = Math.max(0, Math.min(1, score));
      verdict.textContent = text ?? (s >= 0.95 ? '¡PERFECTO!' : s >= 0.5 ? '¡Bien!' : s > 0 ? 'A medias' : 'Fallaste');
      verdict.className = `qte-verdict on ${s >= 0.95 ? 'perfect' : s >= 0.5 ? 'good' : 'bad'}`;
      audio.play(s >= 0.5 ? 'good' : 'bad');
      window.removeEventListener('keydown', onKey, true);
      input.tap = input.dir = undefined;
      setTimeout(() => { ov.remove(); resolve(s); }, 420);
    };
    /** Corre `tick` cada cuadro con el tiempo transcurrido; la barra baja hasta `limit`. */
    const loop = (limit: number, tick: (t: number) => void, onTimeout: () => void) => {
      const t0 = performance.now();
      const bar = timer.firstElementChild as HTMLElement;
      const frame = () => {
        if (done) return;
        const t = (performance.now() - t0) / 1000;
        bar.style.width = `${Math.max(0, 1 - t / limit) * 100}%`;
        tick(t);
        if (t >= limit) return onTimeout();
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };

    if (mode === 'ritmo') {
      // ----- Ritmo: tres círculos que se cierran -----
      hint.textContent = 'Toca justo cuando el círculo se cierre (Espacio, J o toque)';
      const beats = [0.8, 1.3, 1.8].map((at) => ({ at, score: -1, el: h('div', { class: 'qte-ring' }) }));
      const target = h('div', { class: 'qte-target' });
      stage.replaceChildren(h('div', { class: 'qte-rings' }, target, ...beats.map((b) => b.el)));
      let now = 0;
      const judge = (b: (typeof beats)[number], s: number, label: string) => {
        b.score = s;
        b.el.classList.add(s >= 1 ? 'perfect' : s > 0 ? 'good' : 'miss');
        target.dataset.label = label;
        target.classList.remove('pop'); void target.offsetWidth; target.classList.add('pop');
        if (s > 0) audio.play('card');
        if (beats.every((x) => x.score >= 0)) finish(beats.reduce((acc, x) => acc + x.score, 0) / beats.length);
      };
      input.tap = () => {
        const b = beats.find((x) => x.score < 0 && Math.abs(now - x.at) < 0.28);
        if (!b) return;
        const err = Math.abs(now - b.at);
        judge(b, err < 0.08 ? 1 : err < 0.16 ? 0.6 : 0.25, err < 0.08 ? '¡Perfecto!' : err < 0.16 ? 'Bien' : now < b.at ? 'Pronto' : 'Tarde');
      };
      loop(2.3, (t) => {
        now = t;
        for (const b of beats) {
          if (b.score >= 0) { b.el.style.opacity = '0'; continue; }
          const k = (b.at - t) / 0.8; // 1 → recién aparece, 0 → coincide con el blanco
          b.el.style.opacity = k > 1 ? '0' : '1';
          b.el.style.transform = `translate(-50%, -50%) scale(${1 + Math.max(-0.3, k) * 2})`;
          if (t > b.at + 0.28) judge(b, 0, 'Fallo');
        }
      }, () => finish(beats.reduce((acc, x) => acc + Math.max(0, x.score), 0) / beats.length));
      return;
    }

    if (mode === 'secuencia' || mode === 'orden') {
      // ----- Flechas en orden (o pasos numerados en distintas direcciones) -----
      const steps: Dir[] = mode === 'secuencia' ? [pick(DIRS), pick(DIRS), pick(DIRS), pick(DIRS)] : shuffled(DIRS).slice(0, 3);
      let i = 0;
      const els = steps.map((d, k) => h('span', { class: 'qte-step' }, mode === 'secuencia' ? ARROW[d] : String(k + 1)));
      if (mode === 'secuencia') {
        hint.textContent = 'Marca las flechas en orden (flechas/WASD, desliza o toca)';
        stage.replaceChildren(h('div', { class: 'qte-arrows' }, ...els), dpad());
      } else {
        hint.textContent = 'Sigue los pasos en orden: 1, 2, 3 (la dirección de cada paso)';
        // Cada paso numerado aparece en su dirección alrededor del centro
        const cross = h('div', { class: 'qte-cross' }, h('div', { class: 'qte-center' }, 'inicio'));
        steps.forEach((d, k) => { els[k].dataset.dir = d; els[k].classList.add(`at-${d}`); cross.append(els[k]); });
        stage.replaceChildren(cross);
      }
      els[0].classList.add('cur');
      input.dir = (d) => {
        if (d !== steps[i]) { els[i].classList.add('wrong'); return finish(i / steps.length); }
        els[i].classList.remove('cur');
        els[i].classList.add('ok');
        audio.play('card');
        i++;
        if (i >= steps.length) return finish(1);
        els[i].classList.add('cur');
      };
      loop(mode === 'secuencia' ? 2.8 : 2.6, () => {}, () => finish(i / steps.length, 'Se acabó el tiempo'));
      return;
    }

    if (mode === 'repetir') {
      // ----- Repetir: el bucle dice cuántas veces -----
      const n = 3 + Math.floor(Math.random() * 4);
      let taps = 0, last = 0, now = 0;
      const count = h('div', { class: 'qte-count' }, '0');
      hint.textContent = `Toca exactamente las veces que corre el bucle (Espacio, J o toque)`;
      stage.replaceChildren(codeBlock([`for (int i = 0; i < ${n}; i++)`, `    golpe();`]), count);
      const score = () => taps === n ? 1 : taps > n ? 0.35 : (taps / n) * 0.7;
      input.tap = () => {
        taps++;
        last = now;
        count.textContent = String(taps);
        count.classList.toggle('over', taps > n);
        audio.play('card');
        if (taps > n + 1) finish(score(), `¡Te pasaste! El bucle corre ${n} veces`);
      };
      loop(3, (t) => {
        now = t;
        // Si ya va justo en n y deja de tocar un momento, termina bien
        if (taps === n && t - last > 0.45) finish(1);
      }, () => finish(score(), taps === n ? undefined : taps < n ? `Faltaron ${n - taps}: el bucle corre ${n} veces` : `El bucle corre ${n} veces`));
      return;
    }

    // ----- Elegir: qué rama ejecuta el condicional -----
    const x = 1 + Math.floor(Math.random() * 9);
    const k = 2 + Math.floor(Math.random() * 6);
    const op = pick(['>', '<', '>=', '==', '!='] as const);
    const truth = op === '>' ? x > k : op === '<' ? x < k : op === '>=' ? x >= k : op === '==' ? x === k : x !== k;
    hint.textContent = '¿Qué rama se ejecuta? (←/→, desliza o toca)';
    const left = withDir(h('button', { class: 'qte-opt' }, '← izquierda()'), 'left');
    const right = withDir(h('button', { class: 'qte-opt' }, 'derecha() →'), 'right');
    stage.replaceChildren(codeBlock([`int x = ${x};`, `if (x ${op} ${k})`, `    izquierda();`, `else`, `    derecha();`]), h('div', { class: 'qte-opts' }, left, right));
    input.dir = (d) => {
      if (d !== 'left' && d !== 'right') return;
      const ok = (d === 'left') === truth;
      (d === 'left' ? left : right).classList.add(ok ? 'ok' : 'wrong');
      finish(ok ? 1 : 0, ok ? undefined : `x ${op} ${k} es ${truth ? 'verdadero' : 'falso'}`);
    };
    loop(3.4, () => {}, () => finish(0, 'Se acabó el tiempo'));
  });
}

/** Flechas en pantalla para quien prefiere tocar en vez de deslizar. */
function dpad() {
  return h('div', { class: 'qte-dpad' }, ...DIRS.map((d) => withDir(h('button', { class: `qte-dbtn at-${d}` }, ARROW[d]), d)));
}

function withDir<T extends HTMLElement>(el: T, d: Dir): T { el.dataset.dir = d; return el; }
