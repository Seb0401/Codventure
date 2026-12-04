// Galería de modelos (?galeria): todos los personajes, monstruos, jefes, objetos y piezas del escenario del juego,
// para mirarlos de cerca, girarlos, verlos caminar y compararlos. Sale sola de los datos: cada modelo nuevo aparece
// sin tocar nada aquí. Sirve para revisar los diseños y pedir cambios con el id exacto.
import * as THREE from 'three';
import type { Engine } from './engine/engine';
import { FIELDS, getField } from './data/registry';
import { ENEMY_KINDS, FORMS } from './data/forms';
import type { ModelSpec, UnitDef } from './data/types';
import { animateCharacter, buildBeacon, buildBoard, buildChest, buildCharacter, buildCollectible, buildSign } from './world/models';
import { animatePortal, buildEpicPortal } from './world/portal';
import { buildPainting } from './world/cave';
import { buildStructure } from './world/structures';
import type { StructureDef } from './data/types';
import { caveRock, glassTower, house, leafy, pine, ruin, torch, type PropModel } from './world/voxprops';
import { h, mount, toast } from './ui/dom';
import { snapshot } from './ui/portrait';
import { RARITIES } from './data/classes';
import { AREAS, areaById, roleById } from './data/celebres/areas';

// ----- Aprobaciones: en desarrollo se guardan en docs/aprobaciones.json (vite.config.ts); si no, en el navegador -----
type Aprob = { estado: 'aprobado' | 'cambiar'; nota?: string; nombre: string; fecha: string };
const AKEY = 'codventure.aprobaciones';
let aprob: Record<string, Aprob> = {};
async function loadAprob() {
  try { const r = await fetch('/__aprobaciones'); if (r.ok && (r.headers.get('content-type') ?? '').includes('json')) { aprob = await r.json(); return; } } catch { /* sin servidor */ }
  try { aprob = JSON.parse(localStorage.getItem(AKEY) ?? '{}'); } catch { aprob = {}; }
}
async function saveAprob() {
  try { localStorage.setItem(AKEY, JSON.stringify(aprob)); } catch { /* sin almacenamiento */ }
  try { await fetch('/__aprobaciones', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(aprob) }); } catch { /* solo local */ }
}

type Cat = 'personajes' | 'celebres' | 'enemigos' | 'jefes' | 'objetos' | 'escenario';
/** Forma de un personaje: normal, su eco corrompido o cada fase de un jefe (lo que se ve al pelear). */
interface Form { name: string; text?: string; spec: ModelSpec }
interface Entry { id: string; name: string; sub: string; cat: Cat; build: () => THREE.Object3D; unit?: UnitDef; anim?: 'char' | 'portal'; forms?: Form[] }

const CATS: { id: Cat; name: string }[] = [
  { id: 'personajes', name: 'Personajes' },
  { id: 'celebres', name: 'Célebres' },
  { id: 'enemigos', name: 'Monstruos' },
  { id: 'jefes', name: 'Jefes' },
  { id: 'objetos', name: 'Objetos' },
  { id: 'escenario', name: 'Escenario' },
];

const fromProp = (pm: PropModel) => { const g = new THREE.Group(); for (const m of pm.meshes) g.add(new THREE.Mesh(m.geometry, m.material)); return g; };

/** Las fases de un jefe, cada una sumada sobre la anterior (como en la pelea). */
function phaseForms(u: UnitDef, base: ModelSpec, prefix = ''): Form[] {
  const out: Form[] = [];
  let cur = base;
  (u.phases ?? []).forEach((ph, i) => {
    if (!ph.model) return;
    cur = { ...cur, ...ph.model };
    out.push({ name: `${prefix}Fase ${i + 2}: ${ph.name}`, text: ph.text, spec: cur });
  });
  return out;
}

