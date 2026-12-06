// Invocaciones (tercera tanda): las de los Épicos. Más chicas que las de los Legendarios, pero con lo suyo: lo que
// cada célebre creó, descubrió o defendió. Mismo formato que world/invocaciones2.ts. Sin logos de marcas: Jobs, Gates
// y Torvalds traen lo que hicieron (un teléfono, una computadora en cada escritorio, un pingüino), no una marca.
import * as THREE from 'three';
import { ball, box, cyl, flat, glow, inv, motes, ringFlat, solid } from './invoca_util';

const spin = (g: THREE.Object3D, i: number, n: number, r: number, y: number, t: number, speed = 0.8) => {
  const a = t * speed + (i / n) * Math.PI * 2; g.position.set(Math.cos(a) * r, y, Math.sin(a) * r); return a;
};

// ===================== Tecnología =====================

/** Edison: una bombilla gigante cuyo filamento se enciende de a poco hasta brillar. */
const bombilla = (c: string) => inv((core) => {
  const glass = glow('#fff6d0', 0.25), bulb = ball(1.6, glass, 24); bulb.position.y = 3.4; core.add(bulb);
  const base = cyl(0.7, 0.6, 1.2, solid('#a8a8b0'), 16); base.position.y = 1.4; core.add(base);
  for (let k = 0; k < 4; k++) { const th = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.06, 6, 16), solid('#8a8a92')); th.rotation.x = Math.PI / 2; th.position.y = 1 + k * 0.25; core.add(th); }
  const fil = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.05, 6, 20, Math.PI * 3), glow('#ffb040', 0.95)); fil.position.y = 3.3; core.add(fil);
  const halo = ball(2.6, glow(c, 0.2), 20); halo.position.y = 3.4; core.add(halo);
  return (k, t) => { const on = Math.min(1, k / 0.35); (halo.material as THREE.MeshBasicMaterial).opacity = 0.05 + on * 0.3 + Math.sin(t * 9) * 0.03; fil.rotation.y = t; halo.scale.setScalar(0.6 + on * 0.6); };
});

/** Babbage: la máquina diferencial, columnas de ruedas con números que giran. */
const maquinaDiferencias = (c: string) => inv((core) => {
  const brass = solid('#c8a040', '#6a4a10', 0.25), cols: THREE.Mesh[] = [];
  const frame = box(5, 0.3, 1.6, solid('#3a3a40')); frame.position.y = 0.3; core.add(frame);
  const top = box(5, 0.3, 1.6, solid('#3a3a40')); top.position.y = 4.4; core.add(top);
  for (let x = 0; x < 4; x++) for (let y = 0; y < 6; y++) {
    const w = cyl(0.45, 0.45, 0.3, y % 2 ? brass : solid('#e0c060', '#6a4a10', 0.3), 10); w.position.set(-1.8 + x * 1.2, 0.9 + y * 0.6, 0); w.userData.x = x; cols.push(w); core.add(w);
  }
  core.add(flat(4, glow(c, 0.2)));
  return (_k, t) => cols.forEach((w, i) => { w.rotation.y = t * (1 + (w.userData.x as number) * 0.5) + i; });
});

/** Linus Torvalds: un pingüino gigante y regordete que se mece (el que eligió para Linux). */
const pinguino = (c: string) => inv((core) => {
  const p = new THREE.Group(), black = solid('#1a1a1e'), white = solid('#f8f8f0'), yellow = solid('#f0b020');
  const body = ball(1.6, black, 18); body.scale.set(1, 1.25, 0.95); body.position.y = 2; p.add(body);
  const belly = ball(1.3, white, 18); belly.scale.set(0.9, 1.1, 0.6); belly.position.set(0, 1.8, 0.7); p.add(belly);
  const head = ball(1, black, 16); head.position.y = 4; p.add(head);
  for (const s of [-1, 1]) {
    const eye = ball(0.25, white, 10); eye.position.set(s * 0.35, 4.2, 0.85); p.add(eye);
    const pupil = ball(0.1, black, 6); pupil.position.set(s * 0.35, 4.2, 1.08); p.add(pupil);
    const foot = ball(0.45, yellow, 8); foot.scale.set(1, 0.4, 1.4); foot.position.set(s * 0.6, 0.2, 0.4); p.add(foot);
    const wing = ball(0.5, black, 8); wing.scale.set(0.4, 1.6, 0.8); wing.position.set(s * 1.55, 2.2, 0); wing.rotation.z = s * 0.3; p.add(wing);
  }
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.6, 8), yellow); beak.rotation.x = Math.PI / 2; beak.position.set(0, 3.8, 1.1); p.add(beak);
  core.add(p, flat(4, glow(c, 0.2)));
  return (_k, t) => { p.rotation.z = Math.sin(t * 3) * 0.12; p.rotation.y = Math.sin(t) * 0.4; };
});

