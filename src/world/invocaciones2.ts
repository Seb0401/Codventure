// Invocaciones (segunda tanda): las de los demás Legendarios. Arte, poder, tecnología, medicina, deporte, economía e
// inventos sin autor. Las de Oppenheimer, Hitler y Stalin son sobrias a propósito: muestran el daño o la advertencia,
// nunca nada heroico ni símbolos de sus regímenes. Mismo formato que world/invocaciones.ts.
import * as THREE from 'three';

import { ball, box, cyl, flat, glow, inv, motes, pop, ringFlat, solid } from './invoca_util';

// ===================== Arte =====================

/** Mozart: la flauta mágica, dorada, flotando, y una espiral de notas que sale de ella. */
const flautaMagica = (c: string) => inv((core) => {
  const gold = solid('#e8c040', '#8a6a10', 0.4);
  const flute = new THREE.Group();
  const tube = cyl(0.22, 0.22, 6, gold, 16); tube.rotation.z = Math.PI / 2; flute.add(tube);
  for (let i = 0; i < 6; i++) { const h = cyl(0.1, 0.1, 0.05, solid('#2a1e10'), 8); h.position.set(-1.6 + i * 0.6, 0.22, 0); flute.add(h); }
  flute.position.y = 3.5; core.add(flute);
  const notes = new THREE.Group();
  for (let i = 0; i < 18; i++) {
    const n = new THREE.Group();
    n.add(ball(0.22, glow(i % 2 ? c : '#fff6c0', 0.95), 10));
    const st = box(0.05, 0.6, 0.05, glow('#fff6c0', 0.9)); st.position.set(0.18, 0.3, 0); n.add(st);
    n.userData.i = i; notes.add(n);
  }
  core.add(notes, ringFlat(0.5, 5, glow(c, 0.2)));
  return (_k, t) => {
    flute.rotation.y = t * 0.7; flute.position.y = 3.5 + Math.sin(t * 2) * 0.3;
    notes.children.forEach((n) => { const i = n.userData.i as number, a = t * 1.5 + i * 0.6, r = 1.5 + ((t * 0.8 + i * 0.25) % 4.5); n.position.set(Math.cos(a) * r, 2 + Math.sin(a * 2) * 0.8 + i * 0.12, Math.sin(a) * r); });
  };
});

/** Beethoven: la Novena. Las ondas de sonido que él ya no podía oír, pero sentía: anillos que suben y se agrandan. */
const novena = (c: string) => inv((core) => {
  const rings: THREE.Mesh[] = [];
  for (let i = 0; i < 7; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.08, 8, 48), glow(i % 2 ? c : '#ffffff', 0.7)); r.rotation.x = Math.PI / 2; rings.push(r); core.add(r); }
  // Un piano de cola negro al centro
  const piano = new THREE.Group();
  piano.add(box(2.4, 0.5, 1.4, solid('#1a1a1e')));
  const lid = box(2.4, 0.06, 1.4, solid('#2a2a30')); lid.position.set(0, 0.6, -0.4); lid.rotation.x = -0.6; piano.add(lid);
  const keys = box(2.2, 0.08, 0.3, solid('#f8f8f0')); keys.position.set(0, 0.28, 0.75); piano.add(keys);
  for (const x of [-1, 1]) { const leg = box(0.15, 1, 0.15, solid('#1a1a1e')); leg.position.set(x, -0.6, 0); piano.add(leg); }
  piano.position.y = 1.1; core.add(piano);
  return (_k, t) => rings.forEach((r, i) => { const u = (t * 0.45 + i / 7) % 1; r.scale.setScalar(0.8 + u * 5); r.position.y = 0.3 + u * 2.5; (r.material as THREE.MeshBasicMaterial).opacity = 0.75 * (1 - u); });
});

/** Shakespeare: el teatro El Globo, de madera, redondo, con su escenario; las máscaras flotan arriba. */
const teatroGlobo = (c: string) => inv((core) => {
  const wood = solid('#a87a4a'), plaster = solid('#f0e8d4'), thatch = solid('#c8a058');
  const N = 20;
  for (let i = 0; i < N; i++) {
    if (i === 0 || i === 1) continue; // la boca del escenario, hacia la cámara
    const a = (i / N) * Math.PI * 2, x = Math.sin(a) * 4, z = Math.cos(a) * 4;
    const wall = box(1.3, 3, 0.4, i % 2 ? plaster : wood); wall.position.set(x, 1.5, z); wall.rotation.y = a; core.add(wall);
    const roof = box(1.4, 0.3, 1.2, thatch); roof.position.set(Math.sin(a) * 4.2, 3.1, Math.cos(a) * 4.2); roof.rotation.y = a; core.add(roof);
  }
  const stage = box(3, 0.6, 2, wood); stage.position.set(0, 0.3, -2); core.add(stage);
  const masks = new THREE.Group();
  for (const [s, col] of [[-1, '#f8e8a0'], [1, c]] as const) {
    const m = ball(0.7, solid(col, col, 0.3), 14); m.scale.z = 0.4; m.position.x = s * 0.9;
    for (const e of [-0.25, 0.25]) { const eye = box(0.18, 0.12, 0.1, solid('#1a1a1a')); eye.position.set(s * 0.9 + e, 0.15, 0.3); masks.add(eye); }
    const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.05, 6, 12, Math.PI), solid('#1a1a1a')); mouth.position.set(s * 0.9, -0.2, 0.3); mouth.rotation.z = s > 0 ? 0 : Math.PI; masks.add(mouth);
    masks.add(m);
  }
  masks.position.y = 5; core.add(masks);
  return (_k, t) => { masks.rotation.y = Math.sin(t) * 0.4; masks.position.y = 5 + Math.sin(t * 2) * 0.2; };
});