function entries(): Entry[] {
  const out: Entry[] = [];
  const seen = new Set<string>();
  const variants = new Map<string, UnitDef[]>();
  for (const f of FIELDS) for (const u of f.units) if (u.variantOf) variants.set(u.variantOf, [...(variants.get(u.variantOf) ?? []), u]);
  for (const f of FIELDS) for (const u of f.units) {
    if (seen.has(u.id) || u.variantOf) continue;
    seen.add(u.id);
    const cat: Cat = u.celebre ? 'celebres' : u.boss ? 'jefes' : u.kind || u.xp ? 'enemigos' : 'personajes';
    const sub = u.celebre ? `${u.celebre.antagonist ? 'Antagonista' : RARITIES.find((r) => r.id === u.celebre!.rarity)?.name} · ${areaById.get(u.celebre.area)?.name} · ${roleById.get(u.celebre.role)?.name}` : `${u.title} · ${getField(u.field).name}`;
    const forms: Form[] = [{ name: u.celebre ? 'Normal' : 'Base', spec: u.model }, ...phaseForms(u, u.model)];
    for (const v of variants.get(u.id) ?? []) {
      const eco = v.id.startsWith('eco_');
      forms.push({ name: eco ? 'Eco corrompido' : v.name, text: eco ? 'Así lo enfrentas en su espejo (fase 1).' : v.title, spec: v.model });
      forms.push(...phaseForms(v, v.model, eco ? 'Eco · ' : `${v.name} · `));
    }
    out.push({ id: u.id, name: u.name, sub, cat, unit: u, anim: 'char', build: () => buildCharacter(u.model), forms: forms.length > 1 ? forms : undefined });
  }
  const obj = (id: string, name: string, sub: string, build: () => THREE.Object3D, anim?: Entry['anim']) => out.push({ id, name, sub, cat: 'objetos', build, anim });
  obj('cofre', 'Cofre', 'Madera', () => buildChest());
  obj('cofre_metal', 'Cofre', 'Metal', () => buildChest({ id: 'g_metal', model: 'arcon', body: '#7a8290', trim: '#4a5260', tier: 1 }));
  obj('cofre_oro', 'Cofre', 'Dorado', () => buildChest({ id: 'g_oro', model: 'cofre', body: '#c89a3a', trim: '#8a5a20', tier: 2 }));
  obj('reliquia', 'Urna', 'Reliquia', () => buildChest({ id: 'g_urna', model: 'urna', body: '#5a3a8a', trim: '#ffd23d', tier: 3 }));
  obj('gema', 'Coleccionable', 'Gema de secreto', () => buildCollectible('#5ec8ff'));
  for (const s of ['sign', 'altar', 'terminal', 'tower', 'grieta'] as const) obj(`sign_${s}`, 'Cartel', s, () => buildSign(s));
  obj('pizarra', 'Pizarra', 'Tablón', () => buildBoard());
  obj('faro', 'Faro', 'Marcador de misión', () => buildBeacon());
  obj('portal', 'Portal épico', 'Abierto', () => buildEpicPortal('#d8703a', false), 'portal');
  obj('portal_arena', 'Portal épico', 'Hacia una arena', () => buildEpicPortal('#c23cff', false), 'portal');
  obj('portal_cerrado', 'Portal épico', 'Cerrado', () => buildEpicPortal('#5ec8ff', true), 'portal');
  obj('pintura', 'Pintura rupestre', 'Mezclada', () => buildPainting(0, false));
  obj('pintura_ok', 'Pintura rupestre', 'En orden', () => buildPainting(1, true));
  const esc = (id: string, name: string, sub: string, pm: () => PropModel) => out.push({ id, name, sub, cat: 'escenario', build: () => fromProp(pm()) });
  esc('pino', 'Pino', 'Árbol', () => pine('#3f8a4a', '#6a4a2a', 3));
  esc('arbol', 'Árbol frondoso', 'Árbol', () => leafy('#5fae4a', '#7a4f2a', 5));
  esc('casa', 'Casa', 'Edificio', () => house('#e8dcc0', '#b0452a', 2, 7, (f) => f > 0));
  esc('torre_vidrio', 'Torre de vidrio', 'Edificio', () => glassTower(4));
  esc('ruina', 'Ruina', 'Edificio', () => ruin('#c8b89a', 4));
  esc('roca_cueva', 'Roca de cueva', 'Muro', () => caveRock('#4e4870', 2, 9, 'wall'));
  esc('estalagmita', 'Estalagmita', 'Pilar', () => caveRock('#4e4870', 1.5, 4, 'pillar'));
  esc('antorcha', 'Antorcha', 'Luz', () => torch());
  // Construcciones a mano (world/structures.ts): edificios de la ULS y muebles
  const st = (kind: string, name: string, sub: string, extra: Partial<StructureDef> = {}) =>
    out.push({ id: `st_${kind}`, name, sub, cat: 'escenario', build: () => {
      // Centrada en el origen (las construcciones nacen en su esquina)
      const g = buildStructure({ kind, x: 0, z: 0, ...extra })!;
      const c = new THREE.Box3().setFromObject(g).getCenter(new THREE.Vector3());
      g.position.set(-c.x, 0, -c.z);
      const w = new THREE.Group();
      w.add(g);
      return w;
    } });
  st('principal', 'Pabellón principal', 'ULS · 4 pisos', { w: 36, d: 10, h: 4, stairs: [31, 3, 3, 4] });
  st('aulas', 'Pabellón de aulas', 'ULS · 4 pisos', { w: 19, d: 20, h: 4, stairs: [14, 3, 3, 4] });
  st('atrio', 'Atrio de ingreso', 'ULS', { w: 13, d: 11 });
  st('admin', 'Oficinas', 'ULS', { w: 8, d: 9 });
  st('capilla', 'Capilla', 'ULS', { w: 14, d: 8 });
  st('muro', 'Muro con enredaderas', 'ULS', { d: 10 });
  st('letrero', 'Letrero', 'ULS', { w: 12 });
  st('anillo', 'Escultura del anillo', 'ULS');
  st('jardinera', 'Jardinera', 'Mueble', { w: 3 });
  st('mesa_cafe', 'Mesa del café', 'Mueble');
  st('pingpong', 'Ping pong', 'Mueble', { w: 2 });
  st('mostrador', 'Barra del café', 'Mueble', { w: 3 });
  st('estante', 'Estante', 'Mueble', { w: 2 });
  st('mesa', 'Mesa de estudio', 'Mueble', { w: 2 });
  st('pupitre', 'Pupitre', 'Mueble');
  st('pc', 'Computadora', 'Mueble');
  st('pc_vieja', 'Computadora vieja', 'Mueble');
  st('pizarra', 'Pizarra', 'Mueble', { w: 4 });
  st('banca', 'Banca', 'Mueble', { w: 2 });
  return out;
}