/** Steve Jobs: un teléfono táctil gigante, con la pantalla encendida y burbujas de aplicaciones que salen. */
const smartphone = (c: string) => inv((core) => {
  const phone = new THREE.Group();
  phone.add(box(2.4, 4.6, 0.3, solid('#1a1a1e')));
  const screen = box(2.1, 4, 0.02, glow('#8ac8ff', 0.95)); screen.position.z = 0.16; phone.add(screen);
  phone.position.y = 2.6; phone.rotation.x = -0.5; core.add(phone);
  const apps: THREE.Mesh[] = [];
  const COL = ['#ff6a5a', '#6ad86a', '#ffd23d', '#8ac8ff', c, '#ff8ad8'];
  for (let i = 0; i < 12; i++) { const a = box(0.6, 0.6, 0.15, glow(COL[i % COL.length], 0.9)); a.userData.i = i; apps.push(a); core.add(a); }
  return (_k, t) => { phone.rotation.y = Math.sin(t * 0.8) * 0.4; apps.forEach((a) => { const i = a.userData.i as number; spin(a, i, 12, 3 + Math.sin(t + i) * 0.4, 1.5 + ((t * 0.6 + i * 0.3) % 4), t); a.rotation.y = t * 2; }); };
});

/** Bill Gates: «una computadora en cada escritorio». Una computadora de los 80 gigante, con disquetes volando. */
const computadora = (c: string) => inv((core) => {
  const beige = solid('#e0d8c0');
  const tower = box(3.6, 0.9, 2.6, beige); tower.position.y = 0.6; core.add(tower);
  const monitor = box(3, 2.6, 2.4, beige); monitor.position.y = 2.4; core.add(monitor);
  const screen = box(2.4, 1.9, 0.05, glow('#3a8aff', 0.95)); screen.position.set(0, 2.45, 1.22); core.add(screen);
  for (let l = 0; l < 4; l++) { const line = box(1.4 - l * 0.2, 0.12, 0.02, glow('#ffffff', 0.9)); line.position.set(-0.3, 3.1 - l * 0.35, 1.26); core.add(line); }
  const kb = box(3.2, 0.2, 1, beige); kb.position.set(0, 0.15, 2.4); core.add(kb);
  const disks: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) { const d = box(0.8, 0.8, 0.08, solid(i % 2 ? '#2a2a3a' : c)); d.userData.i = i; disks.push(d); core.add(d); }
  return (_k, t) => disks.forEach((d) => { const i = d.userData.i as number; spin(d, i, 8, 3.6, 2.5 + Math.sin(t * 2 + i) * 0.6, t, 1.1); d.rotation.set(t + i, t * 1.5, 0); });
});

/** Dennis Ritchie: una «C» gigante hecha de bloques, con líneas de código que suben como en una terminal. */
const letraC = (c: string) => inv((core) => {
  const C = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.45, 8, 24, Math.PI * 1.5), solid(c, c, 0.4)); C.rotation.z = Math.PI / 4; C.position.y = 3.2; core.add(C);
  const lines: THREE.Mesh[] = [];
  for (let i = 0; i < 14; i++) { const l = box(1 + (i % 4) * 0.6, 0.16, 0.05, glow(i % 3 ? '#6aff8a' : '#ffffff', 0.9)); l.userData.i = i; lines.push(l); core.add(l); }
  core.add(flat(4, glow('#0a1a0a', 0.6)));
  return (_k, t) => { C.rotation.y = Math.sin(t) * 0.5; lines.forEach((l) => { const i = l.userData.i as number, u = (t * 0.25 + i / 14) % 1; l.position.set(-2.6 + ((i * 1.7) % 3) * 0.4 + (i % 2) * 3.4, u * 6, -1 + (i % 3)); (l.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - u); }); };
});

/** Stroustrup: dos signos «+» gigantes que giran (C++), unidos por llaves { }. */
const plusPlus = (c: string) => inv((core) => {
  const plus = (x: number) => { const g = new THREE.Group(); g.add(box(1.8, 0.5, 0.5, solid(c, c, 0.4)), box(0.5, 1.8, 0.5, solid(c, c, 0.4))); g.position.set(x, 3, 0); core.add(g); return g; };
  const p1 = plus(-1.3), p2 = plus(1.3);
  const braces: THREE.Mesh[] = [];
  for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.15, 6, 16, Math.PI), glow('#ffffff', 0.8)); b.rotation.z = s > 0 ? -Math.PI / 2 : Math.PI / 2; b.position.set(s * 3.4, 3, 0); braces.push(b); core.add(b); }
  core.add(ringFlat(3, 3.6, glow(c, 0.3)));
  return (_k, t) => { p1.rotation.z = t * 2; p2.rotation.z = -t * 2; braces.forEach((b, i) => { b.position.y = 3 + Math.sin(t * 2 + i * Math.PI) * 0.3; }); };
});

/** Martin Cooper: el primer celular, el «ladrillo» de 1973, con ondas de señal que salen de la antena. */
const celular = (c: string) => inv((core) => {
  const phone = new THREE.Group();
  phone.add(box(1.3, 4, 0.8, solid('#e8e0d0')));
  const keys = box(0.9, 1.6, 0.05, solid('#3a3a40')); keys.position.set(0, -0.6, 0.42); phone.add(keys);
  const disp = box(0.9, 0.4, 0.05, glow('#ff4a3a', 0.9)); disp.position.set(0, 0.9, 0.42); phone.add(disp);
  const ant = cyl(0.12, 0.12, 1.8, solid('#2a2a2e')); ant.position.set(0.35, 2.8, 0); phone.add(ant);
  phone.position.y = 2.3; core.add(phone);
  const waves: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) { const w = new THREE.Mesh(new THREE.TorusGeometry(1, 0.08, 6, 32), glow(c, 0.7)); waves.push(w); core.add(w); }
  return (_k, t) => { phone.rotation.y = Math.sin(t) * 0.5; waves.forEach((w, i) => { const u = (t * 0.5 + i / 4) % 1; w.scale.setScalar(0.4 + u * 4); w.position.y = 4.2; w.rotation.x = Math.PI / 2; (w.material as THREE.MeshBasicMaterial).opacity = 0.75 * (1 - u); }); };
});

