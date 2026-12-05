// Invocaciones de los ecos: lo que su célebre descubrió o creó, enorme sobre la arena (un agujero negro, el Sol, la
// Luna que cae…). Cada una es un grupo de Three.js que se anima con tick(k, t): k va de 0 a 1 en toda la invocación y
// t son los segundos. Entran creciendo y se van achicando; el daño lo pone la simulación, esto es solo lo que se ve.
import * as THREE from 'three';
import type { InvocacionVisual } from '../data/types';

export interface Invocacion { obj: THREE.Group; tick: (k: number, t: number) => void }

const glow = (color: THREE.ColorRepresentation, opacity = 0.8) =>
  new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
const solid = (color: THREE.ColorRepresentation, emissive?: THREE.ColorRepresentation, ei = 0) =>
  new THREE.MeshStandardMaterial({ color, emissive: emissive ?? '#000000', emissiveIntensity: ei, flatShading: true, roughness: 0.7 });
const box = (w: number, h: number, d: number, m: THREE.Material) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
const ball = (r: number, m: THREE.Material, seg = 24) => new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)), m);

/** Entra creciendo (primer 12 %) y se va achicando (último 12 %). */
const pop = (k: number) => (k < 0.12 ? 1 - (1 - k / 0.12) ** 3 : k > 0.88 ? Math.max(0, (1 - k) / 0.12) : 1);

/** Nube de puntos que brillan (polvo, chispas, estrellas). */
function motes(n: number, color: string, size: number, spread: (i: number) => THREE.Vector3): THREE.Points {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const v = spread(i); pos.set([v.x, v.y, v.z], i * 3); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending }));
}

/** Rayo quebrado entre dos puntos (se rehace cada cuadro para que chispee). */
function bolt(a: THREE.Vector3, b: THREE.Vector3, color: string): THREE.Line {
  const g = new THREE.BufferGeometry().setFromPoints([a, b]);
  const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending }));
  line.userData = { a, b };
  return line;
}
function rebolt(line: THREE.Line) {
  const { a, b } = line.userData as { a: THREE.Vector3; b: THREE.Vector3 };
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 10; i++) {
    const p = a.clone().lerp(b, i / 10);
    if (i > 0 && i < 10) p.add(new THREE.Vector3((Math.random() - 0.5) * 0.9, (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.9));
    pts.push(p);
  }
  line.geometry.setFromPoints(pts);
}

// ----- Einstein: un agujero negro con su disco de luz que gira y todo cayendo hacia él -----
function agujeroNegro(color: string): Invocacion {
  const obj = new THREE.Group(), core = new THREE.Group();
  core.position.y = 3.2;
  obj.add(core);
  const hole = ball(1.5, new THREE.MeshBasicMaterial({ color: '#000000' }), 32);
  const ringP = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.08, 8, 64), glow('#fff4d0', 1));
  const disk = new THREE.Group();
  [[1.9, 3.0, '#ffd27a', 0.9], [3.0, 4.4, '#ff8a3a', 0.6], [4.4, 6.0, color, 0.35]].forEach(([a, b, c, o]) =>
    disk.add(new THREE.Mesh(new THREE.RingGeometry(a as number, b as number, 64, 1), glow(c as string, o as number))));
  disk.rotation.x = -Math.PI / 2 + 0.35;
  // La luz que pasa por detrás se curva hacia arriba: un arco sobre el agujero (lente gravitacional)
  const arc = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.22, 8, 48, Math.PI), glow('#ffb860', 0.55));
  core.add(hole, ringP, disk, arc);
  const dust = motes(260, '#ffe0a0', 0.18, (i) => { const a = i * 2.39, r = 2 + (i % 40) * 0.13; return new THREE.Vector3(Math.cos(a) * r, (Math.random() - 0.5) * 0.5, Math.sin(a) * r); });
  dust.rotation.x = 0.35;
  core.add(dust);
  const floor = new THREE.Mesh(new THREE.RingGeometry(0.5, 7, 48, 1), glow('#1a0830', 0.6));
  floor.rotation.x = -Math.PI / 2; floor.position.y = 0.05;
  obj.add(floor);
  return { obj, tick: (k, t) => {
    const s = pop(k);
    core.scale.setScalar(s);
    floor.scale.setScalar(s);
    disk.rotation.z = t * 1.8;
    dust.rotation.y = t * 2.6;
    // El polvo cae en espiral hacia el centro
    const p = dust.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z), a = Math.atan2(z, x) + 0.05;
      const nr = r < 1.7 ? 6 : r - 0.03;
      p.setXYZ(i, Math.cos(a) * nr, p.getY(i), Math.sin(a) * nr);
    }
    p.needsUpdate = true;
    ringP.scale.setScalar(1 + Math.sin(t * 9) * 0.04);
  } };
}

