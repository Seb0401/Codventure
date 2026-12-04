// La Enciclopedia: todo lo que vas descubriendo. Conceptos (por tema, con ejemplo y cómo te va en sus retos),
// célebres, reliquias y lugares, y el bestiario (los monstruos también enseñan).
import { ENEMY_KINDS, FORMS } from '../data/forms';
import { h, mount } from './dom';
import { icon } from './icons';
import { codeBlock, langOf } from './challenge';
import { FIELDS, celebrityById, conceptById, itemById, landmarkById, unitById } from '../data/registry';
import { elementInfo } from '../data/elements';
import { RARITIES } from '../data/classes';
import { conceptStats } from '../game/challenges';
import { game } from '../game/state';

type Tab = 'conceptos' | 'celebres' | 'reliquias' | 'bestiario';

export function openEncyclopedia(onClose?: () => void) {
  let tab: Tab = 'conceptos';
  const body = h('div', { class: 'enc-body' });
  const tabs = h('div', { class: 'menu-tabs' });
  const close = () => { el.remove(); window.removeEventListener('keydown', onKey, true); onClose?.(); };
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' || e.key.toLowerCase() === 'c') { e.preventDefault(); e.stopPropagation(); close(); } };
  const count = (prefix: string, total: number) => `${game.s.codex.filter((c) => c.startsWith(prefix)).length}/${total}`;
  const render = () => {
    const names: [Tab, string, string][] = [
      ['conceptos', 'Conceptos', count('concepto:', conceptById.size)],
      ['celebres', 'Célebres', count('celebre:', celebrityById.size)],
      ['reliquias', 'Reliquias y lugares', `${game.s.codex.filter((c) => c.startsWith('reliquia:') || c.startsWith('lugar:')).length}/${[...itemById.values()].filter((i) => i.kind === 'reliquia').length + landmarkById.size}`],
      ['bestiario', 'Bestiario', count('bestia:', [...unitById.values()].filter((u) => u.lesson).length)],
    ];
    tabs.replaceChildren(...names.map(([id, name, n]) => h('button', { class: `btn ${id === tab ? 'sel' : ''}`, onclick: () => { tab = id; render(); } }, name, h('small', { class: 'muted' }, ` ${n}`))));
    body.replaceChildren(...(tab === 'conceptos' ? concepts() : tab === 'celebres' ? celebrities() : tab === 'reliquias' ? relics() : bestiary()));
  };
  const el = mount(h('div', { class: 'modal' }, h('div', { class: 'panel menu enc' },
    h('div', { class: 'menu-top' }, icon('grimorio'), h('b', null, ' Enciclopedia'), h('button', { class: 'btn icon-btn', onclick: close, title: 'Cerrar (Esc)' }, icon('cerrar'))),
    tabs, body)));
  window.addEventListener('keydown', onKey, true);
  render();
}

const locked = (hint: string) => h('div', { class: 'enc-card locked' }, h('b', null, '???'), h('div', { class: 'muted small' }, hint));

function concepts(): HTMLElement[] {
  const out: HTMLElement[] = [];
  for (const f of FIELDS) {
    if (!f.concepts?.length) continue;
    for (const t of f.topics ?? []) {
      const list = f.concepts.filter((c) => c.topic === t.id);
      out.push(h('div', { class: 'enc-topic' }, h('div', { class: 'label' }, `${f.name} · ${t.name}`),
        h('div', { class: 'enc-grid' }, ...list.map((c) => {
          if (!game.known(`concepto:${c.id}`)) return locked('Se descubre al aprenderlo o al responder un reto sobre él.');
          const st = conceptStats(c.id);
          return h('div', { class: 'enc-card' }, h('b', null, c.name), h('p', null, c.summary), c.example ? codeBlock(c.example, { lang: langOf(c) }) : null,
            st.total ? h('div', { class: 'muted small' }, `Retos: ${st.ok} de ${st.total} correctos`) : null);
        }))));
    }
  }
  return out;
}

function celebrities(): HTMLElement[] {
  return [h('div', { class: 'enc-grid' }, ...[...celebrityById.values()].map((c) => game.known(`celebre:${c.id}`)
    ? h('div', { class: 'enc-card' }, h('b', null, c.name), h('div', { class: 'muted small' }, `${c.years} · ${c.title}`), h('p', null, c.bio))
    : locked('Sus rastros están escondidos por el Archivo.')))];
}

function relics(): HTMLElement[] {
  const rel = [...itemById.values()].filter((i) => i.kind === 'reliquia');
  return [
    h('div', { class: 'label' }, 'Reliquias'),
    h('div', { class: 'enc-grid' }, ...rel.map((r) => {
      if (!game.known(`reliquia:${r.id}`)) return locked('Una reliquia que todavía no encontraste.');
      const rar = RARITIES.find((x) => x.id === r.rarity);
      return h('div', { class: 'enc-card' }, h('b', null, r.name), rar ? h('div', { class: 'small', style: { color: rar.color } }, rar.name) : null, h('p', null, r.lore ?? r.description));
    })),
    h('div', { class: 'label' }, 'Lugares'),
    h('div', { class: 'enc-grid' }, ...[...landmarkById.values()].map((l) => game.known(`lugar:${l.id}`)
      ? h('div', { class: 'enc-card' }, h('b', null, l.name), h('div', { class: 'muted small' }, l.where), h('p', null, l.text))
      : locked('Un lugar del que todavía no sabes nada.'))),
  ];
}

function bestiary(): HTMLElement[] {
  const list = [...unitById.values()].filter((u) => u.lesson);
  return [h('div', { class: 'enc-grid' }, ...list.map((u) => {
    if (!game.known(`bestia:${u.id}`)) return locked('Un monstruo que todavía no viste.');
    const weak = Object.entries(u.resist ?? {}).filter(([, v]) => (v ?? 1) > 1).map(([k]) => elementInfo(k).name);
    return h('div', { class: 'enc-card' }, h('b', null, u.name), h('div', { class: 'muted small' }, `${u.title} · vencidos: ${game.s.kills[u.id] ?? 0}`),
      u.kind || u.guard ? h('div', { class: 'small', style: { color: '#8fd0ff' } }, [u.kind ? `${ENEMY_KINDS[u.kind].name}: ${ENEMY_KINDS[u.kind].tip}` : '', u.guard ? ` Guardia: la rompe ${u.guard.breakBy.map((f) => FORMS[f].name).join(' o ')}.` : ''].join('')) : null,
      h('p', null, u.lesson!), weak.length ? h('div', { class: 'small', style: { color: '#ffb347' } }, `Débil a: ${weak.join(', ')}`) : null);
  }))];
}