// ===================== Ciencia y matemáticas =====================

/** Hipatia: un astrolabio de bronce gigante, con sus anillos girando como el cielo. */
const astrolabio = (c: string) => inv((core) => {
  const brass = solid('#c8a040', '#6a4a10', 0.3), rings: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(2.4 - i * 0.4, 0.1, 6, 40), brass); rings.push(r); core.add(r); }
  const disk = new THREE.Mesh(new THREE.CircleGeometry(1.2, 24), new THREE.MeshStandardMaterial({ color: '#e8c860', side: THREE.DoubleSide })); core.add(disk);
  const pointer = box(2.6, 0.12, 0.05, solid('#3a2a1a')); core.add(pointer);
  const stars = motes(60, c, 0.25, () => new THREE.Vector3().randomDirection().multiplyScalar(3.5));
  const g = new THREE.Group(); g.add(...rings, disk, pointer, stars); g.position.y = 3.2; core.add(g, flat(4, glow(c, 0.2)));
  return (_k, t) => { rings.forEach((r, i) => { r.rotation.set(t * (0.5 + i * 0.3), t * 0.4 * (i % 2 ? 1 : -1), 0); }); pointer.rotation.z = t; stars.rotation.y = t * 0.2; };
});

/** Feynman: un diagrama de Feynman de luz: dos partículas que se acercan, un fotón ondulado entre ellas, y se alejan. */
const diagramaFeynman = (c: string) => inv((core) => {
  const mat = new THREE.LineBasicMaterial({ color: '#ffffff' });
  const line = (a: THREE.Vector3, b: THREE.Vector3) => core.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), mat));
  const A = new THREE.Vector3(-1.6, 3, 0), B = new THREE.Vector3(1.6, 3, 0);
  line(new THREE.Vector3(-3.5, 0.5, 0), A); line(new THREE.Vector3(-3.5, 5.5, 0), A); line(new THREE.Vector3(3.5, 0.5, 0), B); line(new THREE.Vector3(3.5, 5.5, 0), B);
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 60; i++) { const x = -1.6 + (i / 60) * 3.2; pts.push(new THREE.Vector3(x, 3 + Math.sin(i * 0.9) * 0.3, 0)); }
  const photon = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: c })); core.add(photon);
  const parts: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) { const p = ball(0.3, glow(i < 2 ? '#8ac8ff' : '#ff8a6a', 0.95), 10); parts.push(p); core.add(p); }
  for (const v of [A, B]) { const n = ball(0.35, glow(c, 0.95), 10); n.position.copy(v); core.add(n); }
  return (_k, t) => {
    const u = (t * 0.5) % 1, ends = [[-3.5, 0.5, -1.6, 3], [3.5, 0.5, 1.6, 3], [-1.6, 3, -3.5, 5.5], [1.6, 3, 3.5, 5.5]];
    parts.forEach((p, i) => { const [x0, y0, x1, y1] = ends[i]; const v = i < 2 ? Math.min(1, u * 2) : Math.max(0, u * 2 - 1); p.visible = i < 2 ? u < 0.5 : u >= 0.5; p.position.set(x0 + (x1 - x0) * v, y0 + (y1 - y0) * v, 0); });
    photon.scale.y = 1 + Math.sin(t * 8) * 0.05; core.rotation.y = Math.sin(t * 0.5) * 0.6;
  };
});

/** Carl Sagan: el Cosmos. Un remolino de estrellas, y en un rayo de sol, el punto azul pálido: la Tierra. */
const puntoAzul = (c: string) => inv((core) => {
  const N = 400, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const arm = i % 2, r = 0.3 + (i / N) * 5, a = r * 0.9 + arm * Math.PI + (Math.random() - 0.5) * 0.5; pos.set([Math.cos(a) * r, (Math.random() - 0.5) * 0.4, Math.sin(a) * r], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const galaxy = new THREE.Points(g, new THREE.PointsMaterial({ color: '#e8d8ff', size: 0.18, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
  galaxy.position.y = 2.6; core.add(galaxy);
  const beam = cyl(0.25, 0.25, 7, glow('#fff6c0', 0.35), 8); beam.rotation.z = 1.1; beam.position.set(0, 4, 0); core.add(beam);
  const dot = ball(0.18, glow('#6ab8ff', 1), 10); dot.position.set(0.6, 4.3, 0); core.add(dot);
  const halo = ball(0.45, glow(c, 0.4), 10); halo.position.copy(dot.position); core.add(halo);
  return (_k, t) => { galaxy.rotation.y = t * 0.4; halo.scale.setScalar(1 + Math.sin(t * 3) * 0.3); };
});

/** Pitágoras: el triángulo rectángulo con un cuadrado sobre cada lado (a² + b² = c²), de luz. */
const triangulo = (c: string) => inv((core) => {
  const g = new THREE.Group(), a = 1.5, b = 2, h = 2.5;
  const sq = (s: number, col: string) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.6, side: THREE.DoubleSide })); m.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(s, s)), new THREE.LineBasicMaterial({ color: '#ffffff' }))); return m; };
  const tri = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(b, 0, 0), new THREE.Vector3(0, a, 0)]), new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide })); g.add(tri);
  const sa = sq(a, '#ff8a5a'); sa.position.set(-a / 2, a / 2, 0); g.add(sa);
  const sb = sq(b, '#8ad8ff'); sb.position.set(b / 2, -b / 2, 0); g.add(sb);
  const sc = sq(h, c); const ang = Math.atan2(-a, b); sc.rotation.z = ang; sc.position.set(b / 2 + (a / 2) * Math.cos(ang + Math.PI / 2) * -1 + 0.6, a / 2 + 1, 0); g.add(sc);
  g.position.set(-0.6, 3, 0); core.add(g, ringFlat(3, 3.5, glow(c, 0.3)));
  return (_k, t) => { g.rotation.y = Math.sin(t * 0.7) * 0.8; };
});

