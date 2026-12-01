import { h, mount } from './dom';
import { unitById, fieldById } from '../data/registry';
import type { DialogueLine } from '../data/types';
import { game } from '../game/state';
import { portrait } from './portrait';
import { icon } from './icons';

/** Quién habla: nombre, título, color y retrato (sacado de su modelo vóxel). */
function speaker(who: string): { name: string; title?: string; color: string; face?: string; right?: boolean } {
  if (who === 'narrador') return { name: '', color: '#8a7a5a' };
  if (who === 'yo') return { name: game.s.name, color: '#5ec8ff', face: portrait(`yo:${JSON.stringify(game.s.look)}`, game.model('yo')), right: true };
  const u = unitById.get(who);
  if (!u) return { name: who, color: 'var(--accent)' };
  return { name: u.name, title: u.title, color: fieldById.get(u.field)?.color ?? 'var(--accent)', face: portrait(u.id, u.model) };
}

export let dialogOpen = false;

/** Muestra líneas de diálogo una a una y, si hay opciones, devuelve el índice elegido. */
export function showDialogue(lines: DialogueLine[], choices?: string[]): Promise<number | null> {
  dialogOpen = true;
  return new Promise((resolve) => {
    let i = 0;
    let typing = 0;
    let full = '';
    const who = h('div', { class: 'who' });
    const txt = h('div', { class: 'txt' });
    const more = h('div', { class: 'more' }, '▼');
    const choiceBox = h('div', { class: 'choices' });
    const face = h('div', { class: 'face' });
    const box = mount(h('div', { class: 'dialog' }, face, h('div', { class: 'dlg-body' }, who, txt, choiceBox), more));

    const finish = (r: number | null) => {
      dialogOpen = false;
      window.removeEventListener('keydown', onKey);
      box.remove();
      resolve(r);
    };

    const show = () => {
      const line = lines[i];
      const sp = speaker(line.who);
      box.style.setProperty('--c', sp.color);
      box.classList.toggle('narr', !sp.name);
      box.classList.toggle('me', !!sp.right);
      who.replaceChildren(sp.name, sp.title ? h('small', null, sp.title) : '');
      // Retrato: la cara de quien habla (el narrador, un libro)
      face.replaceChildren(sp.face ? h('img', { src: sp.face, alt: '' }) : icon('diario', { size: 40 }));
      face.classList.remove('pop'); void face.offsetWidth; face.classList.add('pop');
      full = line.text;
      let n = 0;
      clearInterval(typing);
      txt.textContent = '';
      typing = window.setInterval(() => {
        n += 2;
        txt.textContent = full.slice(0, n);
        if (n >= full.length) { clearInterval(typing); typing = 0; onLineDone(); }
      }, 16);
      choiceBox.replaceChildren();
      more.style.display = 'none';
    };

    const onLineDone = () => {
      const last = i === lines.length - 1;
      if (last && choices?.length) {
        more.style.display = 'none';
        choiceBox.replaceChildren(...choices.map((c, ci) => h('button', {
          class: 'btn', onclick: (e: Event) => { e.stopPropagation(); finish(ci); },
        }, `${ci + 1}. ${c}`)));
      } else more.style.display = 'block';
    };

    const advance = () => {
      if (typing) { clearInterval(typing); typing = 0; txt.textContent = full; onLineDone(); return; }
      if (i === lines.length - 1 && choices?.length) return;
      i++;
      if (i >= lines.length) finish(null); else show();
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); advance(); }
      const n = Number(e.key);
      if (choices && n >= 1 && n <= choices.length && !typing && i === lines.length - 1) finish(n - 1);
    };
    window.addEventListener('keydown', onKey);
    box.addEventListener('click', advance);
    if (!lines.length) {
      lines = [{ who: 'narrador', text: '...' }];
    }
    show();
  });
}