// ----- Galileo: el Sol, al centro de todo, con su corona y sus rayos -----
function sol(color: string): Invocacion {
  const obj = new THREE.Group(), core = new THREE.Group();
  obj.add(core);
  const sun = ball(3, new THREE.MeshBasicMaterial({ color: '#ffd23d' }), 32);
  const halo1 = ball(3.6, glow('#ffb020', 0.45)), halo2 = ball(4.6, glow(color, 0.2));
  // Manchas solares (Galileo las dibujó en 1612)
  for (const [a, b] of [[0.4, 0.3], [1.2, -0.2], [2.4, 0.5]]) { const m = ball(0.35, new THREE.MeshBasicMaterial({ color: '#b86a10' }), 10); m.position.setFromSphericalCoords(2.95, Math.PI / 2 - b, a); core.add(m); }
  const rays = new THREE.Group();
  for (let i = 0; i < 12; i++) {
    const r = new THREE.Mesh(new THREE.ConeGeometry(0.5, 4, 6, 1, true), glow('#ffe680', 0.5));
    const a = (i / 12) * Math.PI * 2;
    r.position.set(Math.cos(a) * 5.4, Math.sin(a) * 5.4, 0); r.rotation.z = a - Math.PI / 2;
    rays.add(r);
  }
  core.add(sun, halo1, halo2, rays);
  const flares = motes(120, '#ffcf60', 0.25, () => new THREE.Vector3().randomDirection().multiplyScalar(3.2 + Math.random() * 2));
  core.add(flares);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(7, 48), glow('#ff9a20', 0.25));
  ground.rotation.x = -Math.PI / 2; ground.position.y = 0.05;
  obj.add(ground);
  return { obj, tick: (k, t) => {
    const s = pop(k);
    core.position.y = 11 - 7.5 * Math.min(1, k / 0.15);
    core.scale.setScalar(s);
    ground.scale.setScalar(s);
    sun.rotation.y = t * 0.4;
    rays.rotation.z = t * 0.6;
    halo1.scale.setScalar(1 + Math.sin(t * 6) * 0.05);
    flares.rotation.y = -t * 0.8;
  } };
}

// ----- Newton: la Luna que cae (la misma fuerza que tira la manzana la mantiene en órbita) -----
function luna(color: string): Invocacion {
  const obj = new THREE.Group(), core = new THREE.Group();
  obj.add(core);
  const moon = ball(3.2, solid('#c8c8c0', '#3a3a40', 0.4), 20);
  for (let i = 0; i < 14; i++) {
    const c = ball(0.3 + (i % 4) * 0.18, solid('#9a9a94'), 8);
    c.position.setFromSphericalCoords(3.05, Math.acos(1 - (2 * (i + 0.5)) / 14), i * 2.4);
    c.scale.set(1, 1, 0.4); c.lookAt(0, 0, 0);
    moon.add(c);
  }
  const trail = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 1.2, 14, 24, 1, true), glow(color, 0.18));
  trail.position.y = 8;
  core.add(moon, trail);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(4.5, 40), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.4, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.05;
  const shock = new THREE.Mesh(new THREE.RingGeometry(3, 3.6, 48), glow('#ffffff', 0.8));
  shock.rotation.x = -Math.PI / 2; shock.position.y = 0.1; shock.visible = false;
  obj.add(shadow, shock);
  return { obj, tick: (k, t) => {
    // Cae acelerando (como la manzana) y rebota hacia arriba después del golpe
    const f = Math.min(1, k / 0.55);
    core.position.y = k < 0.55 ? 26 - 23 * f * f : 3 + Math.sin(Math.min(1, (k - 0.55) / 0.3) * Math.PI) * 0.8;
    core.scale.setScalar(k > 0.88 ? pop(k) : 1);
    moon.rotation.y = t * 0.5; moon.rotation.x = t * 0.2;
    trail.visible = k < 0.55;
    shadow.scale.setScalar(0.3 + f * 0.9);
    shock.visible = k >= 0.55 && k < 0.85;
    if (shock.visible) { const e = (k - 0.55) / 0.3; shock.scale.setScalar(1 + e * 3); (shock.material as THREE.MeshBasicMaterial).opacity = 0.8 * (1 - e); }
  } };
}