/** María Reiche: el colibrí de Nazca, dibujado en el suelo con una línea de luz que se va trazando. */
const colibriNazca = (c: string) => inv((core) => {
  const P: [number, number][] = [[0, -3], [0.3, -1.5], [2.8, -0.6], [3.4, 0.4], [1, 0], [0.6, 1.6], [1.6, 3.2], [0.4, 2.4], [0, 3.6], [-0.4, 2.4], [-1.6, 3.2], [-0.6, 1.6], [-1, 0], [-3.4, 0.4], [-2.8, -0.6], [-0.3, -1.5], [0, -3], [0, -5]];
  const pts = P.map(([x, z]) => new THREE.Vector3(x * 1.3, 0.12, z * 1.1));
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: '#fff0c0' }));
  const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0), 200, 0.09, 4), glow(c, 0.9));
  core.add(line, tube, flat(6, solid('#c8a070'), 0.04));
  const tip = ball(0.3, glow('#ffffff', 1), 8); core.add(tip);
  const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0);
  return (k) => { const u = Math.min(1, k / 0.6); tube.geometry.setDrawRange(0, Math.floor(200 * 4 * 6 * u)); tip.position.copy(curve.getPoint(u)).setY(0.4); };
});

/** Ramanujan: el infinito. Un ∞ de luz que se dibuja una y otra vez, con números que giran (1729). */
const infinito = (c: string) => inv((core) => {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 200; i++) { const s = (i / 200) * Math.PI * 2, d = 1 + Math.sin(s) ** 2; pts.push(new THREE.Vector3((3 * Math.cos(s)) / d, (3 * Math.sin(s) * Math.cos(s)) / d, 0)); }
  const curve = new THREE.CatmullRomCurve3(pts, true);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 200, 0.22, 8, true), glow(c, 0.85)); tube.position.y = 3.2; core.add(tube);
  const runner = ball(0.4, glow('#ffffff', 1), 10); core.add(runner);
  const digits: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) { const d = box(0.5, 0.8, 0.1, glow('#ffd23d', 0.9)); d.userData.i = i; digits.push(d); core.add(d); }
  return (_k, t) => { runner.position.copy(curve.getPoint((t * 0.3) % 1)).add(new THREE.Vector3(0, 3.2, 0)); tube.rotation.y = Math.sin(t * 0.6) * 0.5; digits.forEach((d) => { spin(d, d.userData.i as number, 4, 3.5, 1.2, t); d.rotation.y = t * 2; }); };
});

/** Wangari Maathai: un bosque que brota alrededor, árbol por árbol (plantó millones con el Cinturón Verde). */
const bosque = (c: string) => inv((core) => {
  const trees: THREE.Group[] = [];
  for (let i = 0; i < 24; i++) {
    const tr = new THREE.Group(), a = i * 2.4, r = 2 + (i % 6) * 0.7;
    const trunk = cyl(0.12, 0.18, 1.2, solid('#6a4a2a'), 6); trunk.position.y = 0.6; tr.add(trunk);
    const crown = ball(0.7 + (i % 3) * 0.15, solid(i % 2 ? '#3a8a3a' : '#5aa84a'), 8); crown.position.y = 1.6; tr.add(crown);
    tr.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); tr.userData.d = i / 24; trees.push(tr); core.add(tr);
  }
  core.add(flat(6, glow(c, 0.2)));
  return (k, t) => trees.forEach((tr, i) => { const g = Math.max(0.01, Math.min(1, (k - (tr.userData.d as number) * 0.4) / 0.15)); tr.scale.setScalar(g); tr.rotation.z = Math.sin(t * 2 + i) * 0.05; });
});

// ===================== Arte y letras =====================

/** Frida Kahlo: una corona de flores gigante, con mariposas de colores alrededor. */
const coronaFlores = (c: string) => inv((core) => {
  const COL = ['#ff3a5a', '#ffd23d', '#ff8a3a', '#ff6ad8', c];
  const crown = new THREE.Group();
  for (let i = 0; i < 12; i++) {
    const f = new THREE.Group(), a = (i / 12) * Math.PI * 2;
    for (let p = 0; p < 5; p++) { const pet = ball(0.35, solid(COL[i % COL.length]), 8); pet.scale.set(1, 0.4, 0.6); const b = (p / 5) * Math.PI * 2; pet.position.set(Math.cos(b) * 0.35, 0, Math.sin(b) * 0.35); f.add(pet); }
    f.add(ball(0.18, solid('#ffe060'), 6));
    f.position.set(Math.cos(a) * 2.2, 0, Math.sin(a) * 2.2); crown.add(f);
  }
  crown.add(new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.15, 6, 32), solid('#3a8a3a')).rotateX(Math.PI / 2));
  crown.position.y = 3; core.add(crown);
  const flies: THREE.Group[] = [];
  for (let i = 0; i < 8; i++) { const b = new THREE.Group(); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CircleGeometry(0.4, 8), new THREE.MeshBasicMaterial({ color: COL[i % COL.length], side: THREE.DoubleSide })); w.position.x = s * 0.35; w.userData.s = s; b.add(w); } b.userData.i = i; flies.push(b); core.add(b); }
  return (_k, t) => { crown.rotation.y = t * 0.4; flies.forEach((b) => { const i = b.userData.i as number; spin(b, i, 8, 3.5, 2 + Math.sin(t * 2 + i) * 1, t, 0.9); b.children.forEach((w) => { w.rotation.y = (w.userData.s as number) * Math.sin(t * 12 + i) * 0.9; }); }); };
});