/** Botones de aprobación de un modelo: Aprobar / Cambiar (con nota) / Quitar marca. */
function aprobRow(e: Entry, onChange: () => void): HTMLElement {
  const cur = aprob[e.id];
  const row = h('div', { class: 'aprob-row' });
  const set = (estado: Aprob['estado'] | null, nota?: string) => {
    if (estado) aprob[e.id] = { estado, nota, nombre: e.name, fecha: new Date().toISOString().slice(0, 10) };
    else delete aprob[e.id];
    void saveAprob();
    row.replaceWith(aprobRow(e, onChange));
    onChange();
    toast(estado === 'aprobado' ? `Aprobado: ${e.name}` : estado === 'cambiar' ? `Por cambiar: ${e.name}` : `Sin marca: ${e.name}`);
  };
  row.append(
    h('button', { class: `btn small ok ${cur?.estado === 'aprobado' ? 'sel' : ''}`, onclick: () => set(cur?.estado === 'aprobado' ? null : 'aprobado') }, '✓ Aprobar'),
    h('button', { class: `btn small ch ${cur?.estado === 'cambiar' ? 'sel' : ''}`, onclick: () => {
      const nota = prompt(`¿Qué cambiarías de ${e.name}?`, cur?.nota ?? '');
      if (nota !== null) set('cambiar', nota.trim() || undefined);
    } }, '✎ Cambiar'),
  );
  if (cur?.nota) row.append(h('div', { class: 'aprob-nota small' }, `«${cur.nota}»`));
  return row;
}

