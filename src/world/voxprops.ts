// Props del mapa en voxel detallado (cubos de 1/12 de casilla): árboles, rocas, montañas, casas, muros, pasto y
// flores. Cada variante se arma una vez (caché por colores y semilla) y el mapa la fusiona por bloques.
import * as THREE from 'three';
import { Vox, shadeC } from './voxel';

/** Lado de un cubo de prop (12 por casilla). */
export const P = 1 / 12;

export interface PropModel {
  meshes: THREE.Mesh[];
  /** Chimenea (para el humo), en unidades del mundo relativas al centro de la casilla. */
  chimney?: [number, number, number];
  /** Punta del mástil (para la bandera). */
  flag?: [number, number, number];
}

const cache = new Map<string, PropModel>();
const rnd = (seed: number) => { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };

function done(v: Vox, extra: Omit<PropModel, 'meshes'> = {}): PropModel {
  // Las coordenadas ya están centradas en la casilla (x,z de -6..5)
  const g = v.mesh(P);
  return { meshes: g.children as THREE.Mesh[], ...extra };
}

function cached(key: string, make: () => PropModel) {
  let m = cache.get(key);
  if (!m) { m = make(); cache.set(key, m); }
  return m;
}

export function pine(leaf: string, trunk: string, seed: number): PropModel {
  return cached(`pine:${leaf}:${trunk}:${seed % 4}`, () => {
    const v = new Vox(); const r = rnd(seed % 4 + 7);
    v.box(-1, 0, -1, 2, 6, 2, trunk); v.set(-1, 2, -1, shadeC(trunk, -0.1)); v.set(0, 4, 0, shadeC(trunk, -0.1));
    const tiers = 4 + (seed % 2);
    let y = 4;
    for (let t = 0; t < tiers; t++) {
      const rad = 5.5 - t * 1.1;
      for (let dy = 0; dy < 3; dy++) {
        const rr = rad - dy * 0.7;
        for (let x = -6; x < 6; x++) for (let z = -6; z < 6; z++) {
          if (Math.abs(x + 0.5) + Math.abs(z + 0.5) * 0.9 > rr + 0.6) continue;
          const k = r();
          v.set(x, y + dy, z, k > 0.86 ? shadeC(leaf, 0.07) : k < 0.18 ? shadeC(leaf, -0.07) : leaf);
        }
      }
      y += 3;
    }
    v.box(-1, y, -1, 2, 2, 2, shadeC(leaf, 0.06)); v.set(-1, y + 2, -1, shadeC(leaf, 0.1));
    return done(v);
  });
}

export function leafy(leaf: string, trunk: string, seed: number): PropModel {
  return cached(`leafy:${leaf}:${trunk}:${seed % 4}`, () => {
    const v = new Vox(); const r = rnd(seed % 4 + 31);
    v.box(-1, 0, -1, 2, 8, 2, trunk); v.box(-2, 0, -1, 1, 1, 2, trunk); v.box(1, 0, -1, 1, 1, 2, shadeC(trunk, -0.08));
    v.box(1, 6, -1, 2, 1, 1, trunk); v.box(-3, 7, 0, 2, 1, 1, trunk);
    const blobs: [number, number, number, number][] = [[0, 11, 0, 4.6], [3, 9, 1, 3], [-3, 10, -1, 3.2], [0, 13, -2, 3]];
    for (const [cx, cy, cz, rad] of blobs) for (let x = -7; x < 7; x++) for (let y = cy - 5; y < cy + 5; y++) for (let z = -7; z < 7; z++) {
      const d = Math.hypot(x + 0.5 - cx, (y + 0.5 - cy) * 1.15, z + 0.5 - cz);
      if (d > rad + r() * 0.6) continue;
      const k = r();
      v.set(x, y, z, y > cy + 1 && k > 0.6 ? shadeC(leaf, 0.08) : k < 0.2 ? shadeC(leaf, -0.08) : leaf);
    }
    if (seed % 3 === 0) for (let i = 0; i < 5; i++) v.set(Math.floor(r() * 8 - 4), 9 + Math.floor(r() * 5), 4, '#ff5d6c');
    return done(v);
  });
}

export function mountain(rock: string, h: number, seed: number, snowy = false): PropModel {
  return cached(`mtn:${rock}:${h}:${seed % 3}:${snowy}`, () => {
    const v = new Vox(); const r = rnd(seed % 3 + 101);
    const H = Math.round(h * 12);
    for (let y = 0; y < H; y++) {
      const rad = 7 * (1 - y / (H + 2)) + 0.8;
      for (let x = -8; x < 8; x++) for (let z = -8; z < 8; z++) {
        if (Math.hypot(x + 0.5, z + 0.5) > rad + (r() - 0.5) * 1.2) continue;
        const snow = (H > 26 && y > H * 0.72) || (snowy && y > H * 0.4);
        const k = r();
        v.set(x, y, z, snow ? (k > 0.8 ? '#dfe8f0' : '#f4f6fa') : k > 0.85 ? shadeC(rock, 0.06) : k < 0.2 ? shadeC(rock, -0.07) : (y % 5 === 0 ? shadeC(rock, -0.03) : rock));
      }
    }
    return done(v);
  });
}