/** Chabuca Granda: una guitarra criolla gigante y pétalos de canela que caen («La flor de la canela»). */
const guitarra = (c: string) => inv((core) => {
  const g = new THREE.Group(), wood = solid('#c88a4a');
  const lower = ball(1.4, wood, 16); lower.scale.z = 0.35; g.add(lower);
  const upper = ball(1.05, wood, 16); upper.scale.z = 0.35; upper.position.y = 1.6; g.add(upper);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.4, 16), solid('#1a1a1a')); hole.position.set(0, 0.9, 0.5); g.add(hole);
  const neck = box(0.4, 3, 0.2, solid('#5a3a1e')); neck.position.y = 3.8; g.add(neck);
  for (let s = 0; s < 6; s++) { const str = box(0.02, 5, 0.02, solid('#f0f0f0')); str.position.set(-0.15 + s * 0.06, 2.6, 0.52); g.add(str); }
  g.position.y = 1.6; g.rotation.z = 0.35; core.add(g);
  const petals = motes(120, c, 0.3, () => new THREE.Vector3((Math.random() - 0.5) * 10, Math.random() * 7, (Math.random() - 0.5) * 10));
  core.add(petals);
  return (_k, t) => { g.rotation.y = Math.sin(t * 0.8) * 0.5; petals.position.y = -((t * 0.6) % 2); petals.rotation.y = t * 0.2; };
});

/** Cervantes: los molinos de viento que don Quijote creyó gigantes, con las aspas girando. */
const molinos = (c: string) => inv((core) => {
  const blades: THREE.Group[] = [];
  [[-3, -1], [0, -2.5], [3, -1]].forEach(([x, z], i) => {
    const tower = cyl(0.8, 1.1, 3.6, solid('#f0ece0'), 10); tower.position.set(x, 1.8, z); core.add(tower);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1, 10), solid('#3a3a40')); roof.position.set(x, 4.1, z); core.add(roof);
    const bl = new THREE.Group();
    for (let k = 0; k < 4; k++) { const arm = box(0.35, 2.6, 0.05, solid('#a87a4a')); arm.position.y = 1.3; const holder = new THREE.Group(); holder.add(arm); holder.rotation.z = (k / 4) * Math.PI * 2; bl.add(holder); }
    bl.position.set(x, 3.6, z + 1.05); bl.userData.i = i; blades.push(bl); core.add(bl);
  });
  core.add(flat(5, glow(c, 0.15)));
  return (_k, t) => blades.forEach((b) => { b.rotation.z = t * (1.5 + (b.userData.i as number) * 0.3); });
});

/** César Vallejo: los heraldos negros. Aves oscuras que dan vueltas y hojas de poema que caen. */
const heraldos = (c: string) => inv((core) => {
  const birds: THREE.Group[] = [];
  for (let i = 0; i < 9; i++) {
    const b = new THREE.Group();
    for (const s of [-1, 1]) { const w = box(1.2, 0.06, 0.4, solid('#1a1a22')); w.position.x = s * 0.6; w.userData.s = s; b.add(w); }
    b.add(ball(0.25, solid('#1a1a22'), 8));
    b.userData.i = i; birds.push(b); core.add(b);
  }
  const pages = motes(60, '#f0e8d0', 0.35, () => new THREE.Vector3((Math.random() - 0.5) * 9, Math.random() * 6, (Math.random() - 0.5) * 9));
  core.add(pages, flat(5, glow(c, 0.2)));
  return (_k, t) => { birds.forEach((b) => { const i = b.userData.i as number; const a = spin(b, i, 9, 2.5 + (i % 3) * 0.8, 2.5 + (i % 3) * 0.6, t, 0.7 + (i % 3) * 0.2); b.rotation.y = -a; b.children.forEach((w) => { if (w.userData.s) w.rotation.z = (w.userData.s as number) * Math.sin(t * 6 + i) * 0.4; }); }); pages.position.y = -((t * 0.4) % 1.5); };
});