/** Van Gogh: La noche estrellada. Remolinos azules y amarillos que giran sobre la arena, estrellas enormes y un ciprés. */
const nocheEstrellada = (c: string) => inv((core) => {
  const swirls: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const s = new THREE.Mesh(new THREE.TorusGeometry(1.2 + i * 0.9, 0.18, 6, 40, Math.PI * 1.6), glow(i % 2 ? '#3a6ad8' : '#8ac8ff', 0.6));
    s.rotation.x = Math.PI / 2; s.position.y = 2.6 + i * 0.12; swirls.push(s); core.add(s);
  }
  const stars: THREE.Mesh[] = [];
  for (let i = 0; i < 7; i++) {
    const st = ball(0.45, glow('#ffe060', 0.95), 10), halo = ball(0.9, glow(c, 0.35), 10); st.add(halo);
    const a = (i / 7) * Math.PI * 2; st.position.set(Math.cos(a) * 4, 3.2 + (i % 2) * 0.6, Math.sin(a) * 4);
    stars.push(st); core.add(st);
  }
  const moon = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.3, 8, 20, Math.PI * 1.3), glow('#ffd23d', 0.95)); moon.position.set(0, 4.4, 0); core.add(moon);
  // El ciprés: una llama oscura que sube
  for (let k = 0; k < 5; k++) { const cy = new THREE.Mesh(new THREE.ConeGeometry(0.9 - k * 0.12, 1.6, 7), solid(k % 2 ? '#1e3a28' : '#2a4a30')); cy.position.set(-3, 0.8 + k * 1.1, 2); core.add(cy); }
  return (_k, t) => { swirls.forEach((s, i) => { s.rotation.z = t * (0.6 + i * 0.25) * (i % 2 ? -1 : 1); }); stars.forEach((s, i) => s.scale.setScalar(1 + Math.sin(t * 4 + i) * 0.2)); };
});

/** Miguel Ángel: la creación de Adán, de la bóveda de la Sixtina. Dos brazos enormes se acercan desde los lados, el
 *  de la izquierda tendido y el de la derecha envuelto en un manto rojo, hasta que los índices casi se tocan: entre
 *  ellos salta la chispa. Arriba, un pedazo de bóveda pintada. */
const creacion = (c: string) => inv((core) => {
  const skin = solid('#e8c098'), skin2 = solid('#dcae88');
  const brazo = (lado: 1 | -1, piel: THREE.Material) => {
    const g = new THREE.Group();
    const upper = cyl(0.42, 0.36, 2.6, piel, 10); upper.rotation.z = Math.PI / 2; upper.position.x = lado * 2.4; g.add(upper);
    const fore = cyl(0.34, 0.28, 2.2, piel, 10); fore.rotation.z = Math.PI / 2; fore.position.x = lado * 0.6; g.add(fore);
    const hand = box(0.7, 0.28, 0.6, piel); hand.position.x = lado * -0.75; g.add(hand);
    const finger = cyl(0.08, 0.08, 0.75, piel, 8); finger.rotation.z = Math.PI / 2; finger.position.x = lado * -1.45; g.add(finger);
    return g;
  };
  const adan = brazo(-1, skin); adan.rotation.z = -0.15; core.add(adan);
  const dios = brazo(1, skin2); core.add(dios);
  const manto = ball(1.5, solid('#c8402a'), 16); manto.scale.set(1.4, 0.8, 1); manto.position.set(4.6, 0.2, 0); dios.add(manto);
  const spark = ball(0.25, glow('#ffffff', 0.95), 12), halo = ball(0.6, glow(c, 0.45), 12); spark.add(halo); core.add(spark);
  // El pedazo de bóveda, con su marco de piedra pintada
  const boveda = box(10, 0.2, 4, solid('#e8dcc0')); boveda.position.y = 6; core.add(boveda);
  for (const x of [-5, 5]) { const f = box(0.3, 0.25, 4.2, solid('#b8a888')); f.position.set(x, 5.9, 0); core.add(f); }
  core.add(ringFlat(3.5, 4.2, glow(c, 0.3)));
  return (k, t) => {
    const near = Math.min(1, k / 0.5), gap = 0.25 + (1 - near) * 3;
    adan.position.set(-gap - 1.9, 3.2, 0); dios.position.set(gap + 1.9, 3.4, 0);
    spark.position.set(0, 3.3, 0); spark.scale.setScalar(near >= 1 ? 1 + Math.sin(t * 10) * 0.35 : 0.01);
  };
});

// ===================== Filosofía =====================

/** Platón: los sólidos platónicos (tetraedro, cubo, octaedro, dodecaedro, icosaedro), las formas perfectas, girando. */
const solidos = (c: string) => inv((core) => {
  const geos = [new THREE.TetrahedronGeometry(1), new THREE.BoxGeometry(1.3, 1.3, 1.3), new THREE.OctahedronGeometry(1), new THREE.DodecahedronGeometry(1), new THREE.IcosahedronGeometry(1)];
  const COL = ['#ff6a4a', '#8ad8ff', '#ffe680', c, '#6ad86a'];
  const items = geos.map((g, i) => {
    const grp = new THREE.Group();
    grp.add(new THREE.Mesh(g, glow(COL[i], 0.35)));
    grp.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: COL[i] })));
    core.add(grp); return grp;
  });
  const center = ball(0.7, glow('#ffffff', 0.9), 16); center.position.y = 3.2; core.add(center, ringFlat(3.6, 4, glow(c, 0.3)));
  return (_k, t) => items.forEach((g, i) => { const a = t * 0.8 + (i / 5) * Math.PI * 2; g.position.set(Math.cos(a) * 3.3, 3.2 + Math.sin(t * 2 + i) * 0.5, Math.sin(a) * 3.3); g.rotation.set(t * (1 + i * 0.2), t * 0.7, 0); });
});

// ===================== Poder =====================

/** Napoleón: el Arco de Triunfo (lo mandó a construir) que se levanta, con banderas y cañones a los lados. */
const arcoTriunfo = (c: string) => inv((core) => {
  const stone = solid('#e8dcc0');
  for (const x of [-1.6, 1.6]) { const p = box(1.4, 4.2, 1.6, stone); p.position.set(x, 2.1, 0); core.add(p); }
  const top = box(4.6, 1.3, 1.8, stone); top.position.y = 4.85; core.add(top);
  const cornice = box(4.9, 0.2, 2, solid('#f4ead8')); cornice.position.y = 5.6; core.add(cornice);
  const arch = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.2, 6, 16, Math.PI), stone); arch.position.set(0, 3.4, 0.7); core.add(arch);
  for (const s of [-1, 1]) {
    const cannon = new THREE.Group();
    const barrel = cyl(0.25, 0.32, 2, solid('#2a2a2a')); barrel.rotation.x = Math.PI / 2 - 0.3; barrel.position.y = 0.7; cannon.add(barrel);
    for (const z of [-0.5, 0.5]) { const w = cyl(0.5, 0.5, 0.15, solid('#6a4a2a'), 12); w.rotation.z = Math.PI / 2; w.position.set(z * 0.8, 0.5, 0); cannon.add(w); }
    cannon.position.set(s * 4, 0, 1.5); core.add(cannon);
    const pole = cyl(0.05, 0.05, 3.5, solid('#4a3a2a')); pole.position.set(s * 3, 1.75, -1.2); core.add(pole);
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.9), new THREE.MeshStandardMaterial({ color: s > 0 ? c : '#2a4ac8', side: THREE.DoubleSide })); flag.position.set(s * 3 + 0.7, 3.0, -1.2); flag.userData.flag = true; core.add(flag);
  }
  return (k, t) => { core.position.y = -6 * Math.max(0, 1 - k / 0.2); core.children.forEach((o) => { if (o.userData.flag) o.rotation.y = Math.sin(t * 4) * 0.3; }); };
}, false);

