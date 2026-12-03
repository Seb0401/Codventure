// Bloques: cajas alineadas a una rejilla, fusionadas en una sola malla con color por vértice y contorno negro.
// Sirven para los edificios grandes (losas, muros, lamas, columnas): un edificio de cuatro pisos en cubitos de
// 1/6 de casilla serían cientos de miles de caras; en bloques son unos cientos de cajas. Se ve igual de vóxel
// porque todo va en ejes y en pasos de 1/8 de casilla, con un tono que varía un poco de caja en caja.
import * as THREE from 'three';
import { OUTLINE, OUTLINE_ON, VOX_MAT, VOX_GLOW } from './voxel';

type Box = { x: number; y: number; z: number; w: number; h: number; d: number; c: string; glow: boolean; noLine: boolean; glass: boolean };

/** Vidrio: se ve a través (los balcones y el atrio dejan ver adentro y afuera). */
const GLASS_MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.42, depthWrite: false });

/** Paso de la rejilla: las cajas se acomodan a octavos de casilla (se ven vóxel, no lisas). */
const Q = 1 / 8;
const snap = (v: number) => Math.round(v / Q) * Q;

// Caras: normal y sombreado fijo (como en voxel.ts: abajo más oscuro)
const SH: [number, number, number, number][] = [[1, 0, 0, 0.94], [-1, 0, 0, 0.94], [0, 1, 0, 1], [0, -1, 0, 0.7], [0, 0, 1, 0.98], [0, 0, -1, 0.9]];

export class Blocks {
  boxes: Box[] = [];
  /** Caja con la esquina menor en (x, y, z). `noLine`: sin contorno (vidrios, detalles chicos que se ensuciarían). */
  add(x: number, y: number, z: number, w: number, h: number, d: number, c: string, opts: { glow?: boolean; noLine?: boolean; glass?: boolean } = {}) {
    if (w <= 0 || h <= 0 || d <= 0) return this;
    this.boxes.push({ x: snap(x), y: snap(y), z: snap(z), w: Math.max(Q, snap(w)), h: Math.max(Q, snap(h)), d: Math.max(Q, snap(d)), c, glow: !!opts.glow, noLine: !!opts.noLine || !!opts.glass, glass: !!opts.glass });
    return this;
  }

  mesh(outline = true): THREE.Group {
    const g = new THREE.Group();
    const col = new THREE.Color();
    for (const kind of ['solid', 'glow', 'glass'] as const) {
      const pos: number[] = [], nor: number[] = [], cs: number[] = [];
      this.boxes.forEach((b, i) => {
        if ((b.glass ? 'glass' : b.glow ? 'glow' : 'solid') !== kind) return;
        col.set(b.c);
        const k = 0.955 + ((i * 2654435761) >>> 0) % 7 * 0.0075;
        for (const [nx, ny, nz, sh] of SH) {
          for (const [px, py, pz] of faceQuad(b, nx, ny, nz)) { pos.push(px, py, pz); nor.push(nx, ny, nz); cs.push(col.r * k * sh, col.g * k * sh, col.b * k * sh); }
        }
      });
      if (!pos.length) continue;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(cs, 3));
      geo.computeBoundingSphere();
      const m = new THREE.Mesh(geo, kind === 'glow' ? VOX_GLOW : kind === 'glass' ? GLASS_MAT : VOX_MAT);
      m.castShadow = kind === 'solid';
      m.receiveShadow = kind !== 'glow';
      if (kind === 'glass') m.renderOrder = 2;
      g.add(m);
    }
    if (outline && OUTLINE_ON) {
      // Casco invertido por caja: cada una, inflada un poco y dibujada por detrás en negro
      const t = 0.022;
      const pos: number[] = [];
      for (const b of this.boxes) {
        if (b.noLine || b.glow) continue;
        const ib = { ...b, x: b.x - t, y: b.y - t, z: b.z - t, w: b.w + 2 * t, h: b.h + 2 * t, d: b.d + 2 * t };
        for (const [nx, ny, nz] of SH) for (const p of faceQuad(ib, nx, ny, nz)) pos.push(...p);
      }
      if (pos.length) {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        geo.computeBoundingSphere();
        const o = new THREE.Mesh(geo, OUTLINE);
        o.name = 'outline';
        g.add(o);
      }
    }
    return g;
  }
}

/** Los dos triángulos de una cara (en sentido antihorario visto desde afuera). */
function faceQuad(b: { x: number; y: number; z: number; w: number; h: number; d: number }, nx: number, ny: number, nz: number): [number, number, number][] {
  const x0 = b.x, x1 = b.x + b.w, y0 = b.y, y1 = b.y + b.h, z0 = b.z, z1 = b.z + b.d;
  let q: [number, number, number][];
  if (nx === 1) q = [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]];
  else if (nx === -1) q = [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]];
  else if (ny === 1) q = [[x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0]];
  else if (ny === -1) q = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]];
  else if (nz === 1) q = [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
  else q = [[x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [x1, y0, z0]];
  return [q[0], q[1], q[2], q[0], q[2], q[3]];
}

// ----- Letras de bloque (letreros) -----

/** Fuente de 3×5 para letreros: cada letra es una rejilla (1 = lleno). */
const FONT: Record<string, string[]> = {
  A: ['010', '101', '111', '101', '101'], D: ['110', '101', '101', '101', '110'], E: ['111', '100', '110', '100', '111'],
  I: ['111', '010', '010', '010', '111'], L: ['100', '100', '100', '100', '111'], N: ['101', '111', '111', '111', '101'],
  R: ['110', '101', '110', '101', '101'], S: ['011', '100', '010', '001', '110'], U: ['101', '101', '101', '101', '111'],
  V: ['101', '101', '101', '101', '010'], ' ': ['000', '000', '000', '000', '000'],
};

/**
 * Escribe un texto en bloques sobre un plano vertical. `axis` = 'x' corre a lo largo de x (cara mirando a +z o -z
 * según `face`). `px` es el tamaño de cada punto. Devuelve el ancho total.
 */
export function blockText(b: Blocks, text: string, x: number, y: number, z: number, px: number, c: string, opts: { depth?: number; glow?: boolean } = {}) {
  let cx = x;
  for (const ch of text.toUpperCase()) {
    const g = FONT[ch] ?? FONT[' '];
    g.forEach((row, r) => [...row].forEach((bit, k) => {
      if (bit === '1') b.add(cx + k * px, y + (4 - r) * px, z, px, px, opts.depth ?? px, c, { glow: opts.glow, noLine: true });
    }));
    cx += 4 * px;
  }
  return cx - x - px;
}
export const textWidth = (text: string, px: number) => text.length * 4 * px - px;

/** Estrella de cinco puntas en bloques (el logo), en un plano vertical que mira a +z. */
export function blockStar(b: Blocks, cx: number, cy: number, z: number, r: number, c: string, step = 0.125, glow = false) {
  const pts: [number, number][] = [];
  for (let i = 0; i < 10; i++) {
    const a = Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.42 : r;
    pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
  }
  const inside = (x: number, y: number) => {
    let ins = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [xi, yi] = pts[i], [xj, yj] = pts[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) ins = !ins;
    }
    return ins;
  };
  for (let y = -r; y <= r; y += step) for (let x = -r; x <= r; x += step) {
    if (inside(x + step / 2, y + step / 2)) b.add(cx + x, cy + y, z, step, step, step, c, { glow, noLine: true });
  }
}
