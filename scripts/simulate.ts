// Balance: juega cada pelea de los mapas muchas veces con la IA en los dos bandos y cuenta victorias, rondas y vida
// que queda. El grupo es el que tendría el jugador en ese punto (nivel de la pelea; reclutas que ya se pueden tener).
// No hay QTE: equivale al modo Automático (sin bonus ni castigo). Uso: npm run simulate [-- veces]
import { FIELDS, getUnit } from '../src/data/registry';
import { planFor } from '../src/combat/ai';
import { alive, concentrate, endPhase, makeEnemy, moveUnit, setupTerrain, startPhase, useAbility, activeUnit, buildQueue, type CombatState, type CUnit } from '../src/combat/rules';
import { statsAt } from '../src/game/state';
import type { PropKind } from '../src/combat/terrain';

const RUNS = Number(process.argv[2]) || 200;
const MAX_ROUNDS = 40;

function member(id: string, uid: number, level: number, x: number, z: number): CUnit {
  const d = getUnit(id);
  const st = statsAt(id, level);
  return {
    uid, defId: id, memberId: id, name: d.name, team: 'player', x, z,
    hp: st.hp, maxHp: st.hp, atk: st.atk, def: st.def, mov: st.mov, spd: st.spd, energy: st.energy, maxEnergy: st.energy,
    element: d.element, resist: d.resist ?? {}, basic: d.basic ?? 'golpe',
    abilities: [...d.abilities, ...(d.learns ?? []).filter((l) => l.level <= level).map((l) => l.ability)],
    cooldowns: {}, statuses: [], moved: false, acted: false, level, boss: false, xp: 0, coins: 0, drops: [],
  };
}

/** Objetos como los de la arena: algunos en espejo y un barril. */
function props(): { x: number; z: number; kind: PropKind }[] {
  const kinds: PropKind[] = ['barril', 'arbol', 'roca', 'cerca'];
  const out: { x: number; z: number; kind: PropKind }[] = [];
  let tries = 0;
  while (out.length < 6 && tries++ < 200) {
    const x = Math.floor(Math.random() * 11), z = 4 + Math.floor(Math.random() * 3);
    if (out.some((p) => Math.abs(p.x - x) <= 1 && Math.abs(p.z - z) <= 1)) continue;
    const kind = kinds[(out.length / 2) % kinds.length];
    out.push({ x, z, kind }, { x: 10 - x, z: 10 - z, kind });
  }
  return out;
}

function fight(party: [string, number][], foes: string[], level: number) {
  let uid = 1;
  const units: CUnit[] = party.map(([id, lv], i) => member(id, uid++, lv, 4 + i, 9));
  foes.forEach((id, i) => units.push(makeEnemy(id, uid++, 3 + i * 2, 1, level)));
  const s: CombatState = {
    units, zone: { x0: 0, z0: 0, x1: 10, z1: 10 },
    grid: { walkable: () => true, cost: () => 1, effect: () => null, blocksLine: () => false },
    round: 1, phase: 0, witnessed: new Set(),
  };
  setupTerrain(s, props());
  buildQueue(s);
  startPhase(s);
  let guard = 0;
  while (!s.over && s.round <= MAX_ROUNDS && guard++ < 5000) {
    const u = activeUnit(s);
    if (u && !u.acted) {
      const plan = planFor(s, u);
      if (plan.move) moveUnit(s, u, plan.move[0], plan.move[1]);
      if (plan.ability && plan.target) useAbility(s, u, plan.ability, plan.target[0], plan.target[1]);
      else if (plan.concentrate) concentrate(u);
    }
    if (!s.over) endPhase(s);
  }
  const mine = s.units.filter((u) => u.team === 'player');
  return {
    win: s.over === 'win', rounds: s.round,
    hpLeft: mine.reduce((a, u) => a + u.hp, 0) / mine.reduce((a, u) => a + u.maxHp, 0),
    downed: mine.filter((u) => u.hp <= 0).length,
    timeout: !s.over, alive: alive(s).length,
  };
}

let bad = 0;
console.log(`Simulación: ${RUNS} peleas por encuentro (IA contra IA, sin QTE)\n`);
for (const f of FIELDS) for (const m of f.maps) {
  // Reclutas disponibles: los que algún PNJ del mapa recluta (simplificación de la etapa 1)
  const recruits = m.entities.flatMap((e) => (e.kind === 'npc' ? e.talks.flatMap((t) => (t.actions ?? []).flatMap((a) => ('recruit' in a ? [a.recruit] : []))) : []));
  for (const e of m.entities) {
    if (e.kind !== 'enemy') continue;
    const lv = e.level;
    const party: [string, number][] = [['yo', lv], ...recruits.map((id) => [id, lv] as [string, number])];
    let wins = 0, rounds = 0, hp = 0, downed = 0, timeouts = 0;
    for (let i = 0; i < RUNS; i++) {
      const r = fight(party, e.group, lv);
      if (r.win) { wins++; hp += r.hpLeft; }
      rounds += r.rounds; downed += r.downed;
      if (r.timeout) timeouts++;
    }
    const wr = wins / RUNS;
    // Rango deseado: las peleas comunes casi siempre se ganan; los jefes, la mayoría de las veces pero con esfuerzo
    const [lo, hi] = e.boss ? [0.55, 0.95] : [0.85, 1];
    const ok = wr >= lo && wr <= hi && timeouts < RUNS * 0.05;
    if (!ok) bad++;
    console.log(`${ok ? '✓' : '✗'} ${f.id}/${m.id} · ${e.id} (nv ${lv}${e.boss ? ', jefe' : ''}) vs ${e.group.join(', ')} con ${party.map(([id]) => id).join(' + ')}`);
    console.log(`    victorias ${(wr * 100).toFixed(0)} % (esperado ${Math.round(lo * 100)}-${Math.round(hi * 100)} %) · rondas ${(rounds / RUNS).toFixed(1)} · vida al ganar ${wins ? ((hp / wins) * 100).toFixed(0) : '-'} % · caídos ${(downed / RUNS).toFixed(2)} · sin terminar ${timeouts}`);
  }
}
if (bad) { console.log(`\n${bad} encuentro(s) fuera de rango.`); process.exit(1); }
console.log('\nTodo dentro de rango.');