/** Pachacútec: los andenes incas y los muros de piedra que encajan sin mezcla, con el disco de oro de Inti arriba. */
const andenes = (c: string) => inv((core) => {
  const stone = solid('#9a8a78'), grass = solid('#6aa84a');
  const tiers: THREE.Group[] = [];
  for (let i = 0; i < 4; i++) {
    const tier = new THREE.Group(), r = 6 - i * 1.3;
    for (let k = 0; k < 18; k++) { const a = (k / 18) * Math.PI * 2; const b = box(r * 0.36, 0.8, 0.7, k % 3 ? stone : solid('#8a7a68')); b.position.set(Math.cos(a) * r, 0.4, Math.sin(a) * r); b.rotation.y = -a + Math.PI / 2; tier.add(b); }
    const top = flat(r, grass, 0.8); tier.add(top);
    tier.position.y = i * 0.8; tiers.push(tier); core.add(tier);
  }
  const inti = new THREE.Group();
  inti.add(new THREE.Mesh(new THREE.CircleGeometry(1.3, 24), solid('#e8c040', '#c89a20', 0.6)));
  for (let k = 0; k < 16; k++) { const ray = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.9, 4), solid('#e8c040', '#c89a20', 0.6)); const a = (k / 16) * Math.PI * 2; ray.position.set(Math.cos(a) * 1.7, Math.sin(a) * 1.7, 0); ray.rotation.z = a - Math.PI / 2; inti.add(ray); }
  const halo = ball(2.4, glow(c, 0.25)); inti.add(halo);
  inti.position.y = 6.2; core.add(inti);
  return (k, t) => { tiers.forEach((tr, i) => { tr.scale.y = Math.max(0.01, Math.min(1, (k - i * 0.06) / 0.12)); }); inti.rotation.y = Math.sin(t * 0.8) * 0.5; };
});

/** Hemiunu: la Gran Pirámide se levanta hilada por hilada, con su revestimiento blanco de Tura, y al final baja el
 *  piramidión de oro a la punta; detrás, el disco del Sol. */
const piramide = (c: string) => inv((core) => {
  const lime = solid('#ece2c8'), lime2 = solid('#ddd0b0');
  const N = 8, layers: THREE.Mesh[] = [];
  for (let i = 0; i < N; i++) {
    const w = 9 * (1 - i / N), l = box(w, 0.7, w, i % 2 ? lime : lime2);
    l.position.y = 0.35 + i * 0.7; layers.push(l); core.add(l);
  }
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.1, 4), solid('#e8c040', '#c89a20', 0.7));
  cap.rotation.y = Math.PI / 4; core.add(cap);
  const sun = new THREE.Mesh(new THREE.CircleGeometry(1.6, 28), solid('#ffd860', '#e8a020', 0.8));
  sun.add(ball(2.6, glow(c, 0.25))); sun.position.set(0, 8.5, -3); core.add(sun);
  core.add(ringFlat(5, 6.5, glow(c, 0.25)));
  return (k, t) => {
    layers.forEach((l, i) => { l.scale.y = Math.max(0.01, Math.min(1, (k - i * 0.05) / 0.08)); });
    const drop = Math.max(0, 1 - Math.max(0, k - 0.45) / 0.2);
    cap.position.y = N * 0.7 + 0.55 + drop * 4; cap.rotation.y = Math.PI / 4 + t * (drop > 0 ? 2 : 0.3);
    sun.scale.setScalar(1 + Math.sin(t * 3) * 0.06);
  };
});

/** Gandhi: la rueca (charkha) con la que hilaba su ropa, enorme, y los cristales de sal de la Marcha de la Sal. */
const charkha = (c: string) => inv((core) => {
  const wood = solid('#a87a4a');
  const wheel = new THREE.Group();
  wheel.add(new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.12, 8, 40), wood));
  for (let k = 0; k < 8; k++) { const sp = box(0.08, 4.4, 0.08, wood); sp.rotation.z = (k / 8) * Math.PI; wheel.add(sp); }
  wheel.position.y = 3; core.add(wheel);
  const base = box(5, 0.3, 1.2, wood); base.position.y = 0.4; core.add(base);
  for (const x of [-1.4, 1.4]) { const p = box(0.2, 2.8, 0.2, wood); p.position.set(x * 0.5, 1.6, 0); core.add(p); }
  const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })); thread.rotation.z = Math.PI / 2; thread.position.set(2.5, 1.2, 0); core.add(thread);
  const salt = motes(220, '#ffffff', 0.25, () => new THREE.Vector3((Math.random() - 0.5) * 11, Math.random() * 0.6, (Math.random() - 0.5) * 11));
  core.add(salt, flat(5.5, glow(c, 0.15)));
  return (_k, t) => { wheel.rotation.z = -t * 1.6; };
});

/** Grau: el monitor Huáscar, que sale del mar entre olas, con su torre de cañones y la bandera. */
const huascar = (c: string) => inv((core) => {
  const ship = new THREE.Group(), iron = solid('#2a2e34'), red = solid('#a83a32');
  const hull = box(1.8, 0.9, 7, iron); hull.position.y = 0.6; ship.add(hull);
  const bow = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.6, 4), iron); bow.rotation.x = Math.PI / 2; bow.rotation.y = Math.PI / 4; bow.position.set(0, 0.6, 4.2); ship.add(bow);
  const stripe = box(1.85, 0.15, 7, red); stripe.position.y = 0.2; ship.add(stripe);
  const turret = cyl(0.9, 0.9, 0.9, solid('#3a3e44'), 16); turret.position.set(0, 1.5, 1.6); ship.add(turret);
  for (const x of [-0.3, 0.3]) { const gun = cyl(0.12, 0.14, 1.6, iron); gun.rotation.x = Math.PI / 2; gun.position.set(x, 1.6, 2.6); ship.add(gun); }
  const funnel = cyl(0.35, 0.35, 1.8, solid('#3a3a3a')); funnel.position.set(0, 2, -0.6); ship.add(funnel);
  const mast = cyl(0.06, 0.06, 4, solid('#5a4a3a')); mast.position.set(0, 3, -2); ship.add(mast);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.8), new THREE.MeshStandardMaterial({ color: '#d8282e', side: THREE.DoubleSide }));
  const white = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.8), new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide })); white.position.z = 0.01; flag.add(white);
  flag.position.set(0, 4.4, -2.6); flag.rotation.y = Math.PI / 2; ship.add(flag);
  ship.rotation.y = 0.6; core.add(ship);
  const waves: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) { const w = ringFlat(1, 1.4, glow(i % 2 ? '#8ad8ff' : c, 0.6), 0.1); waves.push(w); core.add(w); }
  core.add(flat(6, glow('#1a4a7a', 0.45)));
  return (k, t) => {
    ship.position.y = -2.5 * Math.max(0, 1 - k / 0.25) + Math.sin(t * 1.6) * 0.15; ship.rotation.z = Math.sin(t * 1.3) * 0.06;
    waves.forEach((w, i) => { const u = (t * 0.4 + i / 4) % 1; w.scale.setScalar(1 + u * 4.5); (w.material as THREE.MeshBasicMaterial).opacity = 0.6 * (1 - u); });
  };
});

