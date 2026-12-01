// Punto de entrada: título → exploración ↔ combate. Un solo jugador, guardado local.
import './style.css';
import * as THREE from 'three';
import { Engine } from './engine/engine';
import { Explore } from './world/explore';
import { GameMap } from './world/map';
import { planArena } from './world/arena';
import { CombatView } from './combat/view';
import { game, newSave } from './game/state';
import { getField, getMap } from './data/registry';
import type { Action, DialogueLine, EntityDef } from './data/types';
import { showDialogue } from './ui/dialog';
import { clearUi, toast } from './ui/dom';
import { newGameScreen, openMenu, titleScreen } from './ui/screens';

const engine = new Engine(document.getElementById('app')!);
let explore: Explore | null = null;
const playClock = { t: performance.now() };

/** Colores de la interfaz según el campo actual (la base es pergamino; cada campo pone su acento). */
function applyFieldUi(fieldId: string) {
  const f = getField(fieldId);
  const root = document.documentElement.style;
  root.setProperty('--accent', f.ui.accent);
  root.setProperty('--accent-2', f.ui.accent2);
  root.setProperty('--font-field', f.ui.font ? `'${f.ui.font}', var(--font-title)` : 'var(--font-title)');
}

/** Pelea contra un grupo: arma una arena con el suelo del lugar y vuelve a la exploración al terminar. */
async function fight(group: string[], level: number, opts: { boss?: boolean; intro?: DialogueLine[]; at?: [number, number] } = {}): Promise<'win' | 'lose'> {
  if (!explore) return 'lose';
  const src = explore.map;
  const pos = game.s.pos;
  const center = opts.at ?? pos;
  const size = opts.boss ? 'grande' : group.length <= 1 ? 'duelo' : 'normal';
  const plan = planArena(src, center, pos, size);
  explore.hide();
  const arena = new GameMap(plan.def);
  engine.scene.add(arena.group);
  const view = new CombatView(engine, arena, {
    group, level, boss: opts.boss, intro: opts.intro, field: game.s.field,
    center: plan.center, start: plan.start, zoneR: plan.r, props: plan.props,
  });
  const r = await view.run();
  engine.scene.remove(arena.group);
  arena.dispose();
  if (r.result === 'lose') {
    // Derrota: el grupo vuelve al punto de entrada y se recupera
    game.healAll();
    explore.load(game.s.field, game.s.zone);
    toast('El grupo se recupera en el punto de entrada.');
  } else explore.show();
  game.save();
  return r.result;
}

const host = {
  fight: (e: Extract<EntityDef, { kind: 'enemy' }>) => fight(e.group, e.level, { boss: e.boss, intro: e.intro, at: [e.x, e.z] }),
  combat: (a: Extract<Action, { combat: string[] }>) => fight(a.combat, a.level ?? 1, { boss: a.boss, intro: a.intro }),
  zone: async (id: string, at?: [number, number]) => { explore?.load(game.s.field, id, at); game.save(); },
  menu: () => openMenu(() => void toTitle()),
};

async function startWorld() {
  applyFieldUi(game.s.field);
  explore = new Explore(engine, host);
  explore.load(game.s.field, game.s.zone, game.s.pos);
  (globalThis as unknown as { codventure: Record<string, unknown> }).codventure.explore = explore;
  playClock.t = performance.now();
  if (!game.flag('intro_vista')) {
    game.setFlag('intro_vista');
    await showDialogue([
      { who: 'narrador', text: 'Despiertas entre estanterías que no terminan nunca. Huele a papel viejo y a tormenta.' },
      { who: 'narrador', text: 'Al fondo, alguien te espera junto a la puerta del atrio.' },
    ]);
    game.save();
  }
}

async function toTitle() {
  explore?.unload();
  explore = null;
  clearUi();
  applyFieldUi('archivo');
  // Fondo del título: el vestíbulo del Archivo, girando despacio
  const bg = new GameMap(getMap('archivo'));
  engine.applyTheme(bg.def.theme);
  engine.scene.add(bg.group);
  engine.rig.focus(11, 9, true);
  engine.rig.distGoal = 18;
  const spin = engine.add((dt, t) => { engine.rig.yawGoal += dt * 0.08; bg.update(t); });
  const choice = await titleScreen();
  if (choice === 'nueva') {
    const name = await newGameScreen();
    game.wipe();
    game.s = newSave(name);
    game.save();
  } else if (!game.load()) {
    toast('No se pudo cargar la partida: empieza una nueva.');
    game.s = newSave('Estudiante');
  }
  spin();
  engine.scene.remove(bg.group);
  bg.dispose();
  // La cámara vuelve a su vista de siempre (el título la dejó girada)
  engine.rig.distGoal = 13;
  engine.rig.yawGoal = engine.rig.yaw = Math.PI / 4;
  await startWorld();
}

// Tiempo jugado y guardado al cerrar
setInterval(() => { if (explore) { const now = performance.now(); game.s.playMs += now - playClock.t; playClock.t = now; } }, 10000);
window.addEventListener('beforeunload', () => { if (explore) game.save(); });

// Acceso de depuración desde la consola del navegador
(globalThis as unknown as Record<string, unknown>).codventure = { game, engine, THREE };

void toTitle();
