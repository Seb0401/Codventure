// Punto de entrada: título → aventura en tiempo real (explorar y pelear en el mismo mapa). Un jugador, guardado local.
import './style.css';
import * as THREE from 'three';
import { Engine } from './engine/engine';
import { GameMap } from './world/map';
import { Adventure } from './action/adventure';
import { discoverHooks, game, newSave } from './game/state';
import { celebrityById, conceptById, getField, getMap, itemById, landmarkById, unitById } from './data/registry';
import { showDialogue } from './ui/dialog';
import { clearUi, h, toast } from './ui/dom';
import { newGameScreen, openMenu, titleScreen } from './ui/screens';
import { bossPicker, mapPicker, minigamePicker, setupBossTest } from './ui/pruebas';
import { careerById } from './data/carreras';
import { MODOS, getModo, type ModoId } from './data/modos';
import { openEncyclopedia } from './ui/encyclopedia';
import { playMinigame } from './ui/minijuegos';

const engine = new Engine(document.getElementById('app')!);
let adventure: Adventure | null = null;
const playClock = { t: performance.now() };

/** Colores de la interfaz según el campo actual (la base es pergamino; cada campo pone su acento). */
function applyFieldUi(fieldId: string) {
  const f = getField(fieldId);
  const root = document.documentElement.style;
  root.setProperty('--accent', f.ui.accent);
  root.setProperty('--accent-2', f.ui.accent2);
  root.setProperty('--font-field', f.ui.font ? `'${f.ui.font}', var(--font-title)` : 'var(--font-title)');
}

/** Cartel al descubrir algo nuevo para la Enciclopedia. */
discoverHooks.push((entry) => {
  const [kind, id] = entry.split(':');
  const name = kind === 'concepto' ? conceptById.get(id)?.name : kind === 'celebre' ? celebrityById.get(id)?.name
    : kind === 'reliquia' ? itemById.get(id)?.name : kind === 'lugar' ? landmarkById.get(id)?.name : kind === 'bestia' ? unitById.get(id)?.name : undefined;
  if (name) toast(name, { label: 'Enciclopedia', color: '#e8c070' });
});

function pauseFor(open: (done: () => void) => void) {
  adventure?.setBusy(true);
  open(() => adventure?.setBusy(false));
}

async function startWorld() {
  applyFieldUi(game.s.field);
  adventure = new Adventure(engine, {
    menu: () => pauseFor((done) => openMenu(() => void toTitle(), done)),
    encyclopedia: () => pauseFor((done) => openEncyclopedia(done)),
  });
  adventure.load(game.s.field, game.s.zone, game.s.pos);
  (globalThis as unknown as { codventure: Record<string, unknown> }).codventure.adventure = adventure;
  playClock.t = performance.now();
  if (!game.flag('intro_vista')) {
    game.setFlag('intro_vista');
    adventure.setBusy(true);
    await showDialogue(getModo(game.modo).intro);
    adventure.setBusy(false);
    await adventure.lesson('mover');
    game.save();
  }
}

async function toTitle() {
  adventure?.destroy();
  adventure = null;
  game.save();
  clearUi();
  applyFieldUi('programacion');
  // Fondo del título: el campus de la ULS, girando despacio
  const bg = new GameMap(getMap('programacion', 'campus'));
  engine.applyTheme(bg.def.theme);
  engine.scene.add(bg.group);
  engine.rig.focus(30, 36, true);
  engine.rig.distGoal = 30;
  const spin = engine.add((dt, t) => { engine.rig.yawGoal += dt * 0.08; bg.update(t); });
  let choice = await titleScreen();
  // Pruebas: se abren como página aparte (con un botón para volver al título)
  while (!choice.startsWith('nueva:') && !choice.startsWith('continuar:')) {
    if (choice === 'galeria') { location.search = '?galeria'; return; }
    if (choice === 'minijuegos') {
      const p = await minigamePicker();
      if (p) { location.search = `?minijuego=${p.tipo}&campo=${p.campo}${p.corto ? '&corto' : ''}`; return; }
    } else if (choice === 'mapas') {
      const p = await mapPicker();
      if (p) { location.search = `?prueba=${p.zona}&campo=${p.campo}`; return; }
    } else {
      const p = await bossPicker();
      if (p) { location.search = `?jefe=${p.jefe}&nivel=${p.nivel}`; return; }
    }
    choice = await titleScreen();
  }
  const [accion, modo] = choice.split(':') as ['nueva' | 'continuar', ModoId];
  if (accion === 'nueva') {
    const { name, career } = await newGameScreen(modo);
    game.wipe(modo);
    game.s = newSave(name, careerById.get(career)?.look ?? {}, career, modo);
    game.save();
  } else if (!game.load(modo)) {
    toast('No se pudo cargar la partida: empieza una nueva.');
    game.s = newSave('Estudiante', {}, 'software', modo);
  }
  spin();
  engine.scene.remove(bg.group);
  bg.dispose();
  // La cámara de la aventura: más cerca y más arriba, para ver bien alrededor
  engine.rig.distGoal = engine.rig.dist = 12;
  engine.rig.yawGoal = engine.rig.yaw = Math.PI / 4;
  engine.rig.pitch = 1.0;
  await startWorld();
}