/** Túpac Amaru II: un cóndor andino gigante que da vueltas sobre la arena (el símbolo de la rebelión de 1780). */
const condor = (c: string) => inv((core) => {
  const bird = new THREE.Group(), black = solid('#1a1a1e'), white = solid('#f0f0ea');
  const body = ball(0.8, black, 12); body.scale.set(0.8, 0.7, 1.6); bird.add(body);
  const ruff = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.18, 6, 14), white); ruff.position.z = 1.1; bird.add(ruff);
  const head = ball(0.35, solid('#c86a5a'), 10); head.position.set(0, 0.15, 1.5); bird.add(head);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.35, 6), solid('#e8d8a0')); beak.rotation.x = Math.PI / 2; beak.position.set(0, 0.1, 1.85); bird.add(beak);
  const wings: THREE.Group[] = [];
  for (const s of [-1, 1]) {
    const w = new THREE.Group();
    const wing = box(3.8, 0.1, 1.3, black); wing.position.x = s * 1.9; w.add(wing);
    const tipB = box(1.2, 0.11, 1.3, white); tipB.position.set(s * 1.2, 0.02, -0.1); w.add(tipB);
    for (let f = 0; f < 4; f++) { const fe = box(0.8, 0.08, 0.2, black); fe.position.set(s * (3.9 + 0.2), 0, -0.4 + f * 0.3); w.add(fe); }
    w.userData.s = s; wings.push(w); bird.add(w);
  }
  core.add(bird, flat(5, glow(c, 0.15)));
  const shadow = flat(1.8, new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.35, depthWrite: false }), 0.07); core.add(shadow);
  return (_k, t) => {
    const a = t * 0.9;
    bird.position.set(Math.cos(a) * 3.5, 3 + Math.sin(t * 1.5) * 0.4, Math.sin(a) * 3.5); bird.rotation.y = -a; bird.rotation.z = 0.3;
    wings.forEach((w) => { w.rotation.z = w.userData.s * Math.sin(t * 3) * 0.25; });
    shadow.position.set(bird.position.x, 0.07, bird.position.z);
  };
});

/** Bolívar: su espada de Libertador, clavada en la tierra y brillando, con las cinco naciones que liberó como luces. */
const espada = (c: string) => inv((core) => {
  const sword = new THREE.Group(), steel = solid('#d8dce4', '#8a9aa8', 0.3), gold = solid('#e8c040', '#8a6a10', 0.4);
  const blade = box(0.4, 5.5, 0.1, steel); blade.position.y = 2.75; sword.add(blade);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.6, 4), steel); tip.rotation.z = Math.PI; tip.position.y = -0.3; sword.add(tip);
  const guard = box(2, 0.2, 0.3, gold); guard.position.y = 5.6; sword.add(guard);
  const grip = cyl(0.12, 0.12, 1.2, solid('#5a3a20')); grip.position.y = 6.3; sword.add(grip);
  const pommel = ball(0.25, gold, 10); pommel.position.y = 7; sword.add(pommel);
  sword.scale.setScalar(0.85); core.add(sword);
  const lights: THREE.Mesh[] = [];
  ['#ffd23d', '#d8282e', '#2a4ac8', '#ffffff', '#3aa85a'].forEach((col, i) => { const l = ball(0.45, glow(col, 0.9), 12); l.userData.i = i; lights.push(l); core.add(l); });
  core.add(flat(4, glow(c, 0.3)), ringFlat(0.4, 0.9, glow('#ffffff', 0.7)));
  return (k, t) => {
    sword.position.y = 8 * Math.max(0, 1 - k / 0.15);
    lights.forEach((l) => { const a = t * 0.9 + (l.userData.i as number) * (Math.PI * 2 / 5); l.position.set(Math.cos(a) * 2.6, 3 + Math.sin(t * 2 + (l.userData.i as number)) * 0.4, Math.sin(a) * 2.6); });
  };
});

// ===================== Tecnología =====================

/** Grace Hopper: la polilla de 1947, el primer «bug» de verdad (la sacaron de un relé de la Mark II), gigante. */
const polilla = (c: string) => inv((core) => {
  const moth = new THREE.Group();
  const body = ball(0.5, solid('#6a5a4a'), 10); body.scale.set(0.6, 0.6, 2); moth.add(body);
  const wings: THREE.Mesh[] = [];
  for (const s of [-1, 1]) for (const f of [0, 1]) {
    const w = new THREE.Mesh(new THREE.CircleGeometry(1.6 - f * 0.5, 16), new THREE.MeshStandardMaterial({ color: f ? '#a89878' : '#c8b898', side: THREE.DoubleSide, flatShading: true }));
    w.scale.set(1.3, 1, 1); w.rotation.x = -Math.PI / 2; w.position.set(s * 1.7, 0, f ? -0.9 : 0.4); w.userData.s = s;
    const eye = new THREE.Mesh(new THREE.CircleGeometry(0.35, 12), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); eye.position.z = 0.01; w.add(eye);
    wings.push(w); moth.add(w);
  }
  for (const s of [-1, 1]) { const ant = cyl(0.03, 0.03, 1.2, solid('#4a3a2a')); ant.position.set(s * 0.3, 0.4, 1.4); ant.rotation.x = 0.8; ant.rotation.z = s * 0.4; moth.add(ant); }
  moth.position.y = 3.5; core.add(moth);
  // La cinta del cuaderno donde la pegaron: «First actual case of bug being found»
  const tape = box(3, 0.02, 0.8, solid('#f0e8c8')); tape.position.set(0, 0.06, 2.5); core.add(tape);
  const sparks = motes(80, c, 0.2, () => new THREE.Vector3((Math.random() - 0.5) * 9, Math.random() * 6, (Math.random() - 0.5) * 9));
  core.add(sparks);
  return (_k, t) => { moth.position.set(Math.sin(t * 1.3) * 1.5, 2.6 + Math.sin(t * 2.6) * 0.4, Math.cos(t * 0.9) * 0.8 + 0.8); wings.forEach((w) => { w.rotation.z = w.userData.s * Math.sin(t * 12) * 0.4; }); };
});

