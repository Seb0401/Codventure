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
// - 'cargar': mantener y soltar en la zona dorada. 'memoria': repetir el orden en que se encienden los símbolos.
// - 'blancos': tocar los puntos débiles que cruzan la pantalla. 'trazar': dibujar una figura encima de la guía.
import type { AbilityDef, QteKind } from '../data/types';
import { codeBlock } from './challenge';
import { h, mount } from './dom';
import { audio } from '../audio/audio';
import { conceptById } from '../data/registry';
import { glyph } from './glyph';
import { icon } from './icons';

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
interface Input { tap?: () => void; dir?: (d: Dir) => void; hold?: (down: boolean) => void }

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
  ov.addEventListener('pointerdown', (e) => { e.preventDefault(); down = { x: e.clientX, y: e.clientY }; input.hold?.(true); });
  ov.addEventListener('pointerup', (e) => {
    if (input.hold) { down = null; input.hold(false); return; }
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
    else if (TAP_KEYS.has(k)) { if (input.hold) input.hold(true); else input.tap?.(); }
  };
  const onKeyUp = (e: KeyboardEvent) => { if (TAP_KEYS.has(e.key.toLowerCase())) input.hold?.(false); };
  window.addEventListener('keydown', onKey, true);
  window.addEventListener('keyup', onKeyUp, true);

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
      window.removeEventListener('keyup', onKeyUp, true);
      input.tap = input.dir = input.hold = undefined;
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

    if (mode === 'cargar') {
      // ----- Cargar y soltar: mantener mientras sube la barra y soltar en la zona dorada -----
      hint.textContent = 'Mantén apretado (Espacio, clic o dedo) y suelta en la zona dorada. Si te pasas, se quema.';
      const lo = 0.55 + Math.random() * 0.22, hi = lo + 0.14;
      const fill = h('div', { class: 'qte-charge-fill' });
      const zone = h('div', { class: 'qte-charge-zone', style: { left: `${lo * 100}%`, width: `${(hi - lo) * 100}%` } });
      const meter = h('div', { class: 'qte-charge' }, zone, fill);
      const label = h('div', { class: 'qte-count' }, '…');
      stage.replaceChildren(meter, label);
      let t0 = 0, v = 0;
      input.hold = (on) => {
        if (on && !t0) { t0 = performance.now(); label.textContent = '¡Cargando!'; return; }
        if (!on && t0) {
          const d = v < lo ? lo - v : v > hi ? v - hi : 0;
          finish(v > 1 ? 0 : d === 0 ? 1 : d < 0.08 ? 0.6 : 0.25, v > 1 ? '¡Se quemó!' : undefined);
        }
      };
      loop(3.4, () => {
        if (!t0) return;
        // Sube cada vez más rápido: soltar a tiempo pide atención
        const s = (performance.now() - t0) / 1000;
        v = Math.min(1.15, s * 0.45 + s * s * 0.18);
        fill.style.width = `${Math.min(1, v) * 100}%`;
        meter.classList.toggle('in', v >= lo && v <= hi);
        meter.classList.toggle('burn', v > 1);
        if (v > 1.1) finish(0, '¡Se quemó!');
      }, () => finish(t0 ? 0.25 : 0, t0 ? 'No soltaste' : 'Se acabó el tiempo'));
      return;
    }

    if (mode === 'memoria') {
      // ----- Memoria (Simón dice): se encienden símbolos en orden y hay que repetirlos -----
      const syms: { d: Dir; ico: string; c: string }[] = [
        { d: 'up', ico: 'luz', c: '#ffd23d' }, { d: 'right', ico: 'agua', c: '#5ec8ff' },
        { d: 'down', ico: 'natura', c: '#6fdc8c' }, { d: 'left', ico: 'fuego', c: '#ff7a3d' },
      ];
      const n = 3 + (Math.random() < 0.35 ? 1 : 0);
      const seq: Dir[] = Array.from({ length: n }, () => pick(DIRS));
      const btns = new Map<Dir, HTMLElement>();
      const cross = h('div', { class: 'qte-cross memo' });
      for (const s of syms) {
        const b = withDir(h('button', { class: `qte-step memo-btn at-${s.d}`, style: { '--mc': s.c } }, icon(s.ico, { size: 26 })), s.d);
        btns.set(s.d, b);
        cross.append(b);
      }
      stage.replaceChildren(cross);
      hint.textContent = 'Mira el orden en que se encienden…';
      const flash = (d: Dir, ms: number) => { const b = btns.get(d)!; b.classList.add('lit'); setTimeout(() => b.classList.remove('lit'), ms); };
      let i = 0, ready = false;
      seq.forEach((d, k) => setTimeout(() => { if (!done) { flash(d, 380); audio.play('card'); } }, 300 + k * 520));
      setTimeout(() => { if (done) return; ready = true; hint.textContent = 'Ahora repítelo (flechas, desliza o toca)'; start(); }, 300 + n * 520);
      input.dir = (d) => {
        if (!ready) return;
        flash(d, 160);
        if (d !== seq[i]) { btns.get(d)!.classList.add('wrong'); return finish(i / n, 'Ese no era'); }
        i++;
        audio.play('card');
        if (i >= n) finish(1);
      };
      const start = () => loop(3.5, () => {}, () => finish(i / n, 'Se acabó el tiempo'));
      return;
    }

    if (mode === 'blancos') {
      // ----- Blancos al vuelo: puntos débiles que cruzan la pantalla; tocarlos antes de que se vayan -----
      hint.textContent = 'Toca los puntos débiles antes de que desaparezcan (clic o dedo)';
      const field = h('div', { class: 'qte-field' });
      stage.replaceChildren(field);
      const total = 4;
      let hits = 0, gone = 0;
      const spawn = (k: number) => setTimeout(() => {
        if (done) return;
        const el = h('button', { class: 'qte-blanco' });
        const x0 = 10 + Math.random() * 70, y0 = 10 + Math.random() * 70;
        const vx = (Math.random() - 0.5) * 30, vy = (Math.random() - 0.5) * 30;
        const t0 = performance.now();
        let alive = true;
        el.style.left = `${x0}%`; el.style.top = `${y0}%`;
        el.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          if (!alive) return;
          alive = false; hits++; gone++;
          el.classList.add('hit'); audio.play('card');
          setTimeout(() => el.remove(), 200);
          if (gone >= total) finish(hits / total);
        });
        field.append(el);
        const fly = () => {
          if (!alive || done) return;
          const s = (performance.now() - t0) / 1000;
          el.style.left = `${Math.max(2, Math.min(88, x0 + vx * s))}%`;
          el.style.top = `${Math.max(2, Math.min(88, y0 + vy * s))}%`;
          el.style.transform = `scale(${Math.max(0.2, 1 - s / 1.4)})`;
          if (s > 1.4) { alive = false; gone++; el.classList.add('miss'); setTimeout(() => el.remove(), 200); if (gone >= total) finish(hits / total); return; }
          requestAnimationFrame(fly);
        };
        requestAnimationFrame(fly);
      }, 200 + k * 450);
      for (let k = 0; k < total; k++) spawn(k);
      loop(3.8, () => {}, () => finish(hits / total));
      return;
    }

    if (mode === 'trazar') {
      // ----- Trazar una figura: dibujar con el ratón o el dedo encima de la guía -----
      const fig = a.qteFigura ?? 'zigzag';
      hint.textContent = `Traza la figura de un solo trazo, empezando en el punto (${fig === 'circulo' ? 'un círculo' : fig === 'v' ? 'una V' : 'un rayo'})`;
      const S = 240;
      const cv = h('canvas', { class: 'qte-canvas', width: S, height: S }) as HTMLCanvasElement;
      stage.replaceChildren(cv);
      const g = cv.getContext('2d')!;
      const tpl = figure(fig);
      const draw = (pts: [number, number][]) => {
        g.clearRect(0, 0, S, S);
        // Guía punteada y punto de inicio
        g.setLineDash([6, 8]); g.lineWidth = 10; g.lineCap = 'round'; g.lineJoin = 'round';
        g.strokeStyle = 'rgba(255,255,255,.28)';
        g.beginPath(); tpl.forEach(([x, y], k) => (k ? g.lineTo(20 + x * (S - 40), 20 + y * (S - 40)) : g.moveTo(20 + x * (S - 40), 20 + y * (S - 40)))); g.stroke();
        g.setLineDash([]);
        g.fillStyle = color; g.beginPath(); g.arc(20 + tpl[0][0] * (S - 40), 20 + tpl[0][1] * (S - 40), 9, 0, 7); g.fill();
        if (pts.length > 1) {
          g.strokeStyle = color; g.lineWidth = 7; g.shadowColor = color; g.shadowBlur = 12;
          g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
          g.shadowBlur = 0;
        }
      };
      draw([]);
      const pts: [number, number][] = [];
      let drawing = false;
      const at = (e: PointerEvent): [number, number] => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * S, ((e.clientY - r.top) / r.height) * S]; };
      cv.addEventListener('pointerdown', (e) => { e.stopPropagation(); cv.setPointerCapture(e.pointerId); drawing = true; pts.length = 0; pts.push(at(e)); });
      cv.addEventListener('pointermove', (e) => { if (!drawing) return; pts.push(at(e)); draw(pts); });
      cv.addEventListener('pointerup', (e) => {
        e.stopPropagation();
        if (!drawing) return;
        drawing = false;
        if (pts.length < 6) return;
        const d = shapeDistance(pts, tpl, fig === 'circulo');
        finish(d < 0.13 ? 1 : d < 0.22 ? 0.65 : d < 0.32 ? 0.3 : 0, d >= 0.32 ? 'No se parece' : undefined);
      });
      loop(4.2, () => {}, () => finish(0, 'Se acabó el tiempo'));
      return;
    }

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


