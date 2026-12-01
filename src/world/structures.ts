// Construcciones hechas a mano en vóxel: las piezas que un mapa de símbolos no puede describir (la fachada de la ULS con
// sus lamas y columnas en V, la capilla con su campanario, las graderías de madera, la escultura del anillo, los
// pupitres y las computadoras del laboratorio). El mapa las pone sobre casillas 'Z' (no se caminan) y cada
// construcción ocupa un rectángulo `x,z,w,d`. Sirven para cualquier campo: basta sumar un constructor aquí.
import * as THREE from 'three';
import type { StructureDef } from '../data/types';
import { Vox, shadeC } from './voxel';

/** Cubos por casilla: los edificios grandes van a 6 (livianos); los muebles, a 12 (con detalle). */
const BIG = 6, FINE = 12;

type Builder = (s: StructureDef) => { v: Vox; res: number };

/** Caja hueca: solo las paredes y el techo (el relleno no se ve y pesaría mucho). */
function shell(v: Vox, x0: number, y0: number, z0: number, w: number, h: number, d: number, c: string, top = true) {
  for (let x = x0; x < x0 + w; x++) for (let y = y0; y < y0 + h; y++) { v.set(x, y, z0, c); v.set(x, y, z0 + d - 1, c); }
  for (let z = z0; z < z0 + d; z++) for (let y = y0; y < y0 + h; y++) { v.set(x0, y, z, c); v.set(x0 + w - 1, y, z, c); }
  if (top) for (let x = x0; x < x0 + w; x++) for (let z = z0; z < z0 + d; z++) v.set(x, y0 + h - 1, z, c);
}

const SILLAR = '#ece2cc', SILLAR_D = '#d6c8a8', GLASS = '#3a5868', GLASS_L = '#5a8498', CONCRETE = '#f2efe8', WOOD = '#b07a4a';