// ----- Curie: una nube de radio que brilla verde azulado en la oscuridad -----
function nubeRadio(color: string): Invocacion {
  const obj = new THREE.Group(), core = new THREE.Group();
  obj.add(core);
  const puffs: THREE.Mesh[] = [];
  for (let i = 0; i < 16; i++) {
    const p = ball(1.2 + (i % 3) * 0.5, glow(i % 2 ? color : '#a8ffe0', 0.22), 14);
    const a = i * 2.4, r = 1 + (i % 5) * 0.9;
    p.position.set(Math.cos(a) * r, 2 + (i % 4) * 0.8, Math.sin(a) * r);
    p.userData.base = p.position.clone();
    puffs.push(p); core.add(p);
  }
  // El símbolo de la radiactividad (trébol) flotando en el centro
  const sym = new THREE.Group();
  for (let i = 0; i < 3; i++) { const blade = new THREE.Mesh(new THREE.RingGeometry(0.6, 2.2, 16, 1, (i / 3) * Math.PI * 2 - Math.PI / 6, Math.PI / 3), glow('#eaff60', 0.7)); sym.add(blade); }
  sym.add(new THREE.Mesh(new THREE.CircleGeometry(0.4, 16), glow('#eaff60', 0.9)));
  sym.position.y = 3.5;
  core.add(sym);
  const sparks = motes(200, '#c8ffe8', 0.15, () => new THREE.Vector3((Math.random() - 0.5) * 9, Math.random() * 5, (Math.random() - 0.5) * 9));
  core.add(sparks);
  return { obj, tick: (k, t) => {
    core.scale.setScalar(pop(k));
    puffs.forEach((p, i) => { p.position.copy(p.userData.base).add(new THREE.Vector3(Math.sin(t + i) * 0.4, Math.sin(t * 1.4 + i) * 0.3, Math.cos(t + i) * 0.4)); p.scale.setScalar(1 + Math.sin(t * 3 + i) * 0.12); });
    sym.rotation.y = t * 1.2;
    sparks.rotation.y = t * 0.3;
    (sparks.material as THREE.PointsMaterial).opacity = 0.5 + Math.abs(Math.sin(t * 7)) * 0.5;
  } };
}

// ----- Tesla: la torre de Wardenclyffe, que iba a mandar energía sin cables a todo el mundo -----
function torreTesla(color: string): Invocacion {
  const obj = new THREE.Group(), core = new THREE.Group();
  obj.add(core);
  const wood = solid('#6a4a2a');
  // Torre de vigas, cónica (cuatro patas y travesaños)
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const leg = box(0.25, 11, 0.25, wood);
    leg.position.set(Math.cos(a) * 1.5, 5.5, Math.sin(a) * 1.5);
    leg.rotation.set(Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12);
    core.add(leg);
  }
  for (let y = 1; y < 11; y += 1.6) { const w = 3.6 - y * 0.2; const bar = box(w, 0.15, w, solid('#5a3a20')); bar.position.y = y; core.add(bar); }
  // La cúpula de cobre arriba, que se carga
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), solid('#c8783a', '#ff9a50', 0.3));
  dome.position.y = 11;
  const under = new THREE.Mesh(new THREE.CircleGeometry(2.2, 24), solid('#a8602a'));
  under.rotation.x = Math.PI / 2; under.position.y = 11;
  const aura = ball(3, glow(color, 0.25));
  aura.position.y = 11.6;
  core.add(dome, under, aura);
  const bolts: THREE.Line[] = [];
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; const l = bolt(new THREE.Vector3(0, 12.4, 0), new THREE.Vector3(Math.cos(a) * 7, 0.2, Math.sin(a) * 7), i % 2 ? '#ffffff' : color); bolts.push(l); core.add(l); }
  return { obj, tick: (k, t) => {
    const s = pop(k);
    core.scale.set(s * 0.8, Math.min(1, k / 0.15) * 0.8, s * 0.8);
    aura.scale.setScalar(1 + Math.sin(t * 20) * 0.15);
    bolts.forEach((l, i) => { l.visible = k > 0.15 && Math.sin(t * 13 + i * 2) > -0.2; if (l.visible) rebolt(l); });
    (dome.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.3 + Math.abs(Math.sin(t * 9)) * 0.9;
  } };
}