export function openGallery(engine: Engine) {
  const all = entries();
  // Se abre en Célebres (los jefes importantes) y recuerda dónde quedaste
  const last = (() => { try { return JSON.parse(localStorage.getItem('codventure.galeria') ?? '{}') as { cat?: Cat; id?: string }; } catch { return {}; } })();
  // Enlaces directos: ?galeria&id=c_newton&forma=3 (o &vitrina=celebres)
  const qs = new URLSearchParams(location.search);
  const linked = all.find((e) => e.id === qs.get('id') || e.id === `c_${qs.get('id')}`);
  let cat: Cat = linked?.cat ?? last.cat ?? 'celebres';
  let sel: Entry = linked ?? all.find((e) => e.id === last.id) ?? all.find((e) => e.cat === cat) ?? all[0];
  let compare = false, walk = false, spin = !qs.has('quieto'), outline = true, dark = false, allForms = qs.has('formas'), form = Math.max(0, Number(qs.get('forma') ?? 1) - 1);
  let fArea = '', fRarity = '';
  const remember = () => { try { localStorage.setItem('codventure.galeria', JSON.stringify({ cat, id: sel.id })); } catch { /* sin almacenamiento */ } };
  const stage = new THREE.Group();
  engine.scene.add(stage);
  // Piso y luces neutras
  const floor = new THREE.Mesh(new THREE.CircleGeometry(80, 64), new THREE.MeshStandardMaterial({ color: '#d8d0c0', roughness: 1 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  engine.scene.add(floor);
  const grid = new THREE.GridHelper(40, 40, '#b0a690', '#c4bba8');
  grid.position.y = 0.002;
  engine.scene.add(grid);
  const setBg = () => {
    engine.scene.background = new THREE.Color(dark ? '#1c1826' : '#efe8da');
    engine.scene.fog = new THREE.Fog(dark ? '#1c1826' : '#efe8da', 18, 40);
    (floor.material as THREE.MeshStandardMaterial).color.set(dark ? '#2e2a3a' : '#d8d0c0');
    engine.hemi.color.set('#ffffff');
    engine.hemi.groundColor.set(dark ? '#3a3448' : '#8a8270');
    engine.hemi.intensity = dark ? 0.9 : 1.2;
  };
  setBg();
  engine.rig.yawGoal = engine.rig.yaw = 0.5;
  engine.rig.pitch = 0.55;

  let shown: { e: Entry; obj: THREE.Object3D }[] = [];
  const applyOutline = () => stage.traverse((o) => { if (o.name === 'outline') o.visible = outline; });
  const frame = () => {
    const box = new THREE.Box3().setFromObject(stage);
    const size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    const cam = engine.camera, tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const side = window.innerWidth > 700 ? 290 : 0;
    const freeW = (window.innerWidth - side) / window.innerWidth;
    // Que entre a lo ancho (sin el panel) y a lo alto, con aire
    const dist = Math.max((size.x * 1.02) / (2 * tan * cam.aspect * freeW), (size.y * 1.6) / (2 * tan), 2.6);
    if (compare) engine.rig.yawGoal = 0;
    const shift = (dist * tan * cam.aspect) * (side / window.innerWidth);
    engine.rig.focus(c.x - shift * Math.cos(engine.rig.yawGoal), c.z + shift * Math.sin(engine.rig.yawGoal), false, Math.max(0.3, size.y * 0.45));
    engine.rig.distGoal = Math.min(dist + size.z * 0.5, 90);
    // Los edificios grandes necesitan ver más lejos
    const far = Math.max(40, engine.rig.distGoal * 2.2);
    engine.scene.fog = new THREE.Fog(dark ? '#1c1826' : '#efe8da', far * 0.5, far);
  };
  const show = () => {
    stage.clear();
    const forms = sel.forms ?? [];
    if (form >= forms.length) form = 0;
    const list: { e: Entry; build: () => THREE.Object3D }[] = compare ? visible().map((e) => ({ e, build: e.build }))
      : allForms && forms.length ? forms.map((f) => ({ e: sel, build: () => buildCharacter(f.spec) }))
      : [{ e: sel, build: forms.length ? () => buildCharacter(forms[form].spec) : sel.build }];
    let x = 0;
    shown = list.map(({ e, build }) => {
      const obj = build();
      const b = new THREE.Box3().setFromObject(obj);
      const w = Math.max(0.8, b.max.x - b.min.x);
      obj.position.x = x + w / 2;
      x += w + 0.6;
      obj.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && m.name !== 'outline') m.castShadow = true; });
      stage.add(obj);
      return { e, obj };
    });
    for (const s of shown) s.obj.position.x -= x / 2 - 0.3;
    applyOutline();
    frame();
    renderInfo();
    renderForms();
    renderList();
    remember();
  };

  // ----- Interfaz -----
  const tabs = h('div', { class: 'gal-tabs' });
  const search = h('input', { class: 'gal-search', placeholder: 'Buscar por nombre o id…  ( / )' }) as HTMLInputElement;
  const filters = h('div', { class: 'gal-filters' });
  const list = h('div', { class: 'gal-list' });
  const info = h('div', { class: 'gal-info' });
  const toggles = h('div', { class: 'gal-toggles' });
  const formsBar = h('div', { class: 'gal-forms' });
  const side = h('div', { class: 'gal-side' });
  search.addEventListener('input', () => renderList());

  /** Lo que se ve en la lista con la búsqueda y los filtros puestos. */
  const visible = () => {
    const q = search.value.trim().toLowerCase();
    return all.filter((e) => e.cat === cat && (!q || `${e.name} ${e.id} ${e.sub}`.toLowerCase().includes(q))
      && (!fArea || e.unit?.celebre?.area === fArea)
      && (!fRarity || (fRarity === 'fases' ? (e.forms?.length ?? 0) > 2
        : fRarity === 'antagonista' ? !!e.unit?.celebre?.antagonist
        : !e.unit?.celebre?.antagonist && e.unit?.celebre?.rarity === fRarity)));
  };
  const pick = (e: Entry) => { sel = e; form = 0; compare = false; renderToggles(); show(); };
  const step = (d: number) => {
    const v = visible();
    if (!v.length) return;
    const i = v.indexOf(sel);
    pick(v[(i + d + v.length) % v.length]);
    list.querySelector('.gal-item.sel')?.scrollIntoView({ block: 'nearest' });
  };

  const renderTabs = () => tabs.replaceChildren(...CATS.map((c) => {
    const n = all.filter((e) => e.cat === c.id).length;
    return h('button', { class: `btn small ${c.id === cat ? 'sel' : ''}`, onclick: () => { cat = c.id; fArea = fRarity = ''; sel = all.find((e) => e.cat === cat) ?? sel; form = 0; renderTabs(); renderFilters(); show(); } }, `${c.name} (${n})`);
  }));
  const renderFilters = () => {
    if (cat !== 'celebres') { filters.replaceChildren(); return; }
    const chip = (label: string, on: boolean, fn: () => void, color?: string) => h('button', { class: `chip-btn ${on ? 'sel' : ''}`, style: color ? { '--cc': color } : {}, onclick: () => { fn(); renderFilters(); renderList(); } }, label);
    filters.replaceChildren(
      h('div', { class: 'gal-chips' }, chip('Todas', !fArea, () => { fArea = ''; }), ...AREAS.map((a) => chip(`${a.icon} ${a.name}`, fArea === a.id, () => { fArea = fArea === a.id ? '' : a.id; }, a.color))),
      h('div', { class: 'gal-chips' }, chip('Toda rareza', !fRarity, () => { fRarity = ''; }),
        ...['mito', 'legendario', 'epico', 'raro'].map((r) => chip(RARITIES.find((x) => x.id === r)?.name ?? r, fRarity === r, () => { fRarity = fRarity === r ? '' : r; }, RARITIES.find((x) => x.id === r)?.color)),
        chip('Antagonistas', fRarity === 'antagonista', () => { fRarity = fRarity === 'antagonista' ? '' : 'antagonista'; }),
        chip('Con fases', fRarity === 'fases', () => { fRarity = fRarity === 'fases' ? '' : 'fases'; })));
  };
  // Miniaturas: se sacan de a pocas para no trabar la lista
  let thumbJob = 0;
  const renderList = () => {
    const v = visible();
    const rows = v.map((e) => {
      const img = h('img', { class: 'gal-thumb', alt: '' }) as HTMLImageElement;
      const st = aprob[e.id]?.estado;
      const nForms = e.forms?.length ?? 0;
      return { e, img, el: h('button', { class: `gal-item ${e === sel ? 'sel' : ''} ${st ?? ''}`, onclick: () => pick(e) }, img,
        h('div', { class: 'gal-item-txt' }, h('b', null, e.name), h('small', null, e.sub)),
        nForms > 1 ? h('span', { class: 'gal-badge', title: 'Formas y fases' }, `${nForms}`) : null) };
    });
    list.replaceChildren(...(rows.length ? rows.map((r) => r.el) : [h('p', { class: 'muted small' }, 'Nada con ese filtro.')]));
    const my = ++thumbJob;
    let i = 0;
    const next = () => {
      if (my !== thumbJob) return;
      for (let k = 0; k < 3 && i < rows.length; k++, i++) rows[i].img.src = snapshot(rows[i].e.id, rows[i].e.build, 96);
      if (i < rows.length) requestAnimationFrame(next);
    };
    requestAnimationFrame(next);
  };
  const renderForms = () => {
    const forms = sel.forms ?? [];
    if (compare || forms.length < 2) { formsBar.replaceChildren(); formsBar.hidden = true; return; }
    formsBar.hidden = false;
    formsBar.replaceChildren(
      h('span', { class: 'gal-forms-label' }, 'Formas'),
      ...forms.map((f, i) => h('button', { class: `btn small ${!allForms && i === form ? 'sel' : ''}`, title: f.text ?? '', onclick: () => { form = i; allForms = false; show(); } }, `${i + 1}. ${f.name}`)),
      h('button', { class: `btn small ${allForms ? 'sel' : ''}`, onclick: () => { allForms = !allForms; show(); } }, 'Todas juntas'));
  };
  const renderInfo = () => {
    if (compare) { info.replaceChildren(h('b', null, `${CATS.find((c) => c.id === cat)!.name}: ${shown.length} lado a lado`), h('p', { class: 'muted small' }, 'Sirve para comparar tamaños y siluetas.')); return; }
    const u = sel.unit, f = sel.forms?.[form];
    const rows: (HTMLElement | null)[] = [h('div', { class: 'gal-name' }, sel.name), h('div', { class: 'muted small' }, sel.sub), h('code', { class: 'gal-id' }, sel.id)];
    if (f && !allForms && form > 0) rows.push(h('p', null, h('b', null, f.name), f.text ? ` · ${f.text}` : ''));
    rows.push(aprobRow(sel, () => { renderInfo(); renderList(); }));
    if (u?.celebre) {
      const c = u.celebre, a = areaById.get(c.area)!, ro = roleById.get(c.role)!;
      rows.push(h('p', null, h('b', null, c.antagonist ? 'Antagonista histórico' : RARITIES.find((r) => r.id === c.rarity)?.name ?? ''), ` · ${a.icon} ${a.name} · ${ro.icon} ${ro.name} · ${c.years}`));
    }
    if (u) {
      if (u.kind) rows.push(h('p', null, h('b', null, ENEMY_KINDS[u.kind].name), ` · ${ENEMY_KINDS[u.kind].tip}`));
      if (u.guard) rows.push(h('p', null, h('b', null, 'Guardia: '), `${u.guard.points} golpes de ${u.guard.breakBy.map((fm) => FORMS[fm].name.toLowerCase()).join(' o ')}`));
      rows.push(h('details', { class: 'gal-more' }, h('summary', null, 'Biografía y diseño'), h('p', { class: 'gal-bio' }, u.bio),
        h('button', { class: 'btn small', onclick: (ev: Event) => { void navigator.clipboard?.writeText(JSON.stringify(f?.spec ?? u.model, null, 2)); (ev.target as HTMLElement).textContent = 'Copiado'; } }, 'Copiar diseño (ModelSpec)')));
    }
    info.replaceChildren(...rows.filter(Boolean) as HTMLElement[]);
  };
  const renderToggles = () => {
    const t = (label: string, on: boolean, fn: () => void, title = '') => h('button', { class: `btn small ${on ? 'sel' : ''}`, title, onclick: () => { fn(); renderToggles(); } }, label);
    toggles.replaceChildren(
      h('button', { class: 'btn small gal-menu', onclick: () => side.classList.toggle('open') }, '☰ Lista'),
      h('button', { class: 'btn small', title: 'Anterior (←)', onclick: () => step(-1) }, '◀'),
      h('button', { class: 'btn small', title: 'Siguiente (→)', onclick: () => step(1) }, '▶'),
      t('Girar', spin, () => { spin = !spin; }, 'Espacio'),
      t('Caminar', walk, () => { walk = !walk; }, 'C'),
      t('Contorno', outline, () => { outline = !outline; applyOutline(); }),
      t('Comparar', compare, () => { compare = !compare; show(); }, 'Todos los de la lista, lado a lado'),
      t('Fondo oscuro', dark, () => { dark = !dark; setBg(); }),
      h('button', { class: 'btn small vit-open', onclick: () => openVitrina() }, 'Vitrina'),
      h('a', { class: 'btn small', href: './' }, 'Volver al juego'),
    );
  };
  side.append(h('div', { class: 'gal-title' }, 'Galería de modelos'), tabs, search, filters, list,
    h('div', { class: 'muted small gal-keys' }, '← → cambiar · 1-9 formas · F todas las formas · Espacio girar · / buscar'));
  mount(h('div', { class: 'gallery' }, side, h('div', { class: 'gal-top' }, toggles), formsBar, info));
  window.addEventListener('keydown', (e) => {
    if (document.querySelector('.vitrina')) return;
    if (e.target instanceof HTMLInputElement) { if (e.key === 'Escape') (e.target as HTMLInputElement).blur(); return; }
    const forms = sel.forms ?? [];
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); step(1); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); step(-1); }
    else if (/^[1-9]$/.test(e.key) && +e.key <= forms.length) { form = +e.key - 1; allForms = false; show(); }
    else if (e.key.toLowerCase() === 'f' && forms.length > 1) { allForms = !allForms; show(); }
    else if (e.key === ' ') { e.preventDefault(); spin = !spin; renderToggles(); }
    else if (e.key.toLowerCase() === 'c') { walk = !walk; renderToggles(); }
    else if (e.key === '/') { e.preventDefault(); search.focus(); }
  });
  // ----- Vitrina: todos los modelos a la vez, en fotos, con aprobación -----
  const openVitrina = () => {
    let vcat: Cat | 'todos' = 'todos', vstate: 'todos' | 'pendiente' | 'aprobado' | 'cambiar' = 'todos';
    const grid = h('div', { class: 'vit-grid' });
    const head = h('div', { class: 'vit-head' });
    const close = () => { ov.remove(); };
    const count = () => ({ ok: all.filter((e) => aprob[e.id]?.estado === 'aprobado').length, ch: all.filter((e) => aprob[e.id]?.estado === 'cambiar').length });
    const renderHead = () => {
      const n = count();
      head.replaceChildren(
        h('b', null, 'Vitrina'), h('span', { class: 'muted small' }, ` ${all.length} modelos · ${n.ok} aprobados · ${n.ch} por cambiar · ${all.length - n.ok - n.ch} pendientes`),
        h('div', { class: 'vit-filters' },
          ...([['todos', 'Todos'], ...CATS.map((c) => [c.id, c.name])] as [Cat | 'todos', string][]).map(([id, name]) => h('button', { class: `btn small ${vcat === id ? 'sel' : ''}`, onclick: () => { vcat = id; renderHead(); renderGrid(); } }, name)),
          h('span', { class: 'vit-sep' }),
          ...([['todos', 'Todo'], ['pendiente', 'Pendientes'], ['aprobado', 'Aprobados'], ['cambiar', 'Por cambiar']] as const).map(([id, name]) => h('button', { class: `btn small ${vstate === id ? 'sel' : ''}`, onclick: () => { vstate = id; renderHead(); renderGrid(); } }, name))),
        h('button', { class: 'btn small', onclick: close }, 'Cerrar'));
    };
    let job = 0;
    const renderGrid = () => {
      const list = all.filter((e) => (vcat === 'todos' || e.cat === vcat) && (vstate === 'todos' || (vstate === 'pendiente' ? !aprob[e.id] : aprob[e.id]?.estado === vstate)));
      const cards = list.map((e) => {
        const img = h('img', { class: 'vit-img', alt: e.name }) as HTMLImageElement;
        const card = h('div', { class: `vit-card ${aprob[e.id]?.estado ?? 'pendiente'}` },
          h('button', { class: 'vit-pic', title: 'Ver en 3D', onclick: () => { sel = e; cat = e.cat; form = 0; compare = false; fArea = fRarity = ''; search.value = ''; close(); renderTabs(); renderFilters(); renderToggles(); show(); } }, img),
          h('b', null, e.name), h('small', { class: 'muted' }, e.sub), h('code', null, e.id),
          aprobRow(e, () => { card.className = `vit-card ${aprob[e.id]?.estado ?? 'pendiente'}`; renderHead(); }));
        return { e, img, card };
      });
      grid.replaceChildren(...cards.map((c) => c.card));
      // Las fotos se sacan de a pocas por cuadro (son muchas)
      const my = ++job;
      let i = 0;
      const step = () => {
        if (my !== job) return;
        for (let k = 0; k < 4 && i < cards.length; k++, i++) cards[i].img.src = snapshot(cards[i].e.id, cards[i].e.build);
        if (i < cards.length) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const ov = mount(h('div', { class: 'vitrina' }, head, grid));
    renderHead();
    renderGrid();
  };

  renderTabs();
  renderFilters();
  renderToggles();
  show();
  requestAnimationFrame(() => list.querySelector('.gal-item.sel')?.scrollIntoView({ block: 'center' }));
  const vq = qs.get('vitrina');
  if (vq !== null) { openVitrina(); if (vq) (document.querySelectorAll('.vit-filters .btn') as NodeListOf<HTMLButtonElement>).forEach((b) => { const n = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().slice(0, 4); if (n(b.textContent ?? '') === n(vq)) b.click(); }); }
  void loadAprob().then(() => renderInfo());

  engine.add((dt, t) => {
    for (const [i, s] of shown.entries()) {
      if (spin && !compare) s.obj.rotation.y += dt * 0.6;
      if (s.e.anim === 'char') animateCharacter(s.obj, t, walk ? 1 : 0, i * 0.7);
      if (s.e.anim === 'portal') animatePortal(s.obj, t);
    }
  });
}
