// Voxel detallado (sesión 13): es el estilo del juego. Dos piezas:
//  - voxelHumanoid: los humanoides se arman a mano con cubos chicos (cabeza de 16) desde el ModelSpec: ojos con
//    brillo, pestañas, nariz, boca, orejas, pliegues de ropa, cinturón con nudo, botas con suela, emblema, capa…
//  - voxelizeObject: todo lo demás (criaturas, cofres, portales, carteles) se pasa a cubos solo, rellenando el
//    volumen de cada malla. Las piezas con nombre (spin, marker, lid) siguen separadas para poder animarlas.
// Las mallas se arman una vez por modelo y se reutilizan (caché por clave).
import * as THREE from 'three';
import type { ModelSpec, WeaponShape } from '../data/types';
import type { CharacterParts } from './models';

/** Lado de un cubo de personaje. */
export const V = 0.033;

type Cell = { x: number; y: number; z: number; c: string; e: boolean };

/** Rejilla de cubos con caras ocultas eliminadas al armar la malla. */
export class Vox {
  cells = new Map<string, Cell>();
  set(x: number, y: number, z: number, c: string, e = false) { this.cells.set(`${x},${y},${z}`, { x, y, z, c, e }); }
  get(x: number, y: number, z: number) { return this.cells.get(`${x},${y},${z}`); }
  has(x: number, y: number, z: number) { return this.cells.has(`${x},${y},${z}`); }
  del(x: number, y: number, z: number) { this.cells.delete(`${x},${y},${z}`); }
  box(x0: number, y0: number, z0: number, w: number, h: number, d: number, c: string, e = false) {
    for (let x = x0; x < x0 + w; x++) for (let y = y0; y < y0 + h; y++) for (let z = z0; z < z0 + d; z++) this.set(x, y, z, c, e);
  }
  /** Pinta solo cubos que ya existen. */
  paint(x: number, y: number, z: number, c: string, e = false) { if (this.has(x, y, z)) this.set(x, y, z, c, e); }

  mesh(size = V, off: [number, number, number] = [0, 0, 0], outline = true): THREE.Group {
    const g = new THREE.Group();
    if (outline && OUTLINE_ON) { const o = this.outline(size, off); if (o) g.add(o); }
    for (const glow of [false, true]) {
      const pos: number[] = [], nor: number[] = [], col: number[] = [];
      const c = new THREE.Color();
      for (const v of this.cells.values()) {
        if (v.e !== glow) continue;
        c.set(v.c);
        // Variación leve por cubo: da textura sin texturas
        const k = 0.95 + ((((v.x * 73856093) ^ (v.y * 19349663) ^ (v.z * 83492791)) >>> 0) % 5) * 0.0125;
        for (const [dx, dy, dz, quad, sh] of FACES) {
          if (this.has(v.x + dx, v.y + dy, v.z + dz)) continue;
          for (const [qx, qy, qz] of quad) {
            pos.push((v.x + qx - off[0]) * size, (v.y + qy - off[1]) * size, (v.z + qz - off[2]) * size);
            nor.push(dx, dy, dz);
            col.push(c.r * k * sh, c.g * k * sh, c.b * k * sh);
          }
        }
      }
      if (!pos.length) continue;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      geo.computeBoundingSphere();
      const m = new THREE.Mesh(geo, glow ? GLOW : MAT);
      m.castShadow = !glow;
      m.receiveShadow = !glow;
      g.add(m);
    }
    return g;
  }

  /**
   * Contorno de caricatura (casco invertido): las caras de afuera, infladas un poco a lo largo de la normal
   * promediada de cada esquina, dibujadas por detrás en negro. Las esquinas compartidas se mueven juntas, así que
   * el casco queda cerrado (sin rajaduras en los bordes).
   */
  private outline(size: number, off: [number, number, number]): THREE.Mesh | null {
    const keys: string[] = [], base: number[] = [], acc = new Map<string, [number, number, number]>();
    for (const v of this.cells.values()) {
      for (const [dx, dy, dz, quad] of FACES) {
        if (this.has(v.x + dx, v.y + dy, v.z + dz)) continue;
        for (const [qx, qy, qz] of quad) {
          const x = v.x + qx, y = v.y + qy, z = v.z + qz, k = `${x},${y},${z}`;
          keys.push(k);
          base.push(x, y, z);
          const n = acc.get(k);
          if (n) { n[0] += dx; n[1] += dy; n[2] += dz; } else acc.set(k, [dx, dy, dz]);
        }
      }
    }
    if (!keys.length) return null;
    const t = Math.min(0.03, Math.max(0.013, size * 0.5));
    const pos = new Float32Array(base.length);
    for (let i = 0; i < keys.length; i++) {
      const n = acc.get(keys[i])!;
      const l = Math.hypot(n[0], n[1], n[2]) || 1;
      pos[i * 3] = (base[i * 3] - off[0]) * size + (n[0] / l) * t;
      pos[i * 3 + 1] = (base[i * 3 + 1] - off[1]) * size + (n[1] / l) * t;
      pos[i * 3 + 2] = (base[i * 3 + 2] - off[2]) * size + (n[2] / l) * t;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.computeBoundingSphere();
    const m = new THREE.Mesh(geo, OUTLINE);
    m.name = 'outline';
    m.castShadow = false;
    m.receiveShadow = false;
    return m;
  }
}

/** Contorno negro de caricatura (se puede apagar para comparar en la galería). */
export let OUTLINE_ON = true;
export function setOutline(on: boolean) { OUTLINE_ON = on; }
export const OUTLINE = new THREE.MeshBasicMaterial({ color: '#17121e', side: THREE.BackSide });

export const VOX_MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0 });
const MAT = VOX_MAT;
export const VOX_GLOW = new THREE.MeshBasicMaterial({ vertexColors: true });
const GLOW = VOX_GLOW;

// Caras: normal, dos triángulos y un sombreado fijo (la de abajo más oscura, como luz ambiente).
const FACES: [number, number, number, [number, number, number][], number][] = [
  [1, 0, 0, [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 0], [1, 1, 1], [1, 0, 1]], 0.94],
  [-1, 0, 0, [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 0, 0], [0, 1, 1], [0, 1, 0]], 0.94],
  [0, 1, 0, [[0, 1, 0], [0, 1, 1], [1, 1, 1], [0, 1, 0], [1, 1, 1], [1, 1, 0]], 1],
  [0, -1, 0, [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 0], [1, 0, 1], [0, 0, 1]], 0.7],
  [0, 0, 1, [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 0, 1], [1, 1, 1], [0, 1, 1]], 0.98],
  [0, 0, -1, [[0, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 0], [1, 1, 0], [1, 0, 0]], 0.9],
];

export const shadeC = (hex: string, amount: number) => `#${new THREE.Color(hex).offsetHSL(0, 0, amount).getHexString()}`;

// ----- Pelo: cabeza de x -8..7, y 0..15, z -8..7; la cara mira a +z -----

type Spike = [x: number, y: number, z: number, dx: number, dy: number, dz: number, len: number, w?: number];

/** Mechón o punta: trazo continuo que se afina hacia el extremo. */
function spike(h: Vox, [x, y, z, dx, dy, dz, len, w = 3]: Spike, c: string) {
  const n = Math.hypot(dx, dy, dz) || 1;
  for (let i = 0; i <= len * 2; i++) {
    const k = i / 2;
    const ww = Math.max(1, Math.round(w * (1 - k / (len + 1))));
    const px = Math.round(x + (dx / n) * k), py = Math.round(y + (dy / n) * k), pz = Math.round(z + (dz / n) * k);
    const o = Math.floor(ww / 2);
    for (let a = 0; a < ww; a++) for (let b = 0; b < ww; b++) for (let e = 0; e < ww; e++) h.set(px + a - o, py + b - o, pz + e - o, c);
  }
}

