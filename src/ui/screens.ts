import { celebresPanel } from './celebres';
// Pantallas fuera del mundo: título, nueva partida y el menú (grupo, mazo, inventario, opciones).
import { CAREERS, careerById } from '../data/carreras';
import { h, mount, bar, toast } from './dom';
import { icon } from './icons';
import { game, MAX_ACTIVE, MAX_COPIES, MAX_DECK, MIN_DECK, RELIC_SLOTS, xpToNext } from '../game/state';
import { perkLines } from './perks';
import { RARITIES } from '../data/classes';
import { FIELDS, getAbility, getField, getItem, getUnit, upgradeById } from '../data/registry';
import { MINIGAME_NAMES } from './minijuegos';
import type { MinigameKind } from '../data/types';
import { elementInfo } from '../data/elements';
import { audio } from '../audio/audio';
import { logo } from './logo';
import { glyph } from './glyph';
import { FORMS, formOf } from '../data/forms';

/** Pantalla de título. Devuelve 'nueva' o 'continuar' (o una de las pruebas: la galería o los minijuegos). */
export function titleScreen(): Promise<'nueva' | 'continuar' | 'galeria' | 'minijuegos'> {
  return new Promise((res) => {
    const go = (r: 'nueva' | 'continuar' | 'galeria' | 'minijuegos') => { el.remove(); res(r); };
    const el = mount(h('div', { class: 'title-screen' },
      logo(),
      h('div', { class: 'logo-sub' }, 'Un RPG táctico para aprender cualquier campo del saber'),
      h('div', { class: 'menu-col' },
        game.hasSave() ? h('button', { class: 'btn primary', onclick: () => go('continuar') }, 'Continuar') : null,
        h('button', { class: `btn ${game.hasSave() ? '' : 'primary'}`, onclick: () => go('nueva') }, 'Nueva partida'),
        // Mientras dure la etapa de pruebas
        h('div', { class: 'title-tests' },
          h('button', { class: 'btn small', onclick: () => go('galeria') }, 'Galería'),
          h('button', { class: 'btn small', onclick: () => go('minijuegos') }, 'Minijuegos')),
      ),
      h('div', { class: 'title-foot muted' }, 'Prototipo de acción'),
    ));
  });
}

/** Prueba de minijuegos: cuál, de qué campo y si en versión corta. null = volver al título. */
export function minigamePicker(): Promise<{ tipo: MinigameKind; campo: string; corto: boolean } | null> {
  // El campo que mejor le queda a cada uno (sus retos están ahí)
  const CAMPO: Partial<Record<MinigameKind, string>> = { terminal: 'git', vista: 'web', clase: 'java' };
  const campos = FIELDS.filter((f) => !['comun', 'archivo', 'prologo'].includes(f.id));
  return new Promise((res) => {
    let tipo: MinigameKind = 'duelo', campo = 'programacion', corto = false;
    const done = (v: { tipo: MinigameKind; campo: string; corto: boolean } | null) => { el.remove(); res(v); };
    const grid = h('div', { class: 'mg-picker' });
    const sel = h('select', { class: 'mg-picker-field', onchange: (e: Event) => { campo = (e.target as HTMLSelectElement).value; } },
      ...campos.map((f) => h('option', { value: f.id }, f.name))) as HTMLSelectElement;
    const render = () => grid.replaceChildren(...(Object.keys(MINIGAME_NAMES) as MinigameKind[]).map((k) =>
      h('button', { class: `btn ${k === tipo ? 'primary' : ''}`, onclick: () => { tipo = k; campo = CAMPO[k] ?? 'programacion'; sel.value = campo; render(); } }, MINIGAME_NAMES[k])));
    render();
    const el = mount(h('div', { class: 'title-screen' },
      h('h2', null, 'Probar minijuegos'),
      grid,
      h('div', { class: 'mg-picker-row' },
        h('label', null, 'Campo ', sel),
        h('label', null, h('input', { type: 'checkbox', onchange: (e: Event) => { corto = (e.target as HTMLInputElement).checked; } }), ' Versión corta (la de los jefes)')),
      h('div', { class: 'menu-col' },
        h('button', { class: 'btn primary', onclick: () => done({ tipo, campo, corto }) }, 'Jugar'),
        h('button', { class: 'btn', onclick: () => done(null) }, 'Volver')),
    ));
  });
}

