// Célebres: la colección (menú) y la invocación con fichas. Todo sale de los datos (data/celebres): tipo (área), rol,
// rareza y estrellas. Las fichas se ganan jugando; nunca hay dinero real de por medio.
import { getUnit } from '../data/registry';
import { AREAS, CELEB_TIERS, MAX_DUPES, ROLES, SUMMON_COST, areaById, roleById, tierOf } from '../data/celebres/areas';
import { CELEBS, RECRUITABLE, celebUnitId } from '../data/celebres';
import { RARITIES } from '../data/classes';
import type { AbilityDef } from '../data/types';
import { getAbility } from '../data/registry';
import { game } from '../game/state';
import { portrait } from './portrait';
import { h, mount, toast } from './dom';

const rarityInfo = (r: string) => RARITIES.find((x) => x.id === r) ?? RARITIES[0];
const stars = (n: number) => '★'.repeat(n);
/** Avisa a la aventura que cambió el compañero (para cambiarlo en el mapa sin recargar). */
const notify = () => window.dispatchEvent(new Event('codventure:companion'));

function face(id: string) {
  const u = getUnit(celebUnitId(id));
  return h('img', { class: 'cel-face', src: portrait(`cel:${id}`, u.model), alt: u.name });
}

function abilityLine(a: AbilityDef) {
  const kind = a.kind === 'heal' ? 'Cura' : a.kind === 'buff' ? 'Apoyo' : a.shape === 'area' ? 'Área' : a.shape === 'around' ? 'Alrededor' : a.shape === 'line' ? 'Rayo' : a.range >= 2 ? 'Disparo' : 'Cuerpo a cuerpo';
  return h('div', { class: 'cel-abil', style: { '--cc': a.color ?? '#ffd23d' } }, h('b', null, a.name), h('span', { class: 'chip' }, kind), h('div', { class: 'small muted' }, a.description));
}

