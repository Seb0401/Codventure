// Monstruos de saber: cada uno es su concepto hecho criatura, armado a mano con cubos.
//  - Pergamino (Error de sintaxis): una hoja mal escrita con garabatos, un «;» rojo que le falta y cara de enojo.
//  - Fantasma nulo (Null): una cáscara pálida y hueca (se ve el agujero de lado a lado) con el símbolo Ø encima.
//  - Ouroboros (Bucle Infinito): una serpiente en rueda que se muerde la cola y gira sin parar.
// La pieza que gira o flota se llama 'spin' (la vista la anima).
import * as THREE from 'three';
import { Vox } from './voxel';
import type { ModelSpec } from '../data/types';
import type { CharacterParts } from './models';

const S = 0.05;
const cache = new Map<string, { body: THREE.Group; spin?: THREE.Group; height: number }>();

function pergamino(spec: ModelSpec) {
  const v = new Vox();
  const paper = spec.body || '#f0e2bc', ink = '#3a2a20', wood = spec.accent ?? '#8a5a32';
  // Hoja: 14 de ancho, 18 de alto, con bordes algo más oscuros y una esquina doblada
  for (let x = -7; x <= 6; x++) for (let y = 5; y <= 22; y++) {
    const edge = x === -7 || x === 6 || y === 5 || y === 22;
    v.box(x, y, 0, 1, 1, 2, edge ? '#d8c89a' : paper);
  }
  v.del(6, 22, 0); v.del(6, 22, 1); v.del(5, 22, 1); v.set(5, 21, 2, '#d8c89a');
  // Rodillos de madera arriba y abajo con puntas doradas
  for (const y of [3, 23]) { v.box(-8, y, -1, 16, 2, 4, wood); v.box(-9, y, -1, 1, 2, 4, '#e8c070'); v.box(8, y, -1, 1, 2, 4, '#e8c070'); }
  // Garabatos (código ilegible)
  const lines: [number, number, number][] = [[-5, 10, 7], [-5, 12, 9], [-3, 14, 6], [-5, 16, 10], [-5, 18, 5]];
  for (const [x0, y, w] of lines) for (let x = x0; x < x0 + w; x++) if ((x * 7 + y) % 5 !== 0) v.set(x, y, 2, ink);
  // Subrayado rojo de error, en zigzag
  for (let x = -5; x <= 5; x++) v.set(x, 8 + (x & 1), 2, '#e8323c', true);
  // Cara: ojos enojados
  for (const s of [-1, 1]) {
    v.box(s * 3 - 1, 19, 2, 2, 2, 1, '#ffffff');
    v.set(s * 3 - (s > 0 ? 1 : 0), 19, 3, '#1a1a1a');
    v.box(s * 3 - 1, 21, 2, 2, 1, 1, ink);
    v.set(s > 0 ? 1 : -2, 21, 2, ink);
  }
  // Patitas de tinta
  for (const s of [-1, 1]) { v.box(s * 3 - 1, 0, 0, 2, 3, 2, ink); v.box(s * 3 - 1, 0, 1, 2, 1, 2, ink); }
  const body = v.mesh(S, [0, 0, 1]);
  // El «;» que le falta, flotando
  const g = new Vox();
  g.box(0, 6, 0, 2, 2, 2, '#ff4d5e', true);
  g.box(0, 2, 0, 2, 2, 2, '#ff4d5e', true); g.box(-1, 0, 0, 2, 2, 2, '#ff4d5e', true);
  const spin = g.mesh(S, [1, 0, 1]);
  spin.position.set(0, 28 * S, 0);
  return { body, spin, height: 1.5 };
}