function hairVox(h: Vox, style: NonNullable<ModelSpec['hair']>['style'], c: string) {
  if (style === 'bald') return;
  // Brillo y sombra sutiles (en pelo negro, un gris claro se vería como canas)
  const lum = new THREE.Color(c).getHSL({ h: 0, s: 0, l: 0 }).l;
  const dark = shadeC(c, lum < 0.15 ? -0.02 : -0.05), light = shadeC(c, lum < 0.15 ? 0.025 : 0.07);
  const head = [...h.cells.values()];
  /** Ruido fijo por cubo (para pelo crespo o desordenado sin que cambie entre cargas). */
  const hsh = (x: number, y: number, z: number) => (((x * 73856093) ^ (y * 19349663) ^ (z * 83492791)) >>> 0) % 97;
  const tone = (x: number, y: number, z: number) => { const k = hsh(x, y, z) % 6; return k === 0 ? dark : k === 1 ? light : c; };
  // Casco: pinta la parte de arriba, los costados altos y la nuca (la cara queda libre). `hairline`: hasta qué z
  // llega el pelo arriba (8 = toda la frente cubierta; más bajo = entradas)
  const casco = (hairline = 8) => {
    for (const v of head) {
      if (v.z >= 6 && v.y < 13) continue;
      if (v.y >= 12 && v.z > hairline && !(v.x <= -7 || v.x >= 6)) continue;
      if (v.y >= 12 || (v.z <= -6 && v.y >= 3) || ((v.x <= -7 || v.x >= 6) && v.y >= 9 && v.z < 5)) h.set(v.x, v.y, v.z, (v.x + v.y) % 4 === 0 ? dark : c);
    }
  };
  // Calvo arriba, con pelo en los costados y la nuca (Darwin, Sócrates, Stroustrup); el bardo lo lleva largo
  if (style === 'horseshoe' || style === 'bardo') {
    const low = style === 'bardo' ? -1 : 4;
    for (const v of head) if ((v.z <= -6 && v.y >= low && v.y < 13) || ((v.x <= -7 || v.x >= 6) && v.y >= (style === 'bardo' ? low : 6) && v.y < 12 && v.z < 4)) h.set(v.x, v.y, v.z, tone(v.x, v.y, v.z));
    for (let z = -8; z < 4; z++) for (let y = low; y < 12; y++) { h.set(-9, y, z, tone(-9, y, z)); h.set(8, y, z, tone(8, y, z)); }
    for (let x = -8; x < 8; x++) for (let y = low; y < 12; y++) h.set(x, y, -9, tone(x, y, -9));
    if (style === 'bardo') for (let z = -8; z < 4; z++) { h.set(-10, -1, z, dark); h.set(9, -1, z, dark); }
    return;
  }
  casco(style === 'receding' || style === 'wild' ? 1 : style === 'slick' ? 6 : 8);
  if (style === 'buzz') return;
  // Volumen: una capa por fuera
  const shell = (y0: number, back = true, sides = true, sideZ = 4) => {
    for (let x = -8; x < 8; x++) for (let z = -8; z < 8; z++) if (Math.abs(x + 0.5) + Math.abs(z + 0.5) < 15) h.set(x, 16, z, c);
    for (let x = -7; x < 7; x++) for (let z = -7; z < 7; z++) if (Math.abs(x + 0.5) + Math.abs(z + 0.5) < 11) h.set(x, 17, z, light);
    if (back) for (let x = -8; x < 8; x++) for (let y = y0; y < 16; y++) h.set(x, y, -9, (x * 3 + y) % 5 === 0 ? dark : c);
    if (sides) for (let z = -8; z < sideZ; z++) for (let y = Math.max(y0, 6); y < 16; y++) { h.set(-9, y, z, c); h.set(8, y, z, c); }
  };
  // Flequillo: mechones que bajan sobre la frente
  const fringe = (xs: number[], len = 3) => {
    for (let x = -8; x < 8; x++) { h.set(x, 13, 8, c); h.set(x, 14, 8, c); h.set(x, 15, 8, c); }
    for (const x of xs) for (let i = 0; i < len; i++) { h.set(x, 12 - i, 8, c); h.set(x + 1, 12 - i, 8, i === len - 1 ? dark : c); }
  };
  /** Raya marcada en la coronilla (al medio o al costado). */
  const part = (x: number) => { for (let z = -2; z < 9; z++) { h.set(x, 16, z, dark); h.del(x, 17, z); } for (let y = 12; y < 16; y++) h.del(x, y, 8); };
  /** Rulo suelto: un cubo de 2 con brillo arriba. */
  const curl = (x: number, y: number, z: number) => { h.box(x, y, z, 2, 2, 2, tone(x, y, z)); h.set(x, y + 1, z, hsh(x, y, z) % 3 ? c : light); };
  switch (style) {
    case 'wild': {
      // Einstein: entradas en la frente y una nube blanca y crespa que se abre a los costados y atrás
      shell(5, true, true, 1);
      for (let x = -15; x <= 14; x++) for (let y = 3; y <= 22; y++) for (let z = -15; z <= 6; z++) {
        if (h.has(x, y, z)) continue;
        if (z >= 1 && Math.abs(x + 0.5) < 9 && y < 17) continue;
        const d = Math.hypot((x + 0.5) / 14, (y - 12) / 9.5, (z + 3) / 12);
        if (d < 0.86 || (d < 1.02 && hsh(x, y, z) % 3 === 0)) h.set(x, y, z, tone(x, y, z));
      }
      // Mechones sueltos que salen para cualquier lado
      for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; spike(h, [Math.round(Math.cos(a) * 12), 12 + (i % 4) * 2, Math.round(Math.sin(a) * 10) - 3, Math.cos(a), 0.3 + (i % 3) * 0.2, Math.sin(a), 3 + (i % 3), 2], i % 3 ? c : light); }
      break;
    }
    case 'periwig': {
      // Peluca de rizos con raya al medio que cae hasta los hombros (Newton, siglo XVII)
      shell(2, true, true, 6);
      part(-1);
      for (const s of [-1, 1]) { const x = s < 0 ? -12 : 9; for (let y = -6; y <= 14; y += 2) for (let z = -9; z <= 4; z += 2) if (!(y > 12 && z > 2)) curl(x + (hsh(y, z, s) % 2) * s, y, z); }
      for (let y = -6; y <= 14; y += 2) for (let x = -11; x <= 9; x += 2) curl(x, y, -12 + (hsh(x, y, 1) % 2));
      for (let x = -8; x < 8; x += 2) curl(x, 16, -6 + (x & 2));
      break;
    }
    case 'queue': {
      // Coleta empolvada del siglo XVIII (Mozart): liso arriba, dos rulos sobre las orejas y la coleta con lazo negro
      shell(8, true, true, 2);
      for (let x = -8; x < 8; x++) { h.set(x, 14, 8, light); h.set(x, 15, 8, c); h.set(x, 16, 7, light); }
      for (const s of [-1, 1]) for (const y of [7, 10]) { const x = s < 0 ? -11 : 9; h.box(x, y, -6, 2, 2, 10, c); for (let z = -6; z < 4; z += 2) h.set(x + (s < 0 ? 0 : 1), y + 1, z, light); }
      h.box(-2, 6, -11, 4, 6, 2, c);
      h.box(-4, 9, -12, 3, 3, 1, '#16161c'); h.box(1, 9, -12, 3, 3, 1, '#16161c'); h.box(-1, 9, -12, 2, 2, 1, '#2a2a30');
      spike(h, [-1, 6, -11, 0, -1, -0.15, 6, 3], c);
      break;
    }
    case 'receding': {
      // Entradas: pelo corto que empieza lejos de la frente (Galileo, Pasteur, Jobs, Vallejo)
      for (let x = -8; x < 8; x++) for (let z = -8; z < 1; z++) if (Math.abs(x + 0.5) + Math.abs(z + 0.5) < 13) h.set(x, 16, z, tone(x, 16, z));
      for (let z = -8; z < 3; z++) for (let y = 7; y < 16; y++) { h.set(-9, y, z, c); h.set(8, y, z, c); }
      for (let x = -8; x < 8; x++) for (let y = 5; y < 16; y++) h.set(x, y, -9, (x * 3 + y) % 5 === 0 ? dark : c);
      break;
    }
    case 'slick': {
      // Engominado hacia atrás, brillante y con las marcas del peine (Stalin, Antúnez de Mayolo, Tello)
      for (let x = -8; x < 8; x++) for (let z = -8; z < 7; z++) if (Math.abs(x + 0.5) + Math.abs(z + 0.5) < 14) h.set(x, 16, z, x % 3 === 0 ? light : c);
      for (let x = -7; x < 7; x++) h.set(x, 15, 7, light);
      for (let z = -8; z < 4; z++) for (let y = 8; y < 16; y++) { h.set(-9, y, z, z % 3 === 0 ? light : c); h.set(8, y, z, z % 3 === 0 ? light : c); }
      for (let x = -8; x < 8; x++) for (let y = 5; y < 16; y++) h.set(x, y, -9, c);
      break;
    }
    case 'middlepart': {
      // Raya al medio, peinado hacia los costados (Tesla, Paulet)
      shell(8, true, true, 3);
      for (let x = -8; x < 8; x++) { h.set(x, 15, 8, c); if (Math.abs(x + 0.5) > 2) h.set(x, 14, 8, c); if (Math.abs(x + 0.5) > 4) h.set(x, 13, 8, dark); }
      part(-1); h.del(-1, 15, 8); h.del(0, 15, 8);
      break;
    }
    case 'ringlets': {
      // Victoriano (Ada Lovelace): raya al medio, liso y pegado, rodete atrás y tirabuzones sobre las orejas
      shell(8, true, true, 2);
      for (let x = -8; x < 8; x++) { h.set(x, 15, 8, c); if (Math.abs(x + 0.5) > 3) h.set(x, 14, 8, c); }
      part(-1);
      h.box(-4, 7, -12, 8, 7, 3, c); h.box(-3, 8, -13, 6, 5, 1, light);
      for (const s of [-1, 1]) {
        const x = s < 0 ? -11 : 9;
        h.box(x, 8, -3, 2, 7, 7, c);
        for (const z of [-2, 1, 4]) for (let y = -1; y < 9; y++) h.set(x + (y % 2 ? 0 : (s < 0 ? 1 : 0)), y, z, y % 3 === 0 ? light : c);
      }
      break;
    }
    case 'updo': {
      // Recogido alto con volumen adelante y a los costados (Marie Curie, hacia 1900): crespo y algo suelto
      shell(8, true, true, 3);
      for (let x = -10; x <= 9; x++) for (let y = 11; y <= 19; y++) for (let z = -10; z <= 9; z++) {
        if (h.has(x, y, z)) continue;
        const d = Math.hypot((x + 0.5) / 10.5, (y - 14) / 5.5, (z + 0.5) / 10.5);
        if (d < 0.96 && d > 0.62 && !(z > 6 && y < 13)) h.set(x, y, z, tone(x, y, z));
      }
      h.box(-3, 18, -6, 6, 4, 6, c); h.box(-2, 22, -5, 4, 1, 4, light);
      break;
    }
    case 'crownbraids': {
      // Trenzas en corona (Frida Kahlo): raya al medio y las trenzas enrolladas alrededor de la cabeza
      shell(8, true, true, 2);
      for (let x = -8; x < 8; x++) { h.set(x, 15, 8, c); if (Math.abs(x + 0.5) > 3) h.set(x, 14, 8, c); }
      part(-1);
      for (let a = 0; a < 44; a++) { const t = (a / 44) * Math.PI * 2, x = Math.round(Math.cos(t) * 9.5) - 1, z = Math.round(Math.sin(t) * 9.5) - 1; h.box(x, 16 + (a % 2), z, 2, 2, 2, a % 4 < 2 ? c : light); }
      break;
    }
    case 'braids': {
      // Dos trenzas largas que caen por delante de los hombros (Bartolina Sisa), con raya al medio y lanas en las puntas
      shell(8, true, true, 3);
      for (let x = -8; x < 8; x++) { h.set(x, 15, 8, c); if (Math.abs(x + 0.5) > 3) h.set(x, 14, 8, c); }
      part(-1);
      for (const s of [-1, 1]) {
        const x = s < 0 ? -11 : 9;
        for (let y = -16; y < 9; y++) h.box(x, y, 2 + (y & 1), 3, 1, 2, y % 3 === 0 ? dark : c);
        h.box(x, -19, 2, 3, 3, 2, '#c23c3a'); h.box(x + 1, -21, 2, 1, 2, 2, '#e8c040');
      }
      break;
    }
    case 'pageboy': {
      // Melena lisa hasta la mandíbula con flequillo recto (los incas)
      shell(2, true, true, 6);
      for (let y = 2; y < 9; y++) for (let z = -8; z < 6; z++) { h.set(-9, y, z, c); h.set(8, y, z, c); }
      for (let x = -8; x < 8; x++) for (let y = 11; y < 16; y++) h.set(x, y, 8, y === 11 ? dark : c);
      break;
    }
    case 'wavy': {
      // Ondulado y con volumen, peinado de costado (Feynman, Sagan)
      shell(6, true, true, 3);
      fringe([-8, -6, -3], 3);
      for (let x = -8; x < 8; x += 2) for (let z = -8; z < 6; z += 2) if (hsh(x, 17, z) % 3) curl(x, 16 + (hsh(z, x, 2) % 2), z);
      for (const s of [-1, 1]) for (let y = 8; y < 16; y += 2) for (let z = -8; z < 3; z += 3) curl(s < 0 ? -10 : 8, y, z + (y % 4 ? 1 : 0));
      break;
    }
    case 'waves': {
      // Ondas de los años 40 (Hedy Lamarr): raya al medio, liso arriba y rizos grandes hasta los hombros
      shell(4, true, true, 4);
      for (let x = -8; x < 8; x++) { h.set(x, 15, 8, c); if (Math.abs(x + 0.5) > 2) h.set(x, 14, 8, c); if (Math.abs(x + 0.5) > 5) h.set(x, 13, 8, c); }
      part(-1);
      for (const s of [-1, 1]) for (let y = -4; y <= 10; y += 2) for (let z = -9; z <= 3; z += 2) curl(s < 0 ? -11 - (y < 4 ? 1 : 0) : 9 + (y < 4 ? 1 : 0), y, z);
      for (let y = -4; y <= 10; y += 2) for (let x = -10; x <= 8; x += 2) curl(x, y, -11);
      break;
    }
    case 'cropcurl': {
      // Rizos cortos y apretados (Amelia Earhart, Grace Hopper, Rosalind Franklin)
      shell(7, true, true, 4);
      for (let x = -9; x <= 8; x += 2) for (let z = -9; z <= 6; z += 2) if (Math.abs(x + 0.5) + Math.abs(z + 0.5) < 16) curl(x, 16 + (hsh(x, 0, z) % 2), z);
      for (const s of [-1, 1]) for (let y = 7; y < 16; y += 2) for (let z = -9; z < 4; z += 2) curl(s < 0 ? -10 : 8, y, z);
      for (let x = -8; x < 8; x += 2) curl(x, 13 + (x & 2 ? 1 : 0), 8);
      break;
    }
    case 'forward': {
      // Mechones peinados hacia adelante sobre la frente (Napoleón, el corte «a lo Tito»)
      shell(8, true, true, 3);
      for (const x of [-7, -4, -1, 2, 5]) spike(h, [x, 16, 3, 0.05 * x, -0.5, 1, 5, 3], x % 2 ? c : light);
      for (const s of [-1, 1]) h.box(s < 0 ? -9 : 7, 6, 4, 2, 6, 2, c);
      break;
    }
    case 'melon': {
      // Peinado «melón» de Cleopatra: gajos trenzados de adelante hacia atrás y un rodete bajo en la nuca
      shell(8, true, true, 4);
      for (let x = -8; x < 8; x++) for (let z = -8; z < 8; z++) if (Math.abs(x + 0.5) + Math.abs(z + 0.5) < 14 && (x + 8) % 3 === 0) h.set(x, 17, z, (z & 1) ? light : c);
      for (let x = -8; x < 8; x++) { h.set(x, 15, 8, c); h.set(x, 14, 8, (x + 8) % 3 === 0 ? light : c); }
      h.box(-4, 4, -12, 8, 7, 3, c); for (let x = -4; x < 4; x++) h.set(x, 7, -13, light);
      break;
    }
    case 'flowing': {
      // Melena larga y ondulada con raya al medio que cae sobre el pecho (Leonardo da Vinci)
      shell(2, true, true, 6);
      part(-1);
      for (let y = -14; y < 9; y++) for (let x = -9; x < 9; x++) h.set(x, y, -9 - (Math.abs(Math.round(Math.sin((y + x) / 3))) ), tone(x, y, -9));
      for (const s of [-1, 1]) for (let y = -10; y < 12; y++) for (let z = -8; z < 6; z++) h.set((s < 0 ? -9 : 8) + s * (Math.round(Math.sin(y / 2.5)) === 1 ? 1 : 0), y, z, tone(s, y, z));
      for (let x = -8; x < 8; x++) { h.set(x, 15, 8, c); if (Math.abs(x + 0.5) > 3) h.set(x, 14, 8, c); if (Math.abs(x + 0.5) > 5) h.set(x, 13, 8, c); }
      break;
    }
    case 'flat': shell(8, true, true, 2); fringe([-7, -3, 2, 6], 2); break;
    case 'messy':
      shell(7); fringe([-8, -5, -1, 3, 6], 3);
      for (const [x, z, l] of [[-5, -3, 3], [0, -6, 3], [4, 1, 2], [-2, 2, 3], [3, -3, 3], [-7, 0, 2]] as const) spike(h, [x, 17, z, (x % 3) * 0.3, 1, -0.3, l, 2], c);
      break;
    case 'bangs': shell(6); fringe([-8, -6, -4, -2, 0, 2, 4, 6], 4); break;
    case 'bob':
      shell(2, true, true, 6);
      for (let y = 2; y < 9; y++) for (let z = -8; z < 6; z++) { h.set(-9, y, z, c); h.set(8, y, z, c); }
      fringe([-8, -5, -2, 1, 4, 6], 4);
      break;
    case 'long':
      shell(2, true, true, 6);
      for (let y = -12; y < 9; y++) for (let x = -8; x < 8; x++) h.set(x, y, -9, (x + y) % 6 === 0 ? dark : c);
      for (let y = -2; y < 9; y++) for (let z = -8; z < 5; z++) { h.set(-9, y, z, c); h.set(8, y, z, c); }
      fringe([-8, -5, 3, 6], 5);
      break;
    case 'ponytail':
      shell(8); fringe([-7, -3, 2, 6], 2);
      h.box(-2, 11, -11, 4, 3, 2, shadeC(c, -0.15));
      spike(h, [-1, 11, -12, 0, -1, -0.35, 12, 4], c);
      break;
    case 'bun': shell(8); fringe([-7, -4, 3, 6], 3); h.box(-3, 17, -5, 6, 5, 6, c); h.box(-2, 22, -4, 4, 1, 4, light); break;
    case 'twin':
      shell(8); fringe([-8, -5, -2, 1, 4, 6], 3);
      for (const s of [-1, 1]) { const x = s < 0 ? -11 : 10; h.box(x, 11, -2, 2, 3, 3, shadeC(c, -0.15)); spike(h, [x, 11, -1, s * 0.25, -1, -0.1, 14, 4], c); }
      break;
    case 'curly':
      shell(4);
      for (let y = 4; y <= 18; y += 2) for (let i = -8; i < 8; i += 2) { h.box(-11, y, i, 2, 2, 2, (y + i) % 4 ? c : dark); h.box(9, y, i, 2, 2, 2, (y + i) % 4 ? c : dark); h.box(i, y, -11, 2, 2, 2, (y + i) % 4 ? c : light); }
      fringe([-8, -6, -3, 0, 3, 6], 3);
      break;
    case 'afro':
      for (let x = -14; x <= 13; x++) for (let y = 4; y <= 26; y++) for (let z = -14; z <= 8; z++) {
        const d = Math.hypot(x + 0.5, (y - 13) * 1.05, z + 2);
        if (d < 13 && !h.has(x, y, z) && !(z >= 6 && y < 13)) h.set(x, y, z, (x * y + z) % 7 === 0 ? dark : c);
      }
      break;
    case 'upward': {
      // Gojo: todo el pelo hacia arriba, en mechones finos y desordenados
      shell(7, true, true, 2);
      for (let x = -8; x < 8; x++) { h.set(x, 14, 8, c); h.set(x, 15, 8, c); }
      const up: Spike[] = [];
      for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; up.push([Math.round(Math.cos(a) * 5), 17, Math.round(Math.sin(a) * 5) - 1, Math.cos(a) * 0.35, 1, Math.sin(a) * 0.35, 5 + (i % 3), 4]); }
      up.push([-1, 18, -1, 0, 1, 0, 7, 5], [-4, 16, 6, -0.3, 1, 0.5, 4, 3], [3, 16, 6, 0.3, 1, 0.5, 4, 3]);
      for (const s of up) spike(h, s, c);
      break;
    }
    case 'undercut': {
      // Itadori/Sukuna: arriba corto y en punta, los costados rapados más oscuros
      const side = shadeC(c, -0.22);
      for (const v of [...h.cells.values()]) if ((v.x <= -7 || v.x >= 6 || v.z <= -7) && v.y >= 7 && v.y < 12 && !(v.z >= 6 && v.y < 13)) h.set(v.x, v.y, v.z, side);
      for (let x = -7; x < 7; x++) for (let z = -7; z < 7; z++) { h.set(x, 16, z, c); if (Math.abs(x + 0.5) < 6 && Math.abs(z + 0.5) < 6) h.set(x, 17, z, c); }
      for (let i = 0; i < 9; i++) spike(h, [-6 + (i % 5) * 3, 17, -5 + Math.floor(i / 5) * 6, ((i % 5) - 2) * 0.15, 1, Math.floor(i / 5) ? 0.4 : -0.3, 3 + (i % 2), 3], c);
      for (let x = -7; x < 7; x++) { h.set(x, 14, 8, c); h.set(x, 15, 8, c); }
      spike(h, [-3, 14, 9, 0, -1, 0.2, 2, 3], c); spike(h, [2, 14, 9, 0, -1, 0.2, 2, 3], c);
      break;
    }
    case 'sidepart': {
      // Nanami: raya al costado, peinado hacia un lado
      shell(8, true, true, 3);
      for (let x = -8; x < 8; x++) for (let y = 13; y < 16; y++) h.set(x, y, 8, x < -3 ? dark : c);
      for (let z = -8; z < 8; z++) h.set(-4, 17, z, dark);
      spike(h, [3, 15, 9, 1, -0.4, 0.1, 5, 3], c);
      break;
    }
    case 'topknot': {
      // Todo / samurái: rodete arriba atado con una cinta
      shell(9, true, true, 2);
      h.box(-2, 17, -4, 4, 2, 4, shadeC(c, -0.1));
      spike(h, [-1, 19, -3, 0, 1, -0.6, 6, 4], c);
      break;
    }
    case 'hime': {
      // Pelo largo y lacio con flequillo recto y mechones a los costados de la cara
      shell(2, true, true, 6);
      for (let y = -10; y < 9; y++) for (let x = -8; x < 8; x++) h.set(x, y, -9, c);
      for (let y = 3; y < 16; y++) for (const x of [-9, 8]) h.box(x, y, 4, 1, 1, 4, c);
      for (let x = -8; x < 8; x++) for (let y = 11; y < 16; y++) h.set(x, y, 8, y === 11 ? dark : c);
      break;
    }
    case 'mohawk': for (let z = -9; z < 8; z++) for (let y = 16; y < 16 + 5 - Math.abs(z) / 3; y++) h.box(-2, y, z, 4, 1, 1, c); break;
    case 'ssj3': {
      // Super Saiyajin 3: melena enorme que se abre a los costados y cae en puntas por la espalda hasta la cintura
      shell(3);
      for (let x = -8; x < 8; x++) { h.set(x, 13, 8, c); h.set(x, 14, 8, c); h.set(x, 15, 8, c); }
      spike(h, [-6, 14, 9, -0.3, -1, 0.15, 3, 3], c); spike(h, [4, 14, 9, 0.3, -1, 0.15, 3, 3], c);
      spike(h, [-2, 13, 9, 0.05, -1, 0.1, 6, 2], light);
      // Arriba: puntas que suben y se van hacia atrás
      for (const [x, z] of [[-5, 1], [4, 1], [-1, -3]] as const) spike(h, [x, 17, z, x * 0.1, 1, -0.7, 10, 5], c);
      // Costados: el volumen se abre hacia afuera a la altura de las orejas y baja en puntas
      for (const sd of [-1, 1]) {
        const x0 = sd < 0 ? -10 : 9;
        for (const [y, len, r] of [[15, 10, 5], [9, 13, 5.5], [2, 14, 5], [-5, 13, 4.5], [-12, 11, 4]] as const)
          spike(h, [x0, y, -2, sd * 0.75, -0.6, -0.45, len, r], ((y + 20) % 3) === 0 ? light : c);
      }
      // La espalda: capas de puntas grandes hacia abajo
      for (const [y, r, len] of [[15, 5, 14], [8, 5.5, 16], [1, 5.5, 16], [-6, 5, 15], [-13, 4.5, 14], [-19, 4, 12]] as const)
        for (const x of [-6, -1, 4]) spike(h, [x, y, -10, x * 0.12, -1, -0.45, len, r], ((x + y) & 3) === 0 ? light : (((x + y) & 3) === 1 ? dark : c));
      break;
    }
    case 'spiky': {
      // Goku: puntas grandes en abanico y tres mechones sobre la frente
      shell(5);
      const sp: Spike[] = [
        [-1, 17, 1, 0.1, 1, 0.5, 8, 5], [3, 17, -3, 0.5, 1, -0.2, 8, 5], [-5, 17, -3, -0.55, 1, -0.1, 8, 5],
        [-10, 13, -1, -1, 0.55, 0, 8, 5], [9, 13, -1, 1, 0.55, 0, 8, 5],
        [-7, 14, -9, -0.6, 0.45, -1, 8, 5], [6, 14, -9, 0.6, 0.45, -1, 8, 5], [-1, 10, -10, 0, 0.25, -1, 8, 5],
        [-10, 8, 0, -1, -0.25, 0.2, 6, 4], [9, 8, 0, 1, -0.25, 0.2, 6, 4], [-1, 18, -6, 0, 1, -0.6, 7, 4],
      ];
      for (const s of sp) spike(h, s, c);
      for (let x = -8; x < 8; x++) { h.set(x, 13, 8, c); h.set(x, 14, 8, c); h.set(x, 15, 8, c); }
      spike(h, [-6, 14, 9, -0.3, -1, 0.15, 3, 3], c); spike(h, [-1, 14, 9, 0.1, -1, 0.25, 3, 3], c); spike(h, [4, 14, 9, 0.3, -1, 0.15, 3, 3], c);
      break;
    }
    case 'tall': {
      // Vegeta: llama alta hacia atrás y frente despejada en punta
      shell(6);
      h.box(-2, 12, 8, 4, 3, 1, c); h.box(-1, 11, 8, 2, 1, 1, c);
      for (let x = -3; x < 3; x++) h.set(x, 15, 8, c);
      const fl: Spike[] = [
        [-1, 18, -2, 0, 1, -0.2, 15, 7], [-6, 17, -2, -0.35, 1, -0.25, 11, 5], [5, 17, -2, 0.35, 1, -0.25, 11, 5],
        [-1, 17, -7, 0, 1, -0.55, 11, 5], [-5, 16, -7, -0.35, 1, -0.5, 9, 4], [4, 16, -7, 0.35, 1, -0.5, 9, 4],
        [-1, 17, 3, 0, 1, 0.12, 10, 5], [-8, 15, 1, -0.6, 1, 0, 6, 3], [7, 15, 1, 0.6, 1, 0, 6, 3],
      ];
      for (const f of fl) spike(h, f, c);
      break;
    }
  }
}

