// La tienda: comprar objetos y reliquias, y mejoras permanentes por niveles. Todo sale de los datos (ShopDef,
// UpgradeDef); las monedas se ganan jugando.
import { getField, getItem, getShop, getUnit, upgradeById } from '../data/registry';
import { RARITIES } from '../data/classes';
import type { UpgradeDef } from '../data/types';
import { check } from '../game/script';
import { game, RELIC_SLOTS } from '../game/state';
import { audio } from '../audio/audio';
import { portrait } from './portrait';
import { perkLines } from './perks';
import { h, mount, toast } from './dom';

const rarityColor = (r?: string) => RARITIES.find((x) => x.id === r)?.color ?? '#c8b89a';
/** Precio del próximo nivel de una mejora. */
export const upgradeCost = (u: UpgradeDef, lv: number) => Math.round(u.cost * Math.pow(u.growth, lv));
/** Precio de un objeto (el de la tienda o el suyo). */
const priceOf = (item: string, price?: number) => price ?? getItem(item).price ?? 20;

export function openShop(id: string): Promise<void> {
  const shop = getShop(id);
  const coin = getField(game.s.field).coinName;
  return new Promise((resolve) => {
    let tab: 'comprar' | 'mejoras' = 'comprar';
    const body = h('div', { class: 'shop-body' });
    const head = h('div', { class: 'shop-head' });
    const close = () => { el.remove(); window.removeEventListener('keydown', onKey, true); game.save(); resolve(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } };
    const pay = (n: number) => {
      if (game.s.coins < n) { toast(`Te faltan ${n - game.s.coins} ${coin}.`); audio.play('bad'); return false; }
      game.s.coins -= n;
      audio.play('shop');
      return true;
    };
    const render = () => {
      const keeper = getUnit(shop.keeper);
      head.replaceChildren(
        h('img', { class: 'shop-face', src: portrait(`npc:${shop.keeper}`, keeper.model), alt: keeper.name }),
        h('div', null, h('h2', null, shop.name), h('div', { class: 'muted small' }, `${keeper.name}: «${shop.greet}»`)),
        h('div', { class: 'shop-coins' }, h('b', null, String(game.s.coins)), ` ${coin}`));
      const tabs = h('div', { class: 'menu-tabs' },
        h('button', { class: `btn ${tab === 'comprar' ? 'sel' : ''}`, onclick: () => { tab = 'comprar'; render(); } }, 'Comprar'),
        shop.upgrades?.length ? h('button', { class: `btn ${tab === 'mejoras' ? 'sel' : ''}`, onclick: () => { tab = 'mejoras'; render(); } }, 'Mejoras') : null);
      body.replaceChildren(tabs, tab === 'comprar' ? buyList() : upgradeList(), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: close }, 'Salir')));
    };
    const buyList = () => h('div', { class: 'shop-list' }, ...shop.stock.filter((s) => check(s.if)).map((s) => {
      const it = getItem(s.item), price = priceOf(s.item, s.price);
      const relic = it.kind === 'reliquia', owned = relic && game.count(s.item) > 0;
      const lines = perkLines(it.bonus, it.perks);
      if (it.heal) lines.unshift(`Cura ${it.heal === 'full' ? 'toda la vida' : `${it.heal} de vida`}`);
      if (it.energy) lines.unshift(`Recupera ${it.energy === 'full' ? 'toda la' : it.energy} concentración`);
      return h('div', { class: `shop-row ${owned ? 'owned' : ''}`, style: { '--rc': rarityColor(it.rarity) } },
        h('span', { class: 'shop-swatch', style: { background: it.color ?? '#888' } }),
        h('div', { class: 'shop-info' },
          h('b', null, it.name), relic ? h('span', { class: 'chip', style: { '--cc': rarityColor(it.rarity) } }, 'Reliquia') : h('span', { class: 'muted small' }, ` · tienes ${game.count(s.item)}`),
          h('div', { class: 'small muted' }, it.description),
          lines.length ? h('div', { class: 'small shop-perks' }, lines.join(' · ')) : null),
        owned
          ? h('span', { class: 'muted small' }, 'Ya la tienes')
          : h('button', { class: 'btn small', disabled: game.s.coins < price, onclick: () => {
            if (!pay(price)) return;
            game.give(s.item);
            toast(it.name, { label: 'Compras' });
            if (relic && game.relics().length < RELIC_SLOTS) { game.toggleRelic(s.item); toast(`${it.name}: puesta`, { label: 'Reliquia' }); }
            render();
          } }, `${price} ${coin}`));
    }));
    const upgradeList = () => h('div', { class: 'shop-list' }, ...(shop.upgrades ?? []).map((uid) => {
      const u = upgradeById.get(uid)!, lv = game.upgrade(uid), maxed = lv >= u.max, cost = upgradeCost(u, lv);
      return h('div', { class: 'shop-row' },
        h('div', { class: 'shop-pips' }, ...Array.from({ length: u.max }, (_, i) => h('i', { class: i < lv ? 'on' : '' }))),
        h('div', { class: 'shop-info' },
          h('b', null, u.name), h('span', { class: 'muted small' }, ` · nivel ${lv}/${u.max}`),
          h('div', { class: 'small muted' }, u.description),
          h('div', { class: 'small shop-perks' }, `Cada nivel: ${perkLines(u.stats, u.perks).join(' · ')}`)),
        maxed ? h('span', { class: 'muted small' }, 'Al máximo') : h('button', { class: 'btn small', disabled: game.s.coins < cost, onclick: () => {
          if (!pay(cost)) return;
          game.s.upgrades ??= {};
          game.s.upgrades[uid] = lv + 1;
          toast(`${u.name}: nivel ${lv + 1}`, { label: 'Mejora' });
          render();
        } }, `${cost} ${coin}`));
    }));
    const el = mount(h('div', { class: 'modal' }, h('div', { class: 'panel shop' }, head, body)));
    window.addEventListener('keydown', onKey, true);
    render();
  });
}
