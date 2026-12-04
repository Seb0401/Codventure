// Balance del combate en tiempo real: un bot juega cada grupo de enemigos de los mapas muchas veces y se mide si
// gana, cuánto tarda y con cuánta vida queda. El bot se acerca, ataca en combo, juega las cartas de su mano, esquiva
// los avisos y resuelve los QTE con cierta probabilidad (`skill`): así se ve cómo le va a alguien que recién empieza
// y a alguien hábil.
// Uso: npm run simulate [-- veces [semilla]]
import { FIELDS } from '../src/data/registry';
import { Sim, type Intent } from '../src/action/sim';
import { statsAt } from '../src/game/state';
import type { EntityDef, MapDef } from '../src/data/types';
import { tileInfo } from '../src/world/map';
import { seedRng } from '../src/game/rng';

const RUNS = Number(process.argv[2]) || 150;
// Semilla fija por grupo (sale de su nombre): el mismo código da el mismo resultado, y agregar contenido nuevo no
// mueve los resultados de los grupos que ya estaban. Otra semilla: npm run simulate -- 150 <semilla>
const BASE = Number(process.argv[3]) || 20261203;
let a = BASE;
Math.random = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
function reseed(key: string) {
  let h = BASE;
  for (const ch of key) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  a = h;
  seedRng((h >>> 0) * 7 + 1);
}
const DT = 1 / 30;
const MAX_TIME = 180;

/** Mazo con el que el jugador llega a cada pelea según su nivel (cada carta dos veces, como el mazo automático). */
function kit(level: number): string[] {
  const cards = ['chispa', 'empujon', 'secuencia'];
  if (level >= 2) cards.push('idea_brillante');
  if (level >= 3) cards.push('repaso', 'si_entonces');
  return cards.flatMap((c) => [c, c]).slice(0, 10);
}

function bot(sim: Sim, skill: number, memo: { dodgeT: number; lx: number; lz: number; stuck: number; side: number }): Intent {
  const p = sim.player;
  const foes = sim.enemies();
  const target = foes.sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0];
  memo.dodgeT -= DT;
  // Esquivar: si un golpe enemigo está por caer y lo ve a tiempo
  const danger = sim.strikes.some((s) => s.team === 'enemy' && s.power > 0 && s.t < 0.25 && s.t > 0)
    || sim.projectiles.some((pr) => pr.team === 'enemy' && Math.hypot(pr.x - p.x, pr.z - p.z) < 1.6)
    || (sim.trace !== null && sim.trace.step >= sim.trace.def.tiles.length);
  if (danger && memo.dodgeT <= 0) {
    memo.dodgeT = 0.6;
    if (Math.random() < skill) {
      const away = target ? Math.atan2(p.x - target.x, p.z - target.z) + (Math.random() - 0.5) : Math.random() * 6;
      return { mx: Math.sin(away), mz: Math.cos(away), dash: true };
    }
  }
  if (!target) return { mx: 0, mz: 0 };
  const d = Math.hypot(target.x - p.x, target.z - p.z);
  const dir = Math.atan2(target.x - p.x, target.z - p.z);
  if (sim.ult >= 100) sim.ultimate(Math.random() < 0.7 ? 1.6 : 0.7);
  // Cartas: en qué hueco está cada una (y si se puede jugar)
  const slot = (id: string) => sim.hand.findIndex((c, i) => c === id && sim.canPlay(i));
  // Curarse con poca vida
  const heal = slot('repaso');
  if (heal >= 0 && p.hp < p.maxHp * 0.4) return { mx: 0, mz: 0, skill: heal };
  for (const id of ['si_entonces', 'idea_brillante', 'chispa']) {
    const k = slot(id);
    if (k >= 0 && d > 2 && d < 4.5) return { mx: 0, mz: 0, skill: k, aim: dir };
  }
  const push = slot('empujon');
  if (push >= 0 && foes.filter((f) => Math.hypot(f.x - p.x, f.z - p.z) < 1.9).length >= 2) return { mx: 0, mz: 0, skill: push };
  if (d > 1.3) {
    // Si no avanza (un árbol, el agua), rodea el obstáculo por un costado un rato
    memo.stuck = Math.hypot(p.x - memo.lx, p.z - memo.lz) < 0.02 ? memo.stuck + DT : Math.max(0, memo.stuck - DT * 0.5);
    memo.lx = p.x; memo.lz = p.z;
    const a = memo.stuck > 0.3 ? dir + memo.side * 1.4 : dir;
    if (memo.stuck > 1.2) { memo.stuck = 0; memo.side *= -1; }
    return { mx: Math.sin(a), mz: Math.cos(a) };
  }
  const seq = slot('secuencia');
  if (seq >= 0 && Math.random() < 0.3) return { mx: 0, mz: 0, skill: seq, aim: dir };
  return { mx: 0, mz: 0, attack: true, aim: dir };
}

