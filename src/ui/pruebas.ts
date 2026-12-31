// Herramientas de la etapa de pruebas, a mano desde el título: probar un minijuego suelto, aparecer en cualquier mapa
// y pelear contra cualquier jefe. Cada prueba se abre como página aparte (?minijuego, ?prueba, ?jefe) y no guarda.
import { h, mount } from './dom';
import { MINIGAME_NAMES } from './minijuegos';
import { FIELDS, abilityById, mapById, unitById } from '../data/registry';
import type { MapDef, MinigameKind } from '../data/types';
import { game, newSave, statsAt } from '../game/state';

const CAMPOS = () => FIELDS.filter((f) => !['comun'].includes(f.id));

/** Pantalla de elegir, con una lista que se filtra escribiendo. */
function pickerScreen<T>(title: string, items: { label: string; sub: string; value: T }[], extra?: HTMLElement): Promise<T | null> {
  return new Promise((res) => {
    const done = (v: T | null) => { el.remove(); res(v); };
    const list = h('div', { class: 'test-list' });
    const render = (q: string) => {
      const n = q.trim().toLowerCase();
      list.replaceChildren(...items.filter((it) => !n || `${it.label} ${it.sub}`.toLowerCase().includes(n)).slice(0, 200).map((it) =>
        h('button', { class: 'btn test-item', onclick: () => done(it.value) }, h('b', null, it.label), h('small', { class: 'muted' }, it.sub))));
    };
    const search = h('input', { class: 'test-search', placeholder: 'Buscar…', oninput: (e: Event) => render((e.target as HTMLInputElement).value) }) as HTMLInputElement;
    render('');
    const el = mount(h('div', { class: 'title-screen' },
      h('h2', null, title), search, extra ?? null, list,
      h('div', { class: 'menu-col' }, h('button', { class: 'btn', onclick: () => done(null) }, 'Volver')),
    ));
    setTimeout(() => search.focus(), 50);
  });
}