export function wall(stone: string, h: number): PropModel {
  return cached(`wall:${stone}:${h}`, () => {
    const v = new Vox();
    const H = Math.round(h * 12);
    for (let y = 0; y < H; y++) for (let x = -6; x < 6; x++) for (let z = -6; z < 6; z++) {
      const course = Math.floor(y / 3);
      const mortar = y % 3 === 2 || (x + (course % 2) * 3 + 12) % 6 === 0;
      v.set(x, y, z, mortar ? shadeC(stone, -0.12) : (x * 7 + y * 3 + z) % 9 === 0 ? shadeC(stone, 0.05) : stone);
    }
    for (let x = -6; x < 6; x += 3) v.box(x, H, -6, 2, 2, 12, shadeC(stone, 0.06));
    return done(v);
  });
}

export function house(wallC: string, roof: string, floors: number, seed: number, lit: (f: number) => boolean): PropModel {
  const litKey = Array.from({ length: floors }, (_, f) => (lit(f) ? 1 : 0)).join('');
  return cached(`house:${wallC}:${roof}:${floors}:${seed % 2}:${litKey}`, () => {
    const v = new Vox();
    const H = 8 + floors * 6;
    const trim = shadeC(wallC, -0.12);
    v.box(-6, 0, -6, 12, H, 12, wallC);
    v.box(-6, 0, -6, 12, 1, 12, shadeC(wallC, -0.2));                               // zócalo
    for (const [x, z] of [[-6, -6], [5, -6], [-6, 5], [5, 5]]) v.box(x, 0, z, 1, H, 1, trim);   // esquinas
    // Puerta al frente (+z) con escalón y farol
    v.box(-1, 1, 5, 3, 6, 1, '#6a4428'); v.box(-1, 6, 6, 3, 1, 1, trim); v.box(1, 3, 6, 1, 1, 1, '#ffd23d');
    v.box(-2, 0, 6, 5, 1, 2, shadeC(wallC, -0.25));
    v.set(-3, 5, 6, '#ffe9a8', true);
    // Ventanas por piso en las cuatro caras
    for (let f = 0; f < floors; f++) {
      const y = 9 + f * 6 - (floors === 1 ? 6 : 0);
      const glass = lit(f) ? '#ffe9a8' : f % 2 ? '#6a9ac8' : '#7ab0d8';
      const glow = lit(f);
      for (const x of [-4, 2]) {
        if (!(floors === 1 && x === -1)) { v.box(x, y, 6, 2, 2, 1, glass, glow); v.box(x, y - 1, 6, 2, 1, 1, trim); }
        v.box(x, y, -7, 2, 2, 1, glass, glow);
      }
      for (const z of [-4, 2]) { v.box(6, y, z, 1, 2, 2, glass, glow); v.box(-7, y, z, 1, 2, 2, glass, glow); }
    }
    let chimney: [number, number, number] | undefined, flag: [number, number, number] | undefined;
    if (floors <= 1) {
      // Techo a dos aguas con alero
      for (let i = 0; i < 7; i++) v.box(-7, H + i, -7 + i, 14, 1, 14 - i * 2, i % 2 ? roof : shadeC(roof, -0.06));
      v.box(3, H + 2, -3, 2, 6, 2, shadeC(wallC, -0.3)); v.box(3, H + 8, -3, 2, 1, 2, '#2a2a2a');
      chimney = [4 * P, (H + 9) * P, -2 * P];
    } else {
      v.box(-6, H, -6, 12, 1, 12, roof);
      for (let x = -6; x < 6; x++) { v.set(x, H + 1, -6, trim); v.set(x, H + 1, 5, trim); }
      for (let z = -6; z < 6; z++) { v.set(-6, H + 1, z, trim); v.set(5, H + 1, z, trim); }
      if (seed % 2) { v.box(1, H + 1, 1, 3, 2, 3, '#9aa0aa'); v.box(2, H + 3, 2, 1, 1, 1, '#6a7080'); }
      else { v.box(-4, H + 1, -4, 1, 8, 1, '#c8c8c8'); flag = [(-4 + 0.5) * P, (H + 9) * P, (-4 + 0.5) * P]; }
    }
    return done(v, { chimney, flag });
  });
}