/** Tim Berners-Lee: la web, una red de nodos que se conectan entre sí y se va encendiendo. */
const redWeb = (c: string) => inv((core) => {
  const nodes: THREE.Vector3[] = [];
  for (let i = 0; i < 22; i++) nodes.push(new THREE.Vector3().randomDirection().multiplyScalar(2.5 + Math.random() * 1.5).add(new THREE.Vector3(0, 2.8, 0)));
  nodes.forEach((p) => { const n = ball(0.22, glow('#ffffff', 0.95), 8); n.position.copy(p); core.add(n); });
  const pts: THREE.Vector3[] = [];
  nodes.forEach((p, i) => nodes.forEach((q, j) => { if (j > i && p.distanceTo(q) < 2.8) pts.push(p, q); }));
  const lines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending }));
  core.add(lines);
  const globe = ball(1, glow(c, 0.3), 16); globe.position.y = 2.8; core.add(globe);
  const wire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.05, 1)), new THREE.LineBasicMaterial({ color: '#ffffff' })); wire.position.y = 2.8; core.add(wire);
  return (k, t) => { core.rotation.y = t * 0.5; (lines.material as THREE.LineBasicMaterial).opacity = 0.4 + 0.5 * Math.abs(Math.sin(t * 3)); lines.geometry.setDrawRange(0, Math.floor(pts.length * Math.min(1, k / 0.35))); };
}, true);

/** Margaret Hamilton: el cohete Saturno V del Apolo 11, despegando con su columna de fuego (el software que ella dirigió llevó a la tripulación a la Luna). */
const cohete = (c: string) => inv((core, obj) => {
  const rocket = new THREE.Group(), white = solid('#f4f4f0'), black = solid('#1a1a1e');
  [[0.9, 3, 0], [0.75, 2, 3], [0.6, 1.2, 5]].forEach(([r, h, y], i) => { const s = cyl(r, r, h, i % 2 ? black : white, 16); s.position.y = y + h / 2; rocket.add(s); });
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.4, 16), white); nose.position.y = 6.9; rocket.add(nose);
  const tower = box(0.08, 1.2, 0.08, solid('#c23c3a')); tower.position.y = 8.1; rocket.add(tower);
  for (let k = 0; k < 4; k++) { const fin = box(0.08, 1, 0.6, black); const a = (k / 4) * Math.PI * 2; fin.position.set(Math.cos(a) * 0.95, 0.5, Math.sin(a) * 0.95); fin.rotation.y = -a; rocket.add(fin); }
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.9, 4, 12, 1, true), glow('#ffb040', 0.8)); flame.rotation.x = Math.PI; flame.position.y = -2; rocket.add(flame);
  const flame2 = new THREE.Mesh(new THREE.ConeGeometry(0.5, 2.5, 10, 1, true), glow('#ffffff', 0.9)); flame2.rotation.x = Math.PI; flame2.position.y = -1.2; rocket.add(flame2);
  rocket.scale.setScalar(0.7); core.add(rocket);
  const smoke = motes(220, '#e8e8e8', 0.6, () => new THREE.Vector3((Math.random() - 0.5) * 9, Math.random() * 1.5, (Math.random() - 0.5) * 9));
  obj.add(smoke, flat(5, glow(c, 0.3)));
  return (k, t) => { rocket.position.y = k < 0.4 ? 0 : (k - 0.4) ** 2 * 16; flame.scale.y = 1 + Math.sin(t * 30) * 0.15; smoke.scale.setScalar(pop(k)); };
});

/** Oppenheimer (sobria): el Reloj del Juicio Final, que los científicos del Proyecto Manhattan crearon en 1947 para
 *  advertir lo cerca que está el mundo de destruirse. Marca casi la medianoche. Gris, frío, sin nada heroico. */
const relojJuicio = (_c: string) => inv((core) => {
  const face = new THREE.Mesh(new THREE.CircleGeometry(3, 48), solid('#d8d8d0'));
  const frame = new THREE.Mesh(new THREE.TorusGeometry(3, 0.25, 8, 48), solid('#3a3a40'));
  const quarter = new THREE.Mesh(new THREE.CircleGeometry(3, 32, Math.PI / 2, Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#1a1a1e' })); quarter.position.z = 0.01;
  const clock = new THREE.Group(); clock.add(face, quarter, frame);
  for (let i = 0; i < 4; i++) { const mark = box(0.15, 0.6, 0.05, solid('#1a1a1e')); const a = (i / 4) * Math.PI * 2; mark.position.set(Math.sin(a) * 2.5, Math.cos(a) * 2.5, 0.03); mark.rotation.z = -a; clock.add(mark); }
  const minute = box(0.18, 2.6, 0.06, solid('#a83a32')); minute.geometry.translate(0, 1.3, 0); minute.position.z = 0.06; clock.add(minute);
  const hour = box(0.22, 1.6, 0.06, solid('#2a2a2a')); hour.geometry.translate(0, 0.8, 0); hour.position.z = 0.07; clock.add(hour);
  clock.position.y = 3.4; clock.rotation.x = -0.45; core.add(clock);
  const ash = motes(160, '#8a8a8a', 0.18, () => new THREE.Vector3((Math.random() - 0.5) * 10, Math.random() * 7, (Math.random() - 0.5) * 10));
  core.add(ash, flat(5, new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.35, depthWrite: false })));
  return (k, t) => {
    // La aguja avanza a saltos hacia la medianoche y se detiene justo antes
    const m = Math.min(1, k / 0.7);
    minute.rotation.z = -(-0.9 + Math.floor(m * 6) / 6 * 0.82);
    hour.rotation.z = 0.05;
    ash.position.y = -((t * 0.4) % 1.5);
  };
});