/** Inca Garcilaso: un quipu gigante, el registro de nudos de los incas, con sus cuerdas de colores colgando. */
const quipu = (c: string) => inv((core) => {
  const top = cyl(0.12, 0.12, 6, solid('#c8a070'), 6); top.rotation.z = Math.PI / 2; top.position.y = 4.2; core.add(top);
  const COL = ['#c83a2a', '#e8c040', '#3a6ac8', '#f0f0e0', '#3a8a3a', c];
  const cords: THREE.Group[] = [];
  for (let i = 0; i < 14; i++) {
    const cd = new THREE.Group(), col = COL[i % COL.length], len = 2.6 + (i % 4) * 0.5;
    const str = cyl(0.05, 0.05, len, solid(col), 5); str.position.y = -len / 2; cd.add(str);
    for (let k = 0; k < 1 + (i * 7) % 4; k++) { const knot = ball(0.13, solid(col), 6); knot.position.y = -0.6 - k * 0.45; cd.add(knot); }
    cd.position.set(-2.8 + i * 0.43, 4.2, 0); cd.userData.i = i; cords.push(cd); core.add(cd);
  }
  return (_k, t) => cords.forEach((cd) => { cd.rotation.z = Math.sin(t * 1.5 + (cd.userData.i as number) * 0.5) * 0.15; });
});

/** Vargas Llosa: una máquina de escribir gigante cuyas teclas suben y bajan, y hojas que salen escritas. */
const maquinaEscribir = (c: string) => inv((core) => {
  const body = box(4, 1.2, 2.6, solid('#2a2a2e')); body.position.y = 0.8; core.add(body);
  const roller = cyl(0.3, 0.3, 4.4, solid('#1a1a1a'), 12); roller.rotation.z = Math.PI / 2; roller.position.set(0, 1.7, -0.9); core.add(roller);
  const paper = box(2.6, 2.8, 0.03, solid('#f4ead0')); paper.position.set(0, 3, -1); paper.rotation.x = -0.2; core.add(paper);
  const lines: THREE.Mesh[] = [];
  for (let l = 0; l < 8; l++) { const ln = box(2, 0.08, 0.01, solid('#2a2a2a')); ln.position.set(0, 4 - l * 0.28, -0.97 + l * 0.055); ln.rotation.x = -0.2; lines.push(ln); core.add(ln); }
  const keys: THREE.Mesh[] = [];
  for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) { const key = cyl(0.17, 0.17, 0.15, solid('#e8e0d0'), 8); key.position.set(-1.5 + k * 0.43 + r * 0.1, 1.5, 0.4 + r * 0.4); keys.push(key); core.add(key); }
  core.add(flat(4, glow(c, 0.2)));
  return (k, t) => { keys.forEach((key, i) => { key.position.y = 1.5 - (Math.sin(t * 14 + i * 2.3) > 0.8 ? 0.12 : 0); }); lines.forEach((ln, i) => { ln.visible = i < Math.floor(k * 12); }); };
});

// ===================== Poder, filosofía, exploración y fe =====================

/** Cleopatra: el Faro de Alejandría, con su fuego en lo alto barriendo la arena. */
const faro = (c: string) => inv((core) => {
  const stone = solid('#e8dcc0');
  [[3, 2.2], [2.2, 1.6], [1.5, 1.2]].reduce((y, [w, h]) => { const b = box(w, h, w, stone); b.position.y = y + h / 2; core.add(b); return y + h; }, 0);
  const fire = ball(0.6, glow('#ffb040', 0.95), 12); fire.position.y = 5.4; core.add(fire);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.5, 7, 16, 1, true), glow(c, 0.25)); beam.geometry.translate(0, -3.5, 0); beam.rotation.z = Math.PI / 2; beam.position.y = 5.4;
  const pivot = new THREE.Group(); pivot.add(beam); pivot.position.y = 0; core.add(pivot, flat(5, glow('#1a5a8a', 0.35)));
  return (_k, t) => { pivot.rotation.y = t * 1.2; fire.scale.setScalar(1 + Math.sin(t * 10) * 0.15); };
});

/** Bartolina Sisa: el nevado Illimani que se levanta, con viento helado y piedras de honda (warak'a). */
const illimani = (c: string) => inv((core) => {
  const peaks: THREE.Mesh[] = [];
  [[0, 0, 4.5], [-2.4, 0.6, 3.4], [2.4, 0.4, 3.8]].forEach(([x, z, h]) => {
    const m = new THREE.Mesh(new THREE.ConeGeometry(2, h, 7), solid('#8a7a6a')); m.position.set(x, h / 2, z - 2); peaks.push(m); core.add(m);
    const snow = new THREE.Mesh(new THREE.ConeGeometry(0.9, h * 0.45, 7), solid('#f8f8ff')); snow.position.set(x, h - h * 0.22, z - 2); peaks.push(snow); core.add(snow);
  });
  const stones: THREE.Mesh[] = [];
  for (let i = 0; i < 10; i++) { const s = ball(0.25, solid('#6a6a6a'), 6); s.userData.i = i; stones.push(s); core.add(s); }
  const wind = motes(140, '#e8f0ff', 0.15, () => new THREE.Vector3((Math.random() - 0.5) * 10, Math.random() * 5, (Math.random() - 0.5) * 10));
  core.add(wind, flat(5, glow(c, 0.15)));
  return (k, t) => { peaks.forEach((p) => { p.scale.y = Math.max(0.01, Math.min(1, k / 0.2)); }); stones.forEach((s) => { spin(s, s.userData.i as number, 10, 3.5, 1.5 + Math.sin(t * 3 + (s.userData.i as number)) * 0.5, t, 2.2); }); wind.position.x = (t * 2) % 3 - 1.5; };
});

