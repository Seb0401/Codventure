// Pantallas fuera del mundo: título, nueva partida y el menú (grupo, inventario, opciones).
import { h, mount, bar, toast } from './dom';
import { icon } from './icons';
import { game, MAX_ACTIVE, xpToNext } from '../game/state';
import { getAbility, getField, getItem, getUnit } from '../data/registry';
import { elementInfo } from '../data/elements';
import { audio } from '../audio/audio';
import { cycleQteMode, QTE_MODE_NAME, qteMode } from '../combat/qte';
import { logo } from './logo';

/** Pantalla de título. Devuelve 'nueva' o 'continuar'. */
export function titleScreen(): Promise<'nueva' | 'continuar'> {
  return new Promise((res) => {
    const go = (r: 'nueva' | 'continuar') => { el.remove(); res(r); };
    const el = mount(h('div', { class: 'title-screen' },
      logo(),
      h('div', { class: 'logo-sub' }, 'Un RPG táctico para aprender cualquier campo del saber'),
      h('div', { class: 'menu-col' },
        game.hasSave() ? h('button', { class: 'btn primary', onclick: () => go('continuar') }, 'Continuar') : null,
        h('button', { class: `btn ${game.hasSave() ? '' : 'primary'}`, onclick: () => go('nueva') }, 'Nueva partida'),
      ),
      h('div', { class: 'title-foot muted' }, 'Etapa 1 · motor'),
    ));
  });
}

/** Nombre del protagonista. */
export function newGameScreen(): Promise<string> {
  return new Promise((res) => {
    const input = h('input', { class: 'name-in', value: 'Estudiante', maxLength: 18 }) as HTMLInputElement;
    const go = () => { const n = input.value.trim() || 'Estudiante'; el.remove(); res(n); };
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    const el = mount(h('div', { class: 'title-screen' }, h('div', { class: 'panel setup' },
      h('div', { class: 'label' }, 'Nueva partida'),
      h('h2', null, '¿Cómo te llamas?'),
      input,
      game.hasSave() ? h('p', { class: 'muted small' }, 'Empezar de nuevo borra la partida guardada.') : null,
      h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: go }, 'Empezar')),
    )));
    setTimeout(() => input.select(), 30);
  });
}

/** Menú del juego (Tab): grupo, inventario y opciones. */
export function openMenu(onQuit: () => void) {
  let tab: 'grupo' | 'objetos' | 'opciones' = 'grupo';
  const body = h('div', { class: 'menu-body' });
  const tabs = h('div', { class: 'menu-tabs' });
  const close = () => { el.remove(); window.removeEventListener('keydown', onKey); };
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); close(); } };
  const render = () => {
    tabs.replaceChildren(...(['grupo', 'objetos', 'opciones'] as const).map((t) =>
      h('button', { class: `btn ${t === tab ? 'sel' : ''}`, onclick: () => { tab = t; render(); } }, t === 'grupo' ? 'Grupo' : t === 'objetos' ? 'Objetos' : 'Opciones')));
    if (tab === 'grupo') body.replaceChildren(...game.s.members.map(memberCard));
    else if (tab === 'objetos') body.replaceChildren(itemsPanel());
    else body.replaceChildren(optionsPanel(close, onQuit));
  };
  const memberCard = (m: (typeof game.s.members)[number]) => {
    const d = getUnit(m.id);
    const st = game.stats(m);
    const active = game.s.active.includes(m.id);
    const field = getField(game.s.field);
    return h('div', { class: `member-card ${active ? 'on' : ''}` },
      h('div', { class: 'mc-head' }, h('b', null, game.nameOf(m.id)), h('span', { class: 'muted' }, ` Nv.${m.level} · ${d.title}`),
        m.id !== 'yo' ? h('button', { class: 'btn small', onclick: () => toggleActive(m.id) }, active ? 'Sacar' : 'Al grupo') : null),
      h('div', { class: 'nums' }, `PV ${m.hp}/${st.hp}`), bar(m.hp, st.hp),
      h('div', { class: 'nums' }, `${field.energyName} ${m.energy}/${st.energy}`), bar(m.energy, st.energy, 'en'),
      h('div', { class: 'nums muted' }, `EXP ${m.xp}/${xpToNext(m.level)}`), bar(m.xp, xpToNext(m.level), 'xp'),
      h('div', { class: 'stats-row' }, ...([['ATQ', st.atk], ['DEF', st.def], ['MOV', st.mov], ['VEL', st.spd]] as const).map(([k, v]) => h('span', null, h('b', null, String(v)), k))),
      h('div', { class: 'mc-abil' }, ...[d.basic ?? 'golpe', ...game.abilities(m)].map((id) => {
        const a = getAbility(id);
        return h('span', { class: 'chip', style: { '--cc': a.color ?? elementInfo(a.element).color }, title: a.description }, a.name);
      })),
    );
  };
  const toggleActive = (id: string) => {
    const a = game.s.active;
    if (a.includes(id)) game.s.active = a.filter((x) => x !== id);
    else if (a.length < MAX_ACTIVE) a.push(id);
    else toast(`El grupo ya tiene ${MAX_ACTIVE}.`);
    game.save();
    render();
  };
  const el = mount(h('div', { class: 'modal' }, h('div', { class: 'panel menu' },
    h('div', { class: 'menu-top' }, h('b', null, game.s.name), h('span', { class: 'muted' }, ` · ${game.s.coins} ${getField(game.s.field).coinName}`),
      h('button', { class: 'btn icon-btn', onclick: close, title: 'Cerrar (Esc)' }, icon('cerrar'))),
    tabs, body)));
  window.addEventListener('keydown', onKey);
  render();
}

function itemsPanel() {
  const ids = Object.keys(game.s.inventory);
  if (!ids.length) return h('p', { class: 'muted' }, 'No llevas nada.');
  return h('div', { class: 'item-list' }, ...ids.map((id) => {
    const it = getItem(id);
    return h('div', { class: 'item-row' }, h('b', null, `${it.name} ×${game.count(id)}`), h('span', { class: 'muted' }, it.description));
  }));
}

function optionsPanel(close: () => void, onQuit: () => void) {
  const wrap = h('div', { class: 'opts' });
  const render = () => wrap.replaceChildren(
    h('button', { class: 'btn', onclick: () => { cycleQteMode(); render(); } }, `QTE: ${QTE_MODE_NAME[qteMode()]}`),
    h('button', { class: 'btn', onclick: () => { audio.setMuted(!audio.muted); render(); } }, audio.muted ? 'Sonido: apagado' : 'Sonido: encendido'),
    h('button', { class: 'btn', onclick: () => { game.save(); toast('Partida guardada'); } }, 'Guardar'),
    h('button', { class: 'btn', onclick: () => { game.save(); close(); onQuit(); } }, 'Guardar y salir al título'),
  );
  render();
  return wrap;
}
