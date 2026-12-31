// Construcciones hechas a mano: las piezas que un mapa de símbolos no puede describir. Sirven para cualquier campo:
// basta sumar un constructor aquí. Cada una ocupa un rectángulo `x,z,w,d` del mapa (esquina noroeste).
//
// Hay dos clases:
// - Edificios (bloques, world/blocks.ts): la ULS según los renders de la fachada nueva. Los altos van por pisos
//   (`levels`): el mapa los corta a la altura del jugador cuando entra o cuando lo tapan, como una maqueta.
// - Muebles y detalles (cubitos, world/voxel.ts): pupitres, computadoras, mesas del café, la escultura del anillo…
import * as THREE from 'three';
import type { StructureDef } from '../data/types';
import { Vox, shadeC } from './voxel';
import { Blocks, blockStar, blockText, textWidth } from './blocks';

/** Alto de un piso, en casillas (un estudiante mide ~1,4). */
export const FLOOR_H = 2.5;

/** Cubos por casilla de los muebles (con detalle). */
const FINE = 12;

type Built = { v: Vox; res: number } | { blocks: Blocks } | { levels: Blocks[] };
type Builder = (s: StructureDef) => Built;

const SILLAR = '#ece2cc', SILLAR_D = '#d6c9ac', CONCRETE = '#f2efe8', WHITE = '#f6f2ea';
const GLASS = '#36566a', GLASS_L = '#6d9cb2', RAIL = '#a9d2de', LAMA = '#c9c2b6', METAL = '#4a4a52', WOOD = '#b07a4a', WOOD_D = '#7a4a26';
const LEAF = '#4f9a44', LEAF_D = '#3c7e36';
const ADOBE = '#d8b088', ADOBE_L = '#ead2a8', TILE_BLUE = '#2a9aa8', GOLD = '#e8c040';

// ----- Fachadas: piezas que se repiten en los edificios -----

type Side = 'n' | 's' | 'w' | 'e';

/**
 * Pone una caja en el marco de una fachada: `u` corre a lo largo de la fachada (de oeste a este, o de norte a sur),
 * `t` es la profundidad desde el borde exterior hacia adentro. Así cada estilo se escribe una sola vez.
 */
function facer(b: Blocks, W: number, D: number) {
  return (side: Side, u: number, y: number, t: number, du: number, h: number, dt: number, c: string, o: { glow?: boolean; noLine?: boolean; glass?: boolean } = {}) => {
    if (side === 'n') b.add(u, y, t, du, h, dt, c, o);
    else if (side === 's') b.add(u, y, D - t - dt, du, h, dt, c, o);
    else if (side === 'w') b.add(t, y, u, dt, h, du, c, o);
    else b.add(W - t - dt, y, u, dt, h, du, c, o);
  };
}
type Face = ReturnType<typeof facer>;

/** Vidrio con parantes, con huecos (puertas) en las casillas `gaps`. */
function glassRun(f: Face, side: Side, u0: number, u1: number, y: number, h: number, t: number, gaps: number[] = []) {
  for (let u = Math.floor(u0); u < u1; u++) {
    const a = Math.max(u, u0), w = Math.min(u + 1, u1) - a;
    if (gaps.includes(u)) { f(side, a, y + h - 0.25, t, w, 0.25, 0.12, METAL); continue; }
    f(side, a, y, t, w, h, 0.1, (u % 3 === 1) ? GLASS_L : GLASS, { glass: true });
    f(side, a, y, t - 0.02, 0.08, h, 0.14, METAL, { noLine: true });
  }
  f(side, u0, y + h - 0.12, t - 0.03, u1 - u0, 0.12, 0.16, METAL, { noLine: true });
}

/** Columnas en V de la planta baja (dos piernas que se abren hacia arriba). */
function vColumns(f: Face, side: Side, u0: number, u1: number, y: number, h: number, every = 4, c = CONCRETE) {
  for (let u = u0 + every / 2; u < u1 - 0.5; u += every) {
    for (let k = 0; k < h / 0.25; k++) {
      const off = 0.08 + (k / (h / 0.25)) * 0.55;
      f(side, u - off - 0.25, y + k * 0.25, 0, 0.25, 0.25, 0.35, c);
      f(side, u + off, y + k * 0.25, 0, 0.25, 0.25, 0.35, c);
    }
  }
}

/** Aletas: tabiques delgados y hondos, más hondos arriba (el atrio y la planta baja de los renders). */
function fins(f: Face, side: Side, u0: number, u1: number, y: number, h: number, every: number, depth: number, c = SILLAR) {
  for (let u = u0; u <= u1 - 0.3; u += every) {
    const steps = Math.round(h / 0.5);
    for (let k = 0; k < steps; k++) {
      const dd = 0.3 + (depth - 0.3) * ((k + 1) / steps);
      f(side, u, y + k * 0.5, 0, 0.3, 0.5, dd, k % 2 ? c : shadeC(c, -0.015));
    }
  }
}

/** Lamas verticales delante del vidrio (la caja de lamas con el logo). */
function lamas(f: Face, side: Side, u0: number, u1: number, y: number, h: number) {
  f(side, u0, y, 0.6, u1 - u0, h, 0.1, GLASS, { noLine: true });
  for (let u = u0; u < u1 - 0.1; u += 0.375) f(side, u, y, 0, 0.125, h, 0.3, LAMA, { noLine: true });
  f(side, u0, y, 0, 0.125, h, 0.6, LAMA);
  f(side, u1 - 0.125, y, 0, 0.125, h, 0.6, LAMA);
}

/** Balcón: vidrio retirado, baranda de vidrio y pilares cuadrados de sillar. */
function balcony(f: Face, side: Side, u0: number, u1: number, y: number, h: number, gaps: number[] = [], every = 4) {
  glassRun(f, side, u0, u1, y, h, 1.6, gaps);
  f(side, u0, y, 0.05, u1 - u0, 0.6, 0.06, RAIL, { glass: true });
  f(side, u0, y + 0.6, 0.02, u1 - u0, 0.06, 0.12, METAL, { noLine: true });
  for (let u = u0; u < u1 - 0.3; u += every) f(side, u, y, 0, 0.6, h, 0.6, SILLAR);
  f(side, u1 - 0.6, y, 0, 0.6, h, 0.6, SILLAR);
  // Plantas colgando del balcón
  for (let u = u0 + 0.8; u < u1 - 0.8; u += 1.3) f(side, u, y - 0.35, 0.05, 0.5, 0.35 + ((u * 7) % 3) * 0.1, 0.25, ((u * 3) % 2) > 1 ? LEAF : LEAF_D, { noLine: true });
}

/** Muro de sillar con ventanas en franja. */
function windows(f: Face, side: Side, u0: number, u1: number, y: number, h: number) {
  f(side, u0, y, 0, u1 - u0, 0.8, 0.4, SILLAR);
  f(side, u0, y + 1.9, 0, u1 - u0, h - 1.9, 0.4, SILLAR);
  f(side, u0, y + 0.8, 0.3, u1 - u0, 1.1, 0.1, GLASS, { noLine: true });
  for (let u = u0; u < u1 - 0.3; u += 2) f(side, u, y + 0.8, 0, 0.6, 1.1, 0.4, SILLAR);
  f(side, u1 - 0.6, y + 0.8, 0, 0.6, 1.1, 0.4, SILLAR);
}

/** Losa con un hueco (la caja de la escalera). */
function slab(b: Blocks, W: number, D: number, y: number, hole?: [number, number, number, number], c = SILLAR) {
  // Sin contorno: las juntas entre pedazos se verían como rayas negras en el piso
  const t = 0.3, o = { noLine: true };
  if (!hole) { b.add(0, y - t, 0, W, t, D, c, o); return; }
  const [hx, hz, hw, hd] = hole;
  b.add(0, y - t, 0, W, t, hz, c, o);
  b.add(0, y - t, hz + hd, W, t, D - hz - hd, c, o);
  b.add(0, y - t, hz, hx, t, hd, c, o);
  b.add(hx + hw, y - t, hz, W - hx - hw, t, hd, c, o);
}

/**
 * Tramo de escalera del piso `k` al `k + 1`, en zigzag: en los pisos pares sube hacia el norte por la mitad oeste
 * de la caja; en los impares, hacia el sur por la mitad este. Así llegas al pie del tramo siguiente.
 */
function flight(b: Blocks, [sx, sz, sw, sd]: [number, number, number, number], y: number, k: number) {
  const n = 10, dz = sd / n, half = sw / 2, x0 = k % 2 ? sx + half : sx, north = k % 2 === 0;
  for (let i = 0; i < n; i++) {
    const z = north ? sz + sd - (i + 1) * dz : sz + i * dz;
    b.add(x0 + 0.05, y, z, half - 0.1, ((i + 1) * FLOOR_H) / n, dz, i % 2 ? CONCRETE : shadeC(CONCRETE, -0.03));
  }
  b.add(sx + half - 0.04, y + 0.3, sz, 0.08, FLOOR_H, sd, METAL, { noLine: true });
}

/** Logo: la estrella y «LA SALLE» en blanco, en una fachada que mira al sur (+z) o al norte (-z). */
function logo(b: Blocks, cx: number, y: number, z: number, north: boolean, size = 1) {
  const g = new Blocks();
  blockStar(g, 0, 0.9 * size, 0, 0.75 * size, '#ffffff', 0.125, true);
  const px = 0.125 * size;
  blockText(g, 'LA SALLE', -textWidth('LA SALLE', px) / 2, -0.1 * size - 5 * px, 0, px, '#ffffff', { glow: true });
  for (const bx of g.boxes) {
    const x = north ? -(bx.x + bx.w) : bx.x;
    b.add(cx + x, y + bx.y, z + (north ? -bx.d : 0), bx.w, bx.h, bx.d, bx.c, { glow: true, noLine: true });
  }
}

// ----- Edificios -----

/** Esquinas y remate comunes: muros de los costados de un piso. */
function endWalls(b: Blocks, W: number, D: number, y: number, h: number, c = SILLAR) {
  b.add(0, y, 0, 0.5, h, D, c);
  b.add(W - 0.5, y, 0, 0.5, h, D, c);
}

function roof(b: Blocks, W: number, D: number, y: number, c = SILLAR) {
  b.add(0, y - 0.3, 0, W, 0.35, D, shadeC(c, -0.04));
  b.add(0, y, 0, W, 0.4, 0.3, c); b.add(0, y, D - 0.3, W, 0.4, 0.3, c);
  b.add(0, y, 0, 0.3, 0.4, D, c); b.add(W - 0.3, y, 0, 0.3, 0.4, D, c);
  // Máquinas en la azotea
  b.add(W * 0.3, y, D * 0.4, 1.5, 0.8, 1.2, '#b8b4ac');
  b.add(W * 0.62, y, D * 0.35, 1, 0.6, 1, '#b8b4ac');
}

/** Una puerta o una hornacina trapezoidal (más angosta arriba), centrada en cx, pegada a la cara z. */
function trapecio(b: Blocks, cx: number, y0: number, z: number, wb: number, wt: number, h: number, c: string) {
  // Cada escalón se angosta un octavo por lado (la grilla de los bloques), así queda parejo
  const n = Math.max(2, Math.round((wb - wt) / 0.25) + 1), x0 = Math.round(cx * 8) / 8;
  for (let k = 0; k < n; k++) { const w = wb - k * 0.25; b.add(x0 - w / 2, y0 + (h / n) * k, z, w, h / n + (k < n - 1 ? 0 : 0), 0.06, c, { noLine: true }); }
}

/** Muro de piedra de Chavín: hileras gruesas de piedra labrada alternadas con hileras delgadas de lajas, una cornisa
 *  arriba y, en las cuatro caras (o solo en `caras`), cabezas clavas encajadas bajo la cornisa. */
function muroChavin(b: Blocks, x0: number, z0: number, W: number, D: number, H: number, caras = 'nsew') {
  const ST = ['#c8bca4', '#b8ac94', '#d4c8b0', '#a89c86'], LAJA = '#6a6052', HEAD = '#a89c88';
  b.add(x0, 0, z0, W, H, D, ST[0]);
  // Las hileras: piedras de largo distinto en cada una, y una laja delgada encima
  for (let y = 0, row = 0; y < H - 0.5; y += 0.5, row++) {
    b.add(x0 - 0.03, y + 0.38, z0 - 0.03, W + 0.06, 0.1, D + 0.06, LAJA, { noLine: true });
    const sides: [number, number, number, number, boolean][] = [[x0, z0 + D, W, 0, true], [x0, z0 - 0.04, W, 0, true], [x0 - 0.04, z0, 0, D, false], [x0 + W, z0, 0, D, false]];
    for (const [sx, sz, lw, ld, alongX] of sides) {
      const len = alongX ? lw : ld;
      for (let t = 0, k = row; t < len - 0.05; k++) {
        const seg = Math.min(len - t, 0.55 + ((k * 7 + row * 3) % 5) * 0.16);
        const c = ST[(k * 3 + row) % ST.length];
        if (alongX) b.add(sx + t + 0.02, y + 0.02, sz, seg - 0.04, 0.34, 0.04, c, { noLine: true });
        else b.add(sx, y + 0.02, sz + t + 0.02, 0.04, 0.34, seg - 0.04, c, { noLine: true });
        t += seg;
      }
    }
  }
  // La cornisa
  b.add(x0 - 0.12, H - 0.14, z0 - 0.12, W + 0.24, 0.16, D + 0.24, '#d8ccb4');
  b.add(x0 - 0.1, H - 0.2, z0 - 0.1, W + 0.2, 0.06, D + 0.2, LAJA, { noLine: true });
  // Las cabezas clavas, cada metro y medio, con ojos, nariz y colmillos
  const head = (hx: number, hz: number, dx: number, dz: number) => {
    const y = H - 0.72;
    b.add(hx - 0.2 + dx * 0.16, y, hz - 0.2 + dz * 0.16, 0.4, 0.44, 0.4, HEAD);
    const fx = hx + dx * 0.37, fz = hz + dz * 0.37;
    for (const s of [-1, 1]) {
      const ox = dz !== 0 ? s * 0.1 : 0, oz = dx !== 0 ? s * 0.1 : 0;
      b.add(fx + ox - 0.04, y + 0.28, fz + oz - 0.04, 0.08, 0.08, 0.08, '#f0e8d8', { noLine: true });
      b.add(fx + ox - 0.025, y + 0.04, fz + oz - 0.025, 0.05, 0.1, 0.05, '#f4eee0', { noLine: true });
    }
    b.add(fx - 0.06, y + 0.14, fz - 0.06, 0.12, 0.1, 0.12, '#8a7e6c', { noLine: true });
  };
  for (let t = 0.75; t < W - 0.3; t += 1.5) { if (caras.includes('s')) head(x0 + t, z0 + D, 0, 1); if (caras.includes('n')) head(x0 + t, z0, 0, -1); }
  for (let t = 0.75; t < D - 0.3; t += 1.5) { if (caras.includes('e')) head(x0 + W, z0 + t, 1, 0); if (caras.includes('w')) head(x0, z0 + t, -1, 0); }
  // Pasto arriba, entre las piedras
  for (let k = 0; k < Math.floor(W * D / 3); k++) b.add(x0 + 0.2 + ((k * 0.77) % (W - 0.4)), H, z0 + 0.2 + ((k * 1.31) % (D - 0.4)), 0.18, 0.08, 0.18, k % 2 ? '#8aa858' : '#9ab868', { noLine: true });
}

/** Un templo dórico desde la esquina (x0, y0, z0): lo usan el Hefesteo y el Partenón de la Acrópolis. */
function temploDorico(b: Blocks, x0: number, y0: number, z0: number, W: number, D: number, H: number) {
  const M = '#f4eee0', M_D = '#dcd0b8';
  for (let k = 0; k < 2; k++) b.add(x0 + k * 0.12, y0 + k * 0.13, z0 + k * 0.12, W - k * 0.24, 0.13, D - k * 0.24, k ? M : M_D);
  const y = y0 + 0.26, h = H - 0.5, nx = Math.max(4, Math.round(W / 0.75)), nz = Math.max(3, Math.round(D / 0.75));
  const col = (x: number, z: number) => { b.add(x - 0.13, y, z - 0.13, 0.26, h, 0.26, M); b.add(x - 0.18, y + h, z - 0.18, 0.36, 0.1, 0.36, M_D); };
  for (let i = 0; i < nx; i++) { const x = x0 + 0.35 + (i * (W - 0.7)) / (nx - 1); col(x, z0 + 0.35); col(x, z0 + D - 0.35); }
  for (let i = 1; i < nz - 1; i++) { const z = z0 + 0.35 + (i * (D - 0.7)) / (nz - 1); col(x0 + 0.35, z); col(x0 + W - 0.35, z); }
  b.add(x0 + 0.8, y, z0 + 0.8, W - 1.6, h, D - 1.6, '#e8dcc4');
  b.add(x0 + W / 2 - 0.3, y, z0 + D - 0.83, 0.6, h * 0.75, 0.06, '#4a3018', { noLine: true });
  // El arquitrabe, el friso con sus triglifos azules y el techo a dos aguas
  b.add(x0 + 0.12, y + h + 0.1, z0 + 0.12, W - 0.24, 0.16, D - 0.24, M);
  b.add(x0 + 0.12, y + h + 0.26, z0 + 0.12, W - 0.24, 0.18, D - 0.24, '#b84a38');
  for (let x = 0.25; x < W - 0.3; x += 0.42) for (const z of [z0 + 0.09, z0 + D - 0.13]) b.add(x0 + x, y + h + 0.26, z, 0.16, 0.18, 0.04, '#3a5a8a', { noLine: true });
  const n = 5, r = (W + 0.1) / 2 / n;
  for (let k = 0; k < n; k++) b.add(x0 - 0.05 + k * r, y + h + 0.44 + k * 0.13, z0, W + 0.1 - k * r * 2, 0.14, D, k % 2 ? '#d0a078' : '#dcae86');
}

const BUILDERS: Record<string, Builder> = {
  /**
   * Pabellón principal (el de las lamas y el logo). Al sur (la avenida), la caja de lamas en todos los pisos altos
   * y columnas en V abajo; al norte (el patio), lamas con el logo en el lado oeste y balcones en el este.
   */
  principal: (s) => {
    const W = s.w ?? 36, D = s.d ?? 10, N = s.h ?? 4, LW = Math.round(W * 0.45);
    const doors = s.doors ?? [];
    const levels: Blocks[] = [];
    for (let k = 0; k <= N; k++) {
      const b = new Blocks();
      const f = facer(b, W, D);
      const y = k * FLOOR_H;
      levels.push(b);
      if (k === N) {
        roof(b, W, D, y);
        // Remate de la caja de lamas, más alto que el resto
        b.add(0, y, 0, LW, 0.9, 0.7, LAMA); b.add(0, y, D - 0.7, W, 0.9, 0.7, LAMA);
        continue;
      }
      if (k > 0) slab(b, W, D, y, s.stairs);
      if (s.stairs && k < N - 1) flight(b, s.stairs, y, k);
      endWalls(b, W, D, y, FLOOR_H);
      if (k === 0) {
        glassRun(f, 'n', 0.5, W - 0.5, 0, FLOOR_H - 0.3, 0.9, doors.filter(([, z]) => z === 0).map(([x]) => x));
        glassRun(f, 's', 0.5, W - 0.5, 0, FLOOR_H - 0.3, 0.9, doors.filter(([, z]) => z === D - 1).map(([x]) => x));
        vColumns(f, 'n', 0.5, W - 0.5, 0, FLOOR_H - 0.3);
        vColumns(f, 's', 0.5, W - 0.5, 0, FLOOR_H - 0.3);
        // Franja de losa marcada sobre la planta baja
        f('n', 0, FLOOR_H - 0.3, -0.1, W, 0.3, 0.4, SILLAR_D);
        f('s', 0, FLOOR_H - 0.3, -0.1, W, 0.3, 0.4, SILLAR_D);
        continue;
      }
      lamas(f, 's', 0.5, W - 0.5, y, FLOOR_H);
      lamas(f, 'n', 0.5, LW, y, FLOOR_H);
      balcony(f, 'n', LW, W - 0.5, y, FLOOR_H, doors.filter(([, z]) => z === 1).map(([x]) => x));
      if (k === N - 1) {
        logo(b, LW / 2, y + 0.2, -0.05, true, 1.4);
        logo(b, W / 2, y + 0.2, D + 0.05, false, 1.5);
      }
    }
    return { levels };
  },

  /** Pabellón de aulas: balcones hacia la plaza (oeste), aletas al sur, ventanas en franja al norte y al este. */
  aulas: (s) => {
    const W = s.w ?? 19, D = s.d ?? 20, N = s.h ?? 4;
    const doors = s.doors ?? [];
    const levels: Blocks[] = [];
    for (let k = 0; k <= N; k++) {
      const b = new Blocks();
      const f = facer(b, W, D);
      const y = k * FLOOR_H;
      levels.push(b);
      if (k === N) { roof(b, W, D, y); continue; }
      if (k > 0) slab(b, W, D, y, s.stairs);
      if (s.stairs && k < N - 1) flight(b, s.stairs, y, k);
      windows(f, 'n', 0, W, y, FLOOR_H);
      windows(f, 'e', 0, D, y, FLOOR_H);
      if (k === 0) {
        glassRun(f, 'w', 0.5, D - 0.5, 0, FLOOR_H - 0.3, 0.9, doors.filter(([x]) => x === 0).map(([, z]) => z));
        glassRun(f, 's', 0.5, W - 0.5, 0, FLOOR_H - 0.3, 0.9, doors.filter(([, z]) => z === D - 1).map(([x]) => x));
        vColumns(f, 'w', 0.5, D - 0.5, 0, FLOOR_H - 0.3);
        fins(f, 's', 0.5, W - 0.5, 0, FLOOR_H - 0.3, 1.5, 0.8);
        f('w', 0, FLOOR_H - 0.3, -0.1, D, 0.3, 0.4, SILLAR_D);
        f('s', 0, FLOOR_H - 0.3, -0.1, W, 0.3, 0.4, SILLAR_D);
        continue;
      }
      balcony(f, 'w', 0.5, D - 0.5, y, FLOOR_H, doors.filter(([x]) => x === 1).map(([, z]) => z));
      glassRun(f, 's', 0.5, W - 0.5, y, FLOOR_H, 0.9);
      fins(f, 's', 0.5, W - 0.5, y, FLOOR_H, 1.5, 0.8);
    }
    return { levels };
  },

  /** Atrio de ingreso: doble altura, aletas hondas y vidrio de piso a techo; el techo tiene un gran vano al cielo. */
  atrio: (s) => {
    const W = s.w ?? 13, D = s.d ?? 11, H = 5;
    const doors = s.doors ?? [];
    const b = new Blocks(), top = new Blocks();
    const f = facer(b, W, D);
    b.add(0, 0, 0, 0.6, H, D, SILLAR); b.add(W - 0.6, 0, 0, 0.6, H, D, SILLAR);
    // Muro bajo y ciego a un lado del ingreso (como en el render)
    b.add(0.6, 0, D - 3, 2.4, 2.2, 0.5, SILLAR);
    glassRun(f, 'n', 0.6, W - 0.6, 0, H - 0.4, 1.0, doors.filter(([, z]) => z === 0).map(([x]) => x));
    glassRun(f, 's', 3, W - 0.6, 0, H - 0.4, 1.0, doors.filter(([, z]) => z === D - 1).map(([x]) => x));
    fins(f, 'n', 0.6, W - 0.6, 0, H, 1.6, 1.2);
    fins(f, 's', 3, W - 0.6, 0, H, 1.6, 1.2);
    // Techo con el vano (en su propio nivel: se quita cuando entras)
    const hole: [number, number, number, number] = [3, 3, W - 6, D - 6];
    const ft = facer(top, W, D);
    slab(top, W, D, H + 0.5, hole, CONCRETE);
    for (let x = 3; x < W - 3; x += 2.5) top.add(x, H, 3, 0.4, 0.5, D - 6, CONCRETE);
    ft('n', 0, H, -0.2, W, 0.6, 0.4, SILLAR_D); ft('s', 0, H, -0.2, W, 0.6, 0.4, SILLAR_D);
    // Marquesina sobre la entrada
    top.add(3, H - 0.8, D - 0.2, W - 3.6, 0.3, 1.6, CONCRETE);
    return { levels: [b, top] };
  },

  /** Bloque de oficinas con el techo inclinado que vuela sobre la vereda. */
  admin: (s) => {
    const W = s.w ?? 8, D = s.d ?? 9, H = 3.6;
    const b = new Blocks(), top = new Blocks();
    const f = facer(b, W, D);
    for (const side of ['n', 'e', 'w'] as Side[]) windows(f, side, 0, side === 'n' ? W : D, 0, H);
    f('s', 0, 0, 0, W, H, 0.5, SILLAR);
    f('s', 1, 0.9, -0.05, W - 2, 1.2, 0.1, GLASS_L, { noLine: true });
    // Techo inclinado: escalones que suben hacia el sur y vuelan 1,5 casillas
    for (let i = 0; i < 6; i++) top.add(-0.3, H + i * 0.15, (i * (D + 1.5)) / 6, W + 0.6, 0.35, (D + 1.5) / 6 + 0.05, i % 2 ? SILLAR : shadeC(SILLAR, -0.03));
    return { levels: [b, top] };
  },

  /**
   * Capilla: volumen blanco con pórtico de vigas de madera en arco, puerta de madera, imágenes y faroles;
   * al lado, el campanario de piedra oscura con la cruz calada que brilla.
   */
  capilla: (s) => {
    const W = s.w ?? 14, D = s.d ?? 8;
    const b = new Blocks();
    const NW = W - 3.2, front = D - 1.8, H = 3.4;
    // Nave
    b.add(0, 0, 0, NW, H, front, WHITE);
    b.add(-0.15, H, -0.15, NW + 0.3, 0.3, front + 0.3, CONCRETE);
    b.add(0.3, H + 0.3, 0.3, NW - 0.6, 0.25, front - 0.6, shadeC(WHITE, -0.05));
    // Pórtico de madera: vigas con arcos entre pilares
    const pz = D - 0.25, posts = [0.2, NW / 3, (2 * NW) / 3, NW - 0.45];
    for (const x of posts) b.add(x, 0, pz - 0.25, 0.25, 2.7, 0.25, WOOD);
    b.add(0, 2.7, front, NW, 0.25, 1.8, WOOD_D);
    b.add(-0.1, 2.95, front - 0.1, NW + 0.2, 0.3, 2, WHITE);
    for (let i = 0; i < posts.length - 1; i++) {
      const a = posts[i] + 0.25, z = posts[i + 1], span = z - a;
      for (let k = 0; k < 6; k++) {
        const t = k / 6, drop = Math.round(Math.pow(Math.abs(t - 0.5) * 2, 2) * 4) * 0.125;
        b.add(a + t * span, 2.7 - drop - 0.125, pz - 0.25, span / 6, drop + 0.125, 0.25, WOOD);
      }
    }
    // Puerta, imágenes y faroles
    const mx = NW / 2;
    b.add(mx - 0.8, 0, front - 0.05, 1.6, 2.2, 0.12, WOOD_D);
    b.add(mx - 0.05, 0, front + 0.05, 0.1, 2.2, 0.06, '#5a3418', { noLine: true });
    for (const x of [mx - 2.6, mx + 1.9]) {
      b.add(x, 1.0, front, 0.7, 0.9, 0.08, '#c8a030', { noLine: true });
      b.add(x + 0.1, 1.1, front + 0.05, 0.5, 0.7, 0.06, x < mx ? '#3a6ac8' : '#c83a4a', { noLine: true });
    }
    for (const x of [mx - 1.3, mx + 1.1]) b.add(x, 1.8, front + 0.05, 0.2, 0.3, 0.12, '#ffd98a', { glow: true, noLine: true });
    // Macetas con flores
    for (const x of [0.6, 1.6, NW - 2, NW - 1]) {
      b.add(x, 0, D - 0.9, 0.45, 0.4, 0.45, '#f4f0e8');
      b.add(x + 0.05, 0.4, D - 0.85, 0.35, 0.25, 0.35, LEAF);
      b.add(x + 0.15, 0.62, D - 0.75, 0.15, 0.12, 0.15, '#e8323c', { noLine: true });
    }
    // Campanario de piedra oscura con la cruz calada
    const tx = W - 2.2, tz = 0.6, tw = 1.8, th = 7.5;
    const stone = ['#3a3a40', '#44444c', '#34343a'];
    for (let y = 0; y < th; y += 0.5) for (let z = 0; z < tw; z += 0.6) b.add(tx, y, tz + z, tw, 0.5, 0.6, stone[Math.floor(y * 2 + z * 3) % 3]);
    const cx = tx + tw / 2, cz = tz + tw;
    b.add(cx - 0.12, th - 3.2, cz, 0.24, 2.4, 0.05, '#fff2c8', { glow: true, noLine: true });
    b.add(cx - 0.6, th - 1.9, cz, 1.2, 0.24, 0.05, '#fff2c8', { glow: true, noLine: true });
    b.add(cx - 0.25, th - 2.6, cz - 0.3, 0.5, 0.4, 0.3, '#c8a030');
    return { blocks: b };
  },

  /** Muro alto de sillar con enredaderas que trepan (corre de norte a sur; las plantas miran al este). */
  muro: (s) => {
    const L = s.d ?? 10, H = s.h ?? 4.5;
    const b = new Blocks();
    b.add(0.2, 0, 0, 0.6, H, L, SILLAR);
    for (let z = 2; z < L; z += 2) b.add(0.79, 0, z, 0.03, H, 0.04, SILLAR_D, { noLine: true });
    for (let z = 0.6; z < L - 0.3; z += 1.6) {
      const top = 2.2 + ((z * 37) % 10) / 5;
      for (let y = 0.2; y < top; y += 0.25) {
        const wob = Math.round(Math.sin(y * 3 + z) * 1.5) * 0.08;
        b.add(0.8, y, z + wob, 0.12, 0.25, 0.15, y % 0.75 < 0.25 ? LEAF_D : LEAF, { noLine: true });
        if ((Math.floor(y * 4) + Math.floor(z)) % 3 === 0) b.add(0.82, y, z + wob + (y % 0.5 < 0.25 ? 0.15 : -0.2), 0.12, 0.2, 0.2, LEAF, { noLine: true });
      }
      b.add(0.82, 0, z - 0.1, 0.12, 0.12, 0.35, '#ffd98a', { glow: true, noLine: true });
    }
    return { blocks: b };
  },

  /** Muro bajo de sillar con «UNIVERSIDAD LA SALLE» en letras de bronce y luces al pie (mira al sur). */
  letrero: (s) => {
    const W = s.w ?? 12;
    const b = new Blocks();
    b.add(0, 0, 0.2, W, 1.7, 0.7, SILLAR);
    b.add(-0.05, 1.7, 0.15, W + 0.1, 0.12, 0.8, SILLAR_D);
    const bronze = '#4a3826';
    const px1 = 0.06, px2 = 0.13;
    blockText(b, 'UNIVERSIDAD', W / 2 - textWidth('UNIVERSIDAD', px1) / 2, 1.2, 0.9, px1, bronze);
    blockText(b, 'LA SALLE', W / 2 - textWidth('LA SALLE', px2) / 2, 0.35, 0.9, px2, bronze);
    for (let x = 0.8; x < W - 0.5; x += 1.6) b.add(x, 0, 0.95, 0.25, 0.08, 0.15, '#ffc870', { glow: true, noLine: true });
    return { blocks: b };
  },

  // ----- Bagdad, siglo IX -----

  /**
   * Sala con cúpulas (la Casa de la Sabiduría): muro de adobe con arcos apuntados hacia el sur, friso de azulejos
   * y `h` cúpulas turquesa (por defecto, una cada 5 casillas) con remate dorado.
   */
  cupulas: (s) => {
    const W = s.w ?? 15, D = s.d ?? 4, H = 3.2;
    const b = new Blocks();
    b.add(0, 0, 0, W, H, D - 0.6, ADOBE);
    // Arcos apuntados (huecos oscuros con borde claro) y friso de azulejos
    for (let x = 1; x < W - 1.2; x += 2) {
      b.add(x, 0, D - 0.7, 1.2, 1.9, 0.15, '#3a2a20', { noLine: true });
      for (let k = 0; k < 3; k++) b.add(x + 0.15 * (k + 1), 1.9 + k * 0.15, D - 0.7, 1.2 - 0.3 * (k + 1), 0.15, 0.15, '#3a2a20', { noLine: true });
      b.add(x - 0.15, 0, D - 0.75, 0.15, 2.3, 0.2, ADOBE_L);
    }
    b.add(-0.1, H - 0.5, -0.1, W + 0.2, 0.3, D - 0.4, TILE_BLUE);
    for (let x = 0; x < W; x += 0.5) b.add(x, H - 0.5, D - 0.52, 0.25, 0.3, 0.05, '#e8e0c8', { noLine: true });
    b.add(-0.15, H - 0.2, -0.15, W + 0.3, 0.25, D - 0.3, ADOBE_L);
    // Cúpulas: discos que se achican (en bloques), con tambor y remate
    const n = s.h ?? Math.max(1, Math.round(W / 5));
    for (let i = 0; i < n; i++) {
      const cx = (W / n) * (i + 0.5), cz = (D - 0.6) / 2, R = Math.min(1.6, (D - 0.6) / 2, W / n / 2 - 0.1);
      b.add(cx - R, H, cz - R, R * 2, 0.4, R * 2, ADOBE_L);
      for (let k = 0; k < 7; k++) {
        const r = R * Math.cos((k / 7) * (Math.PI / 2));
        b.add(cx - r, H + 0.4 + k * 0.25, cz - r, r * 2, 0.25, r * 2, k % 2 ? TILE_BLUE : shadeC(TILE_BLUE, 0.06));
      }
      b.add(cx - 0.06, H + 2.2, cz - 0.06, 0.12, 0.5, 0.12, GOLD);
      b.add(cx - 0.15, H + 2.5, cz - 0.15, 0.3, 0.2, 0.3, GOLD, { glow: true });
    }
    return { blocks: b };
  },

  /**
   * Casa de granja de piedra (Woolsthorpe, siglo XVII): dos pisos de piedra caliza, techo de pizarra a dos aguas
   * (la cumbrera corre de este a oeste), chimeneas en los extremos, ventanas de cuarterones y la puerta al sur.
   */
  granja: (s) => {
    const W = s.w ?? 9, D = s.d ?? 5, H = 3.6;
    const b = new Blocks();
    const STONE = ['#c8b898', '#bcac8c', '#d0c0a0'], SLATE = '#4a4a52', FRAME = '#e8e0d0';
    for (let y = 0; y < H; y += 0.45) b.add(0, y, 0, W, 0.45, D, STONE[Math.floor(y / 0.45) % 3]);
    // Cornisa entre pisos
    b.add(-0.08, 1.75, -0.08, W + 0.16, 0.15, D + 0.16, shadeC(STONE[0], -0.08));
    // Techo a dos aguas: capas que se angostan hacia la cumbrera
    const steps = 6;
    for (let k = 0; k < steps; k++) {
      const inset = (D / 2 / steps) * k;
      b.add(-0.25, H + k * 0.35, inset - 0.25, W + 0.5, 0.35, D - inset * 2 + 0.5, k % 2 ? SLATE : shadeC(SLATE, 0.05));
    }
    // Hastiales de piedra en los extremos (triángulos escalonados) y chimeneas
    for (const x of [0, W - 0.5]) {
      for (let k = 0; k < steps; k++) { const inset = (D / 2 / steps) * k; b.add(x, H + k * 0.35, inset, 0.5, 0.35, D - inset * 2, STONE[k % 3]); }
      b.add(x - 0.1, H, D / 2 - 0.45, 0.7, steps * 0.35 + 0.9, 0.9, STONE[1]);
      b.add(x - 0.15, H + steps * 0.35 + 0.9, D / 2 - 0.5, 0.8, 0.15, 1, shadeC(STONE[1], -0.1));
    }
    // Ventanas (dos filas) con marco claro y cuarterones
    for (const y of [0.6, 2.3]) for (let x = 0.9; x < W - 1; x += 1.7) {
      if (y < 1 && Math.abs(x + 0.4 - W / 2) < 0.9) continue;
      b.add(x - 0.08, y - 0.08, D - 0.02, 0.96, 1.06, 0.06, FRAME, { noLine: true });
      b.add(x, y, D + 0.02, 0.8, 0.9, 0.05, GLASS, { noLine: true });
      b.add(x + 0.37, y, D + 0.05, 0.06, 0.9, 0.04, FRAME, { noLine: true });
      b.add(x, y + 0.42, D + 0.05, 0.8, 0.06, 0.04, FRAME, { noLine: true });
    }
    // Puerta de madera al centro, con dintel de piedra
    b.add(W / 2 - 0.55, 0, D - 0.02, 1.1, 1.7, 0.08, WOOD_D);
    b.add(W / 2 - 0.7, 1.7, D - 0.05, 1.4, 0.2, 0.12, shadeC(STONE[0], -0.1));
    b.add(W / 2 + 0.3, 0.8, D + 0.06, 0.1, 0.1, 0.06, GOLD, { noLine: true });
    return { blocks: b };
  },

  /** Granero de tablas oscuras con techo a dos aguas y un portón grande al sur (con heno asomando). */
  granero: (s) => {
    const W = s.w ?? 5, D = s.d ?? 4, H = 2.6;
    const b = new Blocks();
    const PLANK = ['#7a4a30', '#6a3e28', '#84523a'];
    for (let x = 0; x < W; x += 0.5) b.add(x, 0, 0, 0.5, H, D, PLANK[Math.round(x * 2) % 3]);
    const steps = 5;
    for (let k = 0; k < steps; k++) {
      const inset = (D / 2 / steps) * k;
      b.add(-0.2, H + k * 0.3, inset - 0.2, W + 0.4, 0.3, D - inset * 2 + 0.4, k % 2 ? '#5a4a3a' : '#66544a');
      for (const x of [0, W - 0.4]) b.add(x, H + k * 0.3, inset, 0.4, 0.3, D - inset * 2, PLANK[k % 3]);
    }
    // Portón con la cruz de refuerzo
    const dx = W / 2 - 1;
    b.add(dx, 0, D - 0.02, 2, 2, 0.08, '#4a2e1c');
    b.add(dx, 0.95, D + 0.05, 2, 0.12, 0.05, '#c8b898', { noLine: true });
    for (let k = 0; k < 8; k++) b.add(dx + k * 0.25, k * 0.25, D + 0.06, 0.25, 0.12, 0.04, '#c8b898', { noLine: true });
    // Ventanuco del pajar con heno
    b.add(W / 2 - 0.4, H - 0.1, D - 0.02, 0.8, 0.6, 0.08, '#2a1a10');
    b.add(W / 2 - 0.35, H - 0.1, D + 0.02, 0.7, 0.25, 0.12, '#e8c870', { noLine: true });
    // Fardos de heno al costado
    for (const [x, y] of [[W + 0.1, 0], [W + 0.1, 0.5], [W + 0.6, 0]] as const) b.add(x, y, D - 1.2, 0.5, 0.5, 0.9, '#d8b860');
    return { blocks: b };
  },

  /**
   * El cobertizo de los Curie (París, 1898): un galpón de tablas en el patio de la escuela, con el techo de vidrio
   * (en invierno hacía frío y en verano un calor de invernadero), una estufa de hierro con su tubo, ventanas con un
   * vidrio roto y la puerta al sur. Adentro, por las rendijas, se ve un brillo verde.
   */
  cobertizo: (s) => {
    const W = s.w ?? 10, D = s.d ?? 6, H = 2.8;
    const b = new Blocks();
    const PLANK = ['#8a7058', '#7a6450', '#94785e'];
    for (let x = 0; x < W; x += 0.5) b.add(x, 0, 0, 0.5, H, D, PLANK[Math.round(x * 2) % 3]);
    // Zócalo de ladrillo
    b.add(-0.05, 0, -0.05, W + 0.1, 0.4, D + 0.1, '#8a4a3a');
    // Techo a dos aguas de vidrio con montantes de hierro (la cumbrera corre de este a oeste)
    const steps = 4;
    for (let k = 0; k < steps; k++) {
      const inset = (D / 2 / steps) * k;
      b.add(-0.2, H + k * 0.3, inset - 0.2, W + 0.4, 0.3, D - inset * 2 + 0.4, '#a8c8d0', { glass: true });
      for (let x = 0; x <= W; x += 1.25) b.add(x - 0.05, H + k * 0.3 + 0.28, inset - 0.2, 0.1, 0.06, D - inset * 2 + 0.4, '#3a3a40', { noLine: true });
      for (const x of [0, W - 0.3]) b.add(x, H + k * 0.3, inset, 0.3, 0.3, D - inset * 2, PLANK[k % 3]);
    }
    // Estufa: el tubo sale por el techo
    b.add(W - 2.2, H, D / 2 - 0.2, 0.4, 2.2, 0.4, '#2a2a2e');
    b.add(W - 2.3, H + 2.2, D / 2 - 0.3, 0.6, 0.15, 0.6, '#2a2a2e');
    // Ventanas al sur (una con el vidrio roto) y el brillo de adentro
    for (const [x, broken] of [[1, false], [W - 2.4, true]] as const) {
      b.add(x - 0.08, 1, D - 0.02, 1.56, 1.16, 0.06, '#e8e0d0', { noLine: true });
      b.add(x, 1.08, D + 0.02, 1.4, 1, 0.05, broken ? '#2a3a2a' : '#5aa878', { noLine: true });
      if (broken) b.add(x + 0.2, 1.3, D + 0.04, 0.5, 0.5, 0.04, '#9affb0', { glow: true, noLine: true });
      b.add(x + 0.67, 1.08, D + 0.05, 0.06, 1, 0.04, '#e8e0d0', { noLine: true });
    }
    // Puerta doble al centro
    b.add(W / 2 - 0.7, 0, D - 0.02, 1.4, 2, 0.08, '#5a3e2a');
    b.add(W / 2 - 0.03, 0, D + 0.05, 0.06, 2, 0.04, '#3a2a1a', { noLine: true });
    b.add(W / 2 - 0.6, 1.94, D + 0.03, 1.2, 0.1, 0.05, '#9affb0', { glow: true, noLine: true });
    // Un letrero clavado
    b.add(W / 2 - 1, 2.25, D + 0.02, 2, 0.4, 0.06, '#e8dcc0');
    b.add(W / 2 - 0.8, 2.37, D + 0.07, 1.6, 0.12, 0.02, '#3a2a20', { noLine: true });
    return { blocks: b };
  },

  /**
   * El HMS Beagle, anclado: casco negro con una franja blanca, cubierta de madera, tres mástiles con las velas
   * recogidas en las vergas, el bauprés adelante (al este) y la bandera en la popa. Va sobre el agua.
   */
  beagle: (s) => {
    const W = s.w ?? 9, D = s.d ?? 3;
    const b = new Blocks();
    const HULL = '#22201e', DECK = '#b08a5a', SAIL = '#ece4d0', MAST = '#6a4a2a';
    // Casco: capas que se angostan hacia abajo y hacia la proa
    for (let k = 0; k < 4; k++) {
      const inX = k * 0.35, inZ = k * 0.25;
      b.add(inX * 0.5, 1 - k * 0.3, inZ, W - inX * 2, 0.3, D - inZ * 2, HULL);
    }
    b.add(W - 0.2, 0.55, D / 2 - 0.5, 0.8, 0.5, 1, HULL);
    b.add(W + 0.5, 0.75, D / 2 - 0.25, 0.4, 0.3, 0.5, HULL);
    // Franja blanca con las portañolas de los cañones
    b.add(-0.02, 0.95, -0.02, W + 0.04, 0.18, D + 0.04, '#e8e4dc');
    for (let x = 1; x < W - 1; x += 1.2) for (const z of [-0.04, D - 0.02]) b.add(x, 0.97, z, 0.3, 0.14, 0.06, '#22201e', { noLine: true });
    // Cubierta y borda
    b.add(0.1, 1.15, 0.1, W - 0.2, 0.05, D - 0.2, DECK);
    b.add(0, 1.15, 0, W, 0.25, 0.1, HULL); b.add(0, 1.15, D - 0.1, W, 0.25, 0.1, HULL);
    // Popa más alta (la cámara del capitán) con ventanas
    b.add(0, 1.15, 0, 1.6, 0.5, D, HULL);
    for (let z = 0.4; z < D - 0.4; z += 0.7) b.add(-0.03, 1.3, z, 0.05, 0.2, 0.35, '#ffe6a0', { glow: true, noLine: true });
    // Bauprés
    b.add(W, 1.25, D / 2 - 0.06, 2.2, 0.12, 0.12, MAST);
    // Mástiles con vergas y velas recogidas
    for (const [x, h] of [[2.3, 4.2], [4.8, 5], [7.2, 4.4]] as const) {
      b.add(x, 1.15, D / 2 - 0.1, 0.2, h, 0.2, MAST);
      for (const y of [2.2, 3.4, h + 0.6]) if (y < h + 1.1) {
        const half = y > 4 ? 0.8 : 1.2;
        b.add(x + 0.05, y, D / 2 - half, 0.1, 0.1, half * 2, MAST);
        b.add(x - 0.05, y - 0.22, D / 2 - half + 0.1, 0.3, 0.22, half * 2 - 0.2, SAIL);
      }
      b.add(x - 0.05, 1.15 + h, D / 2 - 0.15, 0.3, 0.12, 0.3, MAST);
    }
    // Bandera roja en la popa
    b.add(0.2, 1.65, D / 2 - 0.03, 0.06, 1.2, 0.06, MAST);
    b.add(-0.6, 2.4, D / 2 - 0.02, 0.8, 0.45, 0.04, '#b83a32', { noLine: true });
    b.add(-0.6, 2.62, D / 2 - 0.01, 0.35, 0.23, 0.04, '#2a3a7a', { noLine: true });
    return { blocks: b };
  },

  /**
   * El laboratorio de Tesla en Colorado Springs (1899): un galpón de tablas en la pradera, con techo a dos aguas. Del
   * centro del techo sube una torre de vigas de madera en pirámide y, encima, un mástil con una bola de cobre (por ahí
   * salían los rayos artificiales). En la puerta, el cartel que puso Tesla: «Prohibido pasar: gran peligro».
   */
  lab_tesla: (s) => {
    const W = s.w ?? 10, D = s.d ?? 8, H = 3.2;
    const b = new Blocks();
    const PLANK = ['#8a7a64', '#7a6a56', '#968670'], BEAM = '#6a5238';
    for (let x = 0; x < W; x += 0.5) b.add(x, 0, 0, 0.5, H, D, PLANK[Math.round(x * 2) % 3]);
    b.add(-0.05, 0, -0.05, W + 0.1, 0.3, D + 0.1, '#5a4a3a');
    // Techo a dos aguas (la cumbrera corre de este a oeste)
    for (let k = 0; k < 5; k++) {
      const inset = (D / 2 / 5) * k;
      b.add(-0.3, H + k * 0.32, inset - 0.3, W + 0.6, 0.32, D - inset * 2 + 0.6, k % 2 ? '#4a3e34' : '#54463a');
    }
    // Torre de vigas en pirámide sobre el centro del techo
    const cx = W / 2, cz = D / 2, y0 = H + 1.4, steps = 22;
    for (let t = 0; t <= steps; t++) {
      const y = y0 + t * 0.26, half = 2.2 - (t / steps) * 1.75;
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.add(cx + sx * half - 0.08, y, cz + sz * half - 0.08, 0.16, 0.27, 0.16, BEAM, { noLine: true });
      if (t % 5 === 0) {
        b.add(cx - half, y, cz - half - 0.06, half * 2, 0.12, 0.12, BEAM, { noLine: true });
        b.add(cx - half, y, cz + half - 0.06, half * 2, 0.12, 0.12, BEAM, { noLine: true });
        b.add(cx - half - 0.06, y, cz - half, 0.12, 0.12, half * 2, BEAM, { noLine: true });
        b.add(cx + half - 0.06, y, cz - half, 0.12, 0.12, half * 2, BEAM, { noLine: true });
      }
    }
    // Mástil y la bola de cobre
    const top = y0 + steps * 0.26;
    b.add(cx - 0.09, top, cz - 0.09, 0.18, 6.5, 0.18, '#5a4a3a');
    const by = top + 6.9;
    for (const [r, dy] of [[0.35, -0.42], [0.6, -0.22], [0.68, 0], [0.6, 0.22], [0.35, 0.42]] as const) b.add(cx - r, by + dy - 0.11, cz - r, r * 2, 0.22, r * 2, '#c8783a');
    // Chispas alrededor de la bola
    for (const [dx, dy, dz] of [[1, 0.3, 0.2], [-0.9, -0.2, 0.6], [0.3, 0.5, -1], [-0.4, 0.8, -0.5]] as const) b.add(cx + dx, by + dy, cz + dz, 0.12, 0.12, 0.12, '#bfe8ff', { glow: true, noLine: true });
    // Ventanas a los costados y el portón al sur
    for (let x = 1; x < W - 1; x += 2.4) b.add(x, 1.2, D - 0.02, 1, 0.9, 0.06, '#2a3440', { noLine: true });
    for (let z = 1.2; z < D - 1; z += 2.4) for (const x of [-0.02, W - 0.04]) b.add(x, 1.2, z, 0.06, 0.9, 1, '#2a3440', { noLine: true });
    b.add(W / 2 - 1.1, 0, D - 0.02, 2.2, 2.4, 0.08, '#4a3a2a');
    b.add(W / 2 - 0.03, 0, D + 0.05, 0.06, 2.4, 0.04, '#2a1a10', { noLine: true });
    b.add(W / 2 - 1, 2.38, D + 0.03, 2, 0.1, 0.05, '#bfe8ff', { glow: true, noLine: true });
    // Cartel de peligro
    b.add(W / 2 - 1.2, 2.6, D + 0.02, 2.4, 0.5, 0.06, '#e8dcc0');
    b.add(W / 2 - 1, 2.76, D + 0.07, 2, 0.16, 0.02, '#a82a2a', { noLine: true });
    return { blocks: b };
  },

  /** Poste de luz de madera, con su travesaño y los aisladores de vidrio verde (la línea de la compañía eléctrica). */
  poste: () => {
    const b = new Blocks();
    b.add(0.4, 0, 0.4, 0.2, 4.2, 0.2, '#6a4a2a');
    b.add(-0.3, 3.7, 0.44, 1.6, 0.14, 0.12, '#6a4a2a');
    for (const x of [-0.2, 0.2, 0.7, 1.1]) b.add(x, 3.84, 0.44, 0.1, 0.16, 0.1, '#5ab88a', { glass: true });
    return { blocks: b };
  },

  /**
   * La bobina gigante (el «transmisor amplificador») en el centro del laboratorio: la primaria ancha en el piso,
   * la secundaria alta de cobre y el toroide arriba, del que saltan rayos.
   */
  bobina_gigante: (s) => {
    const W = s.w ?? 3;
    const b = new Blocks();
    const c = W / 2;
    const oct = (r: number, y: number, h: number, color: string, opts?: { glow?: boolean; noLine?: boolean }) => {
      b.add(c - r, y, c - r * 0.42, r * 2, h, r * 0.84, color, opts);
      b.add(c - r * 0.42, y, c - r, r * 0.84, h, r * 2, color, opts);
      b.add(c - r * 0.71, y, c - r * 0.71, r * 1.42, h, r * 1.42, color, opts);
    };
    oct(c, 0, 0.2, '#5a4030');
    for (const y of [0.25, 0.55]) oct(c - 0.05, y, 0.1, '#e8a050', { noLine: true });
    for (let y = 0.2; y < 3.6; y += 0.2) oct(0.45, y, 0.2, Math.round(y * 5) % 2 ? '#c8783a' : '#e09850', { noLine: true });
    oct(c * 0.85, 3.6, 0.4, '#c8c8d0');
    for (const [dx, dz] of [[1.5, 0.2], [-1.3, 0.9], [0.4, -1.6], [-0.8, -1.1]] as const) {
      let x = c + dx * 0.8, y = 3.8, z = c + dz * 0.8;
      for (let i = 0; i < 4; i++) { x += dx * 0.25; z += dz * 0.25; y += (i % 2 ? 0.15 : -0.1); b.add(x, y, z, 0.12, 0.12, 0.12, '#bfe8ff', { glow: true, noLine: true }); }
    }
    return { blocks: b };
  },

  /**
   * Casa de un pueblo del Oeste (Colorado, 1899): de tablas pintadas, techo a dos aguas escondido detrás de una
   * fachada falsa más alta (para que parezca más grande desde la calle), un alero sobre la vereda con postes, puerta,
   * ventanas y un letrero. Mira al sur.
   */
  casa_oeste: (s) => {
    const W = s.w ?? 2, D = s.d ?? 4, H = 2.4;
    const b = new Blocks();
    const wall = s.color ?? '#b89a72', trim = '#f0e8d8', dark = '#3a2a1e';
    b.add(0, 0, 0, W, H, D - 0.6, wall);
    // Techo a dos aguas (cumbrera de norte a sur)
    for (let k = 0; k < 4; k++) { const inset = (W / 2 / 4) * k; b.add(inset - 0.1, H + k * 0.25, -0.1, W - inset * 2 + 0.2, 0.25, D - 0.5, '#5a4a3a'); }
    // Fachada falsa al frente, más alta, con cornisa
    b.add(-0.05, 0, D - 0.7, W + 0.1, H + 1.3, 0.15, wall);
    b.add(-0.12, H + 1.3, D - 0.75, W + 0.24, 0.14, 0.25, trim);
    b.add(0.15, H + 0.55, D - 0.56, W - 0.3, 0.45, 0.04, '#e8dcc0', { noLine: true });
    b.add(0.3, H + 0.7, D - 0.53, W - 0.6, 0.12, 0.02, dark, { noLine: true });
    // Puerta y ventana
    b.add(W * 0.2, 0, D - 0.57, 0.6, 1.5, 0.04, dark, { noLine: true });
    b.add(W * 0.2 + 0.85, 0.7, D - 0.57, 0.6, 0.7, 0.04, '#ffe6a0', { glow: true, noLine: true });
    // Alero sobre la vereda con dos postes y la vereda de tablas
    b.add(-0.05, 1.9, D - 0.6, W + 0.1, 0.1, 0.65, '#6a5238');
    for (const x of [0.05, W - 0.15]) b.add(x, 0, D - 0.05, 0.1, 1.9, 0.1, '#6a5238');
    b.add(0, 0, D - 0.55, W, 0.08, 0.6, '#8a6a4a');
    return { blocks: b };
  },

  /**
   * Edificio de París (fines del siglo XIX, estilo Haussmann): piedra color crema, planta baja con tiendas, ventanas
   * altas en todos los lados, balcones corridos de hierro en el 2.º y el último piso, cornisa y techo mansarda de
   * pizarra gris azulada con buhardillas y chimeneas. Decorado por los cuatro lados (sirve en cualquier manzana).
   */
  edificio_paris: (s) => {
    const W = s.w ?? 4, D = s.d ?? 4, F = 4, FH = 0.85, H = 0.9 + F * FH;
    const b = new Blocks();
    const STONE = s.color ?? '#e8dcc0', STONE_D = '#d4c6a4', SLATE = '#5a6474', IRON = '#2a2e34';
    b.add(0, 0, 0, W, H, D, STONE);
    b.add(-0.04, 0, -0.04, W + 0.08, 0.9, D + 0.08, STONE_D);
    // Por cada lado: tiendas abajo, ventanas por piso y balcones
    const sides: [number, number, number, number][] = [[0, D, 1, W], [0, 0, 1, W], [0, 0, 0, D], [W, 0, 0, D]];
    sides.forEach(([x0, z0, ux, L], k) => {
      const out = k === 0 ? 0.03 : k === 1 ? -0.07 : k === 2 ? -0.07 : 0.03;
      const at = (u: number, y: number, w: number, h: number, c: string, opts?: { glow?: boolean; noLine?: boolean }) =>
        ux ? b.add(x0 + u, y, z0 + out, w, h, 0.04, c, opts) : b.add(x0 + out, y, z0 + u, 0.04, h, w, c, opts);
      for (let u = 0.35; u + 0.5 <= L - 0.2; u += 0.9) {
        at(u, 0.1, 0.55, 0.65, u % 1.8 < 0.9 ? '#3a4a5a' : '#ffe6a0', { glow: u % 1.8 >= 0.9, noLine: true });
        for (let f = 0; f < F; f++) at(u + 0.08, 0.9 + f * FH + 0.15, 0.4, 0.55, '#2a3440', { noLine: true });
      }
      for (const f of [1, F - 1]) at(0.05, 0.9 + f * FH + 0.12, L - 0.1, 0.1, IRON, { noLine: true });
      for (const f of [1, F - 1]) for (let u = 0.1; u < L - 0.1; u += 0.15) at(u, 0.9 + f * FH + 0.02, 0.03, 0.12, IRON, { noLine: true });
    });
    // Cornisa
    b.add(-0.12, H, -0.12, W + 0.24, 0.12, D + 0.24, '#f0e8d4');
    // Mansarda de pizarra con buhardillas
    for (let k = 0; k < 3; k++) { const i = 0.15 + k * 0.28; b.add(i, H + 0.12 + k * 0.3, i, W - i * 2, 0.3, D - i * 2, k % 2 ? SLATE : '#646e80'); }
    for (let u = 0.5; u < W - 0.6; u += 1.1) for (const z of [0.05, D - 0.45]) { b.add(u, H + 0.15, z, 0.45, 0.5, 0.4, STONE); b.add(u + 0.1, H + 0.2, z < 1 ? z - 0.02 : z + 0.39, 0.25, 0.32, 0.04, '#2a3440', { noLine: true }); }
    // Chimeneas con sus macetas de barro
    for (const [x, z] of [[0.6, D / 2 - 0.2], [W - 0.9, D / 2 - 0.2]] as const) { b.add(x, H + 0.6, z, 0.35, 0.8, 0.4, '#c8b8a0'); for (let k = 0; k < 2; k++) b.add(x + 0.04 + k * 0.15, H + 1.4, z + 0.12, 0.1, 0.15, 0.12, '#c8683a'); }
    return { blocks: b };
  },

  /**
   * Casa del casco antiguo de Berna: arenisca gris verdosa, la planta baja con arcadas (las «Lauben», que hacen de
   * vereda techada), tres pisos con ventanas y postigos, y un techo empinado de tejas rojizas. Mira al sur (`rot`).
   */
  casa_berna: (s) => {
    // Cada casa con su altura (las de una misma calle no son iguales)
    const W = s.w ?? 4, D = s.d ?? 4, H = 2.9 + ((Math.floor(s.x / 2) * 3 + s.z) % 4) * 0.3;
    const b = new Blocks();
    const STONE = s.color ?? '#b8b498', STONE_D = '#9a967c';
    b.add(0, 0, 0, W, H, D - 1, STONE);
    // Piso de arriba que avanza sobre la arcada y los pilares
    b.add(0, 1.3, D - 1, W, H - 1.3, 1, STONE);
    for (let x = 0; x <= W - 0.4; x += 1.2) b.add(x, 0, D - 0.4, 0.4, 1.3, 0.4, STONE_D);
    b.add(0, 1.1, D - 0.35, W, 0.2, 0.35, STONE_D);
    for (let x = 0.5; x < W - 0.5; x += 1.2) b.add(x, 0, D - 1.02, 0.7, 1.0, 0.04, '#5a4030', { noLine: true });
    // Ventanas con postigos verdes y rojos, dos pisos
    for (const y of [1.6, 2.5]) for (let x = 0.3; x < W - 0.5; x += 1) {
      b.add(x + 0.1, y, D + 0.01, 0.4, 0.55, 0.04, '#2a3440', { noLine: true });
      b.add(x - 0.05, y, D + 0.01, 0.13, 0.55, 0.05, (x * 10) % 2 ? '#3a7a4a' : '#a83a32', { noLine: true });
      b.add(x + 0.52, y, D + 0.01, 0.13, 0.55, 0.05, (x * 10) % 2 ? '#3a7a4a' : '#a83a32', { noLine: true });
    }
    // Atrás: ventanas en todos los pisos (dan a los jardines) y una pared medianera marcada a cada lado
    for (const y of [0.5, 1.6, 2.5]) for (let x = 0.4; x < W - 0.5; x += 1.1) b.add(x, y, -0.03, 0.4, 0.55, 0.04, '#2a3440', { noLine: true });
    for (const x of [-0.04, W - 0.08]) b.add(x, 0, -0.04, 0.12, H, D + 0.08, STONE_D, { noLine: true });
    // Techo empinado de tejas (cumbrera de este a oeste), con alero y una chimenea
    const ROOF = (Math.floor(s.x / 2) + s.z) % 2 ? ['#a8583a', '#98502e'] : ['#8a4a32', '#7a422c'];
    for (let k = 0; k < 5; k++) { const i = (D / 2 / 5) * k; b.add(-0.1, H + k * 0.38, i - 0.2, W + 0.2, 0.38, D - i * 2 + 0.4, ROOF[k % 2]); }
    b.add(W - 1, H + 0.8, D / 2 - 0.6, 0.4, 1.4, 0.4, '#9a8a78');
    b.add(W / 2 - 0.3, H + 0.4, D - 0.6, 0.6, 0.6, 0.5, '#98502e');
    b.add(W / 2 - 0.18, H + 0.5, D - 0.12, 0.36, 0.35, 0.04, '#2a3440', { noLine: true });
    return { blocks: b };
  },

  /**
   * La Torre del Reloj de Berna (Zytglogge): torre de piedra con un arco abajo, el gran reloj dorado y azul al frente,
   * el reloj astronómico debajo, y arriba un techo en punta con su campanario y una esfera dorada.
   */
  zytglogge: (s) => {
    const W = s.w ?? 3;
    const b = new Blocks();
    b.add(0, 0, 0, W, 8, W, '#c8b890');
    b.add(-0.05, 0, -0.05, W + 0.1, 0.4, W + 0.1, '#9a8a68');
    // Arco (se ve oscuro adentro) y franjas rojas y blancas de las esquinas
    b.add(W / 2 - 0.6, 0, W - 0.02, 1.2, 1.8, 0.06, '#2a2420', { noLine: true });
    for (const x of [-0.02, W - 0.12]) for (let y = 2; y < 8; y += 0.6) b.add(x, y, W - 0.12, 0.14, 0.3, 0.14, '#a83a32', { noLine: true });
    // Gran reloj
    b.add(W / 2 - 0.9, 5.2, W - 0.02, 1.8, 1.8, 0.06, '#2a3a7a');
    b.add(W / 2 - 0.75, 5.35, W + 0.02, 1.5, 1.5, 0.04, '#e8c040', { noLine: true });
    b.add(W / 2 - 0.55, 5.55, W + 0.05, 1.1, 1.1, 0.04, '#2a3a7a', { noLine: true });
    b.add(W / 2 - 0.04, 6.1, W + 0.08, 0.08, 0.45, 0.03, '#e8c040', { noLine: true });
    b.add(W / 2 - 0.04, 6.06, W + 0.08, 0.38, 0.08, 0.03, '#e8c040', { noLine: true });
    // Reloj astronómico, más chico, debajo
    b.add(W / 2 - 0.55, 2.4, W - 0.02, 1.1, 1.1, 0.06, '#1a1a2a');
    b.add(W / 2 - 0.4, 2.55, W + 0.02, 0.8, 0.8, 0.04, '#e8c040', { noLine: true });
    // Techo en punta con buhardilla de la campana y esfera dorada
    for (let k = 0; k < 6; k++) { const i = k * 0.22; b.add(-0.2 + i, 8 + k * 0.42, -0.2 + i, W + 0.4 - i * 2, 0.42, W + 0.4 - i * 2, k % 2 ? '#8a4a32' : '#7a422c'); }
    b.add(W / 2 - 0.3, 10.5, W / 2 - 0.3, 0.6, 1, 0.6, '#c8b890');
    b.add(W / 2 - 0.12, 11.5, W / 2 - 0.12, 0.24, 0.24, 0.24, '#e8c040', { glow: true });
    return { blocks: b };
  },

  /** Estación de tren de 1900: un galpón largo de piedra con ventanas en arco, un reloj al frente y el alero del andén. */
  estacion: (s) => {
    const W = s.w ?? 8, D = s.d ?? 3, H = 2.6;
    const b = new Blocks();
    b.add(0, 0, 0, W, H, D, '#d8c8a8');
    for (let x = 0.5; x < W - 0.6; x += 1.2) { b.add(x, 0.5, D + 0.01, 0.7, 1.4, 0.04, '#2a3440', { noLine: true }); b.add(x + 0.1, 1.9, D + 0.01, 0.5, 0.15, 0.04, '#2a3440', { noLine: true }); }
    for (let k = 0; k < 3; k++) { const i = (D / 2 / 3) * k; b.add(-0.1, H + k * 0.3, i - 0.1, W + 0.2, 0.3, D - i * 2 + 0.2, '#5a6474'); }
    // Reloj y alero del andén
    b.add(W / 2 - 0.4, H - 0.1, D + 0.02, 0.8, 0.8, 0.06, '#f8f4ea');
    b.add(W / 2 - 0.03, H + 0.3, D + 0.08, 0.06, 0.3, 0.02, '#1a1a1a', { noLine: true });
    b.add(-0.2, 2.0, D, W + 0.4, 0.1, 1.4, '#6a6a72');
    for (let x = 0.2; x < W; x += 2) b.add(x, 0, D + 1.2, 0.1, 2.0, 0.1, '#4a4a52');
    return { blocks: b };
  },

  /** Vías de tren (durmientes de madera y dos rieles) de oeste a este, con un tren detenido: locomotora y vagones. */
  vias: (s) => {
    const W = s.w ?? 10, D = s.d ?? 2;
    const b = new Blocks();
    for (let x = 0; x < W; x += 0.5) b.add(x + 0.1, 0, 0.2, 0.25, 0.06, D - 0.4, '#6a4a2a', { noLine: true });
    for (const z of [0.55, D - 0.65]) b.add(0, 0.06, z, W, 0.06, 0.1, '#8a8a92', { noLine: true });
    if (!s.color) return { blocks: b };
    // Tren detenido (si trae color): locomotora negra y roja, dos vagones verdes
    const c = s.color, y = 0.12, z = 0.25, d = D - 0.5;
    b.add(0.4, y, z, 2.2, 0.9, d, '#2a2a32'); b.add(0.4, y + 0.9, z, 0.9, 0.7, d, '#2a2a32'); b.add(0.3, y + 1.6, z - 0.05, 1.1, 0.08, d + 0.1, '#c23c3a');
    b.add(2.0, y + 0.9, z + d / 2 - 0.15, 0.3, 0.6, 0.3, '#2a2a32'); b.add(2.6, y, z + 0.1, 0.15, 0.5, d - 0.2, '#c23c3a');
    for (const x0 of [3.0, 5.6]) {
      b.add(x0, y, z, 2.4, 1.3, d, c);
      b.add(x0 - 0.05, y + 1.3, z - 0.05, 2.5, 0.12, d + 0.1, '#3a3a3a');
      for (let x = x0 + 0.25; x < x0 + 2.2; x += 0.55) for (const zz of [z - 0.02, z + d - 0.02]) b.add(x, y + 0.6, zz, 0.35, 0.4, 0.04, '#ffe6a0', { glow: true, noLine: true });
    }
    return { blocks: b };
  },

  /** La Oficina Federal de Patentes (Berna, 1905): edificio de piedra de tres pisos, ventanas ordenadas, escudo
   *  suizo (cruz blanca sobre rojo) sobre la puerta y un techo de cobre verde. */
  oficina_patentes: (s) => {
    const W = s.w ?? 6, D = s.d ?? 4, H = 3.6;
    const b = new Blocks();
    b.add(0, 0, 0, W, H, D, '#c8c0a8');
    b.add(-0.05, 0, -0.05, W + 0.1, 0.5, D + 0.1, '#9a927a');
    for (const y of [0.9, 1.9, 2.8]) for (let x = 0.4; x < W - 0.5; x += 0.9) b.add(x, y, D + 0.01, 0.45, 0.6, 0.04, '#2a3440', { noLine: true });
    b.add(W / 2 - 0.5, 0, D + 0.01, 1, 1.4, 0.06, '#5a4030');
    b.add(W / 2 - 0.3, 1.55, D + 0.02, 0.6, 0.6, 0.05, '#c23c3a');
    b.add(W / 2 - 0.2, 1.8, D + 0.06, 0.4, 0.1, 0.02, '#ffffff', { noLine: true });
    b.add(W / 2 - 0.05, 1.65, D + 0.06, 0.1, 0.4, 0.02, '#ffffff', { noLine: true });
    b.add(-0.15, H, -0.15, W + 0.3, 0.15, D + 0.3, '#e0d8c0');
    for (let k = 0; k < 3; k++) { const i = 0.2 + k * 0.35; b.add(i, H + 0.15 + k * 0.3, i, W - i * 2, 0.3, D - i * 2, '#5a9a88'); }
    return { blocks: b };
  },

  /**
   * Casa de Padua (1609): estuco de colores cálidos (ocre, rosa, siena), la planta baja con pórticos de arcos (en
   * Padua casi todas las calles tienen soportales), dos pisos con ventanas de marco blanco y postigos verdes, y un
   * techo bajo de tejas. Mira al sur (`rot`); cada casa con su altura.
   */
  casa_padua: (s) => {
    const W = s.w ?? 4, D = s.d ?? 4, H = 2.7 + ((Math.floor(s.x / 2) * 5 + s.z) % 3) * 0.35;
    const b = new Blocks();
    const WALL = s.color ?? '#e0b070', TRIM = '#f4ead8', DARK = '#3a2a24';
    b.add(0, 0, 0, W, H, D - 1, WALL);
    b.add(0, 1.3, D - 1, W, H - 1.3, 1, WALL);
    // Pórtico: pilares y arcos (el arco se ve como un hueco oscuro con punta redondeada)
    for (let x = 0; x <= W - 0.3; x += 1) b.add(x, 0, D - 0.3, 0.3, 1.3, 0.3, TRIM);
    for (let x = 0.3; x < W - 0.3; x += 1) { b.add(x + 0.1, 1.05, D - 0.02, 0.5, 0.12, 0.04, TRIM, { noLine: true }); b.add(x + 0.05, 1.17, D - 0.02, 0.6, 0.08, 0.04, TRIM, { noLine: true }); }
    for (let x = 0.4; x < W - 0.5; x += 1) b.add(x, 0, D - 1.02, 0.5, 0.9, 0.04, DARK, { noLine: true });
    // Ventanas con marco blanco y postigos verdes, dos pisos, también atrás
    for (const y of [1.6, 2.4]) for (let x = 0.35; x < W - 0.5; x += 1) for (const [z, out] of [[D + 0.01, 1], [-0.05, -1]] as const) {
      b.add(x + 0.05, y - 0.05, z, 0.5, 0.6, 0.04, TRIM, { noLine: true });
      b.add(x + 0.12, y, z + out * 0.01, 0.36, 0.5, 0.04, '#2a3440', { noLine: true });
      b.add(x - 0.08, y, z + out * 0.01, 0.12, 0.5, 0.05, '#3a6a4a', { noLine: true });
      b.add(x + 0.46, y, z + out * 0.01, 0.12, 0.5, 0.05, '#3a6a4a', { noLine: true });
    }
    // Cornisa y techo bajo de tejas, a cuatro aguas
    b.add(-0.1, H, -0.1, W + 0.2, 0.12, D + 0.2, TRIM);
    for (let k = 0; k < 3; k++) { const i = 0.15 + k * 0.4; b.add(i - 0.1, H + 0.12 + k * 0.22, i - 0.1, W - i * 2 + 0.2, 0.22, D - i * 2 + 0.2, k % 2 ? '#b8603a' : '#a8562e'); }
    b.add(W - 1.1, H + 0.3, 0.6, 0.35, 0.9, 0.35, '#c8a888');
    return { blocks: b };
  },

  /**
   * El Palazzo del Bo, la Universidad de Padua: un palacio de piedra clara con una galería de dos pisos al frente
   * (columnas y arcos), escudos en la fachada y la torre del reloj a un costado. Ahí enseñó Galileo 18 años.
   */
  universidad_bo: (s) => {
    const W = s.w ?? 10, D = s.d ?? 5, H = 4;
    const b = new Blocks();
    const STONE = '#e8dcc4', TRIM = '#fff8ea', DARK = '#3a3028';
    b.add(0, 0, 0, W, H, D - 1, STONE);
    // Galería de dos pisos al frente: columnas, arcos y el piso de arriba
    for (const y0 of [0, 1.9]) {
      for (let x = 0; x <= W - 0.25; x += 1.25) b.add(x, y0, D - 0.3, 0.25, 1.7, 0.25, TRIM);
      b.add(0, y0 + 1.7, D - 1, W, 0.2, 1, TRIM);
      for (let x = 0.35; x < W - 0.8; x += 1.25) b.add(x, y0, D - 1.02, 0.8, 1.5, 0.04, DARK, { noLine: true });
    }
    b.add(0, 3.8, D - 1, W, 0.2, 1, STONE);
    // Escudos y ventanas de arriba
    for (let x = 1; x < W - 1; x += 2) b.add(x, 3.2, -0.05, 0.6, 0.5, 0.04, '#a83a32', { noLine: true });
    b.add(-0.1, H, -0.1, W + 0.2, 0.15, D + 0.2, TRIM);
    for (let k = 0; k < 3; k++) { const i = 0.2 + k * 0.45; b.add(i, H + 0.15 + k * 0.25, i, W - i * 2, 0.25, D - i * 2, k % 2 ? '#b8603a' : '#a8562e'); }
    // Torre del reloj en la esquina
    b.add(W - 2, 0, 0, 2, 7.5, 2, STONE);
    b.add(W - 1.6, 5.6, 2.01, 1.2, 1.2, 0.05, '#f8f4ea');
    b.add(W - 1.05, 6.15, 2.06, 0.1, 0.5, 0.02, DARK, { noLine: true });
    b.add(W - 1.05, 6.15, 2.06, 0.4, 0.1, 0.02, DARK, { noLine: true });
    for (let x = W - 1.8; x < W - 0.2; x += 0.5) b.add(x, 7.5, -0.1, 0.3, 0.4, 2.2, TRIM);
    b.add(W - 2.1, 7.9, -0.1, 2.2, 0.15, 2.2, TRIM);
    b.add(W - 1.4, 8.05, 0.6, 0.8, 0.8, 0.8, '#a8562e');
    return { blocks: b };
  },

  /**
   * La casa de Galileo en Padua (Borgo dei Vignali): casa de estuco ocre de dos pisos con su huerto, el taller de
   * lentes en la planta baja (ventana iluminada) y arriba la «altana», una terraza de madera sobre el techo, con
   * baranda, desde donde miraba el cielo de noche. Un telescopio chico apunta hacia arriba.
   */
  casa_galileo: (s) => {
    const W = s.w ?? 5, D = s.d ?? 4, H = 3;
    const b = new Blocks();
    const WALL = '#e8b878', TRIM = '#f4ead8', WOOD = '#8a5a32';
    b.add(0, 0, 0, W, H, D, WALL);
    b.add(W / 2 - 0.45, 0, D + 0.01, 0.9, 1.4, 0.06, '#5a3a24');
    b.add(0.5, 0.5, D + 0.01, 1, 0.8, 0.05, '#ffe6a0', { glow: true, noLine: true });
    b.add(W - 1.5, 0.5, D + 0.01, 1, 0.8, 0.05, '#2a3440', { noLine: true });
    for (let x = 0.5; x < W - 0.6; x += 1.4) { b.add(x, 1.9, D + 0.01, 0.6, 0.7, 0.04, TRIM, { noLine: true }); b.add(x + 0.08, 1.95, D + 0.02, 0.44, 0.6, 0.04, '#2a3440', { noLine: true }); }
    b.add(-0.1, H, -0.1, W + 0.2, 0.12, D + 0.2, TRIM);
    for (let k = 0; k < 2; k++) { const i = 0.2 + k * 0.4; b.add(i, H + 0.12 + k * 0.22, i, W - i * 2, 0.22, D - i * 2, '#a8562e'); }
    // La altana: pilotes, piso de tablas y baranda
    const ax = W / 2 - 1.2, az = D / 2 - 1, ay = H + 1;
    for (const [x, z] of [[ax, az], [ax + 2.2, az], [ax, az + 1.8], [ax + 2.2, az + 1.8]]) b.add(x, H + 0.3, z, 0.15, 0.75, 0.15, WOOD);
    b.add(ax - 0.1, ay, az - 0.1, 2.6, 0.12, 2.2, '#a87a4a');
    for (let x = ax - 0.1; x <= ax + 2.4; x += 0.3) { b.add(x, ay + 0.12, az - 0.1, 0.06, 0.45, 0.06, WOOD, { noLine: true }); b.add(x, ay + 0.12, az + 2.04, 0.06, 0.45, 0.06, WOOD, { noLine: true }); }
    b.add(ax - 0.1, ay + 0.55, az - 0.1, 2.6, 0.08, 0.08, WOOD); b.add(ax - 0.1, ay + 0.55, az + 2.02, 2.6, 0.08, 0.08, WOOD);
    // El telescopio chico, en su trípode, apuntando al cielo
    b.add(ax + 1.1, ay + 0.12, az + 0.9, 0.08, 0.6, 0.08, WOOD);
    for (let k = 0; k < 6; k++) b.add(ax + 0.7 + k * 0.14, ay + 0.6 + k * 0.12, az + 0.9, 0.16, 0.16, 0.16, k % 2 ? '#c8a040' : '#6a3a1e', { noLine: true });
    return { blocks: b };
  },

  /** El gran telescopio de la altana (arena del jefe): tubo de cuero con aros de latón, apuntando al cielo sobre un
   *  trípode de madera, y una mesita con el cuaderno de dibujos de la Luna. */
  telescopio: (s) => {
    const W = s.w ?? 3;
    const b = new Blocks();
    const WOOD = '#6a4a2a';
    for (const [x, z] of [[0.2, 0.2], [W - 0.4, 0.2], [W / 2 - 0.1, W - 0.4]]) b.add(x, 0, z, 0.2, 2.2, 0.2, WOOD);
    b.add(W / 2 - 0.3, 2.1, W / 2 - 0.3, 0.6, 0.3, 0.6, WOOD);
    // El tubo sube hacia el norte (hacia el cielo, del lado opuesto a la cámara), con el ocular abajo
    for (let k = 0; k < 16; k++) b.add(W / 2 - 0.3, 2.2 + k * 0.24, W / 2 + 1.2 - k * 0.2, 0.6, 0.36, 0.36, k % 4 === 0 ? '#c8a040' : '#7a3a1e');
    b.add(W / 2 - 0.2, 2.25 + 16 * 0.24, W / 2 + 1.2 - 16 * 0.2, 0.4, 0.36, 0.12, '#cfe8f0', { glow: true, noLine: true });
    b.add(W / 2 - 0.12, 2.05, W / 2 + 1.35, 0.24, 0.24, 0.2, '#c8a040');
    b.add(W + 0.3, 0, 0.4, 1, 0.8, 0.7, WOOD);
    b.add(W + 0.4, 0.8, 0.5, 0.8, 0.05, 0.5, '#f0e0b8', { noLine: true });
    return { blocks: b };
  },

  /**
   * Casa de Huallanca (Áncash, 1913): muros de adobe revocados de barro, zócalo blanqueado, puerta y ventanita de
   * madera pintada, un balconcito de madera y techo de teja a dos aguas (la cumbrera de este a oeste). Mira al sur.
   */
  casa_andina: (s) => {
    const W = s.w ?? 3, D = s.d ?? 3, H = 2.1 + ((s.x + s.z) % 2) * 0.4;
    const b = new Blocks();
    const ADB = s.color ?? '#c8a07a', CAL = '#f0e8d8', DOOR = ['#2a6a8a', '#3a7a4a', '#8a3a2a'][(s.x * 3 + s.z) % 3];
    b.add(0, 0, 0, W, H, D, ADB);
    b.add(-0.02, 0, -0.02, W + 0.04, 0.5, D + 0.04, CAL);
    b.add(W / 2 - 0.4, 0, D + 0.01, 0.8, 1.5, 0.06, DOOR);
    b.add(0.35, 1.0, D + 0.01, 0.6, 0.6, 0.06, DOOR, { noLine: true });
    b.add(0.45, 1.1, D + 0.03, 0.4, 0.4, 0.04, '#2a2420', { noLine: true });
    // Balconcito de madera en el alto
    if (W >= 3) {
      b.add(W - 1.2, H - 0.7, D, 1, 0.08, 0.4, '#6a4a2a');
      for (let x = W - 1.2; x <= W - 0.25; x += 0.24) b.add(x, H - 0.62, D + 0.34, 0.05, 0.4, 0.05, '#6a4a2a', { noLine: true });
    }
    // Teja a dos aguas: escalones que suben hacia la cumbrera, con alero
    const steps = 4;
    for (let k = 0; k < steps; k++) {
      const inset = (D / 2 / steps) * k;
      b.add(-0.12, H + k * 0.16, inset - 0.18, W + 0.24, 0.16, D - inset * 2 + 0.36, k % 2 ? '#b85a3a' : '#a84e32');
    }
    b.add(-0.12, H + steps * 0.16, D / 2 - 0.12, W + 0.24, 0.08, 0.24, '#8a3a22');
    return { blocks: b };
  },

  /**
   * El campamento de Antúnez de Mayolo: una carpa de lona, la mesa de campaña con planos y el teodolito en su
   * trípode, la mira de topógrafo pintada a franjas, cajones con instrumentos y un farol.
   */
  campamento: (s) => {
    const W = s.w ?? 4, D = s.d ?? 3;
    const b = new Blocks();
    const LONA = '#d8ccaa', LONA_D = '#bfb08a', WOOD = '#7a5a3a';
    // Carpa: un prisma de lona (escalones que se cierran arriba)
    for (let k = 0; k < 5; k++) b.add(0.1 + k * 0.22, k * 0.36, 0.1, 2.2 - k * 0.44, 0.36, D - 0.4, k % 2 ? LONA_D : LONA);
    b.add(0.95, 0, D - 0.32, 0.5, 1.1, 0.04, '#3a3024', { noLine: true });
    b.add(1.15, 1.8, 0.05, 0.1, 0.4, D - 0.3, WOOD);
    // Mesa de campaña con un plano desplegado
    b.add(W - 1.7, 0, 0.3, 0.1, 0.8, 0.1, WOOD); b.add(W - 0.4, 0, 0.3, 0.1, 0.8, 0.1, WOOD);
    b.add(W - 1.7, 0, 1.1, 0.1, 0.8, 0.1, WOOD); b.add(W - 0.4, 0, 1.1, 0.1, 0.8, 0.1, WOOD);
    b.add(W - 1.8, 0.8, 0.2, 1.5, 0.08, 1.1, WOOD);
    b.add(W - 1.7, 0.88, 0.3, 1.2, 0.02, 0.8, '#e8e4f0', { noLine: true });
    b.add(W - 1.5, 0.9, 0.5, 0.8, 0.02, 0.06, '#2a6a8a', { noLine: true });
    b.add(W - 1.2, 0.9, 0.35, 0.06, 0.02, 0.6, '#2a6a8a', { noLine: true });
    // Teodolito en su trípode
    for (const [x, z] of [[W - 0.9, D - 1.1], [W - 0.4, D - 1.1], [W - 0.65, D - 0.6]]) b.add(x, 0, z, 0.07, 1.2, 0.07, WOOD);
    b.add(W - 0.8, 1.2, D - 0.95, 0.35, 0.2, 0.3, '#c8a040');
    b.add(W - 0.9, 1.4, D - 0.86, 0.55, 0.12, 0.12, '#3a3a42');
    // La mira de topógrafo, a franjas rojas y blancas
    for (let k = 0; k < 8; k++) b.add(0.2, k * 0.3, D - 0.2, 0.12, 0.3, 0.06, k % 2 ? '#f4f0e8' : '#c83a2a');
    // Cajones y el farol
    b.add(2.4, 0, D - 0.7, 0.6, 0.4, 0.5, '#8a6a42'); b.add(2.5, 0.4, D - 0.65, 0.4, 0.3, 0.4, '#9a7a4a');
    b.add(2.6, 0.7, D - 0.55, 0.2, 0.25, 0.2, '#ffe6a0', { glow: true, noLine: true });
    return { blocks: b };
  },

  /**
   * Puente colgante sobre el río: dos pares de postes de madera, sogas que cuelgan en curva y un tablero de tablas
   * de oeste a este (`w` casillas). Se camina por encima (las casillas de abajo son 'b').
   */
  puente_colgante: (s) => {
    const W = s.w ?? 5;
    const b = new Blocks();
    const WOOD = '#6a4a2a', SOGA = '#c8b080';
    for (let x = 0; x < W; x += 0.34) b.add(x, 0.02, 0.15, 0.3, 0.08, 0.7, (Math.round(x * 3) % 2) ? '#8a6a42' : '#7a5a3a');
    for (const x of [-0.1, W - 0.1]) for (const z of [0.05, 0.85]) b.add(x, 0, z, 0.2, 1.5, 0.2, WOOD);
    // Sogas: bajan hacia el centro y vuelven a subir, con tirantes al tablero
    for (const z of [0.1, 0.88]) for (let x = 0; x < W; x += 0.25) {
      const t = x / W, y = 1.4 - Math.sin(t * Math.PI) * 0.75;
      b.add(x, y, z, 0.25, 0.05, 0.04, SOGA, { noLine: true });
      if (Math.round(x * 4) % 3 === 0) b.add(x + 0.1, 0.1, z, 0.03, y - 0.1, 0.03, SOGA, { noLine: true });
    }
    return { blocks: b };
  },

  /**
   * Catarata en la pared del cañón: un peñasco de roca escalonado y, por su cara sur, el chorro del deshielo que cae
   * en hilos blancos y celestes hasta una poza de espuma. Alto `h` casillas (4 si falta).
   */
  catarata: (s) => {
    const W = s.w ?? 2, H = s.h ?? 4;
    const b = new Blocks();
    const ROCK = ['#6a6258', '#7a7062', '#5e574e'];
    // El peñasco: bloques que se achican hacia arriba, con salientes
    for (let y = 0; y < H; y += 0.5) {
      const inset = (y / H) * 0.35;
      b.add(inset - 0.3, y, 0, W - inset * 2 + 0.6, 0.5, 0.7 - inset * 0.5, ROCK[Math.round(y * 2) % 3]);
    }
    b.add(-0.4, H, 0, W + 0.8, 0.3, 0.6, '#8a8072');
    // El chorro: hilos de ancho y largo distintos que bajan por el frente
    const mid = W / 2;
    for (let y = 0; y < H; y += 0.25) for (const [dx, w] of [[-0.35, 0.18], [-0.12, 0.22], [0.12, 0.16], [0.3, 0.14]] as const) {
      const k = Math.round(y * 4 + dx * 10);
      const c = k % 5 === 0 ? '#ffffff' : k % 2 ? '#9fdcff' : '#c8f0ff';
      b.add(mid + dx - w / 2, y, 0.72 + (y < 0.75 ? (0.75 - y) * 0.4 : 0), w, 0.25, 0.1, c, { glow: c === '#ffffff', noLine: true });
    }
    // Poza de espuma al pie
    b.add(mid - 0.8, 0, 0.7, 1.6, 0.1, 0.9, '#e8f4f8', { noLine: true });
    b.add(mid - 0.5, 0.1, 0.9, 1, 0.08, 0.5, '#ffffff', { glow: true, noLine: true });
    return { blocks: b };
  },

  /**
   * Bocatoma: el muro de piedra donde el canal toma agua del río, con la compuerta de madera y su manivela de
   * hierro. Por ahí empezaría el Cañón del Pato: el agua entra a un túnel y cae, cientos de metros más abajo.
   */
  bocatoma: (s) => {
    const W = s.w ?? 3, D = s.d ?? 2;
    const b = new Blocks();
    const STONE = ['#8a8478', '#9a9488', '#7a7468'];
    for (let x = 0; x < W; x += 0.5) for (let y = 0; y < 1.5; y += 0.5) b.add(x, y, 0, 0.5, 0.5, D, STONE[Math.round(x * 2 + y * 2) % 3]);
    b.add(W / 2 - 0.5, 0.2, D - 0.02, 1, 1.1, 0.1, '#5a3a22');
    for (let y = 0.3; y < 1.3; y += 0.25) b.add(W / 2 - 0.5, y, D + 0.06, 1, 0.05, 0.03, '#3a2a1a', { noLine: true });
    b.add(W / 2 - 0.06, 1.5, D - 0.3, 0.12, 0.8, 0.12, '#3a3a42');
    b.add(W / 2 - 0.35, 2.25, D - 0.3, 0.7, 0.08, 0.12, '#3a3a42');
    b.add(W / 2 - 0.35, 2.25, D - 0.42, 0.08, 0.08, 0.3, '#c8a040');
    return { blocks: b };
  },

  /**
   * La Casa Amarilla (Arlés, 1888): la casa de esquina de la plaza Lamartine que Van Gogh alquiló y pintó. Fachada
   * amarilla de dos pisos, postigos y puerta verdes, techo bajo de tejas, y abajo, a un costado, el almacén vecino
   * con el toldo rosado. Mira al sur.
   */
  casa_amarilla: (s) => {
    const W = s.w ?? 5, D = s.d ?? 4, H = 3.2;
    const b = new Blocks();
    const YEL = '#f0c840', GREEN = '#2a7a4a', TRIM = '#f4ead0';
    b.add(0, 0, 0, W, H, D, YEL);
    b.add(0, 0, 0, W, 0.3, D, '#d8a830');
    // Puerta y ventanas con postigos verdes, también en el costado este (la esquina)
    b.add(1, 0, D + 0.01, 0.8, 1.5, 0.06, GREEN);
    for (const x of [2.4, 3.6]) if (x < W - 0.6) { b.add(x, 0.5, D + 0.01, 0.6, 0.9, 0.05, '#2a3440', { noLine: true }); b.add(x - 0.12, 0.5, D + 0.02, 0.12, 0.9, 0.05, GREEN, { noLine: true }); b.add(x + 0.6, 0.5, D + 0.02, 0.12, 0.9, 0.05, GREEN, { noLine: true }); }
    for (let x = 0.5; x < W - 0.5; x += 1.2) { b.add(x, 1.9, D + 0.01, 0.6, 0.9, 0.05, '#2a3440', { noLine: true }); b.add(x - 0.12, 1.9, D + 0.02, 0.12, 0.9, 0.05, GREEN, { noLine: true }); b.add(x + 0.6, 1.9, D + 0.02, 0.12, 0.9, 0.05, GREEN, { noLine: true }); }
    for (let z = 0.6; z < D - 0.6; z += 1.3) { b.add(W + 0.01, 1.9, z, 0.05, 0.9, 0.6, '#2a3440', { noLine: true }); b.add(W + 0.02, 1.9, z - 0.12, 0.05, 0.9, 0.12, GREEN, { noLine: true }); }
    // Techo bajo de tejas
    b.add(-0.12, H, -0.12, W + 0.24, 0.1, D + 0.24, TRIM);
    for (let k = 0; k < 3; k++) { const i = 0.15 + k * 0.4; b.add(i - 0.1, H + 0.1 + k * 0.18, i - 0.1, W - i * 2 + 0.2, 0.18, D - i * 2 + 0.2, k % 2 ? '#c8683a' : '#b85a32'); }
    b.add(W - 1, H + 0.3, 0.6, 0.3, 0.7, 0.3, '#e8d8b8');
    // El almacén vecino, con su toldo rosado
    b.add(-2.2, 0, 0.3, 2.2, 2.4, D - 0.3, '#e8d8b8');
    b.add(-2.2, 1.6, D, 2.2, 0.08, 0.7, '#e8909a');
    b.add(-2.3, 2.4, 0.2, 2.4, 0.15, D, '#b85a32');
    return { blocks: b };
  },

  /**
   * Casa de Arlés: estuco claro (crema, ocre o rosado), dos o tres pisos, postigos de madera de color, techo bajo
   * de tejas canal. Mira al sur.
   */
  casa_provenza: (s) => {
    const W = s.w ?? 3, D = s.d ?? 3, H = 2.6 + ((s.x * 3 + s.z) % 3) * 0.45;
    const b = new Blocks();
    const WALL = s.color ?? '#e8d8b8', SHUT = ['#4a7aa8', '#3a7a4a', '#8a5a3a'][(s.x + s.z * 2) % 3];
    b.add(0, 0, 0, W, H, D, WALL);
    b.add(W / 2 - 0.35, 0, D + 0.01, 0.7, 1.4, 0.06, '#5a3a24');
    for (let y = 1.7; y < H - 0.5; y += 0.9) for (let x = 0.4; x < W - 0.5; x += 1.1) {
      b.add(x, y, D + 0.01, 0.5, 0.6, 0.05, '#2a3440', { noLine: true });
      b.add(x - 0.1, y, D + 0.02, 0.1, 0.6, 0.05, SHUT, { noLine: true }); b.add(x + 0.5, y, D + 0.02, 0.1, 0.6, 0.05, SHUT, { noLine: true });
    }
    b.add(-0.1, H, -0.1, W + 0.2, 0.08, D + 0.2, '#f4ead0');
    for (let k = 0; k < 3; k++) { const i = 0.15 + k * 0.35; b.add(i - 0.1, H + 0.08 + k * 0.16, i - 0.1, W - i * 2 + 0.2, 0.16, D - i * 2 + 0.2, k % 2 ? '#c8683a' : '#b85a32'); }
    return { blocks: b };
  },

  /**
   * La terraza del café, de noche (Plaza del Foro, Arlés): fachada con un gran toldo amarillo encendido, la luz de
   * gas que lo baña, mesitas redondas con sillas en la vereda y una ventana iluminada. Mira al sur.
   */
  cafe_terraza: (s) => {
    const W = s.w ?? 4, D = s.d ?? 3, H = 3;
    const b = new Blocks();
    const WALL = '#e8c890', AWN = '#ffd23d';
    b.add(0, 0, 0, W, H, D - 1.4, WALL);
    b.add(0.4, 0, D - 1.39, W - 0.8, 1.5, 0.05, '#ffb848', { glow: true, noLine: true });
    for (let x = 0.4; x < W - 0.4; x += 1) b.add(x + 0.45, 0, D - 1.37, 0.08, 1.5, 0.05, '#5a3a24', { noLine: true });
    for (let x = 0.4; x < W - 0.6; x += 1.1) b.add(x, 2, D - 1.39, 0.6, 0.7, 0.05, '#3a4a6a', { noLine: true });
    // El toldo: inclinado hacia la vereda, encendido
    for (let k = 0; k < 3; k++) b.add(-0.1, 1.95 - k * 0.12, D - 1.4 + k * 0.4, W + 0.2, 0.1, 0.42, AWN, { glow: k === 0, noLine: true });
    b.add(W - 0.4, 1.4, D - 0.25, 0.1, 0.4, 0.1, '#3a3a32'); b.add(W - 0.5, 1.75, D - 0.35, 0.3, 0.3, 0.3, '#fff0a0', { glow: true, noLine: true });
    // Mesitas con sillas
    for (const [x, z] of [[0.8, D - 0.7], [2.2, D - 0.5], [3.4, D - 0.8]]) {
      if (x > W - 0.4) continue;
      b.add(x, 0, z, 0.08, 0.6, 0.08, '#3a3a32'); b.add(x - 0.22, 0.6, z - 0.22, 0.52, 0.05, 0.52, '#e8e0d0');
      b.add(x - 0.5, 0, z, 0.25, 0.35, 0.25, '#8a5a3a'); b.add(x - 0.5, 0.35, z - 0.03, 0.25, 0.3, 0.05, '#8a5a3a');
    }
    b.add(-0.1, H, -0.1, W + 0.2, 0.1, D - 1.2, '#f4ead0');
    for (let k = 0; k < 2; k++) b.add(0.2 + k * 0.3, H + 0.1 + k * 0.18, 0.2 + k * 0.3, W - 0.4 - k * 0.6, 0.18, D - 1.8 - k * 0.6, '#b85a32');
    return { blocks: b };
  },

  /**
   * El puente de Langlois: un puente levadizo de madera sobre el canal, con sus dos vigas altas, las cadenas y el
   * contrapeso; los estribos de piedra a cada lado. Cruza de oeste a este (`w` casillas); se camina por encima.
   */
  puente_langlois: (s) => {
    const W = s.w ?? 5;
    const b = new Blocks();
    const WOOD = '#8a6a3a', STONE = '#d8c8a0';
    b.add(-0.4, -0.3, -0.1, 0.9, 0.4, 1.2, STONE); b.add(W - 0.5, -0.3, -0.1, 0.9, 0.4, 1.2, STONE);
    for (let x = 0; x < W; x += 0.3) b.add(x, 0.03, 0.1, 0.28, 0.08, 0.8, (Math.round(x * 3) % 2) ? '#a88a52' : WOOD);
    for (const z of [0.05, 0.85]) b.add(0, 0.1, z, W, 0.06, 0.06, WOOD);
    // Las vigas altas en el centro, el travesaño y las cadenas
    const mx = W / 2;
    for (const z of [0, 0.88]) for (const x of [mx - 0.7, mx + 0.6]) b.add(x, 0, z, 0.12, 2.6, 0.12, WOOD);
    b.add(mx - 0.9, 2.6, -0.1, 1.8, 0.14, 1.2, WOOD);
    for (const z of [0.02, 0.9]) { b.add(mx - 1.6, 2.4, z, 3.2, 0.1, 0.08, WOOD); for (let k = 0; k < 6; k++) b.add(mx - 1.5 + k * 0.08, 2.35 - k * 0.38, z + 0.02, 0.04, 0.38, 0.04, '#3a3a3a', { noLine: true }); }
    return { blocks: b };
  },

  /** Ciprés de Provenza: alto, angosto y verde oscuro, como una llama (Van Gogh los pintó una y otra vez). */
  cipres: (s) => {
    const H = s.h ?? 4.5;
    const b = new Blocks();
    b.add(0.42, 0, 0.42, 0.16, 0.4, 0.16, '#4a3a2a');
    for (let y = 0.3; y < H; y += 0.25) {
      const t = y / H, r = 0.36 * Math.sin(Math.PI * Math.min(1, t * 1.15)) + 0.05;
      const tw = Math.sin(y * 2.3) * 0.06;
      b.add(0.5 - r + tw, y, 0.5 - r, r * 2, 0.25, r * 2, (Math.round(y * 4) % 3) ? '#1e4a2a' : '#2a5a32', { noLine: true });
    }
    return { blocks: b };
  },

  /** Caballete de pintor con un lienzo a medio pintar (cielo azul, trigal amarillo) y la caja de pinturas al pie. */
  caballete: () => {
    const b = new Blocks();
    const WOOD = '#8a6a3a';
    b.add(0.3, 0, 0.6, 0.06, 1.6, 0.06, WOOD); b.add(0.65, 0, 0.6, 0.06, 1.6, 0.06, WOOD); b.add(0.48, 0, 0.25, 0.06, 1.5, 0.06, WOOD);
    b.add(0.25, 0.75, 0.62, 0.5, 0.05, 0.08, WOOD);
    b.add(0.2, 0.8, 0.68, 0.6, 0.3, 0.04, '#ffd23d', { noLine: true });
    b.add(0.2, 1.1, 0.68, 0.6, 0.35, 0.04, '#3a6ad8', { noLine: true });
    b.add(0.55, 1.3, 0.7, 0.1, 0.1, 0.03, '#fff6c0', { noLine: true });
    b.add(0.15, 0, 0.85, 0.5, 0.2, 0.3, '#6a4a2a');
    for (const [x, c] of [[0.2, '#e8202a'], [0.32, '#ffd23d'], [0.44, '#2a5ad8'], [0.56, '#2aa84a']] as const) b.add(x, 0.2, 0.92, 0.08, 0.05, 0.08, c, { noLine: true });
    return { blocks: b };
  },

  /** Girasoles: una mata de flores altas con la corola amarilla y el centro café, mirando al sur (w × d casillas). */
  girasoles: (s) => {
    const W = s.w ?? 2, D = s.d ?? 2;
    const b = new Blocks();
    for (let x = 0.2; x < W; x += 0.45) for (let z = 0.2; z < D; z += 0.5) {
      const h = 0.9 + ((Math.round(x * 7 + z * 13)) % 4) * 0.12;
      b.add(x + 0.07, 0, z + 0.07, 0.06, h, 0.06, '#4a7a2a', { noLine: true });
      b.add(x - 0.05, h * 0.5, z + 0.02, 0.18, 0.05, 0.12, '#5a9a3a', { noLine: true });
      b.add(x - 0.08, h, z + 0.05, 0.36, 0.36, 0.05, '#ffc820', { noLine: true });
      b.add(x + 0.03, h + 0.1, z + 0.09, 0.14, 0.14, 0.03, '#6a3a1a', { noLine: true });
    }
    return { blocks: b };
  },

  /** Farol de gas de París: poste de hierro verde oscuro, linterna de vidrio que brilla. */
  farol: () => {
    const b = new Blocks();
    b.add(0.35, 0, 0.35, 0.3, 0.25, 0.3, '#2a3a32');
    b.add(0.44, 0.25, 0.44, 0.12, 2.3, 0.12, '#2a3a32');
    b.add(0.3, 2.5, 0.3, 0.4, 0.06, 0.4, '#2a3a32');
    b.add(0.34, 2.56, 0.34, 0.32, 0.4, 0.32, '#ffe6a0', { glow: true, noLine: true });
    b.add(0.28, 2.96, 0.28, 0.44, 0.08, 0.44, '#2a3a32');
    b.add(0.44, 3.04, 0.44, 0.12, 0.12, 0.12, '#2a3a32');
    return { blocks: b };
  },

  // ----- Brünn, 1865: la abadía de Santo Tomás (Mendel), el huerto de guisantes, la Escuela Real y la ciudad -----

  /**
   * La basílica de la Asunción (Brünn Viejo): gótica, de ladrillo rojo, con el hastial escalonado al frente, una
   * ventana alta en punta con su rosetón, contrafuertes y una aguja fina sobre el tejado. Mira al sur.
   */
  iglesia_gotica: (s) => {
    const W = s.w ?? 5, D = s.d ?? 6, H = 4.6;
    const b = new Blocks();
    const BRICK = '#a8503a', BRICK_D = '#8a3e2c', STONE = '#d8ccb0';
    b.add(0, 0, 0, W, H, D, BRICK);
    b.add(-0.05, 0, -0.05, W + 0.1, 0.35, D + 0.1, STONE);
    // Contrafuertes en los costados y en las esquinas del frente
    for (let z = 0.6; z < D; z += 1.6) for (const x of [-0.35, W]) b.add(x, 0, z, 0.35, H - 0.8, 0.4, BRICK_D);
    for (const x of [-0.2, W - 0.4]) b.add(x, 0, D - 0.1, 0.6, H + 0.4, 0.5, BRICK_D);
    // Ventanas altas en punta, a los costados
    for (let z = 1.2; z < D - 0.6; z += 1.6) for (const x of [-0.02, W - 0.03]) { b.add(x, 1.2, z, 0.05, 2.2, 0.5, '#3a4a6a', { noLine: true }); b.add(x, 3.4, z + 0.1, 0.05, 0.3, 0.3, '#3a4a6a', { noLine: true }); }
    // El hastial escalonado del frente, con la gran ventana y el rosetón
    for (let k = 0; k < 6; k++) { const i = k * (W / 13); b.add(i, H + k * 0.55, D - 0.5, W - i * 2, 0.55, 0.5, k % 2 ? BRICK : BRICK_D); }
    b.add(W / 2 - 0.12, H + 3.3, D - 0.4, 0.24, 0.6, 0.24, STONE);
    b.add(W / 2 - 0.6, 1.4, D + 0.01, 1.2, 2.6, 0.06, '#3a4a6a', { noLine: true });
    for (let y = 1.7; y < 4; y += 0.55) b.add(W / 2 - 0.6, y, D + 0.03, 1.2, 0.06, 0.04, STONE, { noLine: true });
    b.add(W / 2 - 0.04, 1.4, D + 0.03, 0.08, 2.6, 0.04, STONE, { noLine: true });
    b.add(W / 2 - 0.45, 4.3, D + 0.01, 0.9, 0.9, 0.06, '#c8a040', { noLine: true });
    b.add(W / 2 - 0.25, 4.5, D + 0.03, 0.5, 0.5, 0.05, '#3a4a6a', { noLine: true });
    // Portal en arco
    b.add(W / 2 - 0.55, 0, D + 0.01, 1.1, 1.2, 0.08, '#4a2a1a');
    b.add(W / 2 - 0.75, 0, D, 0.2, 1.4, 0.2, STONE); b.add(W / 2 + 0.55, 0, D, 0.2, 1.4, 0.2, STONE); b.add(W / 2 - 0.75, 1.3, D, 1.5, 0.2, 0.2, STONE);
    // Tejado a dos aguas (cumbrera de norte a sur), alto y empinado
    for (let k = 0; k < 7; k++) { const i = (W / 2 / 7) * k; b.add(i - 0.15, H + k * 0.5, -0.15, W - i * 2 + 0.3, 0.5, D - 0.3, k % 2 ? '#5a4a42' : '#4a3e38'); }
    // La aguja sobre el tejado
    b.add(W / 2 - 0.3, H + 3.4, D / 2 - 0.3, 0.6, 1, 0.6, '#5a6a5a');
    for (let k = 0; k < 5; k++) { const r = 0.28 - k * 0.055; b.add(W / 2 - r, H + 4.4 + k * 0.45, D / 2 - r, r * 2, 0.45, r * 2, '#4a6a5a'); }
    b.add(W / 2 - 0.04, H + 6.6, D / 2 - 0.04, 0.08, 0.5, 0.08, GOLD, { glow: true });
    return { blocks: b };
  },

  /**
   * La abadía de Santo Tomás: el convento barroco de los agustinos, largo y de dos pisos, estuco ocre con pilastras
   * blancas, filas de ventanas, un portal con frontón al centro y techo de tejas con buhardillas. Mira al sur.
   */
  monasterio: (s) => {
    const W = s.w ?? 12, D = s.d ?? 4, H = 4.2;
    const b = new Blocks();
    const WALL = s.color ?? '#e8c888', TRIM = '#f6f0e0';
    b.add(0, 0, 0, W, H, D, WALL);
    b.add(-0.05, 0, -0.05, W + 0.1, 0.4, D + 0.1, '#c8b898');
    b.add(-0.05, 2.05, D, W + 0.1, 0.12, 0.08, TRIM);
    b.add(-0.1, H - 0.2, -0.1, W + 0.2, 0.22, D + 0.2, TRIM);
    // Pilastras y ventanas en dos pisos
    for (let x = 0; x <= W; x += 2) b.add(Math.min(x, W - 0.25), 0.4, D - 0.02, 0.25, H - 0.6, 0.12, TRIM, { noLine: true });
    for (let x = 0.55; x < W - 0.5; x += 1) {
      if (Math.abs(x + 0.35 - W / 2) < 0.9) continue;
      for (const y of [0.9, 2.6]) { b.add(x, y, D + 0.01, 0.6, 1.0, 0.05, '#3a4658', { noLine: true }); b.add(x - 0.06, y - 0.08, D + 0.02, 0.72, 0.08, 0.05, TRIM, { noLine: true }); b.add(x - 0.06, y + 1.0, D + 0.02, 0.72, 0.12, 0.05, TRIM, { noLine: true }); }
    }
    // Portal al centro, con frontón y escudo
    b.add(W / 2 - 0.9, 0, D, 1.8, 3.2, 0.25, TRIM);
    b.add(W / 2 - 0.5, 0, D + 0.2, 1.0, 1.7, 0.08, '#5a3a24');
    for (let k = 0; k < 3; k++) b.add(W / 2 - 1.1 + k * 0.3, 3.2 + k * 0.22, D, 2.2 - k * 0.6, 0.22, 0.3, TRIM);
    b.add(W / 2 - 0.25, 2.3, D + 0.22, 0.5, 0.6, 0.06, GOLD, { noLine: true });
    // Techo de tejas (cumbrera de oeste a este) con buhardillas
    for (let k = 0; k < 5; k++) { const i = (D / 2 / 5) * k; b.add(-0.15, H + k * 0.4, i - 0.15, W + 0.3, 0.4, D - i * 2 + 0.3, k % 2 ? '#a8583a' : '#98502e'); }
    for (let x = 1.5; x < W - 1; x += 3) { b.add(x, H + 0.3, D - 0.7, 0.7, 0.75, 0.6, TRIM); b.add(x + 0.15, H + 0.45, D - 0.08, 0.4, 0.45, 0.04, '#3a4658', { noLine: true }); b.add(x - 0.08, H + 1.05, D - 0.75, 0.86, 0.14, 0.7, '#98502e'); }
    for (const x of [1, W - 1.5]) b.add(x, H + 1.2, D / 2 - 0.25, 0.5, 1.2, 0.5, '#b8a890');
    return { blocks: b };
  },

  /**
   * El huerto de guisantes de Mendel: hileras de matas trepando por varas (de oeste a este), con hojas, vainas verdes,
   * flores púrpuras y blancas, y algunas flores tapadas con bolsitas de papel para que ningún insecto les traiga polen.
   */
  guisantal: (s) => {
    const W = s.w ?? 4, D = s.d ?? 2;
    const b = new Blocks();
    for (let z = 0.3; z < D; z += 0.9) {
      b.add(0.05, 0, z - 0.12, W - 0.1, 0.1, 0.36, '#7a5a3a', { noLine: true });
      // Varas cada tanto, para que trepen
      for (let x = 0.1; x < W; x += 1.3) b.add(x, 0, z + 0.02, 0.04, 1.15, 0.04, '#a88a5a', { noLine: true });
      // Matas: tallo y hojas en racimos a distintas alturas, vainas, flores y alguna bolsita
      for (let x = 0.15; x < W - 0.1; x += 0.32) {
        const k = Math.round(x * 13 + z * 7);
        const h = 0.65 + (k % 4) * 0.1;
        b.add(x + 0.04, 0.05, z + 0.04, 0.03, h, 0.03, '#3c8a32', { noLine: true });
        for (let y = 0.2; y < h; y += 0.22) {
          const o = ((k + Math.round(y * 10)) % 3 - 1) * 0.05;
          b.add(x - 0.06 + o, y, z - 0.05, 0.18, 0.12, 0.16, (Math.round(y * 10) + k) % 2 ? '#4a9a3a' : '#5aaa42', { noLine: true });
        }
        if (k % 3 === 0) b.add(x + 0.1, h * 0.5, z + 0.1, 0.05, 0.16, 0.05, '#8ad050', { noLine: true });
        if (k % 6 === 4) b.add(x - 0.02, h - 0.02, z - 0.02, 0.12, 0.13, 0.12, '#f4ecd8');
        else if (k % 2) b.add(x, h, z + 0.04, 0.08, 0.07, 0.06, k % 5 === 1 ? '#f4f0f8' : '#9a3ab8', { noLine: true });
      }
    }
    return { blocks: b };
  },

  /** Colmenar: tres colmenas de madera pintada sobre un banco, con su techito, junto a los frutales del monasterio. */
  colmena: (s) => {
    const W = s.w ?? 2;
    const b = new Blocks();
    b.add(0.1, 0, 0.3, W - 0.2, 0.35, 0.4, '#7a5a3a');
    const C = ['#e8c060', '#6a9ab8', '#c86a4a'];
    for (let k = 0; k * 0.65 + 0.15 < W - 0.4; k++) {
      const x = 0.15 + k * 0.65;
      b.add(x, 0.35, 0.25, 0.5, 0.5, 0.5, C[k % 3]);
      b.add(x + 0.15, 0.4, 0.76, 0.2, 0.05, 0.02, '#2a2420', { noLine: true });
      b.add(x - 0.05, 0.85, 0.2, 0.6, 0.08, 0.6, '#8a5a3a');
    }
    return { blocks: b };
  },

  /**
   * La Escuela Real (Oberrealschule) de Brünn: donde Mendel daba clases de física y de historia natural, y donde en
   * 1865 leyó su trabajo ante la Sociedad de Historia Natural. Tres pisos neoclásicos, planta baja almohadillada,
   * ventanas en fila y un portal con columnas. Mira al sur.
   */
  escuela_real: (s) => {
    const W = s.w ?? 8, D = s.d ?? 4, H = 5.4;
    const b = new Blocks();
    const WALL = s.color ?? '#dcd4c0', BASE = '#c4baa2', TRIM = '#f4f0e4';
    b.add(0, 0, 0, W, H, D, WALL);
    b.add(0, 0, 0, W, 1.7, D, BASE);
    for (let y = 0.35; y < 1.7; y += 0.35) b.add(-0.02, y, D - 0.02, W + 0.04, 0.04, 0.06, '#a89e86', { noLine: true });
    b.add(-0.08, 1.7, -0.08, W + 0.16, 0.14, D + 0.16, TRIM);
    b.add(-0.15, H - 0.25, -0.15, W + 0.3, 0.3, D + 0.3, TRIM);
    for (let x = 0.5; x < W - 0.5; x += 1.1) {
      if (Math.abs(x + 0.3 - W / 2) < 0.8) continue;
      b.add(x, 0.5, D + 0.01, 0.6, 0.9, 0.05, '#3a4658', { noLine: true });
      for (const y of [2.1, 3.7]) { b.add(x, y, D + 0.01, 0.6, 1.1, 0.05, '#3a4658', { noLine: true }); b.add(x - 0.08, y + 1.1, D + 0.02, 0.76, 0.14, 0.06, TRIM, { noLine: true }); }
    }
    // Portal con columnas y el frontón
    b.add(W / 2 - 0.6, 0, D + 0.01, 1.2, 1.6, 0.06, '#4a3a2a');
    for (const x of [W / 2 - 1.1, W / 2 + 0.85]) b.add(x, 0, D, 0.25, 3.2, 0.25, TRIM);
    b.add(W / 2 - 1.3, 3.2, D - 0.05, 2.6, 0.3, 0.4, TRIM);
    for (let k = 0; k < 3; k++) b.add(W / 2 - 1.2 + k * 0.4, 3.5 + k * 0.2, D - 0.02, 2.4 - k * 0.8, 0.2, 0.35, TRIM);
    // Techo bajo, a cuatro aguas
    for (let k = 0; k < 3; k++) { const i = 0.2 + k * 0.45; b.add(i - 0.2, H + 0.05 + k * 0.3, i - 0.2, W - i * 2 + 0.4, 0.3, D - i * 2 + 0.4, k % 2 ? '#7a6a62' : '#6a5a52'); }
    return { blocks: b };
  },

  /** Casa de Brünn: dos o tres pisos de estuco de color, ventanas con marco blanco y techo empinado de tejas con una buhardilla. Mira al sur. */
  casa_brno: (s) => {
    const W = s.w ?? 3, D = s.d ?? 3, H = 2.8 + ((s.x * 2 + s.z) % 3) * 0.5;
    const b = new Blocks();
    const WALL = s.color ?? ['#e8d8b0', '#d8c0a0', '#e0e4d0', '#e8c8b0'][(s.x + s.z) % 4];
    b.add(0, 0, 0, W, H, D, WALL);
    b.add(-0.04, 0, -0.04, W + 0.08, 0.35, D + 0.08, '#b8ac94');
    b.add(W / 2 - 0.35, 0, D + 0.01, 0.7, 1.35, 0.06, '#5a3a24');
    for (let y = 1.65; y < H - 0.5; y += 0.95) for (let x = 0.35; x < W - 0.5; x += 0.95) {
      b.add(x, y, D + 0.01, 0.48, 0.62, 0.05, '#3a4658', { noLine: true });
      b.add(x - 0.06, y - 0.06, D + 0.02, 0.6, 0.06, 0.05, '#f6f0e0', { noLine: true });
    }
    const ROOF = (s.x + s.z) % 2 ? ['#a8583a', '#98502e'] : ['#8a4a32', '#7a422c'];
    for (let k = 0; k < 5; k++) { const i = (D / 2 / 5) * k; b.add(-0.1, H + k * 0.36, i - 0.15, W + 0.2, 0.36, D - i * 2 + 0.3, ROOF[k % 2]); }
    b.add(W / 2 - 0.3, H + 0.3, D - 0.55, 0.6, 0.6, 0.5, WALL);
    b.add(W / 2 - 0.18, H + 0.4, D - 0.04, 0.36, 0.35, 0.04, '#3a4658', { noLine: true });
    b.add(W / 2 - 0.4, H + 0.9, D - 0.6, 0.8, 0.12, 0.6, ROOF[1]);
    return { blocks: b };
  },

  /** Pizarra de tiza en la pared (1865): marco de madera, pizarra verde oscuro y, en tiza, un cruce de guisantes. Mira al sur. */
  pizarra_tiza: (s) => {
    const W = s.w ?? 4;
    const b = new Blocks();
    b.add(0, 0.9, 0.7, W, 1.9, 0.12, '#7a5a3a');
    b.add(0.1, 1.0, 0.8, W - 0.2, 1.7, 0.05, '#2a3a32', { noLine: true });
    // El cuadro de 2 × 2 en tiza, con tres guisantes amarillos y uno verde; al lado, dos filas de guisantes contados
    const chalk = '#e8ece0', x0 = 0.4, y0 = 1.2, c = 0.55;
    for (let k = 0; k <= 2; k++) { b.add(x0, y0 + k * c, 0.86, c * 2 + 0.04, 0.04, 0.02, chalk, { noLine: true }); b.add(x0 + k * c, y0, 0.86, 0.04, c * 2 + 0.04, 0.02, chalk, { noLine: true }); }
    [[0, 1, '#f0d020'], [1, 1, '#f0d020'], [0, 0, '#f0d020'], [1, 0, '#6ab040']].forEach(([i, j, col]) => b.add(x0 + (i as number) * c + 0.17, y0 + (j as number) * c + 0.17, 0.86, 0.22, 0.22, 0.03, col as string, { noLine: true }));
    for (let k = 0; k < Math.floor((W - 1.9) / 0.22); k++) { b.add(1.9 + k * 0.22, 2.1, 0.86, 0.13, 0.13, 0.02, k % 4 === 3 ? '#6ab040' : '#f0d020', { noLine: true }); b.add(1.9 + k * 0.22, 1.7, 0.86, 0.13, 0.04, 0.02, chalk, { noLine: true }); }
    b.add(0.2, 0.95, 0.88, W - 0.4, 0.06, 0.1, '#8a6a4a');
    return { blocks: b };
  },

  // ----- Florencia, 1503: el Duomo, el Palazzo Vecchio, el Ponte Vecchio, las casas y el taller de Leonardo -----

  /**
   * Santa María del Fiore: la nave de mármol blanco con franjas verdes y paneles rosados, y al norte la gran cúpula
   * octogonal de ladrillo rojo de Brunelleschi, con sus ocho nervios blancos y la linterna arriba. La fachada mira al
   * sur (en 1503 todavía estaba sin terminar: se ve lisa, de piedra).
   */
  duomo: (s) => {
    const W = s.w ?? 8, D = s.d ?? 10;
    const b = new Blocks();
    const MARBLE = '#f0ece0', GREEN = '#3a6a4a', PINK = '#d8a098', RED = '#c8603a';
    const oct = (cx: number, cz: number, r: number, y: number, h: number, c: string, o: { noLine?: boolean } = {}) => {
      const t = r * 0.414, m = r * 0.707;
      b.add(cx - r, y, cz - t, r * 2, h, t * 2, c, o); b.add(cx - t, y, cz - r, t * 2, h, r * 2, c, o); b.add(cx - m, y, cz - m, m * 2, h, m * 2, c, o);
    };
    // La nave, con franjas de mármol verde y paneles rosados
    const z0 = W * 0.55, H = 3.6;
    b.add(0.4, 0, z0, W - 0.8, H, D - z0, MARBLE);
    for (let y = 0.6; y < H; y += 1.1) b.add(0.38, y, z0, W - 0.76, 0.12, D - z0 + 0.02, GREEN, { noLine: true });
    for (let z = z0 + 0.6; z < D - 0.6; z += 1.3) for (const x of [0.37, W - 0.42]) b.add(x, 1.1, z, 0.05, 1.1, 0.6, PINK, { noLine: true });
    for (let k = 0; k < 3; k++) b.add(0.4 + k * 0.5, H + k * 0.35, z0, W - 0.8 - k, 0.35, D - z0, k % 2 ? '#a85a3a' : '#984e32');
    // La fachada lisa, con la puerta y un rosetón
    b.add(0.2, 0, D - 0.2, W - 0.4, H + 1.4, 0.3, '#d8ccb0');
    b.add(W / 2 - 0.6, 0, D + 0.08, 1.2, 1.8, 0.06, '#4a3420');
    b.add(W / 2 - 0.55, 2.6, D + 0.08, 1.1, 1.1, 0.06, '#3a4a6a', { noLine: true });
    // El tambor y la cúpula de Brunelleschi
    const cx = W / 2, cz = z0 * 0.92, R = W * 0.46;
    oct(cx, cz, R, 0, H + 1.2, MARBLE);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + Math.PI / 8; b.add(cx + Math.cos(a) * R * 0.95 - 0.2, H - 0.2, cz + Math.sin(a) * R * 0.95 - 0.2, 0.4, 0.5, 0.4, '#3a4a6a', { noLine: true }); }
    oct(cx, cz, R + 0.08, H + 1.2, 0.2, GREEN);
    const DH = R * 1.1;
    for (let y = 0; y < DH; y += 0.3) {
      const t = y / DH, r = R * Math.sqrt(Math.max(0, 1 - t * t)) * (1 - t * 0.15);
      if (r < 0.35) break;
      oct(cx, cz, r, H + 1.4 + y, 0.3, (Math.round(y / 0.3) % 4) ? RED : '#b8563a', { noLine: true });
      // Los nervios blancos, en las esquinas del octógono
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) b.add(cx + dx * r - 0.09, H + 1.4 + y, cz + dz * r - 0.09, 0.18, 0.3, 0.18, MARBLE, { noLine: true });
    }
    // La linterna
    const top = H + 1.4 + DH * 0.93;
    oct(cx, cz, 0.45, top, 0.9, MARBLE);
    b.add(cx - 0.2, top + 0.9, cz - 0.2, 0.4, 0.6, 0.4, MARBLE);
    b.add(cx - 0.12, top + 1.5, cz - 0.12, 0.24, 0.24, 0.24, GOLD, { glow: true });
    return { blocks: b };
  },

  /** El baptisterio de San Juan, frente al Duomo: octogonal, de mármol blanco con franjas y arcos verdes y un techo de pirámide baja. */
  baptisterio: (s) => {
    const W = s.w ?? 3;
    const b = new Blocks();
    const r = W / 2, cx = W / 2, cz = W / 2;
    const oct = (rr: number, y: number, h: number, c: string) => { const t = rr * 0.414, m = rr * 0.707; b.add(cx - rr, y, cz - t, rr * 2, h, t * 2, c); b.add(cx - t, y, cz - rr, t * 2, h, rr * 2, c); b.add(cx - m, y, cz - m, m * 2, h, m * 2, c); };
    oct(r, 0, 3, '#f0ece0');
    for (const y of [0.9, 2.0]) oct(r + 0.02, y, 0.1, '#3a6a4a');
    b.add(cx - 0.4, 0, W + 0.01 - (r - r * 0.707) * 0, 0.8, 1.4, 0.06, '#c8a040');
    for (let k = 0; k < 4; k++) oct(r * (0.95 - k * 0.22), 3 + k * 0.3, 0.3, k % 2 ? '#e8e4d8' : '#d8d4c8');
    b.add(cx - 0.15, 4.2, cz - 0.15, 0.3, 0.5, 0.3, '#f0ece0');
    return { blocks: b };
  },

  /**
   * El Palazzo Vecchio (la Signoria): un palacio-fortaleza de piedra áspera, con ventanas góticas dobles, una franja
   * de ménsulas y almenas arriba, y la torre de Arnolfo, alta y delgada, con su reloj y su campanario almenado. Mira al sur.
   */
  palazzo_vecchio: (s) => {
    const W = s.w ?? 6, D = s.d ?? 5, H = 6;
    const b = new Blocks();
    const STONE = '#b8a888', DARK = '#9a8a6a';
    b.add(0, 0, 0, W, H, D, STONE);
    for (let y = 0.4; y < 1.8; y += 0.45) b.add(-0.02, y, D - 0.02, W + 0.04, 0.05, 0.06, DARK, { noLine: true });
    b.add(W / 2 - 0.5, 0, D + 0.01, 1, 1.5, 0.06, '#3a2a1a');
    for (const y of [2.2, 3.9]) for (let x = 0.6; x < W - 0.5; x += 1.2) { b.add(x, y, D + 0.01, 0.6, 1.0, 0.05, '#2a2a32', { noLine: true }); b.add(x + 0.27, y, D + 0.03, 0.06, 1.0, 0.04, STONE, { noLine: true }); }
    // Ménsulas y almenas
    b.add(-0.25, H, -0.25, W + 0.5, 0.7, D + 0.5, STONE);
    for (let x = -0.2; x < W + 0.2; x += 0.5) b.add(x, H - 0.3, D + 0.15, 0.2, 0.3, 0.12, DARK, { noLine: true });
    for (let x = -0.25; x < W + 0.2; x += 0.6) for (const z of [-0.25, D + 0.05]) b.add(x, H + 0.7, z, 0.3, 0.35, 0.2, STONE);
    for (let z = -0.25; z < D + 0.2; z += 0.6) for (const x of [-0.25, W + 0.05]) b.add(x, H + 0.7, z, 0.2, 0.35, 0.3, STONE);
    // La torre de Arnolfo, sobre el frente
    const tx = W * 0.55, tz = D - 1.6, T = 1.1;
    b.add(tx, H + 0.7, tz, T, 4.5, T, STONE);
    b.add(tx + 0.25, H + 3.4, tz + T + 0.01, 0.6, 0.6, 0.05, '#2a3a6a'); b.add(tx + 0.5, H + 3.65, tz + T + 0.03, 0.08, 0.3, 0.03, GOLD, { noLine: true });
    b.add(tx - 0.25, H + 5.2, tz - 0.25, T + 0.5, 0.5, T + 0.5, STONE);
    for (let k = 0; k < 3; k++) b.add(tx - 0.25 + k * 0.6, H + 5.7, tz + T + 0.05, 0.25, 0.3, 0.2, STONE);
    for (const x of [tx, tx + T - 0.2]) for (const z of [tz, tz + T - 0.2]) b.add(x, H + 5.7, z, 0.2, 1.1, 0.2, STONE);
    b.add(tx - 0.1, H + 6.8, tz - 0.1, T + 0.2, 0.25, T + 0.2, STONE);
    b.add(tx + 0.3, H + 7.05, tz + 0.3, 0.5, 0.6, 0.5, STONE);
    b.add(tx + 0.45, H + 7.65, tz + 0.45, 0.2, 0.4, 0.2, '#5a5a5a');
    return { blocks: b };
  },

  /**
   * El Ponte Vecchio: el puente de piedra sobre el Arno, con tres arcos bajos y, a los dos lados, las tiendas colgadas
   * sobre el agua, de colores, con postigos de madera. Cruza de norte a sur (`d` casillas); se camina por el medio.
   */
  ponte_vecchio: (s) => {
    const W = s.w ?? 3, D = s.d ?? 5;
    const b = new Blocks();
    const STONE = '#d8c090';
    b.add(0, -0.4, 0, W, 0.4, D, STONE);
    for (let z = 0.4; z < D; z += D / 3) for (const x of [0, W - 0.6]) b.add(x, -1, z, 0.6, 0.6, 0.6, '#b8a070');
    for (let z = 0; z < D; z += 0.4) b.add(1, -0.02, z, W - 2, 0.04, 0.38, (Math.round(z * 2.5) % 2) ? '#c8b088' : '#b8a078', { noLine: true });
    const C = ['#e8b060', '#d88a50', '#e8c880', '#c8704a'];
    for (const side of [0, 1]) for (let z = 0.1, k = 0; z < D - 0.4; z += 1.25, k++) {
      const x = side ? W - 1 : 0;
      b.add(x + 0.05, 0, z, 0.9, 1.9, 1.15, C[(k + side) % 4]);
      b.add(x + (side ? -0.02 : 0.93), 0.1, z + 0.2, 0.04, 1.2, 0.75, '#6a4a2a', { noLine: true });
      b.add(x - 0.05, 1.9, z - 0.05, 1.1, 0.12, 1.25, '#a8583a');
      b.add(x + (side ? 0.75 : -0.15), 0.4, z + 0.15, 0.3, 1.2, 0.85, '#8a5a3a');
    }
    return { blocks: b };
  },

  /** Casa de Florencia: piedra o estuco ocre, planta baja almohadillada, ventanas en arco y un alero ancho de madera bajo el techo de tejas. Mira al sur. */
  casa_florencia: (s) => {
    const W = s.w ?? 3, D = s.d ?? 3, H = 3 + ((s.x * 2 + s.z * 3) % 3) * 0.5;
    const b = new Blocks();
    const WALL = s.color ?? ['#e0c898', '#d8b888', '#e8d8b8', '#c8b090'][(s.x + s.z * 3) % 4];
    b.add(0, 0, 0, W, H, D, WALL);
    b.add(-0.03, 0, -0.03, W + 0.06, 1.3, D + 0.06, '#b8a880');
    for (let y = 0.3; y < 1.3; y += 0.33) b.add(-0.04, y, D - 0.01, W + 0.08, 0.04, 0.06, '#9a8a6a', { noLine: true });
    b.add(W / 2 - 0.4, 0, D + 0.02, 0.8, 1.2, 0.06, '#4a3420');
    for (let y = 1.7; y < H - 0.5; y += 1.0) for (let x = 0.4; x < W - 0.5; x += 1.0) {
      b.add(x, y, D + 0.01, 0.5, 0.6, 0.05, '#2a2e3a', { noLine: true });
      b.add(x - 0.05, y + 0.6, D + 0.02, 0.6, 0.12, 0.05, '#f0e4c8', { noLine: true });
    }
    b.add(-0.4, H, -0.4, W + 0.8, 0.12, D + 0.8, '#6a4a2a');
    for (let k = 0; k < 3; k++) { const i = 0.1 + k * 0.4; b.add(i - 0.3, H + 0.12 + k * 0.18, i - 0.3, W - i * 2 + 0.6, 0.18, D - i * 2 + 0.6, k % 2 ? '#b85a32' : '#a85030'); }
    return { blocks: b };
  },

  /**
   * El taller de Leonardo: una logia con arcos abierta al frente; adentro, un caballete con un retrato de mujer
   * sobre un paisaje azulado, una mesa con papeles y una maqueta de máquina voladora colgando del techo. Mira al sur.
   */
  taller_leonardo: (s) => {
    const W = s.w ?? 5, D = s.d ?? 4, H = 3.2;
    const b = new Blocks();
    const WALL = '#e0c898', STONE = '#c8b890', WOOD = '#7a5a3a';
    b.add(0, 0, 0, W, H, 0.4, WALL); b.add(0, 0, 0, 0.4, H, D, WALL); b.add(W - 0.4, 0, 0, 0.4, H, D, WALL);
    b.add(0, 0.01, 0, W, 0.06, D, '#b89a6a', { noLine: true });
    // Arcos del frente
    for (let x = 0; x <= W - 0.3; x += (W - 0.3) / 3) b.add(x, 0, D - 0.4, 0.3, H, 0.4, STONE);
    b.add(0, H - 0.5, D - 0.4, W, 0.5, 0.4, STONE);
    b.add(-0.3, H, -0.3, W + 0.6, 0.12, D + 0.6, WOOD);
    for (let k = 0; k < 3; k++) { const i = 0.1 + k * 0.45; b.add(i - 0.2, H + 0.12 + k * 0.2, i - 0.2, W - i * 2 + 0.4, 0.2, D - i * 2 + 0.4, k % 2 ? '#b85a32' : '#a85030'); }
    // El caballete con el retrato: paisaje azulado, figura oscura, cara clara
    const ex = W * 0.3;
    b.add(ex, 0, 1.6, 0.06, 1.7, 0.06, WOOD); b.add(ex + 0.8, 0, 1.6, 0.06, 1.7, 0.06, WOOD);
    b.add(ex - 0.05, 0.6, 1.7, 0.95, 1.15, 0.05, '#6a8a8a', { noLine: true });
    b.add(ex + 0.15, 0.6, 1.73, 0.55, 0.65, 0.04, '#3a2a1e', { noLine: true });
    b.add(ex + 0.32, 1.22, 1.73, 0.22, 0.26, 0.04, '#d8b088', { noLine: true });
    b.add(ex + 0.28, 1.42, 1.735, 0.3, 0.14, 0.04, '#2a1e16', { noLine: true });
    // Mesa con papeles y la maqueta colgando
    b.add(W * 0.6, 0.75, 0.8, 1.4, 0.08, 0.8, WOOD); for (const [x, z] of [[0.6, 0.85], [0.6, 1.5], [0.6 + 1.3 / W, 0.85]]) b.add(W * x, 0, z, 0.08, 0.75, 0.08, WOOD);
    for (let k = 0; k < 3; k++) b.add(W * 0.6 + 0.1 + k * 0.4, 0.83, 0.9 + (k % 2) * 0.2, 0.35, 0.02, 0.45, '#f0e4c0', { noLine: true });
    const mx = W * 0.65, mz = 2.2;
    b.add(mx + 0.4, 2.2, mz, 0.03, H - 2.2, 0.03, '#3a3a3a', { noLine: true });
    b.add(mx + 0.25, 2.1, mz - 0.2, 0.35, 0.12, 0.45, WOOD);
    b.add(mx - 0.6, 2.18, mz - 0.1, 0.85, 0.03, 0.35, '#e8d8b0'); b.add(mx + 0.6, 2.18, mz - 0.1, 0.85, 0.03, 0.35, '#e8d8b0');
    return { blocks: b };
  },

  /**
   * El muro de la Batalla de Anghiari (Salón de los Quinientos): una pared enorme con el boceto a medio pintar de
   * jinetes y caballos que pelean por un estandarte, en ocres y rojos sobre el revoque. Mira al sur.
   */
  mural_anghiari: (s) => {
    const W = s.w ?? 9;
    const b = new Blocks();
    b.add(0, 0, 0.6, W, 3.6, 0.3, '#e8dcc0');
    b.add(0.3, 0.9, 0.88, W - 0.6, 2.4, 0.04, '#d8c49a', { noLine: true });
    const INK = ['#6a3a1e', '#8a4a2a', '#a85a32', '#5a4a3a'];
    // Caballos encabritados y jinetes, en manchas y trazos
    const cx = W / 2;
    for (const [x, y, w, hh, k] of [[cx - 2.2, 1.3, 1.4, 0.6, 0], [cx - 2.4, 1.9, 0.4, 0.5, 0], [cx - 1, 1.6, 0.3, 0.8, 1], [cx + 0.6, 1.2, 1.5, 0.6, 2], [cx + 1.9, 1.8, 0.35, 0.5, 2], [cx + 0.5, 1.8, 0.3, 0.7, 3], [cx - 0.5, 2.4, 1.3, 0.12, 3], [cx - 0.1, 2.5, 0.1, 0.55, 1], [cx - 2.0, 1.0, 0.1, 0.35, 0], [cx - 1.3, 1.0, 0.1, 0.35, 0], [cx + 0.9, 0.95, 0.1, 0.3, 2], [cx + 1.8, 0.95, 0.1, 0.3, 2]] as const)
      b.add(x, y, 0.93, w, hh, 0.04, INK[k], { noLine: true });
    b.add(cx - 0.2, 2.95, 0.93, 0.6, 0.3, 0.04, '#c8402a', { noLine: true });
    b.add(0, 3.6, 0.55, W, 0.25, 0.4, '#c8b890');
    return { blocks: b };
  },

  // ----- Roma, 1508: la Capilla Sixtina, San Pedro en obra, el Castillo de Sant'Angelo y las casas del Borgo -----

  /**
   * La Capilla Sixtina por fuera: una caja alta y sobria de ladrillo, como una fortaleza, con almenas y un paseo
   * arriba, ventanas altas de arco y una puertita. Nadie diría que adentro está la bóveda más famosa del mundo. Mira al sur.
   */
  sixtina: (s) => {
    const W = s.w ?? 10, D = s.d ?? 4, H = 5.5;
    const b = new Blocks();
    const BR = '#c8906a', BR2 = '#b8805a';
    b.add(0, 0, 0, W, H, D, BR);
    for (let y = 1; y < H; y += 1.5) b.add(-0.125, y, -0.125, W + 0.25, 0.06, D + 0.25, BR2, { noLine: true });
    for (let x = 0.75; x < W - 0.5; x += 1.5) {
      b.add(x, 3.25, D + 0.01, 0.5, 1.25, 0.06, '#3a3a4a', { noLine: true });
      b.add(x + 0.125, 4.5, D + 0.01, 0.25, 0.125, 0.06, '#3a3a4a', { noLine: true });
    }
    b.add(W / 2 - 0.5, 0, D + 0.01, 1, 1.75, 0.06, '#4a3020');
    b.add(-0.125, H, -0.125, W + 0.25, 0.25, D + 0.25, BR2);
    for (let x = -0.125; x < W; x += 0.75) for (const z of [-0.125, D - 0.125]) b.add(x, H + 0.25, z, 0.375, 0.5, 0.25, BR);
    for (let z = 0.5; z < D - 0.4; z += 0.75) for (const x of [-0.125, W - 0.125]) b.add(x, H + 0.25, z, 0.25, 0.5, 0.375, BR);
    // El techo bajo, casi plano, de teja
    b.add(0.25, H, 0.25, W - 0.5, 0.5, D - 0.5, '#a85a3a');
    return { blocks: b };
  },

  /**
   * San Pedro en obra: al fondo, lo que queda de la basílica vieja (la nave de ladrillo con techo a dos aguas); al
   * frente, los cuatro pilares enormes de travertino de la basílica nueva de Bramante, a medio subir, con una grúa
   * de madera de rueda. Mira al sur.
   */
  san_pedro_obra: (s) => {
    const W = s.w ?? 10, D = s.d ?? 8;
    const b = new Blocks();
    const TRAV = '#e8e0c8', BR = '#b8805a';
    // La basílica vieja, al fondo
    b.add(0.5, 0, 0, W - 1, 3.5, D * 0.45, BR);
    for (let k = 0; k < 4; k++) b.add(0.5 + k * 0.6, 3.5 + k * 0.4, -0.1, W - 1 - k * 1.2, 0.4, D * 0.45 + 0.2, k % 2 ? '#a85a3a' : '#984e32');
    for (let x = 1; x < W - 1; x += 1.25) b.add(x, 2, D * 0.45 + 0.01, 0.5, 1, 0.06, '#3a3a4a', { noLine: true });
    // Los cuatro pilares nuevos, cada uno a distinta altura
    const z0 = D * 0.55;
    [[1, 4.5], [W - 3, 3.5], [1, 2.5], [W - 3, 5]].forEach(([x, h], i) => {
      const z = i < 2 ? z0 : D - 2;
      b.add(x, 0, z, 2, h, 1.75, TRAV);
      for (let y = 0.75; y < h; y += 1) b.add(x - 0.125, y, z - 0.125, 2.25, 0.125, 2, '#d0c8b0', { noLine: true });
    });
    // La grúa de rueda: un mástil, el brazo y la gran rueda donde caminan los obreros
    b.add(W / 2 - 0.15, 0, D - 1.2, 0.3, 6, 0.3, '#6a4a2a');
    b.add(W / 2 - 0.15, 5.7, D - 3.2, 0.25, 0.25, 4, '#6a4a2a');
    b.add(W / 2 - 0.05, 3.5, D - 3.1, 0.1, 2.2, 0.1, '#3a2a1a', { noLine: true });
    b.add(W / 2 - 0.4, 3.2, D - 3.2, 0.8, 0.4, 0.4, '#ece8e0');
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; b.add(W / 2 + 0.35, 1.25 + Math.sin(a) * 1, D - 1.05 + Math.cos(a) * 1, 0.2, 0.25, 0.25, '#7a5a3a'); }
    return { blocks: b };
  },

  /** Casa romana del Borgo: estuco ocre o rosado, ventanas con marco de piedra, persianas verdes y techo de teja. `h` = pisos. */
  casa_roma: (s) => {
    const W = s.w ?? 3, D = s.d ?? 3, F = s.h ?? 2 + ((s.x + s.z) % 2), H = F * 1.25;
    const b = new Blocks();
    const C = s.color ?? ['#e0b070', '#d89a70', '#e8c890', '#d8a888'][(s.x + s.z * 3) % 4];
    b.add(0, 0, 0, W, H, D, C);
    b.add(-0.125, 0, -0.125, W + 0.25, 0.5, D + 0.25, '#c8bca0');
    b.add(W / 2 - 0.375, 0, D + 0.01, 0.75, 1, 0.06, '#5a3a22');
    for (let f = 1; f < F; f++) for (let x = 0.5; x < W - 0.4; x += 1) {
      b.add(x - 0.0625, f * 1.25 + 0.25, D, 0.625, 0.75, 0.125, '#e8e0cc', { noLine: true });
      b.add(x, f * 1.25 + 0.375, D + 0.125, 0.5, 0.5, 0.125, (s.x + f) % 3 ? '#3a6a4a' : '#2a2a32', { noLine: true });
    }
    b.add(-0.12, H, -0.12, W + 0.24, 0.12, D + 0.24, '#c8bca0');
    for (let k = 0; k < 3; k++) b.add(-0.1 + k * 0.3, H + 0.12 + k * 0.2, -0.1 + k * 0.3, W + 0.2 - k * 0.6, 0.2, D + 0.2 - k * 0.6, k % 2 ? '#b85a3a' : '#a84e32');
    return { blocks: b };
  },

  /**
   * El Castillo de Sant'Angelo: la tumba del emperador Adriano, hecha fortaleza de los papas. Una base cuadrada con
   * bastiones en las esquinas, el gran tambor redondo de piedra y, arriba, la residencia con almenas y un mástil.
   */
  castel_santangelo: (s) => {
    const W = s.w ?? 5;
    const b = new Blocks();
    const ST = '#b8a888', DK = '#9a8a6a';
    const cx = W / 2, cz = W / 2;
    const oct = (r: number, y: number, h: number, c: string) => { const t = r * 0.414, m = r * 0.707; b.add(cx - r, y, cz - t, r * 2, h, t * 2, c); b.add(cx - t, y, cz - r, t * 2, h, r * 2, c); b.add(cx - m, y, cz - m, m * 2, h, m * 2, c); };
    b.add(0, 0, 0, W, 1.25, W, DK);
    for (const [x, z] of [[0, 0], [W - 1, 0], [0, W - 1], [W - 1, W - 1]]) b.add(x - 0.125, 0, z - 0.125, 1.25, 1.75, 1.25, ST);
    oct(W * 0.42, 1.25, 2.5, ST);
    for (let y = 1.75; y < 3.75; y += 0.5) oct(W * 0.42 + 0.125, y, 0.125, DK);
    oct(W * 0.25, 3.75, 1.5, '#c8b898');
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; b.add(cx + Math.cos(a) * W * 0.25 - 0.125, 5.25, cz + Math.sin(a) * W * 0.25 - 0.125, 0.25, 0.375, 0.25, '#c8b898'); }
    b.add(cx - 0.06, 5.25, cz - 0.06, 0.12, 1.75, 0.12, '#5a4a3a');
    b.add(cx + 0.06, 6.5, cz - 0.06, 0.75, 0.5, 0.06, '#e8c040', { noLine: true });
    b.add(cx - 0.5, 1.25, W + 0.01, 1, 1.5, 0.06, '#3a2a1a');
    return { blocks: b };
  },

  /** Bloques de mármol de Carrara apilados en la plaza: los que esperan para la tumba del papa Julio II. */
  bloques_marmol: (s) => {
    const W = s.w ?? 2, D = s.d ?? 2;
    const b = new Blocks();
    const M = ['#f0ece4', '#e4e0d6', '#ece6da'];
    b.add(0.1, 0, 0.1, W * 0.6, 0.75, D - 0.2, M[0]);
    b.add(W * 0.6 + 0.1, 0, 0.25, W * 0.35, 1, D * 0.5, M[1]);
    b.add(0.25, 0.75, 0.25, W * 0.45, 0.6, D * 0.55, M[2]);
    b.add(W * 0.5, 0, D * 0.6, W * 0.4, 0.5, D * 0.35, M[0]);
    return { blocks: b };
  },

  /** El obelisco del Vaticano: una aguja de granito egipcio, al costado de la basílica vieja, con una esfera arriba. */
  obelisco: () => {
    const b = new Blocks();
    b.add(0, 0, 0, 1, 0.5, 1, '#c8bca0');
    for (let k = 0; k < 8; k++) { const w = 0.5 - k * 0.04; b.add(0.5 - w / 2, 0.5 + k * 0.6, 0.5 - w / 2, w, 0.6, w, '#b88a6a'); }
    b.add(0.375, 5.3, 0.375, 0.25, 0.25, 0.25, GOLD, { glow: true });
    return { blocks: b };
  },

  /**
   * El andamio de la Sixtina, como lo diseñó Miguel Ángel: no apoya en el piso, sale de agujeros en lo alto de los
   * muros y forma un puente de madera en escalones. Aquí, contra el muro del fondo: los postes, las plataformas, una
   * escalera, cubos de yeso y, arriba, un pedazo de bóveda ya pintado y otro todavía en blanco.
   */
  andamio_sixtina: (s) => {
    const W = s.w ?? 19, D = s.d ?? 2;
    const b = new Blocks();
    const WOOD = '#8a6a3a';
    for (let x = 0.25; x < W; x += 2.5) b.add(x, 0, 0.25, 0.25, 4.5, 0.25, WOOD);
    for (let x = 0.25; x < W; x += 2.5) b.add(x, 0, D - 0.5, 0.25, 4.5, 0.25, WOOD);
    for (const y of [1.5, 3]) b.add(0, y, 0, W, 0.25, D, y > 2 ? '#9a7a4a' : WOOD);
    for (let k = 0; k < 6; k++) b.add(W - 1.5, k * 0.5, D - 0.5 - k * 0.2, 1, 0.12, 0.25, WOOD);
    for (const x of [3, 9, 14]) { b.add(x, 3.25, 0.5, 0.5, 0.5, 0.5, '#ece8e0'); b.add(x + 0.125, 3.75, 0.625, 0.25, 0.06, 0.25, '#f8f4ec', { noLine: true }); }
    // La bóveda: lo pintado (figuras y marcos) y lo que falta (yeso blanco)
    b.add(0, 4.5, -0.25, W, 0.25, D + 0.5, '#e8dcc0');
    const PAL = ['#e8b890', '#8ab8e0', '#c84a3a', '#3a6ab8', '#d8a070', '#e8e4dc'];
    for (let x = 0; x < W * 0.6; x += 1) b.add(x + 0.1, 4.4, 0.25, 0.8, 0.1, D - 0.5, PAL[Math.floor(x) % PAL.length], { noLine: true });
    for (let x = 0; x < W * 0.6; x += 3) b.add(x, 4.35, 0, 0.12, 0.15, D, '#b8a888', { noLine: true });
    return { blocks: b };
  },

  /** La transenna: el cancel de mármol que divide la capilla en dos, bajo y con barandas. Va a lo ancho. */
  transenna: (s) => {
    const W = s.w ?? 8;
    const b = new Blocks();
    b.add(0, 0, 0.25, W, 0.75, 0.5, '#ece8e0');
    for (let x = 0.125; x < W; x += 0.5) b.add(x, 0.75, 0.375, 0.125, 0.75, 0.125, '#e0dad0');
    b.add(0, 1.5, 0.25, W, 0.125, 0.5, '#ece8e0');
    for (let x = 0; x < W; x += 2) b.add(x, 1.625, 0.375, 0.25, 0.5, 0.25, '#e8c040', { glow: true });
    return { blocks: b };
  },

  // ----- Cusco, 1450: las casas de piedra, el Coricancha, Sacsayhuamán, las colcas, el ushnu y las llamas -----

  /**
   * Casa inca de una kancha: muros de piedra ajustada en hiladas, puerta trapezoidal (más angosta arriba, para
   * aguantar los temblores), dos hornacinas trapezoidales y un techo alto de paja (ichu) a cuatro aguas. Mira al sur.
   */
  casa_inca: (s) => {
    const W = s.w ?? 3, D = s.d ?? 3, H = 1.8 + ((s.x + s.z) % 2) * 0.25;
    const b = new Blocks();
    const ST = s.color ?? '#a09a8c', DK = '#7a7468', ICHU = '#c8a858', ICHU2 = '#b8984a';
    b.add(0, 0, 0, W, H, D, ST);
    for (let y = 0.4; y < H; y += 0.5) b.add(-0.125, y, -0.125, W + 0.25, 0.125, D + 0.25, DK, { noLine: true });
    trapecio(b, W / 2, 0, D + 0.01, 1, 0.5, 1.5, '#2a2018');
    if (W >= 3) for (const x of [0.625, W - 0.625]) trapecio(b, x, 0.75, D + 0.01, 0.5, 0.25, 0.5, '#3a3228');
    const steps = 6;
    for (let k = 0; k < steps; k++) {
      const ix = (W / 2) * (k / steps) * 0.92, iz = (D / 2) * (k / steps) * 0.92;
      b.add(-0.22 + ix, H + k * 0.3, -0.22 + iz, W + 0.44 - ix * 2, 0.3, D + 0.44 - iz * 2, k % 2 ? ICHU : ICHU2);
    }
    return { blocks: b };
  },

  /**
   * El Coricancha, el templo del Sol: muros de piedra finísima, sin mezcla, con una franja de láminas de oro arriba;
   * puertas trapezoidales y techos de paja. Al oeste, el muro curvo, la obra más perfecta de los canteros incas.
   * Sobre la entrada, el disco de Inti. Mira al sur.
   */
  coricancha: (s) => {
    const W = s.w ?? 7, D = s.d ?? 5, H = 2.6;
    const b = new Blocks();
    const ST = '#6a6a66', DK = '#565652', ICHU = '#c8a858', ICHU2 = '#b8984a';
    const R = D / 2, x0 = R;
    // El muro curvo, al oeste
    for (let k = 0; k <= 24; k++) {
      const a = Math.PI / 2 + (k / 24) * Math.PI, x = x0 + Math.cos(a) * R, z = R + Math.sin(a) * R;
      b.add(x - 0.25, 0, z - 0.25, 0.5, H, 0.5, k % 2 ? ST : DK, { noLine: true });
    }
    b.add(x0 - R * 0.6, 0, 0.4, R * 0.6 + 0.2, H, D - 0.8, ST, { noLine: true });
    // El cuerpo del templo
    b.add(x0, 0, 0, W - x0, H, D, ST);
    for (let y = 0.35; y < H; y += 0.5) b.add(x0, y, -0.125, W - x0 + 0.125, 0.125, D + 0.25, DK, { noLine: true });
    // La franja de oro
    b.add(x0 - 0.04, H - 0.45, -0.04, W - x0 + 0.08, 0.3, D + 0.08, GOLD, { glow: true, noLine: true });
    for (let k = 0; k <= 24; k++) {
      const a = Math.PI / 2 + (k / 24) * Math.PI, x = x0 + Math.cos(a) * (R + 0.02), z = R + Math.sin(a) * (R + 0.02);
      b.add(x - 0.26, H - 0.45, z - 0.26, 0.52, 0.3, 0.52, GOLD, { glow: true, noLine: true });
    }
    // Puertas trapezoidales
    for (let x = x0 + 1; x < W - 0.6; x += 1.6) trapecio(b, x, 0, D + 0.01, 1, 0.5, 1.5, '#2a2018');
    // Techos de paja
    const steps = 6, RW = W - x0;
    for (let k = 0; k < steps; k++) {
      const ix = (RW / 2) * (k / steps) * 0.9, iz = (D / 2) * (k / steps) * 0.9;
      b.add(x0 - 0.2 + ix, H + k * 0.34, -0.2 + iz, RW + 0.4 - ix * 2, 0.34, D + 0.4 - iz * 2, k % 2 ? ICHU : ICHU2);
    }
    for (let k = 0; k < 4; k++) { const r = R * (1 - k / 4) + 0.2; b.add(x0 - r, H + k * 0.34, R - r, r * 1.1, 0.34, r * 2, k % 2 ? ICHU : ICHU2); }
    // El disco de Inti, de oro, sobre la puerta del medio
    const xm = x0 + 1 + 1.6 * Math.floor((W - 0.6 - x0 - 1) / 1.6 / 2);
    b.add(xm - 0.25, 1.625, D + 0.02, 0.5, 0.5, 0.08, GOLD, { glow: true });
    b.add(xm - 0.375, 1.75, D + 0.01, 0.75, 0.25, 0.06, '#d8a830', { glow: true, noLine: true });
    return { blocks: b };
  },

  /**
   * Las murallas de Sacsayhuamán: tres muros en zigzag, uno detrás de otro y cada uno más alto, de piedras enormes
   * que encajan sin mezcla. En 1450 todavía se están construyendo: arriba quedan piedras sueltas y una rampa de tierra.
   */
  sacsayhuaman: (s) => {
    const W = s.w ?? 15, D = s.d ?? 4;
    const b = new Blocks();
    const STONES = ['#8a8478', '#9a9488', '#7e786c', '#948e80'];
    const rnd = (n: number) => { const t = Math.sin(n * 12.9898 + (s.x + s.z) * 78.233) * 43758.5453; return t - Math.floor(t); };
    for (let k = 0; k < 3; k++) {
      const zb = D - 1 - k * ((D - 1) / 3), top = 1.3 + k * 1.1, step = 0.5;
      for (let x = 0; x < W; x += step) {
        // El diente del zigzag: sale y entra cada 3 casillas
        const ph = (x % 3) / 3, p = (ph < 0.5 ? ph : 1 - ph) * 1.2;
        const z0 = zb - p, depth = 0.9 + p;
        // Dos o tres piedras por columna, la de abajo más grande
        let y = 0;
        const cuts = [top * (0.45 + rnd(x * 7 + k) * 0.25), top];
        for (const [i, yc] of cuts.entries()) { b.add(x, y, z0, step, yc - y, depth, STONES[Math.floor(rnd(x * 3 + k * 11 + i) * 4)]); y = yc; }
      }
    }
    // Piedras sueltas arriba y la rampa de tierra, de la obra que sigue
    b.add(W * 0.7, 3.5, 0.2, 1.4, 0.9, 1, '#8a8478');
    b.add(W * 0.75, 3.5, 1.1, 0.9, 0.6, 0.6, '#9a9488');
    for (let k = 0; k < 6; k++) b.add(W - 2 + k * 0.05, 0, D - 0.2 - k * 0.6, 1.6, 0.6 * (k + 1), 0.6, '#a8885a');
    return { blocks: b };
  },

  /** Colca: un depósito redondo de piedra y barro con techo cónico de paja, donde se guardaban maíz, papa y chuño. */
  colca: (s) => {
    const W = s.w ?? 1;
    const b = new Blocks();
    const cx = W / 2, cz = W / 2, r = W * 0.42;
    const oct = (rr: number, y: number, h: number, c: string) => { const t = rr * 0.414, m = rr * 0.707; b.add(cx - rr, y, cz - t, rr * 2, h, t * 2, c); b.add(cx - t, y, cz - rr, t * 2, h, rr * 2, c); b.add(cx - m, y, cz - m, m * 2, h, m * 2, c); };
    oct(r, 0, 0.875, '#b89a72');
    b.add(cx - 0.125, 0.5, cz + r - 0.02, 0.25, 0.25, 0.06, '#2a2018');
    for (let k = 0; k < 3; k++) oct((r + 0.12) * (1 - k / 3.5), 0.875 + k * 0.125, 0.125, k % 2 ? '#c8a858' : '#b8984a');
    return { blocks: b };
  },

  /** El ushnu de la plaza de Huacaypata: una plataforma de piedra en tres escalones, con el asiento del Inca arriba. */
  ushnu: (s) => {
    const W = s.w ?? 3, D = s.d ?? 3;
    const b = new Blocks();
    for (let k = 0; k < 3; k++) b.add(k * 0.4, k * 0.4, k * 0.4, W - k * 0.8, 0.4, D - k * 0.8, k % 2 ? '#9a9488' : '#8a8478');
    b.add(W / 2 - 0.4, 1.2, D / 2 - 0.3, 0.8, 0.35, 0.6, '#7a7468');
    b.add(W / 2 - 0.4, 1.55, D / 2 - 0.3, 0.8, 0.4, 0.12, '#7a7468');
    b.add(W / 2 - 0.25, 1.2, D / 2 - 0.2, 0.5, 0.06, 0.4, GOLD, { glow: true, noLine: true });
    return { blocks: b };
  },

  /** Una llama, con borlas de colores en las orejas. Va sobre una casilla 'Z'; `color` cambia el pelaje. */
  llama: (s) => {
    const b = new Blocks();
    const C = s.color ?? '#f0e8d8', DK = '#3a2a1a';
    b.add(0.3, 0.55, 0.15, 0.4, 0.4, 0.7, C);
    for (const [x, z] of [[0.32, 0.18], [0.58, 0.18], [0.32, 0.72], [0.58, 0.72]]) b.add(x, 0, z, 0.1, 0.55, 0.1, C);
    b.add(0.4, 0.9, 0.72, 0.2, 0.55, 0.2, C);
    b.add(0.38, 1.4, 0.7, 0.24, 0.2, 0.36, C);
    b.add(0.44, 1.45, 1.05, 0.12, 0.1, 0.04, DK, { noLine: true });
    for (const x of [0.38, 0.56]) { b.add(x, 1.6, 0.72, 0.06, 0.18, 0.06, C, { noLine: true }); b.add(x - 0.01, 1.62, 0.79, 0.08, 0.08, 0.06, ['#c8402a', '#e8c040'][x > 0.5 ? 1 : 0], { noLine: true }); }
    b.add(0.45, 0.85, 0.08, 0.1, 0.12, 0.08, C, { noLine: true });
    return { blocks: b };
  },


  // ----- Giza, hacia 2560 a. C.: la Gran Pirámide en obra, las de las reinas, mastabas, templos y el pueblo -----

  /**
   * La Gran Pirámide de Keops, a medio hacer: hiladas de bloques que se achican hacia arriba (seked de 5 palmos y
   * medio). Las de abajo ya tienen el revestimiento blanco de caliza de Tura; arriba se ve el núcleo, más oscuro, y la
   * plataforma de la obra con bloques sueltos y un trineo. En la última fila, la rampa de adobe y escombro que sube
   * pegada a la cara sur, de este a oeste.
   */
  gran_piramide: (s) => {
    const W = s.w ?? 11, D = s.d ?? 12, P = Math.min(W, D - 1);
    const b = new Blocks();
    const CASE = ['#f2ead6', '#ece2ca'], CORE = ['#c8b48a', '#bca878'];
    const STEP = 0.5, IN = 0.375, N = 9;
    for (let k = 0; k < N; k++) {
      const i = k * IN, cased = k < 4;
      b.add(i, k * STEP, i, P - i * 2, STEP, P - i * 2, (cased ? CASE : CORE)[k % 2], cased ? { noLine: true } : {});
    }
    // Arriba, la obra: bloques sueltos, un trineo y la marca del centro
    const top = N * STEP, t0 = N * IN;
    b.add(t0 + 0.25, top, t0 + 0.25, 1, 0.5, 0.75, CORE[0]);
    b.add(P - t0 - 1.375, top, t0 + 0.5, 0.875, 0.5, 1, CORE[1]);
    b.add(P / 2 - 0.5, top, P - t0 - 1.25, 1, 0.125, 0.25, '#8a6a3a'); b.add(P / 2 - 0.5, top, P - t0 - 0.625, 1, 0.125, 0.25, '#8a6a3a');
    b.add(P / 2 - 0.375, top + 0.125, P - t0 - 1.25, 0.75, 0.5, 0.875, CASE[0]);
    b.add(P / 2 - 0.0625, top, P / 2 - 0.0625, 0.125, 0.75, 0.125, '#c8402a');
    // La rampa: sube de este a oeste, apoyada en la cara sur
    if (D > P) {
      for (let x = 0.5; x < P; x += 0.25) {
        const h = Math.round(((P - x) / P) * 2.5 * 8) / 8;
        const lean = Math.floor((h / STEP) * IN * 8) / 8;
        b.add(x, 0, P - lean, 0.25, Math.max(0.125, h), D - P + lean, '#c8a878', { noLine: true });
      }
    }
    return { blocks: b };
  },

  /**
   * Las gradas de la Gran Pirámide vistas desde la cima (arena del eco): hiladas que bajan alrededor de la plataforma
   * de la obra, cada una más ancha y más baja. Va con `y` en el fondo del vacío; `h` es cuánto sube hasta la cima y
   * la plataforma ocupa el centro, con 3 casillas de margen a cada lado.
   */
  gradas_cima: (s) => {
    const W = s.w ?? 21, H = s.h ?? 5, M = 3;
    const b = new Blocks();
    const C = ['#c8b48a', '#bca878', '#f2ead6', '#ece2ca'];
    for (let k = 1; k <= M; k++) {
      const top = Math.round((H - k * 1.25) * 8) / 8;
      b.add(M - k, 0, M - k, W - 2 * (M - k), top, W - 2 * (M - k), C[(k - 1) % 2 + (k === M ? 2 : 0)], { noLine: true });
    }
    return { blocks: b };
  },

  /** Pirámide de una reina: chica y terminada, con todo su revestimiento blanco. */
  piramide_reina: (s) => {
    const W = s.w ?? 3;
    const b = new Blocks();
    for (let k = 0; k < 6; k++) { const i = k * 0.25; b.add(i, k * 0.375, i, W - i * 2, 0.375, W - i * 2, k % 2 ? '#ece2ca' : '#f2ead6', { noLine: true }); }
    return { blocks: b };
  },

  /**
   * Mastaba: la tumba de un noble, un banco grande de piedra con los muros inclinados y el techo plano. En la cara
   * este, la puerta falsa por donde el alma sale a buscar sus ofrendas. `color`: el enlucido.
   */
  mastaba: (s) => {
    const W = s.w ?? 3, D = s.d ?? 2;
    const b = new Blocks();
    const C = s.color ?? '#e6dac0', DK = '#c8b896';
    b.add(0, 0, 0, W, 0.5, D, C);
    b.add(0.125, 0.5, 0.125, W - 0.25, 0.5, D - 0.25, C);
    b.add(0.25, 1, 0.25, W - 0.5, 0.25, D - 0.5, DK);
    // La puerta falsa, en la cara este, y la mesa de ofrendas
    b.add(W - 0.125 + 0.01, 0.125, D / 2 - 0.375, 0.125, 0.875, 0.75, DK, { noLine: true });
    b.add(W - 0.01, 0.25, D / 2 - 0.125, 0.06, 0.625, 0.25, '#3a2a1a', { noLine: true });
    b.add(W + 0.125, 0, D / 2 - 0.25, 0.375, 0.25, 0.5, '#c8b896');
    return { blocks: b };
  },

  /**
   * Templo de la pirámide (el funerario, pegado a la cara este, o el del valle, junto al puerto): muros de caliza
   * blanca, un pórtico de pilares de granito rojo de Asuán y el piso de basalto negro. El pórtico mira al norte o al
   * sur según `rot` (0: sur, 2: norte), y la calzada llega por ahí.
   */
  templo_egipcio: (s) => {
    const W = s.w ?? 3, D = s.d ?? 5;
    const b = new Blocks();
    const C = s.color ?? '#ece2ca', GR = '#b85a4a', BAS = '#2a2a2e';
    const front = s.rot === 2 ? 0 : D - 1;
    b.add(0, 0, 0, W, 0.125, D, BAS);
    // Muros, menos el pórtico
    for (let z = 0; z < D; z++) {
      if (z === front) continue;
      b.add(0, 0.125, z, W, 1.75, 1, C);
    }
    b.add(-0.125, 1.875, -0.125, W + 0.25, 0.25, D + 0.25, C);
    // El pórtico: pilares de granito y la sombra de la entrada
    for (let x = 0.25; x < W; x += 1) b.add(x, 0.125, front + 0.25, 0.5, 1.75, 0.5, GR);
    b.add(W / 2 - 0.375, 0.125, front === 0 ? 0.875 : front - 0.01 + 0.125, 0.75, 1.25, 0.125, '#3a2a1a', { noLine: true });
    return { blocks: b };
  },

  /** Casa del pueblo de los constructores: adobe, techo plano de vigas de palmera con estera, puerta y escalera al techo. */
  casa_obreros: (s) => {
    const W = s.w ?? 2, D = s.d ?? 2, H = 1.375 + ((s.x + s.z) % 2) * 0.25;
    const b = new Blocks();
    const C = s.color ?? '#b89068', DK = '#9a7450';
    b.add(0, 0, 0, W, H, D, C);
    b.add(-0.125, H, -0.125, W + 0.25, 0.125, D + 0.25, '#c8a870');
    for (let x = 0.25; x < W; x += 0.5) b.add(x, H - 0.125, D + 0.01, 0.125, 0.125, 0.125, '#7a5a38', { noLine: true });
    b.add(W / 2 - 0.25, 0, D + 0.01, 0.5, 1, 0.06, '#3a2a1a', { noLine: true });
    for (let k = 0; k < 4; k++) b.add(W + 0.01, k * (H / 4), 0.25 + k * 0.25, 0.25, H / 4, 0.25, DK);
    return { blocks: b };
  },

  /**
   * Panadería del pueblo: el patio de adobe con los moldes de pan (bedja), campanas de barro que se apilan sobre el
   * fuego, y las tinajas de la cerveza. Pan y cerveza eran el sueldo de los constructores.
   */
  panaderia: (s) => {
    const W = s.w ?? 3, D = s.d ?? 2;
    const b = new Blocks();
    const C = '#b89068', POT = '#a85a3a', POT2 = '#c87a4a';
    b.add(0, 0, 0, W, 1.5, 0.5, C);
    b.add(0, 0, 0, 0.5, 1, D, C);
    b.add(W - 0.5, 0, 0, 0.5, 1, D, C);
    b.add(-0.125, 1.5, -0.125, W + 0.25, 0.125, 0.75, '#c8a870');
    // El fuego y las campanas de pan
    b.add(0.75, 0, 0.75, 1.25, 0.125, 0.75, '#3a2a1a');
    b.add(0.875, 0.125, 0.875, 0.25, 0.125, 0.25, '#ff8a30', { glow: true, noLine: true });
    for (const [x, z, y] of [[0.75, 0.75, 0.125], [1.25, 0.75, 0.125], [1, 1, 0.5]] as [number, number, number][]) {
      b.add(x, y, z, 0.375, 0.375, 0.375, POT); b.add(x + 0.125, y + 0.375, z + 0.125, 0.125, 0.125, 0.125, POT2);
    }
    // Las tinajas de cerveza
    for (const x of [W - 1.125, W - 0.75]) { b.add(x, 0, D - 0.625, 0.375, 0.625, 0.375, POT2); b.add(x + 0.0625, 0.625, D - 0.5625, 0.25, 0.125, 0.25, POT); }
    return { blocks: b };
  },

  /** Barca del Nilo: casco largo de madera con proa y popa altas, mástil, vela y un bloque de Tura de carga. Va sobre el agua. */
  barca: (s) => {
    const L = s.d ?? 3;
    const b = new Blocks();
    const WD = '#9a6a3a', WD2 = '#7a5028';
    // La base es la del agua (más baja): el casco asoma por encima
    const y0 = 0.375;
    b.add(0.125, y0, 0.25, 0.75, 0.375, L - 0.5, WD);
    b.add(0.25, y0 + 0.25, 0, 0.5, 0.375, 0.25, WD2); b.add(0.25, y0 + 0.25, L - 0.25, 0.5, 0.5, 0.25, WD2);
    b.add(0.4375, y0 + 0.375, L / 2 - 0.0625, 0.125, 2, 0.125, WD2);
    b.add(0.0625, y0 + 1, L / 2 + 0.0625, 0.875, 1.25, 0.06, '#f0e8d0', { noLine: true });
    b.add(0.3125, y0 + 0.375, 0.5, 0.375, 0.375, 0.625, '#f2ead6');
    return { blocks: b };
  },

  /** Trineo de la obra: patines de madera, un bloque de caliza atado y la jarra de agua para mojar la arena (así resbala). */
  trineo: (s) => {
    const W = s.w ?? 1, D = s.d ?? 2;
    const b = new Blocks();
    const WD = '#8a6a3a', ST = s.color ?? '#d8c8a0';
    for (const x of [0.125, W - 0.25]) b.add(x, 0, 0, 0.125, 0.125, D, WD);
    b.add(0.125, 0.125, 0.25, W - 0.25, 0.125, D - 0.5, WD);
    b.add(0.125, 0.25, 0.375, W - 0.25, 0.625, D - 0.75, ST);
    b.add(0, 0.5, D / 2 - 0.0625, W, 0.125, 0.125, '#c8a868', { noLine: true });
    b.add(W / 2 - 0.125, 0, D + 0.125, 0.25, 0.375, 0.25, '#a85a3a');
    return { blocks: b };
  },

  /** El piramidión: la piedra de la punta, cubierta de electro (oro y plata), esperando en su trineo. */
  piramidion: (s) => {
    const W = s.w ?? 2;
    const b = new Blocks();
    for (const x of [0.125, W - 0.375]) b.add(x, 0, 0, 0.25, 0.125, W, '#8a6a3a');
    for (let k = 0; k < 6; k++) { const i = 0.125 + k * 0.125; b.add(i, 0.125 + k * 0.25, i, W - i * 2, 0.25, W - i * 2, k > 2 ? GOLD : '#e8d8a8', { glow: k > 2, noLine: true }); }
    return { blocks: b };
  },

  /** Bloques de caliza recién sacados de la cantera, con las marcas de las cuadrillas en ocre rojo. */
  bloques_caliza: (s) => {
    const W = s.w ?? 2, D = s.d ?? 2;
    const b = new Blocks();
    const M = ['#d8c8a0', '#ccbc92', '#e0d0a8'];
    b.add(0.125, 0, 0.125, W * 0.5, 0.75, D - 0.25, M[0]);
    b.add(W * 0.5 + 0.25, 0, 0.25, W * 0.375, 0.625, D * 0.5, M[1]);
    b.add(0.25, 0.75, 0.375, W * 0.375, 0.5, D * 0.5, M[2]);
    b.add(0.375, 0.25, D - 0.125 + 0.01, 0.375, 0.25, 0.06, '#c8402a', { noLine: true });
    return { blocks: b };
  },

  // ----- Maguncia, hacia 1450: el Dom, las casas de entramado, el taller de Gutenberg, las viñas y el Rin -----

  /**
   * El Dom de San Martín: la catedral románica de arenisca roja, larga de oeste a este, con la gran torre del oeste,
   * la del este (más baja), torrecillas de escalera a los lados, ventanas en arco redondo, el friso de arquillos bajo
   * el techo de pizarra y, al centro del costado, el portal con las puertas de bronce del arzobispo Willigis. Mira al sur.
   */
  dom_maguncia: (s) => {
    const W = s.w ?? 11, D = s.d ?? 7;
    const b = new Blocks();
    const RED = '#b0503a', RED_D = '#94402e', RED_L = '#c8705a', SLATE = '#4e5058', SLATE_D = '#44464e', WIN = '#2e2a36';
    const z0 = 1.25, z1 = D - 1.25, H = 4.5;
    // Zócalo y nave
    b.add(1.875, 0, z0 - 0.125, W - 3.75, 0.375, z1 - z0 + 0.25, RED_D);
    b.add(2, 0.375, z0, W - 4, H - 0.375, z1 - z0, RED);
    // Naves laterales, más bajas, con su techo de una sola agua
    for (const [za, zb] of [[z0 - 0.75, z0], [z1, z1 + 0.75]] as const) {
      b.add(2.125, 0, za, W - 4.25, 2.5, zb - za, RED);
      for (let k = 0; k < 3; k++) b.add(2.125, 2.5 + k * 0.25, za < z0 ? za + k * 0.25 : za, W - 4.25, 0.25, 0.75 - k * 0.25, k % 2 ? SLATE_D : SLATE);
    }
    // Contrafuertes, ventanas en arco y friso de arquillos (en la cara sur de la nave lateral y de la nave)
    for (let x = 2.5; x < W - 2.25; x += 1) {
      b.add(x - 0.0625, 0, z1 + 0.75, 0.125, 2.375, 0.125, RED_D);
      b.add(x + 0.25, 0.75, z1 + 0.75, 0.375, 1.0, 0.0625, WIN, { noLine: true });
      b.add(x + 0.3125, 1.75, z1 + 0.75, 0.25, 0.125, 0.0625, WIN, { noLine: true });
      b.add(x + 0.25, 3.25, z1, 0.375, 0.75, 0.0625, WIN, { noLine: true });
      b.add(x + 0.125, 4.125, z1, 0.625, 0.125, 0.0625, RED_L, { noLine: true });
    }
    // Techo de la nave: dos aguas, cumbrera de oeste a este
    for (let k = 0; k < 6; k++) { const i = k * ((z1 - z0) / 12); b.add(1.875, H + k * 0.375, z0 - 0.125 + i, W - 3.75, 0.375, z1 - z0 + 0.25 - i * 2, k % 2 ? SLATE_D : SLATE); }
    // El portal del mercado, con las puertas de bronce
    const pm = W / 2 - 0.75;
    b.add(pm - 0.125, 0, z1 + 0.75, 1.75, 2.25, 0.25, RED_L);
    b.add(pm + 0.25, 0, z1 + 1.0, 1.0, 1.5, 0.0625, '#8a6a2a', { noLine: true });
    b.add(pm + 0.6875, 0, z1 + 1.0625, 0.125, 1.5, 0.0625, '#6a4a1a', { noLine: true });
    for (let k = 0; k < 3; k++) b.add(pm - 0.125 + k * 0.25, 2.25 + k * 0.25, z1 + 0.75, 1.75 - k * 0.5, 0.25, 0.25, k % 2 ? RED : RED_L);
    // Torre grande del oeste: cuadrada, con su remate escalonado y la cruz
    const tower = (x0: number, w: number, h: number, roofK: number) => {
      const zc = D / 2 - w / 2;
      b.add(x0, 0, zc, w, h, w, RED);
      b.add(x0 - 0.125, 0, zc - 0.125, w + 0.25, 0.5, w + 0.25, RED_D);
      for (let y = 1.5; y < h - 0.5; y += 1.5) {
        b.add(x0 - 0.0625, y, zc - 0.0625, w + 0.125, 0.125, w + 0.125, RED_L);
        for (const u of [w / 2 - 0.375, w / 2 + 0.125]) b.add(x0 + u, y + 0.375, zc + w, 0.25, 0.75, 0.0625, WIN, { noLine: true });
      }
      for (let k = 0; k < roofK; k++) { const r = (w / 2) * (1 - k / roofK) + 0.0625; b.add(x0 + w / 2 - r, h + k * 0.5, zc + w / 2 - r, r * 2, 0.5, r * 2, k % 2 ? SLATE_D : SLATE); }
      b.add(x0 + w / 2 - 0.0625, h + roofK * 0.5, zc + w / 2 - 0.0625, 0.125, 0.75, 0.125, GOLD, { glow: true });
      b.add(x0 + w / 2 - 0.25, h + roofK * 0.5 + 0.375, zc + w / 2 - 0.0625, 0.5, 0.125, 0.125, GOLD, { glow: true });
    };
    tower(0, 2.25, 7.5, 5);
    tower(W - 2, 2, 6, 4);
    // Torrecillas de escalera, pegadas a los costados de cada torre, con su capuchón de pizarra
    for (const [xc, w] of [[1.125, 2.25], [W - 1, 2]] as const) for (const z of [D / 2 - w / 2 - 0.625, D / 2 + w / 2 - 0.125]) {
      b.add(xc - 0.375, 0, z, 0.75, 5.25, 0.75, RED_D);
      b.add(xc - 0.4375, 2.5, z - 0.0625, 0.875, 0.125, 0.875, RED_L);
      for (let k = 0; k < 3; k++) { const r = 0.4375 - k * 0.125; b.add(xc - r, 5.25 + k * 0.375, z + 0.375 - r, r * 2, 0.375, r * 2, k % 2 ? SLATE_D : SLATE); }
    }
    return { blocks: b };
  },

  /**
   * Casa de entramado (Fachwerk) de Maguncia: planta baja de yeso, piso alto que sobresale un poco hacia la calle,
   * vigas de roble oscuro con cruces de San Andrés, ventanitas y un hastial empinado hacia la calle. `h` = pisos
   * altos (1 o 2). Mira al sur.
   */
  casa_entramado: (s) => {
    const W = s.w ?? 3, D = s.d ?? 3, n = s.h ?? 1 + ((s.x * 3 + s.z) % 2);
    const b = new Blocks();
    const WALL = s.color ?? ['#ece2cc', '#e8d4b4', '#f0e8d8', '#e6c8a8', '#e0dcc8'][(s.x * 2 + s.z) % 5];
    const BEAM = '#4a3020', WIN = '#34404e';
    const ROOF = (s.x + s.z) % 3 === 0 ? ['#5a5a62', '#4e4e56'] : ['#9a4a32', '#88402c'];
    const H1 = 1.5, H2 = 1.25;
    b.add(-0.0625, 0, -0.0625, W + 0.125, 0.25, D + 0.125, '#9a8a78');
    b.add(0, 0.25, 0, W, H1 - 0.25, D, WALL);
    // Planta baja: puerta, ventana y postes
    b.add(0.375, 0, D, 0.625, 1.125, 0.0625, '#5a3a24', { noLine: true });
    b.add(1.375, 0.5, D, 0.5, 0.5, 0.0625, WIN, { noLine: true });
    for (const x of [0, W - 0.125]) b.add(x, 0.25, D, 0.125, H1 - 0.25, 0.0625, BEAM, { noLine: true });
    if (W > 2.5) b.add(W - 0.875, 0.5, D, 0.5, 0.5, 0.0625, WIN, { noLine: true });
    // Pisos altos, cada uno sobresale 1/8 más
    let y = H1;
    for (let f = 0; f < n; f++) {
      const out = 0.125 * (f + 1), fz = D + out;
      b.add(0, y, -out, W, H2, D + out * 2, WALL);
      b.add(-0.0625, y, fz, W + 0.125, 0.125, 0.0625, BEAM, { noLine: true });
      b.add(-0.0625, y + H2 - 0.125, fz, W + 0.125, 0.125, 0.0625, BEAM, { noLine: true });
      for (let x = 0; x <= W - 0.1; x += W / 4) {
        const px = Math.min(x, W - 0.125);
        b.add(px, y + 0.125, fz, 0.125, H2 - 0.25, 0.0625, BEAM, { noLine: true });
      }
      for (let k = 0; k < 4; k++) {
        const u = (W / 4) * k;
        if (k % 2 === 0) {
          // Ventana con su travesaño
          b.add(u + 0.1875, y + 0.375, fz, W / 4 - 0.375, 0.5, 0.0625, WIN, { noLine: true });
          b.add(u + 0.1875, y + 0.5625, fz + 0.0625, W / 4 - 0.375, 0.0625, 0.0625, BEAM, { noLine: true });
        } else {
          // Cruz de San Andrés, en escalones
          for (let j = 0; j < 4; j++) {
            const t = j / 3, yy = y + 0.1875 + t * (H2 - 0.5);
            b.add(u + 0.125 + t * (W / 4 - 0.375), yy, fz, 0.125, 0.125, 0.0625, BEAM, { noLine: true });
            b.add(u + W / 4 - 0.25 - t * (W / 4 - 0.375), yy, fz, 0.125, 0.125, 0.0625, BEAM, { noLine: true });
          }
        }
      }
      y += H2;
    }
    // Hastial hacia la calle (cumbrera de norte a sur) y tejado empinado
    const ov = 0.125 * n, K = 6, kh = 0.375;
    for (let k = 0; k < K; k++) {
      const i = (W / 2 / K) * k;
      b.add(i - 0.125, y + k * kh, -ov - 0.125, W - i * 2 + 0.25, kh, D + ov * 2 + 0.375, ROOF[k % 2]);
    }
    b.add(W / 2 - 0.0625, y, D + ov + 0.25, 0.125, kh * (K - 1), 0.0625, BEAM, { noLine: true });
    b.add(W / 2 + 0.125, y + 0.375, D + ov + 0.25, 0.25, 0.375, 0.0625, WIN, { noLine: true });
    // Chimenea
    b.add(W * 0.7, y + 0.5, D * 0.3, 0.375, kh * K, 0.375, '#8a6a5a');
    return { blocks: b };
  },

  /**
   * El Hof zum Humbrecht, el taller de Gutenberg: planta baja de arenisca con un portón en arco hacia el patio, piso
   * de entramado, techo largo de tejas con una buhardilla para subir el papel y, colgando, el letrero con un pliego
   * impreso. Mira al sur.
   */
  taller_imprenta: (s) => {
    const W = s.w ?? 6, D = s.d ?? 4;
    const b = new Blocks();
    const STONE = '#c89a80', STONE_D = '#a87a62', WALL = '#ece2cc', BEAM = '#4a3020', WIN = '#34404e';
    const H1 = 1.75, H2 = 1.375;
    b.add(0, 0, 0, W, H1, D, STONE);
    b.add(-0.0625, 0, -0.0625, W + 0.125, 0.375, D + 0.125, STONE_D);
    // El portón (casilla del medio, por donde se entra) y dos ventanas con reja
    const g0 = Math.floor(W / 2);
    b.add(g0, 0, D, 1, 1.375, 0.0625, '#2a1e16', { noLine: true });
    b.add(g0 - 0.125, 0, D, 0.125, 1.5, 0.125, STONE_D); b.add(g0 + 1, 0, D, 0.125, 1.5, 0.125, STONE_D);
    b.add(g0 - 0.125, 1.375, D, 1.25, 0.25, 0.125, STONE_D);
    for (const x of [0.625, W - 1.375]) { b.add(x, 0.625, D, 0.75, 0.625, 0.0625, WIN, { noLine: true }); for (let k = 1; k < 4; k++) b.add(x + k * 0.1875, 0.625, D + 0.0625, 0.0625, 0.625, 0.0625, '#2a2a2e', { noLine: true }); }
    // Piso de entramado, que sobresale
    b.add(0, H1, -0.125, W, H2, D + 0.25, WALL);
    const fz = D + 0.125;
    b.add(-0.0625, H1, fz, W + 0.125, 0.125, 0.0625, BEAM, { noLine: true });
    b.add(-0.0625, H1 + H2 - 0.125, fz, W + 0.125, 0.125, 0.0625, BEAM, { noLine: true });
    for (let x = 0; x < W; x += 1) {
      b.add(x, H1 + 0.125, fz, 0.125, H2 - 0.25, 0.0625, BEAM, { noLine: true });
      b.add(x + 0.3125, H1 + 0.4375, fz, 0.5, 0.5, 0.0625, WIN, { noLine: true });
    }
    b.add(W - 0.125, H1 + 0.125, fz, 0.125, H2 - 0.25, 0.0625, BEAM, { noLine: true });
    // Techo largo de tejas, cumbrera de oeste a este, con la buhardilla de la polea
    const y = H1 + H2, K = 6;
    for (let k = 0; k < K; k++) { const i = (D / 2 / K) * k; b.add(-0.125, y + k * 0.375, i - 0.25, W + 0.25, 0.375, D - i * 2 + 0.5, k % 2 ? '#88402c' : '#9a4a32'); }
    b.add(W / 2 - 0.5, y, D - 0.375, 1, 1, 0.5, WALL);
    b.add(W / 2 - 0.25, y + 0.125, D + 0.125, 0.5, 0.625, 0.0625, '#2a1e16', { noLine: true });
    b.add(W / 2 - 0.625, y + 1, D - 0.5, 1.25, 0.25, 0.75, '#88402c');
    b.add(W / 2 - 0.0625, y + 0.875, D + 0.125, 0.125, 0.125, 0.5, BEAM);
    // El letrero colgando, con un pliego impreso en dos columnas
    const sx = g0 + 1.5;
    b.add(sx, H1 + 0.25, D + 0.1875, 0.125, 0.125, 0.75, BEAM);
    b.add(sx - 0.25, H1 - 0.5, D + 0.75, 0.75, 0.75, 0.0625, '#f4ead0');
    for (let k = 0; k < 5; k++) for (const c of [0, 0.3125]) b.add(sx - 0.1875 + c, H1 - 0.375 + k * 0.125, D + 0.8125, 0.25, 0.0625, 0.0625, k === 4 && c === 0 ? '#b8302a' : '#2a2420', { noLine: true });
    // Chimenea de la fundición
    b.add(0.5, y, 0.75, 0.5, 2.5, 0.5, STONE_D);
    return { blocks: b };
  },

  /** La fragua del orfebre: hogar de ladrillo con brasas, el fuelle, el yunque, el crisol con el metal de las letras y los moldes. */
  fragua: (s) => {
    const v = new Vox();
    const W = (s.w ?? 2) * FINE;
    v.box(0, 0, 0, 12, 8, 10, '#8a4a3a');
    for (let x = 1; x < 11; x++) for (let z = 1; z < 9; z++) v.set(x, 8, z, (x + z) % 3 ? '#e8602a' : '#ffc040', true);
    v.box(2, 8, 2, 8, 10, 6, '#7a4232');
    v.box(3, 18, 3, 6, 4, 4, '#6a3a2a');
    // El crisol con el metal fundido
    v.box(4, 9, 3, 4, 2, 4, '#4a4a52'); v.box(5, 11, 4, 2, 1, 2, '#ffe080', true);
    // Fuelle
    v.box(12, 3, 3, 6, 4, 5, '#6a4a2a'); v.box(18, 4, 4, 3, 2, 3, '#4a3020');
    // Yunque sobre su tronco
    v.box(W - 7, 0, 3, 4, 6, 4, '#7a5a38'); v.box(W - 8, 6, 3, 6, 2, 4, '#3a3a42'); v.box(W - 9, 7, 4, 2, 1, 2, '#3a3a42');
    // Moldes y letras recién fundidas en la mesita
    v.box(13, 0, 9, 8, 5, 3, '#8a6a42');
    for (let k = 0; k < 6; k++) v.set(14 + k, 5, 10, k % 2 ? '#a8a8b0' : '#8a8a94');
    return { v, res: FINE };
  },

  /** Viña de la cuesta: hileras de cepas atadas a estacas, con hojas y racimos morados. Hileras de oeste a este. */
  vinedo: (s) => {
    const W = s.w ?? 4, D = s.d ?? 2;
    const b = new Blocks();
    for (let z = 0.375; z < D; z += 0.75) {
      b.add(0.0625, 0, z - 0.1875, W - 0.125, 0.0625, 0.375, '#7a5a3a', { noLine: true });
      for (let x = 0.25; x < W - 0.1; x += 0.5) {
        const k = Math.round(x * 8 + z * 5);
        b.add(x, 0, z - 0.03125, 0.0625, 1.125, 0.0625, '#9a7a52', { noLine: true });
        b.add(x - 0.125, 0.375 + (k % 2) * 0.0625, z - 0.125, 0.3125, 0.4375, 0.25, k % 3 ? '#4a8a3a' : '#5a9a42');
        b.add(x - 0.0625, 0.8125, z - 0.0625, 0.25, 0.25, 0.1875, '#3e7a32');
        if (k % 2) b.add(x + 0.0625, 0.25, z + 0.125, 0.125, 0.1875, 0.0625, '#5a2a5a', { noLine: true });
      }
      b.add(0, 1.0, z - 0.015625, W, 0.03125, 0.03125, '#6a5a4a', { noLine: true });
    }
    return { blocks: b };
  },

  /**
   * El lagar: una prensa de vino de viga, con dos postes enormes, la viga que baja con un tornillo de madera y su
   * barra para girarlo, y la pila con el mosto morado. Gutenberg sacó de aquí la idea de su prensa.
   */
  lagar: (s) => {
    const v = new Vox();
    const W = (s.w ?? 2) * FINE, D = (s.d ?? 2) * FINE, WD = '#8a6238', WD2 = '#6a4a2a';
    // La pila con el mosto
    v.box(2, 0, 4, W - 4, 4, D - 8, WD2);
    for (let x = 3; x < W - 3; x++) for (let z = 5; z < D - 5; z++) v.set(x, 4, z, (x + z) % 4 ? '#5a1a3a' : '#7a2a4a');
    v.box(4, 4, 6, W - 8, 3, D - 12, '#7a5a3a');
    // Los dos postes y el travesaño de arriba
    for (const x of [1, W - 4]) v.box(x, 0, D / 2 - 2, 3, 26, 4, WD);
    v.box(0, 26, D / 2 - 2, W, 3, 4, WD2);
    // La viga que aprieta
    v.box(2, 12, D / 2 - 2, W - 4, 3, 4, WD);
    // El tornillo de madera, con su rosca, y la barra
    for (let y = 15; y < 26; y++) v.box(W / 2 - 1, y, D / 2 - 1, 2, 1, 2, y % 2 ? '#a07a48' : '#7a5a32');
    v.box(W / 2 - 8, 20, D / 2, 16, 1, 1, '#5a3a20');
    return { v, res: FINE };
  },

  /** Pozo de la plaza: brocal de piedra redondo, dos postes, un techito y el balde colgando. */
  pozo: () => {
    const v = new Vox();
    for (let x = 0; x < 12; x++) for (let z = 0; z < 12; z++) {
      const d = Math.hypot(x - 5.5, z - 5.5);
      if (d > 5.6) continue;
      if (d > 4) for (let y = 0; y < 6; y++) v.set(x, y, z, y === 5 ? '#c8b8a0' : (x + y + z) % 3 ? '#a89a88' : '#988a78');
      else v.set(x, 2, z, '#2a4a6a');
    }
    for (const x of [0, 11]) v.box(x, 6, 5, 1, 10, 2, '#6a4a2a');
    for (let k = 0; k < 4; k++) v.box(-1 + k, 16 + k, 2, 14 - k * 2, 1, 8, k % 2 ? '#8a4a32' : '#9a5a3a');
    v.box(1, 13, 6, 10, 1, 1, '#7a5a38');
    v.box(5, 8, 5, 2, 5, 1, '#8a7a62'); v.box(4, 6, 4, 4, 3, 3, '#7a5a38');
    return { v, res: FINE };
  },

  /** Puesto del mercado: toldo a rayas, mostrador de madera y mercadería (panes, coles, quesos y un barril de vino). */
  puesto_mercado: (s) => {
    const v = new Vox();
    const W = (s.w ?? 2) * FINE, c = s.color ?? '#b8302a';
    for (const x of [0, W - 2]) for (const z of [0, 10]) v.box(x, 0, z, 2, 18, 2, WOOD_D);
    for (let x = -1; x < W + 1; x++) for (let z = -1; z < 13; z++) v.set(x, 18 + Math.floor((z + 1) / 5), z, Math.floor(x / 3) % 2 ? c : '#f4ecd8');
    v.box(1, 0, 6, W - 2, 7, 5, WOOD);
    const goods = ['#c8904a', '#6a9a3a', '#e8d070', '#c8904a', '#8ab858'];
    for (let x = 2; x < W - 6; x += 3) v.box(x, 7, 7, 2, 2, 3, goods[(x / 3) % goods.length | 0]);
    v.box(W - 6, 0, 1, 4, 6, 4, '#7a5030'); v.box(W - 6, 2, 1, 4, 1, 4, '#4a4a52');
    return { v, res: FINE };
  },

  /** Torre de la muralla, junto al Rin: arenisca, almenas, ventanas de tiro y un techo puntiagudo de pizarra. */
  torre_muralla: (s) => {
    const W = s.w ?? 2, H = 5;
    const b = new Blocks();
    const ST = '#b8806a', ST_D = '#9a6a56';
    b.add(0.125, 0, 0.125, W - 0.25, H, W - 0.25, ST);
    b.add(0, 0, 0, W, 0.5, W, ST_D);
    b.add(-0.0625, H - 0.375, -0.0625, W + 0.125, 0.375, W + 0.125, ST_D);
    for (const y of [1.5, 3]) for (const [x, z, w, d] of [[W / 2 - 0.0625, W - 0.125, 0.125, 0.0625], [W - 0.125, W / 2 - 0.0625, 0.0625, 0.125]]) b.add(x, y, z, w, 0.625, d, '#2a2420', { noLine: true });
    for (let x = 0; x < W; x += 0.5) for (const z of [-0.0625, W - 0.1875]) b.add(x, H, z, 0.25, 0.375, 0.25, ST);
    for (let k = 0; k < 6; k++) { const r = (W / 2) * (1 - k / 6); b.add(W / 2 - r + 0.125, H + 0.375 + k * 0.4375, W / 2 - r + 0.125, Math.max(0.125, r * 2 - 0.25), 0.4375, Math.max(0.125, r * 2 - 0.25), k % 2 ? '#44464e' : '#4e5058'); }
    return { blocks: b };
  },

  /** Barco de carga del Rin: casco de madera, barriles de vino, una casita a popa y un mástil con su vela cuadrada. Va sobre el agua. */
  barco_rin: (s) => {
    const L = s.d ?? 3;
    const b = new Blocks();
    const y0 = 0.375, WD = '#8a5a32', WD2 = '#6a4224';
    b.add(0.125, y0, 0.25, 0.75, 0.375, L - 0.5, WD);
    b.add(0.25, y0 + 0.125, 0, 0.5, 0.375, 0.25, WD2); b.add(0.25, y0 + 0.125, L - 0.25, 0.5, 0.375, 0.25, WD2);
    for (let z = 0.5; z < L / 2; z += 0.375) b.add(0.3125, y0 + 0.375, z, 0.375, 0.3125, 0.3125, '#7a5030');
    b.add(0.1875, y0 + 0.375, L - 1.0, 0.625, 0.5, 0.625, '#c8a878');
    b.add(0.125, y0 + 0.875, L - 1.0625, 0.75, 0.125, 0.75, '#88402c');
    b.add(0.4375, y0 + 0.375, L / 2, 0.125, 2.25, 0.125, WD2);
    b.add(0.0625, y0 + 1.25, L / 2 + 0.125, 0.875, 1.125, 0.0625, '#ece2cc', { noLine: true });
    return { blocks: b };
  },

  /**
   * Molino flotante del Rin: dos cascos anclados en la corriente, con la rueda de paletas entre ellos (la mueve el
   * río) y, sobre el casco grande, la casita del molino con su techo. Va sobre el agua.
   */
  molino_barco: (s) => {
    const L = s.d ?? 3, W = s.w ?? 2;
    const b = new Blocks();
    const y0 = 0.375, WD = '#7a5030', WD2 = '#5a3a20';
    b.add(0, y0, 0.125, 0.875, 0.5, L - 0.25, WD);
    b.add(W - 0.5, y0, 0.5, 0.5, 0.375, L - 1, WD);
    // Casita del molino
    b.add(0.0625, y0 + 0.5, 0.375, 0.75, 1.125, L - 0.75, '#c8a878');
    for (let z = 0.5; z < L - 0.4; z += 0.5) b.add(0.8125, y0 + 0.625, z, 0.0625, 0.875, 0.0625, WD2, { noLine: true });
    for (let k = 0; k < 4; k++) b.add(-0.125 + k * 0.125, y0 + 1.625 + k * 0.25, 0.25, 1.125 - k * 0.25, 0.25, L - 0.5, k % 2 ? '#5a5a62' : '#4e4e56');
    // La rueda de paletas, entre los cascos (eje de este a oeste)
    const cy = y0 + 0.375, cz = L / 2, R = 0.75;
    b.add(0.875, cy - 0.0625, cz - 0.0625, W - 1.375, 0.125, 0.125, WD2);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2, py = cy + Math.sin(a) * R, pz = cz + Math.cos(a) * R;
      if (py < 0.125) continue;
      b.add(0.9375, py - 0.125, pz - 0.125, W - 1.5, 0.25, 0.25, k % 2 ? WD : '#9a6a3a');
    }
    for (const x of [0.9375, W - 0.625]) b.add(x, cy - R + 0.125, cz - 0.0625, 0.0625, R * 2, 0.125, WD2);
    return { blocks: b };
  },

  /**
   * La caja de tipos: un mueble largo contra la pared con las cajas inclinadas, llenas de compartimientos con las
   * letras de metal (arriba la caja alta, las mayúsculas; abajo la caja baja, las minúsculas). Mira al sur.
   */
  caja_tipos: (s) => {
    const W = s.w ?? 6;
    const b = new Blocks();
    const WD = '#7a5030', WD2 = '#5a3a20';
    b.add(0, 0, 0.125, W, 1.0, 0.5, WD2);
    for (let x = 0; x < W - 0.5; x += 1.5) {
      // Dos cajas en escalón (alta y baja) con sus casillas
      for (const [y, z] of [[1.0, 0.125], [1.25, 0]] as const) {
        b.add(x + 0.0625, y, z, 1.375, 0.25, 0.5, WD);
        for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) b.add(x + 0.125 + i * 0.21875, y + 0.25, z + 0.0625 + j * 0.21875, 0.15625, 0.0625, 0.15625, (i + j) % 3 ? '#8a8a94' : '#a8a8b0', { noLine: true });
      }
    }
    // Un componedor con una línea a medias, encima
    b.add(W / 2 - 0.375, 1.5, 0.25, 0.75, 0.0625, 0.125, '#9a9aa2');
    return { blocks: b };
  },

  /**
   * La prensa de Gutenberg: dos montantes de roble, el puente con el tornillo de madera y su barra, la platina que baja,
   * el carro con la forma entintada, el tímpano abierto con un pliego y, al lado, las dos balas de tinta.
   */
  prensa_imprenta: (s) => {
    const v = new Vox();
    const W = (s.w ?? 2) * FINE, D = (s.d ?? 2) * FINE, WD = '#7a5030', WD2 = '#5a3a20';
    for (const x of [2, W - 5]) v.box(x, 0, D / 2 - 2, 3, 30, 4, WD);
    v.box(0, 0, D / 2 - 3, W, 2, 6, WD2);
    v.box(1, 28, D / 2 - 3, W - 2, 3, 6, WD2);
    v.box(1, 18, D / 2 - 3, W - 2, 2, 6, WD2);
    for (let y = 20; y < 28; y++) v.box(W / 2 - 1, y, D / 2 - 1, 2, 1, 2, y % 2 ? '#a07a48' : '#7a5a32');
    v.box(W / 2 - 1, 22, D / 2 + 1, 2, 1, 9, '#4a3020');
    v.box(W / 2 - 5, 15, D / 2 - 3, 10, 3, 6, '#8a6a42');
    // El carro con la forma (líneas de letras) que sale hacia adelante
    v.box(3, 9, 1, W - 6, 2, D - 2, WD);
    for (let z = 3; z < D / 2 + 3; z++) for (let x = 5; x < W - 5; x++) v.set(x, 11, z, (x + z) % 2 ? '#2a2a30' : '#5a5a62');
    // Tímpano abierto con el pliego
    v.box(5, 11, D - 2, W - 10, 8, 1, '#8a6a42');
    v.box(6, 12, D - 1, W - 12, 6, 1, '#f4ead0');
    for (let y = 13; y < 17; y++) v.box(7, y, D, W - 14, 1, 1, y % 2 ? '#2a2420' : '#f4ead0');
    v.box(0, 9, 1, 2, 9, 2, WD2); v.box(W - 2, 9, 1, 2, 9, 2, WD2);
    // Balas de tinta (cuero relleno de lana, con su mango)
    for (const z of [2, 6]) { v.box(W - 1, 4, z, 3, 3, 3, '#5a3a2a'); v.box(W, 7, z + 1, 1, 3, 1, '#7a5030'); }
    return { v, res: FINE };
  },

  /** Cuerdas con pliegos recién impresos, secándose (de oeste a este), entre dos postes. */
  pliegos_secando: (s) => {
    const W = s.w ?? 6;
    const b = new Blocks();
    for (const x of [0.375, W - 0.5]) b.add(x, 0, 0.4375, 0.125, 2.5, 0.125, '#6a4a2a');
    b.add(0.375, 2.375, 0.46875, W - 0.75, 0.0625, 0.0625, '#c8b890', { noLine: true });
    for (let x = 0.75; x < W - 0.9; x += 0.625) {
      b.add(x, 1.75, 0.4375, 0.5, 0.625, 0.0625, '#f4ead0', { noLine: true });
      for (let k = 0; k < 4; k++) b.add(x + 0.0625, 1.875 + k * 0.125, 0.5, 0.375, 0.03125, 0.03125, k === 3 && (x * 8) % 3 < 1 ? '#b8302a' : '#3a3430', { noLine: true });
    }
    return { blocks: b };
  },

  // ----- Alejandría, 48 a. C.: el Faro, la Biblioteca, el palacio de los Ptolomeos, la vía Canópica y el puerto -----

  /**
   * El Faro de Alejandría, en la isla de Faros: una de las siete maravillas, de piedra clara. Tres cuerpos: el de abajo
   * cuadrado y alto, con ventanas y tritones en las esquinas; el del medio, octogonal; el de arriba, redondo, con el
   * fuego que de noche se veía desde lejos y, en la punta, la estatua de Zeus. Va sobre un zócalo con rampa.
   */
  faro_alejandria: (s) => {
    const W = s.w ?? 3;
    const b = new Blocks();
    const ST = '#ece4d0', ST_D = '#d8ccb0', ST_L = '#f6f0e2', WIN = '#3a3a44', BR = '#8a7a5a';
    const c = W / 2;
    // Zócalo y cuerpo cuadrado
    b.add(-0.25, 0, -0.25, W + 0.5, 0.5, W + 0.5, ST_D);
    const H1 = 5, w1 = W - 0.5;
    b.add(c - w1 / 2, 0.5, c - w1 / 2, w1, H1, w1, ST);
    for (let y = 1.25; y < H1 - 0.5; y += 1.5) for (const u of [0.625, w1 - 0.875]) {
      b.add(c - w1 / 2 + u, y, c + w1 / 2, 0.25, 0.5, 0.0625, WIN, { noLine: true });
      b.add(c + w1 / 2, y, c - w1 / 2 + u, 0.0625, 0.5, 0.25, WIN, { noLine: true });
    }
    b.add(c - w1 / 2 - 0.125, 0.5 + H1, c - w1 / 2 - 0.125, w1 + 0.25, 0.25, w1 + 0.25, ST_L);
    // Tritones (trompas de bronce) en las cuatro esquinas
    for (const [x, z] of [[0, 0], [1, 0], [0, 1], [1, 1]] as const) b.add(c - w1 / 2 + x * (w1 - 0.25), 0.75 + H1, c - w1 / 2 + z * (w1 - 0.25), 0.25, 0.5, 0.25, BR);
    // Cuerpo octogonal: una cruz de dos cajas
    const y2 = 0.75 + H1, H2 = 2.5, w2 = w1 * 0.62, k2 = w2 * 0.3;
    b.add(c - w2 / 2 + k2, y2, c - w2 / 2, w2 - k2 * 2, H2, w2, ST_L);
    b.add(c - w2 / 2, y2, c - w2 / 2 + k2, w2, H2, w2 - k2 * 2, ST_L);
    for (let y = y2 + 0.75; y < y2 + H2 - 0.5; y += 1) b.add(c - 0.125, y, c + w2 / 2, 0.25, 0.5, 0.0625, WIN, { noLine: true });
    b.add(c - w2 / 2 - 0.0625, y2 + H2, c - w2 / 2 - 0.0625, w2 + 0.125, 0.125, w2 + 0.125, ST_D);
    // Cuerpo redondo con columnitas y el fuego
    const y3 = y2 + H2 + 0.125, r3 = w2 * 0.32;
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; b.add(c + Math.cos(a) * r3 - 0.0625, y3, c + Math.sin(a) * r3 - 0.0625, 0.125, 1.25, 0.125, ST); }
    b.add(c - 0.25, y3, c - 0.25, 0.5, 0.75, 0.5, '#ffb040', { glow: true, noLine: true });
    b.add(c - 0.125, y3 + 0.75, c - 0.125, 0.25, 0.375, 0.25, '#ffe080', { glow: true, noLine: true });
    b.add(c - r3 - 0.125, y3 + 1.25, c - r3 - 0.125, r3 * 2 + 0.25, 0.25, r3 * 2 + 0.25, ST_L);
    // La estatua de bronce dorado, arriba
    b.add(c - 0.125, y3 + 1.5, c - 0.125, 0.25, 0.75, 0.25, '#c8a040');
    b.add(c - 0.0625, y3 + 2.25, c - 0.0625, 0.125, 0.125, 0.125, '#c8a040');
    b.add(c + 0.125, y3 + 1.75, c - 0.03, 0.0625, 0.75, 0.0625, '#c8a040', { noLine: true });
    // La rampa de subida, al sur
    for (let k = 0; k < 4; k++) b.add(c - 0.375, 0, W + 0.25 + k * 0.25, 0.75, 0.5 - k * 0.125, 0.25, ST_D);
    return { blocks: b };
  },

  /**
   * La Biblioteca, en el Museo: un edificio griego de mármol con escalinata, un pórtico de columnas, el frontón y, por
   * las puertas abiertas, los nichos llenos de rollos de papiro. Mira al sur.
   */
  biblioteca: (s) => {
    const W = s.w ?? 7, D = s.d ?? 5;
    const b = new Blocks();
    const M = '#f2ece0', M_D = '#dcd2c0', M_L = '#faf6ee', ROOF = '#b86a4a', ROOF_D = '#a05a3e', PAP = '#e8d8a8';
    b.add(0, 0, 0, W, 0.25, D, M_D);
    for (let k = 0; k < 3; k++) b.add(0, 0, D - 0.25 - k * 0.25, W, 0.25 + k * 0.125, 0.25, k % 2 ? M_D : M);
    const zf = D - 1.5, H = 2.75;
    // Cella (el cuerpo cerrado) y sus nichos con rollos, que se ven por la puerta
    b.add(0.5, 0.25, 0.5, W - 1, H, zf - 0.5, M);
    b.add(W / 2 - 0.75, 0.25, zf, 1.5, 1.75, 0.0625, '#5a4a3a', { noLine: true });
    for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) b.add(W / 2 - 0.625 + x * 0.4375, 0.4 + y * 0.5, zf + 0.0625, 0.3125, 0.25, 0.0625, (x + y) % 2 ? PAP : '#d8c490', { noLine: true });
    for (const x of [1, W - 1.75]) { b.add(x, 1.25, zf, 0.75, 0.75, 0.0625, '#5a4a3a', { noLine: true }); b.add(x + 0.125, 1.375, zf + 0.0625, 0.5, 0.25, 0.0625, PAP, { noLine: true }); }
    // Pórtico de columnas con capiteles
    for (let x = 0.375; x < W - 0.3; x += (W - 0.75) / Math.round((W - 0.75) / 1.1)) {
      b.add(x - 0.1875, 0.25, D - 1.125, 0.375, H - 0.25, 0.375, M_L);
      b.add(x - 0.25, H - 0.125, D - 1.1875, 0.5, 0.125, 0.5, M);
    }
    // Arquitrabe con friso azul y techo con frontón (cumbrera de este a oeste)
    b.add(0.25, 0.25 + H - 0.125, 0.25, W - 0.5, 0.375, D - 1.25, M);
    b.add(0.25, 0.25 + H, D - 1.25, W - 0.5, 0.25, 0.375, M);
    b.add(0.25, 0.5 + H, D - 1.0, W - 0.5, 0.125, 0.0625, '#3a6ab8', { noLine: true });
    const K = 5;
    // Techo a dos aguas con la cumbrera de adelante hacia atrás: así el frontón queda al frente
    for (let k = 0; k < K; k++) { const i = k * (W / (K * 2)); b.add(0.125 + i, 0.625 + H + k * 0.25, 0.125, W - 0.25 - i * 2, 0.25, D - 1.375, k % 2 ? ROOF_D : ROOF); }
    // El frontón triangular de mármol, al frente, con un escudo dorado
    for (let k = 0; k < K; k++) { const i = k * (W / (K * 2)); b.add(0.25 + i, 0.625 + H + k * 0.25, D - 1.25, W - 0.5 - i * 2, 0.25, 0.25, M_L); }
    b.add(W / 2 - 0.25, 0.875 + H, D - 1.0, 0.5, 0.25, 0.0625, '#c8a040', { noLine: true });
    return { blocks: b };
  },

  /**
   * El palacio de los Ptolomeos, en el cabo Lochias: muros de piedra clara con la cornisa egipcia de gola, un pórtico
   * de columnas griegas con capiteles de papiro pintados, ventanas altas y, en la azotea, toldos. Mira al sur.
   */
  palacio_ptolemaico: (s) => {
    const W = s.w ?? 8, D = s.d ?? 5;
    const b = new Blocks();
    const ST = '#efe6d2', ST_D = '#d8ccb2', BLUE = '#2a5aa8', GOLD2 = '#e8c040', WIN = '#3a3440', RED = '#b8402a';
    const H = 3.25;
    b.add(-0.125, 0, -0.125, W + 0.25, 0.375, D + 0.25, ST_D);
    b.add(0, 0.375, 0, W, H, D - 1.25, ST);
    // Alas que avanzan a los costados
    for (const x of [0, W - 1.5]) {
      b.add(x, 0.375, D - 1.25, 1.5, H, 1.25, ST);
      b.add(x + 0.5, 1.5, D + 0.01, 0.5, 1, 0.0625, WIN, { noLine: true });
      b.add(x - 0.0625, 0.375 + H, D - 1.3125, 1.625, 0.25, 1.375, ST_D);
      b.add(x - 0.125, 0.625 + H, D - 1.375, 1.75, 0.125, 1.5, BLUE);
    }
    // El pórtico de columnas de papiro entre las alas
    for (let x = 2; x <= W - 2.5; x += 1) {
      b.add(x - 0.1875 + 0.25, 0.375, D - 0.75, 0.375, H - 0.375, 0.375, ST);
      b.add(x - 0.3125 + 0.25, H - 0.25, D - 0.875, 0.625, 0.25, 0.625, '#5aa070');
      b.add(x - 0.25 + 0.25, H, D - 0.8125, 0.5, 0.125, 0.5, GOLD2);
    }
    b.add(1.5, 0.375 + H - 0.125, D - 1.0, W - 3, 0.375, 0.75, ST);
    // Puerta grande al fondo del pórtico y ventanas altas
    b.add(W / 2 - 0.625, 0.375, D - 1.25 + 0.01, 1.25, 2.0, 0.0625, '#6a4a2a', { noLine: true });
    for (let x = 2.25; x < W - 2.25; x += 1.5) b.add(x, 2.375, D - 1.25 + 0.01, 0.375, 0.625, 0.0625, WIN, { noLine: true });
    // Cornisa egipcia de gola (sale hacia afuera arriba), con su franja azul y roja
    b.add(-0.0625, 0.375 + H, -0.0625, W + 0.125, 0.25, D - 1.125, ST_D);
    b.add(-0.125, 0.625 + H, -0.125, W + 0.25, 0.125, D - 1.0, BLUE);
    b.add(-0.1875, 0.75 + H, -0.1875, W + 0.375, 0.125, D - 0.875, RED);
    // Toldos en la azotea
    for (const x of [2.5, W - 4]) { for (const [dx, dz] of [[0, 0], [1.25, 0], [0, 1.25], [1.25, 1.25]]) b.add(x + dx, 0.875 + H, 1 + dz, 0.125, 1, 0.125, '#8a6a3a'); b.add(x - 0.125, 1.875 + H, 0.875, 1.625, 0.125, 1.625, '#f0e8d8'); }
    return { blocks: b };
  },

  /** Casa de Alejandría: encalada, de techo plano con pretil, ventanitas, una puerta de color y, a veces, un toldo en
   *  la azotea o un segundo piso. `h` = pisos (1 o 2). Mira al sur. */
  casa_alejandrina: (s) => {
    const W = s.w ?? 2, D = s.d ?? 2, n = s.h ?? 1 + ((s.x * 5 + s.z * 3) % 3 === 0 ? 1 : 0);
    const b = new Blocks();
    const WALL = s.color ?? ['#f2ece0', '#ece2cc', '#f4e8d0', '#e8dcc4'][(s.x + s.z * 2) % 4];
    const DOOR = ['#2a5aa8', '#b8402a', '#3a8a6a', '#8a5a2a'][(s.x * 3 + s.z) % 4], WIN = '#3a3440';
    const H = 1.5 * n;
    b.add(0, 0, 0, W, H, D, WALL);
    b.add(-0.0625, H, -0.0625, W + 0.125, 0.25, D + 0.125, WALL);
    b.add(0.125, H - 0.0625, 0.125, W - 0.25, 0.125, D - 0.25, '#c8b89a', { noLine: true });
    b.add(0.375, 0, D, 0.5, 1.0, 0.0625, DOOR, { noLine: true });
    for (let f = 0; f < n; f++) for (let x = f ? 0.5 : 1.25; x < W - 0.25; x += 0.75) b.add(x, 0.75 + f * 1.5, D, 0.25, 0.375, 0.0625, WIN, { noLine: true });
    if ((s.x + s.z) % 2) { for (const [x, z] of [[0.25, 0.25], [W - 0.375, 0.25], [0.25, D - 0.375], [W - 0.375, D - 0.375]]) b.add(x, H, z, 0.125, 0.875, 0.125, '#8a6a3a'); b.add(0.125, H + 0.875, 0.125, W - 0.25, 0.0625, D - 0.25, ['#e8c040', '#f0e8d8', '#c84a3a'][(s.x + s.z) % 3]); }
    return { blocks: b };
  },

  /** Columnata de la vía Canópica: una fila de columnas de mármol con su arquitrabe, a lo largo (de oeste a este). */
  columnata: (s) => {
    const W = s.w ?? 6, H = s.h ?? 2.5;
    const b = new Blocks();
    const M = s.color ?? '#f2ece0', M_D = '#dcd2c0';
    for (let x = 0.5; x < W; x += 1) {
      b.add(x - 0.25, 0, 0.25, 0.5, 0.125, 0.5, M_D);
      b.add(x - 0.15625, 0.125, 0.34375, 0.3125, H - 0.25, 0.3125, M);
      b.add(x - 0.25, H - 0.125, 0.25, 0.5, 0.125, 0.5, M_D);
    }
    b.add(0, H, 0.25, W, 0.25, 0.5, M);
    return { blocks: b };
  },

  /** El Serapeo: el templo de Serapis en la colina, sobre un podio alto con escalinata, columnas y frontón. Mira al sur. */
  serapeo: (s) => {
    const W = s.w ?? 5, D = s.d ?? 5;
    const b = new Blocks();
    const M = '#f0e8d8', M_D = '#d8ccb6', ROOF = '#c87a5a';
    b.add(0, 0, 0, W, 1, D - 1, M_D);
    for (let k = 0; k < 4; k++) b.add(1, 0, D - 1 + k * 0.25, W - 2, 1 - k * 0.25, 0.25, k % 2 ? M_D : M);
    b.add(0.5, 1, 0.5, W - 1, 2, D - 2.5, M);
    for (let x = 0.5; x < W - 0.3; x += (W - 1) / 4) b.add(x - 0.15, 1, D - 1.75, 0.3, 2, 0.3, M);
    b.add(W / 2 - 0.375, 1, D - 2 + 0.01, 0.75, 1.25, 0.0625, '#5a4a3a', { noLine: true });
    b.add(0.25, 3, 0.25, W - 0.5, 0.25, D - 1.75, M);
    for (let k = 0; k < 4; k++) { const i = k * (W / 8); b.add(0.25 + i, 3.25 + k * 0.25, 0.25, W - 0.5 - i * 2, 0.25, D - 1.75, k % 2 ? M : ROOF); }
    return { blocks: b };
  },

  /** Trirreme romana del puerto: casco largo con espolón de bronce, tres filas de remos, mástil y vela. Va sobre el agua. */
  trirreme: (s) => {
    const L = s.d ?? 4;
    const b = new Blocks();
    const WD = '#6a4a2a', WD2 = '#8a5a32', y0 = 0.375;
    b.add(0.125, y0, 0.25, 0.75, 0.5, L - 0.5, WD);
    b.add(0.25, y0, L - 0.25, 0.5, 0.25, 0.375, '#b8884a');
    b.add(0.25, y0 + 0.375, 0, 0.5, 0.5, 0.25, WD2);
    for (let z = 0.5; z < L - 0.5; z += 0.25) for (const [x, k] of [[-0.25, 0], [1, 0]] as const) b.add(x, y0 + 0.125 + k, z, 0.25, 0.0625, 0.0625, '#a8885a', { noLine: true });
    b.add(0.4375, y0 + 0.5, L / 2 - 0.0625, 0.125, 2.25, 0.125, WD);
    b.add(0, y0 + 1.25, L / 2 + 0.0625, 1, 1.25, 0.06, s.color ?? '#c84a3a', { noLine: true });
    b.add(0.125, y0 + 0.5, 0.375, 0.75, 0.125, L - 0.75, WD2);
    return { blocks: b };
  },

  /** Papiral: una mata de papiros a la orilla del lago Mareotis, con sus tallos altos y los penachos verdes. */
  papiral: (s) => {
    const v = new Vox();
    const W = (s.w ?? 1) * FINE, D = (s.d ?? 1) * FINE;
    for (let k = 0; k < (W * D) / 10; k++) {
      const x = (k * 7 + s.x * 3) % W, z = (k * 5 + s.z * 7 + Math.floor(k / 3)) % D, H = 14 + ((k * 13) % 10);
      for (let y = 0; y < H; y++) v.set(x, y, z, y % 4 === 0 ? '#5a8a3a' : '#6a9a42');
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (Math.abs(i) + Math.abs(j) <= 2) v.set(x + i, H + (Math.abs(i) + Math.abs(j) === 2 ? -1 : 0), z + j, (i + j) % 2 ? '#7ab04a' : '#8ac058');
    }
    return { v, res: FINE };
  },

  /** Esfinge de granito, de las que los Ptolomeos ponían en los templos y a la entrada del palacio. Mira al sur. */
  esfinge_estatua: (s) => {
    const v = new Vox();
    const c = s.color ?? '#8a7a7a', dk = shadeC(c, -0.08), D = (s.d ?? 2) * FINE;
    v.box(1, 0, 1, 10, 3, D - 2, dk);
    v.box(2, 3, 2, 8, 6, D - 9, c);
    for (const x of [2, 7]) v.box(x, 3, D - 7, 3, 2, 6, c);
    v.box(3, 9, D - 9, 6, 7, 5, c);
    v.box(2, 9, D - 10, 8, 6, 2, '#2a5aa8');
    v.box(4, 11, D - 4, 4, 3, 1, shadeC(c, 0.06));
    v.box(5, 16, D - 6, 2, 2, 1, '#e8c040');
    return { v, res: FINE };
  },

  /** El trono de los Ptolomeos sobre su estrado: tres gradas, el asiento dorado con patas de león y el respaldo alto con
   *  el disco del sol, y dos abanicos de plumas a los lados. */
  trono: (s) => {
    const W = s.w ?? 3, D = s.d ?? 2;
    const b = new Blocks();
    for (let k = 0; k < 3; k++) b.add(k * 0.25, k * 0.25, k * 0.125, W - k * 0.5, 0.25, D - k * 0.25, k % 2 ? '#d8ccb2' : '#efe6d2');
    const cx = W / 2;
    b.add(cx - 0.5, 0.75, 0.375, 1, 0.5, 0.75, GOLD);
    b.add(cx - 0.5, 0.75, 0.25, 1, 1.75, 0.125, GOLD);
    b.add(cx - 0.375, 1.25, 0.375, 0.75, 0.125, 0.625, '#2a5aa8');
    b.add(cx - 0.25, 2.5, 0.25, 0.5, 0.5, 0.125, '#e85a2a', { glow: true });
    for (const x of [cx - 1.125, cx + 0.875]) { b.add(x + 0.0625, 0.75, 0.5, 0.125, 1.75, 0.125, '#6a4a2a'); b.add(x - 0.125, 2.5, 0.5, 0.5, 0.5, 0.0625, x < cx ? '#3a8a6a' : '#2a5aa8', { noLine: true }); }
    return { blocks: b };
  },

  /** Brasero de bronce sobre trípode, con el fuego encendido. */
  brasero: () => {
    const v = new Vox();
    for (const [x, z] of [[3, 3], [8, 3], [5, 8]]) for (let y = 0; y < 10; y++) v.set(x + (y < 5 ? 0 : x > 5 ? -1 : 1), y, z + (z > 5 && y > 5 ? -1 : 0), '#8a6a3a');
    v.box(2, 10, 2, 8, 2, 8, '#a8804a');
    for (let y = 0; y < 7; y++) for (let x = 2; x < 10; x++) for (let z = 2; z < 10; z++) {
      const r = 4 - y * 0.55, d = Math.hypot(x - 5.5, z - 5.5);
      if (d > r || (y > 1 && (x * 3 + z * 5 + y) % 4 === 0)) continue;
      v.set(x, 12 + y, z, y < 2 ? '#e84a2a' : y < 4 ? '#ff8a30' : '#ffd23d', true);
    }
    return { v, res: FINE };
  },

  // ----- Tenochtitlan, hacia 1450: el Templo Mayor, el recinto sagrado, el palacio, las chinampas y el albarradón -----

  /**
   * El Templo Mayor (Huei Teocalli): una pirámide de cuatro cuerpos en talud, de estuco claro, con dos escalinatas
   * paralelas al frente y, arriba, dos templos: a la izquierda el de Tláloc, el dios de la lluvia, pintado de azul y
   * blanco; a la derecha el de Huitzilopochtli, el del sol y la guerra, de rojo y blanco. Mira al sur.
   */
  templo_mayor: (s) => {
    const W = s.w ?? 7, D = s.d ?? 6;
    const b = new Blocks();
    const ST = '#e8e0d0', ST_D = '#d4c8b0', ST_L = '#f4eee2', BLUE = '#2a7ac8', RED = '#c8302a';
    const c = W / 2, TH = 0.75, N = 4;
    const front = (k: number) => D - 0.25 - k * 0.7;
    for (let k = 0; k < N; k++) {
      const i = k * 0.45;
      b.add(i, k * TH, i, W - i * 2, TH, front(k) - i, k % 2 ? ST : ST_D);
      b.add(i - 0.0625, k * TH + TH - 0.125, i - 0.0625, W - i * 2 + 0.125, 0.125, front(k) - i + 0.125, ST_L, { noLine: true });
    }
    // Las dos escalinatas, con sus alfardas (barandas) azul, al medio, y roja
    const top = N * TH, zTop = front(N - 1), steps = 12, sd = (D - zTop) / steps;
    for (let k = 0; k < steps; k++) {
      const y = (k / steps) * top, z = D - (k + 1) * sd;
      for (const x0 of [c - 1.375, c + 0.125]) b.add(x0, y, z, 1.25, top / steps, sd + 0.02, k % 2 ? ST_L : ST);
    }
    for (const [x, col] of [[c - 1.625, BLUE], [c - 0.125, ST_D], [c + 1.375, RED]] as const) {
      for (let k = 0; k < steps; k++) b.add(x, (k / steps) * top, D - (k + 1) * sd, 0.25, top / steps + 0.125, sd + 0.02, col);
    }
    // Los dos templos de arriba
    const zb = N * 0.45 - 0.2, dz = zTop - zb - 0.25;
    const shrine = (x0: number, col: string, roof: string) => {
      b.add(x0, top, zb, 2, 1.4, dz, ST_L);
      b.add(x0 + 0.625, top, zb + dz, 0.75, 1.0, 0.0625, '#2a2018', { noLine: true });
      b.add(x0 - 0.0625, top + 1.4, zb - 0.0625, 2.125, 0.25, dz + 0.125, col);
      for (let k = 0; k < 4; k++) b.add(x0 + 0.1 + k * 0.125, top + 1.65 + k * 0.3, zb + 0.1 + k * 0.1, 1.8 - k * 0.25, 0.3, dz - 0.2 - k * 0.2, k % 2 ? ST_L : roof);
    };
    shrine(c - 2.25, BLUE, '#5aa8e8');
    shrine(c + 0.25, RED, '#e85a3a');
    // Franjas pintadas en los frentes: ondas de agua en el de Tláloc, y en el de Huitzilopochtli el rojo del sol
    for (let x = 0; x < 2; x += 0.25) b.add(c - 2.25 + x, top + 0.9, zb + dz, 0.125, 0.25, 0.0625, x % 0.5 ? '#f4f4f4' : BLUE, { noLine: true });
    for (let x = 0; x < 2; x += 0.5) b.add(c + 0.25 + x, top + 0.9, zb + dz, 0.25, 0.25, 0.0625, RED, { noLine: true });
    return { blocks: b };
  },

  /** Coatepantli, el muro de serpientes que cierra el recinto sagrado: bajo, de estuco, con almenas de caracol y el cuerpo
   *  de una serpiente pintado a lo largo. Va a lo largo del lado más largo. */
  coatepantli: (s) => {
    const W = s.w ?? 1, D = s.d ?? 1, alongX = W >= D, L = alongX ? W : D;
    const b = new Blocks();
    const put = (u: number, y: number, t: number, du: number, h: number, dt: number, col: string, o: { noLine?: boolean } = {}) =>
      alongX ? b.add(u, y, t, du, h, dt, col, o) : b.add(t, y, u, dt, h, du, col, o);
    put(0, 0, 0.25, L, 1.1, 0.5, '#e4dccb');
    put(0, 0.45, 0.2, L, 0.25, 0.6, '#3a8a5a', { noLine: true });
    for (let u = 0.25; u < L; u += 0.5) put(u, 0.5, 0.18, 0.125, 0.125, 0.64, '#e8c040', { noLine: true });
    for (let u = 0.125; u < L - 0.2; u += 0.5) { put(u, 1.1, 0.3, 0.25, 0.25, 0.4, '#efe8da'); put(u + 0.0625, 1.35, 0.35, 0.125, 0.125, 0.3, '#c8302a'); }
    return { blocks: b };
  },

  /** Juego de pelota (tlachtli): la cancha en forma de I, con dos muros en talud a los lados y, a la mitad de cada muro,
   *  un aro de piedra por donde había que pasar la pelota de hule con la cadera. */
  juego_pelota: (s) => {
    const W = s.w ?? 5, D = s.d ?? 3;
    const b = new Blocks();
    const ST = '#d8ccb4', ST_D = '#c0b296', FL = '#e8dcc0';
    b.add(0, 0, 0, W, 0.125, D, FL);
    b.add(0.5, 0.125, D / 2 - 0.0625, W - 1, 0.02, 0.125, '#c8302a', { noLine: true });
    for (const side of [0, 1]) {
      const z0 = side ? D - 0.875 : 0;
      for (let k = 0; k < 3; k++) b.add(0.75, 0.125 + k * 0.375, side ? z0 + k * 0.2 : z0, W - 1.5, 0.375, 0.875 - k * 0.2, k % 2 ? ST : ST_D);
      // El aro, en el centro del muro, mirando a la cancha
      const zr = side ? z0 - 0.0625 : z0 + 0.875;
      b.add(W / 2 - 0.3125, 0.75, zr, 0.625, 0.125, 0.0625, '#8a8070');
      b.add(W / 2 - 0.3125, 1.25, zr, 0.625, 0.125, 0.0625, '#8a8070');
      b.add(W / 2 - 0.3125, 0.875, zr, 0.125, 0.375, 0.0625, '#8a8070');
      b.add(W / 2 + 0.1875, 0.875, zr, 0.125, 0.375, 0.0625, '#8a8070');
    }
    // Las cabeceras (los extremos de la I), más anchas
    for (const x of [0, W - 0.75]) b.add(x, 0, 0, 0.75, 0.375, D, ST_D);
    b.add(W / 2 - 0.125, 0.15, D / 2 - 0.125, 0.25, 0.25, 0.25, '#2a2018');
    return { blocks: b };
  },

  /** Cabeza de serpiente de piedra, de las que están al pie de las escalinatas del Templo Mayor, con las fauces abiertas. */
  cabeza_serpiente: (s) => {
    const v = new Vox();
    const c = s.color ?? '#a8a494', dk = shadeC(c, -0.1);
    v.box(1, 0, 1, 10, 2, 10, dk);
    v.box(2, 2, 1, 8, 7, 8, c);
    v.box(2, 2, 9, 8, 2, 3, c);
    v.box(2, 6, 8, 8, 3, 4, c);
    v.box(3, 4, 9, 6, 2, 3, '#5a2a2a');
    for (const x of [3, 8]) v.box(x, 4, 11, 1, 2, 1, '#f4f0e0');
    for (const x of [2, 8]) v.box(x, 8, 9, 2, 2, 1, '#e8c040');
    for (let x = 3; x < 10; x += 2) v.set(x, 9, 6, '#3a8a5a');
    return { v, res: FINE };
  },

  /** Brasero de barro, grande, con el fuego encendido (los había frente a los templos). */
  brasero_mexica: () => {
    const v = new Vox();
    for (let y = 0; y < 9; y++) for (let x = 0; x < 12; x++) for (let z = 0; z < 12; z++) {
      const r = Math.hypot(x - 5.5, z - 5.5), R = 3.5 + y * 0.25;
      if (r > R || (y > 0 && r < R - 1.2)) continue;
      v.set(x, y, z, y === 6 ? '#e8c040' : y % 3 === 0 ? '#9a5a32' : '#b8703a');
    }
    for (const [x, z] of [[1, 5], [10, 5], [5, 1], [5, 10]]) v.box(x, 4, z, 1, 2, 1, '#9a5a32');
    for (let y = 0; y < 7; y++) for (let x = 1; x < 11; x++) for (let z = 1; z < 11; z++) {
      const r = 4 - y * 0.55, d = Math.hypot(x - 5.5, z - 5.5);
      if (d > r || (y > 1 && (x * 3 + z * 5 + y) % 4 === 0)) continue;
      v.set(x, 8 + y, z, y < 2 ? '#e84a2a' : y < 4 ? '#ff8a30' : '#ffd23d', true);
    }
    return { v, res: FINE };
  },

  /** Un templo chico sobre su basamento de dos cuerpos, con el santuario pintado del color `color`. Mira al sur. */
  teocalli_chico: (s) => {
    const W = s.w ?? 2, D = s.d ?? 2;
    const b = new Blocks();
    const col = s.color ?? '#c8a040';
    b.add(0, 0, 0, W, 0.5, D - 0.25, '#ddd2bc');
    b.add(0.25, 0.5, 0.25, W - 0.5, 0.5, D - 0.875, '#e8e0d0');
    for (let k = 0; k < 4; k++) b.add(W / 2 - 0.375, k * 0.25, D - 0.25 - (k + 1) * 0.15, 0.75, 0.25, 0.15, '#f0eadc');
    b.add(0.5, 1, 0.375, W - 1, 0.875, D - 1.25, '#f4eee2');
    b.add(W / 2 - 0.25, 1, D - 0.875, 0.5, 0.625, 0.0625, '#2a2018', { noLine: true });
    b.add(0.4375, 1.875, 0.3125, W - 0.875, 0.25, D - 1.125, col);
    b.add(0.625, 2.125, 0.5, W - 1.25, 0.375, D - 1.5, shadeC(col, 0.1));
    return { blocks: b };
  },

  /** El palacio del tlatoani: un basamento bajo, la fachada larga de estuco con una franja roja, un pórtico de pilares
   *  al frente, la escalinata al centro y almenas en la azotea. Mira al sur. */
  palacio_mexica: (s) => {
    const W = s.w ?? 7, D = s.d ?? 4;
    const b = new Blocks();
    const ST = '#efe8da', ST_D = '#dcd2be', RED = '#b8302a';
    b.add(0, 0, 0, W, 0.5, D, ST_D);
    for (let k = 0; k < 2; k++) b.add(W / 2 - 1, k * 0.25, D - (k + 1) * 0.25, 2, 0.25, 0.25, ST);
    b.add(0.25, 0.5, 0.25, W - 0.5, 2.1, D - 1.5, ST);
    b.add(0.2, 1.9, 0.2, W - 0.4, 0.25, D - 1.4, RED, { noLine: true });
    // Pórtico: pilares y viga
    for (let x = 0.375; x < W - 0.2; x += (W - 0.75) / 6) b.add(x - 0.125, 0.5, D - 1.0, 0.25, 1.75, 0.25, ST);
    b.add(0.25, 2.25, D - 1.25, W - 0.5, 0.375, 1.0, ST_D);
    b.add(0.25, 2.25, D - 0.3, W - 0.5, 0.15, 0.0625, RED, { noLine: true });
    b.add(W / 2 - 0.5, 0.5, D - 1.27, 1, 1.4, 0.0625, '#3a2a1a', { noLine: true });
    for (const x of [1, W - 2]) b.add(x, 1.0, D - 1.27, 0.75, 0.5, 0.0625, '#3a2a1a', { noLine: true });
    // Azotea con almenas
    b.add(0.25, 2.6, 0.25, W - 0.5, 0.125, D - 0.5, ST_D);
    for (let x = 0.25; x < W - 0.3; x += 0.5) { b.add(x, 2.725, 0.25, 0.25, 0.25, 0.125, ST); b.add(x, 2.725, D - 0.375, 0.25, 0.25, 0.125, ST); }
    return { blocks: b };
  },

  /** Ahuejote: el sauce alto y delgado que se planta en las orillas de las chinampas; sus raíces las sostienen. */
  ahuejote: (s) => {
    const v = new Vox();
    const H = 40 + ((s.x * 5 + s.z * 3) % 8);
    for (let y = 0; y < 14; y++) v.box(5, y, 5, 2, 1, 2, '#7a6a4a');
    for (let y = 10; y < H; y++) {
      const r = 2.6 * Math.sin(((y - 10) / (H - 10)) * Math.PI) + 0.6;
      for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) if (x * x + z * z <= r * r && (x * 3 + z * 7 + y) % 5) v.set(6 + x, y, 6 + z, (x + y) % 3 ? '#5a8a3a' : '#6a9a42');
    }
    return { v, res: FINE };
  },

  /** Casa mexica de adobe encalado, de techo plano (azotea), con una puerta baja y un friso; algunas tienen un piso de
   *  más o una maceta en la azotea. Mira al sur. */
  casa_mexica: (s) => {
    const W = s.w ?? 2, D = s.d ?? 2, H = 1.5 + ((s.x * 3 + s.z) % 3 === 0 ? 0.5 : 0);
    const b = new Blocks();
    const col = (s.x + s.z) % 3 === 0 ? '#e8d4b0' : (s.x + s.z) % 3 === 1 ? '#f2ece0' : '#e0c8a0';
    b.add(0, 0, 0, W, 0.2, D, '#c8b090');
    b.add(0.125, 0.2, 0.125, W - 0.25, H, D - 0.25, col);
    b.add(W / 2 - 0.25, 0.2, D - 0.13, 0.5, 0.9, 0.0625, '#3a2a1a', { noLine: true });
    b.add(0.0625, 0.2 + H, 0.0625, W - 0.125, 0.15, D - 0.125, shadeC(col, -0.08));
    b.add(0.0625, 0.2 + H - 0.3, D - 0.12, W - 0.125, 0.1, 0.0625, (s.x + s.z) % 2 ? '#b8302a' : '#2a8aa8', { noLine: true });
    if ((s.x + s.z * 2) % 3 === 0) { b.add(0.4, 0.35 + H, 0.4, 0.4, 0.3, 0.4, '#b8703a'); b.add(0.45, 0.65 + H, 0.45, 0.3, 0.25, 0.3, '#5a9a3a'); }
    return { blocks: b };
  },

  /** Puesto del tianguis: un petate en el suelo con montoncitos de mazorcas, chiles, cacao, frijol y mantas, y un toldo de
   *  manta de algodón del color `color` sobre cuatro palos. */
  puesto_tianguis: (s) => {
    const v = new Vox();
    const W = (s.w ?? 2) * FINE, c = s.color ?? '#e8e0d0';
    for (let x = 1; x < W - 1; x++) for (let z = 1; z < 11; z++) v.set(x, 0, z, (x + z) % 2 ? '#c8a868' : '#b8985a');
    const goods = ['#e8c040', '#c8302a', '#6a3a1a', '#2a2a2a', '#3a8a4a', '#e8862a'];
    for (let i = 0; i * 5 + 3 < W - 3; i++) {
      const x = 2 + i * 5, col = goods[(i + s.x) % goods.length];
      for (let y = 1; y < 4; y++) v.box(x + (y - 1), y, 3 + (y - 1), 4 - (y - 1) * 2, 1, 4 - (y - 1) * 2, y === 3 ? shadeC(col, 0.15) : col);
    }
    for (const x of [1, W - 2]) for (const z of [1, 10]) v.box(x, 0, z, 1, 16, 1, WOOD_D);
    for (let x = 0; x < W; x++) for (let z = 0; z < 12; z++) v.set(x, 16, z, (x + z) % 7 === 0 ? shadeC(c, -0.1) : c);
    return { v, res: FINE };
  },

  /** Chinampa: una parcela hecha a mano sobre el lago con capas de lodo y plantas, sujeta con estacas y con ahuejotes en
   *  las esquinas; arriba, milpa (maíz alto con su mazorca, frijol y calabaza) y una fila de cempasúchil. */
  chinampa: (s) => {
    const v = new Vox();
    const W = (s.w ?? 3) * FINE, D = (s.d ?? 2) * FINE;
    for (let x = 0; x < W; x++) for (let z = 0; z < D; z++) for (let y = 0; y < 3; y++) {
      const edge = x === 0 || z === 0 || x === W - 1 || z === D - 1;
      v.set(x, y, z, edge ? (y === 2 && (x + z) % 3 === 0 ? '#8a6a3a' : '#5a4228') : y === 2 ? ((x + z) % 4 ? '#4a3a24' : '#5a4a2a') : '#3a2e1e');
    }
    // Estacas del borde
    for (let x = 0; x < W; x += 3) { v.box(x, 0, 0, 1, 5, 1, '#7a5a32'); v.box(x, 0, D - 1, 1, 5, 1, '#7a5a32'); }
    // Surcos de maíz con mazorcas, y entre ellos frijol y calabaza
    for (let z = 4; z < D - 4; z += 4) for (let x = 4; x < W - 4; x += 3) {
      if (z === D - 5 - ((D - 9) % 4) && (x / 3) % 2) { for (let k = 0; k < 2; k++) v.set(x + k, 3, z, '#e8862a', true); continue; }
      const h = 12 + ((x * 5 + z * 3) % 5);
      for (let y = 3; y < 3 + h; y++) v.set(x, y, z, y % 4 === 0 ? '#7ab04a' : '#5a9a3a');
      v.set(x + 1, 3 + h - 3, z, '#5a9a3a'); v.set(x - 1, 3 + h - 5, z, '#5a9a3a');
      if ((x + z) % 2) v.box(x + 1, 3 + Math.floor(h / 2), z, 1, 2, 1, '#e8c040');
      v.set(x + 1, 3, z + 1, '#3a7a2a'); if ((x + z) % 3 === 0) v.box(x, 3, z + 2, 2, 1, 1, '#e8a030');
    }
    // Ahuejotes en las esquinas
    for (const [x, z] of [[1, 1], [W - 3, D - 3]]) {
      for (let y = 3; y < 20; y++) v.box(x, y, z, 2, 1, 2, '#7a6a4a');
      for (let y = 14; y < 44; y++) { const r = 2.2 * Math.sin(((y - 14) / 30) * Math.PI) + 0.6; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (i * i + j * j <= r * r && (i + j + y) % 4) v.set(x + i, y, z + j, (i + y) % 3 ? '#5a8a3a' : '#6a9a42'); }
    }
    return { v, res: FINE };
  },

  /** Canoa: un tronco ahuecado, bajo, con su carga (mazorcas, flores o mantas). Va a lo largo del lado más largo. */
  canoa: (s) => {
    const W = s.w ?? 1, D = s.d ?? 3, alongX = W > D, L = alongX ? W : D;
    const b = new Blocks();
    const WD = '#8a5a32', WD2 = '#6a4224', y0 = 0.375;
    const put = (u: number, y: number, t: number, du: number, h: number, dt: number, col: string) => (alongX ? b.add(u, y, t, du, h, dt, col) : b.add(t, y, u, dt, h, du, col));
    put(0.25, y0, 0.2, L - 0.5, 0.3, 0.6, WD);
    put(0.0625, y0 + 0.125, 0.3, 0.25, 0.2, 0.4, WD2); put(L - 0.3125, y0 + 0.125, 0.3, 0.25, 0.2, 0.4, WD2);
    put(0.375, y0 + 0.3, 0.25, L - 0.75, 0.05, 0.5, '#5a3a1e');
    const cargo = s.color ?? '#3a8a4a';
    for (let u = 0.75; u < L - 0.9; u += 0.5) put(u, y0 + 0.3, 0.3, 0.375, 0.2, 0.4, (u * 4) % 2 ? cargo : '#e8c040');
    put(L - 0.75, y0 + 0.3, 0.45, 0.0625, 1.6, 0.0625, '#7a5a32');
    return { blocks: b };
  },

  /** El albarradón: el dique que mandó hacer Nezahualcóyotl en el lago, con dos filas de estacas y, entre ellas, piedras y
   *  tierra apisonada. Separa el agua salada (afuera) de la dulce (adentro). Va a lo largo del lado más largo. */
  albarradon: (s) => {
    const W = s.w ?? 1, D = s.d ?? 6, alongX = W > D, L = alongX ? W : D;
    const b = new Blocks();
    const put = (u: number, y: number, t: number, du: number, h: number, dt: number, col: string, o: { noLine?: boolean } = {}) =>
      alongX ? b.add(u, y, t, du, h, dt, col, o) : b.add(t, y, u, dt, h, du, col, o);
    put(0, -0.2, 0.2, L, 1.0, 0.6, '#8a7a62');
    for (let u = 0; u < L; u += 0.5) put(u + 0.1, 0.8, 0.25, 0.3, 0.15, 0.5, (u * 2) % 2 ? '#9a8a6a' : '#7a6a52', { noLine: true });
    for (let u = 0.0625; u < L; u += 0.25) for (const t of [0.125, 0.8125]) put(u, -0.2, t, 0.125, 1.4 + ((u * 8) % 3) * 0.06, 0.0625, '#6a4a2a');
    put(0, 1.1, 0.125, L, 0.0625, 0.0625, '#a8885a', { noLine: true });
    put(0, 1.1, 0.8125, L, 0.0625, 0.0625, '#a8885a', { noLine: true });
    return { blocks: b };
  },

  /** La compuerta del albarradón: dos pilares de piedra con un travesaño y tablones que se suben y se bajan para dejar
   *  pasar o atajar el agua. */
  compuerta: (s) => {
    const W = s.w ?? 2;
    const b = new Blocks();
    for (const x of [0, W - 0.5]) { b.add(x, 0, 0.125, 0.5, 2.4, 0.75, '#a89a80'); b.add(x - 0.0625, 2.4, 0.0625, 0.625, 0.2, 0.875, '#c8bca0'); }
    b.add(0.25, 2.2, 0.375, W - 0.5, 0.25, 0.25, '#6a4a2a');
    for (let y = 0; y < 1.6; y += 0.3) b.add(0.5, y, 0.4375, W - 1, 0.25, 0.125, y % 0.6 ? '#8a6a3a' : '#7a5a32');
    b.add(W / 2 - 0.0625, 1.6, 0.4375, 0.125, 0.6, 0.125, '#5a3a1e');
    return { blocks: b };
  },

  // ----- París, 1885: la montaña de Santa Genoveva (Pasteur), con el Panteón, la Escuela Normal y su laboratorio -----

  /**
   * El Panteón de París: templo neoclásico de piedra clara sobre gradas. Al frente, el pórtico de columnas corintias
   * con su frontón; atrás, el tambor redondo rodeado de columnas, la cúpula de piedra y la linterna. Mira al sur.
   */
  panteon: (s) => {
    const W = s.w ?? 10, D = s.d ?? 8;
    const b = new Blocks();
    const ST = '#e8e0cc', ST_D = '#d4cab0', ST_L = '#f2ecdc', DOME = '#d8d2c2';
    // Gradas y cuerpo (en cruz: la nave y los brazos)
    for (let k = 0; k < 3; k++) b.add(k * 0.125, k * 0.25, k * 0.125, W - k * 0.25, 0.25, D - k * 0.25, k % 2 ? ST : ST_D);
    b.add(1, 0.75, 0.25, W - 2, 3.5, D - 2.25, ST);
    b.add(0.375, 0.75, 1.75, W - 0.75, 3.5, D - 4.75, ST);
    b.add(0.875, 4.25, 0.125, W - 1.75, 0.375, D - 2, ST_L);
    // Ventanas ciegas (el Panteón casi no tiene ventanas) y guirnaldas en la cornisa
    for (let x = 1.5; x < W - 1.5; x += 1.25) b.add(x, 4.375, D - 2.27, 0.5, 0.125, 0.0625, '#c8bea4', { noLine: true });
    // El pórtico: seis columnas al frente y dos atrás, el arquitrabe y el frontón triangular
    const P = D - 2;
    for (let k = 0; k < 6; k++) { const x = 2.5 + k * ((W - 5.5) / 5); for (const z of [D - 0.625, P + 0.5]) { b.add(x, 0.75, z, 0.375, 3.25, 0.375, ST_L); b.add(x - 0.0625, 3.875, z - 0.0625, 0.5, 0.25, 0.5, ST_D); } }
    b.add(2.25, 4.125, P, W - 4.5, 0.5, 2, ST_L);
    for (let k = 0; k < 6; k++) { const i = k * 0.45; b.add(2.25 + i, 4.625 + k * 0.25, P + 0.125, W - 4.5 - i * 2, 0.25, 1.875, k % 2 ? ST : ST_L); }
    b.add(W / 2 - 1.25, 4.75, D - 0.13, 2.5, 0.5, 0.0625, '#b8ae94', { noLine: true });
    b.add(W / 2 - 0.5, 0.75, P - 0.01, 1, 2, 0.0625, '#3a2e24', { noLine: true });
    // El tambor con su anillo de columnas, la cúpula y la linterna (círculos hechos de franjas)
    const cx = W / 2, cz = (D - 2) / 2 + 0.25;
    const disc = (y: number, r: number, h: number, c: string) => { for (let z = -r; z < r; z += 0.25) { const half = Math.sqrt(Math.max(0, r * r - (z + 0.125) * (z + 0.125))); if (half > 0.1) b.add(cx - half, y, cz + z, half * 2, h, 0.25, c, { noLine: true }); } };
    disc(4.625, 2.6, 0.375, ST_D);
    disc(5, 2.1, 1.75, ST);
    for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; b.add(cx + Math.cos(a) * 2.35 - 0.125, 5, cz + Math.sin(a) * 2.35 - 0.125, 0.25, 1.75, 0.25, ST_L); }
    disc(6.75, 2.5, 0.25, ST_L);
    for (let k = 0; k < 9; k++) { const a = (k / 9) * (Math.PI / 2); disc(7 + Math.sin(a) * 2, Math.cos(a) * 2.1 + 0.15, 0.25, k % 2 ? DOME : '#e2dccc'); }
    disc(9.25, 0.45, 0.875, ST_L);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; b.add(cx + Math.cos(a) * 0.45 - 0.0625, 9.375, cz + Math.sin(a) * 0.45 - 0.0625, 0.125, 0.5, 0.125, '#bab29e', { noLine: true }); }
    disc(10.125, 0.3, 0.25, DOME);
    b.add(cx - 0.0625, 10.375, cz - 0.0625, 0.125, 0.75, 0.125, '#c8a040');
    b.add(cx - 0.25, 10.75, cz - 0.0625, 0.5, 0.125, 0.125, '#c8a040');
    return { blocks: b };
  },

  /**
   * La Escuela Normal Superior (rue d'Ulm): tres pisos de piedra crema con ventanas altas en fila, el cuerpo del medio
   * más alto, con su frontón y un reloj, la puerta en arco y techo de pizarra. Mira al sur (con `rot: 2`, al norte).
   */
  escuela_normale: (s) => {
    const W = s.w ?? 14, D = s.d ?? 4, H = 3.25;
    const b = new Blocks();
    const ST = '#ece2c8', ST_D = '#d8ccae', SLATE = '#5a6474';
    b.add(0, 0, 0, W, H, D, ST);
    b.add(-0.0625, 0, -0.0625, W + 0.125, 0.75, D + 0.125, ST_D);
    for (const y of [1.125, 2.125]) b.add(-0.0625, y, -0.0625, W + 0.125, 0.125, D + 0.125, ST_D);
    // Ventanas altas en los dos lados largos, con su marco
    for (const [z, out] of [[D, 0.01], [0, -0.07]] as const) for (let x = 0.5; x < W - 0.5; x += 1) {
      if (z === D && Math.abs(x + 0.25 - W / 2) < 1) continue;
      for (const y of [0.25, 1.375, 2.375]) { b.add(x, y, z + out, 0.5, 0.625, 0.0625, '#2a3440', { noLine: true }); b.add(x - 0.0625, y - 0.0625, z + out - 0.01, 0.625, 0.0625, 0.0625, '#f4ecd8', { noLine: true }); }
    }
    for (const x of [-0.07, W + 0.01]) for (let z = 0.75; z < D - 0.5; z += 1) for (const y of [1.375, 2.375]) b.add(x, y, z, 0.0625, 0.625, 0.5, '#2a3440', { noLine: true });
    // El cuerpo del medio: más alto, con la puerta en arco, el reloj y el frontón
    const m0 = W / 2 - 1.5;
    b.add(m0, 0, D - 0.25, 3, H + 0.75, 0.5, ST);
    b.add(m0 + 0.875, 0, D + 0.26, 1.25, 1.25, 0.0625, '#4a3424', { noLine: true });
    b.add(m0 + 1, 1.25, D + 0.26, 1, 0.25, 0.0625, '#4a3424', { noLine: true });
    b.add(m0 + 1.25, 2.5, D + 0.26, 0.5, 0.5, 0.0625, '#f4f0e0', { noLine: true });
    b.add(m0 + 1.4375, 2.625, D + 0.32, 0.125, 0.25, 0.0625, '#1a1a1a', { noLine: true });
    for (let k = 0; k < 4; k++) b.add(m0 + k * 0.375, H + 0.75 + k * 0.25, D - 0.25, 3 - k * 0.75, 0.25, 0.5, k % 2 ? ST_D : ST);
    b.add(m0 + 0.25, 3.25, D + 0.26, 2.5, 0.25, 0.0625, '#3a3a40', { noLine: true });
    // Techo de pizarra con buhardillas y chimeneas
    for (let k = 0; k < 3; k++) { const i = 0.125 + k * 0.3; b.add(i, H + k * 0.3, i, W - i * 2, 0.3, D - i * 2, k % 2 ? SLATE : '#646e80'); }
    b.add(-0.1, H - 0.05, -0.1, W + 0.2, 0.125, D + 0.2, '#f0e8d4');
    for (let x = 0.75; x < W - 0.8; x += 1.5) if (Math.abs(x - W / 2) > 1.6) { b.add(x, H + 0.1, D - 0.6, 0.5, 0.5, 0.4, ST); b.add(x + 0.125, H + 0.2, D - 0.21, 0.25, 0.3, 0.0625, '#2a3440', { noLine: true }); }
    for (const x of [1, W - 1.4]) b.add(x, H + 0.6, D / 2 - 0.2, 0.4, 0.75, 0.4, '#c8b8a0');
    return { blocks: b };
  },

  /**
   * El pabellón del laboratorio de Pasteur, en el patio de la Escuela Normal: una casa baja de ladrillo y piedra con
   * ventanales grandes (la luz para el microscopio), una claraboya en el techo y una chimenea para las estufas. Mira al sur.
   */
  pabellon_lab: (s) => {
    const W = s.w ?? 5, D = s.d ?? 3, H = 2;
    const b = new Blocks();
    const BR = '#b8684a', ST = '#e8dcc0';
    b.add(0, 0, 0, W, H, D, BR);
    b.add(-0.0625, 0, -0.0625, W + 0.125, 0.375, D + 0.125, ST);
    b.add(-0.0625, H - 0.25, -0.0625, W + 0.125, 0.25, D + 0.125, ST);
    for (const x of [-0.0625, W - 0.25]) b.add(x, 0, -0.0625, 0.3125, H, D + 0.125, ST);
    for (let x = 0.5; x < W - 0.6; x += 1.25) { b.add(x, 0.5, D + 0.01, 0.875, 1.125, 0.0625, '#6d9cb2', { noLine: true }); b.add(x + 0.375, 0.5, D + 0.03, 0.125, 1.125, 0.0625, '#f4ecd8', { noLine: true }); }
    b.add(W / 2 - 0.375, 0, D + 0.04, 0.75, 1.375, 0.0625, '#4a3424', { noLine: true });
    for (let x = 0.5; x < W - 0.6; x += 1.25) b.add(x, 0.75, -0.07, 0.75, 0.875, 0.0625, '#6d9cb2', { noLine: true });
    // Techo a dos aguas de zinc con la claraboya y la chimenea
    for (let k = 0; k < 4; k++) b.add(-0.125, H + k * 0.25, -0.125 + k * (D / 8), W + 0.25, 0.25, D + 0.25 - k * (D / 4), k % 2 ? '#7a828a' : '#8a929a');
    b.add(1, H + 0.5, D / 2 - 0.5, W - 2, 0.375, 1, '#a9d2de', { glass: true });
    b.add(W - 1, H + 0.5, 0.25, 0.375, 1.25, 0.375, BR);
    return { blocks: b };
  },

  /** Jaulas del patio: casetas de madera con rejilla de alambre, una encima de otra, para los conejos y los perros
   *  del laboratorio, con su paja. Miran al sur. */
  jaulas: (s) => {
    const v = new Vox();
    const W = (s.w ?? 2) * FINE, D = (s.d ?? 1) * FINE;
    for (const y of [0, 9]) {
      v.box(0, y, 1, W, 1, D - 2, WOOD_D);
      v.box(0, y + 1, 1, 1, 7, D - 2, WOOD); v.box(W - 1, y + 1, 1, 1, 7, D - 2, WOOD); v.box(0, y + 1, 1, W, 7, 1, WOOD);
      for (let x = 1; x < W - 1; x++) if (x % (W / 2) === 0) v.box(x, y + 1, 2, 1, 7, D - 3, WOOD);
      for (let x = 1; x < W - 1; x++) for (let yy = y + 1; yy < y + 8; yy++) if (x % 2 === 0 || yy % 2 === 0) v.set(x, yy, D - 2, '#9a9aa2');
      for (let x = 1; x < W - 1; x += 2) v.set(x, y + 1, 4 + (x % 3), '#e8c860');
    }
    v.box(-1, 17, 0, W + 2, 1, D, WOOD_D);
    // Un conejo blanco asomado en la de abajo
    v.box(3, 1, 4, 3, 2, 3, '#f4f0ec'); v.box(4, 3, 6, 2, 2, 1, '#f4f0ec'); v.set(4, 5, 6, '#f4f0ec'); v.set(5, 5, 6, '#f4f0ec'); v.set(4, 4, 7, '#c83a4a');
    return { v, res: FINE };
  },

  /** Fuente Wallace: el bebedero de hierro fundido verde de París (hay desde 1872), con cuatro cariátides que sostienen
   *  una cupulita, y un chorrito de agua al medio. */
  fuente_wallace: () => {
    const v = new Vox();
    const G = '#2a5a3a', GL = '#3a7a4a';
    v.box(3, 0, 3, 6, 2, 6, G); v.box(4, 2, 4, 4, 4, 4, GL);
    for (const [x, z] of [[4, 4], [7, 4], [4, 7], [7, 7]]) { v.box(x, 6, z, 1, 9, 1, GL); v.set(x, 15, z, G); }
    v.box(3, 16, 3, 6, 1, 6, G); v.box(4, 17, 4, 4, 2, 4, GL); v.box(5, 19, 5, 2, 2, 2, G); v.set(5, 21, 5, GL);
    for (let y = 7; y < 15; y++) v.set(5 + (y % 2), y, 5 + ((y + 1) % 2), '#8ac8e8', true);
    return { v, res: FINE };
  },

  /** Columna Morris: la columna verde de los carteles de París (teatros, conciertos), con su cupulita y su moño. */
  columna_morris: () => {
    const v = new Vox();
    const G = '#2a5a3a', posters = ['#e8c040', '#c83a3a', '#f0e8d8', '#3a6ac8', '#e88a3a'];
    v.box(2, 0, 2, 8, 2, 8, G);
    for (let y = 2; y < 20; y++) for (let x = 3; x <= 8; x++) for (let z = 3; z <= 8; z++) {
      const edge = x === 3 || x === 8 || z === 3 || z === 8; if (!edge) continue;
      if ((x === 3 || x === 8) && (z === 3 || z === 8)) continue;
      v.set(x, y, z, y < 4 || y > 17 ? G : posters[(Math.floor(y / 5) + x + z) % posters.length]);
    }
    for (let x = 2; x <= 9; x++) for (let z = 2; z <= 9; z++) if ((x - 5.5) ** 2 + (z - 5.5) ** 2 < 18) v.set(x, 20, z, G);
    v.box(4, 21, 4, 4, 2, 4, '#3a7a4a'); v.box(5, 23, 5, 2, 2, 2, G); v.set(5, 25, 5, '#c8a040');
    return { v, res: FINE };
  },

  /** Estanque de piedra (el del jardín del Luxemburgo, octogonal, o el del patio de la Escuela Normal): borde de piedra,
   *  el agua y un surtidor al medio. En el del Luxemburgo navegan barquitos de vela de los niños. */
  estanque: (s) => {
    const W = s.w ?? 6, D = s.d ?? 4;
    const b = new Blocks();
    const ST = '#d8d0bc', cut = Math.min(W, D) * 0.3;
    for (let z = 0; z < D; z += 0.25) {
      const e = Math.max(0, cut - Math.min(z, D - 0.25 - z));
      b.add(e, 0, z, W - e * 2, 0.375, 0.25, ST, { noLine: true });
      b.add(e + 0.25, 0.05, z, Math.max(0.125, W - e * 2 - 0.5), 0.375, 0.25, z > 0.125 && z < D - 0.375 ? '#4a9ad0' : ST, { noLine: true });
    }
    b.add(W / 2 - 0.25, 0.375, D / 2 - 0.25, 0.5, 0.5, 0.5, ST);
    b.add(W / 2 - 0.0625, 0.875, D / 2 - 0.0625, 0.125, 0.75, 0.125, '#c8e8ff', { glow: true, noLine: true });
    if (W >= 5) for (const [x, z, c] of [[1.25, D / 2 - 0.5, '#f4f0e8'], [W - 1.75, D / 2 + 0.25, '#e8c040']] as const) {
      b.add(x, 0.45, z, 0.5, 0.125, 0.25, '#8a5a32'); b.add(x + 0.1875, 0.5, z + 0.0625, 0.125, 0.5, 0.125, '#6a4a2a'); b.add(x + 0.3125, 0.55, z + 0.0625, 0.0625, 0.375, 0.25, c, { noLine: true });
    }
    return { blocks: b };
  },

  /** Mesa del laboratorio de Pasteur: madera oscura, los matraces de cuello de cisne (curvo, como el cuello del ave),
   *  tubos de ensayo en su gradilla, una lámpara de alcohol encendida y el microscopio de bronce. */
  mesa_pasteur: (s) => {
    const v = new Vox();
    const W = (s.w ?? 2) * FINE;
    v.box(0, 8, 1, W, 1, 10, '#6a4a2a');
    for (const [x, z] of [[0, 1], [W - 1, 1], [0, 10], [W - 1, 10]]) v.box(x, 0, z, 1, 8, 1, '#4a3420');
    v.box(1, 2, 2, W - 2, 1, 8, '#5a3e24');
    // Matraces de cuello de cisne (el cuello sube y se dobla hacia abajo)
    for (let k = 0; k < Math.max(1, Math.floor(W / 12)); k++) {
      const x0 = 2 + k * 12;
      v.box(x0, 9, 3, 3, 3, 3, '#c8e8ff'); v.box(x0, 10, 3, 3, 1, 3, '#e8d890');
      for (const [dx, dy, dz] of [[1, 12, 4], [1, 13, 4], [1, 14, 4], [2, 15, 4], [3, 15, 4], [4, 14, 4], [4, 13, 4]]) v.set(x0 + dx, dy, dz, '#c8e8ff');
    }
    // Gradilla con tubos, lámpara y microscopio
    v.box(W - 10, 9, 7, 4, 1, 2, '#8a5a32');
    for (let x = W - 10; x < W - 6; x++) { v.set(x, 10, 8, '#c8e8ff'); v.set(x, 11, 8, x % 2 ? '#e8d890' : '#9ac85a'); }
    v.box(W - 5, 9, 7, 2, 2, 2, '#c8e8ff'); v.set(W - 4, 11, 8, '#ffb040', true);
    v.box(W - 5, 9, 2, 3, 1, 3, '#2a2a2a'); v.box(W - 4, 10, 3, 1, 5, 1, '#b8883a'); v.box(W - 5, 15, 3, 2, 1, 1, '#b8883a'); v.set(W - 5, 14, 4, '#b8883a');
    return { v, res: FINE };
  },

  /** Carrito de la leche: dos ruedas grandes y los tarros de lata de la lechera, con su tapa. */
  carro_leche: (s) => {
    const v = new Vox();
    const W = (s.w ?? 2) * FINE;
    v.box(2, 5, 2, W - 4, 1, 8, WOOD);
    for (const x of [2, W - 3]) v.box(x, 6, 2, 1, 2, 8, WOOD_D);
    for (const z of [0, 10]) { for (let a = 0; a < 16; a++) { const t = (a / 16) * Math.PI * 2; v.set(W / 2 + Math.round(Math.cos(t) * 4), 4 + Math.round(Math.sin(t) * 4), z, WOOD_D); } v.set(W / 2, 4, z, METAL); }
    v.box(W - 2, 5, 4, 4, 1, 1, WOOD_D); v.box(W - 2, 5, 7, 4, 1, 1, WOOD_D);
    for (let x = 3; x < W - 5; x += 4) { v.box(x, 6, 3, 3, 6, 3, '#b8c0c8'); v.box(x, 12, 3, 3, 1, 3, '#8a929a'); v.set(x + 1, 13, 4, '#8a929a'); v.box(x, 6, 6, 3, 5, 3, '#c8d0d8'); v.box(x, 11, 6, 3, 1, 3, '#8a929a'); }
    return { v, res: FINE };
  },

  /**
   * La catedral de San Esteban (Stephansdom), en el centro de Viena: la nave gótica de piedra gris con su techo
   * altísimo de tejas de colores en zigzag (amarillo, verde y negro), los dos torreones bajos del frente (las torres
   * paganas) y, al costado sur, la torre alta y afilada, el «Steffl», con su aguja. La fachada mira al oeste (x = 0).
   */
  stephansdom: (s) => {
    const W = s.w ?? 12, D = s.d ?? 6, H = 3.5;
    const b = new Blocks();
    const ST = '#b8b2a4', ST_D = '#9a948a', ST_L = '#cec8ba';
    b.add(0, 0, 0, W, H, D, ST);
    b.add(-0.0625, 0, -0.0625, W + 0.125, 0.5, D + 0.125, ST_D);
    // Contrafuertes y ventanales en punta a los lados
    for (let x = 1.5; x < W - 0.8; x += 1.5) for (const [z, o] of [[D, 0.01], [0, -0.07]] as const) {
      b.add(x - 0.25, 0, z + (o > 0 ? 0 : -0.3), 0.3, H + 0.25, 0.3, ST_D);
      b.add(x + 0.3, 0.75, z + o, 0.5, 2, 0.0625, '#3a4a6a', { noLine: true });
      b.add(x + 0.425, 2.75, z + o, 0.25, 0.25, 0.0625, '#3a4a6a', { noLine: true });
    }
    // El techo empinado de tejas en zigzag de colores
    const TIL = ['#e8c040', '#2a6a4a', '#1e1e22', '#f0ece0'];
    for (let k = 0; k < 12; k++) {
      const i = k * (D / 24);
      for (let x = 0; x < W; x += 0.5) b.add(x, H + k * 0.25, i, 0.5, 0.25, D - i * 2, TIL[(Math.floor(x * 2) + k) % 3 === 0 ? 0 : (k + Math.floor(x * 2)) % 2 ? 1 : 2], { noLine: true });
    }
    // La fachada oeste: el portal gigante y las dos torres paganas
    for (const z of [0.25, D - 1.75]) { b.add(-0.5, 0, z, 1.5, H + 2, 1.5, ST_L); for (let k = 0; k < 3; k++) b.add(-0.375 + k * 0.125, H + 2 + k * 0.5, z + 0.125 + k * 0.125, 1.25 - k * 0.25, 0.5, 1.25 - k * 0.25, k % 2 ? ST : ST_D); }
    b.add(-0.5, 0, D / 2 - 1, 0.6, H + 1, 2, ST_L);
    b.add(-0.57, 0, D / 2 - 0.5, 0.0625, 1.75, 1, '#4a3424', { noLine: true });
    b.add(-0.57, 1.75, D / 2 - 0.25, 0.0625, 0.5, 0.5, '#4a3424', { noLine: true });
    b.add(-0.57, 2.5, D / 2 - 0.4, 0.0625, 0.8, 0.8, '#6a7aa8', { noLine: true });
    // El Steffl: la torre sur, cuadrada abajo y cada vez más fina, con su aguja
    const tx = W * 0.55, tz = D - 0.5;
    for (let k = 0; k < 8; k++) { const w = 2.5 - k * 0.22, y = k * 1.25; b.add(tx - w / 2, y, tz - w / 2 + 0.5, w, 1.25, w, k % 2 ? ST : ST_L); b.add(tx - w / 2 + 0.3, y + 0.25, tz + w / 2 + 0.51, w - 0.6, 0.75, 0.0625, '#3a4a6a', { noLine: true }); }
    for (let k = 0; k < 10; k++) { const w = 0.75 - k * 0.07, y = 10 + k * 0.4; b.add(tx - w / 2, y, tz + 0.5 - w / 2, w, 0.4, w, ST_D); }
    b.add(tx - 0.0625, 14, tz + 0.4375, 0.125, 0.8, 0.125, '#c8a040');
    return { blocks: b };
  },

  /**
   * El Theater an der Wien (abierto en 1801), junto al río Wien: un edificio largo y sencillo de color crema, con
   * ventanas en fila, el techo de tejas y, en el frente, la puerta de Papageno: un portal con la estatua del pajarero
   * de La flauta mágica de Mozart (Schikaneder, el dueño, lo hizo famoso) y tres niños encima. Mira al sur (con
   * `rot: 2`, al norte).
   */
  teatro_wien: (s) => {
    const W = s.w ?? 10, D = s.d ?? 4, H = 3;
    const b = new Blocks();
    const ST = '#efe2c0', ST_D = '#d8c8a0', ROOF = '#8a4a3a';
    b.add(0, 0, 0, W, H, D, ST);
    b.add(-0.0625, 0, -0.0625, W + 0.125, 0.5, D + 0.125, ST_D);
    b.add(-0.0625, H - 0.25, -0.0625, W + 0.125, 0.25, D + 0.125, '#f8f0dc');
    for (let x = 0.5; x < W - 0.5; x += 1) if (Math.abs(x + 0.25 - W / 2) > 1.4) for (const y of [0.75, 1.875]) b.add(x, y, D + 0.01, 0.5, 0.75, 0.0625, '#3a3a4a', { noLine: true });
    for (let x = 0.5; x < W - 0.5; x += 1) b.add(x, 1.875, -0.07, 0.5, 0.75, 0.0625, '#3a3a4a', { noLine: true });
    // La puerta de Papageno: dos pilastras, el arco y la estatua con sus pájaros
    const m = W / 2;
    b.add(m - 1.25, 0, D, 2.5, 2.75, 0.375, ST_D);
    b.add(m - 0.625, 0, D + 0.38, 1.25, 1.75, 0.0625, '#3a2418', { noLine: true });
    b.add(m - 0.375, 1.75, D + 0.38, 0.75, 0.25, 0.0625, '#3a2418', { noLine: true });
    b.add(m - 0.25, 2.75, D + 0.05, 0.5, 0.25, 0.25, ST_D);
    b.add(m - 0.15, 3, D + 0.1, 0.3, 0.55, 0.2, '#5a8a3a');
    b.add(m - 0.125, 3.55, D + 0.12, 0.25, 0.22, 0.18, '#e8b890');
    for (const x of [-0.6, 0.45]) b.add(m + x, 2.85, D + 0.15, 0.15, 0.3, 0.15, '#d8c8a0');
    for (const [x, c] of [[-0.35, '#e8c040'], [0.3, '#c8302a']] as const) b.add(m + x, 3.4, D + 0.25, 0.12, 0.1, 0.12, c, { noLine: true });
    // El techo a cuatro aguas
    for (let k = 0; k < 4; k++) { const i = k * 0.35; b.add(i - 0.125, H + k * 0.3, i - 0.125, W - i * 2 + 0.25, 0.3, D - i * 2 + 0.25, k % 2 ? ROOF : '#9a5a48'); }
    b.add(m - 2, H + 0.2, D - 0.3, 4, 0.5, 0.25, ST);
    b.add(m - 1.5, H + 0.25, D - 0.04, 3, 0.3, 0.0625, '#c8a040', { noLine: true });
    return { blocks: b };
  },

  /**
   * Casa vienesa del siglo XVIII: tres o cuatro pisos de colores suaves (`color`: crema, amarillo de Schönbrunn, rosa,
   * verde agua), con molduras blancas, marcos de ventana con frontoncitos y techo de tejas rojas con buhardillas y una
   * capa de nieve. Mira al sur.
   */
  casa_viena: (s) => {
    const W = s.w ?? 4, D = s.d ?? 3, H = s.h ?? 3;
    const b = new Blocks();
    const C = s.color ?? '#f0dca0', C_D = shadeC(C, -0.07), WHITE = '#f8f4ea';
    b.add(0, 0, 0, W, H, D, C);
    b.add(-0.0625, 0, -0.0625, W + 0.125, 0.75, D + 0.125, C_D);
    for (let y = 1; y < H; y += 1) b.add(-0.0625, y - 0.0625, -0.0625, W + 0.125, 0.0625, D + 0.125, WHITE, { noLine: true });
    for (let x = 0.375; x < W - 0.4; x += 1) {
      for (let y = 1.2; y < H - 0.3; y += 1) {
        b.add(x, y, D + 0.01, 0.5, 0.6, 0.0625, '#3a4458', { noLine: true });
        b.add(x - 0.0625, y + 0.6, D + 0.02, 0.625, 0.0625, 0.08, WHITE, { noLine: true });
        b.add(x + 0.125, y + 0.66, D + 0.02, 0.375, 0.0625, 0.08, WHITE, { noLine: true });
      }
      b.add(x, 1.2, -0.07, 0.5, 0.6, 0.0625, '#3a4458', { noLine: true });
    }
    b.add(W / 2 - 0.375, 0, D + 0.02, 0.75, 1, 0.0625, '#4a3020', { noLine: true });
    // Techo de tejas con nieve encima y una buhardilla
    for (let k = 0; k < 4; k++) { const i = k * (D / 8); b.add(-0.125, H + k * 0.25, -0.125 + i, W + 0.25, 0.25, D + 0.25 - i * 2, k === 3 ? '#f4f8fc' : k % 2 ? '#a8483a' : '#b85a44'); }
    b.add(-0.125, H + 0.5, -0.125, W + 0.25, 0.08, 0.3, '#f4f8fc', { noLine: true });
    if (W >= 3) { b.add(W / 2 - 0.4, H + 0.25, D - 0.7, 0.8, 0.6, 0.5, C); b.add(W / 2 - 0.25, H + 0.35, D - 0.21, 0.5, 0.35, 0.0625, '#3a4458', { noLine: true }); b.add(W / 2 - 0.5, H + 0.85, D - 0.75, 1, 0.12, 0.6, '#f4f8fc'); }
    b.add(0.5, H + 0.5, D / 2 - 0.2, 0.4, 0.8, 0.4, '#c8b8a0');
    return { blocks: b };
  },

  /** El bastión: la muralla de Viena (la que aguantó a los turcos en 1683), gruesa y baja, de piedra y ladrillo, con
   *  un camino arriba con su pretil y algunos árboles plantados encima (los vieneses paseaban por la muralla). */
  bastion: (s) => {
    const W = s.w ?? 10, D = s.d ?? 2, H = 1.75;
    const b = new Blocks();
    const ST = '#a8a090', ST_D = '#8a8274';
    for (let k = 0; k < 3; k++) b.add(k * 0.08, k * (H / 3), 0, W - k * 0.16, H / 3, D, k % 2 ? ST : ST_D);
    for (let x = 0; x < W; x += 0.5) b.add(x, H, D - 0.25, 0.375, 0.375, 0.25, ST);
    b.add(0, H - 0.01, 0.25, W, 0.05, D - 0.5, '#f0f4f8', { noLine: true });
    // Árboles pelados de invierno, con nieve en las ramas
    for (let x = 1.5; x < W - 1; x += 4) {
      b.add(x, H, 0.75, 0.25, 1.5, 0.25, '#4a3a32');
      for (const [dx, dy, dz, l] of [[-0.375, 1, 0.0625, 0.5], [0.25, 1.25, 0, 0.5], [-0.25, 1.5, 0.25, 0.375], [0.125, 1.625, -0.25, 0.375]] as const) {
        b.add(x + Math.min(0, dx), H + dy, 0.75 + dz, Math.abs(dx) + 0.125, 0.125, 0.125, '#4a3a32', { noLine: true });
        b.add(x + dx, H + dy + 0.125, 0.75 + dz, 0.125, l, 0.125, '#4a3a32', { noLine: true });
        b.add(x + dx, H + dy + 0.125 + l, 0.75 + dz, 0.125, 0.0625, 0.125, '#f4f8fc', { noLine: true });
      }
    }
    return { blocks: b };
  },

  /** La columna de la peste (en el Graben): un monumento barroco de nubes de mármol blanco que suben en espiral, con
   *  angelitos, y la Trinidad de oro arriba. Se levantó en 1693, tras una epidemia de peste. */
  columna_peste: () => {
    const v = new Vox();
    const M = '#f0ece4', MD = '#d8d2c6', G = '#d8b040';
    v.box(1, 0, 1, 10, 3, 10, MD); v.box(2, 3, 2, 8, 4, 8, M);
    for (let y = 7; y < 34; y++) { const a = y * 0.55, r = 3 - y * 0.05; for (let k = 0; k < 3; k++) { const t = a + k * 2.1; v.box(6 + Math.round(Math.cos(t) * r) - 1, y, 6 + Math.round(Math.sin(t) * r) - 1, 2, 1, 2, (y + k) % 5 ? M : MD); } v.box(5, y, 5, 2, 1, 2, M); }
    for (const [x, y, z] of [[3, 14, 8], [9, 20, 4], [4, 26, 3]]) { v.box(x, y, z, 1, 2, 1, '#f4d8c0'); v.set(x - 1, y + 1, z, G); v.set(x + 1, y + 1, z, G); }
    v.box(5, 34, 5, 2, 3, 2, G); v.box(4, 36, 5, 4, 1, 1, G); v.set(6, 37, 5, G, true);
    return { v, res: FINE };
  },

  /** Puesto de castañas asadas: el carrito de hierro de los castañeros de Viena en invierno, con el brasero encendido,
   *  la chimenea que echa humo, el cucurucho de papel y el techito con nieve. */
  puesto_castanas: (s) => {
    const v = new Vox();
    const W = (s.w ?? 1) * FINE;
    v.box(1, 0, 2, W - 2, 6, 8, '#3a3a40'); v.box(1, 6, 2, W - 2, 1, 8, '#2a2a30');
    for (let x = 2; x < W - 2; x++) for (let z = 3; z < 9; z++) v.set(x, 7, z, (x + z) % 3 ? '#6a3a1e' : '#ff7a2a', (x + z) % 3 === 0);
    v.box(W - 3, 7, 3, 2, 10, 2, '#2a2a30');
    for (let y = 17; y < 22; y++) v.set(W - 3 + (y % 2), y, 3 + ((y + 1) % 2), '#d8d8e0', true);
    v.box(0, 12, 1, W, 1, 10, '#8a3a2a'); v.box(0, 13, 1, W, 1, 10, '#f4f8fc');
    for (const [x, z] of [[1, 2], [1, 9]]) v.box(x, 7, z, 1, 5, 1, '#5a4a3a');
    v.box(2, 7, 9, 2, 3, 1, '#f0e4c8'); v.set(2, 10, 9, '#6a3a1e');
    for (const z of [0, 11]) for (let a = 0; a < 12; a++) { const t = (a / 12) * Math.PI * 2; v.set(W / 2 + Math.round(Math.cos(t) * 2), 2 + Math.round(Math.sin(t) * 2), z, '#2a2a30'); }
    return { v, res: FINE };
  },

  /** El escenario del teatro: tablas de madera con las candilejas al borde (velas detrás de una pantallita), el
   *  telón rojo recogido a los lados y el fondo pintado. Mira al sur. */
  escenario: (s) => {
    const W = s.w ?? 19, D = s.d ?? 2;
    const b = new Blocks();
    b.add(0, 0, 0, W, 0.75, D, '#8a5a32');
    for (let x = 0; x < W; x += 0.5) b.add(x, 0.74, 0, 0.5, 0.02, D, x % 1 ? '#9a6a3a' : '#7a4a2a', { noLine: true });
    for (let x = 0.5; x < W - 0.4; x += 1) { b.add(x, 0.75, D - 0.2, 0.25, 0.15, 0.15, '#2a2a2a'); b.add(x + 0.08, 0.9, D - 0.15, 0.08, 0.12, 0.08, '#ffd880', { glow: true, noLine: true }); }
    // El telón rojo recogido y el arco de arriba
    for (const x of [0, W - 1.5]) { b.add(x, 0.75, D - 0.6, 1.5, 4.5, 0.4, '#a81e2a'); for (let y = 1; y < 5; y += 0.5) b.add(x + 0.25, 0.75 + y, D - 0.62, 0.125, 0.4, 0.0625, '#881a22', { noLine: true }); }
    b.add(0, 5.25, D - 0.6, W, 0.75, 0.4, '#a81e2a');
    b.add(0, 5.1, D - 0.65, W, 0.15, 0.1, '#c8a040');
    // El fondo pintado: un paisaje de invierno con el campo (la Sexta, la Pastoral, también se estrenó ese día)
    b.add(1.5, 0.75, 0, W - 3, 4.5, 0.25, '#9ab8d8');
    b.add(1.5, 0.75, 0.26, W - 3, 1.5, 0.0625, '#7a9a5a', { noLine: true });
    for (let x = 3; x < W - 3; x += 3) b.add(x, 2.25, 0.27, 1.5, 0.8, 0.0625, '#5a7a4a', { noLine: true });
    return { blocks: b };
  },

  /** Piano de cola vienés de 1808 (un fortepiano): caja de nogal en forma de ala, patas torneadas, la tapa abierta y el
   *  teclado con las teclas largas negras y las cortas blancas, al revés que hoy. Sobre el atril, una partitura. */
  piano_cola: (s) => {
    const v = new Vox();
    const W = (s.w ?? 2) * FINE, D = (s.d ?? 2) * FINE, WOOD_N = '#5a3420';
    for (let z = 0; z < D - 4; z++) { const hw = z < 6 ? W : Math.round(W - (z - 6) * 0.5); v.box(0, 8, z, Math.max(4, hw), 3, 1, WOOD_N); }
    v.box(0, 7, D - 4, W, 2, 3, '#3a2214');
    for (let x = 0; x < W; x++) v.set(x, 9, D - 3, x % 3 === 1 ? '#f4f0e8' : '#1a1418');
    for (let k = 0; k < 10; k++) v.box(1, 11 + Math.round(k * 0.6), k + 1, Math.max(3, W - 2 - k), 1, 1, '#4a2a18');
    v.box(W / 2 - 3, 11, D - 6, 6, 4, 1, '#f4ecd8'); for (let y = 12; y < 15; y++) v.box(W / 2 - 2, y, D - 5, 4, 1, 1, '#6a5a48');
    for (const [x, z] of [[1, D - 5], [W - 2, D - 5], [2, 2]]) v.box(x, 0, z, 1, 7, 1, '#3a2214');
    return { v, res: FINE };
  },

  /** Atriles de la orquesta: un par de sillas de madera con su atril de hierro y la partitura abierta, y un
   *  instrumento apoyado (un violín o un violonchelo). */
  atriles: (s) => {
    const v = new Vox();
    const W = (s.w ?? 1) * FINE;
    for (const x0 of [1, W - 5].filter((x, i, a) => a.indexOf(x) === i)) {
      v.box(x0, 4, 6, 4, 1, 4, WOOD); for (const [x, z] of [[x0, 6], [x0 + 3, 6], [x0, 9], [x0 + 3, 9]]) v.box(x, 0, z, 1, 4, 1, WOOD_D); v.box(x0, 5, 9, 4, 4, 1, WOOD);
      v.box(x0 + 1, 0, 2, 1, 9, 1, '#2a2a30'); v.box(x0 - 1, 9, 2, 5, 3, 1, '#f4ecd8'); for (let y = 10; y < 12; y++) v.box(x0, y, 1, 3, 1, 1, '#6a5a48');
    }
    v.box(W - 3, 1, 4, 2, 7, 1, '#8a4a1a'); v.box(W - 3, 8, 4, 1, 3, 1, '#3a2214');
    return { v, res: FINE };
  },

  /**
   * El teatro del Globo (1599), en Bankside: un anillo de veinte lados de madera con paredes encaladas y vigas
   * oscuras, tres pisos de galerías, techo de paja y el patio al aire libre en el medio, donde el público de a un
   * penique miraba de pie. Adentro, el escenario con su techito pintado de cielo sobre dos columnas, y encima, la
   * casita con la bandera que avisaba que había función. Con `color` y menos tamaño sirve para el Rose, el vecino.
   * La puerta mira al norte (z = 0), hacia el río.
   */
  globo_teatro: (s) => {
    const W = s.w ?? 7, D = s.d ?? 7, H = W >= 7 ? 3 : 2.25;
    const b = new Blocks();
    const WALL = s.color ?? '#f2ead8', BEAM = '#3a2a1e', THATCH = '#c8a060';
    const cx = W / 2, cz = D / 2, R = Math.min(W, D) / 2 - 0.05, r0 = R - 1.1;
    // El anillo, hecho de franjas: paredes con vigas, y adentro las galerías abiertas
    for (let z = 0; z < D; z += 0.25) for (let x = 0; x < W; x += 0.25) {
      const d = Math.hypot(x + 0.125 - cx, z + 0.125 - cz);
      if (d > R || d < r0) continue;
      const a = Math.atan2(z + 0.125 - cz, x + 0.125 - cx), f = ((a + Math.PI) / (Math.PI * 2)) * 20;
      const post = Math.abs(f - Math.floor(f) - 0.5) > 0.4;
      if (d > R - 0.3) b.add(x, 0, z, 0.25, H, 0.25, post ? BEAM : WALL, { noLine: true });
      else b.add(x, 0, z, 0.25, 0.125, 0.25, '#8a6a4a', { noLine: true });
      for (let y = 1; y < H; y += H / 3) if (d <= R - 0.3) b.add(x, y - 0.06, z, 0.25, 0.12, 0.25, '#6a4a30', { noLine: true });
      b.add(x, H, z, 0.25, 0.25, 0.25, (Math.floor(x * 4) + Math.floor(z * 4)) % 5 ? THATCH : '#a8844a', { noLine: true });
      if (d > R - 0.75) b.add(x, H + 0.25, z, 0.25, 0.25, 0.25, THATCH, { noLine: true });
    }
    // Las vigas horizontales de la pared, por fuera
    for (let k = 0; k < 40; k++) {
      const a = (k / 40) * Math.PI * 2, x = cx + Math.cos(a) * (R - 0.05) - 0.125, z = cz + Math.sin(a) * (R - 0.05) - 0.125;
      for (const y of [H / 3, (2 * H) / 3]) b.add(x, y, z, 0.25, 0.08, 0.25, BEAM, { noLine: true });
    }
    // La puerta al norte
    b.add(cx - 0.4, 0, cz - R - 0.03, 0.8, 1.1, 0.1, '#4a3020', { noLine: true });
    // El escenario al sur, adentro, con el techito («el cielo») y las dos columnas
    b.add(cx - 1.4, 0, cz + r0 - 1.5, 2.8, 0.6, 1.5, '#9a6a3a');
    for (const x of [cx - 1.1, cx + 0.9]) b.add(x, 0.6, cz + r0 - 1.3, 0.2, H - 0.4, 0.2, '#c8a060');
    b.add(cx - 1.5, H + 0.1, cz + r0 - 1.6, 3, 0.25, 1.7, '#3a4a8a');
    // La torrecita con la bandera
    b.add(cx - 0.5, H + 0.25, cz + R - 1.1, 1, 0.9, 0.8, WALL);
    b.add(cx - 0.6, H + 1.15, cz + R - 1.2, 1.2, 0.25, 1, THATCH);
    b.add(cx - 0.05, H + 1.4, cz + R - 0.8, 0.1, 1.3, 0.1, BEAM);
    b.add(cx + 0.05, H + 2.1, cz + R - 0.8, 0.7, 0.45, 0.06, s.color ? '#e8c040' : '#c8302a', { noLine: true });
    return { blocks: b };
  },

  /**
   * La vieja catedral de San Pablo, en lo alto de la City: una nave gótica larguísima de piedra gris, con
   * contrafuertes y ventanales, y en el crucero una torre cuadrada… sin aguja: un rayo la quemó en 1561 y nunca la
   * rehicieron. (La que se ve hoy, con cúpula, es la de después del gran incendio de 1666.) La fachada mira al oeste.
   */
  san_pablo_viejo: (s) => {
    const W = s.w ?? 12, D = s.d ?? 4, H = 3;
    const b = new Blocks();
    const ST = '#b8b0a0', ST_D = '#9a9284', ROOF = '#5a6470';
    b.add(0, 0, 0, W, H, D, ST);
    b.add(-0.0625, 0, -0.0625, W + 0.125, 0.5, D + 0.125, ST_D);
    for (let x = 0.75; x < W - 0.5; x += 1.25) for (const [z, o] of [[D, 0.01], [0, -0.07]] as const) {
      b.add(x - 0.2, 0, z + (o > 0 ? 0 : -0.25), 0.25, H + 0.2, 0.25, ST_D);
      b.add(x + 0.2, 0.75, z + o, 0.5, 1.75, 0.0625, '#3a4a6a', { noLine: true });
    }
    for (let k = 0; k < 6; k++) { const i = k * (D / 12); b.add(0, H + k * 0.3, i, W, 0.3, D - i * 2, k % 2 ? ROOF : '#646e7a'); }
    // El crucero: los brazos y la torre cuadrada sin aguja, con sus pináculos
    const tx = W * 0.6;
    b.add(tx - 1, 0, -1, 2, H, D + 2, ST);
    b.add(tx - 1.25, 0, -1.25, 2.5, H + 3.5, 2.5 > D ? D : 2.5, ST);
    b.add(tx - 1.25, 0, D / 2 - 1.25, 2.5, H + 4, 2.5, ST);
    for (let y = H + 0.5; y < H + 3.5; y += 1) b.add(tx - 0.25, y, D / 2 + 1.26, 0.5, 0.75, 0.0625, '#3a4a6a', { noLine: true });
    b.add(tx - 1.375, H + 4, D / 2 - 1.375, 2.75, 0.25, 2.75, ST_D);
    for (const [x, z] of [[-1.375, -1.375], [1.125, -1.375], [-1.375, 1.125], [1.125, 1.125]]) { b.add(tx + x, H + 4.25, D / 2 + z, 0.25, 0.75, 0.25, ST_D); b.add(tx + x + 0.0625, H + 5, D / 2 + z + 0.0625, 0.125, 0.3, 0.125, ST_D); }
    b.add(tx - 0.5, H + 4.25, D / 2 - 0.5, 1, 0.15, 1, '#2a2a2a');
    // La fachada oeste con el portal y el rosetón
    b.add(-0.3, 0, D / 2 - 1.25, 0.4, H + 1.25, 2.5, ST);
    b.add(-0.37, 0, D / 2 - 0.4, 0.0625, 1.5, 0.8, '#4a3424', { noLine: true });
    b.add(-0.37, 2, D / 2 - 0.5, 0.0625, 1, 1, '#6a5aa8', { noLine: true });
    return { blocks: b };
  },

  /** Bote del Támesis (un «wherry»): el taxi de Londres en 1599. Un bote largo y fino, con el barquero y sus dos remos y
   *  un asiento acolchado para el pasajero. Así cruzaba el río el público que iba a los teatros de Bankside. */
  wherry: (s) => {
    const L = s.d ?? 2;
    const b = new Blocks();
    const y0 = 0.375, WD = '#7a4a2a';
    b.add(0.2, y0, 0.25, 0.6, 0.3, L - 0.5, WD);
    b.add(0.3, y0 + 0.15, 0, 0.4, 0.3, 0.25, '#6a3e22'); b.add(0.3, y0 + 0.15, L - 0.25, 0.4, 0.4, 0.25, '#6a3e22');
    b.add(0.3, y0 + 0.3, L - 0.9, 0.4, 0.15, 0.4, '#a83a3a');
    b.add(0.35, y0 + 0.3, 0.6, 0.3, 0.45, 0.25, '#3a4a6a'); b.add(0.375, y0 + 0.75, 0.62, 0.25, 0.22, 0.22, '#e8b890');
    for (const x of [-0.35, 0.8]) b.add(x, y0 + 0.4, 0.7, 0.55, 0.06, 0.06, '#c8a070', { noLine: true });
    return { blocks: b };
  },

  /** El escenario del Globo por dentro (arena): las tablas que salen hacia el patio, las dos columnas pintadas como
   *  mármol que sostienen «el cielo» (un techo azul con estrellas y signos del zodíaco), la trampilla en el piso y, al
   *  fondo, la pared con las dos puertas de los actores y la galería de los músicos arriba. Mira al sur. */
  escena_globo: (s) => {
    const W = s.w ?? 11, D = s.d ?? 6;
    const b = new Blocks();
    b.add(0, 0, 0, W, 0.9, D, '#8a5a32');
    for (let x = 0; x < W; x += 0.5) b.add(x, 0.89, 0, 0.5, 0.02, D, x % 1 ? '#9a6a3a' : '#7a4a2a', { noLine: true });
    b.add(W / 2 - 0.5, 0.9, D / 2, 1, 0.03, 1, '#4a2e1a', { noLine: true });
    // La pared del fondo con las puertas y la galería de los músicos
    b.add(0, 0.9, 0, W, 4.5, 0.5, '#e8dcc0');
    for (const x of [W * 0.25, W * 0.75]) { b.add(x - 0.5, 0.9, 0.51, 1, 1.75, 0.0625, '#5a3a24', { noLine: true }); b.add(x - 0.6, 2.65, 0.51, 1.2, 0.15, 0.08, '#c8a040', { noLine: true }); }
    b.add(W / 2 - 1.5, 0.9, 0.51, 3, 1.9, 0.0625, '#a83a3a', { noLine: true });
    b.add(0.5, 3.1, 0.5, W - 1, 0.2, 0.5, '#6a4a30');
    for (let x = 0.75; x < W - 0.5; x += 0.5) b.add(x, 3.3, 0.9, 0.08, 0.6, 0.08, '#6a4a30', { noLine: true });
    // Las columnas y «el cielo»
    for (const x of [1.5, W - 2]) { b.add(x, 0.9, D - 1.5, 0.5, 4.2, 0.5, '#d8c8b8'); b.add(x - 0.1, 4.9, D - 1.6, 0.7, 0.2, 0.7, '#c8a040'); }
    b.add(0, 5.1, 0, W, 0.3, D - 0.5, '#2a3a7a');
    for (let k = 0; k < 14; k++) b.add(0.5 + ((k * 3.7) % (W - 1)), 5.08, 0.5 + ((k * 2.3) % (D - 1.5)), 0.15, 0.03, 0.15, '#f0d060', { glow: true, noLine: true });
    return { blocks: b };
  },

  /**
   * Casa de Madrid, 1605: muros de cal o de color de tierra con verdugadas de ladrillo, zócalo de piedra berroqueña,
   * esquinas de ladrillo, balcones de hierro en el piso alto, la puerta de madera y el tejado de teja árabe a cuatro
   * aguas con su chimenea. El frente mira al sur (z = d). Como `imprenta_cuesta`, cuelga el pliego de la imprenta.
   */
  casa_madrid: (s) => {
    const W = s.w ?? 3, D = s.d ?? 3, H = s.h ?? 2;
    const b = new Blocks();
    const C = s.color ?? ['#f0e6d0', '#e8c890', '#e4d4b4', '#f4ece0', '#d8a878'][(s.x * 3 + s.z) % 5], C_D = shadeC(C, -0.08);
    const BRICK = '#b0603a', STONE = '#a8a49a', IRON = '#2a2a2e';
    b.add(0, 0, 0, W, H * 1.25, D, C);
    b.add(-0.0625, 0, -0.0625, W + 0.125, 0.5, D + 0.125, STONE);
    for (const x of [0, W - 0.25]) for (const z of [0, D - 0.25]) b.add(x - 0.03, 0.5, z - 0.03, 0.31, H * 1.25 - 0.5, 0.31, BRICK, { noLine: true });
    for (let y = 1.25; y < H * 1.25; y += 1.25) b.add(-0.04, y - 0.1, -0.04, W + 0.08, 0.125, D + 0.08, BRICK, { noLine: true });
    // Ventanas con rejas abajo y balcones arriba, al frente; ventanucos atrás
    for (let x = 0.625; x < W - 0.5; x += 1) {
      if (Math.abs(x + 0.375 - W / 2) > 0.45) { b.add(x, 0.75, D + 0.01, 0.5, 0.6, 0.0625, '#3a3028', { noLine: true }); for (let k = 0; k < 3; k++) b.add(x + 0.07 + k * 0.16, 0.75, D + 0.05, 0.04, 0.6, 0.04, IRON, { noLine: true }); }
      for (let y = 1.5; y < H * 1.25 - 0.3; y += 1.25) {
        b.add(x, y, D + 0.01, 0.5, 0.8, 0.0625, '#3a4458', { noLine: true });
        b.add(x - 0.125, y - 0.04, D, 0.75, 0.04, 0.3, '#4a4a50', { noLine: true });
        b.add(x - 0.125, y + 0.3, D + 0.28, 0.75, 0.04, 0.04, IRON, { noLine: true });
        for (let k = 0; k < 5; k++) b.add(x - 0.1 + k * 0.17, y, D + 0.28, 0.03, 0.3, 0.03, IRON, { noLine: true });
      }
      b.add(x + 0.125, 1.6, -0.07, 0.25, 0.4, 0.0625, '#3a3028', { noLine: true });
    }
    // La puerta en arco de medio punto
    b.add(W / 2 - 0.375, 0, D + 0.02, 0.75, 1.05, 0.0625, '#5a3a22', { noLine: true });
    b.add(W / 2 - 0.25, 1.05, D + 0.02, 0.5, 0.12, 0.0625, '#5a3a22', { noLine: true });
    b.add(W / 2 - 0.45, 0, D + 0.01, 0.9, 1.25, 0.04, STONE, { noLine: true });
    // Tejado de teja árabe a cuatro aguas
    const top = H * 1.25;
    for (let k = 0; k < 4; k++) { const i = k * Math.min(W, D) / 9; b.add(-0.15 + i, top + k * 0.22, -0.15 + i, W + 0.3 - i * 2, 0.22, D + 0.3 - i * 2, k % 2 ? '#a8483a' : '#b85a44'); }
    b.add(W - 0.9, top + 0.3, 0.5, 0.375, 0.9, 0.375, C_D); b.add(W - 0.95, top + 1.2, 0.45, 0.475, 0.08, 0.475, BRICK);
    if (s.kind === 'imprenta_cuesta') {
      // La imprenta: un pliego impreso colgado de una barra sobre la puerta, y pliegos secando en el balcón
      b.add(W / 2 - 0.05, 1.3, D + 0.05, 0.1, 0.06, 0.55, IRON, { noLine: true });
      b.add(W / 2 - 0.3, 0.85, D + 0.55, 0.6, 0.45, 0.04, '#f4ecd8');
      for (let k = 0; k < 4; k++) b.add(W / 2 - 0.22, 1.2 - k * 0.09, D + 0.58, 0.44, 0.03, 0.01, '#2a2420', { noLine: true });
      for (let x = 0.3; x < W - 0.3; x += 0.45) b.add(x, 2.15, D + 0.3, 0.32, 0.4, 0.02, '#f8f4e8', { noLine: true });
    }
    return { blocks: b };
  },

  /** La imprenta de Juan de la Cuesta, en la calle de Atocha: una casa de Madrid con el pliego colgado. */
  imprenta_cuesta: (s) => BUILDERS.casa_madrid(s),

  /**
   * El corral de comedias del Príncipe (abierto en 1583): un patio entre casas, con el tablado al fondo (z = 0) y su
   * cortina, las galerías de dos pisos a los costados con los aposentos enrejados, la cazuela (la galería de las
   * mujeres) sobre la entrada (z = d) y un toldo de lona sobre el patio para el sol de la tarde.
   */
  corral_comedias: (s) => {
    const W = s.w ?? 7, D = s.d ?? 6, H = 2.5;
    const b = new Blocks();
    const WALL = '#ecdcc0', WOOD = '#6a4a2a', WOOD_L = '#8a6a44', TILE = '#b05a42';
    // Las galerías de los costados: muro afuera, pies derechos y barandas hacia el patio
    for (const x0 of [0, W - 1.25]) {
      b.add(x0 + (x0 ? 0.95 : 0), 0, 0, 0.3, H, D, WALL);
      for (let z = 0.25; z < D - 0.2; z += 1) { b.add(x0 + (x0 ? 0 : 1.05), 0, z, 0.2, H, 0.2, WOOD); }
      b.add(x0, 1.15, 0, 1.25, 0.12, D, WOOD_L);
      b.add(x0 + (x0 ? 0 : 1.1), 1.27, 0, 0.08, 0.35, D, WOOD, { noLine: true });
      for (let z = 0.5; z < D; z += 1) b.add(x0 + (x0 ? -0.01 : 1.2), 1.4, z, 0.06, 0.6, 0.5, '#4a3a2a', { noLine: true });
      for (let k = 0; k < 3; k++) b.add(x0 - 0.1 + (x0 ? 0.25 * k / 3 : 0), H + k * 0.2, -0.1, 1.45 - k * 0.25, 0.2, D + 0.2, k % 2 ? '#a8483a' : TILE);
    }
    // El tablado al fondo, con la cortina del vestuario y el balcón de arriba
    b.add(1.25, 0, 0, W - 2.5, 0.75, 1.6, WOOD_L);
    for (let x = 1.25; x < W - 1.25; x += 0.5) b.add(x, 0.75, 1.55, 0.5, 0.02, 0.05, WOOD, { noLine: true });
    b.add(1.25, 0, 0, W - 2.5, H + 0.6, 0.3, WALL);
    b.add(1.6, 0.75, 0.31, W - 3.2, 1.3, 0.05, '#8a2a2a');
    for (let x = 1.7; x < W - 1.7; x += 0.4) b.add(x, 0.75, 0.37, 0.05, 1.3, 0.02, '#6a1a1a', { noLine: true });
    b.add(1.25, 2.05, 0.3, W - 2.5, 0.1, 0.5, WOOD); b.add(1.25, 2.15, 0.75, W - 2.5, 0.3, 0.05, WOOD, { noLine: true });
    b.add(1.1, H + 0.6, -0.1, W - 2.2, 0.25, 0.6, TILE);
    // La entrada y la cazuela encima
    b.add(1.25, 0, D - 0.3, W - 2.5, H + 0.4, 0.3, WALL);
    b.add(W / 2 - 0.5, 0, D + 0.01, 1, 1.2, 0.06, '#4a3020', { noLine: true });
    b.add(1.25, 1.4, D - 0.9, W - 2.5, 0.1, 0.6, WOOD_L);
    for (let x = 1.6; x < W - 1.6; x += 0.5) b.add(x, 1.5, D - 0.95, 0.06, 0.4, 0.06, WOOD, { noLine: true });
    b.add(1.1, H + 0.4, D - 0.5, W - 2.2, 0.25, 0.6, TILE);
    // El toldo de lona, a franjas
    for (let x = 1.4; x < W - 1.4; x += 0.6) b.add(x, H + 0.1, 1.8, 0.5, 0.04, D - 2.8, (Math.round(x * 5) % 2) ? '#f0e4c8' : '#d8b880', { noLine: true });
    return { blocks: b };
  },

  /**
   * El Alcázar de Madrid, el palacio de los reyes: un castillo viejo vuelto palacio, de piedra y ladrillo, con muchas
   * ventanas, la portada en el centro y las torres de las esquinas con sus chapiteles de pizarra, puntiagudos, con
   * una bola y una veleta (el estilo de Felipe II, el mismo de El Escorial). El frente mira al sur.
   */
  alcazar_madrid: (s) => {
    const W = s.w ?? 8, D = s.d ?? 5, H = 3.5;
    const b = new Blocks();
    const ST = '#d8ccb0', ST_D = '#bfb294', BR = '#b8704a', SLATE = '#3a4050';
    b.add(0, 0, 0, W, H, D, ST);
    b.add(-0.06, 0, -0.06, W + 0.12, 0.6, D + 0.12, ST_D);
    for (let y = 1.2; y < H; y += 1.1) b.add(-0.04, y, -0.04, W + 0.08, 0.1, D + 0.08, BR, { noLine: true });
    for (let x = 1.6; x < W - 1.6; x += 0.8) for (let y = 0.9; y < H - 0.4; y += 1.1) b.add(x, y, D + 0.01, 0.4, 0.6, 0.06, '#3a4458', { noLine: true });
    b.add(W / 2 - 0.6, 0, D + 0.01, 1.2, 1.8, 0.12, ST_D); b.add(W / 2 - 0.4, 0, D + 0.08, 0.8, 1.4, 0.06, '#4a3020', { noLine: true });
    b.add(W / 2 - 0.7, 1.8, D + 0.01, 1.4, 0.5, 0.15, ST_D); b.add(W / 2 - 0.2, 1.95, D + 0.17, 0.4, 0.3, 0.04, '#c8a040');
    // Tejado de pizarra
    for (let k = 0; k < 3; k++) b.add(0.1 + k * 0.4, H + k * 0.3, 0.1 + k * 0.4, W - 0.2 - k * 0.8, 0.3, D - 0.2 - k * 0.8, SLATE);
    // Las torres de las esquinas con sus chapiteles
    for (const x of [0, W - 1.5]) for (const z of [0, D - 1.5]) {
      b.add(x - 0.1, 0, z - 0.1, 1.7, H + 1.4, 1.7, ST);
      for (let y = 1.2; y < H + 1.4; y += 1.1) b.add(x - 0.14, y, z - 0.14, 1.78, 0.1, 1.78, BR, { noLine: true });
      b.add(x + 0.6, H + 0.5, z + 1.61, 0.4, 0.5, 0.04, '#3a4458', { noLine: true });
      for (let k = 0; k < 6; k++) { const r = 0.85 - k * 0.14; b.add(x + 0.75 - r, H + 1.4 + k * 0.35, z + 0.75 - r, r * 2, 0.35, r * 2, SLATE); }
      b.add(x + 0.7, H + 3.5, z + 0.7, 0.1, 0.7, 0.1, '#2a2a2e', { noLine: true });
      b.add(x + 0.62, H + 3.75, z + 0.62, 0.26, 0.26, 0.26, '#c8a040');
    }
    return { blocks: b };
  },

  /** Fuente de piedra de una plaza de Madrid: el pilón redondo, el agua, la columna con sus caños y los cántaros de los
   *  aguadores esperando turno. */
  fuente_piedra: (s) => {
    const v = new Vox();
    const W = (s.w ?? 1) * FINE, c = W / 2;
    const ST = '#c8c0ac', ST_D = '#a8a08c';
    for (let x = 0; x < W; x++) for (let z = 0; z < W; z++) {
      const r = Math.hypot(x + 0.5 - c, z + 0.5 - c);
      if (r > c - 0.5) continue;
      if (r > c - 2) v.box(x, 0, z, 1, 4, 1, (x + z) % 4 ? ST : ST_D);
      else { v.set(x, 0, z, ST_D); v.set(x, 1, z, '#6a9ab8', false); v.set(x, 2, z, '#7aaac8', false); }
    }
    v.box(c - 1, 0, c - 1, 2, 12, 2, ST); v.box(c - 2, 12, c - 2, 4, 2, 4, ST_D); v.box(c - 1, 14, c - 1, 2, 3, 2, ST);
    for (const [dx, dz] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) { v.set(c - 1 + (dx > 0 ? 2 : dx < 0 ? -1 : 0) + (dx ? 0 : 0), 10, c - 1 + (dz > 0 ? 2 : dz < 0 ? -1 : 0), '#8a7a5a'); for (let y = 3; y < 10; y++) v.set(c - 1 + (dx > 0 ? 3 : dx < 0 ? -2 : 0), y, c - 1 + (dz > 0 ? 3 : dz < 0 ? -2 : 0), '#a8d0e8', true); }
    for (const [x, z] of [[1, c], [W - 2, c - 2]]) { v.box(x, 0, z, 2, 3, 2, '#b8704a'); v.set(x, 3, z, '#8a4a2a'); }
    return { v, res: FINE };
  },

  /** Molino de viento de La Mancha (como los de Campo de Criptana): torre redonda de cal, capirote de madera y cuatro
   *  aspas con su lona en celosía, quietas. Los que don Quijote tomó por gigantes. Las aspas miran al sur. */
  molino_viento: (s) => {
    const v = new Vox();
    const W = (s.w ?? 2) * FINE, c = W / 2, R = c - 3, CAL = '#f4f0e6', WOOD = '#6a4a2a';
    for (let y = 0; y < 30; y++) for (let x = 0; x < W; x++) for (let z = 0; z < W; z++) {
      const r = Math.hypot(x + 0.5 - c, z + 0.5 - c);
      if (r <= R - y * 0.05 && r > R - y * 0.05 - 1.5) v.set(x, y, z, y < 2 ? '#a8a090' : (x + y + z) % 11 ? CAL : '#e0dacc');
    }
    for (let y = 30; y < 40; y++) for (let x = 0; x < W; x++) for (let z = 0; z < W; z++) if (Math.hypot(x + 0.5 - c, z + 0.5 - c) <= R + 0.5 - (y - 30) * (R / 9)) v.set(x, y, z, (x + y) % 4 ? WOOD : '#5a3a20');
    v.box(c - 1, 0, W - 4, 3, 6, 1, '#4a3020'); v.box(c - 1, 16, W - 4, 2, 3, 1, '#2a2a30');
    v.box(c - 1, 26, W - 3, 2, 2, 3, WOOD);
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 2 + 0.35;
      for (let t = 2; t <= 22; t++) {
        const x = Math.round(c + Math.cos(a) * t), y = Math.round(27 + Math.sin(a) * t);
        if (y < 1) continue;
        v.set(x, y, W - 1, WOOD);
        if (t > 6) for (let w = 1; w <= 4; w++) { const py = Math.round(y + Math.cos(a) * w), px = Math.round(x - Math.sin(a) * w); if (py > 0) v.set(px, py, W - 1, (t + w) % 3 ? '#e8dcc0' : WOOD); }
      }
    }
    return { v, res: FINE };
  },

  /**
   * Casa de Praga del siglo XVIII: fachada barroca de un color suave (`color`), molduras blancas y, al frente, el
   * hastial curvo con volutas que tapa el techo de tejas rojas (el techo corre de adelante hacia atrás). Mira al sur.
   */
  casa_praga: (s) => {
    const W = s.w ?? 3, D = s.d ?? 3, H = (s.h ?? 2) * 1.25;
    const b = new Blocks();
    const C = s.color ?? ['#f0d8a0', '#e8c4b0', '#d8e0c0', '#f4ecd8', '#c8d8e0', '#e8d0a8'][(s.x * 5 + s.z * 3) % 6], C_D = shadeC(C, -0.08), WHITE = '#f8f4ea';
    b.add(0, 0, 0, W, H, D, C);
    b.add(-0.06, 0, -0.06, W + 0.12, 0.6, D + 0.12, '#b8b0a0');
    b.add(-0.06, H - 0.15, -0.06, W + 0.12, 0.15, D + 0.12, WHITE, { noLine: true });
    for (let y = 1.25; y < H - 0.3; y += 1.25) b.add(-0.04, y - 0.06, D - 0.02, W + 0.08, 0.06, 0.08, WHITE, { noLine: true });
    for (let x = 0.4; x < W - 0.45; x += 0.85) {
      for (let y = 0.85; y < H - 0.4; y += 1.25) {
        if (y < 1 && Math.abs(x + 0.25 - W / 2) < 0.6) continue;
        b.add(x, y, D + 0.01, 0.5, 0.65, 0.06, '#3a4458', { noLine: true });
        b.add(x - 0.06, y - 0.06, D + 0.02, 0.62, 0.06, 0.08, WHITE, { noLine: true });
        b.add(x - 0.06, y + 0.65, D + 0.02, 0.62, 0.1, 0.08, WHITE, { noLine: true });
      }
      b.add(x + 0.1, 1.5, -0.07, 0.3, 0.45, 0.06, '#3a4458', { noLine: true });
    }
    b.add(W / 2 - 0.35, 0, D + 0.02, 0.7, 1.05, 0.06, '#5a3a22', { noLine: true });
    b.add(W / 2 - 0.45, 1.05, D + 0.01, 0.9, 0.12, 0.08, WHITE, { noLine: true });
    // El techo a dos aguas, de adelante hacia atrás
    const n = 5, step = W / (2 * n + 1);
    for (let k = 0; k < n; k++) b.add(-0.1 + k * step, H + k * 0.28, -0.1, W + 0.2 - k * step * 2, 0.28, D - 0.1, k % 2 ? '#a8483a' : '#b85a44');
    // El hastial barroco al frente: escalones con volutas y un remate
    for (let k = 0; k < n; k++) {
      const x0 = k * step + step * 0.5, w = W - x0 * 2;
      if (w < 0.3) break;
      b.add(x0, H + k * 0.28, D - 0.3, w, 0.28, 0.3, C);
      b.add(x0 - 0.14, H + k * 0.28, D - 0.22, 0.18, 0.18, 0.24, WHITE, { noLine: true });
      b.add(x0 + w - 0.04, H + k * 0.28, D - 0.22, 0.18, 0.18, 0.24, WHITE, { noLine: true });
    }
    b.add(W / 2 - 0.15, H + 0.4, D + 0.0, 0.3, 0.42, 0.04, '#3a4458', { noLine: true });
    b.add(W / 2 - 0.2, H + n * 0.28, D - 0.25, 0.4, 0.2, 0.2, WHITE);
    b.add(W / 2 - 0.07, H + n * 0.28 + 0.2, D - 0.18, 0.14, 0.14, 0.14, C_D);
    if (s.kind === 'posada_leones') {
      // La posada de los Tres Leones de Oro: el letrero con los tres leones colgado sobre la puerta
      b.add(W / 2 - 0.05, 1.45, D + 0.05, 0.1, 0.06, 0.6, '#2a2a2e', { noLine: true });
      b.add(W / 2 - 0.4, 1.0, D + 0.6, 0.8, 0.45, 0.05, '#4a2a1a');
      for (let k = 0; k < 3; k++) { b.add(W / 2 - 0.32 + k * 0.24, 1.1, D + 0.66, 0.16, 0.2, 0.02, '#e8c040', { noLine: true }); b.add(W / 2 - 0.3 + k * 0.24, 1.3, D + 0.66, 0.1, 0.08, 0.02, '#e8c040', { noLine: true }); }
    }
    return { blocks: b };
  },

  /** La posada de los Tres Leones de Oro, en el Mercado del Carbón: donde se alojó Mozart en octubre de 1787. */
  posada_leones: (s) => BUILDERS.casa_praga(s),

  /**
   * El Teatro Nostitz (abierto en 1783, hoy Teatro de los Estados), en el Mercado de la Fruta: un edificio
   * neoclásico verde claro y blanco, con pilastras, dos filas de ventanas, el pórtico de columnas al frente con su
   * frontón y la inscripción dorada «Patriae et Musis» (a la patria y a las musas). Aquí se estrenó Don Giovanni el
   * 29 de octubre de 1787. Mira al sur.
   */
  teatro_nostitz: (s) => {
    const W = s.w ?? 8, D = s.d ?? 5, H = 3.2;
    const b = new Blocks();
    const C = '#c8d8b8', C_D = '#b0c4a0', WHITE = '#f8f4ea', ROOF = '#7a6a5e';
    b.add(0, 0, 0, W, H, D - 0.9, C);
    b.add(-0.06, 0, -0.06, W + 0.12, 0.9, D - 0.78, C_D);
    for (let y = 0.25; y < 0.9; y += 0.3) b.add(-0.08, y, D - 0.9, W + 0.16, 0.04, 0.06, '#98ac88', { noLine: true });
    b.add(-0.06, H - 0.3, -0.06, W + 0.12, 0.3, D - 0.78, WHITE);
    for (let x = 0.2; x < W; x += 1) b.add(x, 0.9, D - 0.92, 0.2, H - 1.2, 0.08, WHITE, { noLine: true });
    for (let x = 0.55; x < W - 0.5; x += 1) for (const y of [1.15, 2.1]) {
      b.add(x, y, D - 0.89, 0.45, 0.65, 0.06, '#3a4458', { noLine: true });
      b.add(x - 0.04, y + 0.65, D - 0.88, 0.53, 0.08, 0.08, WHITE, { noLine: true });
      b.add(x, 1.15, -0.07, 0.45, 0.65, 0.06, '#3a4458', { noLine: true });
    }
    // El pórtico: cuatro columnas, el entablamento con la inscripción y el frontón
    const m = W / 2, pw = 3.6;
    b.add(m - pw / 2 - 0.1, 0, D - 0.95, pw + 0.2, 0.3, 0.95, '#d8d4c8');
    for (let k = 0; k < 4; k++) { const x = m - pw / 2 + k * (pw - 0.3) / 3; b.add(x, 0.3, D - 0.4, 0.3, H - 0.6, 0.3, WHITE); b.add(x - 0.05, H - 0.42, D - 0.45, 0.4, 0.12, 0.4, WHITE); }
    b.add(m - pw / 2 - 0.1, H - 0.3, D - 0.95, pw + 0.2, 0.4, 0.95, WHITE);
    b.add(m - 1.2, H - 0.2, D + 0.0, 2.4, 0.16, 0.03, '#d8a030', { noLine: true });
    for (let k = 0; k < 5; k++) b.add(m - pw / 2 - 0.1 + k * 0.38, H + 0.1 + k * 0.18, D - 0.95, pw + 0.2 - k * 0.76, 0.18, 0.95, k % 2 ? C : WHITE);
    b.add(m - 0.22, 0.3, D - 0.88, 0.44, 1.3, 0.04, '#4a3020', { noLine: true });
    for (const dx of [-1.15, 0.85]) b.add(m + dx, 0.3, D - 0.88, 0.3, 1.1, 0.04, '#4a3020', { noLine: true });
    // El techo a cuatro aguas, bajo
    for (let k = 0; k < 4; k++) { const i = k * 0.45; b.add(i - 0.1, H + k * 0.25, i - 0.1, W - i * 2 + 0.2, 0.25, D - 0.9 - i * 2 + 0.2, k % 2 ? ROOF : '#8a7a6a'); }
    return { blocks: b };
  },

  /**
   * La iglesia de Nuestra Señora de Týn, en la Plaza de la Ciudad Vieja: gótica, con el techo empinado y las dos torres
   * al frente, cada una con su aguja negra rodeada de agujitas y una bola de oro, y entre las torres el hastial con la
   * Virgen dorada. Mira al sur.
   */
  tyn_iglesia: (s) => {
    const W = s.w ?? 6, D = s.d ?? 3, H = 3.2;
    const b = new Blocks();
    const ST = '#c8c0b0', ST_D = '#a8a090', SLATE = '#2a2a32';
    b.add(0, 0, 0, W, H, D, ST);
    b.add(-0.06, 0, -0.06, W + 0.12, 0.5, D + 0.12, ST_D);
    for (let x = 0.4; x < W - 0.3; x += 1) { b.add(x, 0.6, -0.07, 0.35, 2, 0.06, '#3a4a6a', { noLine: true }); b.add(x - 0.15, 0, -0.2, 0.2, H, 0.2, ST_D); }
    for (let k = 0; k < 8; k++) { const i = k * (D / 16); b.add(-0.08, H + k * 0.3, i - 0.08, W + 0.16, 0.3, D - i * 2 + 0.16, k % 2 ? SLATE : '#34343c'); }
    // Las dos torres al frente, con sus agujas
    for (const tx of [0.2, W - 1.7]) {
      b.add(tx, 0, D - 1.5, 1.5, H + 2.6, 1.5, ST);
      for (let y = 1; y < H + 2.4; y += 1.1) b.add(tx + 0.5, y, D + 0.01, 0.5, 0.7, 0.06, '#3a4a6a', { noLine: true });
      b.add(tx - 0.06, H + 2.5, D - 1.56, 1.62, 0.15, 1.62, ST_D);
      const top = H + 2.65;
      for (let k = 0; k < 12; k++) { const w = 1.3 - k * 0.105; b.add(tx + 0.75 - w / 2, top + k * 0.32, D - 0.75 - w / 2, w, 0.32, w, SLATE); }
      for (const [dx, dz] of [[0, 0], [1.2, 0], [0, 1.2], [1.2, 1.2], [0.6, -0.05], [0.6, 1.25], [-0.05, 0.6], [1.25, 0.6]]) for (let k = 0; k < 4; k++) { const w = 0.3 - k * 0.07; b.add(tx + dx + 0.15 - w / 2, top + k * 0.3, D - 1.5 + dz + 0.15 - w / 2, w, 0.3, w, SLATE); }
      b.add(tx + 0.62, top + 3.85, D - 0.88, 0.26, 0.26, 0.26, '#e8c040');
      b.add(tx + 0.72, top + 4.1, D - 0.78, 0.06, 0.4, 0.06, '#e8c040', { noLine: true });
    }
    // El hastial entre las torres y la Virgen de oro
    for (let k = 0; k < 5; k++) b.add(1.7 + k * 0.3, H + k * 0.4, D - 0.4, W - 3.4 - k * 0.6, 0.4, 0.4, ST);
    b.add(W / 2 - 0.2, H + 0.8, D + 0.01, 0.4, 0.8, 0.05, '#e8c040');
    b.add(W / 2 - 0.3, H + 1.6, D + 0.01, 0.6, 0.12, 0.05, '#e8c040', { noLine: true });
    return { blocks: b };
  },

  /**
   * El Ayuntamiento de la Ciudad Vieja con su torre y, en la cara sur, el reloj astronómico (el Orloj, de 1410): la
   * esfera azul con el cielo, el anillo dorado de las horas y el Sol que da la vuelta, y debajo el calendario. La
   * torre tiene una galería y una aguja oscura con cuatro torrecitas.
   */
  ayuntamiento_orloj: (s) => {
    const W = s.w ?? 3, D = s.d ?? 3, H = 2.6;
    const b = new Blocks();
    const ST = '#d8ccb4', ST_D = '#b8ac94', SLATE = '#2e2e36';
    b.add(0, 0, 0, W, H, D, ST);
    b.add(-0.06, 0, -0.06, W + 0.12, 0.5, D + 0.12, ST_D);
    for (let x = 0.3; x < W - 1.6; x += 0.7) b.add(x, 1.2, D + 0.01, 0.4, 0.8, 0.06, '#3a4458', { noLine: true });
    for (let k = 0; k < 3; k++) b.add(-0.08 + k * 0.3, H + k * 0.25, -0.08 + k * 0.3, W - 1.4 - k * 0.6, 0.25, D + 0.16 - k * 0.6, '#b85a44');
    // La torre
    const tx = W - 1.6, tz = D - 1.6;
    b.add(tx, 0, tz, 1.6, 6, 1.6, ST);
    for (let y = 4.2; y < 5.6; y += 0.7) b.add(tx + 0.55, y, D + 0.01, 0.5, 0.45, 0.06, '#3a4458', { noLine: true });
    b.add(tx - 0.15, 6, tz - 0.15, 1.9, 0.12, 1.9, ST_D);
    for (let x = 0; x < 1.9; x += 0.3) for (const z of [0, 1.8]) b.add(tx - 0.15 + x, 6.12, tz - 0.15 + z, 0.12, 0.35, 0.1, ST_D, { noLine: true });
    for (let k = 0; k < 8; k++) { const w = 1.5 - k * 0.17; b.add(tx + 0.8 - w / 2, 6.2 + k * 0.32, tz + 0.8 - w / 2, w, 0.32, w, SLATE); }
    for (const [dx, dz] of [[0, 0], [1.25, 0], [0, 1.25], [1.25, 1.25]]) for (let k = 0; k < 4; k++) { const w = 0.35 - k * 0.08; b.add(tx + dx + 0.17 - w / 2, 6.2 + k * 0.3, tz + dz + 0.17 - w / 2, w, 0.3, w, SLATE); }
    b.add(tx + 0.7, 8.8, tz + 0.7, 0.2, 0.2, 0.2, '#e8c040');
    // El Orloj: el marco, la esfera azul con el anillo dorado y el Sol, y el calendario de abajo
    const cx = tx + 0.8, cy = 2.65, R = 0.62, fz = D + 0.02;
    b.add(cx - 0.75, 1.0, fz - 0.01, 1.5, 2.45, 0.04, '#5a4a3a', { noLine: true });
    for (let y = -R; y <= R; y += 0.08) { const w = Math.sqrt(Math.max(0, R * R - y * y)); b.add(cx - w, cy + y, fz + 0.03, w * 2, 0.08, 0.03, Math.abs(Math.hypot(w, y) - R) < 0.1 || Math.hypot(0, y) > R - 0.12 ? '#d8a030' : y > 0 ? '#3a6ab8' : '#2a3a6a', { noLine: true, glow: true }); }
    b.add(cx - 0.05, cy - 0.04, fz + 0.07, 0.42, 0.08, 0.02, '#e8c040', { noLine: true, glow: true });
    b.add(cx + 0.3, cy - 0.1, fz + 0.08, 0.18, 0.18, 0.02, '#ffd860', { noLine: true, glow: true });
    for (let y = -0.32; y <= 0.32; y += 0.08) { const w = Math.sqrt(Math.max(0, 0.1 - y * y)); b.add(cx - w, 1.42 + y, fz + 0.03, w * 2, 0.08, 0.03, Math.abs(y) > 0.24 ? '#d8a030' : '#e8dcc0', { noLine: true }); }
    for (const dx of [-0.65, 0.5]) { b.add(cx + dx, 2.0, fz + 0.03, 0.15, 0.35, 0.06, '#8a7a6a'); b.add(cx + dx + 0.02, 2.35, fz + 0.03, 0.11, 0.11, 0.06, '#e8b890'); }
    return { blocks: b };
  },

  /**
   * El Castillo de Praga sobre la colina: el palacio largo y claro que mandó rehacer la emperatriz María Teresa, con
   * filas de ventanas y la puerta en el centro, y detrás la catedral de San Vito sin terminar (en 1787 solo está el
   * coro gótico, con sus contrafuertes, y la torre grande con su casco barroco de cobre verde). Mira al sur.
   */
  castillo_praga: (s) => {
    const W = s.w ?? 12, D = s.d ?? 4, H = 2.6;
    const b = new Blocks();
    const C = '#ece4d0', C_D = '#d4ccb8', WHITE = '#f8f4ea', ROOF = '#5a6a6a', ST = '#a8a498', ST_D = '#8a867c', COPPER = '#5a9a80';
    b.add(0, 0, D - 2, W, H, 2, C);
    b.add(-0.06, 0, D - 2.06, W + 0.12, 0.6, 2.12, C_D);
    b.add(-0.06, H - 0.15, D - 2.06, W + 0.12, 0.15, 2.12, WHITE, { noLine: true });
    for (let x = 0.4; x < W - 0.3; x += 0.7) for (const y of [0.85, 1.7]) if (!(y < 1 && Math.abs(x + 0.2 - W / 2) < 0.8)) b.add(x, y, D + 0.01, 0.38, 0.55, 0.06, '#3a4458', { noLine: true });
    b.add(W / 2 - 0.6, 0, D + 0.01, 1.2, 1.5, 0.12, WHITE); b.add(W / 2 - 0.4, 0, D + 0.09, 0.8, 1.2, 0.06, '#4a3020', { noLine: true });
    b.add(W / 2 - 0.8, 1.5, D + 0.01, 1.6, 0.3, 0.14, WHITE); b.add(W / 2 - 0.2, 1.8, D - 0.1, 0.4, 0.4, 0.2, '#d8a030');
    for (let k = 0; k < 3; k++) b.add(-0.1 + k * 0.25, H + k * 0.25, D - 2.1 + k * 0.25, W + 0.2 - k * 0.5, 0.25, 2.2 - k * 0.5, ROOF);
    // La catedral de San Vito, detrás: el coro gótico con contrafuertes y ventanales
    const cx0 = W * 0.3, cw = W * 0.4, cH = 4.6;
    b.add(cx0, 0, 0.1, cw, cH, D - 2.1, ST);
    for (let x = cx0 + 0.3; x < cx0 + cw - 0.2; x += 0.8) { b.add(x, 0, -0.2, 0.25, cH - 0.4, 0.3, ST_D); b.add(x + 0.3, 1.2, 0.04, 0.3, 2.6, 0.06, '#3a4a6a', { noLine: true }); b.add(x + 0.05, cH - 0.4, -0.1, 0.15, 0.6, 0.15, ST_D); }
    for (let k = 0; k < 6; k++) { const i = k * 0.16; b.add(cx0 - 0.05, cH + k * 0.3, 0.05 + i, cw + 0.1, 0.3, D - 2 - i * 2, k % 2 ? '#3a3a42' : '#44444c'); }
    // La torre grande, con su casco barroco de cobre verde
    const tx = cx0 + cw, tz = 0.1;
    b.add(tx, 0, tz, 1.6, 6.4, 1.6, ST);
    for (let y = 2.5; y < 6; y += 1.2) b.add(tx + 0.55, y, tz + 1.61, 0.5, 0.8, 0.05, '#3a4a6a', { noLine: true });
    b.add(tx + 0.4, 5.1, tz + 1.62, 0.8, 0.8, 0.04, '#d8a030', { noLine: true, glow: true });
    b.add(tx - 0.1, 6.4, tz - 0.1, 1.8, 0.2, 1.8, ST_D);
    for (const [y, w] of [[6.6, 1.4], [6.9, 1.6], [7.2, 1.3], [7.5, 0.8], [7.8, 1.0], [8.1, 0.7], [8.4, 0.35], [8.7, 0.15]] as const) b.add(tx + 0.8 - w / 2, y, tz + 0.8 - w / 2, w, 0.3, w, COPPER);
    b.add(tx + 0.72, 9.0, tz + 0.72, 0.16, 0.16, 0.16, '#e8c040');
    return { blocks: b };
  },

  /**
   * La iglesia de San Nicolás de Malá Strana (terminada en 1755): barroca, color crema, con la gran cúpula de cobre
   * verde sobre un tambor con ventanas y, al costado, el campanario con su casco verde. Mozart tocó su órgano en 1787;
   * cuando murió, en 1791, cuatro mil praguenses vinieron aquí a una misa por él. Mira al sur.
   */
  san_nicolas: (s) => {
    const W = s.w ?? 5, D = s.d ?? 4, H = 3;
    const b = new Blocks();
    const C = '#f0e0c8', C_D = '#d8c8b0', WHITE = '#f8f4ea', COPPER = '#5aa088', COPPER_D = '#4a8a74';
    b.add(0, 0, 0, W - 1.3, H, D, C);
    b.add(-0.06, 0, -0.06, W - 1.18, 0.5, D + 0.12, C_D);
    b.add(-0.06, H - 0.2, -0.06, W - 1.18, 0.2, D + 0.12, WHITE);
    for (let x = 0.2; x < W - 1.4; x += 0.9) b.add(x, 0.5, D - 0.02, 0.2, H - 0.7, 0.08, WHITE, { noLine: true });
    for (let x = 0.55; x < W - 1.6; x += 0.9) b.add(x, 1.3, D + 0.01, 0.4, 0.9, 0.06, '#3a4458', { noLine: true });
    b.add((W - 1.3) / 2 - 0.35, 0, D + 0.02, 0.7, 1.15, 0.06, '#4a3020', { noLine: true });
    for (let k = 0; k < 3; k++) b.add(0.4 + k * 0.4, H + k * 0.3, D - 0.4, W - 2.1 - k * 0.8, 0.3, 0.4, k % 2 ? C : WHITE);
    for (let k = 0; k < 3; k++) b.add(-0.08 + k * 0.3, H + k * 0.22, -0.08 + k * 0.3, W - 1.14 - k * 0.6, 0.22, D - 0.4 - k * 0.6, '#a8483a');
    // La cúpula: el tambor con ventanas, la media naranja de cobre y la linterna
    const cx = (W - 1.3) / 2, cz = D / 2 - 0.2;
    b.add(cx - 1, H, cz - 1, 2, 1, 2, C);
    for (const [dx, dz, w, d] of [[-0.25, 1.0, 0.5, 0.06], [-0.25, -1.06, 0.5, 0.06], [1.0, -0.25, 0.06, 0.5], [-1.06, -0.25, 0.06, 0.5]] as const) b.add(cx + dx, H + 0.25, cz + dz, w, 0.5, d, '#3a4458', { noLine: true });
    for (let k = 0; k < 7; k++) { const r = 1.15 * Math.cos((k / 7) * Math.PI / 2); b.add(cx - r, H + 1 + k * 0.22, cz - r, r * 2, 0.22, r * 2, k % 2 ? COPPER_D : COPPER); }
    b.add(cx - 0.2, H + 2.5, cz - 0.2, 0.4, 0.45, 0.4, WHITE); b.add(cx - 0.25, H + 2.95, cz - 0.25, 0.5, 0.15, 0.5, COPPER);
    b.add(cx - 0.04, H + 3.1, cz - 0.04, 0.08, 0.4, 0.08, '#e8c040', { noLine: true }); b.add(cx - 0.15, H + 3.3, cz - 0.04, 0.3, 0.07, 0.08, '#e8c040', { noLine: true });
    // El campanario
    const tx = W - 1.3, tz = D - 1.3;
    b.add(tx, 0, tz, 1.3, 4.6, 1.3, C);
    b.add(tx + 0.4, 3.6, tz + 1.31, 0.5, 0.7, 0.06, '#3a4458', { noLine: true });
    b.add(tx - 0.06, 4.6, tz - 0.06, 1.42, 0.15, 1.42, WHITE);
    for (const [y, w] of [[4.75, 1.1], [5.0, 1.25], [5.25, 0.9], [5.5, 0.45], [5.75, 0.6], [6.0, 0.3], [6.25, 0.12]] as const) b.add(tx + 0.65 - w / 2, y, tz + 0.65 - w / 2, w, 0.25, w, COPPER);
    return { blocks: b };
  },

  /**
   * La torre del puente de la Ciudad Vieja (gótica, de Peter Parler): se cruza por debajo, por un arco, de oeste a
   * este (`d` casillas de ancho; las casillas del medio son el paso). Arriba, el techo empinado de pizarra con las
   * cuatro agujas de las esquinas. Los pilares van sobre 'Z'; el paso es caminable.
   */
  torre_puente: (s) => {
    const W = s.w ?? 2, D = s.d ?? 4, H = 2.2;
    const b = new Blocks();
    const ST = '#b8ae98', ST_D = '#988e7a', SLATE = '#2e2e36';
    b.add(0, 0, 0, W, H + 1.6, 1, ST);
    b.add(0, 0, D - 1, W, H + 1.6, 1, ST);
    b.add(0, H, 1, W, 1.6, D - 2, ST);
    for (let k = 0; k < 3; k++) b.add(0, H - 0.25 + k * 0.08, 1 + k * 0.2, W, 0.25, D - 2 - k * 0.4, ST_D);
    for (const x of [-0.02, W - 0.04]) { b.add(x, H + 0.3, D / 2 - 0.5, 0.06, 0.9, 1, '#7a6e5a', { noLine: true }); }
    b.add(-0.06, H + 1.6, -0.06, W + 0.12, 0.15, D + 0.12, ST_D);
    for (let k = 0; k < 6; k++) { const i = k * 0.16; b.add(i, H + 1.75 + k * 0.25, i, W - i * 2, 0.25, D - i * 2, SLATE); }
    for (const [x, z] of [[0, 0], [W - 0.4, 0], [0, D - 0.4], [W - 0.4, D - 0.4]]) for (let k = 0; k < 4; k++) { const w = 0.4 - k * 0.09; b.add(x + 0.2 - w / 2, H + 1.75 + k * 0.3, z + 0.2 - w / 2, w, 0.3, w, SLATE); }
    b.add(W / 2 - 0.08, H + 3.25, D / 2 - 0.08, 0.16, 0.16, 0.16, '#e8c040');
    return { blocks: b };
  },

  /**
   * El Puente de Piedra sobre el Moldava (hoy, puente de Carlos): el tablero de piedra con sus pretiles, los pilares
   * con tajamares en el agua y, a los costados, las estatuas barrocas de santos, ennegrecidas por el tiempo (la de san
   * Juan Nepomuceno, de 1683, con su corona de estrellas). Cruza de oeste a este (`w` casillas): el paso va por las
   * casillas del medio ('f'); las de los bordes son agua.
   */
  puente_piedra: (s) => {
    const W = s.w ?? 5, D = s.d ?? 4;
    const b = new Blocks();
    const ST = '#b8ae98', ST_D = '#988e7a', DARK = '#3a3632';
    b.add(0, -0.7, 0.75, W, 0.78, D - 1.5, ST);
    for (let x = 0; x < W; x += 0.5) b.add(x, 0.04, 1, 0.48, 0.05, D - 2, (Math.round(x * 2) % 2) ? '#c0b6a0' : '#b0a690', { noLine: true });
    for (const z of [0.75, D - 0.95]) b.add(0, 0.08, z, W, 0.42, 0.2, ST_D);
    for (let x = 0.6; x < W; x += 2) for (const [z, d] of [[0.25, 0.5], [D - 0.75, 0.5]] as const) { b.add(x, -0.9, z, 0.9, 1.0, d, ST); b.add(x + 0.2, -0.9, z + (z < 1 ? -0.25 : 0.5), 0.5, 0.8, 0.25, ST_D); }
    // Las estatuas: un pedestal sobre el pretil y el santo, oscuro; Nepomuceno con sus estrellas doradas
    let k = 0;
    for (let x = 0.8; x < W - 0.3; x += 1.7, k++) {
      const z = k % 2 ? D - 0.85 : 0.35, dir = k % 2 ? 1 : -1;
      b.add(x - 0.25, 0.1, z, 0.5, 0.55, 0.5, ST_D);
      b.add(x - 0.18, 0.65, z + 0.07, 0.36, 0.8, 0.36, DARK);
      b.add(x - 0.12, 1.45, z + 0.13, 0.24, 0.24, 0.24, DARK);
      b.add(x - 0.22, 1.0, z + 0.1 + dir * 0.18, 0.44, 0.12, 0.12, DARK, { noLine: true });
      if (k === 1) for (let a = 0; a < 5; a++) b.add(x - 0.03 + Math.cos(a * 1.26) * 0.22, 1.6 + Math.sin(a * 1.26) * 0.22, z + 0.2, 0.06, 0.06, 0.06, '#e8c040', { noLine: true, glow: true });
    }
    return { blocks: b };
  },

  /**
   * La Bertramka, la villa de los Dušek en las viñas de Smíchov: una casa de campo de dos pisos color amarillo,
   * con la galería de madera al frente en el piso de arriba, la escalinata y el techo de tejas. Mozart se alojaba con
   * sus amigos y aquí terminó Don Giovanni. Mira al sur.
   */
  villa_bertramka: (s) => {
    const W = s.w ?? 7, D = s.d ?? 3, H = 2.6;
    const b = new Blocks();
    const C = '#ecd088', C_D = '#d8b870', WHITE = '#f8f4ea', WOOD = '#6a4a2a', WOOD_L = '#8a6a44';
    b.add(0, 0, 0, W, H, D - 0.6, C);
    b.add(-0.06, 0, -0.06, W + 0.12, 0.5, D - 0.48, C_D);
    b.add(-0.06, 1.25, -0.06, W + 0.12, 0.08, D - 0.48, WHITE, { noLine: true });
    for (let x = 0.4; x < W - 0.4; x += 0.9) { b.add(x, 0.6, D - 0.59, 0.45, 0.55, 0.06, '#3a4458', { noLine: true }); b.add(x, 1.55, D - 0.59, 0.45, 0.7, 0.06, '#3a4458', { noLine: true }); b.add(x - 0.05, 0.55, D - 0.58, 0.55, 0.05, 0.08, WHITE, { noLine: true }); }
    // La galería de madera del piso de arriba, con su baranda y sus pies derechos
    b.add(0.3, 1.3, D - 0.6, W - 0.6, 0.1, 0.6, WOOD_L);
    for (let x = 0.3; x < W - 0.2; x += 0.75) b.add(x, 0, D - 0.12, 0.1, H, 0.1, WOOD);
    b.add(0.3, 1.75, D - 0.1, W - 0.6, 0.06, 0.06, WOOD, { noLine: true });
    for (let x = 0.4; x < W - 0.3; x += 0.2) b.add(x, 1.4, D - 0.09, 0.03, 0.35, 0.03, WOOD, { noLine: true });
    b.add(0.2, H - 0.05, D - 0.7, W - 0.4, 0.1, 0.75, WOOD);
    // La escalinata y la puerta
    b.add(W / 2 - 0.45, 0, D - 0.62, 0.9, 1.0, 0.05, '#4a3020', { noLine: true });
    for (let k = 0; k < 3; k++) b.add(W / 2 - 0.6 + k * 0.1, 0, D - 0.6 + k * 0.15, 1.2 - k * 0.2, 0.3 - k * 0.1, 0.55 - k * 0.15, '#c8c0b0');
    // El techo de tejas, a cuatro aguas, con dos chimeneas
    for (let k = 0; k < 4; k++) { const i = k * 0.3; b.add(-0.15 + i, H + k * 0.28, -0.15 + i, W + 0.3 - i * 2, 0.28, D - 0.3 - i * 2, k % 2 ? '#a8483a' : '#b85a44'); }
    for (const x of [1.2, W - 1.6]) b.add(x, H + 0.6, 0.8, 0.35, 0.9, 0.35, C_D);
    return { blocks: b };
  },

  /** La mesa de piedra del jardín de la Bertramka, con dos bancos, una partitura y el tintero (se cuenta que Mozart
   *  escribía aquí, al aire libre). */
  mesa_piedra: (s) => {
    const v = new Vox();
    const W = (s.w ?? 1) * FINE, c = W / 2, ST = '#a8a498', ST_D = '#8a867c';
    v.box(c - 1, 0, c - 1, 2, 6, 2, ST_D);
    for (let x = 0; x < W; x++) for (let z = 0; z < W; z++) if (Math.hypot(x + 0.5 - c, z + 0.5 - c) <= c - 1.5) v.set(x, 6, z, (x + z) % 5 ? ST : ST_D);
    v.box(c - 3, 7, c - 2, 5, 1, 4, '#f4ecd8'); for (let k = 0; k < 3; k++) v.box(c - 2, 8, c - 1 + k, 3, 0, 1, '#2a2420');
    v.box(c + 3, 7, c + 1, 1, 2, 1, '#1a1a20');
    for (const z of [0, W - 2]) { v.box(2, 0, z, W - 4, 3, 2, ST_D); v.box(2, 3, z, W - 4, 1, 2, ST); }
    return { v, res: FINE };
  },

  /** El pabellón del jardín de la Bertramka: un templete redondo de columnas blancas con su cupulita (en uno así,
   *  cuentan, Josepha Dušek encerró a Mozart hasta que le escribiera un aria). */
  pabellon_jardin: (s) => {
    const v = new Vox();
    const W = (s.w ?? 2) * FINE, c = W / 2, R = c - 2, WHITE = '#f4f0e6', COPPER = '#5aa088';
    for (let x = 0; x < W; x++) for (let z = 0; z < W; z++) { const r = Math.hypot(x + 0.5 - c, z + 0.5 - c); if (r <= R + 1) v.box(x, 0, z, 1, 2, 1, '#c8c0b0'); }
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, x = Math.round(c - 1 + Math.cos(a) * (R - 1)), z = Math.round(c - 1 + Math.sin(a) * (R - 1)); v.box(x, 2, z, 2, 20, 2, WHITE); }
    for (let x = 0; x < W; x++) for (let z = 0; z < W; z++) { const r = Math.hypot(x + 0.5 - c, z + 0.5 - c); if (r <= R + 1) v.box(x, 22, z, 1, 2, 1, WHITE); }
    for (let y = 0; y < 9; y++) for (let x = 0; x < W; x++) for (let z = 0; z < W; z++) { const r = Math.hypot(x + 0.5 - c, z + 0.5 - c); if (r <= (R + 0.5) * Math.cos((y / 9) * Math.PI / 2)) v.set(x, 24 + y, z, (x + y) % 4 ? COPPER : '#4a8a74'); }
    v.box(c - 1, 33, c - 1, 2, 3, 2, '#e8c040');
    return { v, res: FINE };
  },

  /** Un muro del templo antiguo de Chavín (los brazos de la U): piedra labrada en hileras, cornisa y cabezas clavas.
   *  `h` es la altura. Las cabezas van en las cuatro caras. */
  muro_chavin: (s) => {
    const W = s.w ?? 2, D = s.d ?? 2, H = s.h ?? 2.6;
    const b = new Blocks();
    muroChavin(b, 0, 0, W, D, H);
    // Los ductos de ventilación de las galerías, abajo
    for (let x = 0.6; x < W - 0.4; x += 2) b.add(x, 0.3, D + 0.01, 0.22, 0.18, 0.05, '#2a241c', { noLine: true });
    return { blocks: b };
  },

  /** El Castillo de Chavín (el templo nuevo): una plataforma enorme de piedra con cabezas clavas y, al este, la Portada
   *  de las Falcónidas. Mitad negra (al sur, de caliza) y mitad blanca (al norte, de granito): dos columnas redondas
   *  con aves talladas sostienen el dintel, y una escalinata sube a la cima. */
  castillo_chavin: (s) => {
    const W = s.w ?? 8, D = s.d ?? 8, H = s.h ?? 3.4;
    const b = new Blocks();
    const PW = 1.4, pz = D / 2 - 1.3, pd = 2.6; // la portada: un entrante en la cara este
    muroChavin(b, 0, 0, W - PW, D, H, 'nsw');
    muroChavin(b, W - PW, 0, PW, pz, H, 'nse');
    muroChavin(b, W - PW, pz + pd, PW, D - pz - pd, H, 'sen');
    const NEG = '#2a2a2e', NEG2 = '#3a3a40', BLA = '#ece8dc', BLA2 = '#d8d4c8';
    // La escalinata, de la portada hacia arriba (hacia el oeste): mitad negra, mitad blanca
    for (let k = 0; k < 8; k++) {
      const x = W - 0.15 - (k + 1) * (PW / 8) - 0.0, y = 0, hh = (k + 1) * (H / 9);
      b.add(x, y, pz, PW / 8 + 0.02, hh, pd / 2, k % 2 ? NEG : NEG2);
      b.add(x, y, pz + pd / 2, PW / 8 + 0.02, hh, pd / 2, k % 2 ? BLA : BLA2);
    }
    b.add(W - PW - 0.1, 0, pz, 0.1, H, pd, '#8a7e6c');
    // Las dos columnas con las aves (falcónidas) talladas, y el dintel
    for (const [cz, C, C2] of [[pz + 0.45, NEG, '#5a5a62'], [pz + pd - 0.75, BLA, '#a8a498']] as [number, string, string][]) {
      b.add(W - 0.2, 0, cz, 0.3, H - 0.5, 0.3, C);
      for (let y = 0.4; y < H - 0.8; y += 0.55) b.add(W + 0.09, y, cz + 0.06, 0.03, 0.3, 0.18, C2, { noLine: true });
      b.add(W - 0.3, H - 0.55, cz - 0.1, 0.5, 0.12, 0.5, C2);
    }
    b.add(W - 0.35, H - 0.45, pz + 0.3, 0.6, 0.32, pd / 2 - 0.3, NEG);
    b.add(W - 0.35, H - 0.45, pz + pd / 2, 0.6, 0.32, pd / 2 - 0.3, BLA);
    for (let z = pz + 0.4; z < pz + pd - 0.4; z += 0.3) b.add(W + 0.26, H - 0.36, z, 0.02, 0.12, 0.14, '#c8a040', { noLine: true });
    return { blocks: b };
  },

  /** La plaza circular hundida, delante del templo antiguo: un anillo de lajas talladas (jaguares y personajes con
   *  pututos, en fila) con escalinatas al este y al oeste. Va sobre casillas caminables; no estorba. */
  plaza_circular: (s) => {
    const v = new Vox();
    const W = (s.w ?? 4) * FINE, c = W / 2, R = c - 1;
    for (let x = 0; x < W; x++) for (let z = 0; z < W; z++) {
      const r = Math.hypot(x + 0.5 - c, z + 0.5 - c), ang = Math.atan2(z + 0.5 - c, x + 0.5 - c);
      const stair = Math.abs(Math.sin(ang)) < 0.2;
      if (r > R + 0.5) continue;
      if (r > R - 1.5) {
        if (stair) { v.box(x, 0, z, 1, 1, 1, '#b8ac94'); continue; }
        // El anillo: lajas en dos filas, una con jaguares y otra con personajes
        const slab = Math.floor((ang + Math.PI) * 6);
        v.box(x, 0, z, 1, 4, 1, slab % 2 ? '#c8bca4' : '#b8ac94');
        if (r < R - 0.6) { v.set(x, 1, z, slab % 3 ? '#8a7e6c' : '#6a6052'); v.set(x, 3, z, slab % 4 ? '#8a7e6c' : '#c8a878'); }
      } else v.set(x, 0, z, (Math.floor(x / 3) + Math.floor(z / 3)) % 2 ? '#b8b0a0' : '#c8c0b0');
    }
    return { v, res: FINE };
  },

  /** El Obelisco Tello: un prisma de granito de dos metros y medio, tallado en las cuatro caras con dos caimanes
   *  míticos rodeados de plantas, aves y felinos. Está amarrado con sogas, listo para viajar a Lima. */
  obelisco_tello: (s) => {
    const v = new Vox();
    const W = (s.w ?? 1) * FINE, c = Math.floor(W / 2), G = '#d8d0c0', DK = '#7a7062', ROPE = '#c8a868';
    v.box(c - 4, 0, c - 4, 8, 2, 8, '#8a7a5a');
    for (let y = 2; y < 32; y++) {
      const hw = y > 28 ? 1 : 2;
      for (let x = -hw; x < hw; x++) for (let z = -hw; z < hw; z++) v.set(c + x, y, c + z, G);
      // Los caimanes y las plantas, en líneas talladas que serpentean por las caras
      if (y < 29) for (const [x, z] of [[c - 2 + ((y >> 1) % 4), c + 2], [c - 3, c - 2 + ((y >> 2) % 4)], [c - 2 + ((y + 3) >> 1) % 4, c - 3], [c + 2, c - 2 + ((y + 1) >> 2) % 4]]) if (y % 3) v.set(x, y, z, DK);
    }
    for (const y of [8, 18]) { for (let x = -3; x < 3; x++) { v.set(c + x, y, c + 2, ROPE); v.set(c + x, y, c - 3, ROPE); } for (let z = -3; z < 3; z++) { v.set(c - 3, y, c + z, ROPE); v.set(c + 2, y, c + z, ROPE); } }
    return { v, res: FINE };
  },

  /** El corte de la excavación de Tello: un pozo cuadrado con las paredes bien rectas, donde se ven las capas de
   *  tierra, una escalera, baldes, el cernidor para la tierra, la regla graduada y los hilos de la cuadrícula. */
  corte_excavacion: (s) => {
    const W = s.w ?? 2, D = s.d ?? 2;
    const b = new Blocks();
    const CAPAS = ['#6a8a3a', '#7a5a3a', '#b89868', '#8a6a4a', '#c8a878', '#5a4436'];
    const T = 0.28, H = 0.9;
    // Las cuatro paredes del corte, con las capas a la vista por dentro
    const pared = (x: number, z: number, w: number, d: number) => {
      CAPAS.forEach((c, k) => b.add(x, H - (k + 1) * (H / CAPAS.length), z, w, H / CAPAS.length, d, c, { noLine: k > 0 }));
    };
    pared(0, 0, W, T); pared(0, D - T, W, T); pared(0, T, T, D - T * 2); pared(W - T, T, T, D - T * 2);
    b.add(T, 0, T, W - T * 2, 0.04, D - T * 2, '#5a4436', { noLine: true });
    // Los montones de tierra sacada, afuera
    b.add(-0.25, 0, D * 0.3, 0.3, 0.35, D * 0.4, '#8a6a4a');
    // La escalera de madera apoyada en una pared
    for (const x of [W - T - 0.32, W - T - 0.08]) b.add(x, 0, T + 0.05, 0.05, 1.1, 0.05, '#7a5a3a');
    for (let y = 0.2; y < 1.1; y += 0.22) b.add(W - T - 0.32, y, T + 0.05, 0.29, 0.04, 0.05, '#7a5a3a', { noLine: true });
    // La regla graduada, a franjas, contra la pared del fondo
    for (let k = 0; k < 6; k++) b.add(T + 0.15, k * 0.15, T + 0.01, 0.06, 0.15, 0.03, k % 2 ? '#c83a2a' : '#f4f0e8', { noLine: true });
    // Los baldes y el cernidor
    b.add(T + 0.3, 0.04, D - T - 0.4, 0.22, 0.26, 0.22, '#8a8a90'); b.add(T + 0.33, 0.28, D - T - 0.37, 0.16, 0.02, 0.16, '#6a5040', { noLine: true });
    for (const [x, z] of [[W + 0.05, 0.1], [W + 0.45, 0.1], [W + 0.05, 0.5], [W + 0.45, 0.5]]) b.add(x, 0, z, 0.04, 0.55, 0.04, '#7a5a3a');
    b.add(W, 0.55, 0.05, 0.55, 0.06, 0.55, '#a89070');
    // Los hilos de la cuadrícula, de estaca a estaca
    for (const [x, z] of [[0, 0], [W - 0.06, 0], [0, D - 0.06], [W - 0.06, D - 0.06]]) b.add(x, H, z, 0.06, 0.25, 0.06, '#c8a868');
    b.add(0, H + 0.18, 0.02, W, 0.015, 0.015, '#f4f0e0', { noLine: true }); b.add(0, H + 0.18, D - 0.04, W, 0.015, 0.015, '#f4f0e0', { noLine: true });
    b.add(0.02, H + 0.18, 0, 0.015, 0.015, D, '#f4f0e0', { noLine: true }); b.add(W - 0.04, H + 0.18, 0, 0.015, 0.015, D, '#f4f0e0', { noLine: true });
    b.add(W / 2, H + 0.18, 0, 0.015, 0.015, D, '#f4f0e0', { noLine: true }); b.add(0, H + 0.18, D / 2, W, 0.015, 0.015, '#f4f0e0', { noLine: true });
    return { blocks: b };
  },

  /** La iglesia de un pueblo de la sierra: nave de adobe encalado, techo de teja a dos aguas, una torre campanario al
   *  costado de la puerta y un atrio con su cruz. Mira al sur. */
  iglesia_andina: (s) => {
    const W = s.w ?? 4, D = s.d ?? 6, H = 2.6;
    const b = new Blocks();
    const CAL = '#f4efe4', CAL_D = '#e0d8c8', TEJA = '#a84e32', TEJA2 = '#b85a3a', WOOD = '#6a4024';
    const NW = W - 1.4;
    b.add(0, 0, 0, NW, H, D, CAL);
    b.add(-0.04, 0, -0.04, NW + 0.08, 0.4, D + 0.08, '#a89c86', { noLine: true });
    const n = 6;
    for (let k = 0; k < n; k++) b.add(-0.15 + k * (NW / (2 * n)), H + k * 0.22, -0.15, NW + 0.3 - k * (NW / n), 0.22, D + 0.3, k % 2 ? TEJA : TEJA2);
    // El frontis: la puerta en arco y una ventanita
    b.add(NW / 2 - 0.45, 0, D, 0.9, 1.5, 0.06, WOOD, { noLine: true });
    b.add(NW / 2 - 0.35, 1.5, D, 0.7, 0.15, 0.06, WOOD, { noLine: true });
    b.add(NW / 2 - 0.6, 0, D + 0.01, 0.12, 1.75, 0.06, CAL_D, { noLine: true }); b.add(NW / 2 + 0.48, 0, D + 0.01, 0.12, 1.75, 0.06, CAL_D, { noLine: true });
    b.add(NW / 2 - 0.15, 2.0, D, 0.3, 0.35, 0.06, '#3a3a4a', { noLine: true });
    for (let z = 1; z < D - 0.5; z += 1.5) b.add(-0.02, 1.4, z, 0.04, 0.6, 0.35, '#3a3a4a', { noLine: true });
    // La torre campanario, con su cupulita y la campana
    const tx = NW + 0.1, tz = D - 1.4;
    b.add(tx, 0, tz, 1.2, H + 1.4, 1.2, CAL);
    b.add(tx - 0.05, H + 1.4, tz - 0.05, 1.3, 0.12, 1.3, CAL_D);
    b.add(tx + 0.1, H + 1.52, tz + 0.1, 1.0, 0.9, 1.0, CAL);
    b.add(tx + 0.3, H + 1.62, tz + 0.95, 0.4, 0.6, 0.18, '#2a2a30', { noLine: true });
    b.add(tx + 0.38, H + 1.75, tz + 1.0, 0.24, 0.3, 0.14, '#c8a040', { noLine: true });
    b.add(tx + 0.05, H + 2.42, tz + 0.05, 1.1, 0.12, 1.1, CAL_D);
    for (let k = 0; k < 4; k++) b.add(tx + 0.2 + k * 0.1, H + 2.54 + k * 0.15, tz + 0.2 + k * 0.1, 0.8 - k * 0.2, 0.15, 0.8 - k * 0.2, k % 2 ? TEJA : TEJA2);
    b.add(tx + 0.57, H + 3.14, tz + 0.57, 0.06, 0.4, 0.06, '#3a3028'); b.add(tx + 0.45, H + 3.38, tz + 0.57, 0.3, 0.06, 0.06, '#3a3028');
    return { blocks: b };
  },

  /** Un puente de lajas de piedra sobre un río chico, de norte a sur (`d` casillas): estribos de piedra, losas largas
   *  encima y un murito bajo a cada lado. Va sobre casillas 'b'; se camina por encima. */
  puente_losas: (s) => {
    const W = s.w ?? 1, D = s.d ?? 3;
    const b = new Blocks();
    const ST = '#a89c86', ST2 = '#8a8070';
    for (const z of [0, D - 0.6]) b.add(-0.1, -0.4, z, W + 0.2, 0.7, 0.6, ST2);
    if (D > 2.5) b.add(0.1, -0.5, D / 2 - 0.3, W - 0.2, 0.75, 0.6, ST2);
    for (let z = 0; z < D; z += 0.5) b.add(0, 0.18, z + 0.02, W, 0.12, 0.46, (z * 2) % 2 ? ST : '#b8ac94');
    for (const x of [-0.12, W - 0.06]) b.add(x, 0.3, 0, 0.18, 0.28, D, ST2);
    return { blocks: b };
  },

  /** Una casona colonial de la sierra: dos pisos de adobe encalado sobre un zócalo de piedra, portón de madera con
   *  marco de piedra y un escudo encima, balcón de cajón de madera tallada en el segundo piso y techo de teja. Mira al
   *  sur. */
  casona_colonial: (s) => {
    const W = s.w ?? 5, D = s.d ?? 4, H = 3.4;
    const b = new Blocks();
    const CAL = s.color ?? '#f0e8d8', ST = '#9a9080', WOOD = '#5a3420', TEJA = '#a84e32', TEJA2 = '#b85a3a';
    b.add(0, 0, 0, W, H, D, CAL);
    b.add(-0.05, 0, -0.05, W + 0.1, 0.6, D + 0.1, ST);
    b.add(-0.06, 1.7, -0.06, W + 0.12, 0.1, D + 0.12, '#d8ccb4', { noLine: true });
    const n = 5;
    for (let k = 0; k < n; k++) b.add(-0.2 + k * (W / (2 * n)), H + k * 0.2, -0.2, W + 0.4 - k * (W / n), 0.2, D + 0.4, k % 2 ? TEJA : TEJA2);
    // El portón con su marco de piedra y el escudo
    const px = W / 2 - 0.55;
    b.add(px - 0.15, 0, D, 1.4, 1.65, 0.08, ST);
    b.add(px, 0, D + 0.05, 1.1, 1.45, 0.06, WOOD, { noLine: true });
    for (const y of [0.4, 0.9]) for (const x of [0.2, 0.55, 0.9]) b.add(px + x, y, D + 0.1, 0.06, 0.06, 0.03, '#2a2020', { noLine: true });
    b.add(W / 2 - 0.2, 1.85, D, 0.4, 0.45, 0.08, ST); b.add(W / 2 - 0.12, 1.92, D + 0.06, 0.24, 0.3, 0.04, '#c8a040', { noLine: true });
    // Ventanas con rejas abajo
    for (const x of [0.5, W - 1.1]) { b.add(x, 0.75, D, 0.6, 0.7, 0.05, '#2a2a30', { noLine: true }); for (let k = 0; k < 4; k++) b.add(x + 0.06 + k * 0.15, 0.75, D + 0.04, 0.03, 0.7, 0.03, '#1a1a1a', { noLine: true }); }
    // El balcón de cajón: una caja de madera colgada con celosías, y su techito
    const bw = Math.min(W - 1.2, 2.8), bx = (W - bw) / 2;
    b.add(bx, 2.0, D, bw, 0.12, 0.55, WOOD);
    b.add(bx, 2.12, D + 0.45, bw, 0.95, 0.1, '#6a3e24');
    for (let x = bx + 0.15; x < bx + bw - 0.1; x += 0.3) { b.add(x, 2.3, D + 0.55, 0.18, 0.55, 0.02, '#3a2414', { noLine: true }); }
    for (const x of [bx, bx + bw - 0.1]) b.add(x, 2.12, D, 0.1, 0.95, 0.55, '#6a3e24');
    b.add(bx - 0.08, 3.07, D - 0.05, bw + 0.16, 0.08, 0.7, WOOD);
    for (let x = bx + 0.1; x < bx + bw; x += 0.5) b.add(x, 1.75, D + 0.1, 0.12, 0.25, 0.35, WOOD, { noLine: true });
    // Ventanas del segundo piso, a los costados
    for (const x of [0.35, W - 0.85]) b.add(x, 2.3, D, 0.5, 0.7, 0.05, '#3a3a48', { noLine: true });
    return { blocks: b };
  },

  /** Un obraje: el taller de tejidos de la colonia, una casa larga y baja de adobe con techo de teja y un corredor
   *  de pilares al frente, donde se ven los telares, las madejas teñidas colgando y la tina de los tintes. Mira al sur. */
  obraje: (s) => {
    const W = s.w ?? 6, D = s.d ?? 3, H = 2.0;
    const b = new Blocks();
    const ADB = '#c8a07a', WOOD = '#6a4a2a', TEJA = '#a84e32', TEJA2 = '#b85a3a';
    const PD = 1.0; // el corredor
    b.add(0, 0, 0, W, H, D - PD, ADB);
    b.add(-0.04, 0, -0.04, W + 0.08, 0.35, D - PD + 0.08, '#9a8a70', { noLine: true });
    for (let k = 0; k < 4; k++) b.add(-0.15 + k * 0.25, H + k * 0.22, -0.15, W + 0.3 - k * 0.5, 0.22, D + 0.3, k % 2 ? TEJA : TEJA2);
    for (let x = 0; x <= W - 0.2; x += W / Math.round(W / 1.5)) b.add(x, 0, D - 0.2, 0.2, H, 0.2, WOOD);
    b.add(0, H - 0.15, D - 0.2, W, 0.15, 0.2, WOOD);
    for (let x = 0.8; x < W - 0.5; x += 2) b.add(x, 0, D - PD, 0.7, 1.4, 0.05, '#3a2a1a', { noLine: true });
    // Los telares de pedal bajo el corredor
    for (let x = 0.4; x < W - 1; x += 2) {
      for (const dx of [0, 0.9]) { b.add(x + dx, 0, D - PD + 0.15, 0.08, 1.1, 0.08, WOOD); b.add(x + dx, 0, D - 0.35, 0.08, 1.1, 0.08, WOOD); }
      b.add(x, 1.05, D - PD + 0.15, 0.98, 0.08, 0.6, WOOD);
      b.add(x + 0.1, 0.55, D - PD + 0.2, 0.78, 0.04, 0.5, ['#c23c3a', '#2a4a8a', '#e8c040'][Math.round(x) % 3], { noLine: true });
    }
    // Las madejas colgando y la tina de tintes
    for (let k = 0; k < 5; k++) b.add(W - 1.1 + (k % 3) * 0.3, 1.2, D - 0.5 - Math.floor(k / 3) * 0.3, 0.12, 0.45, 0.12, ['#c23c3a', '#2a4a8a', '#e8c040', '#3a8a4a', '#8a3a8a'][k], { noLine: true });
    b.add(W + 0.05, 0, D - 0.9, 0.7, 0.5, 0.7, '#7a5a3a'); b.add(W + 0.12, 0.5, D - 0.83, 0.56, 0.02, 0.56, '#2a3a8a', { noLine: true });
    return { blocks: b };
  },

  /** Una mula con su carga: dos fardos amarrados a los costados sobre la enjalma y el cencerro al cuello. Va sobre una
   *  casilla 'Z'; `color` cambia el pelaje. */
  mula_carga: (s) => {
    const b = new Blocks();
    const C = s.color ?? ['#5a4030', '#3a2a22', '#7a5a42'][(s.x + s.z) % 3], DK = '#1e1612';
    b.add(0.2, 0.45, 0.32, 0.6, 0.32, 0.36, C);
    for (const [x, z] of [[0.24, 0.34], [0.68, 0.34], [0.24, 0.6], [0.68, 0.6]]) b.add(x, 0, z, 0.08, 0.47, 0.08, C);
    b.add(0.74, 0.65, 0.4, 0.14, 0.3, 0.2, C); b.add(0.82, 0.82, 0.4, 0.22, 0.13, 0.2, C);
    b.add(0.86, 0.95, 0.42, 0.04, 0.16, 0.04, C); b.add(0.86, 0.95, 0.54, 0.04, 0.16, 0.04, C);
    b.add(1.0, 0.84, 0.46, 0.04, 0.05, 0.08, DK, { noLine: true });
    b.add(0.14, 0.55, 0.46, 0.08, 0.2, 0.06, DK);
    // La enjalma y los fardos
    b.add(0.3, 0.76, 0.3, 0.4, 0.06, 0.4, '#8a3a2a');
    for (const z of [0.18, 0.66]) b.add(0.32, 0.5, z, 0.36, 0.34, 0.18, '#c8a868');
    b.add(0.34, 0.82, 0.32, 0.32, 0.18, 0.36, '#b89858');
    b.add(0.8, 0.58, 0.47, 0.06, 0.08, 0.06, '#c8a040', { noLine: true });
    return { blocks: b };
  },

  /** Un corral de pirca: un muro bajo de piedras sin argamasa, con la tranquera de palos y unas mulas adentro. */
  corral_piedra: (s) => {
    const W = s.w ?? 4, D = s.d ?? 3;
    const b = new Blocks();
    const ST = ['#8a8070', '#9a9080', '#7a7062'];
    let k = 0;
    const pirca = (x: number, z: number, w: number, d: number) => { for (let t = 0; t < Math.max(w, d) - 0.05; t += 0.4, k++) b.add(x + (w > d ? t : 0), 0, z + (d > w ? t : 0), w > d ? Math.min(0.42, w - t) : w, 0.55 + (k % 3) * 0.06, d > w ? Math.min(0.42, d - t) : d, ST[k % 3]); };
    pirca(0, 0, W, 0.3); pirca(0, 0, 0.3, D); pirca(W - 0.3, 0, 0.3, D);
    pirca(0, D - 0.3, W / 2 - 0.5, 0.3); pirca(W / 2 + 0.5, D - 0.3, W / 2 - 0.5, 0.3);
    for (const y of [0.2, 0.45]) b.add(W / 2 - 0.5, y, D - 0.2, 1, 0.06, 0.06, '#7a5a3a');
    // Las mulas adentro, comiendo
    const mula = (x: number, z: number, c: string, dir: number) => {
      b.add(x, 0.42, z, 0.55, 0.3, 0.3, c);
      for (const [dx, dz] of [[0.03, 0.02], [0.45, 0.02], [0.03, 0.22], [0.45, 0.22]]) b.add(x + dx, 0, z + dz, 0.07, 0.43, 0.07, c);
      b.add(dir > 0 ? x + 0.5 : x - 0.15, 0.3, z + 0.08, 0.2, 0.25, 0.15, c);
    };
    mula(0.8, 0.7, '#5a4030', 1); mula(2.1, 1.5, '#3a2a22', -1); if (W > 3) mula(W - 1.2, 0.6, '#7a5a42', 1);
    b.add(0.5, 0, 1.6, 0.6, 0.15, 0.5, '#c8b060', { noLine: true });
    return { blocks: b };
  },

  /** Una apacheta: el montón de piedras que los viajeros dejan en lo alto de un abra, una por cada uno que pasa, para
   *  agradecer y dejar el cansancio. Con hojas de coca entre las piedras y una crucecita de palo arriba. */
  apacheta: () => {
    const b = new Blocks();
    const ST = ['#8a8070', '#9a9080', '#7a7062', '#a89c86'];
    for (let k = 0; k < 7; k++) { const r = 0.45 - k * 0.06, y = k * 0.17; for (let i = 0; i < 6; i++) { const a = i * 1.05 + k; b.add(0.5 + Math.cos(a) * r - 0.1, y, 0.5 + Math.sin(a) * r - 0.1, 0.2, 0.18, 0.2, ST[(i + k) % 4]); } }
    b.add(0.46, 1.15, 0.46, 0.08, 0.55, 0.08, '#6a4a2a'); b.add(0.32, 1.5, 0.46, 0.36, 0.07, 0.08, '#6a4a2a');
    for (const [x, z] of [[0.2, 0.7], [0.75, 0.3], [0.6, 0.78]]) b.add(x, 0.36, z, 0.1, 0.02, 0.06, '#4a8a3a', { noLine: true });
    return { blocks: b };
  },

  /** La Casa Azul de Coyoacán: la casa donde nació Frida, que construyó su padre en 1904. Muros de un azul cobalto
   *  intenso con zócalo y marcos rojo ocre, ventanas altas con rejas, el portón en la esquina y, adentro, el patio con
   *  sus plantas, sus macetas de barro y el estudio con su ventanal. Mira al sur. */
  casa_azul: (s) => {
    const W = s.w ?? 9, D = s.d ?? 7, H = 2.6, T = 0.5;
    const b = new Blocks();
    const AZ = s.color ?? '#1a4ab8', OC = '#b8402a', FLOOR = '#c8a888', WOOD = '#5a3420';
    // El patio (piso), y las alas: norte (el estudio, más alta), oeste y este, y el muro del frente
    b.add(0, 0, 0, W, 0.05, D, FLOOR, { noLine: true });
    const ala = (x: number, z: number, w: number, d: number, hh: number) => { b.add(x, 0, z, w, hh, d, AZ); b.add(x - 0.03, 0, z - 0.03, w + 0.06, 0.35, d + 0.06, OC, { noLine: true }); b.add(x - 0.05, hh, z - 0.05, w + 0.1, 0.12, d + 0.1, OC); };
    ala(0, 0, W, 2, H + 0.6);
    ala(0, 2, 2, D - 2 - T, H);
    ala(W - 2, 2, 2, D - 2 - T, H);
    ala(0, D - T, W, T, H);
    // El ventanal del estudio, que mira al patio (al sur)
    b.add(2.4, 1.2, 2.0, W - 4.8, 1.8, 0.06, '#a8c8e0', { noLine: true });
    for (let x = 2.4; x <= W - 2.4; x += (W - 4.8) / 4) b.add(x, 1.2, 2.02, 0.06, 1.8, 0.06, '#2a2a2a', { noLine: true });
    // Ventanas altas con rejas en el frente y marcos rojos
    for (let x = 1; x < W - 1.5; x += 1.6) {
      if (Math.abs(x - (W - 2)) < 0.6) continue;
      b.add(x - 0.08, 0.5, D + 0.01, 0.76, 1.7, 0.04, OC, { noLine: true });
      b.add(x, 0.58, D + 0.04, 0.6, 1.54, 0.03, '#2a3a4a', { noLine: true });
      for (let k = 0; k < 4; k++) b.add(x + 0.05 + k * 0.17, 0.58, D + 0.08, 0.03, 1.54, 0.03, '#1a1a1a', { noLine: true });
    }
    // El portón de madera, cerca de la esquina este
    b.add(W - 2.5, 0, D + 0.01, 1.2, 2.0, 0.05, OC, { noLine: true }); b.add(W - 2.4, 0, D + 0.05, 1.0, 1.85, 0.05, WOOD, { noLine: true });
    // El patio: plantas, macetas de barro, un nopal, una fuentecita y un Judas de cartón colgado
    for (const [x, z, c] of [[2.4, 3.0, '#3a8a3a'], [W - 2.9, 3.2, '#2a7a3a'], [2.6, D - 1.4, '#4a9a4a'], [W - 3.0, D - 1.3, '#3a8a3a']] as [number, number, string][]) {
      b.add(x, 0, z, 0.4, 0.35, 0.4, '#b8602a'); b.add(x - 0.1, 0.35, z - 0.1, 0.6, 0.55, 0.6, c, { noLine: true });
    }
    b.add(W / 2 - 0.5, 0, D / 2 + 0.3, 1, 0.3, 1, '#9a9a9a'); b.add(W / 2 - 0.35, 0.3, D / 2 + 0.45, 0.7, 0.02, 0.7, '#4a9ad8', { noLine: true });
    b.add(W / 2 - 0.1, 0.3, D / 2 + 0.7, 0.2, 0.5, 0.2, '#c8a040');
    b.add(3.4, 0, 4.2, 0.12, 0.9, 0.12, '#3a8a3a'); b.add(3.15, 0.6, 4.18, 0.3, 0.5, 0.12, '#3a8a3a'); b.add(3.55, 0.8, 4.18, 0.3, 0.45, 0.12, '#4a9a4a');
    b.add(W - 3.3, 1.3, 2.1, 0.5, 0.7, 0.3, '#d83a3a'); b.add(W - 3.2, 2.0, 2.15, 0.3, 0.3, 0.2, '#f0b0a0'); b.add(W - 3.1, 2.3, 2.15, 0.06, 0.4, 0.06, '#7a5a3a');
    return { blocks: b };
  },

  /** El kiosco del jardín de Coyoacán: ocho columnas de fierro, la baranda, el piso alto con escalones y una cúpula
   *  con su veleta. Ahí toca la banda los domingos. */
  kiosco: (s) => {
    const W = s.w ?? 3;
    const b = new Blocks();
    const C = s.color ?? '#2a6a4a', CR = '#e8e0d0';
    b.add(0, 0, 0, W, 0.45, W, '#b8a890');
    b.add(W / 2 - 0.4, 0, W, 0.8, 0.15, 0.3, '#a89880'); b.add(W / 2 - 0.4, 0, W - 0.01, 0.8, 0.3, 0.15, '#a89880');
    const r = W / 2 - 0.2, cx = W / 2;
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, x = cx + Math.cos(a) * r - 0.06, z = cx + Math.sin(a) * r - 0.06; b.add(x, 0.45, z, 0.12, 1.6, 0.12, C); }
    for (let i = 0; i < 24; i++) { const a = (i * Math.PI) / 12; if (i === 6) continue; b.add(cx + Math.cos(a) * r - 0.04, 0.45, cx + Math.sin(a) * r - 0.04, 0.08, 0.4, 0.08, C, { noLine: true }); }
    for (let k = 0; k < 5; k++) { const rr = r + 0.15 - k * 0.3; b.add(cx - rr, 2.05 + k * 0.18, cx - rr, rr * 2, 0.18, rr * 2, k % 2 ? CR : C); }
    b.add(cx - 0.04, 2.95, cx - 0.04, 0.08, 0.5, 0.08, '#2a2a2a'); b.add(cx - 0.2, 3.3, cx - 0.02, 0.4, 0.1, 0.04, '#2a2a2a', { noLine: true });
    return { blocks: b };
  },

  /** Un nopal: las pencas verdes, planas, una sobre otra, con sus tunas rojas en el borde. */
  nopal: (s) => {
    const b = new Blocks();
    const G = s.color ?? '#4a8a3a', G2 = '#3a7a2a';
    b.add(0.4, 0, 0.45, 0.2, 0.35, 0.12, '#6a7a3a');
    const penca = (x: number, y: number, w: number, hh: number, c: string) => b.add(x, y, 0.44, w, hh, 0.12, c);
    penca(0.3, 0.3, 0.4, 0.55, G); penca(0.05, 0.7, 0.35, 0.45, G2); penca(0.6, 0.75, 0.35, 0.45, G2); penca(0.35, 0.85, 0.3, 0.45, G); penca(0.0, 1.1, 0.25, 0.35, G);
    for (const [x, y] of [[0.1, 1.15], [0.45, 1.3], [0.85, 1.2], [0.05, 1.45]]) b.add(x, y, 0.45, 0.1, 0.12, 0.1, '#c8304a', { noLine: true });
    return { blocks: b };
  },

  /** El monitor Huáscar fondeado: casco de hierro bajo, casi a ras del agua, con el espolón en la proa; la torre
   *  giratoria redonda con sus dos cañones, detrás la torre de mando, la chimenea entre los dos palos, botes colgados y
   *  la bandera del Perú a popa. Va sobre el agua, de oeste (proa) a este (popa). `w` es el largo. */
  huascar: (s) => {
    const L = s.w ?? 7, B = 1.4, z0 = ((s.d ?? 2) - B) / 2;
    const b = new Blocks();
    const add = (x: number, y: number, z: number, w: number, hh: number, d: number, c: string, o?: { noLine?: boolean; glow?: boolean }) => b.add(x, y + 0.3, z, w, hh, d, c, o);
    const HULL = '#2a2a30', DECK = '#8a7a62', IRON = '#4a4a52', RED = '#c8102e';
    // El casco: bajo, con la proa afilada y el espolón
    add(0.8, -0.25, z0, L - 1.1, 0.55, B, HULL);
    add(0.4, -0.25, z0 + 0.25, 0.45, 0.5, B - 0.5, HULL); add(0.1, -0.25, z0 + 0.5, 0.35, 0.35, B - 1.0, HULL);
    add(L - 0.35, -0.25, z0 + 0.15, 0.25, 0.55, B - 0.3, HULL);
    add(0.6, 0.3, z0 + 0.05, L - 0.95, 0.04, B - 0.1, DECK, { noLine: true });
    add(0.6, 0.3, z0, L - 0.95, 0.14, 0.05, '#5a5a62', { noLine: true }); add(0.6, 0.3, z0 + B - 0.05, L - 0.95, 0.14, 0.05, '#5a5a62', { noLine: true });
    // La torre giratoria (Coles), redonda, con los dos cañones hacia la proa
    const tx = 1.9, tz = z0 + B / 2;
    for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; add(tx + Math.cos(a) * 0.42 - 0.2, 0.34, tz + Math.sin(a) * 0.42 - 0.2, 0.4, 0.55, 0.4, IRON); }
    add(tx - 0.45, 0.34, tz - 0.45, 0.9, 0.55, 0.9, IRON); add(tx - 0.48, 0.89, tz - 0.48, 0.96, 0.06, 0.96, '#5a5a62');
    for (const dz of [-0.2, 0.2]) add(tx - 1.25, 0.55, tz + dz - 0.07, 0.85, 0.14, 0.14, '#1a1a1e');
    // La torre de mando: chica, de hierro, con su mirilla
    add(2.9, 0.34, tz - 0.3, 0.6, 0.75, 0.6, IRON); add(2.85, 1.09, tz - 0.35, 0.7, 0.06, 0.7, '#5a5a62');
    add(2.9, 0.8, tz - 0.31, 0.6, 0.08, 0.02, '#e8c040', { noLine: true, glow: true });
    // La chimenea con su franja, los palos y los botes
    add(3.9, 0.34, tz - 0.22, 0.44, 1.5, 0.44, '#1a1a1e'); add(3.88, 1.5, tz - 0.24, 0.48, 0.12, 0.48, '#c8a050');
    for (const mx of [3.4, 5.3]) { add(mx, 0.34, tz - 0.05, 0.1, 2.6, 0.1, '#5a3a24'); add(mx - 0.6, 2.3, tz - 0.03, 1.3, 0.06, 0.06, '#5a3a24'); }
    for (const bx of [4.5, 5.6]) { add(bx, 0.55, z0 - 0.25, 0.7, 0.18, 0.28, '#f0e8d8'); add(bx, 0.55, z0 + B - 0.03, 0.7, 0.18, 0.28, '#f0e8d8'); }
    // La bandera a popa: roja, blanca, roja
    add(L - 0.5, 0.44, tz - 0.03, 0.05, 1.4, 0.06, '#5a3a24');
    add(L - 0.45, 1.4, tz - 0.02, 0.2, 0.4, 0.04, RED, { noLine: true }); add(L - 0.25, 1.4, tz - 0.02, 0.2, 0.4, 0.04, '#f8f8f8', { noLine: true }); add(L - 0.05, 1.4, tz - 0.02, 0.2, 0.4, 0.04, RED, { noLine: true });
    return { blocks: b };
  },

  /** La iglesia de San Marcos de Arica: hecha de hierro en los talleres de Eiffel, en Francia, y armada en Arica en 1876.
   *  Muros de placas de hierro pintadas, ventanas ojivales, columnitas, el techo a dos aguas y una torre con su aguja. Mira
   *  al sur. */
  iglesia_hierro: (s) => {
    const W = s.w ?? 4, D = s.d ?? 6, H = 2.6;
    const b = new Blocks();
    const C = s.color ?? '#e8e0d0', TRIM = '#8a4a3a', ROOF = '#5a5a62';
    b.add(0, 0, 0, W, H, D, C);
    b.add(-0.04, 0, -0.04, W + 0.08, 0.3, D + 0.08, '#9a8a7a', { noLine: true });
    for (let z = 0.5; z < D - 0.4; z += 0.6) for (const x of [-0.03, W - 0.02]) b.add(x, 0.3, z, 0.05, H - 0.3, 0.06, TRIM, { noLine: true });
    for (let z = 0.8; z < D - 1.2; z += 1.2) for (const x of [-0.02, W - 0.03]) { b.add(x, 0.9, z, 0.05, 1.2, 0.4, '#3a5a8a', { noLine: true }); b.add(x, 2.1, z + 0.1, 0.05, 0.2, 0.2, '#3a5a8a', { noLine: true }); }
    const n = 6;
    for (let k = 0; k < n; k++) b.add(-0.15 + (k * W) / (2 * n), H + k * 0.22, -0.1, W + 0.3 - (k * W) / n, 0.22, D + 0.2, ROOF);
    // La torre al frente, con su reloj y la aguja
    const tw = 1.4, tx = (W - tw) / 2;
    b.add(tx, 0, D - 0.3, tw, H + 1.6, tw, C);
    b.add(tx + 0.4, 0, D + tw - 0.29, 0.6, 1.4, 0.03, TRIM, { noLine: true }); b.add(tx + 0.5, 1.3, D + tw - 0.28, 0.4, 0.2, 0.02, TRIM, { noLine: true });
    b.add(tx + 0.45, H + 0.6, D + tw - 0.28, 0.5, 0.5, 0.03, '#f8f8f0', { noLine: true });
    for (let k = 0; k < 5; k++) { const r = tw / 2 - k * 0.13; b.add(tx + tw / 2 - r, H + 1.6 + k * 0.32, D - 0.3 + tw / 2 - r, r * 2, 0.32, r * 2, ROOF); }
    b.add(tx + tw / 2 - 0.03, H + 3.2, D - 0.3 + tw / 2 - 0.03, 0.06, 0.4, 0.06, '#2a2a2a');
    return { blocks: b };
  },

  /** La Aduana de Arica: un edificio de dos pisos, de ladrillo y hierro con piezas hechas en Francia, cerca del muelle,
   *  con franjas, arcos en la planta baja, un balcón corrido y fardos y cajas en la puerta. Mira al sur. */
  aduana: (s) => {
    const W = s.w ?? 6, D = s.d ?? 4, H = 3.0;
    const b = new Blocks();
    const C = s.color ?? '#d8a888', BAND = '#f0e8d8';
    b.add(0, 0, 0, W, H, D, C);
    for (let y = 0.4; y < H; y += 0.5) b.add(-0.02, y, -0.02, W + 0.04, 0.08, D + 0.04, BAND, { noLine: true });
    for (let x = 0.4; x < W - 0.6; x += 1.1) { b.add(x, 0, D + 0.01, 0.7, 1.2, 0.04, '#3a2a20', { noLine: true }); b.add(x + 0.1, 1.2, D + 0.01, 0.5, 0.12, 0.04, '#3a2a20', { noLine: true }); b.add(x + 0.1, 1.8, D + 0.01, 0.5, 0.75, 0.04, '#3a4a5a', { noLine: true }); }
    b.add(0, 1.55, D, W, 0.08, 0.45, '#5a5a62'); for (let x = 0; x <= W - 0.05; x += 0.5) b.add(x, 1.63, D + 0.38, 0.04, 0.35, 0.04, '#2a2a2a', { noLine: true });
    b.add(0, 1.95, D + 0.38, W, 0.04, 0.04, '#2a2a2a', { noLine: true });
    b.add(-0.1, H, -0.1, W + 0.2, 0.2, D + 0.2, '#8a5a3a');
    for (const [x, c] of [[0.3, '#c8a868'], [0.9, '#b89858'], [W - 1.2, '#8a6a42']] as [number, string][]) b.add(x, 0, D + 0.5, 0.5, 0.45, 0.45, c);
    return { blocks: b };
  },

  /** Auditorio de Alejandría: un aula al aire libre, de piedra clara, con tres gradas en herradura abierta al sur y, al
   *  fondo, la silla alta del maestro (la cátedra) sobre unos escalones. Ahí enseña Hipatia. */
  auditorio: (s) => {
    const W = s.w ?? 5, D = s.d ?? 4;
    const b = new Blocks();
    const M = '#ece4d2', M_D = '#cfc4ae', FLOOR = '#d8ccb4';
    b.add(0, 0, 0, W, 0.125, D, FLOOR, { noLine: true });
    // Las gradas: al norte y a los dos costados, cada una más alta hacia afuera
    for (let k = 0; k < 3; k++) {
      const i = k * 0.45, hgt = 0.3 + (2 - k) * 0.3;
      b.add(i, 0.125, i, W - i * 2, hgt, 0.45, k % 2 ? M_D : M);
      b.add(i, 0.125, i + 0.45, 0.45, hgt, D - i - 0.45, k % 2 ? M_D : M);
      b.add(W - i - 0.45, 0.125, i + 0.45, 0.45, hgt, D - i - 0.45, k % 2 ? M_D : M);
    }
    // La cátedra del maestro, adelante de las gradas del fondo, sobre dos escalones
    const cx = W / 2;
    b.add(cx - 0.6, 0.125, 1.35, 1.2, 0.2, 0.7, M_D);
    b.add(cx - 0.45, 0.325, 1.4, 0.9, 0.2, 0.55, M);
    b.add(cx - 0.3, 0.525, 1.45, 0.6, 0.3, 0.45, '#8a5a3a');
    b.add(cx - 0.3, 0.825, 1.45, 0.6, 0.6, 0.1, '#8a5a3a');
    b.add(cx - 0.34, 0.825, 1.5, 0.08, 0.25, 0.4, '#6a4028'); b.add(cx + 0.26, 0.825, 1.5, 0.08, 0.25, 0.4, '#6a4028');
    // Unos rollos y una tablilla con figuras en el piso, delante de la cátedra
    b.add(cx - 0.9, 0.125, 2.4, 0.4, 0.12, 0.12, '#e8dcb8'); b.add(cx + 0.5, 0.125, 2.6, 0.12, 0.12, 0.4, '#e8dcb8');
    b.add(cx - 0.25, 0.125, 2.9, 0.5, 0.04, 0.35, '#5a4a3a', { noLine: true });
    b.add(cx - 0.15, 0.17, 3.0, 0.3, 0.02, 0.02, '#f0f0f0', { noLine: true }); b.add(cx - 0.02, 0.17, 2.95, 0.02, 0.02, 0.2, '#f0f0f0', { noLine: true });
    return { blocks: b };
  },

  /** Las ruinas del Serapeo (destruido en 391): el podio con la escalinata rota, tocones de columnas, tambores caídos en
   *  el pasto y, de pie, la gran columna de granito rojo, la que todavía está en Alejandría. Mira al sur. */
  ruinas_serapeo: (s) => {
    const W = s.w ?? 5, D = s.d ?? 5;
    const b = new Blocks();
    const M = '#e8e0d0', M_D = '#cfc4ae', RED = '#b8644a', RED_D = '#94503a';
    b.add(0, 0, 0, W, 0.9, D - 1, M_D);
    for (let k = 0; k < 3; k++) b.add(1 + k * 0.3, 0, D - 1 + k * 0.3, W - 2 - k * 0.9, 0.9 - k * 0.3, 0.3, k % 2 ? M_D : M);
    // Tocones de columnas de distintas alturas
    const tocones: [number, number, number][] = [[0.5, 0.5, 0.8], [1.5, 0.5, 0.4], [3.5, 0.5, 1.1], [0.5, 2.2, 0.3], [W - 0.5, 2.2, 0.6]];
    for (const [x, z, hh] of tocones) b.add(x - 0.18, 0.9, z - 0.18, 0.36, hh, 0.36, M);
    // Tambores caídos, de lado
    b.add(1.2, 0.9, 3.1, 0.9, 0.32, 0.32, M); b.add(2.2, 0.9, 3.25, 0.32, 0.3, 0.32, M_D);
    // La gran columna roja, de pie, con su capitel
    const cx = W / 2, cz = 1.6;
    b.add(cx - 0.45, 0.9, cz - 0.45, 0.9, 0.4, 0.9, RED_D);
    b.add(cx - 0.3, 1.3, cz - 0.3, 0.6, 5.2, 0.6, RED);
    b.add(cx - 0.42, 6.5, cz - 0.42, 0.84, 0.35, 0.84, RED_D);
    b.add(cx - 0.5, 6.85, cz - 0.5, 1.0, 0.15, 1.0, RED);
    return { blocks: b };
  },

  /** Reloj de sol: un pedestal de piedra con un cuenco, las líneas de las horas y el gnomon, la varilla que da sombra. */
  reloj_sol: (s) => {
    const b = new Blocks();
    const M = s.color ?? '#ece4d2', M_D = '#cfc4ae';
    b.add(0.2, 0, 0.2, 0.6, 0.15, 0.6, M_D);
    b.add(0.32, 0.15, 0.32, 0.36, 0.6, 0.36, M);
    b.add(0.15, 0.75, 0.15, 0.7, 0.2, 0.7, M);
    b.add(0.22, 0.95, 0.22, 0.56, 0.02, 0.56, '#bfb29a', { noLine: true });
    for (let k = 0; k < 5; k++) b.add(0.26 + k * 0.11, 0.97, 0.3, 0.015, 0.01, 0.4, '#5a4a3a', { noLine: true });
    b.add(0.49, 0.97, 0.3, 0.02, 0.3, 0.02, '#3a3a3a');
    b.add(0.49, 0.97, 0.3, 0.02, 0.02, 0.4, '#3a3a3a');
    return { blocks: b };
  },

  /** Esfera armilar grande, de bronce, sobre un pedestal: los anillos del cielo alrededor de una Tierra chiquita. */
  armilar: (s) => {
    const b = new Blocks();
    const BR = s.color ?? '#d8a848', M = '#ece4d2';
    b.add(0.15, 0, 0.15, 0.7, 0.3, 0.7, M);
    b.add(0.4, 0.3, 0.4, 0.2, 0.7, 0.2, BR);
    const cx = 0.5, cy = 1.55, R = 0.5, n = 28;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), t = 0.06;
      b.add(cx + ca * R - t / 2, cy - t / 2, cx + sa * R - t / 2, t, t, t, BR, { noLine: true });
      b.add(cx + ca * R - t / 2, cy + sa * R - t / 2, cx - t / 2, t, t, t, BR, { noLine: true });
      b.add(cx - t / 2, cy + sa * R - t / 2, cx + ca * R - t / 2, t, t, t, '#b88838', { noLine: true });
      b.add(cx + ca * R - t / 2, cy + ca * R * 0.42 - t / 2, cx + sa * R - t / 2, t, t, t, '#f0d070', { noLine: true });
    }
    b.add(cx - 0.12, cy - 0.12, cx - 0.12, 0.24, 0.24, 0.24, '#3a7ab0');
    return { blocks: b };
  },

  /** Casa georgiana de Londres: ladrillo, tres pisos, ventanas de guillotina con marco blanco, una puerta de color con
   *  su abanico de vidrio arriba, la reja de hierro negro y las chimeneas en el techo de pizarra. Mira al sur. */
  casa_georgiana: (s) => {
    const W = s.w ?? 2, D = s.d ?? 2, n = s.h ?? 3;
    const b = new Blocks();
    const BRICK = s.color ?? ['#a8543a', '#9a6a4a', '#b86a48', '#8a4a34', '#c8a070'][(s.x * 3 + s.z) % 5];
    const DOOR = ['#1a3a2a', '#2a2a4a', '#6a1a1a', '#1a1a1a'][(s.x + s.z * 2) % 4], WIN = '#34404e', WHITE = '#f0ece4';
    const FH = 1.1;
    b.add(0, 0, 0, W, 0.2, D, '#8a8478');
    b.add(0, 0.2, 0, W, FH * n, D, BRICK);
    // Ventanas de guillotina en cada piso, de a dos por casa
    for (let f = 0; f < n; f++) {
      const y = 0.45 + f * FH;
      for (let k = 0; k < 2; k++) {
        const x = W / 4 + k * (W / 2) - 0.2;
        if (f === 0 && k === 0) continue;
        b.add(x - 0.04, y - 0.04, D, 0.48, (f === 1 ? 0.78 : 0.6) + 0.08, 0.05, WHITE, { noLine: true });
        b.add(x, y, D + 0.01, 0.4, f === 1 ? 0.78 : 0.6, 0.05, WIN, { noLine: true });
        b.add(x, y + (f === 1 ? 0.37 : 0.28), D + 0.02, 0.4, 0.04, 0.05, WHITE, { noLine: true });
      }
    }
    // La puerta con el abanico y la escalinata
    const dx = W / 4 - 0.22;
    b.add(dx, 0.2, D, 0.44, 0.85, 0.06, DOOR, { noLine: true });
    b.add(dx - 0.04, 1.05, D, 0.52, 0.18, 0.06, WHITE, { noLine: true });
    b.add(dx - 0.05, 0, D, 0.54, 0.2, 0.25, '#bab4a8');
    // La reja negra delante (deja libre la entrada)
    for (let x = 0.05; x < W; x += 0.16) if (x < dx - 0.05 || x > dx + 0.5) b.add(x, 0, D + 0.32, 0.03, 0.42, 0.03, '#1a1a1a', { noLine: true });
    // Cornisa, techo de pizarra y chimeneas
    b.add(-0.05, 0.2 + FH * n, -0.05, W + 0.1, 0.12, D + 0.1, WHITE);
    b.add(0.05, 0.32 + FH * n, 0.05, W - 0.1, 0.35, D - 0.1, '#4a4e58');
    for (const x of [0.15, W - 0.45]) {
      b.add(x, 0.67 + FH * n, D / 2 - 0.2, 0.3, 0.5, 0.4, BRICK);
      for (let k = 0; k < 2; k++) b.add(x + 0.04 + k * 0.13, 1.17 + FH * n, D / 2 - 0.08, 0.08, 0.14, 0.08, '#c87a4a');
    }
    return { blocks: b };
  },

  /** El trozo de la máquina diferencial de Babbage (1832): un armazón de bronce y acero con tres columnas de ruedas
   *  numeradas, sobre una mesa de caoba, con la manivela al costado. Babbage lo mostraba en su salón. */
  maquina_diferencial: (s) => {
    const W = s.w ?? 2, D = s.d ?? 1;
    const b = new Blocks();
    const BR = '#c8a050', BR_D = '#8a6a30', STEEL = '#8a8a92', WOOD = '#5a2a1a';
    b.add(0.1, 0, 0.1, W - 0.2, 0.55, D - 0.2, WOOD);
    b.add(0.05, 0.55, 0.05, W - 0.1, 0.08, D - 0.1, '#6a3a24');
    const cols = 3, gap = (W - 0.6) / (cols - 1);
    for (let c = 0; c < cols; c++) {
      const x = 0.3 + c * gap;
      b.add(x - 0.03, 0.63, D / 2 - 0.03, 0.06, 1.5, 0.06, STEEL);
      for (let k = 0; k < 6; k++) b.add(x - 0.17, 0.72 + k * 0.23, D / 2 - 0.17, 0.34, 0.12, 0.34, k % 2 ? BR_D : BR);
    }
    // El armazón: placas arriba y abajo y los postes de las esquinas
    for (const y of [0.63, 2.1]) b.add(0.1, y, 0.15, W - 0.2, 0.06, D - 0.3, BR);
    for (const x of [0.1, W - 0.16]) for (const z of [0.15, D - 0.21]) b.add(x, 0.63, z, 0.06, 1.5, 0.06, BR_D);
    // La manivela
    b.add(W - 0.08, 1.2, D / 2 - 0.03, 0.18, 0.06, 0.06, STEEL);
    b.add(W + 0.08, 1.0, D / 2 - 0.03, 0.06, 0.26, 0.06, STEEL);
    return { blocks: b };
  },

  /** Telar de Jacquard: el armazón de madera del tejedor, la tela a medio tejer y, arriba, la cabeza de Jacquard con la
   *  cadena de tarjetas perforadas que dicen qué hilo sube en cada pasada. Mira al sur. */
  telar_jacquard: (s) => {
    const W = s.w ?? 2, D = s.d ?? 1;
    const b = new Blocks();
    const WOOD = '#6a4a2a', DK = '#4a3020', CARD = '#efe4c8', CLOTH = s.color ?? '#8a2a4a';
    for (const x of [0.1, W - 0.2]) for (const z of [0.1, D - 0.2]) b.add(x, 0, z, 0.1, 2.0, 0.1, WOOD);
    for (const y of [0.9, 1.95]) b.add(0.1, y, 0.1, W - 0.2, 0.08, D - 0.2, DK);
    // La tela con su dibujo, y el banco
    b.add(0.25, 0.55, D - 0.25, W - 0.5, 0.35, 0.04, CLOTH, { noLine: true });
    for (let k = 0; k < 4; k++) b.add(0.35 + k * ((W - 0.8) / 3), 0.65, D - 0.22, 0.12, 0.12, 0.02, '#f0d070', { noLine: true });
    b.add(0.3, 0, D + 0.05, W - 0.6, 0.4, 0.25, DK);
    // Los hilos de la urdimbre
    for (let x = 0.3; x < W - 0.25; x += 0.12) b.add(x, 0.9, D / 2, 0.015, 1.05, 0.015, '#e8e0d0', { noLine: true });
    // La cabeza de Jacquard y la cadena de tarjetas que cuelga
    b.add(W / 2 - 0.4, 2.03, 0.15, 0.8, 0.35, D - 0.3, DK);
    for (let k = 0; k < 7; k++) b.add(W / 2 + 0.42, 2.3 - k * 0.14, 0.2, 0.04, 0.12, D - 0.4, k % 2 ? '#d8c8a0' : CARD, { noLine: true });
    for (let k = 0; k < 4; k++) b.add(W / 2 - 0.3 + k * 0.17, 2.38, 0.25, 0.14, 0.04, D - 0.5, CARD, { noLine: true });
    return { blocks: b };
  },

  /** Nave negra, como las de la Ilíada: un barco largo y bajo, de casco embreado, con la proa alta y dos ojos pintados
   *  para ver el camino, el mástil con la vela cuadrada y los remos. A lo largo, de oeste a este (la proa al este). */
  nave_negra: (s) => {
    const L = s.w ?? 4;
    const b = new Blocks();
    const HULL = '#1e1a18', RIM = '#8a2a1a', y0 = 0.3;
    b.add(0.3, y0, 0.15, L - 0.6, 0.4, 0.7, HULL);
    b.add(0.05, y0 + 0.15, 0.25, 0.3, 0.45, 0.5, HULL);
    b.add(L - 0.35, y0 + 0.15, 0.25, 0.35, 0.55, 0.5, HULL);
    b.add(L - 0.15, y0 + 0.55, 0.32, 0.2, 0.5, 0.36, HULL);
    for (const z of [0.1, 0.84]) b.add(0.3, y0 + 0.3, z, L - 0.6, 0.1, 0.06, RIM, { noLine: true });
    b.add(0.4, y0 + 0.4, 0.25, L - 0.8, 0.04, 0.5, '#4a3424', { noLine: true });
    // Los ojos de la proa
    for (const z of [0.2, 0.74]) { b.add(L - 0.3, y0 + 0.38, z, 0.14, 0.12, 0.06, '#f4f0e8', { noLine: true }); b.add(L - 0.25, y0 + 0.4, z + (z < 0.5 ? -0.01 : 0.01), 0.06, 0.08, 0.06, '#1a1a1a', { noLine: true }); }
    // Remos a los dos lados
    for (let x = 0.6; x < L - 0.6; x += 0.35) for (const [z, dz] of [[-0.35, 0.5], [0.85, 0.5]] as const) b.add(x, y0 + 0.15, z, 0.05, 0.04, dz, '#a8885a', { noLine: true });
    // Mástil y vela
    b.add(L / 2 - 0.06, y0 + 0.4, 0.44, 0.12, 2.1, 0.12, '#5a3a1a');
    b.add(L / 2 - 0.02, y0 + 1.1, 0.0, 0.06, 1.3, 1.0, s.color ?? '#e8dcc0', { noLine: true });
    b.add(L / 2 - 0.05, y0 + 2.4, -0.05, 0.1, 0.08, 1.1, '#5a3a1a');
    return { blocks: b };
  },

  /** Mégaron: la casa grande del noble, de piedra abajo y adobe encalado arriba, con un porche de dos columnas de
   *  madera, techo de tejas y humo del hogar que sale por el centro. Ahí se hace el banquete y canta el aedo. Mira al sur. */
  megaron: (s) => {
    const W = s.w ?? 4, D = s.d ?? 4;
    const b = new Blocks();
    const STONE = '#a89a84', WALL = '#ece2cc', WOOD = '#6a3a1a', ROOF = '#a8543a';
    b.add(0, 0, 0, W, 0.4, D, STONE);
    b.add(0.15, 0.4, 0.15, W - 0.3, 1.7, D - 1.15, WALL);
    // El porche con dos columnas, la puerta y una franja pintada
    for (const x of [0.6, W - 0.85]) { b.add(x, 0.4, D - 0.75, 0.25, 1.7, 0.25, WOOD); b.add(x - 0.05, 2.05, D - 0.8, 0.35, 0.1, 0.35, '#4a2a10'); }
    b.add(W / 2 - 0.4, 0.4, D - 1.0, 0.8, 1.25, 0.05, '#3a2414', { noLine: true });
    b.add(0.15, 1.75, D - 1.0, W - 0.3, 0.14, 0.05, '#8a2a1a', { noLine: true });
    for (let x = 0.3; x < W - 0.3; x += 0.5) b.add(x, 1.79, D - 0.99, 0.2, 0.06, 0.05, '#1e140e', { noLine: true });
    // El techo a dos aguas, bajo, con alero sobre el porche
    for (let k = 0; k < 4; k++) b.add(-0.1 + k * 0.2, 2.1 + k * 0.18, -0.1, W + 0.2 - k * 0.4, 0.2, D + 0.2, k % 2 ? '#98482e' : ROOF);
    // El hueco del humo y el humo
    b.add(W / 2 - 0.3, 2.82, D / 2 - 0.5, 0.6, 0.25, 0.6, '#5a4a3a');
    for (let k = 0; k < 3; k++) b.add(W / 2 - 0.15 + k * 0.08, 3.15 + k * 0.35, D / 2 - 0.35 - k * 0.1, 0.3 - k * 0.05, 0.28, 0.3 - k * 0.05, '#c8c0b8', { noLine: true });
    return { blocks: b };
  },

  /** Templo geométrico: un templo chico de los primeros, una sala con su pórtico de columnas de madera sobre bases de
   *  piedra, el techo de tejas y, adentro, la luz del altar. Mira al sur. */
  templo_geometrico: (s) => {
    const W = s.w ?? 3, D = s.d ?? 4;
    const b = new Blocks();
    const STONE = '#c8bca4', WALL = '#e0d4b8', WOOD = '#7a4a24';
    b.add(-0.1, 0, -0.1, W + 0.2, 0.25, D + 0.2, '#a89a84');
    b.add(0, 0.25, 0, W, 0.2, D, STONE);
    b.add(0.3, 0.45, 0.3, W - 0.6, 1.6, D - 1.3, WALL);
    for (let x = 0.25; x < W; x += (W - 0.5) / 3) { b.add(x - 0.08, 0.45, D - 0.45, 0.28, 0.12, 0.28, STONE); b.add(x, 0.57, D - 0.38, 0.14, 1.5, 0.14, WOOD); }
    b.add(W / 2 - 0.35, 0.45, D - 1.0, 0.7, 1.1, 0.05, '#3a2414', { noLine: true });
    b.add(W / 2 - 0.12, 0.65, D - 0.98, 0.24, 0.25, 0.05, '#ffd86a', { noLine: true, glow: true });
    b.add(-0.05, 2.05, -0.05, W + 0.1, 0.15, D + 0.1, WOOD);
    for (let k = 0; k < 4; k++) b.add(0.1 + k * (W / 9), 2.2 + k * 0.17, -0.05, W - 0.2 - k * (W / 4.5), 0.17, D + 0.1, k % 2 ? '#98482e' : '#a8543a');
    return { blocks: b };
  },

  /** Casa jonia: piedra abajo, adobe encalado arriba, techo plano de tierra con un borde, una puerta de madera y un
   *  patiecito con una tinaja. Mira al sur. */
  casa_jonia: (s) => {
    const W = s.w ?? 2, D = s.d ?? 2;
    const b = new Blocks();
    const WALL = s.color ?? ['#ece2cc', '#e4d6b8', '#f0e8d4', '#dccaa8'][(s.x * 2 + s.z) % 4];
    b.add(0, 0, 0, W, 0.45, D, '#9a8c78');
    b.add(0.05, 0.45, 0.05, W - 0.1, 1.05, D - 0.1, WALL);
    b.add(0, 1.5, 0, W, 0.14, D, '#8a6a4a');
    b.add(0, 1.64, 0, W, 0.1, 0.1, WALL); b.add(0, 1.64, D - 0.1, W, 0.1, 0.1, WALL);
    b.add(0.3, 0, D - 0.04, 0.5, 1.05, 0.06, '#5a3a1a', { noLine: true });
    b.add(W - 0.7, 0.85, D - 0.04, 0.35, 0.3, 0.06, '#2a2018', { noLine: true });
    // Las vigas que asoman
    for (let x = 0.2; x < W; x += 0.45) b.add(x, 1.35, D - 0.05, 0.1, 0.1, 0.15, '#5a3a1a', { noLine: true });
    return { blocks: b };
  },

  /** El alfar: el horno de barro del alfarero, redondo, con la boca encendida, y al lado las ánforas y las copas
   *  pintadas con franjas y meandros, secándose al sol. */
  alfar: () => {
    const b = new Blocks();
    const CLAY = '#c8703a', BLK = '#1e140e';
    b.add(0.15, 0, 0.15, 0.9, 0.9, 0.9, '#a86a42');
    b.add(0.3, 0.9, 0.3, 0.6, 0.3, 0.6, '#a86a42');
    b.add(0.45, 1.2, 0.45, 0.3, 0.3, 0.3, '#8a5a3a');
    b.add(0.45, 0.1, 1.04, 0.3, 0.35, 0.04, '#ff9a3a', { noLine: true, glow: true });
    for (const [x, z, h] of [[1.3, 0.2, 0.7], [1.6, 0.6, 0.55], [1.3, 0.95, 0.65], [1.7, 1.0, 0.4]] as const) {
      b.add(x, 0, z, 0.25, h, 0.25, CLAY);
      b.add(x - 0.01, h * 0.55, z - 0.01, 0.27, 0.06, 0.27, BLK, { noLine: true });
      b.add(x + 0.07, h, z + 0.07, 0.11, 0.1, 0.11, CLAY);
    }
    return { blocks: b };
  },

  /** La piedra del maestro: una roca grande en lo alto, con un asiento tallado y un escalón. La leyenda de Quíos dice
   *  que Homero se sentaba ahí a enseñar a cantar a sus alumnos. */
  piedra_maestro: () => {
    const b = new Blocks();
    const R = '#9a9284', R2 = '#8a8274';
    b.add(0.1, 0, 0.1, 1.8, 0.6, 1.8, R);
    b.add(0.3, 0.6, 0.2, 1.4, 0.7, 0.9, R2);
    b.add(0.6, 0.6, 1.1, 0.8, 0.25, 0.5, '#aaa294');
    b.add(0.45, 1.3, 0.25, 1.1, 0.35, 0.3, R);
    for (const [x, z] of [[0.2, 1.5], [1.6, 1.4], [1.7, 0.3]]) b.add(x, 0.6, z, 0.2, 0.15, 0.2, '#6a8a3a', { noLine: true });
    return { blocks: b };
  },

  /** El Museo en obra (Alejandría, hacia 300 a. C.): la casa de las Musas que manda construir Ptolomeo, sobre un podio
   *  de piedra. A la izquierda ya hay columnas con su arquitrabe y un muro; a la derecha faltan tambores, hay andamios
   *  de madera y una grúa de dos patas con un bloque colgando. Mira al sur. */
  museo_obra: (s) => {
    const W = s.w ?? 6, D = s.d ?? 4;
    const b = new Blocks();
    const M = '#f2ece0', M_D = '#d8ccb4', WOOD = '#8a6a3a', ROPE = '#5a4a3a';
    b.add(0, 0, 0, W, 0.3, D, M_D);
    for (let k = 0; k < 3; k++) b.add(1 + k * 0.1, 0, D + k * 0.0, W - 2 - k * 0.2, 0.3 - k * 0.1, 0.01 + 0.25 * (k + 1), k % 2 ? M_D : M);
    // El muro del fondo: alto a la izquierda, a medio hacer a la derecha
    b.add(0.2, 0.3, 0.2, W / 2, 2.2, 0.5, M);
    for (let x = W / 2 + 0.2; x < W - 0.2; x += 0.6) b.add(x, 0.3, 0.2, 0.55, 0.4 + ((x * 7) % 3) * 0.3, 0.5, M);
    // Las columnas del frente: completas a la izquierda, a medio levantar a la derecha
    const n = Math.floor(W);
    for (let i = 0; i < n; i++) {
      const x = 0.5 + i, alto = i < n / 2 ? 2.2 : [1.3, 0.8, 0.35][(i - Math.ceil(n / 2)) % 3] ?? 0.35;
      b.add(x - 0.22, 0.3, D - 0.7, 0.44, 0.1, 0.44, M_D);
      for (let y = 0.4; y < 0.3 + alto; y += 0.45) b.add(x - 0.16, y, D - 0.64, 0.32, Math.min(0.43, 0.3 + alto - y), 0.32, (y * 10) % 2 < 1 ? M : '#ece4d4');
      if (i < n / 2) b.add(x - 0.25, 2.5, D - 0.73, 0.5, 0.12, 0.5, M_D);
    }
    b.add(0.2, 2.62, D - 0.75, n / 2, 0.25, 0.55, M);
    // Andamios de madera a la derecha
    for (const x of [W / 2 + 0.4, W - 0.4]) for (const z of [D - 1.3, D - 0.15]) b.add(x, 0.3, z, 0.08, 2.4, 0.08, WOOD);
    for (const y of [1.1, 1.9]) for (const z of [D - 1.35, D - 0.45]) b.add(W / 2 + 0.35, y, z, W / 2 - 0.65, 0.06, 0.3, '#a8885a');
    // La grúa: dos patas de madera que se juntan arriba, la cuerda y un bloque colgando
    const gx = W - 1.2, gz = 0.9;
    for (let k = 0; k < 8; k++) { b.add(gx - 0.6 + k * 0.075, 0.3 + k * 0.42, gz, 0.1, 0.44, 0.1, WOOD); b.add(gx + 0.6 - k * 0.075, 0.3 + k * 0.42, gz, 0.1, 0.44, 0.1, WOOD); }
    b.add(gx - 0.05, 3.6, gz - 0.05, 0.2, 0.15, 0.2, '#6a4a2a');
    b.add(gx + 0.03, 1.5, gz + 0.03, 0.04, 2.1, 0.04, ROPE, { noLine: true });
    b.add(gx - 0.25, 1.1, gz - 0.2, 0.6, 0.4, 0.45, '#e8dcc0');
    return { blocks: b };
  },

  /** El tablero de arena de Euclides: una mesa baja de madera con arena fina, donde se dibuja con una varita. Tiene
   *  dibujada la primera proposición de los Elementos: dos círculos que se cortan y el triángulo de lados iguales. */
  tablero_arena: (s) => {
    const W = s.w ?? 2, D = s.d ?? 1;
    const b = new Blocks();
    const WOOD = '#7a5a32', SAND = '#ecd8a8', INK = '#4a3420';
    for (const [x, z] of [[0.15, 0.15], [W - 0.25, 0.15], [0.15, D - 0.25], [W - 0.25, D - 0.25]]) b.add(x, 0, z, 0.1, 0.55, 0.1, WOOD);
    b.add(0.05, 0.55, 0.05, W - 0.1, 0.1, D - 0.1, WOOD);
    b.add(0.12, 0.65, 0.12, W - 0.24, 0.03, D - 0.24, SAND, { noLine: true });
    // Dos círculos de radio AB, con centro en A y en B, y el triángulo ABC
    const cy = 0.69, mz = D / 2, A = W / 2 - 0.28, B = W / 2 + 0.28, r = 0.56 * 0.62;
    for (const c of [A, B]) for (let k = 0; k < 22; k++) { const t = (k / 22) * Math.PI * 2, x = c + Math.cos(t) * r, z = mz + Math.sin(t) * r * 0.9; if (z > 0.14 && z < D - 0.16 && x > 0.14 && x < W - 0.16) b.add(x - 0.02, cy, z - 0.02, 0.04, 0.01, 0.04, INK, { noLine: true }); }
    const C = [W / 2, mz - 0.3];
    for (const [p, q] of [[[A, mz], [B, mz]], [[A, mz], C], [[B, mz], C]] as number[][][]) for (let k = 0; k <= 8; k++) b.add(p[0] + ((q[0] - p[0]) * k) / 8 - 0.02, cy, p[1] + ((q[1] - p[1]) * k) / 8 - 0.02, 0.04, 0.012, 0.04, '#c88a10', { noLine: true });
    // La varita apoyada en el borde
    b.add(W - 0.5, 0.66, D - 0.18, 0.4, 0.03, 0.03, '#5a3a1a', { noLine: true });
    return { blocks: b };
  },

  /** Estacas del agrimensor: un solar todavía vacío de la ciudad nueva, marcado con estacas y cuerdas tensas en
   *  cuadrícula, como las calles derechas que se trazan. */
  estacas: (s) => {
    const W = s.w ?? 3, D = s.d ?? 3;
    const b = new Blocks();
    const WOOD = '#7a5a32', ROPE = '#d8c8a0';
    for (let x = 0.2; x <= W - 0.1; x += (W - 0.4) / 2) for (let z = 0.2; z <= D - 0.1; z += (D - 0.4) / 2) { b.add(x - 0.05, 0, z - 0.05, 0.1, 0.45, 0.1, WOOD); b.add(x - 0.06, 0.45, z - 0.06, 0.12, 0.04, 0.12, '#c84a3a', { noLine: true }); }
    for (let z = 0.2; z <= D - 0.1; z += (D - 0.4) / 2) b.add(0.2, 0.32, z - 0.01, W - 0.4, 0.02, 0.02, ROPE, { noLine: true });
    for (let x = 0.2; x <= W - 0.1; x += (W - 0.4) / 2) b.add(x - 0.01, 0.32, 0.2, 0.02, 0.02, D - 0.4, ROPE, { noLine: true });
    // Una pila de ladrillos de adobe esperando
    b.add(W - 0.9, 0, D - 0.75, 0.6, 0.3, 0.4, '#b88a5a');
    return { blocks: b };
  },

  /** Pila de bloques: sillares de caliza recién cortados, apilados para las obras del Museo y el palacio. */
  pila_bloques: (s) => {
    const W = s.w ?? 2, D = s.d ?? 1;
    const b = new Blocks();
    const L = ['#e8dcc0', '#dcd0b4', '#f0e6cc'];
    for (let x = 0.1; x < W - 0.5; x += 0.62) b.add(x, 0, 0.15, 0.58, 0.4, D - 0.3, L[Math.round(x * 3) % 3]);
    for (let x = 0.35; x < W - 0.8; x += 0.62) b.add(x, 0.4, 0.2, 0.58, 0.4, D - 0.4, L[Math.round(x * 5) % 3]);
    return { blocks: b };
  },

  /** El plátano de Cos: un árbol enorme, de tronco grueso y manchado y copa ancha, con un banco de piedra alrededor.
   *  La tradición dice que Hipócrates enseñaba bajo un plátano (el que hoy se visita es de muchos siglos después). */
  platano_cos: (s) => {
    const W = s.w ?? 4, D = s.d ?? 3, cx = W / 2, cz = D / 2;
    const b = new Blocks();
    const BARK = ['#a89878', '#c8bc9c', '#8a7a5c'], LEAF = ['#5a9a3e', '#6aaa48', '#4a8a36'];
    // El banco de piedra, en cuadro, y la tierra
    b.add(0.15, 0, 0.15, W - 0.3, 0.12, D - 0.3, '#9a8a62', { noLine: true });
    for (const z of [0.05, D - 0.4]) b.add(0.05, 0, z, W - 0.1, 0.42, 0.35, '#dcd2bc');
    for (const x of [0.05, W - 0.4]) b.add(x, 0, 0.4, 0.35, 0.42, D - 0.8, '#d0c6ae');
    // El tronco, manchado, con raíces y tres ramas
    for (let k = 0; k < 7; k++) { const r = 0.55 - k * 0.035; b.add(cx - r + Math.sin(k) * 0.05, 0.1 + k * 0.35, cz - r, r * 2, 0.36, r * 2, BARK[k % 3]); }
    for (const [dx, dz] of [[-0.8, 0], [0.55, 0.1], [0, 0.5]]) b.add(cx + dx, 0.1, cz + dz - 0.12, 0.35, 0.25, 0.3, BARK[0]);
    for (const [dx, dz] of [[-1, -0.3], [1, 0.2], [0.1, -0.8]]) for (let k = 0; k < 4; k++) b.add(cx + dx * k * 0.3 - 0.14, 2.4 + k * 0.26, cz + dz * k * 0.3 - 0.14, 0.3, 0.3, 0.3, BARK[k % 3]);
    // La copa: racimos de hojas en tres alturas, con huecos
    const copa: [number, number, number, number][] = [[0, 3.6, 0, 1.25], [-1.3, 3.2, -0.2, 0.95], [1.3, 3.25, 0.15, 0.95], [0.2, 3.15, -1.1, 0.85], [-0.2, 3.1, 1.05, 0.85], [-0.8, 4.2, 0.2, 0.8], [0.85, 4.25, -0.2, 0.8], [0, 4.75, 0, 0.7]];
    copa.forEach(([x, y, z, r], i) => { b.add(cx + x - r, y, cz + z - r * 0.85, r * 2, r * 0.75, r * 1.7, LEAF[i % 3]); b.add(cx + x - r * 0.75, y + r * 0.75, cz + z - r * 0.6, r * 1.5, r * 0.35, r * 1.2, LEAF[(i + 1) % 3], { noLine: true }); });
    return { blocks: b };
  },

  /** Iatreion: la casa del médico griego, donde atiende. Una sala encalada con un porche ancho de columnas de madera,
   *  estantes con frascos y vendas a la vista y una puerta grande para que entre la luz. Mira al sur. */
  iatreion: (s) => {
    const W = s.w ?? 6, D = s.d ?? 3;
    const b = new Blocks();
    const WALL = '#f2ead8', STONE = '#a89a84', WOOD = '#7a4a24', ROOF = '#b8603e';
    b.add(0, 0, 0, W, 0.3, D, STONE);
    b.add(0.1, 0.3, 0.1, W - 0.2, 1.75, D - 1.1, WALL);
    b.add(0.1, 0.3, D - 1.02, W - 0.2, 0.35, 0.05, '#c8503e', { noLine: true });
    // La puerta ancha con luz adentro, y dos ventanas
    b.add(W / 2 - 0.55, 0.3, D - 1.02, 1.1, 1.45, 0.06, '#3a2414', { noLine: true });
    b.add(W / 2 - 0.4, 0.35, D - 0.99, 0.8, 1.25, 0.05, '#ffdc98', { noLine: true, glow: true });
    // Los estantes con frascos, a los dos lados
    for (const x0 of [0.4, W - 1.7]) for (const y of [0.85, 1.35]) {
      b.add(x0, y, D - 1.0, 1.3, 0.06, 0.28, WOOD);
      for (let k = 0; k < 4; k++) b.add(x0 + 0.08 + k * 0.31, y + 0.06, D - 0.95, 0.16, 0.16 + (k % 3) * 0.05, 0.16, ['#c8703a', '#e8dcc0', '#3a6a4a', '#8a3a2a'][(k + Math.round(y * 2)) % 4]);
    }
    // El porche: columnas de madera, viga y techo de tejas
    for (let x = 0.15; x < W; x += (W - 0.5) / 4) { b.add(x - 0.05, 0.3, D - 0.3, 0.3, 0.12, 0.28, STONE); b.add(x, 0.42, D - 0.26, 0.2, 1.63, 0.2, WOOD); }
    b.add(0, 2.05, 0, W, 0.14, D, WOOD);
    for (let k = 0; k < 4; k++) b.add(-0.1, 2.19 + k * 0.17, -0.1 + k * 0.32, W + 0.2, 0.18, D + 0.2 - k * 0.64, k % 2 ? '#a85436' : ROOF);
    // El cartel: una ventosa de bronce colgada, el emblema del médico
    b.add(W / 2 - 0.14, 1.72, D - 0.12, 0.28, 0.24, 0.1, '#d8a040', { noLine: true }); b.add(W / 2 - 0.06, 1.94, D - 0.1, 0.12, 0.12, 0.06, '#a87828', { noLine: true });
    return { blocks: b };
  },

  /** El banco de Hipócrates: una mesa larga de madera con un torno en cada punta y correas, para estirar un miembro
   *  y volver a poner en su sitio un hueso roto o salido. */
  banco_hipocrates: (s) => {
    const W = s.w ?? 2, D = s.d ?? 1;
    const b = new Blocks();
    const WOOD = '#9a6a3a', DK = '#5a3a1e', ROPE = '#e8dcb8';
    for (const x of [0.3, W - 0.42]) for (const z of [0.22, D - 0.34]) b.add(x, 0, z, 0.12, 0.55, 0.12, DK);
    b.add(0.2, 0.55, 0.18, W - 0.4, 0.12, D - 0.36, WOOD);
    // Un torno en cada punta, con sus palancas en cruz
    for (const x of [0.04, W - 0.2]) {
      for (const z of [0.12, D - 0.22]) b.add(x, 0.3, z, 0.16, 0.62, 0.1, DK);
      b.add(x + 0.02, 0.72, 0.05, 0.12, 0.12, D - 0.1, '#7a5230');
      b.add(x + 0.05, 0.5, D - 0.06, 0.06, 0.56, 0.05, DK); b.add(x - 0.18, 0.75, D - 0.06, 0.52, 0.06, 0.05, DK);
    }
    // Las correas y una almohadilla en el medio
    for (const x of [0.2, W - 0.7]) b.add(x, 0.68, D / 2 - 0.03, 0.5, 0.03, 0.06, ROPE, { noLine: true });
    b.add(W / 2 - 0.3, 0.67, 0.26, 0.6, 0.1, D - 0.52, '#d8cdb0');
    return { blocks: b };
  },

  /** El lecho del enfermo: una cama griega (una klinê) al aire libre, con una manta, un taburete y las tablillas de
   *  cera donde el médico anota el caso día por día. */
  lecho_enfermo: (s) => {
    const W = s.w ?? 2, D = s.d ?? 1;
    const b = new Blocks();
    const WOOD = '#8a5a30', C = s.color ?? '#c8503e';
    for (const x of [0.1, W - 0.62]) for (const z of [0.12, D - 0.24]) b.add(x, 0, z, 0.12, 0.4, 0.12, WOOD);
    b.add(0.08, 0.4, 0.1, W - 0.58, 0.1, D - 0.2, WOOD);
    b.add(0.12, 0.5, 0.14, W - 0.66, 0.12, D - 0.28, '#f0e8d8');
    b.add(0.55, 0.6, 0.12, W - 1.1, 0.08, D - 0.24, C); b.add(0.75, 0.68, 0.12, 0.1, 0.02, D - 0.24, '#f4d8a0', { noLine: true });
    b.add(0.14, 0.6, 0.22, 0.32, 0.14, D - 0.44, '#fffaf0');
    // El taburete con las tablillas de cera
    b.add(W - 0.38, 0, D - 0.5, 0.32, 0.38, 0.32, WOOD);
    b.add(W - 0.36, 0.38, D - 0.48, 0.28, 0.04, 0.28, '#5a3a1e'); b.add(W - 0.33, 0.42, D - 0.45, 0.22, 0.02, 0.22, '#d8a850', { noLine: true });
    for (let k = 0; k < 3; k++) b.add(W - 0.31, 0.44, D - 0.42 + k * 0.06, 0.16, 0.01, 0.02, '#5a3a1e', { noLine: true });
    return { blocks: b };
  },

  /** Altar de Asclepio: un altar de mármol con el fuego encendido y, detrás, el bastón del dios con una sola serpiente
   *  enroscada, y placas con partes del cuerpo que dejaban los que se curaban. Mira al sur. */
  altar_asclepio: (s) => {
    const W = s.w ?? 2, D = s.d ?? 1;
    const b = new Blocks();
    const M = '#f0eadc', M_D = '#d4cab4', SN = '#4a8a4a';
    b.add(0, 0, 0, W, 0.15, D, M_D); b.add(0.1, 0.15, 0.1, W - 0.2, 0.12, D - 0.2, M);
    b.add(0.15, 0.27, 0.35, 0.95, 0.6, D - 0.5, M); b.add(0.1, 0.87, 0.3, 1.05, 0.1, D - 0.4, M_D);
    for (const [x, h] of [[0.4, 0.3], [0.6, 0.45], [0.78, 0.25]]) b.add(x, 0.97, D / 2, 0.16, h, 0.16, h > 0.4 ? '#ffd86a' : '#ff8a3a', { noLine: true, glow: true });
    // El bastón y la serpiente que lo rodea
    const px = W - 0.45, pz = 0.4;
    b.add(px - 0.05, 0.27, pz - 0.05, 0.1, 2.1, 0.1, '#7a5230'); b.add(px - 0.09, 2.3, pz - 0.09, 0.18, 0.16, 0.18, '#7a5230');
    for (let k = 0; k < 26; k++) { const a = k * 0.62; b.add(px + Math.cos(a) * 0.15 - 0.05, 0.4 + k * 0.065, pz + Math.sin(a) * 0.15 - 0.05, 0.11, 0.09, 0.11, k % 4 ? SN : '#8ac070', { noLine: true }); }
    b.add(px + 0.05, 2.08, pz + 0.05, 0.2, 0.12, 0.16, SN); b.add(px + 0.2, 2.14, pz + 0.18, 0.04, 0.04, 0.03, '#ffd23d', { noLine: true, glow: true });
    // Las ofrendas de barro: una mano, un pie, una oreja
    for (let k = 0; k < 3; k++) { b.add(0.25 + k * 0.28, 0.42, D - 0.16, 0.2, 0.28, 0.03, '#c8885a', { noLine: true }); b.add(0.3 + k * 0.28, 0.48, D - 0.13, 0.1, 0.14, 0.03, '#f0d0a8', { noLine: true }); }
    return { blocks: b };
  },

  /** Jardín de hierbas del médico: canteros con piedras alrededor y matas de tomillo, menta, salvia y manzanilla. */
  jardin_hierbas: (s) => {
    const W = s.w ?? 3, D = s.d ?? 2;
    const b = new Blocks();
    b.add(0.05, 0, 0.05, W - 0.1, 0.12, D - 0.1, '#6a4e34');
    for (const z of [0, D - 0.14]) b.add(0, 0, z, W, 0.2, 0.14, '#b8ac94');
    for (const x of [0, W - 0.14]) b.add(x, 0, 0.14, 0.14, 0.2, D - 0.28, '#aca088');
    const H = ['#7aa05a', '#4a9a4a', '#9aae8a', '#6aaa3a'], F = ['#c89ae0', '', '#7a8ae0', '#fff4c0'];
    let i = 0;
    for (let z = 0.3; z < D - 0.35; z += 0.42) for (let x = 0.28; x < W - 0.35; x += 0.4) {
      const k = Math.floor(z / 0.42) % 4, h = 0.22 + (i++ % 3) * 0.06;
      b.add(x, 0.12, z, 0.26, h, 0.24, H[k], { noLine: true });
      if (F[k]) for (const d of [0.03, 0.15]) b.add(x + d, 0.12 + h, z + 0.06 + d / 3, 0.07, 0.07, 0.07, F[k], { noLine: true });
    }
    return { blocks: b };
  },

  /** Templo dórico: escalones, columnas todo alrededor, la sala adentro, friso de color y frontón a los dos lados
   *  (el Hefesteo del ágora). Mira al sur. */
  templo_dorico: (s) => {
    const b = new Blocks();
    temploDorico(b, 0, 0, 0, s.w ?? 5, s.d ?? 4, 2.1);
    return { blocks: b };
  },

  /** La Acrópolis: la roca, cortada a pico, con la muralla, la subida de los Propíleos al oeste, el Partenón arriba y
   *  la Atenea de bronce con su lanza. No se sube: se ve desde toda la ciudad. */
  acropolis: (s) => {
    const W = s.w ?? 18, D = s.d ?? 7;
    const b = new Blocks();
    const R = ['#b0a48c', '#a4967c', '#bcb098'], M = '#f4eee0';
    // La roca, en escalones desparejos
    for (let k = 0; k < 5; k++) {
      const m = k * 0.22;
      for (let x = 0; x < W - m * 2; x += 1.5) { const w = Math.min(1.5, W - m * 2 - x), j = ((x * 7 + k * 5) % 4) * 0.09; b.add(m + x, k * 0.5, m * 0.6 + j, w, 0.5, D - m * 1.2 - j * 2, R[(Math.floor(x) + k) % 3]); }
    }
    const top = 2.5;
    // La muralla del borde
    for (const z of [0.7, D - 1]) b.add(1.1, top, z, W - 2.2, 0.35, 0.25, '#d8ccb0');
    b.add(W - 1.35, top, 0.7, 0.25, 0.35, D - 1.4, '#d8ccb0');
    // La rampa y los Propíleos, al oeste
    for (let k = 0; k < 7; k++) b.add(0.15 + k * 0.3, 0, D / 2 - 0.7, 0.32, 0.4 + k * 0.36, 1.4, k % 2 ? '#e0d6c0' : '#d4c8b0');
    for (let i = 0; i < 4; i++) b.add(2.4, top, D / 2 - 0.95 + i * 0.58, 0.22, 1.2, 0.22, M);
    b.add(2.2, top + 1.2, D / 2 - 1.15, 1, 0.22, 2.4, '#e4dac4'); b.add(2.3, top + 1.42, D / 2 - 0.85, 0.8, 0.22, 1.8, M);
    // La Atenea de bronce
    const ax = 5.2, az = D / 2 - 0.9;
    b.add(ax - 0.3, top, az - 0.3, 0.6, 0.35, 0.6, '#d8ccb0'); b.add(ax - 0.18, top + 0.35, az - 0.15, 0.36, 0.95, 0.3, '#b88a3a'); b.add(ax - 0.11, top + 1.3, az - 0.11, 0.22, 0.24, 0.22, '#c89a48');
    b.add(ax - 0.05, top + 1.54, az - 0.13, 0.1, 0.16, 0.28, '#e0b050'); b.add(ax + 0.28, top + 0.35, az, 0.06, 1.65, 0.06, '#8a6428'); b.add(ax - 0.36, top + 0.5, az + 0.05, 0.2, 0.42, 0.34, '#d8a848');
    // El Partenón
    temploDorico(b, 7.6, top, 1.7, W - 9.6, D - 3, 1.7);
    return { blocks: b };
  },

  /** Estoa: un pórtico largo y techado, abierto al sur, con una fila de columnas y la pared del fondo pintada. Es donde
   *  la gente se junta a la sombra a conversar. */
  estoa: (s) => {
    const W = s.w ?? 10, D = s.d ?? 2;
    const b = new Blocks();
    const M = '#efe6d2', M_D = '#d6cab0';
    b.add(0, 0, 0, W, 0.2, D, M_D);
    b.add(0.1, 0.2, 0.1, W - 0.2, 1.8, 0.25, M);
    for (const x of [0.1, W - 0.35]) b.add(x, 0.2, 0.1, 0.25, 1.8, D - 0.5, M);
    // La pared pintada: escudos y figuras sobre una franja roja
    b.add(0.35, 0.95, 0.35, W - 0.7, 0.75, 0.04, '#9a3a2a', { noLine: true });
    for (let x = 0.7; x < W - 0.8; x += 0.8) { const k = Math.round(x / 0.8) % 4; b.add(x, 1.05, 0.38, 0.4, 0.5, 0.04, ['#e8c060', '#f0e4cc', '#3a5a8a', '#d8884a'][k], { noLine: true }); b.add(x + 0.12, 1.2, 0.41, 0.16, 0.2, 0.03, '#2a2018', { noLine: true }); }
    // El banco del fondo, las columnas y el techo
    b.add(0.4, 0.2, 0.4, W - 0.8, 0.28, 0.32, '#e0d6be');
    const n = Math.round(W);
    for (let i = 0; i < n; i++) { const x = 0.25 + (i * (W - 0.5)) / (n - 1); b.add(x - 0.12, 0.2, D - 0.36, 0.24, 1.7, 0.24, M); b.add(x - 0.17, 1.9, D - 0.41, 0.34, 0.1, 0.34, M_D); }
    b.add(0, 2.0, 0, W, 0.18, D, M_D);
    for (let k = 0; k < 3; k++) b.add(-0.1, 2.18 + k * 0.15, -0.1 + k * 0.28, W + 0.2, 0.16, D + 0.2 - k * 0.56, k % 2 ? '#a85436' : '#b8603e');
    return { blocks: b };
  },

  /** El Tolo: el edificio redondo del ágora donde comían, por turnos, los cincuenta encargados de la ciudad. */
  tolo: (s) => {
    const W = s.w ?? 3, c = W / 2, R = c - 0.1;
    const b = new Blocks();
    const disco = (r: number, y: number, h: number, col: string, noLine = false) => { for (let z = -r; z < r - 0.01; z += 0.25) { const u = Math.sqrt(Math.max(0, r * r - (z + 0.125) ** 2)); b.add(c - u, y, c + z, u * 2, h, 0.25, col, { noLine }); } };
    disco(R, 0, 0.2, '#d6cab0'); disco(R - 0.12, 0.2, 1.5, '#f0e8d6', true); disco(R, 1.7, 0.15, '#c8503e', true);
    for (let k = 0; k < 6; k++) disco(R + 0.05 - k * 0.22, 1.85 + k * 0.16, 0.17, k % 2 ? '#a85436' : '#b8603e', true);
    b.add(c - 0.35, 0.2, W - 0.24, 0.7, 1.2, 0.1, '#5a3a1e', { noLine: true });
    return { blocks: b };
  },

  /** La zapatería de Simón, al borde del ágora: una casita con el frente abierto, un mostrador con sandalias, cueros
   *  colgados y las copas para los que pasan a conversar. Mira al sur. */
  zapateria: (s) => {
    const W = s.w ?? 3, D = s.d ?? 2;
    const b = new Blocks();
    const WALL = '#e8d8b8', WOOD = '#7a4a24';
    b.add(0, 0, 0, W, 0.35, D - 0.5, '#a89a84'); b.add(0.05, 0.35, 0.05, W - 0.1, 1.35, D - 0.75, WALL);
    b.add(0.5, 0.35, D - 0.72, W - 1, 1.1, 0.05, '#3a2414', { noLine: true });
    for (let k = 0; k < 4; k++) b.add(0.6 + k * 0.5, 0.85, D - 0.68, 0.32, 0.5, 0.04, ['#a8683a', '#8a4a2a', '#c8905a', '#6a3a22'][k], { noLine: true });
    b.add(-0.05, 1.7, -0.05, W + 0.1, 0.16, D - 0.4, '#8a6a4a');
    for (const x of [0.1, W - 0.2]) b.add(x, 0, D - 0.12, 0.1, 1.45, 0.1, WOOD);
    for (let x = 0; x < W; x += 0.3) b.add(x, 1.45, D - 0.55, 0.3, 0.07, 0.6, Math.round(x / 0.3) % 2 ? '#f4ecd8' : '#8aa048', { noLine: true });
    // El mostrador: pares de sandalias y una copa negra
    b.add(0.3, 0, D - 0.45, W - 0.6, 0.5, 0.35, WOOD);
    for (let k = 0; k < 4; k++) for (const d of [0, 0.13]) b.add(0.42 + k * 0.45 + d, 0.5, D - 0.4, 0.1, 0.06, 0.24, k % 2 ? '#c8905a' : '#8a4a2a', { noLine: true });
    b.add(W - 0.55, 0.5, D - 0.34, 0.16, 0.14, 0.16, '#1e1814');
    return { blocks: b };
  },

  /** Olivo viejo: tronco retorcido y partido, copa redonda de un verde plateado y aceitunas. */
  olivo: (s) => {
    const b = new Blocks();
    const k = (s.x * 3 + s.z) % 3, L = ['#8a9a68', '#98a878', '#7a8a5a'];
    b.add(0.32, 0, 0.36, 0.2, 0.7, 0.24, '#7a6a52'); b.add(0.5, 0, 0.42, 0.18, 0.55, 0.2, '#6a5a44'); b.add(0.4, 0.6, 0.38, 0.22, 0.5, 0.22, '#7a6a52');
    for (const [x, y, z, r] of [[0.5, 1.0, 0.5, 0.46], [0.24, 1.15, 0.4, 0.3], [0.76, 1.2, 0.58, 0.32], [0.5, 1.45, 0.45, 0.34]]) b.add(x - r, y, z - r, r * 2, r * 1.1, r * 2, L[(Math.round(x * 10) + k) % 3], { noLine: true });
    for (const [x, y, z] of [[0.1, 1.2, 0.9], [0.8, 1.15, 0.95], [0.95, 1.4, 0.7]]) b.add(x, y, z, 0.07, 0.09, 0.07, '#3a3048', { noLine: true });
    return { blocks: b };
  },

  /** La tribuna de la Pnyx: el cubo de roca tallado, con sus escalones, desde donde hablaba cualquier ciudadano. */
  tribuna_pnyx: (s) => {
    const W = s.w ?? 3, D = s.d ?? 2;
    const b = new Blocks();
    const R = '#cabfa6', R_D = '#b4a88e';
    b.add(0, 0, 0, W, 0.2, D, R_D); b.add(0.15, 0.2, 0.1, W - 0.3, 0.2, D - 0.45, R);
    b.add(W / 2 - 0.75, 0.4, 0.15, 1.5, 0.75, D - 0.95, R); b.add(W / 2 - 0.85, 1.15, 0.1, 1.7, 0.1, D - 0.85, R_D);
    for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) b.add(W / 2 + sx * (0.95 + k * 0.2) - 0.12, 0.4, 0.2, 0.24, 0.6 - k * 0.2, 0.7, k % 2 ? R_D : R);
    return { blocks: b };
  },

  /** Los bancos del diálogo: dos bancos de piedra frente a frente y, en el medio, una mesita con trozos de cerámica
   *  escritos (ostraca), donde se anota lo que cada uno va diciendo. */
  bancos_dialogo: (s) => {
    const W = s.w ?? 2, D = s.d ?? 1;
    const b = new Blocks();
    for (const x of [0.05, W - 0.5]) { b.add(x, 0.3, 0.05, 0.45, 0.12, D - 0.1, '#ece2cc'); for (const z of [0.12, D - 0.27]) b.add(x + 0.08, 0, z, 0.29, 0.3, 0.15, '#d0c4aa'); }
    b.add(W / 2 - 0.1, 0, D / 2 - 0.1, 0.2, 0.4, 0.2, '#7a4a24'); b.add(W / 2 - 0.32, 0.4, D / 2 - 0.32, 0.64, 0.07, 0.64, '#8a5a30');
    for (const [x, z, c] of [[-0.24, -0.2, '#c8703a'], [0.04, -0.12, '#b8623a'], [-0.16, 0.08, '#1e1814'], [0.1, 0.12, '#c8703a']] as const) { b.add(W / 2 + x, 0.47, D / 2 + z, 0.17, 0.03, 0.14, c, { noLine: true }); b.add(W / 2 + x + 0.03, 0.5, D / 2 + z + 0.05, 0.11, 0.01, 0.02, '#f4e8d0', { noLine: true }); }
    return { blocks: b };
  },

  /** Galería de arcos (los costados del patio): muro bajo de adobe con arcos que miran hacia `rot`. */
  arcada: (s) => {
    const L = s.d ?? 6;
    const b = new Blocks();
    b.add(0, 0, 0, 0.5, 2.6, L, ADOBE);
    b.add(0.5, 2.1, 0, 0.9, 0.5, L, ADOBE_L);
    for (let z = 0.4; z < L - 0.5; z += 1.5) {
      b.add(1.15, 0, z, 0.3, 2.1, 0.3, ADOBE_L);
      b.add(0.45, 0.4, z + 0.45, 0.06, 1.4, 0.6, TILE_BLUE, { noLine: true });
    }
    b.add(1.15, 0, L - 0.3, 0.3, 2.1, 0.3, ADOBE_L);
    b.add(0, 2.6, 0, 1.45, 0.2, L, TILE_BLUE);
    return { blocks: b };
  },

  /** Minarete en espiral (como el de Samarra): torre redonda que se achica, con la rampa que la rodea. */
  minarete: (s) => {
    const v = new Vox();
    const R0 = 9, H = 66, c = s.color ?? '#d8a878', ramp = shadeC(c, -0.08);
    for (let y = 0; y < H; y++) {
      const r = R0 - (y / H) * 5.5;
      for (let x = -10; x <= 10; x++) for (let z = -10; z <= 10; z++) {
        const d = Math.hypot(x, z);
        if (d > r || d < r - 1.6) continue;
        v.set(x + 10, y, z + 10, y % 6 === 0 ? ramp : c);
      }
      // La rampa: un escalón que sube dando vueltas
      const a = (y / 14) * Math.PI * 2;
      for (let k = 0; k < 2; k++) v.set(Math.round(Math.cos(a) * (r + 0.6 + k * 0.6)) + 10, y, Math.round(Math.sin(a) * (r + 0.6 + k * 0.6)) + 10, ramp);
    }
    v.box(7, H, 7, 7, 5, 7, c);
    v.box(9, H + 5, 9, 3, 2, 3, '#e8c040', true);
    return { v, res: 6 };
  },

  /** Palmera datilera: tronco curvo con anillos, penacho de hojas que caen y racimos de dátiles. */
  palmera: (s) => {
    const v = new Vox();
    const H = 34 + ((s.x * 7 + s.z * 3) % 10), lean = ((s.x + s.z) % 2 ? 1 : -1);
    let tx = 6, tz = 6;
    for (let y = 0; y < H; y++) {
      if (y > 8 && y % 7 === 0) tx += lean;
      v.box(tx, y, tz, 2, 1, 2, y % 3 === 0 ? '#7a5a38' : '#9a7448');
    }
    const top = H;
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2 + (s.x % 3);
      for (let i = 0; i < 10; i++) {
        const x = tx + Math.round(Math.cos(a) * i), z = tz + Math.round(Math.sin(a) * i), y = top + 2 - Math.round((i * i) / 14);
        v.set(x, y, z, i % 3 === 0 ? '#3f7a2e' : '#5aa040');
        v.set(x + (Math.abs(Math.sin(a)) > 0.7 ? 1 : 0), y - 1, z + (Math.abs(Math.cos(a)) > 0.7 ? 1 : 0), '#4a8a36');
      }
    }
    v.box(tx - 1, top - 2, tz - 1, 4, 2, 4, '#5aa040');
    for (const [dx, dz] of [[-1, 1], [2, 0]]) v.box(tx + dx, top - 4, tz + dz, 1, 2, 1, '#a8502a');
    return { v, res: FINE };
  },

  /** Puesto del zoco: postes, toldo a rayas del color `color` y mercadería (vasijas, alfombras, especias). */
  puesto: (s) => {
    const v = new Vox();
    const W = (s.w ?? 2) * FINE, c = s.color ?? '#c23c3a';
    for (const x of [0, W - 2]) for (const z of [0, 10]) v.box(x, 0, z, 2, 20, 2, WOOD_D);
    for (let x = -1; x < W + 1; x++) for (let z = -1; z < 13; z++) v.set(x, 20 + Math.floor((z + 1) / 5), z, Math.floor(x / 3) % 2 ? c : '#f4ecd8');
    v.box(1, 0, 6, W - 2, 6, 5, WOOD);
    const goods = ['#d8702a', '#e8c040', '#a8302a', '#6a8a3a', '#e8e0d0'];
    for (let x = 2; x < W - 3; x += 4) { v.box(x, 6, 7, 3, 2, 3, goods[(x / 4) % goods.length | 0]); v.set(x + 1, 8, 8, shadeC(goods[(x / 4) % goods.length | 0], 0.15)); }
    // Una alfombra colgando del frente y una vasija en el suelo
    for (let y = 8; y < 18; y++) for (let x = 2; x < 9; x++) v.set(x, y, 12, (x + y) % 4 === 0 ? '#e8c040' : y % 5 === 0 ? '#2a4a8a' : '#8a2a2a');
    v.box(W - 6, 0, 1, 4, 5, 4, '#b8683a'); v.box(W - 5, 5, 2, 2, 1, 2, '#9a5028');
    return { v, res: FINE };
  },

  /** Fuente del patio: octógono de azulejos turquesa con agua que brilla y un surtidor. */
  fuente: () => {
    const v = new Vox();
    for (let x = 0; x < 24; x++) for (let z = 0; z < 24; z++) {
      const d = Math.max(Math.abs(x - 11.5), Math.abs(z - 11.5), (Math.abs(x - 11.5) + Math.abs(z - 11.5)) * 0.72);
      if (d > 11.5) continue;
      v.set(x, 0, z, ADOBE_L);
      if (d > 10) { for (let y = 1; y < 5; y++) v.set(x, y, z, y === 4 ? '#e8e0c8' : TILE_BLUE); }
      else v.set(x, 3, z, '#5fc8f0', true);
    }
    v.box(10, 3, 10, 4, 6, 4, ADOBE_L); v.box(11, 9, 11, 2, 4, 2, '#9fe8ff', true);
    return { v, res: FINE };
  },

  /** Noria del canal: rueda de madera con cangilones sobre dos pilares (gira la de la jefa; esta, no). */
  noria: (s) => {
    const v = new Vox();
    const R = 15, cx = 17, cy = 17;
    for (const z of [0, 10]) v.box(cx - 2, 0, z, 4, cy + 2, 2, s.color ?? '#c8946a');
    for (let a = 0; a < 360; a += 3) {
      const t = (a * Math.PI) / 180;
      for (const z of [3, 7]) v.set(cx + Math.round(Math.cos(t) * R), cy + Math.round(Math.sin(t) * R), z, WOOD);
    }
    for (let k = 0; k < 8; k++) { const t = (k / 8) * Math.PI * 2; for (let r = 1; r < R; r++) v.set(cx + Math.round(Math.cos(t) * r), cy + Math.round(Math.sin(t) * r), 5, WOOD_D); }
    for (let k = 0; k < 12; k++) { const t = (k / 12) * Math.PI * 2; v.box(cx + Math.round(Math.cos(t) * (R + 1)) - 1, cy + Math.round(Math.sin(t) * (R + 1)) - 1, 3, 2, 2, 5, '#a87a4a'); }
    v.box(cx - 1, cy - 1, 2, 3, 3, 7, '#4a3020');
    return { v, res: FINE };
  },

  /** Escultura del anillo: un aro negro de pie sobre un pedestal de sillar. */
  anillo: (s) => {
    const v = new Vox();
    const c = s.color ?? '#1e1e24';
    const R = 9, r = 2.2, cx = 6, cz = 6;
    for (let a = 0; a < 360; a += 2) {
      const t = (a * Math.PI) / 180;
      const px = cx + Math.cos(t) * R, py = R + 6 + Math.sin(t) * R;
      for (let dx = -r; dx <= r; dx++) for (let dy = -r; dy <= r; dy++) for (let dz = -r; dz <= r; dz++) {
        if (dx * dx + dy * dy + dz * dz > r * r) continue;
        v.set(Math.round(px + dx), Math.round(py + dy), Math.round(cz + dz), dz < 0 && dy > 0 ? shadeC(c, 0.12) : c);
      }
    }
    v.box(cx - 5, 0, cz - 3, 11, 4, 7, CONCRETE);
    return { v, res: FINE };
  },

  /** Jardinera de sillar con arbustos y flores (`h`: alto del muro, en casillas). */
  jardinera: (s) => {
    const v = new Vox();
    const W = (s.w ?? 1) * FINE, D = (s.d ?? 1) * FINE, WH = Math.max(3, Math.round((s.h ?? 0.42) * FINE));
    for (let x = 0; x < W; x++) for (let z = 0; z < D; z++) for (let y = 0; y < WH; y++) if (x === 0 || z === 0 || x === W - 1 || z === D - 1) v.set(x, y, z, y === WH - 1 ? SILLAR_D : SILLAR);
    for (let x = 1; x < W - 1; x++) for (let z = 1; z < D - 1; z++) {
      const n = ((x * 7 + z * 13) % 5);
      const h = WH + (n > 2 ? 3 : 1) + ((x * z) % 7 === 0 ? 3 : 0);
      for (let y = WH - 2; y < h; y++) v.set(x, y, z, n === 0 ? LEAF_D : '#5fae4a');
      if ((x * 11 + z * 5) % 17 === 0) v.set(x, h, z, ['#ffe680', '#ff9bd2', '#ffffff'][(x + z) % 3]);
    }
    return { v, res: FINE };
  },

  /** Mesa del café con dos sillas y sombrilla. */
  mesa_cafe: () => {
    const v = new Vox();
    v.box(3, 8, 3, 7, 1, 7, '#e8e4dc');
    v.box(6, 0, 6, 1, 8, 1, METAL);
    for (const [x, z] of [[0, 5], [11, 5]]) { v.box(x, 4, z, 2, 1, 3, '#3a3a42'); v.box(x === 0 ? 0 : 12, 5, z, 1, 4, 3, '#3a3a42'); }
    v.box(6, 9, 6, 1, 18, 1, '#e8e4dc');
    for (let k = 0; k < 4; k++) v.box(6 - 9 + k * 2, 27 - k, 6 - 9 + k * 2, 19 - k * 4, 1, 19 - k * 4, k % 2 ? '#f0e8d8' : '#e6dcc8');
    return { v, res: FINE };
  },

  /** Mesa de ping pong (dos casillas a lo largo de x). */
  pingpong: () => {
    const v = new Vox();
    v.box(1, 8, 2, 22, 1, 10, '#244a6a');
    for (let x = 1; x < 23; x++) { v.paint(x, 8, 2, '#f4f4f4'); v.paint(x, 8, 11, '#f4f4f4'); }
    for (let z = 2; z < 12; z++) { v.paint(1, 8, z, '#f4f4f4'); v.paint(22, 8, z, '#f4f4f4'); v.paint(12, 8, z, '#f4f4f4'); }
    v.box(12, 9, 1, 1, 2, 12, '#2a2a30');
    for (const [x, z] of [[3, 3], [20, 3], [3, 10], [20, 10]]) v.box(x, 0, z, 1, 8, 1, METAL);
    return { v, res: FINE };
  },

  /** Barra de la cafetería con la máquina de café. */
  mostrador: (s) => {
    const v = new Vox();
    const W = (s.w ?? 3) * FINE;
    v.box(0, 0, 3, W, 10, 6, WOOD);
    v.box(0, 10, 2, W, 1, 8, '#e8e4dc');
    v.box(4, 11, 4, 5, 6, 4, '#3a3a42'); v.box(5, 14, 8, 3, 1, 1, '#ffd98a', true);
    for (let x = 12; x < W - 3; x += 4) { v.box(x, 11, 5, 2, 3, 2, '#f4f0e8'); v.set(x, 14, 5, '#7a4a26'); }
    return { v, res: FINE };
  },

  /** Estante de libros. */
  estante: (s) => {
    const v = new Vox();
    const W = (s.w ?? 2) * FINE;
    v.box(0, 0, 2, W, 24, 1, WOOD_D);
    for (let y = 0; y <= 24; y += 6) v.box(0, y, 2, W, 1, 7, WOOD);
    v.box(0, 0, 2, 1, 25, 7, WOOD); v.box(W - 1, 0, 2, 1, 25, 7, WOOD);
    const cols = ['#c23c3a', '#2a4aa8', '#3ec88a', '#ffd23d', '#8a3ad8', '#e8e4dc'];
    for (let y = 1; y < 24; y += 6) for (let x = 1; x < W - 1; x++) {
      const hh = 3 + ((x * 7 + y) % 3);
      if ((x * 13 + y) % 9 === 0) continue;
      v.box(x, y, 4, 1, hh, 4, cols[(x * 5 + y) % cols.length]);
    }
    return { v, res: FINE };
  },

  /** Mesa de estudio con lámpara y libros. */
  mesa: (s) => {
    const v = new Vox();
    const W = (s.w ?? 2) * FINE;
    v.box(1, 8, 2, W - 2, 1, 8, '#c89a6a');
    for (const [x, z] of [[1, 2], [W - 2, 2], [1, 9], [W - 2, 9]]) v.box(x, 0, z, 1, 8, 1, METAL);
    v.box(4, 9, 4, 3, 1, 4, '#2a4aa8'); v.box(4, 10, 4, 3, 1, 4, '#e8e4dc');
    v.box(W - 6, 9, 5, 1, 5, 1, METAL); v.box(W - 7, 14, 4, 3, 1, 3, '#ffd98a', true);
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
    v.box(0, 7, 4, W, 12, 2, '#9a9aa2');
    v.box(1, 8, 6, W - 2, 10, 1, '#f8f8f4');
    const ink = ['#2a4aa8', '#c23c3a', '#2a2a30'];
    for (let row = 0; row < 4; row++) for (let x = 3; x < W - 4; x++) if ((x * 7 + row * 5) % 9 > 2) v.paint(x, 16 - row * 2, 6, ink[row % 3]);
    v.box(2, 7, 7, W - 4, 1, 1, '#6a6a72');
    return { v, res: FINE };
  },

  /** Banca de madera. */
  /** Tabique bajo entre aulas de un piso alto (marca la pared sin tapar al jugador desde la cámara). w o d casillas. */
  tabique: (s) => {
    const W = s.w ?? 1, D = s.d ?? 1, H = 1.1;
    const b = new Blocks();
    b.add(0.1, 0, 0.1, W - 0.2, H, D - 0.2, WHITE);
    b.add(0, H, 0, W, 0.12, D, SILLAR_D);
    b.add(0.08, 0, 0.08, W - 0.16, 0.15, D - 0.16, SILLAR_D, { noLine: true });
    return { blocks: b };
  },

  banca: (s) => {
    const v = new Vox();
    const W = (s.w ?? 1) * FINE;
    v.box(1, 4, 3, W - 2, 1, 6, WOOD);
    v.box(1, 5, 8, W - 2, 4, 1, WOOD);
    for (const x of [1, W - 2]) v.box(x, 0, 3, 1, 4, 6, '#4a4a52');
    return { v, res: FINE };
  },
};

/** Arma una construcción. Su origen queda en la esquina noroeste de su rectángulo. Los edificios con pisos
 *  guardan sus niveles en `userData.levels` (el mapa los corta). */
export function buildStructure(s: StructureDef): THREE.Group | null {
  const b = BUILDERS[s.kind];
  if (!b) return null;
  const built = b(s);
  const g = new THREE.Group();
  let levels: THREE.Object3D[] | undefined;
  if ('v' in built) g.add(built.v.mesh(1 / built.res));
  else if ('blocks' in built) g.add(built.blocks.mesh());
  else { levels = built.levels.map((l) => l.mesh()); g.add(...levels); }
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
  if (levels) out.userData.levels = levels;
  return out;
}

export const STRUCTURE_KINDS = Object.keys(BUILDERS);
