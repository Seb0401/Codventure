// Galería de modelos (?galeria): todos los personajes, monstruos, jefes, objetos y piezas del escenario del juego,
// para mirarlos de cerca, girarlos, verlos caminar y compararlos. Sale sola de los datos: cada modelo nuevo aparece
// sin tocar nada aquí. Sirve para revisar los diseños y pedir cambios con el id exacto.
import * as THREE from 'three';
import type { Engine } from './engine/engine';
import { FIELDS, getField } from './data/registry';
import { ENEMY_KINDS, FORMS } from './data/forms';
import type { UnitDef } from './data/types';
import { animateCharacter, buildBeacon, buildBoard, buildChest, buildCharacter, buildCollectible, buildSign } from './world/models';
import { animatePortal, buildEpicPortal } from './world/portal';
import { buildPainting } from './world/cave';
import { buildStructure } from './world/structures';
import type { StructureDef } from './data/types';
import { caveRock, glassTower, house, leafy, pine, ruin, torch, type PropModel } from './world/voxprops';
import { h, mount } from './ui/dom';

type Cat = 'personajes' | 'enemigos' | 'jefes' | 'objetos' | 'escenario';
interface Entry { id: string; name: string; sub: string; cat: Cat; build: () => THREE.Object3D; unit?: UnitDef; anim?: 'char' | 'portal' }

const CATS: { id: Cat; name: string }[] = [
  { id: 'personajes', name: 'Personajes' },
  { id: 'enemigos', name: 'Monstruos' },
  { id: 'jefes', name: 'Jefes' },
  { id: 'objetos', name: 'Objetos' },
  { id: 'escenario', name: 'Escenario' },
];

const fromProp = (pm: PropModel) => { const g = new THREE.Group(); for (const m of pm.meshes) g.add(new THREE.Mesh(m.geometry, m.material)); return g; };

function entries(): Entry[] {
  const out: Entry[] = [];
  const seen = new Set<string>();
  for (const f of FIELDS) for (const u of f.units) {
    if (seen.has(u.id)) continue;
    seen.add(u.id);
    const cat: Cat = u.boss ? 'jefes' : u.kind || u.xp ? 'enemigos' : 'personajes';
    out.push({ id: u.id, name: u.name, sub: `${u.title} · ${getField(u.field).name}`, cat, unit: u, anim: 'char', build: () => buildCharacter(u.model) });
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

export function openGallery(engine: Engine) {
  const all = entries();
  let cat: Cat = 'personajes';
  let sel: Entry = all.find((e) => e.cat === cat) ?? all[0];
  let compare = false, walk = false, spin = true, outline = true, dark = false;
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
    const list = compare ? all.filter((e) => e.cat === cat) : [sel];
    let x = 0;
    shown = list.map((e) => {
      const obj = e.build();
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
    renderList();
  };

  // ----- Interfaz -----
  const tabs = h('div', { class: 'gal-tabs' });
  const search = h('input', { class: 'gal-search', placeholder: 'Buscar…' }) as HTMLInputElement;
  const list = h('div', { class: 'gal-list' });
  const info = h('div', { class: 'gal-info' });
  const toggles = h('div', { class: 'gal-toggles' });
  search.addEventListener('input', () => renderList());

  const renderTabs = () => tabs.replaceChildren(...CATS.map((c) => {
    const n = all.filter((e) => e.cat === c.id).length;
    return h('button', { class: `btn small ${c.id === cat ? 'sel' : ''}`, onclick: () => { cat = c.id; sel = all.find((e) => e.cat === cat) ?? sel; renderTabs(); show(); } }, `${c.name} (${n})`);
  }));
  const renderList = () => {
    const q = search.value.trim().toLowerCase();
    list.replaceChildren(...all.filter((e) => e.cat === cat && (!q || `${e.name} ${e.id} ${e.sub}`.toLowerCase().includes(q))).map((e) =>
      h('button', { class: `gal-item ${e === sel ? 'sel' : ''}`, onclick: () => { sel = e; compare = false; renderToggles(); show(); } }, h('b', null, e.name), h('small', null, e.sub), h('code', null, e.id))));
  };
  const renderInfo = () => {
    if (compare) { info.replaceChildren(h('b', null, `${CATS.find((c) => c.id === cat)!.name}: ${shown.length} lado a lado`), h('p', { class: 'muted small' }, 'Sirve para comparar tamaños y siluetas.')); return; }
    const u = sel.unit;
    const rows: (HTMLElement | null)[] = [h('div', { class: 'gal-name' }, sel.name), h('div', { class: 'muted small' }, sel.sub), h('code', { class: 'gal-id' }, sel.id)];
    if (u) {
      if (u.kind) rows.push(h('p', null, h('b', null, ENEMY_KINDS[u.kind].name), ` · ${ENEMY_KINDS[u.kind].tip}`));
      if (u.guard) rows.push(h('p', null, h('b', null, 'Guardia: '), `${u.guard.points} golpes de ${u.guard.breakBy.map((f) => FORMS[f].name.toLowerCase()).join(' o ')}`));
      rows.push(h('p', { class: 'gal-bio' }, u.bio));
      rows.push(h('button', { class: 'btn small', onclick: (ev: Event) => { void navigator.clipboard?.writeText(JSON.stringify(u.model, null, 2)); (ev.target as HTMLElement).textContent = 'Copiado'; } }, 'Copiar diseño (ModelSpec)'));
    }
    info.replaceChildren(...rows.filter(Boolean) as HTMLElement[]);
  };
  const renderToggles = () => {
    const t = (label: string, on: boolean, fn: () => void) => h('button', { class: `btn small ${on ? 'sel' : ''}`, onclick: () => { fn(); renderToggles(); } }, label);
    toggles.replaceChildren(
      t('Girar', spin, () => { spin = !spin; }),
      t('Caminar', walk, () => { walk = !walk; }),
      t('Contorno', outline, () => { outline = !outline; applyOutline(); }),
      t('Comparar', compare, () => { compare = !compare; show(); }),
      t('Fondo oscuro', dark, () => { dark = !dark; setBg(); }),
      h('a', { class: 'btn small', href: './' }, 'Volver al juego'),
    );
  };
  mount(h('div', { class: 'gallery' },
    h('div', { class: 'gal-side' }, h('div', { class: 'gal-title' }, 'Galería de modelos'), tabs, search, list),
    h('div', { class: 'gal-top' }, toggles),
    info));
  renderTabs();
  renderToggles();
  show();

  engine.add((dt, t) => {
    for (const [i, s] of shown.entries()) {
      if (spin && !compare) s.obj.rotation.y += dt * 0.6;
      if (s.e.anim === 'char') animateCharacter(s.obj, t, walk ? 1 : 0, i * 0.7);
      if (s.e.anim === 'portal') animatePortal(s.obj, t);
    }
  });
}