/** Nombre del protagonista. */
export function newGameScreen(): Promise<{ name: string; career: string }> {
  return new Promise((res) => {
    const input = h('input', { class: 'name-in', value: 'Estudiante', maxLength: 18 }) as HTMLInputElement;
    let career = 'software';
    const go = () => { const n = input.value.trim() || 'Estudiante'; el.remove(); res({ name: n, career }); };
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    // Carrera = raza: da un rasgo de base. Las que aún no tienen contenido se ven, pero no se eligen.
    const careers = h('div', { class: 'careers' });
    const renderCareers = () => careers.replaceChildren(...CAREERS.map((c) => h('button', {
      class: `career ${c.id === career ? 'sel' : ''} ${c.available ? '' : 'off'}`, style: { '--c': c.color },
      onclick: () => { if (c.available) { career = c.id; renderCareers(); } },
      title: c.available ? c.trait.text : 'Próximamente',
    }, h('b', null, c.name), h('small', null, c.available ? `${c.trait.name}: ${c.trait.text}` : 'Próximamente'))));
    renderCareers();
    const el = mount(h('div', { class: 'title-screen' }, h('div', { class: 'panel setup' },
      h('div', { class: 'label' }, 'Nueva partida'),
      h('h2', null, '¿Cómo te llamas?'),
      input,
      h('h3', { class: 'career-h' }, '¿Qué estudias en la ULS?'),
      careers,
      game.hasSave() ? h('p', { class: 'muted small' }, 'Empezar de nuevo borra la partida guardada.') : null,
      h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: go }, 'Empezar')),
    )));
    setTimeout(() => input.select(), 30);
  });
}