// ----- Darwin: el árbol de la vida (su único dibujo en El origen de las especies), que crece de golpe -----
function arbolVida(color: string): Invocacion {
  const obj = new THREE.Group(), core = new THREE.Group();
  obj.add(core);
  const bark = solid('#6a4a2a'), LEAF = [color, '#6ad86a', '#3aa85a', '#c8e86a'];
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.6, 3, 8), bark);
  trunk.position.y = 1.5;
  core.add(trunk);
  // Ramas que salen de la punta del tronco y se abren (como el dibujo de Darwin), cada una con su copa
  const top = new THREE.Vector3(0, 3, 0), crowns: THREE.Mesh[] = [];
  const twig = (from: THREE.Vector3, to: THREE.Vector3, r: number) => {
    const d = to.clone().sub(from), m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.6, r, d.length(), 6), bark);
    m.position.copy(from).add(to).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    core.add(m);
  };
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2, mid = new THREE.Vector3(Math.cos(a) * 1.4, 4.2, Math.sin(a) * 1.4);
    twig(top, mid, 0.22);
    for (const da of [-0.45, 0.45]) {
      const end = new THREE.Vector3(Math.cos(a + da) * 2.6, 5 + (i % 2) * 0.5, Math.sin(a + da) * 2.6);
      twig(mid, end, 0.12);
      const leaf = ball(0.75 + (i % 3) * 0.15, solid(LEAF[(i + (da > 0 ? 1 : 0)) % 4], LEAF[(i + 1) % 4], 0.25), 8);
      leaf.position.copy(end);
      crowns.push(leaf); core.add(leaf);
    }
  }
  const crown = ball(1.4, solid('#4aa85a', '#4aa85a', 0.2), 10);
  crown.position.y = 5.4;
  crowns.push(crown); core.add(crown);
  const roots = new THREE.Mesh(new THREE.RingGeometry(0.5, 6, 6, 1), glow('#6ad86a', 0.25));
  roots.rotation.x = -Math.PI / 2; roots.position.y = 0.05;
  const spores = motes(120, '#d8ff9a', 0.18, () => new THREE.Vector3((Math.random() - 0.5) * 8, Math.random() * 7, (Math.random() - 0.5) * 8));
  obj.add(roots, spores);
  return { obj, tick: (k, t) => {
    // Sube el tronco y después brotan las copas, una tras otra
    const g = Math.min(1, k / 0.25);
    core.scale.set(k > 0.88 ? pop(k) : 1, Math.max(0.01, g) * (k > 0.88 ? pop(k) : 1), k > 0.88 ? pop(k) : 1);
    crowns.forEach((c, i) => c.scale.setScalar(Math.max(0.01, Math.min(1, (k - 0.15 - i * 0.012) / 0.12))));
    core.rotation.y = Math.sin(t * 0.6) * 0.15;
    roots.scale.setScalar(pop(k));
    spores.rotation.y = t * 0.3;
  } };
}

// ----- Leonardo: su máquina voladora (el ornitóptero), que bate las alas y da vueltas sobre la arena -----
function ornitoptero(color: string): Invocacion {
  const obj = new THREE.Group(), core = new THREE.Group(), craft = new THREE.Group();
  obj.add(core);
  core.add(craft);
  const wood = solid('#a87a4a'), cloth = new THREE.MeshStandardMaterial({ color: '#f0e0b8', side: THREE.DoubleSide, flatShading: true });
  craft.add(box(0.6, 0.4, 4, wood));
  const wings: THREE.Group[] = [];
  for (const s of [-1, 1]) {
    const w = new THREE.Group();
    for (let i = 0; i < 4; i++) { const rib = box(4.5 - i * 0.7, 0.08, 0.08, wood); rib.position.set(s * (2.25 - i * 0.35), 0, -0.6 + i * 0.6); w.add(rib); }
    const sail = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 2.2), cloth);
    sail.rotation.x = -Math.PI / 2; sail.position.set(s * 2.25, 0, 0.3);
    w.add(sail);
    w.userData.s = s;
    wings.push(w); craft.add(w);
  }
  const tail = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), cloth);
  tail.rotation.x = -Math.PI / 2; tail.position.z = -2.6;
  craft.add(tail);
  const trail = motes(80, color, 0.2, (i) => new THREE.Vector3(Math.cos(i * 0.08) * 5, 0, Math.sin(i * 0.08) * 5));
  core.add(trail);
  return { obj, tick: (k, t) => {
    const s = pop(k);
    core.scale.setScalar(s);
    const a = t * 1.3;
    craft.position.set(Math.cos(a) * 5, 4 + Math.sin(t * 2) * 0.5, Math.sin(a) * 5);
    craft.rotation.y = -a;
    craft.rotation.z = 0.25;
    wings.forEach((w) => { w.rotation.z = w.userData.s * Math.sin(t * 9) * 0.5; });
    trail.position.y = 4;
    trail.rotation.y = -t * 0.3;
  } };
}

