// Invocaciones (cuarta tanda): las de los Raros. Las más chicas, pero cada una con lo suyo. Mismo formato que
// world/invocaciones2.ts. La de Carrión se cuenta con respeto: la jeringa con la que se inoculó la verruga para
// estudiarla y las titiras (los mosquitos que la transmiten), no su muerte.
import * as THREE from 'three';
import { ball, box, cyl, flat, glow, inv, motes, ringFlat, solid } from './invoca_util';

/** Pedro Paulet: su motor de combustible líquido (1895), la tobera encendida con llama azul que ruge. */
const motorPaulet = (c: string) => inv((core) => {
  const steel = solid('#9aa0a8', '#3a4048', 0.2);
  const chamber = cyl(0.8, 0.8, 1.6, steel, 16); chamber.position.y = 3.8; core.add(chamber);
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 1.3, 1.8, 20, 1, true), new THREE.MeshStandardMaterial({ color: '#7a8088', side: THREE.DoubleSide })); nozzle.position.y = 2.2; core.add(nozzle);
  for (const s of [-1, 1]) { const pipe = cyl(0.12, 0.12, 2.4, solid('#c8a040'), 8); pipe.position.set(s * 1.1, 4.4, 0); core.add(pipe); const tank = ball(0.5, solid(s > 0 ? '#3a6ac8' : '#c83a2a'), 12); tank.position.set(s * 1.1, 5.7, 0); core.add(tank); }
  const flame = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.6, 14, 1, true), glow('#6ac8ff', 0.85)); flame.rotation.x = Math.PI; flame.position.y = 0.4; core.add(flame);
  const inner = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.6, 10, 1, true), glow('#ffffff', 0.95)); inner.rotation.x = Math.PI; inner.position.y = 0.9; core.add(inner);
  core.add(ringFlat(1.5, 4, glow(c, 0.3)));
  return (_k, t) => { const f = 1 + Math.sin(t * 40) * 0.12; flame.scale.set(f, 1 + Math.sin(t * 33) * 0.15, f); core.position.x = Math.sin(t * 50) * 0.03; };
});

/** Antúnez de Mayolo: el agua del Cañón del Pato que cae y mueve la turbina; la luz sale por los cables. */
const turbina = (c: string) => inv((core) => {
  const rock = solid('#7a6a5a');
  const cliff = box(4, 5, 1.2, rock); cliff.position.set(0, 2.5, -2); core.add(cliff);
  const fall = box(1.2, 4.6, 0.2, glow('#8ad8ff', 0.75)); fall.position.set(0, 2.5, -1.3); core.add(fall);
  const wheel = new THREE.Group();
  wheel.add(new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.12, 8, 24), solid('#5a6068')));
  for (let k = 0; k < 10; k++) { const b = box(0.2, 0.7, 0.5, solid('#8a9098')); const a = (k / 10) * Math.PI * 2; b.position.set(Math.cos(a) * 1.1, Math.sin(a) * 1.1, 0); b.rotation.z = a; wheel.add(b); }
  wheel.position.set(0, 1.2, -0.6); core.add(wheel);
  const house = box(2, 1.4, 1.4, solid('#e0d8c8')); house.position.set(2.4, 0.7, 0.4); core.add(house);
  const sparks: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) { const s = ball(0.18, glow(c, 1), 8); s.userData.i = i; sparks.push(s); core.add(s); }
  const spray = motes(80, '#e0f4ff', 0.2, () => new THREE.Vector3((Math.random() - 0.5) * 2.5, Math.random() * 1.2, -1 + Math.random()));
  core.add(spray, flat(5, glow('#1a5a8a', 0.3)));
  return (_k, t) => { wheel.rotation.z = -t * 4; spray.rotation.y = t; sparks.forEach((s) => { const i = s.userData.i as number, u = (t * 0.6 + i / 8) % 1, a = (i / 8) * Math.PI * 2; s.position.set(2.4 + Math.cos(a) * u * 4, 1.6 + u * 2.5, 0.4 + Math.sin(a) * u * 4); }); };
});