/** Sócrates: preguntas. Signos de interrogación gigantes que giran alrededor («solo sé que no sé nada»). */
const preguntas = (c: string) => inv((core) => {
  const marks: THREE.Group[] = [];
  for (let i = 0; i < 6; i++) {
    const q = new THREE.Group(), m = solid(i % 2 ? c : '#ffffff', i % 2 ? c : '#ffffff', 0.4);
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.14, 6, 14, Math.PI * 1.4), m); arc.rotation.z = -0.6; arc.position.y = 1; q.add(arc);
    const stem = box(0.26, 0.5, 0.26, m); stem.position.set(0.05, 0.3, 0); q.add(stem);
    const dot = box(0.26, 0.26, 0.26, m); dot.position.set(0.05, -0.2, 0); q.add(dot);
    q.userData.i = i; marks.push(q); core.add(q);
  }
  const col = cyl(0.5, 0.6, 3, solid('#f0ece0'), 12); col.position.y = 1.5; core.add(col, ringFlat(2.5, 3, glow(c, 0.3)));
  return (_k, t) => marks.forEach((q) => { const i = q.userData.i as number; const a = spin(q, i, 6, 3, 2.5 + Math.sin(t * 2 + i) * 0.6, t, 0.7); q.rotation.y = -a + Math.PI / 2; });
});

/** Confucio: rollos de tablillas de bambú (como se escribían sus Analectas) que se despliegan y giran. */
const bambu = (c: string) => inv((core) => {
  const scrolls: THREE.Group[] = [];
  for (let i = 0; i < 5; i++) {
    const s = new THREE.Group();
    for (let k = 0; k < 9; k++) { const slip = box(0.22, 1.8, 0.05, solid(k % 2 ? '#d8c07a' : '#c8b06a')); slip.position.x = (k - 4) * 0.25; s.add(slip); for (let w = 0; w < 4; w++) { const ch = box(0.1, 0.1, 0.02, solid('#2a1a0a')); ch.position.set((k - 4) * 0.25, 0.6 - w * 0.4, 0.04); s.add(ch); } }
    const cord = box(2.4, 0.04, 0.08, solid('#8a3a2a')); cord.position.y = 0.5; s.add(cord);
    s.userData.i = i; scrolls.push(s); core.add(s);
  }
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1, 1.6, 12, 1, true), solid('#6a8a5a', '#2a3a2a', 0.2)); bell.position.y = 1; core.add(bell, flat(4, glow(c, 0.2)));
  return (k, t) => scrolls.forEach((s) => { const i = s.userData.i as number; const a = spin(s, i, 5, 3.2, 2.6 + Math.sin(t + i) * 0.3, t, 0.5); s.rotation.y = -a + Math.PI / 2; s.scale.x = Math.min(1, k / 0.2); });
});

/** Nezahualcóyotl: el acueducto de Chapultepec que construyó, con agua de luz corriendo por arriba. */
const acueducto = (c: string) => inv((core) => {
  const stone = solid('#b8a088');
  for (let i = 0; i < 6; i++) { const p = box(0.6, 3, 0.8, stone); p.position.set(-3.5 + i * 1.4, 1.5, 0); core.add(p); }
  const top = box(8.2, 0.5, 1, stone); top.position.y = 3.2; core.add(top);
  for (let i = 0; i < 5; i++) { const arch = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.15, 6, 10, Math.PI), stone); arch.position.set(-2.8 + i * 1.4, 2.6, 0); core.add(arch); }
  const water = box(8, 0.15, 0.6, glow(c, 0.9)); water.position.y = 3.5; core.add(water);
  const drops = motes(80, '#8ad8ff', 0.2, (i) => new THREE.Vector3(-4 + (i % 40) * 0.2, 3.6, (Math.random() - 0.5) * 0.4));
  const flowers: THREE.Mesh[] = [];
  for (let i = 0; i < 10; i++) { const f = ball(0.3, solid(i % 2 ? '#ff6a8a' : '#ffd23d'), 8); f.userData.i = i; flowers.push(f); core.add(f); }
  core.add(drops);
  return (_k, t) => { drops.position.x = (t * 2) % 0.8; flowers.forEach((f) => spin(f, f.userData.i as number, 10, 4, 1 + Math.sin(t * 2 + (f.userData.i as number)) * 0.4, t, 0.6)); };
});

/** Amelia Earhart: su avión bimotor rojo, dando vueltas sobre la arena con las hélices girando. */
const avion = (c: string) => inv((core) => {
  const plane = new THREE.Group(), silver = solid('#d8d8e0'), red = solid('#c83a2a');
  const body = cyl(0.4, 0.25, 4, silver, 12); body.rotation.x = Math.PI / 2; plane.add(body);
  const wing = box(6, 0.12, 0.9, silver); wing.position.z = 0.4; plane.add(wing);
  const tail = box(2, 0.1, 0.5, silver); tail.position.z = -1.8; plane.add(tail);
  const fin = box(0.1, 0.8, 0.6, red); fin.position.set(0, 0.4, -1.8); plane.add(fin);
  const stripe = box(6.02, 0.13, 0.25, red); stripe.position.z = 0.7; plane.add(stripe);
  const props: THREE.Mesh[] = [];
  for (const x of [-1.5, 1.5]) { const eng = cyl(0.3, 0.3, 0.8, silver, 10); eng.rotation.x = Math.PI / 2; eng.position.set(x, 0, 1); plane.add(eng); const p = box(1.4, 0.12, 0.05, solid('#2a2a2a')); p.position.set(x, 0, 1.45); props.push(p); plane.add(p); }
  core.add(plane);
  const trail = motes(60, c, 0.2, (i) => new THREE.Vector3(Math.cos(i * 0.1) * 3.5, 3, Math.sin(i * 0.1) * 3.5));
  core.add(trail);
  return (_k, t) => { const a = t * 1.2; plane.position.set(Math.cos(a) * 3.5, 3 + Math.sin(t * 2) * 0.3, Math.sin(a) * 3.5); plane.rotation.set(0, -a + Math.PI, 0.4); props.forEach((p) => { p.rotation.z = t * 30; }); trail.rotation.y = -t * 0.5; };
});