// ----- Ada Lovelace: la máquina analítica de Babbage, que ella imaginó haciendo música y no solo cuentas -----
function maquinaAnalitica(color: string): Invocacion {
  const obj = new THREE.Group(), core = new THREE.Group();
  obj.add(core);
  const brass = solid('#c8a040', '#6a4a10', 0.2), steel = solid('#8a8a92');
  const gears: THREE.Group[] = [];
  const gear = (r: number, x: number, y: number, z: number) => {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.4, 24), brass));
    const teeth = Math.round(r * 8);
    for (let i = 0; i < teeth; i++) { const a = (i / teeth) * Math.PI * 2; const tth = box(0.3, 0.4, 0.35, brass); tth.position.set(Math.cos(a) * (r + 0.12), 0, Math.sin(a) * (r + 0.12)); tth.rotation.y = -a; g.add(tth); }
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.6, 8), steel));
    g.rotation.x = Math.PI / 2;
    g.position.set(x, y, z);
    gears.push(g); core.add(g);
  };
  gear(2.2, 0, 5, 0); gear(1.3, 3.3, 6.2, 0); gear(1.3, -3.3, 6.2, 0); gear(0.9, 2.2, 2.4, 0); gear(0.9, -2.2, 2.4, 0); gear(1.6, 0, 8.6, 0);
  // Columnas de ruedas con números y tarjetas perforadas que pasan
  for (const x of [-5, 5]) { const col = box(0.9, 8, 0.9, steel); col.position.set(x, 4, 0); core.add(col); for (let y = 1; y < 8; y += 1) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.3, 10), brass); d.position.set(x, y, 0); core.add(d); } }
  const cards = new THREE.Group();
  for (let i = 0; i < 8; i++) { const c = box(1.2, 0.04, 0.7, solid('#f0e0b8')); c.position.set(0, 0, 0); c.userData.i = i; for (let j = 0; j < 4; j++) { const hole = box(0.15, 0.06, 0.15, new THREE.MeshBasicMaterial({ color: '#2a2a2a' })); hole.position.set(-0.4 + j * 0.27, 0, (j % 2) * 0.2 - 0.1); c.add(hole); } cards.add(c); }
  core.add(cards);
  const notes = motes(60, color, 0.3, () => new THREE.Vector3((Math.random() - 0.5) * 10, Math.random() * 10, (Math.random() - 0.5) * 4));
  core.add(notes);
  return { obj, tick: (k, t) => {
    core.scale.setScalar(pop(k));
    gears.forEach((g, i) => { g.rotation.y = (i % 2 ? -1 : 1) * t * (2.4 / (i % 3 + 1)); });
    cards.children.forEach((c) => { const u = ((t * 0.5 + (c.userData.i as number) / 8) % 1); c.position.set(-6 + u * 12, 10.5 - Math.sin(u * Math.PI) * 1.2, 1); c.rotation.x = Math.PI / 2; });
    notes.position.y = (t * 0.6) % 2;
  } };
}