/** Prueba de minijuegos: cuál, de qué campo y si en versión corta. null = volver al título. */
export function minigamePicker(): Promise<{ tipo: MinigameKind; campo: string; corto: boolean } | null> {
  // El campo que mejor le queda a cada uno (sus retos están ahí)
  const CAMPO: Partial<Record<MinigameKind, string>> = { terminal: 'git', vista: 'web', clase: 'java', trayectoria: 'ciencia', ecuacion: 'ciencia', pico: 'ciencia', circuito: 'ciencia', relojes: 'ciencia', lunas: 'ciencia', agua: 'ciencia', color: 'arte', herencia: 'ciencia', perspectiva: 'arte', quipu: 'historia', fresco: 'arte', seked: 'historia', tipos: 'historia', calendario: 'historia', tributo: 'historia', cultivo: 'ciencia', compas: 'arte', reparto: 'arte', verso: 'arte', acorde: 'arte', corte: 'ciencia', recua: 'historia', simetria: 'arte', navegacion: 'historia', astrolabio: 'ciencia', maquina: 'computacion', aedo: 'literatura', regla: 'matematicas', clinica: 'medicina', dialogo: 'filosofia' };
  const campos = CAMPOS().filter((f) => !['archivo', 'prologo'].includes(f.id));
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

/** Cualquier mapa de cualquier campo. */
export function mapPicker(): Promise<{ campo: string; zona: string } | null> {
  const items = CAMPOS().flatMap((f) => f.maps.map((m) => ({ label: m.name, sub: `${f.name} · ${m.id}`, value: { campo: f.id, zona: m.id } })));
  return pickerScreen('Ir a un mapa', items);
}

/** El nivel al que aparece cada jefe en los mapas (si no aparece en ninguno, 5). */
function bossLevels(): Map<string, number> {
  const out = new Map<string, number>();
  for (const f of FIELDS) for (const m of f.maps) for (const e of m.entities) {
    if (e.kind === 'enemy' && e.boss) for (const id of e.group) if (!out.has(id)) out.set(id, e.level);
  }
  return out;
}

/** Cualquier jefe (profes, célebres y sus ecos, jefes del prólogo y del Archivo), con nivel ajustable. */
export function bossPicker(): Promise<{ jefe: string; nivel: number } | null> {
  const levels = bossLevels();
  let nivel = 0;
  const bosses = [...unitById.values()].filter((u) => u.boss).sort((a, b) => (levels.get(a.id) ?? 5) - (levels.get(b.id) ?? 5));
  const sel = h('select', { class: 'mg-picker-field', onchange: (e: Event) => { nivel = Number((e.target as HTMLSelectElement).value); } },
    h('option', { value: '0' }, 'El de su mapa'), ...Array.from({ length: 12 }, (_, i) => h('option', { value: String(i + 1) }, `Nivel ${i + 1}`)));
  const items = bosses.map((u) => ({ label: u.name, sub: `${u.title ?? ''} · nv ${levels.get(u.id) ?? 5}`, value: u.id }));
  return pickerScreen('Pelear con un jefe', items, h('div', { class: 'mg-picker-row' }, h('label', null, 'Nivel (tuyo y del jefe) ', sel)))
    .then((id) => id ? { jefe: id, nivel: nivel || levels.get(id) || 5 } : null);
}

// ----- La arena de pruebas: un salón redondo con el jefe al norte -----
const ARENA_ROWS = (() => {
  const N = 19, rows: string[] = [];
  for (let z = 0; z < N; z++) {
    let r = '';
    for (let x = 0; x < N; x++) { const d = Math.hypot(x - 9, z - 9); r += d <= 7.6 ? 'f' : d <= 8.6 ? '#' : '.'; }
    rows.push(r);
  }
  return rows;
})();

/** Arma la partida de prueba contra un jefe: registra la arena y deja al protagonista al nivel pedido. */
export function setupBossTest(jefe: string, nivel: number): { campo: string; zona: string } {
  const arena: MapDef = {
    id: 'prueba_jefe', name: `Prueba: ${unitById.get(jefe)?.name ?? jefe}`, music: 'combate', rows: ARENA_ROWS, spawn: [9, 15],
    theme: {
      sky: '#20242c', fog: '#262a34', fogDensity: 0.02, ambient: '#7a7a8a', sun: '#f0f0ff',
      tiles: { f: '#4a4e5a', '#': '#8a8ea0', '.': '#16181e' },
      props: { building: '#5a5e6a', roof: '#3a3e4a', tree: '#3a3e4a', trunk: '#2a2a2a', rock: '#8a8ea0' },
    },
    places: [{ id: 'prueba', name: 'Arena de pruebas', text: 'Aquí no se guarda nada.', x: 9, z: 9, r: 8 }],
    entities: [{ kind: 'enemy', id: 'jefe_prueba', x: 9, z: 5, group: [jefe], level: nivel, boss: true }],
  };
  const archivo = FIELDS.find((f) => f.id === 'archivo')!;
  if (!archivo.maps.some((m) => m.id === arena.id)) archivo.maps.push(arena);
  mapById.set(`archivo/${arena.id}`, arena);
  game.noSave = true;
  game.s = newSave('Prueba');
  const yo = game.s.members[0];
  const st = statsAt('yo', nivel);
  Object.assign(yo, { level: nivel, hp: st.hp, energy: st.energy });
  // Las cartas que tendría a ese nivel (como en simulate), y todo lo del tutorial ya visto
  yo.learned = ['chispa', 'empujon', 'secuencia', ...(nivel >= 2 ? ['idea_brillante'] : []), ...(nivel >= 3 ? ['repaso', 'si_entonces'] : [])].filter((id) => abilityById.has(id));
  for (const f of ['intro_vista', 'u_cartas', 'u_mazo', 'u_definitiva']) game.setFlag(f);
  game.s.field = 'archivo';
  game.s.zone = arena.id;
  game.s.pos = [...arena.spawn];
  return { campo: 'archivo', zona: arena.id };
}