/** Amundsen: el Polo Sur. Hielo que cubre la arena, una tienda con la bandera, viento y nieve. */
const polo = (c: string) => inv((core) => {
  core.add(flat(6, solid('#e8f0ff')));
  for (let i = 0; i < 8; i++) { const ice = new THREE.Mesh(new THREE.ConeGeometry(0.5 + (i % 3) * 0.3, 1.5 + (i % 2), 5), solid('#c8e0f0')); const a = (i / 8) * Math.PI * 2; ice.position.set(Math.cos(a) * 4.5, 0.8, Math.sin(a) * 4.5); core.add(ice); }
  const tent = new THREE.Mesh(new THREE.ConeGeometry(1.2, 2, 4), solid('#6a6a5a')); tent.position.set(0, 1, -0.5); tent.rotation.y = Math.PI / 4; core.add(tent);
  const pole = cyl(0.05, 0.05, 3.5, solid('#4a3a2a')); pole.position.set(0, 1.75, -0.5); core.add(pole);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.8), new THREE.MeshStandardMaterial({ color: '#c8282e', side: THREE.DoubleSide })); flag.position.set(0.6, 3.1, -0.5); core.add(flag);
  const snow = motes(260, '#ffffff', 0.18, () => new THREE.Vector3((Math.random() - 0.5) * 11, Math.random() * 7, (Math.random() - 0.5) * 11));
  core.add(snow, ringFlat(5, 5.6, glow(c, 0.3)));
  return (_k, t) => { flag.rotation.y = Math.sin(t * 6) * 0.3; snow.position.set((t * 1.5) % 2 - 1, -((t * 0.8) % 2), 0); };
});

/** Rumi: un derviche que gira, con su falda blanca abierta como una campana y estrellas que giran con él. */
const derviche = (c: string) => inv((core) => {
  const d = new THREE.Group(), white = solid('#f8f8f0');
  const skirt = new THREE.Mesh(new THREE.ConeGeometry(2, 2.6, 24, 1, true), new THREE.MeshStandardMaterial({ color: '#f8f8f0', side: THREE.DoubleSide })); skirt.position.y = 1.4; d.add(skirt);
  const torso = cyl(0.45, 0.55, 1.4, white, 12); torso.position.y = 3.3; d.add(torso);
  const head = ball(0.4, solid('#c8966a'), 12); head.position.y = 4.3; d.add(head);
  const hat = cyl(0.28, 0.34, 1, solid('#a8866a'), 12); hat.position.y = 5; d.add(hat);
  for (const s of [-1, 1]) { const arm = box(1.5, 0.22, 0.22, white); arm.position.set(s * 1, 3.7 + s * 0.3, 0); arm.rotation.z = s * 0.4; d.add(arm); }
  core.add(d);
  const stars = motes(80, c, 0.3, (i) => new THREE.Vector3(Math.cos(i) * (2.5 + (i % 4)), 0.5 + (i % 7) * 0.7, Math.sin(i) * (2.5 + (i % 4))));
  core.add(stars, ringFlat(2.2, 2.5, glow(c, 0.4)));
  return (_k, t) => { d.rotation.y = t * 4; skirt.scale.set(1 + Math.sin(t * 2) * 0.05, 1, 1 + Math.sin(t * 2) * 0.05); stars.rotation.y = t * 0.8; };
});

/** Hildegarda de Bingen: una de sus visiones. Un mandala de anillos de colores que giran en sentidos opuestos. */
const mandala = (c: string) => inv((core) => {
  const COL = ['#ffd23d', '#c83a5a', '#3a6ac8', '#6ad86a', c, '#ffffff'];
  const rings: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.5 + i * 0.55, 0.9 + i * 0.55, 6 + i * 2), new THREE.MeshBasicMaterial({ color: COL[i], transparent: true, opacity: 0.7, side: THREE.DoubleSide })); rings.push(r); }
  const g = new THREE.Group(); g.add(...rings); g.position.y = 2.8; g.rotation.x = -0.7; core.add(g);
  const center = ball(0.45, glow('#ffffff', 1), 12); center.position.y = 2.8; core.add(center);
  return (_k, t) => rings.forEach((r, i) => { r.rotation.z = t * (0.3 + i * 0.1) * (i % 2 ? 1 : -1); });
});

export const BUILDERS3 = {
  bombilla, maquina_diferencias: maquinaDiferencias, pinguino, smartphone, computadora, letra_c: letraC, plus_plus: plusPlus, celular,
  astrolabio, diagrama_feynman: diagramaFeynman, punto_azul: puntoAzul, triangulo, colibri_nazca: colibriNazca, infinito, bosque,
  corona_flores: coronaFlores, guitarra, molinos, heraldos, quipu, maquina_escribir: maquinaEscribir,
  faro, illimani, preguntas, bambu, acueducto, avion, polo, derviche, mandala,
};