// ----- Humanoide detallado -----

const cache = new Map<string, { parts: Record<string, THREE.Group>; layout: Record<string, [number, number, number]>; height: number }>();

export function voxelHumanoid(spec: ModelSpec, parts: CharacterParts) {
  const key = JSON.stringify(spec);
  let built = cache.get(key);
  if (!built) { built = buildHumanoid(spec); cache.set(key, built); }
  const b = built;
  const place = (name: string) => {
    const pivot = new THREE.Group();
    pivot.position.set(...b.layout[name]);
    pivot.add(b.parts[name].clone());
    parts.body.add(pivot);
    return pivot;
  };
  parts.legL = place('legL'); parts.legR = place('legR');
  place('torso');
  parts.armL = place('armL'); parts.armR = place('armR');
  parts.head = place('head');
  parts.height = b.height;
}

/** Pinta un vóxel según el estampado de la ropa (x horizontal, y desde abajo de la prenda, h su alto). */
function paintPattern(v: { c: string }, p: NonNullable<ModelSpec['pattern']>, x: number, y: number, h: number) {
  const [a, b] = p.colors;
  switch (p.kind) {
    case 'check': v.c = (Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? a : b; break;
    case 'split': v.c = x < 0 ? a : (Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? b : shadeC(b, -0.2); break;
    case 'zigzag': v.c = (y + Math.abs(((x % 4) + 4) % 4 - 2)) % 4 < 2 ? a : b; break;
    case 'flame': v.c = y < 3 + Math.abs(((x % 5) + 5) % 5 - 2) * 1.5 ? (y < 2 ? b : shadeC(b, 0.2)) : a; break;
    case 'fade': v.c = y < h * 0.45 ? b : a; break;
  }
}

/** Arma en la mano (coordenadas del brazo: la mano está abajo, en y 0…2; adelante es z+). */
function weaponVox(v: Vox, shape: WeaponShape, c: string, side: number) {
  const metal = shape === 'katana' || shape === 'sword' || shape === 'knife' || shape === 'greatsword' ? '#e4e8f0' : c;
  const grip = shadeC(c, -0.3);
  switch (shape) {
    case 'shield': case 'roundshield': {
      // Escudo en el antebrazo, del lado de afuera
      const x = side < 0 ? -2 : 4;
      if (shape === 'roundshield') { for (let y = -3; y < 9; y++) for (let z = -4; z < 8; z++) { const d = Math.hypot(y - 2.5, z - 1.5); if (d < 6) v.set(x, y, z, d < 2 ? shadeC(c, 0.35) : d < 4 ? shadeC(c, -0.1) : c); } }
      else { v.box(x, -2, -3, 1, 11, 9, c); v.box(x + (side < 0 ? -1 : 1), 2, 0, 1, 3, 3, shadeC(c, 0.3)); }
      return;
    }
    case 'staff': v.box(1, -12, 1, 2, 30, 2, c); v.box(1, -13, 1, 2, 1, 2, shadeC(c, 0.3)); v.box(1, 17, 1, 2, 1, 2, shadeC(c, 0.3)); return;
    case 'spear': v.box(1, 0, -6, 2, 2, 26, grip); v.box(0, -1, 20, 4, 4, 2, c); v.box(1, 0, 22, 2, 2, 4, '#e4e8f0'); return;
    case 'hammer': v.box(1, 0, 3, 2, 2, 7, grip); v.box(-1, -2, 10, 6, 6, 5, c); v.box(-1, -2, 10, 6, 1, 5, shadeC(c, 0.2)); return;
    case 'gun': v.box(1, -1, 3, 2, 3, 3, grip); v.box(1, 0, 4, 2, 2, 7, c); return;
    case 'knife': v.box(1, 0, 3, 2, 2, 2, grip); v.box(0, -1, 5, 4, 4, 1, c); v.box(1, 0, 6, 2, 1, 6, metal); return;
    case 'katana': v.box(1, 0, 2, 2, 2, 4, grip); v.box(0, -1, 6, 4, 4, 1, c); v.box(1, 0, 7, 1, 2, 16, metal); v.box(2, 1, 7, 1, 1, 15, shadeC(metal, -0.1)); return;
    case 'greatsword': v.box(1, 0, 1, 2, 2, 5, grip); v.box(-1, -1, 6, 6, 4, 2, c); v.box(0, 0, 8, 4, 2, 18, metal); v.box(1, 0, 26, 2, 2, 1, metal); return;
    // Hacha: mango largo y una hoja ancha de un lado
    case 'axe': v.box(1, 0, 0, 2, 2, 18, grip); for (let z = 13; z <= 19; z++) for (let y = 1; y <= 7 - Math.abs(z - 16); y++) v.set(1, y + 1, z, '#e4e8f0'); v.box(0, 1, 14, 4, 1, 4, c); return;
    // Guadaña: vara larga con una hoja curva arriba
    case 'scythe': v.box(1, -10, 1, 2, 28, 2, grip); for (let i = 0; i <= 10; i++) { const z = 2 + i, y = 17 - Math.round(i * i * 0.06); v.set(1, y, z, '#e4e8f0'); v.set(2, y, z, '#e4e8f0'); v.set(1, y - 1, z, shadeC(c, -0.1)); } return;
    // Látigo y cadena: cuelgan de la mano y se arrastran
    case 'whip': for (let i = 0; i < 22; i++) v.set(1 + Math.round(Math.sin(i * 0.5)), -i * 0.7 | 0, 3 + Math.round(i * 0.55), i % 4 === 0 ? shadeC(c, 0.2) : c); v.box(1, 0, 1, 2, 2, 3, grip); return;
    case 'chain': for (let i = 0; i < 18; i++) { const y = -Math.round(i * 0.8), z = 3 + Math.round(i * 0.6); v.set(1, y, z, i % 2 ? '#a8a8b0' : '#7a7a82'); v.set(2, y, z, i % 2 ? '#7a7a82' : '#a8a8b0'); } v.box(0, -16, 12, 4, 4, 4, c); return;
    // Mangual: cadena corta y una bola con púas
    case 'flail': v.box(1, 0, 1, 2, 2, 6, grip); for (let i = 0; i < 8; i++) v.set(1, -i, 7 + (i >> 1), '#8a8a92'); for (let x = -2; x <= 5; x++) for (let y = -13; y <= -6; y++) for (let z = 8; z <= 15; z++) { const d = Math.hypot(x - 1.5, y + 9.5, z - 11.5); if (d <= 3.6) v.set(x, y, z, d > 3 && (x + y + z) % 3 === 0 ? '#e4e8f0' : c); } return;
    // Maza: mango y cabeza con púas
    case 'mace': v.box(1, 0, 1, 2, 2, 10, grip); for (let x = -1; x <= 4; x++) for (let y = -2; y <= 3; y++) for (let z = 10; z <= 15; z++) { const d = Math.hypot(x - 1.5, y - 0.5, z - 12.5); if (d <= 3) v.set(x, y, z, d > 2.4 && (x + y + z) % 2 === 0 ? '#e4e8f0' : c); } return;
    // Tridente: vara y tres puntas
    case 'trident': v.box(1, 0, -6, 2, 2, 26, grip); v.box(-2, 0, 20, 8, 2, 1, c); for (const x of [-2, 1, 4]) v.box(x, 0, 20, 2, 2, x === 1 ? 7 : 5, '#e8d070'); return;
    // Objetos de la vida diaria (compañeros y profes)
    case 'dumbbell': v.box(1, 0, -3, 2, 2, 12, '#c8c8d0'); for (const z of [-6, 9]) v.box(-1, -2, z, 6, 6, 3, c); return;
    case 'laptop': v.box(-2, -1, 2, 8, 1, 7, '#c8c8d0'); v.box(-2, -1, 9, 8, 7, 1, '#2a2a32'); v.box(-1, 0, 10, 6, 5, 1, c, true); return;
    case 'tablet': v.box(-1, -2, 3, 6, 8, 1, '#2a2a32'); v.box(0, -1, 4, 4, 6, 1, c, true); v.box(5, 0, 2, 1, 1, 5, '#f4f0e8'); return;
    case 'book': v.box(0, -3, 2, 4, 8, 6, c); v.box(1, -2, 3, 3, 6, 5, '#f4f0e8'); v.box(0, -3, 2, 1, 8, 6, shadeC(c, -0.2)); return;
    case 'clipboard': v.box(-1, -3, 3, 6, 9, 1, '#9a7448'); v.box(0, -2, 4, 4, 7, 1, '#f8f8f4'); v.box(1, 6, 4, 2, 1, 1, '#a8a8b0');
      for (let y = -1; y < 4; y += 2) v.box(0, y, 5, 4, 1, 1, y % 4 ? c : shadeC(c, 0.2)); return;
    case 'marker': v.box(1, 0, 2, 2, 2, 6, '#f4f4f0'); v.box(1, 0, 8, 2, 2, 2, c); return;
    case 'mug': v.box(0, -1, 2, 4, 5, 4, c); v.box(4, 0, 3, 1, 3, 1, c); v.box(1, 3, 3, 2, 1, 2, '#4a2a18'); return;
    // Objetos de los célebres
    case 'bulb': v.box(1, 0, 3, 2, 2, 2, '#a8a8b0'); v.box(0, -1, 5, 4, 4, 4, c, true); v.box(1, 0, 9, 2, 2, 1, c, true); return;
    case 'coil': v.box(1, -2, 3, 2, 2, 2, '#5a3a20'); for (let y = 0; y < 10; y++) v.box(0, y, 2, 4, 1, 4, y % 2 ? '#c8783a' : '#e8a050'); v.box(-1, 10, 1, 6, 2, 6, '#c8c8d0'); v.set(1, 12, 3, c, true); v.set(3, 13, 2, c, true); v.set(0, 13, 4, c, true); return;
    case 'brush': v.box(1, 0, 2, 2, 2, 9, '#c8a070'); v.box(1, 0, 11, 2, 2, 2, '#a8a8b0'); v.box(1, 0, 13, 2, 2, 2, c); return;
    case 'telescope': v.box(1, 0, -2, 2, 2, 8, c); v.box(0, -1, 6, 4, 4, 6, shadeC(c, 0.1)); v.box(0, -1, 12, 4, 4, 1, '#e8c040'); return;
    case 'flask': v.box(1, 3, 3, 2, 3, 2, '#d8e8f0'); v.box(0, -2, 2, 4, 5, 4, '#d8e8f0'); v.box(0, -2, 2, 4, 3, 4, c, true); return;
    case 'apple': v.box(0, -1, 3, 4, 4, 4, c); v.set(1, 3, 4, '#5a3a20'); v.set(2, 3, 5, '#3ec88a'); return;
    case 'baton': v.box(1, 0, 2, 2, 2, 2, '#3a2a20'); v.box(1, 1, 4, 1, 1, 9, c); return;
    case 'scroll': v.box(0, -2, 2, 4, 8, 2, c); v.box(-1, -3, 2, 6, 1, 2, '#8a5a32'); v.box(-1, 6, 2, 6, 1, 2, '#8a5a32'); return;
    case 'guitar': v.box(-1, -6, 3, 6, 6, 2, c); v.box(0, -4, 5, 4, 2, 1, '#3a2010'); v.box(1, 0, 3, 2, 10, 1, '#5a3a20'); v.box(0, 10, 3, 4, 2, 1, '#3a2010'); return;
    case 'pipe': v.box(1, 0, 2, 1, 1, 5, '#2a1a10'); v.box(0, 0, 6, 3, 3, 3, c); return;
    case 'gear': for (let a = 0; a < 16; a++) { const t = (a / 16) * Math.PI * 2; const r = a % 2 ? 4 : 3; v.set(2 + Math.round(Math.cos(t) * r), 1 + Math.round(Math.sin(t) * r), 4, c); } v.box(1, 0, 4, 2, 2, 1, shadeC(c, -0.2)); return;
    case 'chalk': v.box(1, 0, 3, 1, 1, 4, c); return;
    case 'quill': v.box(1, 0, 2, 1, 1, 4, '#3a2a20'); for (let i = 0; i < 8; i++) v.box(1, i, 6 - Math.floor(i / 3), 2, 1, 1, c); return;
    case 'rocket': v.box(0, -2, 2, 4, 10, 4, c); v.box(1, 8, 3, 2, 2, 2, '#c23c3a'); v.box(-1, -2, 2, 1, 3, 4, '#c23c3a'); v.box(4, -2, 2, 1, 3, 4, '#c23c3a'); v.box(1, -3, 3, 2, 1, 2, '#ffb347', true); return;
    // Inventos: la antorcha (el fuego), el celular de 1973 (un ladrillo con antena), la pelota, la tablilla con cuñas,
    // la hoz de pedernal, el plantón y la rueda maciza de madera
    case 'torch': v.box(1, 0, 0, 2, 2, 10, '#6a4a2a'); v.box(0, -1, 9, 4, 4, 2, '#3a2a1a'); v.box(0, -1, 11, 4, 4, 3, c, true); v.box(1, 0, 14, 2, 2, 2, '#ffd23d', true); v.set(1, 1, 16, '#fff0a0', true); return;
    case 'phone': v.box(0, -1, 2, 4, 3, 11, c); for (let z = 4; z <= 8; z += 2) for (const x of [0, 2]) v.set(x + 1, 2, z, shadeC(c, -0.25)); v.box(1, 2, 10, 2, 1, 2, '#5aff8a', true); v.box(1, 0, 13, 1, 1, 6, '#2a2a2a'); return;
    case 'ball': for (let x = -2; x <= 5; x++) for (let y = -3; y <= 4; y++) for (let z = 3; z <= 10; z++) { const d = Math.hypot(x - 1.5, y - 0.5, z - 6.5); if (d <= 3.7) v.set(x, y, z, (Math.abs(x - 1.5) < 1.2 && y > 2) || (z > 9 && Math.abs(y) < 2) || (x < -1 && Math.abs(z - 6.5) < 1.2) ? '#1a1a1e' : c); } return;
    case 'claytablet': v.box(-1, -2, 2, 6, 8, 2, c); for (let y = -1; y <= 4; y += 2) for (let x = -1; x <= 3; x += 2) v.set(x + ((y + 1) % 4 ? 1 : 0), y, 4, shadeC(c, -0.28)); return;
    case 'sickle': v.box(1, 0, 0, 2, 2, 6, '#8a5a32'); for (let i = 0; i <= 9; i++) { const t = (i / 9) * Math.PI * 0.95; v.set(1, Math.round(Math.sin(t) * 4.5), 6 + Math.round((1 - Math.cos(t)) * 3), c); v.set(2, Math.round(Math.sin(t) * 4.5), 6 + Math.round((1 - Math.cos(t)) * 3), shadeC(c, -0.12)); } return;
    case 'sapling': v.box(0, -1, 1, 4, 4, 3, '#8a5a32'); v.box(1, 0, 4, 1, 1, 6, '#5a3a20'); v.box(-1, -1, 7, 3, 3, 2, c); v.box(2, 0, 9, 3, 2, 2, shadeC(c, 0.1)); v.box(0, 0, 11, 3, 2, 2, c); return;
    case 'wheel': for (let y = -5; y <= 5; y++) for (let z = -5; z <= 5; z++) { const d = Math.hypot(y, z); if (d <= 5.4) v.box(0, y, z + 7, 4, 1, 1, d > 4.4 ? shadeC(c, -0.2) : d < 1.2 ? '#3a2a1a' : (y + 20) % 3 === 0 ? shadeC(c, 0.08) : c); } return;
    case 'compass': v.box(0, -1, 3, 4, 1, 4, c); v.box(1, 0, 4, 2, 1, 2, '#f4f0e8'); v.set(2, 1, 4, '#c23c3a'); return;
    // Arco: vertical en la mano, con la cuerda
    case 'bow': for (let y = -10; y <= 10; y++) { const z = 4 + Math.round(3.5 * Math.cos((y / 10) * (Math.PI / 2))); v.set(1, y, z, c); v.set(2, y, z, shadeC(c, -0.15)); v.set(1, y, 4, '#e8e8e0'); } return;
    // Abanico abierto
    case 'fan': for (let r = 2; r <= 9; r++) for (let a = -0.9; a <= 0.9; a += 0.12) { const y = Math.round(Math.sin(a) * r), z = 3 + Math.round(Math.cos(a) * r); v.set(1, y, z, r === 9 ? shadeC(c, 0.25) : Math.round(a * 10) % 3 === 0 ? shadeC(c, -0.1) : c); } return;
    // Garras: tres hojas que salen de los nudillos
    case 'claws': for (const x of [0, 1.5, 3]) v.box(Math.round(x), 0, 4, 1, 1, 8, '#e4e8f0'); return;
    default: v.box(1, 0, 3, 2, 2, 3, grip); v.box(-1, -1, 6, 6, 4, 1, c); v.box(1, 0, 7, 2, 2, 12, metal); return;
  }
}

/** Forma de la cabeza: redondea, alarga o ensancha el cubo (la cara sigue en z = 7). */
function headShape(hd: Vox, shape: ModelSpec['head'], skin: string) {
  if (shape === 'round' || shape === 'egg' || shape === 'tall') {
    for (const v of [...hd.cells.values()]) if (Math.hypot(v.x + 0.5, (v.y - 7.5) * (shape === 'round' ? 1 : 0.85), v.z + 0.5) > 10.4 && v.y > 1) hd.del(v.x, v.y, v.z);
  }
  if (shape === 'egg' || shape === 'tall') {
    // Cráneo más alto (huevo: Freezer, namekianos; alto: Jiren, los Kaioshin)
    const top = shape === 'tall' ? 22 : 20;
    for (let y = 16; y < top; y++) { const r = 7 - Math.max(0, y - 17) * (shape === 'tall' ? 0.9 : 1.4); for (let x = -8; x < 8; x++) for (let z = -8; z < 8; z++) if (Math.hypot(x + 0.5, z + 0.5) <= r) hd.set(x, y, z, skin); }
    if (shape === 'egg') for (const v of [...hd.cells.values()]) if (v.y < 4 && (v.x === -8 || v.x === 7)) hd.del(v.x, v.y, v.z);
  }
  if (shape === 'wide') { hd.box(-9, 1, -7, 1, 13, 14, skin); hd.box(8, 1, -7, 1, 13, 14, skin); hd.box(-8, 0, 7, 16, 3, 1, skin); }
}

/** Cara con máscara: lentes según el personaje y, si tiene, la boca (los dientes de Venom, la mandíbula del Capitán). */
function maskFace(hd: Vox, spec: ModelSpec, skin: string) {
  const lens = spec.eyes ?? '#ffffff';
  const shape = spec.eyeShape ?? 'round';
  for (const s of [-1, 1]) {
    const X = (x: number) => (s < 0 ? x : -1 - x);
    const L = (x: number, y: number) => hd.set(X(x), y, 8, lens, true);
    if (shape === 'narrow') for (let x = -6; x <= -3; x++) L(x, 7);
    else if (shape === 'sharp') { for (let x = -7; x <= -3; x++) for (let y = 6; y <= 8; y++) if (!(y === 8 && x >= -4) && !(y === 6 && x === -7)) L(x, y); L(-8, 9); L(-7, 9); L(-3, 5); }
    else if (shape === 'big') for (let x = -7; x <= -3; x++) for (let y = 5; y <= 9; y++) { if (!((y === 5 || y === 9) && (x === -7 || x === -3))) L(x, y); }
    else if (shape !== 'blank') for (let x = 0; x < 4; x++) for (let y = 0; y < 3; y++) hd.set(X(-6 + x), 6 + y + (x === 3 ? -1 : 0), 8, lens, true);
  }
  if (!spec.maskHalf && spec.mouth !== 'teeth') for (let y = 1; y < 15; y++) hd.paint(-1, y, 7, shadeC(skin, -0.12));
  if (spec.mouth || spec.maskHalf) {
    const line = shadeC(spec.maskHalf ? spec.skin : skin, -0.35), dark = '#3a1a22', teeth = '#fbfaf6';
    const M = (x: number, y: number, c: string) => hd.set(x, y, 7, c);
    switch (spec.mouth ?? 'serious') {
      case 'teeth': for (let x = -6; x <= 5; x++) { M(x, 1, teeth); M(x, 3, teeth); M(x, 2, x % 2 ? dark : teeth); } M(-1, 0, '#c84a8a'); M(0, 0, '#c84a8a'); M(0, -1, '#c84a8a'); break;
      case 'smile': for (let x = -2; x <= 1; x++) M(x, 2, line); M(-3, 3, line); M(2, 3, line); break;
      case 'grin': for (let x = -2; x <= 1; x++) { M(x, 1, dark); M(x, 2, teeth); } break;
      case 'smirk': for (let x = -2; x <= 0; x++) M(x, 2, line); M(1, 3, line); break;
      case 'frown': M(-1, 3, line); M(0, 3, line); M(-2, 2, line); M(1, 2, line); break;
      default: for (let x = -2; x <= 1; x++) M(x, 2, line);
    }
  }
}

/** Cara de la cabeza voxel (z = 7 es el frente): ojos, cejas, nariz, boca y orejas según la ficha. */
function drawFace(hd: Vox, spec: ModelSpec, skin: string, hairC: string) {
  const lash = '#1d1a26';
  // Manchas de panda alrededor de los ojos (se dibujan antes que los ojos)
  if (spec.accessories?.includes('panda')) for (const x0 of [-8, 3]) for (let y = 3; y <= 9; y++) for (let x = x0; x < x0 + 5; x++) hd.set(x, y, 7, '#1c1c1c');
  const brow = spec.brows ?? shadeC(hairC, -0.05);
  const iris = spec.eyes ?? '#3a2a20', glow = !!spec.eyes && spec.eyes !== '#3a2a20';
  const white = '#f6f4f0', pupil = '#120e18';
  const shape = spec.eyeShape ?? 'round';
  for (const s of [-1, 1]) {
    // X: coordenada del ojo izquierdo (afuera −7 … adentro −3), reflejada para el derecho
    const X = (x: number) => (s < 0 ? x : -1 - x);
    const P = (x: number, y: number, c: string, e = false) => hd.set(X(x), y, 7, c, e);
    switch (shape) {
      case 'big':
        for (let y = 4; y <= 8; y++) for (let x = -7; x <= -4; x++) if (!((y === 4 || y === 8) && (x === -7 || x === -4))) P(x, y, x === -7 ? white : iris, glow && x !== -7);
        if (!glow) { P(-6, 6, pupil); P(-5, 6, pupil); P(-6, 7, pupil); P(-5, 7, pupil); }
        P(-5, 7, '#ffffff', true); P(-6, 5, '#ffffff');
        for (let x = -8; x <= -4; x++) P(x, 9, lash);
        break;
      case 'sharp':
        for (let y = 5; y <= 6; y++) { P(-6, y, white); P(-5, y, iris, glow); P(-4, y, iris, glow); }
        if (!glow) P(-5, 6, pupil);
        for (let x = -7; x <= -4; x++) P(x, 7, lash);
        P(-3, 6, lash); P(-8, 8, lash);
        break;
      case 'narrow':
        P(-6, 6, white); P(-5, 6, iris, glow); P(-4, 6, iris, glow);
        for (let x = -7; x <= -3; x++) P(x, 7, lash);
        break;
      case 'blank':
        for (let y = 5; y <= 7; y++) for (let x = -6; x <= -4; x++) P(x, y, spec.eyes ?? white, glow);
        for (let x = -7; x <= -4; x++) P(x, 8, lash);
        break;
      case 'closed':
        P(-7, 5, lash); P(-6, 6, lash); P(-5, 6, lash); P(-4, 5, lash);
        break;
      case 'wide':
        for (let y = 4; y <= 8; y++) for (let x = -7; x <= -3; x++) if (!((y === 4 || y === 8) && (x === -7 || x === -3))) P(x, y, white);
        P(-5, 6, iris, glow); if (!glow) P(-5, 6, pupil);
        break;
      case 'tired':
        for (let y = 5; y <= 6; y++) { P(-6, y, white); P(-5, y, iris, glow); P(-4, y, iris, glow); }
        if (!glow) P(-5, 5, pupil);
        for (let x = -7; x <= -4; x++) { P(x, 7, lash); P(x, 8, shadeC(skin, -0.12)); }
        break;
      default:
        for (let y = 5; y <= 7; y++) { P(-6, y, white); P(-5, y, iris, glow); P(-4, y, iris, glow); }
        if (!glow) { P(-5, 5, pupil); P(-5, 6, pupil); P(-4, 7, '#ffffff'); }
        for (let x = -7; x <= -4; x++) P(x, 8, lash);
    }
    if (spec.lashes && shape !== 'closed') { P(-8, 8, lash); P(-8, 9, lash); }
    // Antifaz: una franja del color sobre los ojos, con lentes blancos
    if (spec.domino) { for (let x = -8; x <= -1; x++) for (let y = 4; y <= 9; y++) if (!(y === 4 && x === -8) && !(x >= -2 && (y < 6 || y > 8))) P(x, y, spec.domino); for (let x = -7; x <= -4; x++) for (let y = 6; y <= 7; y++) P(x, y, '#ffffff', true); }
    // Cejas
    const b = spec.brow ?? 'normal';
    const by = shape === 'big' || shape === 'wide' ? 11 : 10;
    if (b === 'normal') for (let x = -7; x <= -4; x++) P(x, by, brow);
    else if (b === 'thick') for (let x = -7; x <= -4; x++) { P(x, by, brow); P(x, by + 1, brow); }
    else if (b === 'raised') for (let x = -7; x <= -4; x++) P(x, by + 1, brow);
    else if (b === 'angry') { P(-7, by + 1, brow); P(-6, by + 1, brow); P(-5, by, brow); P(-4, by, brow); P(-3, by - 1, brow); }
    else if (b === 'worried') { P(-7, by - 1, brow); P(-6, by, brow); P(-5, by, brow); P(-4, by + 1, brow); P(-3, by + 1, brow); }
    // Orejas
    const ex = s < 0 ? -9 : 8;
    hd.box(ex, 5, -1, 1, 4, 2, skin); hd.set(ex, 6, 0, shadeC(skin, -0.12));
  }
  // Nariz
  hd.set(-1, 4, 8, shadeC(skin, -0.04)); hd.set(0, 4, 8, shadeC(skin, -0.08));
  // Boca
  const line = shadeC(skin, -0.35), dark = '#3a1a22', teeth = '#fbfaf6';
  const M = (x: number, y: number, c: string) => hd.set(x, y, 7, c);
  switch (spec.mouth ?? 'neutral') {
    case 'smile': for (let x = -2; x <= 1; x++) M(x, 2, line); M(-3, 3, line); M(2, 3, line); break;
    case 'grin': for (let x = -2; x <= 1; x++) { M(x, 1, dark); M(x, 2, teeth); } M(-3, 3, line); M(2, 3, line); M(-3, 2, dark); M(2, 2, dark); break;
    case 'frown': M(-1, 3, line); M(0, 3, line); M(-2, 2, line); M(1, 2, line); break;
    case 'serious': for (let x = -2; x <= 1; x++) M(x, 2, line); break;
    case 'fangs': for (let x = -2; x <= 1; x++) M(x, 2, line); M(-2, 1, teeth); M(1, 1, teeth); break;
    case 'open': M(-1, 2, dark); M(0, 2, dark); M(-1, 1, '#c84a5a'); M(0, 1, '#c84a5a'); M(-2, 2, line); M(1, 2, line); break;
    case 'smirk': for (let x = -2; x <= 0; x++) M(x, 2, line); M(1, 3, line); break;
    case 'teeth': for (let x = -4; x <= 3; x++) { M(x, 3, dark); M(x, 1, dark); M(x, 2, x % 2 ? teeth : shadeC(teeth, -0.15)); } M(-5, 3, dark); M(4, 3, dark); break;
    case 'none': break;
    default: M(-1, 2, line); M(0, 2, line);
  }
}

const hsh3 = (x: number, y: number, z: number) => (((x * 73856093) ^ (y * 19349663) ^ (z * 83492791)) >>> 0) % 97;

// ----- Ropa de época (célebres) -----

const EPOCA = new Set(['coat', 'uniform', 'dress', 'toga', 'tunic', 'hanfu', 'dhoti', 'labcoat', 'doublet', 'turtleneck', 'vest', 'parka']);
interface TorsoBox { x0: number; x1: number; y0: number; y1: number; W: number; legH: number; torsoH: number; top: string; accent: string; fold: string; skin: string }

/** Falda o faldón: de `bottom` a la cintura, abriéndose `flare` cubos por fila; `keep` decide qué cubos van. */
function skirt(t: Vox, b: TorsoBox, bottom: number, flare: number, color: (x: number, y: number, z: number) => string, keep: (x: number, z: number, g: number) => boolean = () => true) {
  for (let y = bottom; y < b.y0; y++) {
    const g = Math.round((b.y0 - y) * flare);
    for (let x = b.x0 - g; x <= b.x1 + g; x++) for (let z = -4 - g; z < 4 + g; z++) if (keep(x, z, g)) t.set(x, y, z, color(x, y, z));
  }
}

function epocaTorso(t: Vox, spec: ModelSpec, b: TorsoBox) {
  const { x0, x1, y0, y1, W, legH, torsoH, top, accent, fold, skin } = b;
  const white = '#f4f0e8';
  const folds = (c: string) => (x: number, y: number) => ((x + 40) % 3 === 0 ? shadeC(c, -0.07) : y % 7 === 0 ? shadeC(c, 0.04) : c);
  switch (spec.top) {
    case 'coat': {
      // Levita del siglo XIX (Tesla, Darwin, Babbage): abierta, con chaleco, cuello de camisa, solapas y faldones atrás
      for (let y = y0; y <= y1; y++) for (let x = -3; x <= 2; x++) t.paint(x, y, 3, accent);
      for (let y = y0 + 2; y < y1 - 3; y += 2) t.paint(-1, y, 3, shadeC(accent, -0.3));
      for (let y = y1 - 2; y <= y1; y++) for (const x of [-1, 0]) t.paint(x, y, 3, white);
      for (let i = 0; i < 6; i++) { t.paint(-4 + (i > 3 ? 1 : 0), y1 - i, 3, shadeC(top, -0.16)); t.paint(3 - (i > 3 ? 1 : 0), y1 - i, 3, shadeC(top, -0.16)); }
      t.box(x0, y1, -5, W, 2, 2, shadeC(top, -0.1));
      skirt(t, b, Math.round(legH * 0.25), 0.1, folds(top), (x, z) => z < 1 && !(z < -3 && (x === -1 || x === 0)));
      break;
    }
    case 'uniform': {
      // Uniforme militar de gala (Napoleón, Bolívar, Grau): cuello alto, dos filas de botones dorados y faldones cortos
      t.box(x0, y1 - 1, -4, W, 2, 8, accent);
      for (let y = y0 + 3; y < y1 - 2; y += 2) { t.set(-3, y, 4, accent, true); t.set(2, y, 4, accent, true); }
      for (let y = y0 + 2; y < y1 - 1; y++) for (const x of [-2, -1, 0, 1]) t.paint(x, y, 3, shadeC(top, 0.05));
      t.box(x0, y0, -5, W, 2, 10, shadeC(accent, -0.1));
      skirt(t, b, Math.round(legH * 0.55), 0.05, () => top, (_x, z) => z < 0);
      break;
    }
    case 'dress': {
      // Vestido largo hasta el piso (Lovelace, Curie, Frida): corpiño, cintura marcada, cuello de encaje y falda ancha
      for (let x = -3; x <= 2; x++) t.paint(x, y1, 3, accent);
      t.box(-2, y1 - 1, 4, 4, 1, 1, accent);
      const sk = spec.legs ?? top;
      skirt(t, b, 0, 0.3, (x, y, z) => (y === 0 || y === 1 ? accent : (x + 40) % 4 === 0 && z > 0 ? shadeC(sk, -0.07) : sk));
      break;
    }
    case 'toga': {
      // Quitón y manto griegos (Sócrates, Platón, Hipatia): tela que cruza en diagonal, un hombro al aire y falda recta
      for (const v of [...t.cells.values()]) if (v.x <= x0 + 2 && v.y >= y1 - 3) v.c = skin;
      for (let y = y0; y <= y1; y++) { const xc = Math.round(x0 + ((y - y0) / torsoH) * (W - 1)); for (let x = xc - 2; x <= xc + 1; x++) for (const z of [3, -4]) t.paint(x, y, z, accent); }
      skirt(t, b, Math.round(legH * 0.3), 0.06, (x, y) => ((x + 40) % 3 === 0 ? fold : y % 5 === 0 ? shadeC(top, 0.04) : top));
      for (let y = Math.round(legH * 0.3); y < y0; y++) t.set(x1 - 1, y, 4, accent);
      break;
    }
    case 'tunic': {
      // Unku inca (Pachacútec, Túpac Amaru): túnica recta hasta la rodilla, sin mangas, con una franja de tocapus
      const toc = (x: number, y: number) => ((Math.floor((x + 40) / 2) + Math.floor(y / 2)) % 2 ? accent : shadeC(accent, -0.35));
      for (let y = y1 - 6; y <= y1 - 3; y++) for (let x = x0; x <= x1; x++) { t.paint(x, y, 3, toc(x, y)); t.paint(x, y, -4, toc(x, y)); }
      for (let i = 0; i < 3; i++) for (let x = -2 + i; x < 2 - i; x++) t.paint(x, y1 - i, 3, shadeC(top, -0.2));
      t.box(x0, y0, -4, W, 2, 8, top);
      skirt(t, b, Math.round(legH * 0.4), 0, (x, y) => (y < Math.round(legH * 0.4) + 3 ? toc(x, y) : top));
      break;
    }
    case 'hanfu': {
      // Túnica china (Confucio): cuello cruzado, faja ancha y falda hasta los tobillos
      for (let i = 0; i < torsoH - 3; i++) { const x = Math.round(-3 + i * 0.45); t.paint(x, y1 - i, 3, accent); t.paint(x + 1, y1 - i, 3, accent); }
      for (let i = 0; i < 4; i++) t.paint(2 - i, y1 - i, 3, accent);
      t.box(x0 - 1, y0 + 1, -5, W + 2, 4, 10, accent);
      t.box(x0 - 1, y0 + 2, 5, 2, 1, 1, shadeC(accent, -0.15));
      skirt(t, b, 1, 0.15, folds(top));
      break;
    }
    case 'dhoti': {
      // Gandhi: chal de algodón sobre los hombros con el pecho al aire en V, y el dhoti atado hasta las rodillas
      for (const v of [...t.cells.values()]) if (v.z === 3 && v.y > y1 - 8 && Math.abs(v.x + 0.5) < (v.y - (y1 - 8)) * 0.55) v.c = skin;
      skirt(t, b, Math.round(legH * 0.45), 0.08, folds(top));
      break;
    }
    case 'labcoat': {
      // Bata de laboratorio abierta, con bolsillos (Rosalind Franklin)
      for (let y = y0; y <= y1; y++) for (let x = -2; x <= 1; x++) t.paint(x, y, 3, accent);
      for (let i = 0; i < 5; i++) { t.paint(-3, y1 - i, 3, shadeC(top, -0.12)); t.paint(2, y1 - i, 3, shadeC(top, -0.12)); }
      t.box(x0, y0, -4, W, 2, 8, top);
      skirt(t, b, Math.round(legH * 0.4), 0.06, folds(top), (x, z) => !(z > 1 && x >= -2 && x <= 1));
      for (const x of [x0 + 1, x1 - 3]) { t.box(x, y0 - 4, 4, 3, 1, 1, shadeC(top, -0.15)); t.box(x, y0 + 2, 4, 3, 1, 1, shadeC(top, -0.15)); }
      break;
    }
    case 'doublet': {
      // Jubón del Siglo de Oro (Shakespeare, Cervantes, Garcilaso): botones al centro, tajos y cintura en punta
      for (let x = x0 + 1; x <= x1; x += 3) for (let y = y0 + 2; y < y1 - 1; y++) { t.paint(x, y, 3, accent); t.paint(x, y, -4, accent); }
      for (let y = y0 + 1; y < y1; y += 2) t.set(-1, y, 4, '#e8c040');
      t.box(-1, y0 - 2, 3, 2, 2, 1, top);
      skirt(t, b, y0 - 2, 0.6, () => shadeC(top, -0.06));
      break;
    }
    case 'turtleneck': {
      // Cuello alto de punto (Steve Jobs)
      t.box(-4, y1, -4, 8, 2, 8, top);
      for (let x = -4; x < 4; x++) t.set(x, y1 + 1, 4, shadeC(top, 0.06));
      break;
    }
    case 'vest': {
      // Chaleco con camisa arremangada (Edison en el taller)
      for (let y = y0; y <= y1; y++) for (const x of [-1, 0]) t.paint(x, y, 3, white);
      for (let i = 0; i < 4; i++) { t.paint(-2, y1 - i, 3, white); t.paint(1, y1 - i, 3, white); }
      for (let y = y0 + 2; y < y1 - 3; y++) for (const x of [-1, 0]) t.paint(x, y, 3, accent);
      for (let y = y0 + 2; y < y1 - 2; y += 2) t.set(-2, y, 4, shadeC(top, -0.3));
      break;
    }
    case 'parka': {
      // Parka de piel de los exploradores polares (Amundsen): abultada, con ribete de piel y cierre al centro
      const fur = '#e8e0d0';
      t.box(x0 - 1, y0, -5, W + 2, torsoH - 1, 10, top);
      for (let y = y0; y < y1; y++) t.set(-1, y, 5, shadeC(top, -0.2));
      skirt(t, b, Math.round(legH * 0.55), 0.08, folds(top));
      t.box(x0 - 2, Math.round(legH * 0.55), -6, W + 4, 2, 12, fur);
      break;
    }
  }
}

/** Mangas de época: charreteras, puños, mangas anchas o abullonadas. */
function epocaArm(v: Vox, spec: ModelSpec, s: number, armH: number, top: string, accent: string) {
  switch (spec.top) {
    case 'uniform':
      v.box(-1, armH - 1, -1, 6, 2, 6, accent, true);
      for (let z = -1; z < 5; z++) v.set(s < 0 ? -1 : 4, armH - 2 - (z & 1), z, shadeC(accent, -0.1));
      v.box(0, 3, 0, 4, 2, 4, shadeC(spec.sash ?? accent, -0.05));
      break;
    case 'coat': case 'labcoat': v.box(0, 3, 0, 4, 1, 4, '#f4f0e8'); break;
    case 'dress': v.box(-1, armH - 5, -1, 6, 5, 6, top); v.box(0, 3, 0, 4, 1, 4, accent); break;
    case 'hanfu': v.box(-1, 0, -2, 6, 7, 8, top); v.box(-1, 0, -2, 6, 1, 8, accent); break;
    case 'doublet': v.box(-1, armH - 4, -1, 6, 4, 6, top); for (let z = 0; z < 4; z += 2) v.set(s < 0 ? -1 : 4, armH - 3, z, accent); v.box(0, 3, 0, 4, 1, 4, '#f4f0e8'); break;
    case 'parka': v.box(-1, 2, -1, 6, 2, 6, '#e8e0d0'); break;
    case 'toga': if (s < 0) v.box(0, armH - 6, 0, 4, 6, 4, top); break;
    case 'vest': v.box(0, armH - 9, 0, 4, 1, 4, shadeC('#f4f0e8', -0.1)); break;
  }
}

function buildHumanoid(spec: ModelSpec) {
  const build = spec.build ?? 'normal';
  const hm = spec.height ?? 1;
  const W = build === 'fat' ? 18 : build === 'broad' ? 16 : build === 'slim' ? 10 : 12;
  const kid = build === 'kid';
  const legH = Math.max(6, Math.round((kid ? 8 : 12) * hm));
  const torsoH = Math.max(10, Math.round((kid ? 11 : 13) * hm));
  const top = spec.body;
  const legsC = spec.legs ?? spec.body;
  const bootC = spec.boots ?? shadeC(legsC, -0.18);
  const gloveC = spec.gloves ?? spec.mask ?? spec.skin;
  const accent = spec.accent ?? shadeC(top, -0.15);
  const acc = spec.accessoryColor ?? accent;
  const skin = spec.mask ?? spec.skin;
  const hasAcc = (a: string) => (spec.accessories ?? []).includes(a as never);
  const fold = shadeC(top, -0.07), foldL = shadeC(legsC, -0.07);
  // 'suit' con emblema, capa o máscara es un traje de héroe, no un traje formal
  // 'bodysuit': traje ajustado sin corbata (Jiren y las Tropas del Orgullo); 'suit' con emblema, capa o máscara también
  const hero = spec.top === 'bodysuit' || (spec.top === 'suit' && !!(spec.emblem || spec.cape || spec.mask));
  const out: Record<string, THREE.Group> = {};
  const vx: Record<string, { v: Vox; off: [number, number, number] }> = {};
  const layout: Record<string, [number, number, number]> = {};

  // Piernas: pantalón con pliegue, bota con suela, caña y puntera
  const legW = W / 2;
  for (const s of [-1, 1]) {
    const v = new Vox();
    v.box(0, 0, 0, legW, legH, 6, legsC);
    for (let y = 5; y < legH; y += 3) v.set(s < 0 ? legW - 1 : 0, y, 5, foldL);
    v.box(0, 0, 0, legW, 4, 6, bootC);
    v.box(0, 0, 6, legW, 2, 1, bootC);
    v.box(0, 0, 0, legW, 1, 7, shadeC(bootC, -0.25));
    v.box(0, 4, 0, legW, 1, 6, shadeC(bootC, 0.1));
    if (spec.top === 'gi' && spec.boots) v.box(0, 4, 0, legW, 2, 6, accent);
    // Calzas abullonadas del jubón (Shakespeare, Cervantes): arriba de la pierna, con tajos del color de acento
    if (spec.top === 'doublet') { v.box(-1, legH - 5, -1, legW + 2, 5, 8, top); for (let x = 0; x < legW; x += 2) v.box(x, legH - 5, 7, 1, 5, 1, accent); }
    // Uniforme: franja dorada a lo largo del pantalón
    if (spec.top === 'uniform') v.box(s < 0 ? 0 : legW - 1, 5, 2, 1, legH - 5, 2, accent);
    if (spec.gear?.knees) { v.box(0, 6, 5, legW, 3, 2, spec.gear.knees); v.box(0, 7, 6, legW, 1, 1, shadeC(spec.gear.knees, 0.25)); }
    const name = s < 0 ? 'legL' : 'legR';
    vx[name] = { v, off: [legW / 2, legH, 3] };
    layout[name] = [(s < 0 ? -legW / 2 : legW / 2) * V, legH * V, 0];
  }

  // Torso
  const t = new Vox();
  const x0 = -W / 2, x1 = W / 2 - 1, y0 = legH, y1 = legH + torsoH - 1;
  t.box(x0, y0, -4, W, torsoH, 8, top);
  for (let y = y0 + 3; y < y1 - 2; y += 2) { t.paint(x0 + 2, y, 3, fold); t.paint(x1 - 2, y + 1, 3, fold); }
  t.box(x0, y0, -4, W, 2, 8, accent);
  t.box(x0, y1, -4, W, 1, 8, shadeC(top, 0.05));
  if (spec.top === 'gi') {
    // Cuello en V con la camiseta de abajo y el nudo del cinturón colgando
    for (let i = 0; i < 5; i++) for (let x = -3 + Math.floor(i / 2); x < 3 - Math.floor(i / 2); x++) t.paint(x, y1 - i, 3, accent);
    t.box(-2, y0 - 3, 4, 1, 4, 1, accent); t.box(1, y0 - 2, 4, 1, 3, 1, accent); t.box(-1, y0, 4, 2, 2, 1, shadeC(accent, -0.1));
  } else if (spec.top === 'armor') {
    t.box(x0, y1 - 6, 4, W, 7, 1, accent); t.box(x0, y1 - 6, -5, W, 7, 1, accent);
    t.box(x0, y1, 4, W, 1, 1, shadeC(accent, 0.08));
    for (const x of [x0 - 1, x1 - 1]) t.box(x, y1 - 1, -4, 3, 3, 8, accent);
    t.box(x0, y0 + 2, 4, W, 1, 1, shadeC(accent, -0.08));
  } else if (hero) {
    // Traje de héroe: ajustado, con músculos marcados y el emblema grande al centro
    for (let y = y0 + 3; y < y0 + 8; y += 2) for (const x of [-1, 0]) t.paint(x, y, 3, fold);
    t.paint(x0 + 1, y1 - 3, 3, fold); t.paint(x1 - 1, y1 - 3, 3, fold);
  } else if (spec.top === 'jacket' || spec.top === 'suit') {
    const shirt = spec.top === 'suit' ? '#f4f4f4' : shadeC(top, 0.14);
    for (let y = y0 + 2; y <= y1; y++) for (const x of [-2, -1, 0, 1]) t.paint(x, y, 3, shirt);
    for (let i = 0; i < 4; i++) { t.paint(-3, y1 - i, 3, shadeC(top, -0.14)); t.paint(2, y1 - i, 3, shadeC(top, -0.14)); }
    if (spec.top === 'suit') for (let y = y1 - 7; y < y1; y++) { t.paint(-1, y, 3, accent); t.paint(0, y, 3, accent); }
    t.box(x0, y1, -5, W, 2, 2, shadeC(top, -0.12));
    t.box(x0, y0 - 4, -5, W, 5, 1, top);
  } else if (spec.top === 'robe') {
    for (let y = Math.round(legH * 0.2); y < y0; y++) { const g = Math.round((y0 - y) / 4); t.box(x0 - g, y, -4 - g, W + 2 * g, 1, 8 + 2 * g, y % 3 ? top : fold); }
    t.box(x0 + 2, y0 - 1, 4, 2, torsoH, 1, accent);
  } else if (spec.top && EPOCA.has(spec.top)) {
    epocaTorso(t, spec, { x0, x1, y0, y1, W, legH, torsoH, top, accent, fold, skin: spec.skin });
  } else {
    t.box(-3, y1, 3, 6, 1, 1, shadeC(top, -0.12));
  }
  // Cuellos y condecoraciones: corbatín blanco de época, moño, medalla y banda cruzada
  if (hasAcc('cravat')) { t.box(-3, y1 - 1, 4, 6, 2, 1, '#f4f0e8'); t.box(-2, y1 - 4, 4, 4, 3, 1, '#ece6da'); t.box(-1, y1 - 5, 5, 2, 2, 1, '#f4f0e8'); }
  if (hasAcc('bowtie')) { t.box(-3, y1 - 1, 4, 2, 2, 1, acc); t.box(1, y1 - 1, 4, 2, 2, 1, acc); t.box(-1, y1 - 1, 5, 2, 2, 1, shadeC(acc, -0.15)); }
  if (hasAcc('medal')) { t.box(-5, y1 - 6, 4, 2, 2, 1, '#e8c040', true); t.set(-5, y1 - 4, 4, '#c23c3a'); t.set(-4, y1 - 4, 4, '#c23c3a'); }
  if (spec.sash) for (let y = y0; y <= y1; y++) { const x = Math.round(x0 + ((y - y0) / (y1 - y0)) * (W - 2)); for (const z of [4, -5]) { t.set(x, y, z, spec.sash); t.set(x + 1, y, z, shadeC(spec.sash, -0.08)); } }
  if (spec.emblem && hero) {
    // Escudo al centro del pecho (6×5, en punta hacia abajo) con borde del color del traje más oscuro
    const rows = [[-3, 2], [-3, 2], [-3, 2], [-2, 1], [-1, 0]];
    rows.forEach(([a, bb], i) => { for (let x = a; x <= bb; x++) t.set(x, y1 - 2 - i, 4, x === a || x === bb || i === 0 ? shadeC(spec.emblem!, -0.12) : spec.emblem!); });
  } else if (spec.emblem) {
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) {
      const edge = x === 0 || x === 3 || y === 0 || y === 3;
      if ((x === 0 || x === 3) && (y === 0 || y === 3)) continue;
      t.set(1 + x, y1 - 7 + y, 4, edge ? shadeC(spec.emblem, -0.15) : spec.emblem);
    }
  }
  if (hasAcc('webs')) {
    // Telaraña: líneas oscuras en el traje (torso, brazos y máscara)
    const web = shadeC(top, -0.28);
    for (const v of [...t.cells.values()]) if (v.y >= y0 + 2 && (Math.abs(v.x + 0.5) === Math.abs(v.y - y1) % 6 || (v.y - y1) % 3 === 0) && v.z >= 3) t.set(v.x, v.y, v.z, web);
  }
  if (spec.cape) {
    const cy0 = Math.round(legH * 0.25);
    for (let y = cy0; y <= y1; y++) for (let x = x0 - 1; x <= x1 + 1; x++) t.set(x, y, y < y0 ? -6 : -5, (x - x0) % 3 === 0 ? shadeC(spec.cape, -0.08) : spec.cape);
    t.box(x0 - 1, y1, -5, W + 2, 2, 3, shadeC(spec.cape, 0.05));
  }
  if (spec.tail) {
    for (let i = 0; i < 18; i++) t.box(Math.round(Math.sin(i / 4) * 2) - 1, Math.round(y0 + 2 - i * 0.6 + (i > 12 ? (i - 12) * 1.2 : 0)), -5 - Math.round(i * 0.7), 3, 2, 2, spec.tail);
  }
  // Barriga (Buu, Pilaf ya no: build 'fat'), collar egipcio (Bills) y alas de insecto (Cell)
  if (build === 'fat') { t.box(x0 + 1, y0 + 1, 4, W - 2, torsoH - 4, 2, top); t.box(x0 + 3, y0 + 2, 6, W - 6, torsoH - 7, 1, top); }
  if (hasAcc('collar')) { t.box(x0 - 1, y1 - 2, -5, W + 2, 3, 10, acc); t.box(x0, y1 - 4, 4, W, 2, 2, shadeC(acc, -0.12)); }
  if (hasAcc('wings')) for (const s of [-1, 1]) for (let i = 0; i < 9; i++) t.box(s < 0 ? -1 - i : i, y1 - 2 - Math.floor(i / 2), -6, 1, 5 - Math.floor(i / 3), 1, i % 3 ? acc : shadeC(acc, -0.2));
  if (hasAcc('backpack')) { t.box(-4, y0 + 3, -7, 8, torsoH - 5, 3, acc); t.box(-3, y0 + 5, -8, 6, 3, 1, shadeC(acc, -0.1)); }
  if (hasAcc('scarf')) { t.box(x0 - 1, y1 - 1, -5, W + 2, 3, 10, acc); t.box(2, y1 - 8, -7, 3, 8, 2, acc); }
  // Estampado del haori (check de Tanjiro, mitad y mitad de Giyu, triángulos de Zenitsu, llamas de Rengoku)
  if (spec.pattern) for (const v of t.cells.values()) if (v.y >= y0 + 2) paintPattern(v, spec.pattern, v.x, v.y - y0, torsoH);
    // Equipo puesto (sesión 15): peto, cinturón y el arma a distancia en la espalda
  const gl = spec.gear;
  if (gl?.chest) {
    const c = gl.chest;
    t.box(x0, y0 + 4, 4, W, torsoH - 6, 1, c);
    t.box(x0 + 2, y0 + 6, 5, W - 4, torsoH - 10, 1, shadeC(c, 0.1));
    t.box(x0, y0 + 4, -5, W, torsoH - 6, 1, shadeC(c, -0.08));
  }
  if (gl?.belt) { t.box(x0, y0, -5, W, 2, 10, gl.belt); t.box(-2, y0 - 1, 5, 4, 4, 1, shadeC(gl.belt, 0.25), true); }
  if (gl?.ranged && !spec.cape) for (let i = 0; i < torsoH + 4; i++) t.box(x0 + 1 + Math.round(i * (W - 3) / (torsoH + 4)), y0 - 1 + i, -6, 2, 1, 1, i % 5 ? gl.ranged : shadeC(gl.ranged, 0.2));
  vx.torso = { v: t, off: [0, 0, 0] };
  layout.torso = [0, 0, 0];

  // Brazos: manga, antebrazo, muñequera y mano con pulgar
  const armH = torsoH - 2;
  for (const s of [-1, 1]) {
    const v = new Vox();
    const bare = spec.top === 'gi' || spec.top === 'shirt' || spec.top === 'toga' || spec.top === 'dhoti' || spec.top === 'tunic';
    const sleeve = spec.top === 'vest' ? '#f4f0e8' : top;
    v.box(0, 0, 0, 4, armH, 4, bare ? spec.skin : sleeve);
    if (spec.top !== 'tunic') { v.box(0, armH - 5, 0, 4, 5, 4, sleeve); v.box(0, armH - 5, 0, 4, 1, 4, shadeC(sleeve, -0.08)); }
    epocaArm(v, spec, s, armH, top, accent);
    v.box(0, 0, 0, 4, 3, 4, gloveC);
    v.set(s < 0 ? 3 : 0, 1, 4, gloveC);
    if (spec.gloves) v.box(0, 3, 0, 4, 2, 4, shadeC(spec.gloves, -0.08));
    if (spec.top === 'gi') v.box(0, 3, 0, 4, 2, 4, accent);
    if (hasAcc('shoulderpads')) { v.box(-1, armH - 3, -1, 6, 4, 6, acc); v.box(-1, armH + 1, 0, 6, 1, 4, shadeC(acc, 0.08)); }
    if (spec.pattern) for (const c of v.cells.values()) if (c.y >= 4 && (c.y >= armH - 6 || spec.pattern.kind !== 'flame')) paintPattern(c, spec.pattern, c.x + s * 9, c.y, armH);
    if (gl?.shoulders) { v.box(-1, armH - 4, -1, 6, 5, 6, gl.shoulders); v.box(-2, armH - 2, -2, 8, 2, 8, shadeC(gl.shoulders, 0.1)); v.box(1, armH + 1, 1, 2, 1, 2, shadeC(gl.shoulders, 0.3), true); }
    // Cuatro brazos (Sukuna en su forma Heian): un segundo brazo más abajo y hacia afuera
    if (hasAcc('arms4')) { const ox = s < 0 ? -5 : 5; v.box(ox, -4, 1, 4, armH - 6, 3, spec.skin); v.box(ox, -6, 1, 4, 3, 3, gloveC); }
    if (gl?.bracers) { v.box(-1, 3, -1, 6, 3, 6, gl.bracers); v.box(-1, 4, 4, 6, 1, 1, shadeC(gl.bracers, 0.3)); }
    // Armas: la principal en la mano derecha; la secundaria (o el escudo) en la izquierda
    const w = s > 0 ? gl?.main : gl?.off;
    if (w) weaponVox(v, w.shape, w.color, s);
    const name = s < 0 ? 'armL' : 'armR';
    vx[name] = { v, off: [2, armH - 1, 2] };
    layout[name] = [s * (W / 2 + 2) * V, (y1 - 0.5) * V, 0];
  }

  // Cabeza: cubo de 16 con aristas redondeadas
  const hd = new Vox();
  hd.box(-8, 0, -8, 16, 16, 16, skin);
  for (const v of [...hd.cells.values()]) {
    const n = (v.x === -8 || v.x === 7 ? 1 : 0) + (v.y === 0 || v.y === 15 ? 1 : 0) + (v.z === -8 || v.z === 7 ? 1 : 0);
    if (n >= 2) hd.del(v.x, v.y, v.z);
  }
  hd.box(-2, -2, -2, 4, 2, 4, skin);
  headShape(hd, spec.head, skin);
  const hairC = spec.hair?.color ?? '#222';
  if (spec.mask) {
    // Media máscara (Capitán América, Daredevil, Batman): de la nariz para abajo se ve la cara
    if (spec.maskHalf) for (const v of hd.cells.values()) if (v.y < 5 && (v.z >= 3 || v.y < 3)) v.c = spec.skin;
    maskFace(hd, spec, skin);
  } else {
    drawFace(hd, spec, skin, hairC);
    if (kid) { hd.set(-6, 3, 7, '#ffa8ae'); hd.set(5, 3, 7, '#ffa8ae'); }
    if (spec.marks) {
      // Marcas: dos rayas bajo cada ojo, una en la frente y otra en la mejilla
      for (const s of [-1, 1]) { const X = (x: number) => (s < 0 ? x : -1 - x); hd.set(X(-6), 4, 7, spec.marks); hd.set(X(-5), 4, 7, spec.marks); hd.set(X(-7), 3, 7, spec.marks); hd.set(X(-7), 6, 7, spec.marks); }
      hd.set(-1, 12, 7, spec.marks); hd.set(0, 12, 7, spec.marks); hd.set(-1, 11, 7, spec.marks); hd.set(0, 11, 7, spec.marks);
    }
    if (spec.hair) {
      const before = new Map([...hd.cells].map(([k, v]) => [k, v.c]));
      hairVox(hd, spec.hair.style, spec.hair.color);
      // Pelo de dos colores (Todoroki): la mitad izquierda del personaje (x ≥ 0) es de `split`
      if (spec.hair.split) for (const [k, v] of hd.cells) if (before.get(k) !== v.c && v.x >= 0) v.c = shadeC(spec.hair.split, (v.y % 3 === 0 ? -0.04 : 0));
    }
  }
  if (hasAcc('webs')) {
    const web = shadeC(skin, -0.28);
    for (const v of [...hd.cells.values()]) if (v.y < 16 && v.z >= 7 && !v.e && ((v.y % 3 === 0) || Math.abs(v.x + 0.5) === Math.abs(v.y - 8) % 7 + 0.5)) hd.set(v.x, v.y, v.z, web);
    for (const v of [...hd.cells.values()]) if (v.y < 16 && v.z < 7 && (v.x + v.y) % 4 === 0) hd.set(v.x, v.y, v.z, web);
  }
  if (spec.blindfold) for (const v of [...hd.cells.values()]) if (v.y >= 5 && v.y <= 8 && (v.z >= 6 || v.x <= -7 || v.x >= 6 || v.z <= -7)) hd.set(v.x, v.y, v.z, spec.blindfold);
  if (spec.ears === 'horn') for (const x of [-4, 3]) { spike(hd, [x, 16, 3, 0, 1, 0.25, 6, 2], skin); hd.set(x, 22, 5, shadeC(skin, -0.1)); }
  else if (spec.ears === 'bat') for (const s of [-1, 1]) spike(hd, [s < 0 ? -6 : 5, 15, -1, s * 0.2, 1, 0, 6, 4], skin);
  // Orejas de gato (Bills), largas de chacal (Dyspo) y puntiagudas a los costados (namekianos, elfos)
  else if (spec.ears === 'cat') for (const s of [-1, 1]) { spike(hd, [s < 0 ? -6 : 5, 15, -1, s * 0.25, 1, 0, 5, 5], skin); hd.box(s < 0 ? -6 : 4, 16, 0, 2, 2, 1, shadeC(skin, -0.25)); }
  else if (spec.ears === 'long') for (const s of [-1, 1]) { spike(hd, [s < 0 ? -5 : 4, 15, -1, s * 0.12, 1, -0.1, 10, 4], skin); hd.box(s < 0 ? -5 : 3, 16, 1, 2, 6, 1, shadeC(skin, -0.25)); }
  else if (spec.ears === 'pointy') for (const s of [-1, 1]) spike(hd, [s < 0 ? -9 : 8, 7, 0, s * 1, 0.7, -0.2, 5, 3], skin);
  if (hasAcc('headband')) {
    for (const v of [...hd.cells.values()]) if ((v.y === 11 || v.y === 12) && Math.abs(v.x + 0.5) <= 8.5 && Math.abs(v.z + 0.5) <= 8.5) hd.set(v.x, v.y, v.z, acc);
    hd.box(-2, 9, -10, 4, 4, 2, acc); hd.box(-3, 5, -10, 2, 4, 1, acc);
  }
  if (hasAcc('glasses')) {
    for (const xs of [-7, 3]) {
      for (let x = xs; x < xs + 4; x++) { hd.set(x, 4, 8, '#1a1a22'); hd.set(x, 8, 8, '#1a1a22'); }
      hd.box(xs, 5, 8, 1, 3, 1, '#1a1a22'); hd.box(xs + 3, 5, 8, 1, 3, 1, '#1a1a22');
    }
    // Puente sobre la nariz y patillas hacia las orejas
    for (let x = -3; x <= 2; x++) hd.set(x, 7, 8, '#1a1a22');
    for (let z = 0; z <= 7; z++) { hd.set(-9, 7, z, '#1a1a22'); hd.set(8, 7, z, '#1a1a22'); }
  }
  if (hasAcc('goggles')) { hd.box(-9, 12, -8, 18, 1, 17, '#2a2a30'); hd.box(-7, 11, 8, 6, 3, 1, acc, true); hd.box(1, 11, 8, 6, 3, 1, acc, true); }
  if (hasAcc('facemask')) hd.box(-8, 0, 8, 16, 5, 1, acc);
  if (hasAcc('turban')) {
    // Turbante (Piccolo, Mr. Popo): tela enrollada pegada al cráneo, con vueltas que se notan, y la punta
    // redonda arriba (morada en los namekianos de cabeza de huevo, que esconden las antenas debajo)
    const top = Math.max(...[...hd.cells.values()].map((v) => v.y));
    const wrap = (y: number) => ((y + 1) % 3 === 0 ? shadeC(acc, -0.1) : acc);
    for (const v of [...hd.cells.values()]) if (v.y >= 10) hd.set(v.x, v.y, v.z, wrap(v.y));
    // Vuelta en diagonal sobre la frente
    for (let x = -8; x <= 7; x++) hd.set(x, 10 + Math.round((x + 8) / 4), 9, shadeC(acc, -0.06));
    const knob = spec.head === 'egg' ? '#8a52c8' : shadeC(acc, -0.04);
    for (let y = top - 1; y <= top + 2; y++) { const r = y > top + 1 ? 2 : 3; for (let x = -r; x < r; x++) for (let z = -r; z < r; z++) if (Math.hypot(x + 0.5, z + 0.5) <= r + 0.2) hd.set(x, y, z, knob); }
  }
  if (hasAcc('dome')) {
    // Cúpula de color (Freezer en su forma final): la parte de arriba de la cabeza
    for (const v of [...hd.cells.values()]) if (v.y >= 10 && v.y < 16) hd.set(v.x, v.y, v.z, v.y === 10 ? shadeC(accent, -0.1) : accent);
    for (let x = -6; x < 6; x++) for (let z = -6; z < 6; z++) if (Math.abs(x + 0.5) + Math.abs(z + 0.5) < 9) hd.set(x, 16, z, accent);
  }
  if (hasAcc('horns')) for (const s of [-1, 1]) spike(hd, [s < 0 ? -9 : 8, 13, 0, s * 0.8, 1, 0, 7, 3], acc);
  if (spec.head === 'snout') {
    // Hocico (Bills, Oolong, Shu): sale de la cara por debajo de los ojos, con nariz y boca propias
    const mz = shadeC(skin, 0.06);
    hd.box(-4, 0, 8, 8, 5, 4, mz); hd.box(-3, 0, 12, 6, 4, 1, mz);
    hd.box(-1, 3, 12, 2, 2, 1, '#2a1a22'); hd.set(-1, 4, 13, '#2a1a22'); hd.set(0, 4, 13, '#2a1a22');
    const line = shadeC(skin, -0.35);
    for (let x = -2; x <= 1; x++) hd.set(x, 1, 13, line);
    if (spec.mouth === 'fangs' || spec.mouth === 'teeth' || spec.mouth === 'grin') { hd.set(-2, 0, 13, '#fbfaf6'); hd.set(1, 0, 13, '#fbfaf6'); }
  } else if (spec.head === 'beak') {
    const bk = spec.accessoryColor ?? '#e8a030';
    hd.box(-2, 2, 8, 4, 4, 2, bk); hd.box(-1, 2, 10, 2, 3, 2, bk); hd.set(-1, 2, 12, shadeC(bk, -0.2)); hd.set(0, 2, 12, shadeC(bk, -0.2));
  }
  if (hasAcc('hood')) {
    // Capucha (Doctor Doom, Kenjaku de joven): una capa de tela alrededor de la cabeza que enmarca la cara
    const hc = spec.cape ?? acc;
    for (let y = 2; y <= 17; y++) for (let x = -9; x <= 8; x++) for (let z = -9; z <= 7; z++) {
      const edge = x === -9 || x === 8 || y === 17 || z === -9;
      if (edge && !(z >= 6 && y < 3)) hd.set(x, y, z, y % 4 === 0 ? shadeC(hc, -0.08) : hc);
    }
    for (let y = 2; y <= 16; y++) for (const x of [-9, -8, 7, 8]) hd.set(x, y, 8, shadeC(hc, -0.15));
    for (let x = -9; x <= 8; x++) { hd.set(x, 16, 8, shadeC(hc, -0.15)); hd.set(x, 17, 8, shadeC(hc, -0.15)); }
  }
  if (hasAcc('crown')) { for (let x = -6; x <= 5; x++) for (let z = -6; z <= 5; z++) if (Math.abs(x + 0.5) > 4.5 || Math.abs(z + 0.5) > 4.5) hd.set(x, 16, z, '#ffd23d', true); for (const [x, z] of [[-6, 5], [0, 5], [5, 5], [-6, -6], [5, -6]]) hd.box(x, 17, z, 1, 3, 1, '#ffd23d'); }
  if (hasAcc('cap') || hasAcc('hat')) {
    // Gorra (Jotaro) o sombrero de ala ancha (vaqueros de la Steel Ball Run): copa sobre el cráneo y el ala alrededor
    const hc = acc;
    const dark = shadeC(hc, -0.18);
    for (let y = 12; y <= 18; y++) for (let x = -9; x <= 8; x++) for (let z = -9; z <= 8; z++) {
      const r = y >= 17 ? 7 : 9;
      if (Math.abs(x + 0.5) <= r && Math.abs(z + 0.5) <= r) hd.set(x, y, z, y === 12 ? dark : hc);
    }
    if (hasAcc('hat')) { for (let x = -13; x <= 12; x++) for (let z = -13; z <= 12; z++) if (Math.hypot(x + 0.5, z + 0.5) <= 13.2 && (Math.abs(x + 0.5) > 8.5 || Math.abs(z + 0.5) > 8.5)) hd.set(x, 12, z, dark); }
    else hd.box(-9, 12, 9, 18, 1, 5, dark);
  }
  // Sombreros y peinados de época (célebres)
  if (hasAcc('bicorne')) { for (let x = -11; x <= 10; x++) { const top = 22 - Math.round(Math.abs(x + 0.5) * 0.45); for (let y = 14; y <= top; y++) for (let z = -2; z <= 1; z++) hd.set(x, y, z, acc); } hd.box(-2, 19, 2, 3, 3, 1, '#c23c3a'); hd.set(-1, 20, 3, '#f4f0e8'); }
  if (hasAcc('tophat')) { for (let x = -11; x <= 10; x++) for (let z = -11; z <= 10; z++) if (Math.hypot(x + 0.5, z + 0.5) <= 11) hd.set(x, 15, z, acc); for (let y = 16; y <= 26; y++) for (let x = -7; x <= 6; x++) for (let z = -7; z <= 6; z++) if (Math.hypot(x + 0.5, z + 0.5) <= 7) hd.set(x, y, z, y === 17 ? '#3a2a2a' : acc); }
  if (hasAcc('flowers')) { const fl = ['#e8323c', '#ffd23d', '#e86ab0', '#ff8a3a', '#3ec88a']; for (let k = 0; k < 9; k++) { const x = -8 + k * 2; hd.box(x, 14 + (k % 2), -3 + Math.abs(k - 4), 2, 2, 2, fl[k % fl.length]); } }
  if (hasAcc('nemes')) { for (let x = -9; x <= 8; x++) for (let y = 4; y <= 16; y++) for (let z = -9; z <= 6; z++) { const side = Math.abs(x + 0.5) > 8 || y >= 15 || z <= -9; if (side && !(y < 9 && z > 2)) hd.set(x, y, z, (y % 2) ? acc : '#e8c040'); } for (let y = 0; y <= 8; y++) for (const x of [-10, 9]) for (let z = 1; z <= 4; z++) hd.set(x, y, z, (y % 2) ? acc : '#e8c040'); hd.box(-1, 15, 8, 2, 3, 1, '#e8c040', true); }
  if (hasAcc('mascaypacha')) { for (let x = -9; x <= 8; x++) for (let z = -9; z <= 8; z++) if (Math.abs(x + 0.5) > 8 || Math.abs(z + 0.5) > 8) { hd.set(x, 12, z, '#e8c040'); hd.set(x, 13, z, (x + z) % 2 ? '#c23c3a' : '#e8c040'); } for (let x = -4; x <= 3; x++) for (let y = 9; y <= 11; y++) hd.set(x, y, 9, x % 2 ? '#c23c3a' : '#a82a2a'); for (const x of [-1, 0]) for (let y = 14; y <= 19; y++) hd.set(x, y, 7, y > 17 ? '#1a1a1a' : '#f4f0e8'); }
  if (hasAcc('brush_mustache')) hd.box(-2, 3, 8, 4, 2, 1, hairC);
  if (hasAcc('walrus')) { hd.box(-5, 2, 8, 10, 2, 1, hairC); hd.box(-6, 0, 8, 2, 2, 1, hairC); hd.box(4, 0, 8, 2, 2, 1, hairC); }
  if (hasAcc('laurel')) for (let x = -10; x <= 9; x++) for (let z = -10; z <= 9; z++) if ((Math.abs(x + 0.5) > 9 || Math.abs(z + 0.5) > 9) && z < 6) { hd.set(x, 14 + ((x + z) & 1), z, (x + z) % 3 ? '#5a9a3a' : '#7aba4a'); hd.set(x, 16, z, '#5a9a3a'); }
  if (hasAcc('aviator')) { for (let x = -9; x <= 8; x++) for (let y = 9; y <= 17; y++) for (let z = -9; z <= 8; z++) { const shell = Math.abs(x + 0.5) > 8 || y >= 16 || z <= -9; if (shell && !(z > 4 && y < 15) && y <= 16) hd.set(x, y, z, '#5a3418'); } for (const x of [-10, 9]) hd.box(x, 2, -2, 1, 8, 4, '#5a3418'); }
  if (hasAcc('headscarf')) for (let x = -9; x <= 8; x++) for (let y = 8; y <= 16; y++) for (let z = -9; z <= 8; z++) if ((Math.abs(x + 0.5) > 8 || y >= 16 || z <= -9) && !(z > 5 && y < 13)) hd.set(x, y, z, acc);
  if (hasAcc('fur_hood')) {
    // Capucha de parka: casco de cuero redondeado y un aro de piel clara que enmarca la cara
    for (let x = -10; x <= 9; x++) for (let y = -1; y <= 19; y++) for (let z = -10; z <= 9; z++) {
      const r = Math.hypot((x + 0.5) / 10, (y - 8) / 11, (z + 0.5) / 10);
      if (r > 1 || r < 0.82 || hd.has(x, y, z)) continue;
      if (z > 5 && y >= 0 && y <= 14 && Math.abs(x + 0.5) < 8) continue;
      hd.set(x, y, z, z > 5 ? (hsh3(x, y, z) % 3 ? '#e8e0d0' : '#d0c4b0') : shadeC(acc, (x + y) % 4 ? -0.1 : -0.16));
    }
  }
  if (hasAcc('visor')) for (let x = -8; x <= 7; x++) for (let y = 5; y <= 8; y++) hd.set(x, y, 8, y === 5 || y === 8 ? '#2a2a32' : (spec.eyes ?? '#ff3b3b'), y > 5 && y < 8);
  if (spec.gear?.helm) {
    // Casco: cubre de la frente para arriba, con visera y una cresta
    const c = spec.gear.helm;
    for (let y = 10; y < 18; y++) { const r = y < 16 ? 9 : 9 - (y - 15) * 2; for (let x = -r; x < r; x++) for (let z = -r; z < r; z++) if (y >= 16 || Math.abs(x + 0.5) > 7.5 || Math.abs(z + 0.5) > 7.5) hd.set(x, y, z, y === 10 ? shadeC(c, -0.15) : c); }
    hd.box(-9, 9, 8, 18, 2, 2, shadeC(c, -0.2));
    hd.box(-1, 16, -6, 2, 3, 12, shadeC(c, 0.2));
  }
  // Antenas de namekiano, la antena de Buu y la cresta de Cell
  if (hasAcc('antennae') && !hasAcc('turban')) for (const s of [-1, 1]) { spike(hd, [s < 0 ? -3 : 2, 15, 4, s * 0.3, 1, 0.2, 6, 2], skin); hd.box(s < 0 ? -5 : 3, 21, 6, 2, 2, 2, skin); }
  if (hasAcc('antenna')) { spike(hd, [0, 15, 3, 0, 1, -0.6, 7, 3], skin); spike(hd, [0, 19, -2, 0, -0.3, -1, 5, 3], skin); }
  if (hasAcc('crest')) for (const [x, z] of [[-7, -6], [6, -6], [-4, -8], [3, -8]]) spike(hd, [x, 14, z, x < 0 ? -0.4 : 0.4, 1, -0.5, 8, 3], acc);
  // Barba, bigote, parche, aretes Potara y cicatriz
  if (hasAcc('beard')) { hd.box(-7, -2, 6, 14, 4, 2, hairC); hd.box(-5, -4, 6, 10, 2, 2, hairC); hd.box(-2, 1, 8, 4, 1, 1, hairC); }
  // Barbas reales: completa recortada (Pasteur, Grau), larga hasta el pecho (Darwin, Leonardo, Confucio), perilla
  // (Cervantes, Shakespeare), patillas (Bolívar) y barba de pocos días (Jobs)
  const beardC = (x: number, y: number) => ((x * 7 + y * 3) & 7) === 0 ? shadeC(hairC, 0.06) : ((x + y) & 3) === 0 ? shadeC(hairC, -0.05) : hairC;
  if (hasAcc('full_beard') || hasAcc('long_beard')) {
    for (let x = -8; x < 8; x++) for (let y = -3; y <= 4; y++) {
      const mouth = y >= 1 && y <= 2 && x >= -2 && x <= 1;
      const cheek = y >= 4 && Math.abs(x + 0.5) < 5;
      if (!mouth && !cheek) hd.set(x, y, 8, beardC(x, y));
    }
    for (let x = -4; x <= 3; x++) hd.set(x, 3, 8, beardC(x, 3));
    for (const x of [-9, 8]) for (let y = -2; y <= 9; y++) for (let z = -1; z <= 7; z++) if (y <= 3 || (z >= 2 && z <= 4)) hd.set(x, y, z, beardC(z, y));
    hd.box(-8, -4, 0, 16, 2, 9, hairC);
    if (hasAcc('long_beard')) for (let y = -16; y < -4; y++) { const w = Math.max(2, Math.round(7 - (-4 - y) * 0.45)); for (let x = -w; x < w; x++) for (let z = 4; z < 9; z++) hd.set(x + (y < -10 ? Math.round(Math.sin(y) * 0.6) : 0), y, z, beardC(x, y)); }
  }
  if (hasAcc('unibrow')) for (let x = -7; x <= 6; x++) { hd.set(x, 10, 7, hairC); if (Math.abs(x + 0.5) > 3) hd.set(x, 11, 7, hairC); }
  if (hasAcc('goatee')) { hd.box(-2, -4, 6, 4, 5, 3, hairC); hd.box(-1, -6, 7, 2, 2, 2, hairC); hd.box(-4, 3, 8, 3, 1, 1, hairC); hd.box(1, 3, 8, 3, 1, 1, hairC); }
  if (hasAcc('sideburns')) for (const x of [-9, 8]) hd.box(x, 2, 1, 1, 10, 5, hairC);
  if (hasAcc('stubble')) for (const v of [...hd.cells.values()]) if (v.y <= 4 && v.y >= 0 && (v.z === 7 || v.x === -8 || v.x === 7) && !(v.y >= 1 && v.y <= 3 && Math.abs(v.x + 0.5) < 3 && v.z === 7) && (v.x + v.y) % 2 === 0) hd.set(v.x, v.y, v.z, shadeC(skin, -0.16));
  // Sombreros: boina blanda (Leonardo), bombín (Bartolina Sisa) y diadema con la cobra real (Cleopatra)
  if (hasAcc('beret')) { for (let x = -10; x <= 9; x++) for (let z = -10; z <= 9; z++) if (Math.hypot(x + 0.5, z + 0.5) <= 10.2) { hd.set(x, 16, z, acc); if (Math.hypot(x + 0.5, z + 0.5) <= 9) hd.set(x + 1, 17, z, acc); } hd.box(-9, 14, -8, 18, 2, 17, shadeC(acc, -0.12)); hd.box(7, 15, -6, 4, 2, 10, acc); }
  if (hasAcc('bowler')) { for (let x = -10; x <= 9; x++) for (let z = -10; z <= 9; z++) if (Math.hypot(x + 0.5, z + 0.5) <= 10) hd.set(x, 15, z, shadeC(acc, -0.1)); for (let y = 16; y <= 22; y++) { const r = y > 20 ? 5 : 6.5; for (let x = -7; x <= 6; x++) for (let z = -7; z <= 6; z++) if (Math.hypot(x + 0.5, z + 0.5) <= r) hd.set(x, y, z, y === 16 ? '#16161c' : acc); } }
  if (hasAcc('diadem')) { for (let x = -9; x <= 8; x++) for (let z = -9; z <= 8; z++) if (Math.abs(x + 0.5) > 8 || Math.abs(z + 0.5) > 8) hd.set(x, 13, z, '#e8c040', true); hd.box(-1, 13, 9, 2, 4, 1, '#e8c040'); hd.box(-2, 16, 9, 4, 2, 1, '#e8c040'); hd.set(-1, 17, 10, '#c23c3a', true); hd.set(0, 17, 10, '#c23c3a', true); }
  if (hasAcc('mustache')) { hd.box(-4, 3, 8, 3, 1, 1, hairC); hd.box(1, 3, 8, 3, 1, 1, hairC); hd.set(-5, 2, 8, hairC); hd.set(4, 2, 8, hairC); }
  if (hasAcc('eyepatch')) { hd.box(1, 4, 8, 4, 4, 1, '#16161c'); for (let x = -8; x <= 8; x++) hd.set(x, 9 - Math.round(Math.abs(x - 3) / 4), 8, '#16161c'); }
  if (hasAcc('earrings')) for (const x of [-9, 8]) { hd.set(x, 3, 0, '#ffd23d', true); hd.set(x, 2, 0, '#3fd04a', true); }
  // Maldiciones y rasgos de JJK
  if (hasAcc('volcano')) { for (let y = 10; y <= 24; y++) { const r = Math.max(3, Math.round(9.5 - (y - 10) * 0.45)); for (let x = -r; x < r; x++) for (let z = -r; z < r; z++) if (Math.hypot(x + 0.5, z + 0.5) <= r) hd.set(x, y, z, y > 22 ? '#ff5a1e' : y % 3 ? skin : shadeC(skin, -0.1), y > 22); } hd.box(-3, 24, -3, 6, 2, 6, '#ffb03a', true); hd.box(-2, 26, -2, 4, 3, 4, '#5a5a5a'); }
  if (hasAcc('branches')) for (const s of [-1, 1]) { spike(hd, [s < 0 ? -5 : 4, 7, 8, s * 0.3, 0.8, 0.7, 8, 2], '#6a4a2a'); hd.box(s < 0 ? -8 : 5, 13, 11, 3, 3, 3, '#5fbf3f'); }
  if (hasAcc('tentacles')) for (const x of [-5, -3, -1, 1, 3]) spike(hd, [x, 2, 7, 0, -1, 0.3, 6, 2], shadeC(skin, -0.12));
  if (hasAcc('patches')) { for (let y = 1; y < 16; y++) { hd.set(-1, y, 7, '#2a2a3a'); if (y % 2) { hd.set(-2, y, 7, '#2a2a3a'); hd.set(0, y, 7, '#2a2a3a'); } } for (let x = -8; x < -1; x++) { hd.set(x, 10, 7, '#2a2a3a'); if (x % 2) { hd.set(x, 11, 7, '#2a2a3a'); hd.set(x, 9, 7, '#2a2a3a'); } } }
  if (hasAcc('stitches')) for (let x = -7; x <= 6; x++) { hd.set(x, 13, 7, '#3a1a22'); if (x % 2 === 0) { hd.set(x, 14, 7, '#3a1a22'); hd.set(x, 12, 7, '#3a1a22'); } }
  if (hasAcc('extra_eyes')) for (const x of [-6, -5, 4, 5]) hd.set(x, 3, 7, spec.eyes ?? '#ff2020', true);
  if (hasAcc('nose_line')) for (let x = -7; x <= 6; x++) hd.set(x, 4, 7, '#5a1a1a');
  if (hasAcc('wheel')) for (let a = 0; a < 40; a++) { const t = a / 40 * Math.PI * 2; hd.set(Math.round(Math.cos(t) * 11), 22, Math.round(Math.sin(t) * 11), '#ffd23d', true); if (a % 5 === 0) hd.box(Math.round(Math.cos(t) * 12) - 1, 21, Math.round(Math.sin(t) * 12) - 1, 3, 3, 3, '#c8a030'); } if (hasAcc('wheel')) for (let r = 0; r < 11; r++) for (const [dx, dz] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) hd.set(dx * r, 22, dz * r, '#c8a030');
  if (spec.ears === 'round') for (const x of [-8, 5]) hd.box(x, 15, -2, 4, 4, 3, spec.accessoryColor ?? skin);
  if (hasAcc('third_eye')) { hd.box(-1, 11, 7, 2, 3, 1, '#f6f4f0'); hd.set(-1, 12, 7, spec.eyes ?? '#3a2a20'); hd.set(0, 12, 7, spec.eyes ?? '#3a2a20'); }
  if (hasAcc('scar')) for (let y = 4; y <= 11; y++) hd.set(y % 2 ? 4 : 3, y, 7, '#c8505a');
  // Anillo de los ángeles: flota alrededor del cuello, por detrás, no sobre la cabeza
  if (hasAcc('halo')) for (let a = 0; a < 48; a++) hd.set(Math.round(Math.cos(a / 48 * Math.PI * 2) * 9.5) - 1, -1 + Math.round(Math.max(0, -Math.sin(a / 48 * Math.PI * 2)) * 2), Math.round(Math.sin(a / 48 * Math.PI * 2) * 7.5) - 2, '#ffe680', true);
  vx.head = { v: hd, off: [0, 0, 0] };
  layout.head = [0, (y1 + 2) * V, 0];
  for (const [k, p] of Object.entries(vx)) out[k] = p.v.mesh(V, p.off);
  return { parts: out, layout, height: (y1 + 2 + 16) * V };
}

// ----- Voxelizador genérico -----

const KEEP = new Set(['spin', 'marker', 'lid', 'ring', 'aura']);
const tmpRay = new THREE.Raycaster();
const DOUBLE = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
const objCache = new Map<string, THREE.Group>();

/** Pasa a cubos un objeto armado en low-poly. Las mallas transparentes (brillos, velos) quedan como están. */
export function voxelizeObject(build: () => THREE.Object3D, key: string, size = 0.045): THREE.Group {
  let tpl = objCache.get(key);
  if (!tpl) {
    const root = build();
    if (root.userData.lid) (root.userData.lid as THREE.Object3D).name = 'lid';
    root.updateMatrixWorld(true);
    tpl = new THREE.Group();
    processNode(root, tpl, size);
    objCache.set(key, tpl);
  }
  const out = tpl.clone();
  const lid = out.getObjectByName('lid');
  if (lid) out.userData.lid = lid;
  return out;
}

function processNode(node: THREE.Object3D, target: THREE.Object3D, size: number) {
  const inv = new THREE.Matrix4().copy(node.matrixWorld).invert();
  const opaque: THREE.Mesh[] = [];
  const kept: THREE.Object3D[] = [];
  const walk = (o: THREE.Object3D) => {
    for (const ch of o.children) {
      if (KEEP.has(ch.name)) { kept.push(ch); continue; }
      const m = ch as THREE.Mesh;
      if (m.isMesh) {
        if ((m.material as THREE.Material).transparent) {
          const c = m.clone();
          new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld).decompose(c.position, c.quaternion, c.scale);
          target.add(c);
        } else opaque.push(m);
      }
      walk(ch);
    }
  };
  walk(node);
  if (opaque.length) target.add(fill(opaque, inv, size).mesh(size));
  for (const k of kept) {
    const g = new THREE.Group();
    g.name = k.name;
    new THREE.Matrix4().multiplyMatrices(inv, k.matrixWorld).decompose(g.position, g.quaternion, g.scale);
    g.scale.set(1, 1, 1);
    processNode(k, g, size);
    target.add(g);
  }
}

