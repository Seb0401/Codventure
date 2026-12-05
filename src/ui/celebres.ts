// Célebres: la colección (menú) y la invocación con fichas. Todo sale de los datos (data/celebres): tipo (área), rol,
// rareza y estrellas. Las fichas se ganan jugando; nunca hay dinero real de por medio.
import { getModo } from '../data/modos';
import { getUnit } from '../data/registry';
import { AREAS, CELEB_TIERS, MAX_DUPES, ROLES, SUMMON_COST, areaById, roleById, tierOf } from '../data/celebres/areas';
import { CELEBS, RECRUITABLE, celebById, celebUnitId, isTech } from '../data/celebres';
import { MASTERY, TECHS } from '../data/tecnologias/espiritus';
import { RARITIES } from '../data/classes';
import type { AbilityDef } from '../data/types';
import { getAbility } from '../data/registry';
import { BOND_LEVELS, BOND_MAX, BOND_PERKS, BOND_TALK_MS, game } from '../game/state';
import { showDialogue } from './dialog';
import { RELIC_OF } from '../data/celebres/reliquias';
import { ecoUnitId } from '../data/celebres';
import { getItem } from '../data/registry';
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
    const list = filter === 'tecnologias' ? TECHS : CELEBS.filter((c) => filter === 'todos' || c.area === filter || (filter === 'mios' && own(c.id)));
    const comp = game.s.companion;
    const detail = sel ? detailOf(sel) : h('div', { class: 'cel-detail muted small' }, 'Elige un célebre para ver su ficha. Los reclutas venciendo su eco en la Sala de los Ecos (Archivo) o con la invocación de fichas.');
    wrap.replaceChildren(
      h('div', { class: 'cel-top' },
        h('span', null, h('b', null, String(game.fichas())), ' fichas'),
        h('span', { class: 'muted' }, ` · ${RECRUITABLE.filter((c) => own(c.id)).length}/${RECRUITABLE.length} reclutados`),
        h('span', { class: 'muted' }, comp ? ` · Te acompaña: ${getUnit(celebUnitId(comp)).name}` : ' · Nadie te acompaña')),
      h('div', { class: 'cel-areas' }, ...AREAS.map((a) => h('span', { class: 'cel-area', style: { '--ac': a.color }, title: a.why }, `${a.icon} ${a.name} → ${areaById.get(a.beats)!.name}`))),
      h('div', { class: 'cel-filters' }, ...[['todos', 'Todos'], ['mios', 'Míos'], ['tecnologias', '💻 Tecnologías'], ...AREAS.map((a) => [a.id, `${a.icon} ${a.name}`])].map(([id, name]) =>
        h('button', { class: `btn small ${filter === id ? 'sel' : ''}`, onclick: () => { filter = id; render(); } }, name))),
      h('div', { class: 'cel-wrap' },
        h('div', { class: 'cel-grid' }, ...list.map((c) => {
          const r = rarityInfo(c.rarity), a = areaById.get(c.area)!, ro = roleById.get(c.role)!;
          return h('button', { class: `cel-card ${own(c.id) ? 'own' : ''} ${c.antagonist ? 'dark' : ''} ${sel === c.id ? 'sel' : ''} ${comp === c.id ? 'comp' : ''}`, style: { '--rc': r.color, '--ac': a.color }, onclick: () => { sel = c.id; render(); } },
            face(c.id),
            h('b', null, c.name),
            h('span', { class: 'cel-stars' }, isTech(c.id) ? (own(c.id) ? MASTERY[game.bondLevel(c.id)] : 'Tecnología') : c.antagonist ? 'Antagonista' : stars(tierOf(c.rarity).stars) + (own(c.id) && game.s.celebres![c.id] ? ` +${game.s.celebres![c.id]}` : '')),
            h('span', { class: 'cel-tags' }, h('span', { class: 'cel-a' }, a.icon), h('span', null, ro.icon)),
            own(c.id) ? null : h('span', { class: 'cel-lock' }, c.antagonist ? 'Lección' : 'No reclutado'));
        })),
        detail));
  };
  const detailOf = (id: string) => {
    const c = celebById.get(id)!;
    const u = getUnit(celebUnitId(id));
    const tech = TECHS.find((t) => t.id === id);
    const a = areaById.get(c.area)!, ro = roleById.get(c.role)!, r = rarityInfo(c.rarity);
    const owned = game.hasCeleb(id), isComp = game.s.companion === id;
    const st = owned ? game.celebStats(id) : null;
    const aura = Object.entries(c.aura).filter(([, v]) => v).map(([k, v]) => `${(v as number) > 0 ? '+' : ''}${v} ${({ hp: 'vida', atk: 'ataque', def: 'defensa', spd: 'velocidad', energy: 'concentración', mov: 'movimiento' } as Record<string, string>)[k]}`).join(', ');
    return h('div', { class: 'cel-detail', style: { '--rc': r.color, '--ac': a.color } },
      h('img', { class: 'cel-big', src: portrait(`cel:${id}`, u.model) }),
      h('h3', null, c.name), h('div', { class: 'muted' }, `${c.title} · ${c.years}`),
      h('div', { class: 'cel-badges' },
        h('span', { class: 'chip', style: { '--cc': r.color } }, tech ? `💻 Tecnología · ${tech.creator}, ${c.years}` : c.antagonist ? 'Antagonista histórico' : `${stars(tierOf(c.rarity).stars)} ${r.name}`),
        h('span', { class: 'chip', style: { '--cc': a.color } }, `${a.icon} ${a.name}`),
        h('span', { class: 'chip' }, `${ro.icon} ${ro.name}`)),
      h('div', { class: 'small' }, `${a.name} le gana a ${areaById.get(a.beats)!.name} (${a.why.toLowerCase()}) y pierde contra ${AREAS.find((x) => x.beats === a.id)!.name}.`),
      h('div', { class: 'small muted' }, ro.text),
      c.antagonist ? null : h('p', { class: 'cel-quote' }, `«${c.quote}»`),
      h('p', { class: 'small' }, c.bio),
      c.antagonist ? h('p', { class: 'small cel-lesson' }, c.freed) : null,
      ...(c.antagonist ? [] : [h('div', { class: 'small' }, h('b', null, 'Te acompaña con: '), aura || 'nada extra'),
        st ? h('div', { class: 'small muted' }, `PV ${st.hp} · ATQ ${st.atk} · DEF ${st.def} · Estrellas extra ${game.s.celebres![id]}/${MAX_DUPES}`) : null,
        owned ? bondBox(id, render) : null,
        RELIC_OF[id] ? h('div', { class: 'small muted' }, `Su eco guarda una reliquia: ${getItem(RELIC_OF[id]).name}${game.count(RELIC_OF[id]) ? ' (ya la tienes)' : ''}.`) : null,
        h('div', { class: 'cel-abils' }, ...u.abilities.map((x) => abilityLine(getAbility(x)))),
        owned
          ? h('button', { class: 'btn', onclick: () => { game.s.companion = isComp ? undefined : id; game.save(); notify(); toast(isComp ? `${c.name} se queda en el Archivo.` : `${c.name} te acompaña.`); render(); } }, isComp ? 'Dejar en el Archivo' : 'Llevar conmigo')
          : h('div', { class: 'small muted' }, tech ? 'Todavía no está contigo: libéralo en su zona (las computadoras del laboratorio de la ULS llevan ahí).' : 'Todavía no está contigo: vence su eco en la Sala de los Ecos o invócalo.')]),
    );
  };
  render();
  return wrap;
}