/** Panel del menú: la colección, el compañero y la tabla de tipos. */
export function celebresPanel(): HTMLElement {
  const wrap = h('div', { class: 'cel-panel' });
  let filter: string = 'todos', sel: string | null = null;
  const render = () => {
    const own = (id: string) => game.hasCeleb(id);
    const list = CELEBS.filter((c) => filter === 'todos' || c.area === filter || (filter === 'mios' && own(c.id)));
    const comp = game.s.companion;
    const detail = sel ? detailOf(sel) : h('div', { class: 'cel-detail muted small' }, 'Elige un célebre para ver su ficha. Los reclutas venciendo su eco en la Sala de los Ecos (Archivo) o con la invocación de fichas.');
    wrap.replaceChildren(
      h('div', { class: 'cel-top' },
        h('span', null, h('b', null, String(game.fichas())), ' fichas'),
        h('span', { class: 'muted' }, ` · ${RECRUITABLE.filter((c) => own(c.id)).length}/${RECRUITABLE.length} reclutados`),
        h('span', { class: 'muted' }, comp ? ` · Te acompaña: ${getUnit(celebUnitId(comp)).name}` : ' · Nadie te acompaña')),
      h('div', { class: 'cel-areas' }, ...AREAS.map((a) => h('span', { class: 'cel-area', style: { '--ac': a.color }, title: a.why }, `${a.icon} ${a.name} → ${areaById.get(a.beats)!.name}`))),
      h('div', { class: 'cel-filters' }, ...[['todos', 'Todos'], ['mios', 'Míos'], ...AREAS.map((a) => [a.id, `${a.icon} ${a.name}`])].map(([id, name]) =>
        h('button', { class: `btn small ${filter === id ? 'sel' : ''}`, onclick: () => { filter = id; render(); } }, name))),
      h('div', { class: 'cel-wrap' },
        h('div', { class: 'cel-grid' }, ...list.map((c) => {
          const r = rarityInfo(c.rarity), a = areaById.get(c.area)!, ro = roleById.get(c.role)!;
          return h('button', { class: `cel-card ${own(c.id) ? 'own' : ''} ${c.antagonist ? 'dark' : ''} ${sel === c.id ? 'sel' : ''} ${comp === c.id ? 'comp' : ''}`, style: { '--rc': r.color, '--ac': a.color }, onclick: () => { sel = c.id; render(); } },
            face(c.id),
            h('b', null, c.name),
            h('span', { class: 'cel-stars' }, c.antagonist ? 'Antagonista' : stars(tierOf(c.rarity).stars) + (own(c.id) && game.s.celebres![c.id] ? ` +${game.s.celebres![c.id]}` : '')),
            h('span', { class: 'cel-tags' }, h('span', { class: 'cel-a' }, a.icon), h('span', null, ro.icon)),
            own(c.id) ? null : h('span', { class: 'cel-lock' }, c.antagonist ? 'Lección' : 'No reclutado'));
        })),
        detail));
  };
  const detailOf = (id: string) => {
    const c = CELEBS.find((x) => x.id === id)!;
    const u = getUnit(celebUnitId(id));
    const a = areaById.get(c.area)!, ro = roleById.get(c.role)!, r = rarityInfo(c.rarity);
    const owned = game.hasCeleb(id), isComp = game.s.companion === id;
    const st = owned ? game.celebStats(id) : null;
    const aura = Object.entries(c.aura).filter(([, v]) => v).map(([k, v]) => `${(v as number) > 0 ? '+' : ''}${v} ${({ hp: 'vida', atk: 'ataque', def: 'defensa', spd: 'velocidad', energy: 'concentración', mov: 'movimiento' } as Record<string, string>)[k]}`).join(', ');
    return h('div', { class: 'cel-detail', style: { '--rc': r.color, '--ac': a.color } },
      h('img', { class: 'cel-big', src: portrait(`cel:${id}`, u.model) }),
      h('h3', null, c.name), h('div', { class: 'muted' }, `${c.title} · ${c.years}`),
      h('div', { class: 'cel-badges' },
        h('span', { class: 'chip', style: { '--cc': r.color } }, c.antagonist ? 'Antagonista histórico' : `${stars(tierOf(c.rarity).stars)} ${r.name}`),
        h('span', { class: 'chip', style: { '--cc': a.color } }, `${a.icon} ${a.name}`),
        h('span', { class: 'chip' }, `${ro.icon} ${ro.name}`)),
      h('div', { class: 'small' }, `${a.name} le gana a ${areaById.get(a.beats)!.name} (${a.why.toLowerCase()}) y pierde contra ${AREAS.find((x) => x.beats === a.id)!.name}.`),
      h('div', { class: 'small muted' }, ro.text),
      c.antagonist ? null : h('p', { class: 'cel-quote' }, `«${c.quote}»`),
      h('p', { class: 'small' }, c.bio),
      c.antagonist ? h('p', { class: 'small cel-lesson' }, c.freed) : null,
      ...(c.antagonist ? [] : [h('div', { class: 'small' }, h('b', null, 'Te acompaña con: '), aura || 'nada extra'),
        st ? h('div', { class: 'small muted' }, `PV ${st.hp} · ATQ ${st.atk} · DEF ${st.def} · Estrellas extra ${game.s.celebres![id]}/${MAX_DUPES}`) : null,
        h('div', { class: 'cel-abils' }, ...u.abilities.map((x) => abilityLine(getAbility(x)))),
        owned
          ? h('button', { class: 'btn', onclick: () => { game.s.companion = isComp ? undefined : id; game.save(); notify(); toast(isComp ? `${c.name} se queda en el Archivo.` : `${c.name} te acompaña.`); render(); } }, isComp ? 'Dejar en el Archivo' : 'Llevar conmigo')
          : h('div', { class: 'small muted' }, 'Todavía no está contigo: vence su eco en la Sala de los Ecos o invócalo.')]),
    );
  };
  render();
  return wrap;
}