/** Gutenberg: la imprenta de tornillo, con pliegos que salen volando, llenos de letras. */
const imprenta = (c: string) => inv((core) => {
  const wood = solid('#7a5a3a');
  for (const x of [-1.5, 1.5]) { const p = box(0.4, 5, 0.6, wood); p.position.set(x, 2.5, 0); core.add(p); }
  const top = box(3.6, 0.5, 0.8, wood); top.position.y = 5; core.add(top);
  const screw = cyl(0.2, 0.2, 2, solid('#8a8a92'), 10); screw.position.y = 3.8; core.add(screw);
  const bar = box(2.6, 0.12, 0.12, solid('#6a4a2a')); bar.position.y = 3.6; core.add(bar);
  const platen = box(2.4, 0.3, 1.4, wood); platen.position.y = 2.6; core.add(platen);
  const bed = box(2.8, 1.4, 1.8, wood); bed.position.y = 0.7; core.add(bed);
  const pages = new THREE.Group();
  for (let i = 0; i < 14; i++) {
    const pg = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.2), new THREE.MeshStandardMaterial({ color: '#f4ead0', side: THREE.DoubleSide }));
    for (let l = 0; l < 5; l++) { const line = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.06), new THREE.MeshBasicMaterial({ color: '#2a2a2a', side: THREE.DoubleSide })); line.position.set(0, 0.4 - l * 0.2, 0.01); pg.add(line); }
    pg.userData.i = i; pages.add(pg);
  }
  core.add(pages, flat(4, glow(c, 0.2)));
  return (_k, t) => {
    bar.rotation.y = t * 2; platen.position.y = 2.6 - Math.abs(Math.sin(t * 2)) * 0.5;
    pages.children.forEach((p) => { const i = p.userData.i as number, u = (t * 0.35 + i / 14) % 1, a = i * 2.4 + t * 0.5; p.position.set(Math.cos(a) * u * 5, 2 + u * 3.5, Math.sin(a) * u * 5); p.rotation.set(t + i, t * 1.3 + i, 0); });
  };
});

/** El que hizo girar el barro: una rueda de piedra gigante que rueda en círculos y deja surcos. */
const ruedaGigante = (c: string) => inv((core) => {
  const wheel = new THREE.Group();
  const disk = cyl(2.2, 2.2, 0.7, solid('#8a7a62'), 20); disk.rotation.z = Math.PI / 2; wheel.add(disk);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.18, 8, 24), solid('#6a5a48')); rim.rotation.y = Math.PI / 2; wheel.add(rim);
  const hub = cyl(0.5, 0.5, 1, solid('#5a4a38'), 10); hub.rotation.z = Math.PI / 2; wheel.add(hub);
  for (let k = 0; k < 3; k++) { const cr = box(0.75, 0.2, 3.4, solid('#7a6a54')); cr.rotation.x = (k / 3) * Math.PI; wheel.add(cr); }
  core.add(wheel, ringFlat(3.6, 4.4, solid('#5a4a38')), ringFlat(3, 5, glow(c, 0.15)));
  return (_k, t) => { const a = t * 1.1; wheel.position.set(Math.cos(a) * 4, 2.2, Math.sin(a) * 4); wheel.rotation.y = -a; wheel.children.forEach((ch) => { ch.rotation.x += 0; }); disk.rotation.x = rim.rotation.x = -t * 2; };
});

/** El que contó con cuñas: un zigurat de Mesopotamia que se levanta, con tablillas de barro que giran alrededor. */
const zigurat = (c: string) => inv((core) => {
  const brick = [solid('#c8a070'), solid('#b8905e'), solid('#d8b080')];
  const levels: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) { const l = box(6 - i * 1.4, 1, 6 - i * 1.4, brick[i % 3]); l.position.y = 0.5 + i; levels.push(l); core.add(l); }
  const stair = box(1, 3.6, 2.4, solid('#a8805a')); stair.position.set(0, 1.5, 2.6); stair.rotation.x = 0.7; core.add(stair);
  const shrine = box(1.2, 1, 1.2, solid('#3a5aa8')); shrine.position.y = 4.5; core.add(shrine);
  const tabs = new THREE.Group();
  for (let i = 0; i < 8; i++) {
    const tab = box(0.8, 1, 0.2, solid('#b89068'));
    for (let w = 0; w < 6; w++) { const wedge = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 3), solid('#5a3a20')); wedge.rotation.z = Math.PI / 2; wedge.position.set(-0.25 + (w % 3) * 0.2, 0.25 - Math.floor(w / 3) * 0.3, 0.11); tab.add(wedge); }
    tab.userData.i = i; tabs.add(tab);
  }
  core.add(tabs, flat(5, glow(c, 0.2)));
  return (k, t) => {
    levels.forEach((l, i) => { l.scale.y = Math.max(0.01, Math.min(1, (k - i * 0.04) / 0.1)); });
    tabs.children.forEach((tb) => { const a = t * 0.8 + (tb.userData.i as number) * (Math.PI / 4); tb.position.set(Math.cos(a) * 4.5, 3 + Math.sin(t * 2 + a) * 0.5, Math.sin(a) * 4.5); tb.rotation.y = -a + Math.PI / 2; });
  };
});

// ===================== Ciencia, medicina y economía =====================

/** La que esperó la cosecha: un trigal que crece en anillos alrededor, dorado, con espigas que se mecen. */
const trigal = (c: string) => inv((core) => {
  const stalks: THREE.Group[] = [];
  for (let i = 0; i < 90; i++) {
    const a = i * 2.4, r = 1.5 + (i % 9) * 0.5;
    const st = new THREE.Group();
    const stem = cyl(0.03, 0.04, 1.6, solid('#c8a040'), 4); stem.position.y = 0.8; st.add(stem);
    const ear = ball(0.12, solid('#e8c860', '#a88a20', 0.3), 6); ear.scale.y = 2.4; ear.position.y = 1.7; st.add(ear);
    st.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); st.userData.r = r; stalks.push(st); core.add(st);
  }
  const sun = ball(0.9, glow('#ffe680', 0.9), 14); sun.position.y = 5; core.add(sun, flat(6.5, glow(c, 0.2)));
  return (k, t) => stalks.forEach((s, i) => { const r = s.userData.r as number; s.scale.y = Math.max(0.01, Math.min(1, (k - r * 0.03) / 0.15)); s.rotation.z = Math.sin(t * 2 + i * 0.3) * 0.15; });
});