/** El vínculo con un célebre: nivel, qué da cada nivel y la charla (una cada BOND_TALK_MS de juego). */
function bondBox(id: string, rerender: () => void) {
  const lv = game.bondLevel(id), pts = game.bond(id), next = BOND_LEVELS[lv + 1];
  const last = game.s.bondTalk?.[id], wait = last === undefined ? 0 : Math.max(0, last + BOND_TALK_MS - game.s.playMs);
  const combo = getUnit(ecoUnitId(id)).special?.name ?? 'Sintonía';
  const talk = async () => {
    const c = celebById.get(id)!, who = celebUnitId(id);
    const own = getUnit(who).celebre?.bond?.[lv];
    const facts = c.bio.split(/(?<=\.)\s+/).filter(Boolean);
    const lines = own
      ? [{ who, text: own }]
      : [{ who, text: OPENERS[lv] }, { who: 'narrador', text: facts[lv % facts.length] }, ...(lv === 0 ? [{ who, text: c.quote }] : lv === BOND_MAX ? [{ who, text: c.freed }] : [])];
    await showDialogue(lines);
    game.s.bondTalk ??= {};
    game.s.bondTalk[id] = game.s.playMs;
    const up = game.addBond(id, 8);
    if (up !== null) toast(`${c.name}: ${BOND_PERKS[up]}`, { label: isTech(id) ? `Maestría: ${MASTERY[up]}` : `Vínculo nivel ${up}`, color: '#ff9ad0' });
    game.save();
    notify();
    rerender();
  };
  return h('div', { class: 'bond-box' },
    h('div', { class: 'bond-head' }, h('b', null, isTech(id) ? `Maestría: ${MASTERY[lv]} ${'◆'.repeat(lv)}${'◇'.repeat(BOND_MAX - lv)}` : `Vínculo ${'♥'.repeat(lv)}${'♡'.repeat(BOND_MAX - lv)}`),
      h('span', { class: 'small muted' }, next !== undefined ? ` ${pts}/${next} para el nivel ${lv + 1}` : ' Al máximo')),
    h('div', { class: 'bar bond' }, h('div', { style: { width: `${next !== undefined ? ((pts - BOND_LEVELS[lv]) / (next - BOND_LEVELS[lv])) * 100 : 100}%` } })),
    h('ol', { class: 'bond-perks small' }, ...BOND_PERKS.slice(1).map((t, i) => h('li', { class: i + 1 <= lv ? 'on' : '' }, i + 1 === 3 ? `Sintonía: «${combo}» juntos (R)` : t))),
    h('div', { class: 'small muted' }, isTech(id) ? 'Sube peleando juntos, conversando y acertando sus retos (en su zona).' : 'Sube peleando juntos (más con jefes) y conversando.'),
    h('button', { class: 'btn small', disabled: wait > 0, onclick: () => void talk() }, wait > 0 ? `Conversar (en ${Math.ceil(wait / 60000)} min)` : 'Conversar'));
}