/** Torre de vidrio (U.A., My Hero Academia): fachada azul con marcos blancos. Las casillas vecinas forman un solo
 *  edificio, así que no lleva puerta ni bordes en el techo. */
export function glassTower(floors: number): PropModel {
  return cached(`glass:${floors}`, () => {
    const v = new Vox();
    const H = 8 + floors * 6;
    v.box(-6, 0, -6, 12, H, 12, '#e8eef4');
    for (let f = 0; f < floors; f++) {
      const y = 3 + f * 6;
      for (const [x, z, w, d] of [[-6, 6, 12, 1], [-6, -7, 12, 1], [6, -6, 1, 12], [-7, -6, 1, 12]] as const) {
        v.box(x, y, z, w, 4, d, f % 2 ? '#5a9ad8' : '#6aaae8');
      }
    }
    v.box(-6, H, -6, 12, 1, 12, '#c8d0d8');
    return done(v);
  });
}

/** Edificio alto con una pantalla de héroes encendida al frente (+z). `hue` elige el anuncio. */
export function screenTower(wallC: string, floors: number, hue: number): PropModel {
  return cached(`screen:${wallC}:${floors}:${hue % 4}`, () => {
    const v = new Vox();
    const H = 8 + floors * 6;
    const trim = shadeC(wallC, -0.12);
    v.box(-6, 0, -6, 12, H, 12, wallC);
    for (let f = 0; f < floors; f++) for (const x of [-4, 2]) { v.box(x, 4 + f * 6, -7, 2, 2, 1, '#3a4050'); v.box(6, 4 + f * 6, x, 1, 2, 2, '#3a4050'); v.box(-7, 4 + f * 6, x, 1, 2, 2, '#3a4050'); }
    // La pantalla: marco oscuro y un anuncio de colores (fondo, figura y barra de texto)
    const [bg, fig, bar] = [['#2a5ad8', '#ffd23d', '#f4f4f4'], ['#c83a3a', '#f4f4f4', '#ffd23d'], ['#2a8a5a', '#f4f4f4', '#7ad8ff'], ['#ff8a2a', '#2a2a3a', '#f4f4f4']][hue % 4];
    const y0 = H - 12;
    v.box(-6, y0 - 1, 6, 12, 11, 1, '#1a1a22');
    v.box(-5, y0, 7, 10, 9, 1, bg, true);
    v.box(-2, y0 + 3, 7, 3, 5, 1, fig, true); v.box(-1, y0 + 8, 7, 1, 1, 1, fig, true);
    v.box(-4, y0 + 1, 7, 8, 1, 1, bar, true);
    v.box(-6, H, -6, 12, 1, 12, trim);
    v.box(-4, H + 1, -4, 3, 2, 3, '#9aa0aa');
    return done(v);
  });
}

/** Ruinas (después de la Guerra en MHA): paredes rotas a distintas alturas y escombros. */
export function ruin(wallC: string, seed: number): PropModel {
  return cached(`ruin:${wallC}:${seed % 4}`, () => {
    const v = new Vox(); const r = rnd(seed % 4 + 11);
    const dark = shadeC(wallC, -0.2);
    for (let x = -6; x < 6; x += 2) { const h = 2 + Math.floor(r() * 10); v.box(x, 0, -6, 2, h, 1, r() > 0.5 ? wallC : dark); }
    for (let z = -5; z < 6; z += 2) { const h = 1 + Math.floor(r() * 7); v.box(-6, 0, z, 1, h, 2, r() > 0.5 ? wallC : dark); }
    for (let i = 0; i < 9; i++) { const x = Math.floor(r() * 10 - 5), z = Math.floor(r() * 10 - 4), s = 1 + Math.floor(r() * 3); v.box(x, 0, z, s, s, s, i % 3 ? '#8a8278' : dark); }
    v.box(2, 0, 2, 1, 6, 1, '#5a3a2a'); v.box(2, 6, 2, 3, 1, 1, '#5a3a2a');
    return done(v);
  });
}

export function tuft(grass: string, seed: number): PropModel {
  return cached(`tuft:${grass}:${seed % 3}`, () => {
    const v = new Vox(); const r = rnd(seed % 3 + 5);
    for (let i = 0; i < 5; i++) { const x = Math.floor(r() * 8 - 4), z = Math.floor(r() * 8 - 4), h = 1 + Math.floor(r() * 3); v.box(x, 0, z, 1, h, 1, i % 2 ? grass : shadeC(grass, 0.06)); }
    return done(v);
  });
}

