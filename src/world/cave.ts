// Paneles de pintura rupestre: una losa de piedra con una escena en ocre (guanacos, cazadores, manos). Mientras la
// Entropía la tiene mezclada, las figuras están corridas y hay estática violeta; ordenada, brilla en paz.
import * as THREE from 'three';
import { Vox } from './voxel';

const cache = new Map<string, THREE.Group>();

export function buildPainting(scene: number, fixed: boolean): THREE.Group {
  const key = `${scene % 3}:${fixed}`;
  const hit = cache.get(key);
  if (hit) return hit.clone();
  const v = new Vox();
  const stone = '#c8b498', edge = '#8a7a68', ochre = fixed ? '#d8603a' : '#a8603a', dark = '#5a2a1a';
  // Losa
  for (let x = -11; x <= 11; x++) for (let y = 0; y <= 20; y++) {
    if ((x === -11 || x === 11) && (y === 0 || y === 20)) continue;
    v.box(x, y, 0, 1, 1, 3, x === -11 || x === 11 || y === 0 || y === 20 ? edge : stone);
  }
  v.box(-12, 0, -1, 25, 2, 5, edge);
  const px = (x: number, y: number, c = ochre) => v.set(x, y, 3, c);
  // Corrimiento de la Entropía: cada figura desplazada si no está en orden
  const off = (k: number) => (fixed ? 0 : [3, -4, 2][k % 3]);
  if (scene % 3 === 0) {
    // Manos
    for (const [cx, cy, k] of [[-6, 8, 0], [0, 11, 1], [6, 7, 2]] as const) {
      const ox = cx + off(k);
      for (let a = -1; a <= 1; a++) for (let y = 0; y < 3; y++) px(ox + a, cy + y);
      for (const [a, h] of [[-2, 2], [-1, 3], [0, 4], [1, 3], [2, 2]] as const) for (let y = 3; y < 3 + h; y++) px(ox + a, cy + y);
    }
  } else if (scene % 3 === 1) {
    // Guanacos (manada)
    for (const [cx, cy, k] of [[-6, 6, 0], [1, 9, 1], [7, 5, 2]] as const) {
      const ox = cx + off(k);
      for (let x = -2; x <= 2; x++) for (let y = 3; y <= 4; y++) px(ox + x, cy + y);
      for (let y = 5; y <= 8; y++) px(ox + 2, cy + y);
      px(ox + 3, cy + 8);
      for (const x of [-2, -1, 1, 2]) for (let y = 0; y <= 2; y++) px(ox + x, cy + y, dark);
    }
  } else {
    // Cazadores con la soga
    for (const [cx, cy, k] of [[-6, 5, 0], [0, 7, 1], [6, 5, 2]] as const) {
      const ox = cx + off(k);
      px(ox, cy + 9); for (let y = 4; y <= 8; y++) px(ox, cy + y);
      px(ox - 1, cy + 7); px(ox + 1, cy + 7); px(ox + 2, cy + 8);
      for (let y = 0; y <= 3; y++) { px(ox - 1, cy + y, dark); px(ox + 1, cy + y, dark); }
    }
    for (let x = -8; x <= 8; x++) px(x, 15 + (x & 1), dark);
  }
  // Numeritos de los pasos (en orden si está bien)
  const nums = fixed ? [1, 2, 3] : [3, 1, 2];
  nums.forEach((n, k) => { for (let i = 0; i < n; i++) px(-7 + k * 7 + i * 2, 18, '#f0e0c0'); });
  if (!fixed) for (let k = 0; k < 14; k++) v.set(-10 + Math.floor(Math.random() * 21), 1 + Math.floor(Math.random() * 18), 3, k % 2 ? '#c23cff' : '#7a3cff', true);
  const g = v.mesh(0.05, [0, 0, 0]);
  if (fixed) {
    const glow = new THREE.PointLight('#ffb070', 1.2, 3, 2);
    glow.position.set(0, 0.6, 0.6);
    g.add(glow);
  }
  cache.set(key, g);
  return g.clone();
}