/** Menú del juego (Tab): grupo, inventario y opciones. */
export function openMenu(onQuit: () => void, onClose?: () => void) {
  let tab: 'grupo' | 'mazo' | 'celebres' | 'objetos' | 'opciones' = 'grupo';
  const body = h('div', { class: 'menu-body' });
  const tabs = h('div', { class: 'menu-tabs' });
  const close = () => { el.remove(); window.removeEventListener('keydown', onKey, true); onClose?.(); };
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); e.stopPropagation(); close(); } };
  const render = () => {
    tabs.replaceChildren(...(['grupo', 'mazo', 'celebres', 'objetos', 'opciones'] as const).filter((t) => (t !== 'mazo' || game.flag('u_mazo')) && (t !== 'celebres' || game.flag('zona:sala_ecos') || Object.keys(game.s.celebres ?? {}).length > 0)).map((t) =>
      h('button', { class: `btn ${t === tab ? 'sel' : ''}`, onclick: () => { tab = t; render(); } }, t === 'grupo' ? 'Grupo' : t === 'mazo' ? 'Mazo' : t === 'celebres' ? 'Célebres' : t === 'objetos' ? 'Objetos' : 'Opciones')));
    if (tab === 'grupo') body.replaceChildren(...game.s.members.map(memberCard));
    else if (tab === 'mazo') body.replaceChildren(deckPanel());
    else if (tab === 'celebres') body.replaceChildren(celebresPanel());
    else if (tab === 'objetos') body.replaceChildren(itemsPanel());
    else body.replaceChildren(optionsPanel(close, onQuit));
  };
  const memberCard = (m: (typeof game.s.members)[number]) => {
    const d = getUnit(m.id);
    const st = game.stats(m);
    const active = game.s.active.includes(m.id);
    const field = getField(game.s.field);
    return h('div', { class: `member-card ${active ? 'on' : ''}` },
      h('div', { class: 'mc-head' }, h('b', null, game.nameOf(m.id)), h('span', { class: 'muted' }, ` Nv.${m.level} · ${m.id === 'yo' ? careerById.get(game.s.career ?? '')?.name ?? d.title : d.title}`),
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
  window.addEventListener('keydown', onKey, true);
  render();
}

const QTE_LABEL = { ritmo: 'Ritmo', secuencia: 'Flechas', concepto: 'Concepto', cargar: 'Cargar y soltar', memoria: 'Memoria', blancos: 'Blancos al vuelo', trazar: 'Trazar' } as const;

/** Armar el mazo: cuántas copias de cada carta. En pelea se ven 3 y se roba al jugar. */
function deckPanel() {
  const wrap = h('div', { class: 'deck-panel' });
  const render = () => {
    const own = game.cards();
    const d = game.deck();
    const count = (id: string) => d.filter((x) => x === id).length;
    const change = (id: string, delta: number) => {
      const nd = [...d];
      if (delta > 0) {
        if (nd.length >= MAX_DECK) return toast(`El mazo lleva hasta ${MAX_DECK} cartas.`);
        if (count(id) >= MAX_COPIES) return toast(`Hasta ${MAX_COPIES} copias de cada carta.`);
        nd.push(id);
      } else {
        const i = nd.lastIndexOf(id);
        if (i < 0) return;
        if (nd.length <= MIN_DECK) return toast(`El mazo necesita al menos ${MIN_DECK} cartas.`);
        nd.splice(i, 1);
      }
      game.setDeck(nd);
      game.save();
      render();
    };
    wrap.replaceChildren(
      h('p', { class: 'muted small' }, `Mazo: ${d.length}/${MAX_DECK} cartas (mínimo ${MIN_DECK}, hasta ${MAX_COPIES} copias de cada una). En pelea tienes 3 a la vista; al jugar una, robas la siguiente. Las que tienen ✦ lanzan un QTE: clávalo y salen más fuertes.`),
      h('div', { class: 'deck-list' }, ...own.map((id) => {
        const a = getAbility(id);
        return h('div', { class: `deck-card ${count(id) ? '' : 'out'}`, style: { '--cc': a.color ?? elementInfo(a.element).color } },
          h('div', { class: 'dc-head' }, h('span', { class: 'dc-glyph' }, glyph(a, 22)), h('b', null, a.name), h('span', { class: 'dc-cost', title: 'Costo de energía' }, '◆'.repeat(a.cost) || '0')),
          h('div', { class: 'small muted' }, a.description),
          h('div', { class: 'dc-form' }, icon(FORMS[formOf(a)].icon, { size: 14 }), a.branch ? 'Forma: onda o proyectil' : `Forma: ${FORMS[formOf(a)].name}`),
          h('div', { class: 'dc-foot' }, a.qte ? h('span', { class: 'chip' }, `✦ ${QTE_LABEL[a.qte]}`) : h('span'),
            h('div', { class: 'dc-count' },
              h('button', { class: 'btn small', onclick: () => change(id, -1), title: 'Quitar una' }, '−'),
              h('b', null, `×${count(id)}`),
              h('button', { class: 'btn small', onclick: () => change(id, 1), title: 'Agregar una' }, '+'))));
      })),
      h('button', { class: 'btn', onclick: () => { game.setDeck(game.autoDeck()); game.save(); render(); } }, 'Armar solo'));
  };
  render();
  return wrap;
}

/** Objetos: reliquias (se ponen hasta RELIC_SLOTS), consumibles (con el atajo G) y objetos clave. */
function itemsPanel() {
  const wrap = h('div', { class: 'items-panel' });
  const render = () => {
    const ids = Object.keys(game.s.inventory).filter((id) => game.count(id) > 0);
    const of = (k: string) => ids.filter((id) => getItem(id).kind === k);
    const relics = of('reliquia'), cons = of('consumible'), rest = ids.filter((id) => !['reliquia', 'consumible'].includes(getItem(id).kind));
    const worn = game.relics();
    const relicRow = (id: string) => {
      const it = getItem(id), on = worn.includes(id), lines = perkLines(it.bonus, it.perks);
      return h('div', { class: `item-row relic ${on ? 'on' : ''}`, style: { '--rc': RARITIES.find((r) => r.id === it.rarity)?.color ?? '#c8b89a' } },
        h('span', { class: 'shop-swatch', style: { background: it.color ?? '#888' } }),
        h('div', { class: 'shop-info' }, h('b', null, it.name),
          h('div', { class: 'small muted' }, it.description),
          lines.length ? h('div', { class: 'small shop-perks' }, lines.join(' · ')) : h('div', { class: 'small muted' }, 'Sin efecto en combate: es un recuerdo.')),
        h('button', { class: `btn small ${on ? 'sel' : ''}`, onclick: () => {
          if (!game.toggleRelic(id)) return toast(`Llevas ${RELIC_SLOTS} reliquias: quita una primero.`);
          game.save(); window.dispatchEvent(new Event('codventure:companion')); render();
        } }, on ? 'Quitar' : 'Poner'));
    };
    wrap.replaceChildren(
      h('h3', null, `Reliquias puestas ${worn.length}/${RELIC_SLOTS}`),
      relics.length ? h('div', { class: 'item-list' }, ...relics.map(relicRow)) : h('p', { class: 'muted small' }, 'Todavía no tienes reliquias. Salen de cofres, de los ecos de los célebres y de las tiendas.'),
      h('h3', null, 'Consumibles'),
      h('p', { class: 'muted small' }, 'Se usan en plena pelea con G (o el botón +). Elige cuál va en el atajo.'),
      cons.length ? h('div', { class: 'item-list' }, ...cons.map((id) => {
        const it = getItem(id), q = game.s.quick === id;
        return h('div', { class: 'item-row' }, h('span', { class: 'shop-swatch', style: { background: it.color ?? '#888' } }),
          h('div', { class: 'shop-info' }, h('b', null, `${it.name} ×${game.count(id)}`), h('div', { class: 'small muted' }, it.description)),
          h('button', { class: `btn small ${q ? 'sel' : ''}`, onclick: () => { game.s.quick = q ? undefined : id; game.save(); render(); } }, q ? 'En el atajo' : 'Al atajo'));
      })) : h('p', { class: 'muted small' }, 'No llevas nada para comer.'),
      ...(rest.length ? [h('h3', null, 'Otros')] : []),
      ...rest.map((id) => { const it = getItem(id); return h('div', { class: 'item-row' }, h('b', null, `${it.name} ×${game.count(id)}`), h('span', { class: 'muted' }, it.description)); }),
      h('h3', null, 'Mejoras'),
      h('p', { class: 'muted small' }, Object.entries(game.s.upgrades ?? {}).filter(([, n]) => n).map(([id, n]) => `${upgradeById.get(id)?.name ?? id} ${n}`).join(' · ') || 'Se compran en las tiendas (la cafetería de la ULS, el Librero del Archivo).'));
  };
  render();
  return wrap;
}

function optionsPanel(close: () => void, onQuit: () => void) {
  const wrap = h('div', { class: 'opts' });
  const render = () => wrap.replaceChildren(
    h('button', { class: 'btn', onclick: () => { audio.setMuted(!audio.muted); render(); } }, audio.muted ? 'Sonido: apagado' : 'Sonido: encendido'),
    h('button', { class: 'btn', onclick: () => { game.save(); toast('Partida guardada'); } }, 'Guardar'),
    h('button', { class: 'btn', onclick: () => { game.save(); close(); onQuit(); } }, 'Guardar y salir al título'),
  );
  render();
  return wrap;
}