/** Rosalind Franklin: la doble hélice del ADN que gira, con la cruz de la Fotografía 51 detrás. */
const foto51 = (c: string) => inv((core) => {
  const helix = new THREE.Group();
  for (let i = 0; i < 22; i++) {
    const a = i * 0.55, y = i * 0.25;
    const p1 = ball(0.2, solid('#6ac8ff'), 8), p2 = ball(0.2, solid('#ff8a6a'), 8);
    p1.position.set(Math.cos(a) * 1, y, Math.sin(a) * 1); p2.position.set(-Math.cos(a) * 1, y, -Math.sin(a) * 1);
    const rung = box(2, 0.07, 0.07, solid(i % 2 ? '#ffd23d' : '#6ad86a')); rung.position.y = y; rung.rotation.y = -a;
    helix.add(p1, p2, rung);
  }
  helix.position.y = 0.4; core.add(helix);
  const plate = new THREE.Group();
  plate.add(new THREE.Mesh(new THREE.CircleGeometry(2.4, 32), new THREE.MeshBasicMaterial({ color: '#0a0a12', transparent: true, opacity: 0.8 })));
  for (const s of [-1, 1]) for (let k = 1; k <= 5; k++) for (const u of [-1, 1]) { const d = ball(0.12, glow(c, 0.9), 6); d.position.set(s * k * 0.3 * 0.7, u * k * 0.4, 0.02); plate.add(d); }
  plate.position.set(0, 3, -2.2); core.add(plate);
  return (_k, t) => { helix.rotation.y = t * 1.2; };
});

/** Hedy Lamarr: el salto de frecuencia. Barras de radio que saltan de canal en canal, como su piano de 88 teclas. */
const saltoFrecuencia = (c: string) => inv((core) => {
  const keys: THREE.Mesh[] = [];
  for (let i = 0; i < 22; i++) { const k = box(0.3, 0.2, 1.4, solid(i % 7 === 2 || i % 7 === 5 ? '#1a1a1e' : '#f4f4f0')); k.position.set(-3.3 + i * 0.32, 0.2, 2.5); keys.push(k); core.add(k); }
  const bars: THREE.Mesh[] = [];
  for (let i = 0; i < 12; i++) { const b = box(0.4, 1, 0.4, glow(i % 2 ? c : '#ffffff', 0.85)); b.position.set(-3.3 + i * 0.6, 0, 0); bars.push(b); core.add(b); }
  const tower = cyl(0.1, 0.2, 4.5, solid('#8a8a92'), 6); tower.position.set(0, 2.25, -2); core.add(tower);
  const waves: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) { const w = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 6, 28), glow(c, 0.7)); w.rotation.x = Math.PI / 2; w.position.set(0, 4.5, -2); waves.push(w); core.add(w); }
  return (_k, t) => {
    const hop = Math.floor(t * 4);
    bars.forEach((b, i) => { const h = 0.3 + ((hop * 7 + i * 13) % 11 === 0 ? 3 : ((hop + i) % 5) * 0.25); b.scale.y = h; b.position.y = h / 2; });
    keys.forEach((k, i) => { k.position.y = 0.2 - ((hop * 5 + i * 3) % 22 === 0 ? 0.12 : 0); });
    waves.forEach((w, i) => { const u = (t * 0.6 + i / 3) % 1; w.scale.setScalar(0.3 + u * 3); (w.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - u); });
  };
});

/** Gregor Mendel: plantas de guisante que crecen, con vainas que se abren; tres verdes por cada amarilla. */
const guisantes = (c: string) => inv((core) => {
  const plants: THREE.Group[] = [];
  for (let i = 0; i < 8; i++) {
    const p = new THREE.Group(), a = (i / 8) * Math.PI * 2;
    const stem = cyl(0.06, 0.08, 2.2, solid('#4a8a3a'), 5); stem.position.y = 1.1; p.add(stem);
    for (let l = 0; l < 3; l++) { const leaf = ball(0.3, solid('#6ab84a'), 6); leaf.scale.set(1, 0.3, 0.6); leaf.position.set(l % 2 ? 0.3 : -0.3, 0.6 + l * 0.6, 0); p.add(leaf); }
    const pod = new THREE.Group();
    const shell = ball(0.3, solid('#6ab84a'), 8); shell.scale.set(2, 0.6, 0.8); pod.add(shell);
    for (let k = 0; k < 4; k++) { const pea = ball(0.12, solid(i % 4 === 3 ? '#f0d040' : '#6ad86a'), 6); pea.position.set(-0.36 + k * 0.24, 0.12, 0); pod.add(pea); }
    pod.position.set(0.3, 2, 0); p.add(pod);
    p.position.set(Math.cos(a) * 3.4, 0, Math.sin(a) * 3.4); p.userData.i = i; plants.push(p); core.add(p);
  }
  const grid = new THREE.Group();
  for (let x = 0; x < 2; x++) for (let y = 0; y < 2; y++) { const cell = box(0.9, 0.9, 0.08, glow(x + y === 2 ? '#f0d040' : '#6ad86a', 0.75)); cell.position.set(x - 0.5, y - 0.5, 0); grid.add(cell); }
  grid.position.y = 3.2; core.add(grid, flat(4.5, glow(c, 0.15)));
  return (k, t) => { plants.forEach((p, i) => { p.scale.setScalar(Math.max(0.01, Math.min(1, (k - i * 0.03) / 0.15))); p.rotation.z = Math.sin(t * 2 + i) * 0.06; }); grid.rotation.y = Math.sin(t) * 0.6; };
});