/** Rellena el volumen de cada malla con rayos verticales por columna (paridad de entradas y salidas). */
function fill(meshes: THREE.Mesh[], inv: THREE.Matrix4, size: number): Vox {
  const v = new Vox();
  const probe = new THREE.Mesh(new THREE.BufferGeometry(), DOUBLE);
  probe.matrixAutoUpdate = false;
  const rel = new THREE.Matrix4();
  const box = new THREE.Box3();
  const origin = new THREE.Vector3(), down = new THREE.Vector3(0, -1, 0);
  for (const m of meshes) {
    const mt = m.material as THREE.MeshStandardMaterial;
    const color = `#${mt.color.getHexString()}`;
    const glow = (mt.emissiveIntensity ?? 0) > 0.5 && !!mt.emissive && mt.emissive.getHex() !== 0;
    rel.multiplyMatrices(inv, m.matrixWorld);
    if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
    box.copy(m.geometry.boundingBox!).applyMatrix4(rel);
    probe.geometry = m.geometry;
    probe.matrixWorld.copy(rel);
    const ix0 = Math.floor(box.min.x / size), ix1 = Math.floor(box.max.x / size);
    const iz0 = Math.floor(box.min.z / size), iz1 = Math.floor(box.max.z / size);
    let n = 0;
    for (let ix = ix0; ix <= ix1; ix++) for (let iz = iz0; iz <= iz1; iz++) {
      origin.set((ix + 0.5) * size, box.max.y + 1, (iz + 0.5) * size);
      tmpRay.set(origin, down);
      const hits = tmpRay.intersectObject(probe, false).map((h) => h.point.y).sort((a, b) => b - a);
      if (!hits.length) continue;
      if (hits.length === 1) { v.set(ix, Math.floor(hits[0] / size), iz, color, glow); n++; continue; }
      for (let i = 0; i + 1 < hits.length; i += 2) {
        for (let iy = Math.floor(hits[i + 1] / size); iy <= Math.floor(hits[i] / size); iy++) { v.set(ix, iy, iz, color, glow); n++; }
      }
    }
    // Piezas más finas que un cubo: al menos el cubo de su centro
    if (!n) { const c = box.getCenter(new THREE.Vector3()); v.set(Math.floor(c.x / size), Math.floor(c.y / size), Math.floor(c.z / size), color, glow); }
  }
  return v;
}