/** Saca un célebre al azar según la rareza (solo las rarezas ya desbloqueadas). */
function roll(): string {
  const tiers = CELEB_TIERS.filter((t) => !t.unlock || game.flag(t.unlock));
  const pools = tiers.map((t) => ({ t, list: RECRUITABLE.filter((c) => c.rarity === t.rarity) })).filter((p) => p.list.length);
  const total = pools.reduce((s, p) => s + p.t.weight, 0);
  let x = Math.random() * total;
  for (const p of pools) {
    if ((x -= p.t.weight) <= 0) return p.list[Math.floor(Math.random() * p.list.length)].id;
  }
  const last = pools[pools.length - 1].list;
  return last[Math.floor(Math.random() * last.length)].id;
}

/** La invocación: gasta fichas y revela un célebre (nuevo, o una estrella más si ya lo tenías). */
export function openSummon(): Promise<void> {
  return new Promise((resolve) => {
    const body = h('div', { class: 'sum-body' });
    const close = () => { el.remove(); window.removeEventListener('keydown', onKey, true); resolve(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
    const rates = () => {
      const tiers = CELEB_TIERS.filter((t) => !t.unlock || game.flag(t.unlock));
      const total = tiers.reduce((s, t) => s + t.weight, 0);
      return h('div', { class: 'sum-rates' }, ...CELEB_TIERS.map((t) => {
        const on = tiers.includes(t), r = rarityInfo(t.rarity);
        return h('span', { class: `chip ${on ? '' : 'off'}`, style: { '--cc': r.color } }, on ? `${stars(t.stars)} ${r.name} ${Math.round((t.weight / total) * 100)} %` : `${r.name}: se abre ${t.unlockText}`);
      }));
    };
    const idle = () => body.replaceChildren(
      h('div', { class: 'sum-orb' }, '✦'),
      h('p', null, h('b', null, String(game.fichas())), ` fichas · cada invocación cuesta ${SUMMON_COST}`),
      rates(),
      h('p', { class: 'small muted' }, 'Las fichas se ganan venciendo jefes, cumpliendo misiones y liberando ecos. Si sale alguien que ya tienes, gana una estrella (+6 % a todo).'),
      h('div', { class: 'sum-btns' },
        h('button', { class: 'btn', disabled: game.fichas() < SUMMON_COST, onclick: summon }, `Invocar (${SUMMON_COST} fichas)`),
        h('button', { class: 'btn', onclick: close }, 'Cerrar')));
    const summon = () => {
      if (game.fichas() < SUMMON_COST) return toast('No te alcanzan las fichas.');
      game.addFichas(-SUMMON_COST);
      const id = roll();
      const res = game.recruitCeleb(id, MAX_DUPES);
      if (res === 'tope') game.addFichas(1);
      game.save();
      notify();
      const c = CELEBS.find((x) => x.id === id)!, r = rarityInfo(c.rarity), a = areaById.get(c.area)!;
      body.replaceChildren(
        h('div', { class: `sum-reveal r-${c.rarity}`, style: { '--rc': r.color } },
          h('img', { class: 'cel-big', src: portrait(`cel:${id}`, getUnit(celebUnitId(id)).model) }),
          h('div', { class: 'sum-stars' }, stars(tierOf(c.rarity).stars)),
          h('h3', null, c.name), h('div', { class: 'muted' }, `${c.title} · ${a.icon} ${a.name} · ${roleById.get(c.role)!.icon} ${roleById.get(c.role)!.name}`),
          h('p', { class: 'cel-quote' }, `«${c.quote}»`),
          h('b', null, res === 'nuevo' ? '¡Nuevo célebre!' : res === 'estrella' ? '+1 estrella' : 'Ya estaba al máximo: te devuelve 1 ficha')),
        h('div', { class: 'sum-btns' },
          h('button', { class: 'btn', disabled: game.fichas() < SUMMON_COST, onclick: summon }, `Otra vez (${SUMMON_COST})`),
          h('button', { class: 'btn', onclick: idle }, 'Volver')));
    };
    const el = mount(h('div', { class: 'modal' }, h('div', { class: 'panel summon' }, h('h2', null, 'Ecos del Archivo'), body)));
    window.addEventListener('keydown', onKey, true);
    idle();
  });
}

export { ROLES };