/** Julio C. Tello: las cabezas clavas de Chavín, que salen de la tierra alrededor y miran hacia adentro. */
const cabezasClavas = (c: string) => inv((core) => {
  const stone = solid('#9a8e7e'), dark = solid('#4a4238'), heads: THREE.Group[] = [];
  for (let i = 0; i < 7; i++) {
    const h = new THREE.Group(), a = (i / 7) * Math.PI * 2;
    h.add(box(1.4, 1.5, 1.3, stone));
    for (const s of [-1, 1]) { const eye = box(0.35, 0.3, 0.1, dark); eye.position.set(s * 0.35, 0.25, 0.66); h.add(eye); const pupil = box(0.12, 0.12, 0.1, solid('#1a1a1a')); pupil.position.set(s * 0.35, 0.3, 0.7); h.add(pupil); const fang = box(0.12, 0.35, 0.1, solid('#e8e0d0')); fang.position.set(s * 0.25, -0.45, 0.66); h.add(fang); }
    const mouth = box(0.9, 0.12, 0.1, dark); mouth.position.set(0, -0.3, 0.66); h.add(mouth);
    const nose = box(0.3, 0.3, 0.2, stone); nose.position.set(0, 0, 0.72); h.add(nose);
    const tenon = box(0.5, 1.2, 0.5, stone); tenon.position.set(0, 0, -1.1); h.add(tenon);
    h.position.set(Math.cos(a) * 4, 0, Math.sin(a) * 4); h.rotation.y = -a - Math.PI / 2; h.userData.i = i; heads.push(h); core.add(h);
  }
  core.add(ringFlat(3.4, 4.6, solid('#6a5e4e')), flat(3.4, glow(c, 0.2)));
  return (k, t) => heads.forEach((h, i) => { const up = Math.min(1, Math.max(0, (k - i * 0.04) / 0.15)); h.position.y = -1 + up * 1.9 + Math.sin(t * 2 + i) * 0.05; });
});

/** Daniel Alcides Carrión: la jeringa con que se inoculó para estudiar la verruga, y las titiras que la transmiten. */
const titiras = (c: string) => inv((core) => {
  const syr = new THREE.Group();
  const barrel = cyl(0.45, 0.45, 3, glow('#e8f4ff', 0.45), 16); syr.add(barrel);
  const liquid = cyl(0.38, 0.38, 1.6, glow(c, 0.8), 14); liquid.position.y = -0.6; syr.add(liquid);
  const plunger = cyl(0.08, 0.08, 1.6, solid('#c8c8d0'), 6); plunger.position.y = 2; syr.add(plunger);
  const thumb = cyl(0.5, 0.5, 0.1, solid('#c8c8d0'), 12); thumb.position.y = 2.8; syr.add(thumb);
  const needle = cyl(0.03, 0.03, 1.4, solid('#e0e0e8'), 6); needle.position.y = -2.2; syr.add(needle);
  syr.position.y = 3.3; syr.rotation.z = 0.3; core.add(syr);
  const flies: THREE.Group[] = [];
  for (let i = 0; i < 18; i++) {
    const f = new THREE.Group(); f.add(ball(0.08, solid('#8a7a5a'), 6));
    for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CircleGeometry(0.14, 6), new THREE.MeshBasicMaterial({ color: '#e8e8e0', side: THREE.DoubleSide, transparent: true, opacity: 0.7 })); w.position.x = s * 0.12; w.userData.s = s; f.add(w); }
    f.userData.i = i; flies.push(f); core.add(f);
  }
  core.add(flat(4, glow(c, 0.2)));
  return (_k, t) => { syr.rotation.y = Math.sin(t) * 0.4; flies.forEach((f) => { const i = f.userData.i as number, a = t * (1.2 + (i % 4) * 0.3) + i; f.position.set(Math.cos(a) * (2 + (i % 5) * 0.4), 1 + ((i * 0.37 + t * 0.3) % 3), Math.sin(a * 1.3) * (2 + (i % 3) * 0.5)); f.children.forEach((w) => { if (w.userData.s) w.rotation.y = (w.userData.s as number) * Math.sin(t * 40) * 0.8; }); }); };
});