/** Pasteur: un microscopio gigante y microbios brillantes que flotan y se dividen alrededor. */
const microscopio = (c: string) => inv((core) => {
  const brass = solid('#c8a040', '#6a4a10', 0.25), black = solid('#2a2a2e');
  const base = box(2.2, 0.4, 1.6, black); base.position.y = 0.2; core.add(base);
  const arm = box(0.4, 3.6, 0.5, black); arm.position.set(-0.6, 2, -0.3); arm.rotation.z = 0.15; core.add(arm);
  const stage = box(1.6, 0.15, 1.2, black); stage.position.y = 1.6; core.add(stage);
  const tube = cyl(0.3, 0.35, 2.6, brass, 14); tube.position.set(0, 3.3, 0); tube.rotation.z = -0.2; core.add(tube);
  const lens = cyl(0.25, 0.15, 0.4, brass, 10); lens.position.set(0.2, 1.9, 0); core.add(lens);
  const bugs: THREE.Mesh[] = [];
  for (let i = 0; i < 16; i++) { const b = ball(0.35 + (i % 3) * 0.12, glow(i % 2 ? c : '#9aff8a', 0.7), 10); b.scale.set(1, 1, 1.6); b.userData.i = i; bugs.push(b); core.add(b); }
  core.add(flat(5, glow(c, 0.18)));
  return (_k, t) => bugs.forEach((b) => { const i = b.userData.i as number, a = t * (0.5 + (i % 4) * 0.15) + i; b.position.set(Math.cos(a) * (2.5 + (i % 5) * 0.6), 1.2 + ((i * 0.7 + t * 0.4) % 4), Math.sin(a) * (2.5 + (i % 5) * 0.6)); b.rotation.y = a; b.scale.x = 1 + Math.sin(t * 3 + i) * 0.25; });
});

/** Ibn Sina: el Canon de medicina, un libro enorme abierto que brilla, con hierbas medicinales flotando. */
const canonMedicina = (c: string) => inv((core) => {
  const book = new THREE.Group(), cover = solid('#6a2a1e'), page = solid('#f4ead0', '#f4ead0', 0.15);
  for (const s of [-1, 1]) {
    const half = new THREE.Group();
    const cv = box(2, 0.12, 2.8, cover); cv.position.x = s * 1; half.add(cv);
    const pg = box(1.85, 0.25, 2.6, page); pg.position.set(s * 0.98, 0.18, 0); half.add(pg);
    for (let l = 0; l < 7; l++) { const line = box(1.3, 0.02, 0.06, solid('#3a2a1e')); line.position.set(s * 0.98, 0.32, -1 + l * 0.32); half.add(line); }
    half.rotation.z = s * -0.18; book.add(half);
  }
  book.position.y = 2.5; book.rotation.x = -0.5; core.add(book);
  const glowCol = ball(1.6, glow(c, 0.25), 14); glowCol.position.y = 3.2; core.add(glowCol);
  const herbs: THREE.Group[] = [];
  for (let i = 0; i < 10; i++) {
    const h = new THREE.Group();
    for (let l = 0; l < 3; l++) { const leaf = ball(0.22, solid(l % 2 ? '#5aa84a' : '#8ad86a'), 6); leaf.scale.set(0.5, 0.2, 1); leaf.rotation.y = l * 2; leaf.position.y = l * 0.15; h.add(leaf); }
    h.userData.i = i; herbs.push(h); core.add(h);
  }
  return (_k, t) => herbs.forEach((h) => { const i = h.userData.i as number, a = t * 0.7 + i * 0.63; h.position.set(Math.cos(a) * 3.5, 2 + Math.sin(t * 1.5 + i) * 1.2 + i * 0.15, Math.sin(a) * 3.5); h.rotation.y = t * 2; });
});

/** Mansa Musa: una lluvia de oro (repartió tanto en El Cairo que el precio del oro bajó por años), con montañas de monedas. */
const oro = (c: string) => inv((core) => {
  const gold = solid('#e8c040', '#a88a10', 0.5);
  for (let i = 0; i < 5; i++) { const pile = new THREE.Mesh(new THREE.ConeGeometry(1 + (i % 3) * 0.4, 1.2 + (i % 2) * 0.6, 10), gold); const a = (i / 5) * Math.PI * 2; pile.position.set(Math.cos(a) * 3.5, 0.6, Math.sin(a) * 3.5); core.add(pile); }
  const coins: THREE.Mesh[] = [];
  for (let i = 0; i < 60; i++) { const cn = cyl(0.22, 0.22, 0.05, gold, 10); cn.userData.i = i; cn.userData.x = (Math.random() - 0.5) * 10; cn.userData.z = (Math.random() - 0.5) * 10; coins.push(cn); core.add(cn); }
  const crown = new THREE.Group();
  crown.add(cyl(1, 1, 0.6, gold, 16));
  for (let k = 0; k < 8; k++) { const sp = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.6, 4), gold); const a = (k / 8) * Math.PI * 2; sp.position.set(Math.cos(a), 0.55, Math.sin(a)); crown.add(sp); }
  crown.position.y = 5; core.add(crown, flat(6, glow(c, 0.25)));
  return (_k, t) => {
    crown.rotation.y = t;
    coins.forEach((cn) => { const i = cn.userData.i as number; const y = 7 - ((t * 3 + i * 0.37) % 7); cn.position.set(cn.userData.x, y, cn.userData.z); cn.rotation.set(t * 4 + i, t * 3, 0); });
  };
});

/** Zheng He: un barco del tesoro de la flota Ming, con sus velas rojas de juncos, saliendo del agua. */
const junco = (c: string) => inv((core) => {
  const ship = new THREE.Group(), wood = solid('#7a4a2a');
  const hull = box(2.4, 1.2, 7, wood); hull.position.y = 0.8; ship.add(hull);
  const stern = box(2.6, 1.4, 1.6, solid('#8a5a32')); stern.position.set(0, 1.9, -3); ship.add(stern);
  const bowB = box(2.2, 0.8, 1.2, solid('#8a5a32')); bowB.position.set(0, 1.6, 3.2); ship.add(bowB);
  const eye = ball(0.25, solid('#f8f8f0'), 8); eye.position.set(1.22, 1.1, 3.1); ship.add(eye);
  [-2, 0, 2].forEach((z, i) => {
    const mast = cyl(0.08, 0.1, 5 - Math.abs(i - 1) * 0.8, wood); mast.position.set(0, 3.6, z); ship.add(mast);
    const sail = new THREE.Group();
    for (let k = 0; k < 5; k++) { const panel = box(0.05, 0.7, 1.8 - k * 0.12, solid(k % 2 ? '#c23c2a' : '#a8302a')); panel.position.y = k * 0.72; sail.add(panel); const batten = box(0.07, 0.06, 1.9 - k * 0.12, solid('#3a2a1e')); batten.position.y = k * 0.72 + 0.36; sail.add(batten); }
    sail.position.set(0.1, 2, z); sail.rotation.y = 0.15; ship.add(sail);
  });
  ship.rotation.y = -0.5; ship.scale.setScalar(0.85); core.add(ship, flat(6, glow('#1a5a7a', 0.4)), ringFlat(4, 5, glow(c, 0.25), 0.08));
  return (k, t) => { ship.position.y = -3 * Math.max(0, 1 - k / 0.25) + Math.sin(t * 1.4) * 0.15; ship.rotation.z = Math.sin(t * 1.1) * 0.05; };
});

// ===================== Deporte =====================