// ----- Figuras para trazar (coordenadas 0..1, y hacia abajo) y su comparación -----
type Fig = 'circulo' | 'zigzag' | 'v';
function figure(f: Fig): [number, number][] {
  if (f === 'circulo') return Array.from({ length: 33 }, (_, k) => { const t = -Math.PI / 2 + (k / 32) * Math.PI * 2; return [0.5 + Math.cos(t) * 0.45, 0.5 + Math.sin(t) * 0.45] as [number, number]; });
  if (f === 'v') return [[0.1, 0.1], [0.5, 0.9], [0.9, 0.1]];
  return [[0.65, 0.05], [0.25, 0.5], [0.7, 0.5], [0.3, 0.95]];
}

function resample(pts: [number, number][], n = 32): [number, number][] {
  const len = pts.reduce((acc, p, i) => (i ? acc + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
  const step = len / (n - 1);
  const out: [number, number][] = [pts[0]];
  let acc = 0;
  const src = pts.map((p) => [...p] as [number, number]);
  for (let i = 1; i < src.length; i++) {
    const d = Math.hypot(src[i][0] - src[i - 1][0], src[i][1] - src[i - 1][1]);
    if (acc + d >= step && d > 0) {
      const t = (step - acc) / d;
      const q: [number, number] = [src[i - 1][0] + t * (src[i][0] - src[i - 1][0]), src[i - 1][1] + t * (src[i][1] - src[i - 1][1])];
      out.push(q);
      src.splice(i, 0, q);
      acc = 0;
    } else acc += d;
  }
  while (out.length < n) out.push(src[src.length - 1]);
  return out.slice(0, n);
}

function normalize(pts: [number, number][]): [number, number][] {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
  const s = Math.max(w, h) || 1;
  const cx = xs.reduce((a, b) => a + b, 0) / pts.length, cy = ys.reduce((a, b) => a + b, 0) / pts.length;
  return pts.map(([x, y]) => [(x - cx) / s, (y - cy) / s]);
}

/** Distancia media entre el trazo y la figura (0 = igual). Acepta el trazo al revés; el círculo, desde cualquier punto. */
function shapeDistance(user: [number, number][], tpl: [number, number][], loop: boolean): number {
  const u = normalize(resample(user));
  const avg = (a: [number, number][], b: [number, number][]) => a.reduce((acc, p, i) => acc + Math.hypot(p[0] - b[i][0], p[1] - b[i][1]), 0) / a.length;
  const cands: [number, number][][] = [];
  const base = resample(tpl);
  cands.push(base, [...base].reverse());
  if (loop) for (let k = 0; k < 32; k += 2) { const rot = [...base.slice(k), ...base.slice(0, k)]; cands.push(rot, [...rot].reverse()); }
  return Math.min(...cands.map((c) => avg(u, normalize(c))));
}

function withDir<T extends HTMLElement>(el: T, d: Dir): T { el.dataset.dir = d; return el; }