/** Cómo empieza cada charla cuando el célebre no tiene las suyas, según el nivel de vínculo. */
const OPENERS = [
  'Todavía no nos conocemos bien. Te cuento algo de mí.',
  'Ya peleamos juntos un par de veces. ¿Sabías esto?',
  'Hay cosas que no le cuento a cualquiera.',
  'Contigo puedo hablar de lo difícil.',
  'Me recuerdas a mí cuando empezaba.',
  'Gracias por sacarme del espejo. Lo que aprendí, ahora también es tuyo.',
];

/** Saca un célebre al azar según la rareza (solo las rarezas ya desbloqueadas). */
/** Lo que se puede invocar en el modo actual: célebres, y qué rarezas ya se abrieron. */
function summonable() {
  const m = getModo(game.modo).summon;
  const pool = RECRUITABLE.filter((c) => !m.pool || m.pool.includes(c.id));
  const tiers = CELEB_TIERS.filter((t) => pool.some((c) => c.rarity === t.rarity));
  const open = (t: (typeof CELEB_TIERS)[number]) => { const u = m.unlock[t.rarity]; return !u || game.flag(u.flag); };
  const text = (t: (typeof CELEB_TIERS)[number]) => m.unlock[t.rarity]?.text ?? 'siempre';
  return { pool, tiers, open, text, title: m.title };
}

function roll(): string {
  const { pool, tiers: all, open } = summonable();
  const tiers = all.filter(open);
  const pools = tiers.map((t) => ({ t, list: pool.filter((c) => c.rarity === t.rarity) })).filter((p) => p.list.length);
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
    const S = summonable();
    const rates = () => {
      const tiers = S.tiers.filter(S.open);
      const total = tiers.reduce((s, t) => s + t.weight, 0);
      return h('div', { class: 'sum-rates' }, ...S.tiers.map((t) => {
        const on = tiers.includes(t), r = rarityInfo(t.rarity);
        return h('span', { class: `chip ${on ? '' : 'off'}`, style: { '--cc': r.color } }, on ? `${stars(t.stars)} ${r.name} ${Math.round((t.weight / total) * 100)} %` : `${r.name}: se abre ${S.text(t)}`);
      }));
    };
    const idle = () => body.replaceChildren(
      h('div', { class: 'sum-orb' }, '✦'),
      h('p', null, h('b', null, String(game.fichas())), ` fichas · cada invocación cuesta ${SUMMON_COST}`),
      rates(),
      h('p', { class: 'small muted' }, `Las fichas se ganan ${game.modo === 'universidad' ? 'aprobando exámenes y cumpliendo misiones' : 'venciendo jefes, cumpliendo misiones y liberando ecos'}. Si sale alguien que ya tienes, gana una estrella (+6 % a todo).`),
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
    const el = mount(h('div', { class: 'modal' }, h('div', { class: 'panel summon' }, h('h2', null, S.title), body)));
    window.addEventListener('keydown', onKey, true);
    idle();
  });
}

export { ROLES };