/** Homero: la nave negra de Ulises, con los ojos pintados en la proa y la vela hinchada, que se mece sobre el mar
 *  color de vino mientras los remos bogan al compás del canto. */
const naveUlises = (c: string) => inv((core) => {
  const ship = new THREE.Group();
  const hull = box(5, 0.9, 1.4, solid('#1e1a18')); ship.add(hull);
  const prow = box(0.6, 1.8, 0.8, solid('#1e1a18')); prow.position.set(2.6, 0.6, 0); prow.rotation.z = -0.35; ship.add(prow);
  const stern = box(0.6, 1.4, 0.8, solid('#1e1a18')); stern.position.set(-2.6, 0.5, 0); stern.rotation.z = 0.4; ship.add(stern);
  const rim = box(5, 0.12, 1.5, solid('#8a2a1a')); rim.position.y = 0.45; ship.add(rim);
  for (const z of [-0.72, 0.72]) { const eye = ball(0.16, solid('#f4f0e8'), 10); eye.position.set(2.2, 0.15, z); ship.add(eye); const pupil = ball(0.08, solid('#1a1a1a'), 8); pupil.position.set(2.28, 0.15, z * 1.08); ship.add(pupil); }
  const mast = cyl(0.08, 0.08, 3.6, solid('#5a3a1a'), 8); mast.position.y = 2.1; ship.add(mast);
  const sail = box(0.08, 2.2, 2.6, solid('#e8dcc0')); sail.position.y = 2.6; ship.add(sail);
  const stripe = box(0.1, 0.3, 2.62, solid('#8a2a1a')); stripe.position.y = 3.2; ship.add(stripe);
  const oars: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const o = box(0.08, 0.08, 1.6, solid('#a8885a')); o.position.set(-1.8 + i * 0.7, 0, s * 1.4); o.userData.s = s; o.userData.i = i; oars.push(o); ship.add(o); }
  ship.position.y = 1; core.add(ship);
  const sea = flat(4.5, glow(c, 0.35)); core.add(sea);
  core.add(ringFlat(3.6, 4.6, glow('#4a1a3a', 0.5)));
  core.add(motes(30, '#ffd86a', 0.12, (i) => new THREE.Vector3(Math.cos(i) * (2 + (i % 4)), 2 + (i % 5) * 0.6, Math.sin(i * 1.7) * (2 + (i % 3)))));
  return (_k, t) => {
    ship.rotation.z = Math.sin(t * 1.4) * 0.08; ship.rotation.x = Math.sin(t * 1.1) * 0.05; ship.position.y = 1 + Math.sin(t * 2) * 0.12;
    oars.forEach((o) => { o.rotation.y = Math.sin(t * 3 + (o.userData.i as number) * 0.2) * 0.35 * (o.userData.s as number); });
  };
});

/** Euclides: los Elementos. Un rollo de papiro se abre en el aire y en él se dibuja, con luz, la primera proposición:
 *  dos círculos de igual radio, uno con centro en A y otro en B, y el triángulo de lados iguales donde se cortan. */