function fight(map: MapDef, e: Extract<EntityDef, { kind: 'enemy' }>, skill: number) {
  const walk = (x: number, z: number) => tileInfo(map.rows[z]?.[x] ?? 'x').walk;
  const sim = new Sim({ walkable: walk });
  const lv = e.boss ? e.level : e.level;
  const st = statsAt('yo', lv);
  // El jugador arranca a unas casillas del grupo
  let sx = e.x, sz = e.z + 4;
  for (const [dx, dz] of [[0, 4], [0, -4], [4, 0], [-4, 0], [3, 3], [-3, 3]]) if (walk(e.x + dx, e.z + dz)) { sx = e.x + dx; sz = e.z + dz; break; }
  sim.addPlayer('yo', sx, sz, { hp: st.hp, maxHp: st.hp, atk: st.atk, def: st.def, spd: st.spd, energy: st.energy, maxEnergy: st.energy, level: lv }, kit(lv));
  // Repartidos como en el mapa (cada uno en una casilla caminable cerca del centro del grupo)
  const spread = e.spread ?? 1;
  e.group.forEach((id, i) => {
    let x = e.x, z = e.z;
    for (let k = 0; k < 20 && i > 0; k++) { const tx = e.x + (Math.random() - 0.5) * spread * 2, tz = e.z + (Math.random() - 0.5) * spread * 2; if (walk(Math.round(tx), Math.round(tz))) { x = tx; z = tz; break; } }
    sim.addEnemy(id, x, z, e.level);
  });
  const memo = { dodgeT: 0, lx: 0, lz: 0, stuck: 0, side: 1 };
  let t = 0, hits = 0;
  while (t < MAX_TIME && !sim.player.dead && sim.enemies().length) {
    sim.step(DT, bot(sim, skill, memo));
    for (const ev of sim.drain()) {
      if (ev.type === 'damage' && ev.id === sim.player.id) hits++;
      // QTE de las cartas: el novato lo clava poco, el hábil casi siempre
      if (ev.type === 'qte') sim.resolveQte(Math.random() < 0.3 + skill * 0.6 ? 1 : Math.random() * 0.5);
      // El examen del jefe: acierta con la misma probabilidad que la habilidad del jugador
      if (ev.type === 'exam') {
        // Como en el juego: se repite hasta acertar (a la tercera, el escudo cae igual)
        let ok = false;
        for (let k = 0; k < 3 && !ok; k++) { ok = Math.random() < 0.5 + skill * 0.4; sim.examResult(ev.id, ok); }
        if (!ok) sim.examResult(ev.id, true);
      }
      // Minijuego en plena pelea: lo gana con la misma probabilidad que un examen
      if (ev.type === 'minigame') sim.minigameResult(ev.id, Math.random() < 0.45 + skill * 0.45);
    }
    t += DT;
  }
  return { win: !sim.player.dead && !sim.enemies().length, t, hp: sim.player.hp / sim.player.maxHp, hits, timeout: t >= MAX_TIME };
}

let bad = 0;
console.log(`Simulación en tiempo real: ${RUNS} peleas por grupo y por tipo de jugador\n`);
for (const f of FIELDS) for (const m of f.maps) for (const e of m.entities) {
  if (e.kind !== 'enemy') continue;
  console.log(`${f.id}/${m.id} · ${e.id} (nv ${e.level}${e.boss ? ', jefe' : ''}): ${e.group.join(', ')}`);
  for (const [who, skill] of [['novato', 0.25], ['hábil', 0.75]] as const) {
    let wins = 0, time = 0, hp = 0, hits = 0, timeouts = 0;
    reseed(`${f.id}/${m.id}/${e.id}/${who}`);
    for (let i = 0; i < RUNS; i++) {
      const r = fight(m, e, skill);
      if (r.win) { wins++; hp += r.hp; }
      time += r.t; hits += r.hits;
      if (r.timeout) timeouts++;
    }
    const wr = wins / RUNS, avgT = time / RUNS;
    // Esperado: el novato gana casi siempre las comunes y la mayoría de las veces al jefe; nada dura demasiado
    const [lo, maxT] = e.boss ? (who === 'novato' ? [0.5, 150] : [0.85, 120]) : (who === 'novato' ? [0.85, 60] : [0.93, 45]);
    // Se tolera que el bot se trabe alguna vez (un humano no se queda contra un árbol)
    const ok = wr >= lo - timeouts / RUNS && avgT <= maxT && timeouts <= RUNS * 0.05;
    if (!ok) bad++;
    console.log(`  ${ok ? '✓' : '✗'} ${who.padEnd(6)} victorias ${(wr * 100).toFixed(0).padStart(3)} % (mín. ${Math.round(lo * 100)} %) · ${avgT.toFixed(0)} s (máx. ${maxT}) · vida al ganar ${wins ? Math.round((hp / wins) * 100) : '-'} % · golpes recibidos ${(hits / RUNS).toFixed(1)}${timeouts ? ` · sin terminar ${timeouts}` : ''}`);
  }
}
if (bad) { console.log(`\n${bad} caso(s) fuera de rango.`); process.exit(1); }
console.log('\nTodo dentro de rango.');
