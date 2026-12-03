// Textos de los efectos de reliquias y mejoras (iguales en la tienda, el inventario y la Enciclopedia).
import type { RelicPerks, Stats } from '../data/types';

const pct = (v: number) => `${Math.round(v * 100)} %`;

const PERK_TEXT: Record<keyof RelicPerks, (v: number) => string> = {
  crit: (v) => `+${pct(v)} de crítico`,
  lifesteal: (v) => `Recuperas el ${pct(v)} del daño que haces`,
  thorns: (v) => `Devuelves el ${pct(v)} del daño que recibes`,
  dashNova: (v) => `Al esquivar cerca de enemigos, una onda (poder ${v})`,
  killHeal: (v) => `+${v} de vida al vencer a un enemigo`,
  bossDmg: (v) => `+${pct(v)} de daño a jefes`,
  lowHp: (v) => `+${pct(v)} de daño con poca vida`,
  energy: (v) => `Concentración +${pct(v)} más rápido`,
  ult: (v) => `La Definitiva carga +${pct(v)} más rápido`,
  coins: (v) => `+${pct(v)} de monedas`,
  xp: (v) => `+${pct(v)} de EXP`,
  shield: (v) => `Bloquea ${v === 1 ? 'el primer golpe' : `los primeros ${v} golpes`} de cada zona`,
  guardBreak: (v) => `Rompe armaduras más rápido (+${v})`,
  allyPower: (v) => `Tu célebre es +${pct(v)} más fuerte`,
  sync: (v) => `La Sintonía se llena +${pct(v)} más rápido`,
};

const STAT_NAME: Record<keyof Stats, string> = { hp: 'vida', atk: 'ataque', def: 'defensa', spd: 'velocidad', energy: 'concentración', mov: 'movimiento' };

/** Líneas legibles de un bono de stats y unos efectos (multiplicados por `n`, para mejoras por nivel). */
export function perkLines(bonus?: Partial<Stats>, perks?: RelicPerks, n = 1): string[] {
  const out: string[] = [];
  for (const [k, v] of Object.entries(bonus ?? {})) if (v) out.push(`${v > 0 ? '+' : ''}${Math.round(v * n * 10) / 10} ${STAT_NAME[k as keyof Stats]}`);
  for (const [k, v] of Object.entries(perks ?? {})) if (v) out.push(PERK_TEXT[k as keyof RelicPerks]((v as number) * n));
  return out;
}