const elementosEuclides = (c: string) => inv((core) => {
  const page = new THREE.Group();
  const papiro = box(4.2, 2.8, 0.06, solid('#e8dcb8')); page.add(papiro);
  for (const s of [-1, 1]) { const rod = cyl(0.14, 0.14, 3.1, solid('#8a6a3a'), 10); rod.position.x = s * 2.15; page.add(rod); }
  const R = 0.8, A = new THREE.Vector3(-R / 2, -0.35, 0.06), B = new THREE.Vector3(R / 2, -0.35, 0.06), C = new THREE.Vector3(0, -0.35 + R * Math.sqrt(3) / 2, 0.06);
  const rings: THREE.Mesh[] = [];
  for (const P of [A, B]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.035, 6, 40), glow(c, 0.95)); ring.position.copy(P); ring.scale.setScalar(0.01); rings.push(ring); page.add(ring); }
  const lados: THREE.Mesh[] = [];
  for (const [P, Q] of [[A, B], [A, C], [B, C]]) {
    const len = P.distanceTo(Q), seg = box(len, 0.06, 0.02, glow('#ffd86a', 1));
    seg.position.copy(P.clone().add(Q).multiplyScalar(0.5)); seg.rotation.z = Math.atan2(Q.y - P.y, Q.x - P.x); seg.scale.x = 0.01; lados.push(seg); page.add(seg);
  }
  for (const P of [A, B, C]) { const dot = ball(0.07, solid('#2a2018'), 8); dot.position.copy(P); page.add(dot); }
  page.position.y = 3; core.add(page);
  core.add(ringFlat(2.6, 3.4, glow(c, 0.35)));
  core.add(motes(26, '#d8f0e4', 0.1, (i) => new THREE.Vector3(Math.cos(i * 1.3) * (1.5 + (i % 4) * 0.6), 1 + (i % 6) * 0.7, Math.sin(i * 0.9) * (1.5 + (i % 3) * 0.7))));
  return (k, t) => {
    page.rotation.y = Math.sin(t * 0.7) * 0.35; page.position.y = 3 + Math.sin(t * 1.6) * 0.1;
    const a = Math.min(1, Math.max(0.01, (k - 0.05) / 0.3)), b = Math.min(1, Math.max(0.01, (k - 0.35) / 0.25));
    rings.forEach((r) => r.scale.setScalar(a));
    lados.forEach((l) => { l.scale.x = b; });
  };
});

/** Hipócrates: el plátano de Cos. Crece un árbol enorme, y de su copa caen hojas que curan; al pie, el bastón de
 *  Asclepio con su única serpiente. */
const platanoCos = (c: string) => inv((core) => {
  const tree = new THREE.Group();
  const bark = solid('#b8a888');
  const trunk = cyl(0.45, 0.8, 3.2, bark, 9); trunk.position.y = 1.6; tree.add(trunk);
  for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2, r = cyl(0.14, 0.26, 1.9, bark, 7); r.position.set(Math.cos(a) * 0.75, 3.5, Math.sin(a) * 0.75); r.rotation.set(Math.sin(a) * 0.8, 0, -Math.cos(a) * 0.8); tree.add(r); }
  const greens = ['#5a9a3e', '#6aaa48', '#4a8a36'];
  for (let k = 0; k < 11; k++) { const a = k * 2.4, d = k === 0 ? 0 : 1.1 + (k % 3) * 0.45, m = ball(0.95 + (k % 3) * 0.2, solid(greens[k % 3], greens[k % 3], 0.25), 8); m.position.set(Math.cos(a) * d, 4.6 + (k % 4) * 0.35, Math.sin(a) * d); tree.add(m); }
  core.add(tree);
  // El bastón con la serpiente
  const staff = new THREE.Group();
  const rod = cyl(0.07, 0.09, 2.6, solid('#7a5230'), 7); rod.position.y = 1.3; staff.add(rod);
  for (let k = 0; k < 30; k++) { const a = k * 0.6, s = ball(k > 27 ? 0.16 : 0.11, solid(k > 27 ? '#7ac060' : '#4a9a4a', '#4a9a4a', 0.3), 7); s.position.set(Math.cos(a) * 0.2, 0.3 + k * 0.07, Math.sin(a) * 0.2); staff.add(s); }
  staff.position.set(0, 0, 2); core.add(staff);
  const leaves: THREE.Mesh[] = [];
  for (let i = 0; i < 26; i++) { const l = box(0.2, 0.03, 0.2, glow(i % 3 ? '#c8f08a' : c, 0.95)); leaves.push(l); core.add(l); }
  core.add(ringFlat(2.6, 3.3, glow(c, 0.4)));
  return (k, t) => {
    tree.scale.setScalar(Math.min(1, 0.2 + k * 4)); tree.rotation.y = Math.sin(t * 0.5) * 0.08; staff.rotation.y = t * 0.9;
    leaves.forEach((l, i) => { const u = (t * 0.28 + i * 0.137) % 1, a = i * 2.4 + t * 0.4; l.position.set(Math.cos(a) * (1 + (i % 5) * 0.45), 4.6 * (1 - u), Math.sin(a) * (1 + (i % 5) * 0.45)); l.rotation.set(t * 2 + i, i, t + i); });
  };
});

export const BUILDERS4 = {
  motor_paulet: motorPaulet, turbina, foto51, salto_frecuencia: saltoFrecuencia, guisantes, cabezas_clavas: cabezasClavas, titiras, nave_ulises: naveUlises, elementos_euclides: elementosEuclides, platano_cos: platanoCos,
};