// Tiempo jugado y guardado al cerrar
setInterval(() => { if (adventure) { const now = performance.now(); game.s.playMs += now - playClock.t; playClock.t = now; adventure.saveMember(); game.save(); } }, 10000);
window.addEventListener('beforeunload', () => { if (adventure) { adventure.saveMember(); game.save(); } });

// Acceso de depuración desde la consola del navegador
(globalThis as unknown as Record<string, unknown>).codventure = { game, engine, THREE };

// ?galeria abre la galería de modelos en vez del juego
// ?minijuego=duelo|reparar|pesca|terminal|vista|clase|estructura|automata|planificador|er|sql|capas|trayectoria|ecuacion|pico|circuito|relojes|lunas|agua|color (&rival=excel&corto&campo=git) prueba un minijuego suelto
const qs = new URLSearchParams(location.search);
const mj = qs.get('minijuego');
// Botón para volver al título desde las pruebas
const backToTitle = () => document.body.append(h('button', { class: 'btn small test-back', onclick: () => { location.search = ''; } }, '← Menú'));
if (qs.has('galeria')) void import('./gallery').then((m) => m.openGallery(engine));
else if (qs.has('jefe')) {
  // ?jefe=profe_ping&nivel=7 — pelea de prueba en una arena (no se guarda)
  setupBossTest(qs.get('jefe')!, Number(qs.get('nivel') ?? 5));
  engine.rig.distGoal = engine.rig.dist = 12; engine.rig.yawGoal = engine.rig.yaw = Math.PI / 4; engine.rig.pitch = 1.0;
  backToTitle();
  void startWorld();
} else if (qs.has('prueba')) {
  // ?prueba=zona&hora=noche&flags=clase_1,pc_vieja&en=x,z — partida temporal para probar (no se guarda)
  game.noSave = true;
  const campo = qs.get('campo') || 'programacion';
  game.s = newSave('Prueba', {}, 'software', MODOS.find((m) => m.fields.includes(campo))?.id ?? 'universidad');
  game.s.field = campo;
  game.s.zone = qs.get('prueba') || getField(game.s.field).maps[0].id;
  for (const f of (qs.get('flags') ?? 'intro_vista').split(',').filter(Boolean)) game.setFlag(f);
  game.setFlag('intro_vista');
  const hora = ['manana', 'mediodia', 'tarde', 'noche'].indexOf(qs.get('hora') ?? 'manana');
  game.s.clock = { day: 1, t: qs.has('t') ? Number(qs.get('t')) : Math.max(0, hora) * 300 + 10, done: [] };
  const en = qs.get('en')?.split(',').map(Number);
  if (en?.length === 2) game.s.pos = [en[0], en[1]];
  else game.s.pos = [...getMap(game.s.field, game.s.zone).spawn];
  engine.rig.distGoal = engine.rig.dist = 12; engine.rig.yawGoal = engine.rig.yaw = Math.PI / 4; engine.rig.pitch = 1.0;
  backToTitle();
  void startWorld();
} else if (mj === 'duelo' || mj === 'reparar' || mj === 'pesca' || mj === 'terminal' || mj === 'vista' || mj === 'clase' || mj === 'estructura' || mj === 'automata' || mj === 'planificador' || mj === 'er' || mj === 'sql' || mj === 'capas' || mj === 'trayectoria' || mj === 'ecuacion' || mj === 'pico' || mj === 'circuito' || mj === 'relojes' || mj === 'lunas' || mj === 'agua' || mj === 'color' || mj === 'herencia' || mj === 'perspectiva' || mj === 'quipu' || mj === 'fresco' || mj === 'seked' || mj === 'tipos' || mj === 'calendario' || mj === 'tributo' || mj === 'cultivo' || mj === 'compas' || mj === 'reparto' || mj === 'verso' || mj === 'acorde' || mj === 'corte' || mj === 'recua' || mj === 'simetria' || mj === 'navegacion' || mj === 'astrolabio' || mj === 'maquina' || mj === 'aedo' || mj === 'regla' || mj === 'clinica' || mj === 'dialogo') {
  if (qs.has('campo')) game.s.field = qs.get('campo')!;
  // &demo: aprieta Enter en la portada (para capturas sin manos); &nivel=3 deja salir retos de hasta ese nivel
  if (qs.has('demo')) setTimeout(() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })), 600);
  backToTitle();
  void (async () => {
    for (;;) await playMinigame({ tipo: mj, rival: qs.get('rival') ?? undefined, skill: Number(qs.get('skill') ?? 0.5), ...(qs.has('nivel') ? { level: Number(qs.get('nivel')) as 1 | 2 | 3 } : {}) }, { short: qs.has('corto') });
  })();
} else void toTitle();
