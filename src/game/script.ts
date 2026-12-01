// Intérprete del guion: condiciones y acciones de los datos (charlas, cofres, victorias).
import type { Action, Condition, Talk } from '../data/types';
import { getItem, getUnit } from '../data/registry';
import { game } from './state';
import { toast } from '../ui/dom';

/** Lo que el guion necesita del mundo (exploración): pelear y cambiar de zona. */
export interface ScriptHost {
  combat(a: Extract<Action, { combat: string[] }>): Promise<'win' | 'lose'>;
  zone(id: string, at?: [number, number]): Promise<void>;
  /** Una ronda de retos; true si se aprobó. */
  retos(r: Extract<Action, { reto: unknown }>['reto']): Promise<boolean>;
}

export function check(c: Condition | undefined): boolean {
  if (!c) return true;
  if ('flag' in c) return game.flag(c.flag);
  if ('notFlag' in c) return !game.flag(c.notFlag);
  if ('hasItem' in c) return game.count(c.hasItem) >= (c.qty ?? 1);
  if ('recruited' in c) return !!game.member(c.recruited);
  if ('kills' in c) return (game.s.kills[c.kills] ?? 0) >= c.min;
  if ('flagsCount' in c) return c.flagsCount.filter((f) => game.flag(f)).length >= c.min;
  if ('all' in c) return c.all.every(check);
  if ('any' in c) return c.any.some(check);
  return !check(c.not);
}

/** La primera charla disponible (las que tienen `once` ya dicho se saltan). */
export function pickTalk(talks: Talk[]): Talk | undefined {
  return talks.find((t) => check(t.if) && !(t.once && game.flag(t.once)));
}

export async function run(actions: Action[] | undefined, host: ScriptHost): Promise<void> {
  for (const a of actions ?? []) {
    if ('give' in a) { game.give(a.give, a.qty ?? 1); toast(`${getItem(a.give).name}${(a.qty ?? 1) > 1 ? ` ×${a.qty}` : ''}`, { label: 'Obtienes' }); }
    else if ('take' in a) game.take(a.take, a.qty ?? 1);
    else if ('recruit' in a) game.recruit(a.recruit);
    else if ('learn' in a) { for (const m of game.activeMembers()) if (!m.learned.includes(a.learn)) m.learned.push(a.learn); }
    else if ('flag' in a) game.setFlag(a.flag);
    else if ('coins' in a) game.s.coins += a.coins;
    else if ('heal' in a) game.healAll();
    else if ('toast' in a) toast(a.toast);
    else if ('combat' in a) {
      const r = await host.combat(a);
      if (r === 'win') await run(a.onWin, host);
    } else if ('zone' in a) await host.zone(a.zone, a.at);
    else if ('reto' in a) {
      const ok = await host.retos(a.reto);
      await run(ok ? a.onPass : a.onFail, host);
    } else if ('codex' in a) game.discover(a.codex);
  }
  game.save();
}

/** Nombre de quien habla en un diálogo. */
export function speakerName(who: string): string {
  if (who === 'yo') return game.s.name;
  if (who === 'narrador') return '';
  return getUnit(who).name;
}