export function flowers(petal: string, seed: number): PropModel {
  return cached(`flower:${petal}:${seed % 3}`, () => {
    const v = new Vox(); const r = rnd(seed % 3 + 61);
    for (let i = 0; i < 3; i++) {
      const x = Math.floor(r() * 8 - 4), z = Math.floor(r() * 8 - 4);
      v.box(x, 0, z, 1, 2, 1, '#3a8a3a');
      v.set(x, 2, z, '#ffe680'); v.set(x - 1, 2, z, petal); v.set(x + 1, 2, z, petal); v.set(x, 2, z - 1, petal); v.set(x, 2, z + 1, petal);
    }
    return done(v);
  });
}

export function pebble(rock: string, seed: number): PropModel {
  return cached(`pebble:${rock}:${seed % 3}`, () => {
    const v = new Vox(); const r = rnd(seed % 3 + 13);
    v.box(0, 0, 0, 3, 1, 2, rock); v.box(1, 1, 0, 1, 1, 1, shadeC(rock, 0.06));
    if (r() > 0.5) v.box(-3, 0, 2, 2, 1, 2, shadeC(rock, -0.05));
    return done(v);
  });
}

/**
 * Roca de cueva. 'wall': bloque macizo con vetas, borde irregular, a veces cristales que brillan arriba y marcas de
 * ocre pintadas en los costados (manos, rayas). 'pillar': estalagmita suelta, angosta y en punta.
 */
export function caveRock(stone: string, h: number, seed: number, kind: 'wall' | 'pillar', ochre = '#d8703a', crystal = '#5ee8e0'): PropModel {
  return cached(`cave:${stone}:${h}:${seed % 7}:${kind}`, () => {
    const v = new Vox(); const r = rnd(seed % 7 + 301);
    const H = Math.round(h * 12);
    const band = (y: number) => (Math.floor(y / 3) % 3 === 0 ? shadeC(stone, -0.06) : Math.floor(y / 3) % 3 === 1 ? stone : shadeC(stone, 0.05));
    if (kind === 'pillar') {
      for (let y = 0; y < H; y++) {
        const rad = 4.6 * (1 - y / (H + 1)) + 0.6;
        for (let x = -6; x < 6; x++) for (let z = -6; z < 6; z++) if (Math.hypot(x + 0.5, z + 0.5) <= rad + (r() - 0.5) * 0.6) v.set(x, y, z, band(y));
      }
      if (r() > 0.5) v.box(-1, H, -1, 2, 2, 2, crystal, true);
      return done(v);
    }
    // Macizo con tope irregular
    const top: number[] = [];
    for (let i = 0; i < 16; i++) top.push(H - Math.floor(r() * 4));
    for (let x = -6; x < 6; x++) for (let z = -6; z < 6; z++) {
      const th = top[((x + 6) >> 2) * 4 + ((z + 6) >> 2)];
      for (let y = 0; y < th; y++) v.set(x, y, z, r() < 0.04 ? shadeC(stone, 0.08) : band(y));
    }
    // Cristales arriba
    if (r() > 0.62) {
      const cx = Math.floor(r() * 8) - 4, cz = Math.floor(r() * 8) - 4;
      for (let k = 0; k < 3; k++) { const hh = 3 + Math.floor(r() * 4); v.box(cx + k - 1, H - 2, cz + (k % 2), 1, hh, 1, k === 1 ? '#ffffff' : crystal, true); }
    }
    // Marcas de ocre en un costado: una mano o rayas de cuenta
    if (r() > 0.55) {
      const side = Math.floor(r() * 4), y0 = Math.floor(H * 0.35) + Math.floor(r() * 4);
      const put = (a: number, y: number) => {
        const [x, z] = side === 0 ? [a, 6] : side === 1 ? [a, -7] : side === 2 ? [6, a] : [-7, a];
        v.set(x, y, z, ochre);
      };
      if (r() > 0.5) {
        // Mano: palma y cinco dedos
        for (let a = -2; a <= 1; a++) for (let y = y0; y < y0 + 3; y++) put(a, y);
        for (const [a, hh] of [[-3, 2], [-2, 4], [-1, 5], [0, 4], [1, 3]] as const) for (let y = y0 + 3; y < y0 + 3 + hh - 1; y++) put(a, y);
      } else for (let k = 0; k < 4; k++) for (let y = y0; y < y0 + 4; y++) put(-3 + k * 2, y);
    }
    return done(v);
  });
}

/** Antorcha: palo, brasero y llama (la llama brilla; la luz de verdad la pone el mapa). */
export function torch(): PropModel {
  return cached('torch', () => {
    const v = new Vox();
    v.box(-1, 0, -1, 2, 10, 2, '#5a3a22');
    v.box(-2, 10, -2, 4, 2, 4, '#3a2a1a');
    v.box(-1, 12, -1, 3, 3, 3, '#ffb347', true);
    v.box(-1, 15, -1, 2, 2, 2, '#ffe680', true);
    v.set(0, 17, 0, '#fff4c0', true);
    return done(v);
  });
}