// ----- Turing: la Bombe, la máquina de tambores que ayudó a descifrar Enigma -----
function bombe(color: string): Invocacion {
  const obj = new THREE.Group(), core = new THREE.Group();
  obj.add(core);
  const cab = box(7, 5, 2, solid('#3a3a42'));
  cab.position.y = 3.5;
  core.add(cab);
  const drums: THREE.Mesh[] = [];
  const RING = ['#c23c3a', '#e8c040', '#3a8a4a'];
  for (let row = 0; row < 3; row++) for (let col = 0; col < 6; col++) {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 16), solid('#2a2a2a'));
    d.rotation.x = Math.PI / 2;
    d.position.set(-2.8 + col * 1.12, 2 + row * 1.4, 1.1);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 6, 16), solid(RING[row], RING[row], 0.4));
    rim.position.z = 0.16; rim.rotation.x = Math.PI / 2;
    d.add(rim);
    const mark = box(0.08, 0.32, 0.5, new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    mark.position.y = 0.3; d.add(mark);
    drums.push(d); core.add(d);
  }
  // Letras que salen volando de la máquina
  const letters = motes(90, color, 0.28, () => new THREE.Vector3((Math.random() - 0.5) * 8, 1 + Math.random() * 8, (Math.random() - 0.5) * 6));
  core.add(letters);
  const lamp = ball(0.4, glow('#ffd23d', 1), 10);
  lamp.position.set(3.2, 6.4, 1.1);
  core.add(lamp);
  return { obj, tick: (k, t) => {
    core.scale.setScalar(pop(k));
    drums.forEach((d, i) => { d.rotation.y = t * (2 + (i % 6) * 0.6) * (Math.floor(i / 6) % 2 ? -1 : 1); });
    letters.rotation.y = t * 0.5;
    letters.position.y = (t * 0.8) % 1.5;
    lamp.visible = Math.sin(t * 10) > 0;
  } };
}

// ----- El fuego: la primera hoguera, una columna de llamas que no se apaga -----
function hoguera(color: string): Invocacion {
  const obj = new THREE.Group(), core = new THREE.Group();
  obj.add(core);
  for (let i = 0; i < 8; i++) { const log = box(0.4, 0.4, 3, solid('#4a2a1a')); log.rotation.y = (i / 8) * Math.PI; log.position.y = 0.2; core.add(log); }
  const flames: THREE.Mesh[] = [];
  [['#ffe680', 1.2, 6], ['#ffa030', 2, 8], [color, 2.8, 10], ['#c23c1a', 3.4, 7]].forEach(([c, r, hgt], i) => {
    const f = new THREE.Mesh(new THREE.ConeGeometry(r as number, hgt as number, 10, 1, true), glow(c as string, 0.55 - i * 0.08));
    f.position.y = (hgt as number) / 2;
    flames.push(f); core.add(f);
  });
  const embers = motes(180, '#ffb040', 0.22, () => new THREE.Vector3((Math.random() - 0.5) * 6, Math.random() * 14, (Math.random() - 0.5) * 6));
  core.add(embers);
  const heat = new THREE.Mesh(new THREE.CircleGeometry(6, 40), glow('#ff6020', 0.3));
  heat.rotation.x = -Math.PI / 2; heat.position.y = 0.05;
  obj.add(heat);
  return { obj, tick: (k, t) => {
    const s = pop(k);
    core.scale.set(s, s * (1 + Math.sin(t * 11) * 0.06), s);
    heat.scale.setScalar(s);
    flames.forEach((f, i) => { f.rotation.y = t * (1 + i * 0.5) * (i % 2 ? -1 : 1); f.scale.x = f.scale.z = 1 + Math.sin(t * 8 + i) * 0.1; });
    const p = embers.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { let y = p.getY(i) + 0.08; if (y > 14) y = 0; p.setY(i, y); }
    p.needsUpdate = true;
  } };
}

const BUILDERS: Record<InvocacionVisual, (color: string) => Invocacion> = {
  agujero_negro: agujeroNegro, sol, luna, nube_radio: nubeRadio, torre_tesla: torreTesla, arbol_vida: arbolVida,
  ornitoptero, maquina_analitica: maquinaAnalitica, bombe, hoguera,
};

/** Tamaño de cada una (la cámara mira desde arriba: lo muy alto se sale de la pantalla). */
const SIZE: Partial<Record<InvocacionVisual, number>> = { sol: 0.7, torre_tesla: 0.62, arbol_vida: 0.8, maquina_analitica: 0.75, ornitoptero: 0.85, agujero_negro: 0.85, luna: 0.85 };

export function buildInvocacion(v: InvocacionVisual, color: string): Invocacion {
  const inv = BUILDERS[v](color);
  inv.obj.scale.setScalar(SIZE[v] ?? 1);
  return inv;
}