/** Jesse Owens: las cuatro medallas de oro de Berlín 1936, dando vueltas como una pista de atletismo. */
const medallas = (c: string) => inv((core) => {
  const gold = solid('#e8c040', '#a88a10', 0.5);
  const meds: THREE.Group[] = [];
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Group();
    m.add(cyl(0.9, 0.9, 0.15, gold, 24).rotateX(Math.PI / 2));
    const inner = cyl(0.6, 0.6, 0.17, solid('#f4d860'), 20); inner.rotation.x = Math.PI / 2; m.add(inner);
    const ribbon = box(0.5, 1.4, 0.05, solid(i % 2 ? '#2a4ac8' : c)); ribbon.position.y = 1.4; m.add(ribbon);
    m.userData.i = i; meds.push(m); core.add(m);
  }
  // La pista: carriles rojos con líneas blancas
  core.add(ringFlat(4, 5.6, solid('#b8463a'), 0.05));
  for (let l = 0; l < 4; l++) core.add(ringFlat(4.2 + l * 0.4, 4.24 + l * 0.4, new THREE.MeshBasicMaterial({ color: '#ffffff' }), 0.07));
  const trail = motes(80, c, 0.25, (i) => new THREE.Vector3(Math.cos(i * 0.08) * 4.8, 0.3, Math.sin(i * 0.08) * 4.8));
  core.add(trail);
  return (_k, t) => { meds.forEach((m) => { const a = t * 1.6 + (m.userData.i as number) * (Math.PI / 2); m.position.set(Math.cos(a) * 3, 2 + Math.sin(t * 3 + a) * 0.3, Math.sin(a) * 3); m.rotation.y = t * 2; }); trail.rotation.y = -t * 3; };
});

/** Pelé: una pelota gigante que rebota por la arena y un arco con su red. */
const balon = (c: string) => inv((core) => {
  const ballM = new THREE.Group();
  const white = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 1), solid('#f8f8f8'));
  ballM.add(white);
  const pent = new THREE.IcosahedronGeometry(1.52, 0).attributes.position;
  for (let i = 0; i < pent.count; i += 3) { const p = new THREE.Vector3(pent.getX(i), pent.getY(i), pent.getZ(i)).normalize().multiplyScalar(1.5); const patch = new THREE.Mesh(new THREE.CircleGeometry(0.35, 5), solid('#1a1a1a')); patch.position.copy(p); patch.lookAt(p.clone().multiplyScalar(2)); ballM.add(patch); }
  core.add(ballM);
  const goal = new THREE.Group(), post = solid('#ffffff');
  for (const x of [-2.5, 2.5]) { const p = box(0.18, 2.6, 0.18, post); p.position.set(x, 1.3, 0); goal.add(p); }
  const bar = box(5.2, 0.18, 0.18, post); bar.position.y = 2.6; goal.add(bar);
  const net = new THREE.Mesh(new THREE.PlaneGeometry(5, 2.6, 10, 5), new THREE.MeshBasicMaterial({ color: '#ffffff', wireframe: true, transparent: true, opacity: 0.6 })); net.position.set(0, 1.3, -1); goal.add(net);
  goal.position.z = -4; core.add(goal, flat(6, glow(c, 0.18)));
  return (_k, t) => { const a = t * 1.3; ballM.position.set(Math.cos(a) * 3, 1.5 + Math.abs(Math.sin(t * 3.2)) * 1.8, Math.sin(a) * 2 + 1); ballM.rotation.set(t * 3, t * 2, 0); };
});

// ===================== Antagonistas (sobrias) =====================

/** Hitler (sobria): las sombras de la guerra. Columnas de humo y ceniza que se cierran, sin ningún símbolo: solo el
 *  daño que causó. */
const sombras = (_c: string) => inv((core) => {
  const pillars: THREE.Mesh[] = [];
  for (let i = 0; i < 10; i++) { const p = cyl(0.6, 1, 6, new THREE.MeshBasicMaterial({ color: '#1a1a1e', transparent: true, opacity: 0.55, depthWrite: false }), 10); const a = (i / 10) * Math.PI * 2; p.position.set(Math.cos(a) * 5, 3, Math.sin(a) * 5); p.userData.a = a; pillars.push(p); core.add(p); }
  const ash = motes(260, '#6a6a6a', 0.2, () => new THREE.Vector3((Math.random() - 0.5) * 12, Math.random() * 7, (Math.random() - 0.5) * 12));
  core.add(ash, flat(6, new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.5, depthWrite: false })));
  return (k, t) => { const r = 5 - Math.min(1, k / 0.8) * 2; pillars.forEach((p) => { const a = (p.userData.a as number) + t * 0.15; p.position.set(Math.cos(a) * r, 3, Math.sin(a) * r); }); ash.position.y = -((t * 0.5) % 2); };
});

/** Stalin (sobria): el invierno del miedo. Muros grises de hierro que se levantan y nieve que cae, por los millones
 *  que fueron mandados al frío de los campos. Sin ningún símbolo. */
const invierno = (_c: string) => inv((core) => {
  const walls: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) { const w = box(3.6, 3.5, 0.3, solid('#5a5e66')); const a = (i / 8) * Math.PI * 2; w.position.set(Math.cos(a) * 5, 1.75, Math.sin(a) * 5); w.rotation.y = -a + Math.PI / 2; walls.push(w); core.add(w); }
  for (let i = 0; i < 8; i++) { const wire = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.03, 4, 8), solid('#8a8a92')); const a = (i / 8) * Math.PI * 2; wire.position.set(Math.cos(a) * 5, 3.7, Math.sin(a) * 5); core.add(wire); }
  const snow = motes(320, '#f0f4ff', 0.18, () => new THREE.Vector3((Math.random() - 0.5) * 12, Math.random() * 8, (Math.random() - 0.5) * 12));
  core.add(snow, flat(5, solid('#e8ecf4')));
  return (k, t) => { walls.forEach((w, i) => { w.scale.y = Math.max(0.01, Math.min(1, (k - i * 0.02) / 0.15)); }); snow.position.y = -((t * 0.8) % 3); };
});

export const BUILDERS2 = {
  flauta_magica: flautaMagica, novena, teatro_globo: teatroGlobo, noche_estrellada: nocheEstrellada, creacion, solidos,
  arco_triunfo: arcoTriunfo, andenes, piramide, charkha, huascar, condor, espada,
  polilla, red_web: redWeb, cohete, reloj_juicio: relojJuicio, imprenta, rueda_gigante: ruedaGigante, zigurat,
  trigal, microscopio, canon_medicina: canonMedicina, oro, junco, medallas, balon, sombras, invierno,
};