function fantasma(spec: ModelSpec) {
  const v = new Vox();
  const shell = spec.body || '#d8d8ec', shade = '#a8a8c8';
  // Cáscara: un óvalo con cabeza redonda, solo el borde (es hueco por dentro)
  for (let x = -8; x <= 8; x++) for (let y = 0; y <= 22; y++) for (let z = -6; z <= 6; z++) {
    const cy = y > 12 ? (y - 12) / 9 : 0;
    const rx = 8 * Math.sqrt(Math.max(0, 1 - cy * cy)), rz = 6 * Math.sqrt(Math.max(0, 1 - cy * cy));
    const k = (x * x) / (rx * rx + 0.01) + (z * z) / (rz * rz + 0.01);
    if (k > 1) continue;
    const inner = (x * x) / Math.max(0.01, (rx - 2) ** 2) + (z * z) / Math.max(0.01, (rz - 2) ** 2);
    if (inner <= 1 && y > 1 && y < 21) continue;
    // Borde de abajo ondulado (la cola del fantasma)
    if (y < 3 && ((x + z + 20) % 4 < 2) && y < 2) continue;
    v.set(x, y, z, y < 5 ? shade : shell);
  }
  // El agujero que lo atraviesa: se ve que no hay nada adentro
  for (let x = -3; x <= 3; x++) for (let y = 8; y <= 13; y++) for (let z = -7; z <= 7; z++) if (x * x + (y - 10.5) ** 2 < 10) v.del(x, y, z);
  // Fondo oscuro del vacío (un disco violeta al centro)
  for (let x = -2; x <= 2; x++) for (let y = 9; y <= 12; y++) if (x * x + (y - 10.5) ** 2 < 6) v.set(x, y, 0, '#2a1a3a', true);
  // Ojos rojos
  for (const s of [-1, 1]) v.box(s * 3 - (s > 0 ? 1 : 0), 16, 5, 2, 2, 2, spec.eyes ?? '#ff3b4e', true);
  const body = v.mesh(S, [0, 0, 0]);
  // Símbolo de nulo (Ø) flotando encima
  const g = new Vox();
  for (let a = 0; a < 40; a++) { const t = (a / 40) * Math.PI * 2; g.set(Math.round(Math.cos(t) * 4), Math.round(Math.sin(t) * 4), 0, '#ff5d6c', true); }
  for (let i = -5; i <= 5; i++) g.set(i, i, 0, '#ff5d6c', true);
  const spin = g.mesh(S * 0.9, [0, 0, 0]);
  spin.position.set(0, 28 * S, 0);
  return { body, spin, height: 1.4 };
}

function ouroboros(spec: ModelSpec) {
  const v = new Vox();
  const a1 = spec.body || '#6a2a9a', a2 = spec.skin || '#4a1a6a', belly = '#c89aff';
  const R = 14, r = 3.6;
  // Rueda vertical: el cuerpo de la serpiente, con escamas alternadas y una panza clara hacia adentro
  for (let x = -R - 5; x <= R + 5; x++) for (let y = -R - 5; y <= R + 5; y++) for (let z = -5; z <= 5; z++) {
    const ang = Math.atan2(y, x);
    // Deja un hueco donde la boca muerde la cola
    if (ang > 1.25 && ang < 1.6) continue;
    const d = Math.hypot(x, y) - R;
    if (d * d + z * z > r * r) continue;
    const seg = Math.floor((ang + Math.PI) * 6) % 2;
    v.set(x, y, z, d < -r * 0.45 ? belly : seg ? a1 : a2);
  }
  // Púas en el lomo
  for (let k = 0; k < 18; k++) {
    const ang = (k / 18) * Math.PI * 2;
    if (ang > 1.1 && ang < 1.8) continue;
    const x = Math.round(Math.cos(ang) * (R + r + 1)), y = Math.round(Math.sin(ang) * (R + r + 1));
    v.set(x, y, 0, spec.accent ?? '#c23cff', true);
  }
  // Cabeza (arriba) que muerde la cola
  const hx = Math.round(Math.cos(1.7) * R), hy = Math.round(Math.sin(1.7) * R);
  v.box(hx - 4, hy - 3, -4, 8, 7, 8, a2);
  v.box(hx + 4, hy - 2, -3, 3, 4, 6, a2);           // hocico, hacia la cola
  for (const z of [-3, 2]) v.box(hx, hy + 2, z, 2, 2, 1, spec.eyes ?? '#ffe680', true);
  for (const z of [-2, 1]) v.box(hx + 5, hy - 3, z, 1, 2, 1, '#ffffff');   // colmillos
  const spin = v.mesh(S, [0, 0, 0]);
  spin.position.y = (R + r + 2) * S;
  const body = new THREE.Group();
  return { body, spin, height: 2 };
}

/** Arma el monstruo dentro de `parts.body`. */
export function buildMonster(spec: ModelSpec, parts: CharacterParts) {
  const key = `${spec.monster}:${spec.body}:${spec.skin}:${spec.accent}:${spec.eyes}`;
  let m = cache.get(key);
  if (!m) {
    m = spec.monster === 'pergamino' ? pergamino(spec) : spec.monster === 'fantasma_null' ? fantasma(spec) : ouroboros(spec);
    cache.set(key, m);
  }
  parts.body.add(m.body.clone());
  if (m.spin) { const sp = m.spin.clone(); sp.name = 'spin'; parts.body.add(sp); }
  parts.height = m.height;
}