const BUILDERS: Record<string, Builder> = {
  /** Fachada nueva de la ULS: sillar claro, lamas verticales delante del vidrio, columnas en V en la planta baja. */
  fachada: (s) => {
    const v = new Vox();
    const W = (s.w ?? 8) * BIG, D = (s.d ?? 4) * BIG, floors = s.h ?? 3, FH = 8, H = floors * FH + 2;
    const c = s.color ?? SILLAR;
    // Planta baja retirada (pórtico) y pisos de arriba volados hacia la calle (z alto = sur)
    shell(v, 0, 0, 0, W, FH, D - 3, c);
    shell(v, 0, FH, 0, W, H - FH, D, c);
    // Vidrio en la planta baja
    for (let x = 1; x < W - 1; x++) for (let y = 1; y < FH - 1; y++) v.set(x, y, D - 4, y === FH - 2 ? GLASS_L : GLASS);
    // Columnas en V bajo el volado
    for (let x = 3; x < W - 2; x += 12) for (let y = 0; y < FH; y++) {
      const spread = Math.round((y / FH) * 3);
      v.set(x - spread, y, D - 2, CONCRETE); v.set(x + 1 + spread, y, D - 2, CONCRETE);
    }
    // Losa de cada piso marcada y vidrio con lamas verticales salientes
    for (let f = 1; f < floors; f++) {
      const y0 = f * FH;
      for (let x = 0; x < W; x++) { v.set(x, y0, D, SILLAR_D); }
      for (let x = 1; x < W - 1; x++) for (let y = y0 + 1; y < y0 + FH; y++) {
        v.set(x, y, D - 1, (y - y0) % 4 === 0 ? GLASS_L : GLASS);
        if (x % 3 === 0) { v.set(x, y, D, c); v.set(x, y, D + 1, shadeC(c, -0.03)); }
      }
    }
    // Remate y letrero
    for (let x = 0; x < W; x++) { v.set(x, H, D - 1, SILLAR_D); v.set(x, H, 0, SILLAR_D); }
    const lx = Math.floor(W / 2) - 6;
    for (let x = lx; x < lx + 12; x++) for (let y = H - 3; y < H; y++) v.set(x, y, D + 2, '#1e3a6a');
    for (const x of [lx + 2, lx + 5, lx + 8]) v.set(x, H - 2, D + 3, '#ffffff', true);
    // Ventanas atrás
    for (let x = 2; x < W - 2; x += 4) for (let f = 1; f < floors; f++) for (let y = f * FH + 2; y < f * FH + 6; y++) { v.set(x, y, -1, GLASS); v.set(x + 1, y, -1, GLASS); }
    return { v, res: BIG };
  },

  /** Capilla: volumen blanco con techo inclinado y el campanario oscuro con la cruz. */
  capilla: (s) => {
    const v = new Vox();
    const W = (s.w ?? 8) * BIG, D = (s.d ?? 6) * BIG;
    const nave = 16;
    shell(v, 0, 0, 0, W - 12, nave, D, CONCRETE, false);
    // Techo a un agua
    for (let x = 0; x < W - 12; x++) for (let z = 0; z < D; z++) v.set(x, nave + Math.floor((z / D) * 6), z, '#c8c4bc');
    // Puerta y vitral
    const mid = Math.floor((W - 12) / 2);
    for (let x = mid - 3; x <= mid + 3; x++) for (let y = 0; y < 10; y++) v.set(x, y, D - 1, y > 7 ? '#8a5a32' : '#5a3a20');
    for (let x = mid - 2; x <= mid + 2; x++) for (let y = 11; y < 15; y++) v.set(x, y, D, ['#5ec8ff', '#ffd23d', '#c23c5a', '#6fdc8c'][(x + y) % 4], true);
    // Campanario
    const tx = W - 10, tw = 8, th = 44;
    shell(v, tx, 0, 4, tw, th, tw, '#3a3a42');
    for (let y = th - 12; y < th - 4; y++) for (let k = 2; k < tw - 2; k++) { v.del(tx + k, y, 4); v.del(tx + k, y, 4 + tw - 1); v.del(tx, y, 4 + k); v.del(tx + tw - 1, y, 4 + k); }
    for (let y = th - 12; y < th - 9; y++) v.box(tx + 3, y, 7, 2, 1, 2, '#c8a030');
    // Cruz
    for (let y = th; y < th + 10; y++) v.set(tx + 3, y, 7, '#f4f0e8');
    for (let x = tx + 1; x < tx + 6; x++) v.set(x, th + 6, 7, '#f4f0e8');
    return { v, res: BIG };
  },

  /** Gradería de madera: escalones que suben hacia el oeste (se mira al este). */
  graderia: (s) => {
    const v = new Vox();
    const W = (s.w ?? 3) * FINE, D = (s.d ?? 6) * FINE;
    for (let x = 0; x < W; x++) {
      const step = Math.floor((W - 1 - x) / 6);
      const h = 2 + step * 3;
      for (let z = 0; z < D; z++) {
        for (let y = 0; y < h; y++) v.set(x, y, z, y === h - 1 ? ((z + step) % 2 ? WOOD : shadeC(WOOD, 0.05)) : '#8a8478');
      }
    }
    return { v, res: FINE };
  },

  /** Escultura del anillo, en el espejo de agua. */
  anillo: (s) => {
    const v = new Vox();
    const c = s.color ?? '#b8743a';
    const R = 14, r = 2.4, cx = 6, cz = 6;
    for (let a = 0; a < 360; a += 1.5) {
      const t = (a * Math.PI) / 180;
      const px = cx + Math.cos(t) * R, py = R + 4 + Math.sin(t) * R;
      for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) for (let dz = -r; dz <= r; dz++) {
        if (dx * dx + dy * dy + dz * dz > r * r) continue;
        v.set(Math.round(px + dx), Math.round(py + dy), Math.round(cz + dz), (a % 30) < 3 ? shadeC(c, 0.1) : c);
      }
    }
    v.box(cx - 3, 0, cz - 3, 7, 4, 7, CONCRETE);
    return { v, res: FINE };
  },

  /** Jardinera de sillar con arbustos y flores. */
  jardinera: (s) => {
    const v = new Vox();
    const W = (s.w ?? 1) * FINE, D = (s.d ?? 1) * FINE;
    shell(v, 0, 0, 0, W, 5, D, SILLAR, false);
    for (let x = 1; x < W - 1; x++) for (let z = 1; z < D - 1; z++) {
      const n = ((x * 7 + z * 13) % 5);
      const h = 5 + (n > 2 ? 2 : 1);
      for (let y = 3; y < h; y++) v.set(x, y, z, n === 0 ? '#4a8a3a' : '#5fae4a');
      if ((x * 11 + z * 5) % 17 === 0) v.set(x, h, z, ['#ffe680', '#ff9bd2', '#ffffff'][(x + z) % 3]);
    }
    return { v, res: FINE };
  },

  /** Pupitre con silla (mira al norte, hacia la pizarra). */
  pupitre: () => {
    const v = new Vox();
    v.box(2, 6, 1, 8, 1, 5, '#c89a6a');
    for (const [x, z] of [[2, 1], [9, 1], [2, 5], [9, 5]]) v.box(x, 0, z, 1, 6, 1, '#4a4a52');
    v.box(3, 3, 7, 6, 1, 4, '#3a5a8a');
    v.box(3, 4, 10, 6, 6, 1, '#3a5a8a');
    for (const [x, z] of [[3, 7], [8, 7], [3, 10], [8, 10]]) v.box(x, 0, z, 1, 3, 1, '#4a4a52');
    v.box(4, 7, 2, 3, 1, 2, '#f4f0e8');
    return { v, res: FINE };
  },

  /** Computadora del laboratorio: mesa, monitor encendido y teclado. */
  pc: (s) => {
    const v = new Vox();
    v.box(0, 6, 1, 12, 1, 7, '#e8e4dc');
    for (const [x, z] of [[0, 1], [11, 1], [0, 7], [11, 7]]) v.box(x, 0, z, 1, 6, 1, '#6a6a72');
    v.box(5, 7, 3, 2, 2, 1, '#2a2a30');
    v.box(2, 9, 3, 8, 5, 1, '#1e1e24');
    v.box(3, 10, 4, 6, 3, 1, s.color ?? '#5ec8ff', true);
    v.box(3, 7, 5, 6, 1, 2, '#3a3a42');
    v.box(4, 3, 9, 4, 1, 3, '#2a2a30');
    v.box(4, 4, 11, 4, 4, 1, '#2a2a30');
    return { v, res: FINE };
  },

  /** La computadora vieja que no debería estar ahí: monitor de tubo beige con pantalla verde. */
  pc_vieja: () => {
    const v = new Vox();
    v.box(0, 6, 1, 12, 1, 9, '#8a6a4a');
    for (const [x, z] of [[0, 1], [11, 1], [0, 9], [11, 9]]) v.box(x, 0, z, 1, 6, 1, '#5a4a3a');
    v.box(2, 7, 2, 8, 7, 6, '#d8ccaa');
    v.box(3, 8, 8, 6, 5, 1, '#1a2a1a');
    v.box(4, 9, 9, 4, 3, 1, '#5aff8a', true);
    v.box(3, 7, 9, 6, 1, 1, '#c8bc9a');
    v.set(8, 8, 9, '#ff5a3a', true);
    return { v, res: FINE };
  },

  /** Pizarra blanca en la pared, con garabatos de código. */
  pizarra: (s) => {
    const v = new Vox();
    const W = (s.w ?? 3) * FINE;
    v.box(0, 7, 4, W, 10, 2, '#9a9aa2');
    v.box(1, 8, 6, W - 2, 8, 1, '#f8f8f4');
    const ink = ['#2a4aa8', '#c23c3a', '#2a2a30'];
    for (let row = 0; row < 3; row++) for (let x = 3; x < W - 4; x++) if ((x * 7 + row * 5) % 9 > 2) v.paint(x, 14 - row * 2, 6, ink[row % 3]);
    v.box(2, 7, 7, W - 4, 1, 1, '#6a6a72');
    return { v, res: FINE };
  },

  /** Banca de madera. */
  banca: () => {
    const v = new Vox();
    v.box(1, 4, 3, 10, 1, 6, WOOD);
    v.box(1, 5, 8, 10, 4, 1, WOOD);
    for (const x of [1, 10]) v.box(x, 0, 3, 1, 4, 6, '#4a4a52');
    return { v, res: FINE };
  },
};

/** Arma una construcción. Su origen queda en la esquina noroeste de su rectángulo. */
export function buildStructure(s: StructureDef): THREE.Group | null {
  const b = BUILDERS[s.kind];
  if (!b) return null;
  const { v, res } = b(s);
  const g = v.mesh(1 / res);
  const out = new THREE.Group();
  out.add(g);
  out.position.set(s.x - 0.5, 0, s.z - 0.5);
  if (s.rot) {
    // Gira sobre el centro del rectángulo
    const w = s.w ?? 1, d = s.d ?? 1;
    g.position.set(-w / 2, 0, -d / 2);
    const pivot = new THREE.Group();
    pivot.add(g);
    pivot.rotation.y = -s.rot * Math.PI / 2;
    pivot.position.set(w / 2, 0, d / 2);
    out.clear();
    out.add(pivot);
  }
  return out;
}

export const STRUCTURE_KINDS = Object.keys(BUILDERS);
