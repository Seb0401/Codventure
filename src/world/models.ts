import * as THREE from 'three';
import type { ModelSpec } from '../data/types';
import { voxelHumanoid, voxelizeObject } from './voxel';
import { buildMonster } from './monsters';

/** Cofre: forma y colores. El material (tier) dice la rareza: 0 madera, 1 metal, 2 dorado, 3 reliquia. */
export interface ChestStyle { id: string; model: 'cofre' | 'caja' | 'capsula' | 'maletin' | 'arcon' | 'urna'; body: string; trim: string; tier: 0 | 1 | 2 | 3 }
export const DEFAULT_CHEST: ChestStyle = { id: 'cofre', model: 'cofre', body: '#8a5a32', trim: '#5a3a20', tier: 0 };

const matCache = new Map<string, THREE.MeshStandardMaterial>();
export function mat(color: string, opts: { emissive?: number; transparent?: number } = {}): THREE.MeshStandardMaterial {
  const k = `${color}|${opts.emissive ?? 0}|${opts.transparent ?? 1}`;
  let m = matCache.get(k);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.85, metalness: 0.05 });
    if (opts.emissive) { m.emissive = new THREE.Color(color); m.emissiveIntensity = opts.emissive; }
    if (opts.transparent !== undefined && opts.transparent < 1) { m.transparent = true; m.opacity = opts.transparent; m.depthWrite = false; }
    matCache.set(k, m);
  }
  return m;
}

function mesh(geo: THREE.BufferGeometry, color: string, opts?: { emissive?: number; transparent?: number }) {
  const m = new THREE.Mesh(geo, mat(color, opts));
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
const ico = (r: number, detail = 0) => new THREE.IcosahedronGeometry(r, detail);

/** Oscurece/aclara un color hex (para botas, sombras de pliegues, etc.). */
export function shade(hex: string, amount: number): string {
  return `#${new THREE.Color(hex).offsetHSL(0, 0, amount).getHexString()}`;
}

export interface CharacterParts {
  body: THREE.Group;        // todo lo que rebota/anima
  armL?: THREE.Object3D;
  armR?: THREE.Object3D;
  legL?: THREE.Object3D;
  legR?: THREE.Object3D;
  head?: THREE.Object3D;
  height: number;
}







/** Personaje vóxel: los humanoides se arman con cubos; las demás formas se modelan y se pasan a cubos. */
export function buildCharacter(spec: ModelSpec): THREE.Group {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const shape = spec.shape ?? 'humanoid';
  const parts: CharacterParts = { body, height: 1.2 };

  if (shape === 'monster') {
    buildMonster(spec, parts);
  } else if (shape === 'humanoid' || shape === 'giant') {
    voxelHumanoid(spec, parts);
    if (shape === 'giant') root.scale.setScalar(1.4);
  } else if (shape === 'blob') {
    const b = mesh(ico(0.38, 1), spec.body); b.position.y = 0.38; b.scale.set(1, 0.85, 1);
    body.add(b);
    for (const s of [-1, 1]) {
      const e = mesh(box(0.08, 0.1, 0.04), spec.eyes ?? '#fff', { emissive: 0.8 }); e.position.set(0.12 * s, 0.48, 0.32); body.add(e);
    }
    const mouth = mesh(box(0.22, 0.05, 0.04), '#1a0a1a'); mouth.position.set(0, 0.3, 0.34); body.add(mouth);
    parts.height = 0.8;
  } else if (shape === 'beast' && spec.species) {
    buildSpecies(spec, body, parts);
  } else if (shape === 'beast') {
    const torso = mesh(box(0.42, 0.34, 0.7), spec.body); torso.position.y = 0.45;
    const head = mesh(ico(0.22, 1), spec.skin); head.position.set(0, 0.72, 0.38);
    body.add(torso, head);
    for (const [x, z] of [[-0.15, 0.25], [0.15, 0.25], [-0.15, -0.25], [0.15, -0.25]]) {
      const l = mesh(box(0.1, 0.3, 0.1), spec.accent ?? spec.body); l.position.set(x, 0.15, z); body.add(l);
    }
    for (const s of [-1, 1]) {
      const e = mesh(box(0.05, 0.05, 0.03), spec.eyes ?? '#111', spec.eyes ? { emissive: 0.8 } : undefined); e.position.set(0.08 * s, 0.77, 0.58); body.add(e);
      const ear = mesh(new THREE.ConeGeometry(0.06, 0.14, 4), spec.skin); ear.position.set(0.11 * s, 0.92, 0.36); body.add(ear);
    }
    const tail = mesh(new THREE.CylinderGeometry(0.03, 0.06, 0.4, 5), spec.body); tail.position.set(0, 0.6, -0.45); tail.rotation.x = -0.7; body.add(tail);
    parts.height = 0.95;
  } else if (shape === 'serpent') {
    // Cuerpo de dragón oriental: segmentos gruesos que suben en espiral, con melena, púas y garritas
    const n = 20;
    const acc = spec.accent ?? '#ffd23d';
    for (let i = 0; i < n; i++) {
      const k = i / (n - 1);
      const p = new THREE.Vector3(Math.sin(k * 5.2) * 0.48, 0.18 + k * 1.32, Math.cos(k * 5.2) * 0.32 - 0.1);
      const seg = mesh(ico(0.21 - k * 0.07, 1), i % 2 ? spec.body : shade(spec.body, -0.06)); seg.position.copy(p); body.add(seg);
      const belly = mesh(ico(0.15 - k * 0.05, 0), shade(spec.skin, 0.15)); belly.position.copy(p).add(new THREE.Vector3(0, -0.06, 0.07)); body.add(belly);
      if (i % 2 === 0) { const spine = mesh(new THREE.ConeGeometry(0.045, 0.14, 4), acc); spine.position.copy(p).add(new THREE.Vector3(0, 0.17, -0.04)); body.add(spine); }
      if (i === 5 || i === 13) for (const s of [-1, 1]) { const claw = mesh(box(0.05, 0.16, 0.05), acc); claw.position.copy(p).add(new THREE.Vector3(0.18 * s, -0.12, 0.05)); claw.rotation.z = 0.5 * s; body.add(claw); }
    }
    const head = new THREE.Group();
    head.position.set(Math.sin(5.2) * 0.48, 1.62, Math.cos(5.2) * 0.32 + 0.16);
    const skull = mesh(box(0.32, 0.24, 0.38), spec.skin); const snout = mesh(box(0.24, 0.14, 0.26), spec.skin); snout.position.set(0, -0.02, 0.28);
    const jaw = mesh(box(0.22, 0.06, 0.26), shade(spec.skin, -0.12)); jaw.position.set(0, -0.12, 0.24);
    const nose = mesh(box(0.1, 0.05, 0.04), shade(spec.skin, -0.3)); nose.position.set(0, 0.04, 0.42);
    head.add(skull, snout, jaw, nose);
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const tuft = mesh(new THREE.ConeGeometry(0.05, 0.18, 4), acc); tuft.position.set(0.15 * s, 0.05 - i * 0.04, -0.12 - i * 0.05); tuft.rotation.z = 1.2 * s; head.add(tuft); }
    for (const s of [-1, 1]) {
      const eye = mesh(box(0.06, 0.05, 0.03), spec.eyes ?? '#f00', { emissive: 1 }); eye.position.set(0.11 * s, 0.07, 0.19);
      const brow = mesh(box(0.09, 0.03, 0.06), shade(spec.skin, -0.2)); brow.position.set(0.11 * s, 0.12, 0.18);
      const horn = mesh(new THREE.ConeGeometry(0.035, 0.34, 4), acc); horn.position.set(0.1 * s, 0.22, -0.1); horn.rotation.x = -0.8;
      const whisker = mesh(box(0.018, 0.018, 0.46), acc); whisker.position.set(0.13 * s, -0.04, 0.44); whisker.rotation.set(0.35, 0.45 * s, 0);
      head.add(eye, brow, horn, whisker);
    }
    body.add(head);
    parts.head = head;
    parts.height = 1.8;
  } else if (shape === 'drone') {
    const core = mesh(new THREE.OctahedronGeometry(0.28, 0), spec.body); core.position.y = 0.8;
    const ring = mesh(new THREE.TorusGeometry(0.36, 0.04, 4, 8), spec.accent ?? '#888'); ring.rotation.x = Math.PI / 2; ring.position.y = 0.8;
    const eye = mesh(box(0.14, 0.08, 0.06), spec.eyes ?? '#f00', { emissive: 1.2 }); eye.position.set(0, 0.82, 0.24);
    body.add(core, ring, eye);
    parts.height = 1.1;
  }

  // Formas que no son humanoides: se pasan a cubos solas (world/voxel.ts)
  if (shape !== 'humanoid' && shape !== 'giant' && shape !== 'monster') {
    root.updateMatrixWorld(true);
    const vb = voxelizeObject(() => body, `char:${JSON.stringify(spec)}`, 0.04);
    body.clear();
    body.add(...vb.children);
    parts.armL = parts.armR = parts.legL = parts.legR = parts.head = undefined;
  }
  if (spec.aura) {
    const aura = mesh(ico(0.66, 1), spec.aura, { emissive: 1, transparent: 0.16 });
    aura.castShadow = false;
    aura.position.y = parts.height * 0.52;
    aura.name = 'aura';
    root.add(aura);
  }
  if (spec.scale && shape !== 'giant') root.scale.setScalar(spec.scale);
  root.userData.parts = parts;
  return root;
}

/** Animación de reposo / caminar. t en segundos, walking 0..1. */
export function animateCharacter(obj: THREE.Object3D, t: number, walking: number, phase = 0) {
  const p = obj.userData.parts as CharacterParts | undefined;
  if (!p) return;
  const tt = t + phase;
  p.body.position.y = Math.abs(Math.sin(tt * 9)) * 0.05 * walking + Math.sin(tt * 2) * 0.01;
  const swing = Math.sin(tt * 9) * 0.75 * walking;
  if (p.armL) { p.armL.rotation.x = swing + Math.sin(tt * 2) * 0.04; p.armL.rotation.z = -0.08; }
  if (p.armR) { p.armR.rotation.x = -swing - Math.sin(tt * 2) * 0.04; p.armR.rotation.z = 0.08; }
  if (p.legL) p.legL.rotation.x = -swing * 0.8;
  if (p.legR) p.legR.rotation.x = swing * 0.8;
  if (p.head) p.head.rotation.y = Math.sin(tt * 0.7) * 0.12 * (1 - walking);
  const aura = obj.getObjectByName('aura');
  if (aura) aura.scale.setScalar(1 + Math.sin(tt * 4) * 0.06);
}



/** Criaturas por especie (sesión 15): cada una con su silueta (tiranosaurio, lobo, dragón alado, insecto…). */
function buildSpecies(spec: ModelSpec, body: THREE.Group, parts: CharacterParts) {
  const B = spec.body, S = spec.skin, A = spec.accent ?? shade(B, -0.2), E = spec.eyes ?? '#16161c';
  const glow = !!spec.eyes && spec.eyes !== '#16161c' && spec.eyes !== '#111' && spec.eyes !== '#111111';
  const put = (o: THREE.Object3D, x: number, y: number, z: number) => { o.position.set(x, y, z); body.add(o); return o; };
  const bx = (w: number, h: number, d: number, c: string, x: number, y: number, z: number) => put(mesh(box(w, h, d), c), x, y, z);
  const eyes = (y: number, z: number, dx: number, r = 0.06) => { for (const s of [-1, 1]) { bx(r, r, 0.03, glow ? E : '#f4ecc8', dx * s, y, z); if (!glow) bx(r * 0.55, r * 0.7, 0.03, E, dx * s, y, z + 0.01); } };
  const teeth = (y: number, z: number, w: number, n = 6) => { for (let i = 0; i < n; i++) put(mesh(new THREE.ConeGeometry(0.018, 0.06, 4), '#f4f0e0'), -w / 2 + (i + 0.5) * w / n, y, z).rotation.x = Math.PI; };
  const leg = (x: number, z: number, h: number, t: number, c: string) => { bx(t, h, t, c, x, h / 2, z); bx(t * 1.2, 0.05, t * 1.4, shade(c, -0.15), x, 0.025, z + 0.02); };
  const tailOf = (c: string, y: number, z: number, len: number, segs = 4, r0 = 0.12) => { for (let i = 0; i < segs; i++) { const k = i / segs; put(mesh(box(r0 * (1 - k * 0.7) * 2, r0 * (1 - k * 0.7) * 2, len / segs), c), 0, y - k * 0.15, z - (i + 0.5) * len / segs); } };
  const wings = (y: number, z: number, span: number, c: string, membrane: string) => {
    for (const s of [-1, 1]) {
      const bone = bx(span, 0.07, 0.07, c, s * (span / 2 + 0.12), y + 0.1, z); bone.rotation.z = -0.35 * s;
      for (let i = 0; i < 3; i++) { const m = put(mesh(box(span / 3, 0.05, 0.32 - i * 0.06), membrane), s * (0.2 + i * span / 3), y - i * 0.06, z - 0.16); m.rotation.z = -0.25 * s; }
    }
  };
  switch (spec.species) {
    case 'trex': case 'raptor': {
      // Tiranosaurio: cabeza enorme con mandíbula y dientes, brazos cortitos, patas fuertes y cola gruesa
      const k = spec.species === 'raptor' ? 0.7 : 1;
      put(mesh(box(0.42 * k, 0.4 * k, 0.6 * k), B), 0, 0.75 * k, 0).rotation.x = -0.25;
      bx(0.36 * k, 0.26 * k, 0.42 * k, S, 0, 1.08 * k, 0.4 * k);
      bx(0.32 * k, 0.1 * k, 0.4 * k, shade(S, -0.1), 0, 0.92 * k, 0.42 * k);
      teeth(0.97 * k, 0.6 * k, 0.28 * k, 7); teeth(1.0 * k, 0.6 * k, 0.28 * k, 7);
      eyes(1.15 * k, 0.48 * k, 0.15 * k, 0.05);
      for (const s of [-1, 1]) { bx(0.06, 0.18 * k, 0.06, A, 0.2 * k * s, 0.68 * k, 0.28 * k).rotation.x = 0.6; leg(0.14 * k * s, -0.05, 0.5 * k, 0.14 * k, A); }
      tailOf(B, 0.72 * k, -0.25 * k, 0.9 * k, 5, 0.14 * k);
      for (let i = 0; i < 5; i++) put(mesh(new THREE.ConeGeometry(0.04, 0.1, 4), shade(B, 0.12)), 0, 1.0 * k - i * 0.04, 0.1 - i * 0.16);
      parts.height = 1.3 * k;
      break;
    }
    case 'wolf': case 'hound': {
      bx(0.36, 0.32, 0.7, B, 0, 0.5, 0);
      bx(0.3, 0.3, 0.3, S, 0, 0.74, 0.42);
      bx(0.16, 0.14, 0.24, shade(S, 0.08), 0, 0.66, 0.66);
      bx(0.07, 0.05, 0.04, '#1a1a1e', 0, 0.72, 0.78);
      teeth(0.6, 0.76, 0.12, 4);
      eyes(0.8, 0.575, 0.08);
      for (const s of [-1, 1]) put(mesh(new THREE.ConeGeometry(0.07, 0.18, 4), S), 0.1 * s, 0.98, 0.36);
      for (const x of [-0.12, 0.12]) for (const z of [-0.25, 0.25]) leg(x, z, 0.36, 0.1, A);
      const t = put(mesh(new THREE.ConeGeometry(0.1, 0.45, 5), B), 0, 0.62, -0.5); t.rotation.x = -2.2;
      if (spec.species === 'hound') for (const s of [-1, 1]) { const h = put(mesh(new THREE.ConeGeometry(0.04, 0.22, 4), A), 0.08 * s, 0.98, 0.5); h.rotation.x = -0.6; }
      parts.height = 1.0;
      break;
    }
    case 'bear': {
      bx(0.5, 0.48, 0.8, B, 0, 0.56, 0);
      bx(0.4, 0.34, 0.34, S, 0, 0.82, 0.48);
      bx(0.18, 0.14, 0.14, shade(S, 0.15), 0, 0.74, 0.7);
      bx(0.08, 0.06, 0.04, '#1a1a1e', 0, 0.8, 0.78);
      eyes(0.9, 0.655, 0.1);
      for (const s of [-1, 1]) bx(0.1, 0.1, 0.06, S, 0.16 * s, 1.0, 0.44);
      for (const x of [-0.16, 0.16]) for (const z of [-0.28, 0.28]) leg(x, z, 0.36, 0.16, A);
      parts.height = 1.1;
      break;
    }
    case 'boar': {
      bx(0.4, 0.38, 0.66, B, 0, 0.42, 0);
      bx(0.32, 0.3, 0.26, S, 0, 0.5, 0.42);
      bx(0.18, 0.12, 0.08, shade(S, 0.15), 0, 0.44, 0.58);
      for (const s of [-1, 1]) { const t = put(mesh(new THREE.ConeGeometry(0.025, 0.14, 4), '#f4f0e0'), 0.08 * s, 0.42, 0.6); t.rotation.x = -0.6; bx(0.06, 0.1, 0.04, S, 0.12 * s, 0.68, 0.38); }
      eyes(0.58, 0.555, 0.09, 0.045);
      for (let i = 0; i < 5; i++) put(mesh(new THREE.ConeGeometry(0.03, 0.1, 4), A), 0, 0.65, 0.25 - i * 0.12);
      for (const x of [-0.13, 0.13]) for (const z of [-0.22, 0.22]) leg(x, z, 0.24, 0.1, A);
      parts.height = 0.8;
      break;
    }
    case 'ape': {
      // Simio (el Ōzaru, Detective Chimp): encorvado, brazos largos, cara clara con hocico
      bx(0.5, 0.56, 0.4, B, 0, 0.72, 0);
      bx(0.36, 0.34, 0.32, B, 0, 1.12, 0.06);
      bx(0.26, 0.22, 0.06, S, 0, 1.1, 0.22);
      bx(0.18, 0.1, 0.08, shade(S, -0.05), 0, 1.02, 0.27);
      eyes(1.16, 0.255, 0.07);
      if (spec.mouth === 'teeth' || spec.mouth === 'fangs') teeth(1.0, 0.31, 0.14, 4);
      for (const s of [-1, 1]) { bx(0.14, 0.62, 0.14, B, 0.33 * s, 0.6, 0.05); bx(0.16, 0.1, 0.18, S, 0.33 * s, 0.27, 0.07); leg(0.13 * s, 0, 0.42, 0.15, B); bx(0.1, 0.1, 0.06, S, 0.2 * s, 1.16, 0.04); }
      if (spec.tail) tailOf(spec.tail, 0.5, -0.2, 0.5, 4, 0.05);
      parts.height = 1.35;
      break;
    }
    case 'bat': {
      bx(0.36, 0.5, 0.26, B, 0, 0.75, 0);
      bx(0.3, 0.26, 0.26, S, 0, 1.12, 0.02);
      for (const s of [-1, 1]) { const e = put(mesh(new THREE.ConeGeometry(0.07, 0.22, 4), S), 0.11 * s, 1.34, 0); e.rotation.z = -0.2 * s; }
      bx(0.12, 0.06, 0.08, shade(S, -0.1), 0, 1.04, 0.16);
      teeth(1.0, 0.18, 0.1, 3);
      eyes(1.15, 0.155, 0.07);
      wings(1.0, -0.06, 0.6, A, shade(A, -0.15));
      for (const s of [-1, 1]) leg(0.1 * s, 0, 0.5, 0.1, A);
      parts.height = 1.45;
      break;
    }
    case 'dragon': {
      // Dragón alado (el simbionte de Knull, Cymbal): cuello largo, cuernos, alas grandes y cola con púas
      bx(0.5, 0.42, 0.8, B, 0, 0.62, 0);
      for (let i = 0; i < 3; i++) bx(0.24 - i * 0.03, 0.22, 0.22, B, 0, 0.82 + i * 0.16, 0.38 + i * 0.1);
      bx(0.3, 0.24, 0.42, S, 0, 1.36, 0.72);
      bx(0.26, 0.08, 0.36, shade(S, -0.15), 0, 1.22, 0.76);
      teeth(1.28, 0.92, 0.22, 6);
      eyes(1.44, 0.93, 0.1, 0.06);
      for (const s of [-1, 1]) { const h = put(mesh(new THREE.ConeGeometry(0.045, 0.3, 4), A), 0.1 * s, 1.58, 0.56); h.rotation.x = -0.8; }
      wings(1.05, -0.05, 0.9, A, shade(B, -0.1));
      for (const x of [-0.18, 0.18]) for (const z of [-0.28, 0.28]) leg(x, z, 0.42, 0.14, A);
      tailOf(B, 0.6, -0.4, 1.0, 5, 0.12);
      for (let i = 0; i < 7; i++) put(mesh(new THREE.ConeGeometry(0.04, 0.12, 4), A), 0, 0.92 - i * 0.03, 0.3 - i * 0.2);
      parts.height = 1.7;
      break;
    }
    case 'ptero': case 'bird': {
      const ptero = spec.species === 'ptero';
      put(mesh(ico(0.24, 1), B), 0, 0.55, 0).scale.set(0.9, 0.9, 1.2);
      put(mesh(ico(0.16, 1), S), 0, 0.86, 0.2);
      const beak = put(mesh(new THREE.ConeGeometry(0.06, ptero ? 0.42 : 0.16, 4), A), 0, 0.84, ptero ? 0.5 : 0.36); beak.rotation.x = Math.PI / 2;
      if (ptero) { const crest = put(mesh(new THREE.ConeGeometry(0.05, 0.3, 4), A), 0, 0.98, 0.06); crest.rotation.x = -1.2; }
      eyes(0.9, 0.33, 0.08, 0.05);
      wings(0.66, 0, ptero ? 0.9 : 0.5, shade(B, -0.1), ptero ? shade(S, -0.1) : B);
      for (const s of [-1, 1]) leg(0.08 * s, 0, 0.3, 0.05, A);
      bx(0.16, 0.04, 0.24, shade(B, -0.15), 0, 0.5, -0.32);
      parts.height = 1.1;
      break;
    }
    case 'insect': case 'spider': {
      // Insecto (la Horda) y araña (los demonios araña): cuerpo en segmentos, muchas patas, mandíbulas
      const spider = spec.species === 'spider';
      put(mesh(ico(spider ? 0.32 : 0.24, 1), B), 0, 0.42, -0.25).scale.set(1, 0.85, 1.2);
      put(mesh(ico(0.18, 1), shade(B, 0.06)), 0, 0.42, 0.1);
      put(mesh(ico(0.15, 1), S), 0, 0.46, 0.34);
      for (const s of [-1, 1]) { const m = put(mesh(new THREE.ConeGeometry(0.03, 0.14, 4), A), 0.06 * s, 0.38, 0.5); m.rotation.x = 1.8; }
      for (const [x, z] of [[-0.06, 0.47], [0.06, 0.47], [-0.1, 0.43], [0.1, 0.43]]) bx(0.04, 0.04, 0.03, glow ? E : '#c0101a', x, 0.52, z);
      const n = spider ? 4 : 3;
      for (const s of [-1, 1]) for (let i = 0; i < n; i++) {
        const z = 0.18 - i * 0.14;
        const up = bx(0.34, 0.07, 0.07, A, 0.24 * s, 0.56, z); up.rotation.z = -0.6 * s;
        bx(0.07, 0.42, 0.07, A, 0.44 * s, 0.22, z);
      }
      if (!spider) for (const s of [-1, 1]) { const w = put(mesh(box(0.3, 0.02, 0.4), '#d8e0f0', { transparent: 0.5 }), 0.18 * s, 0.68, -0.2); w.rotation.z = 0.3 * s; }
      parts.height = 0.9;
      break;
    }
    case 'rat': {
      bx(0.34, 0.52, 0.26, B, 0, 0.68, 0);
      bx(0.26, 0.24, 0.28, S, 0, 1.06, 0.06);
      bx(0.14, 0.12, 0.18, shade(S, 0.08), 0, 1.0, 0.26);
      bx(0.05, 0.04, 0.03, '#ff8aa0', 0, 1.04, 0.36);
      for (const s of [-1, 1]) bx(0.12, 0.12, 0.03, '#ffb0c0', 0.14 * s, 1.24, 0.02);
      teeth(0.95, 0.35, 0.06, 2);
      eyes(1.12, 0.205, 0.07, 0.05);
      for (const s of [-1, 1]) { bx(0.08, 0.4, 0.08, B, 0.22 * s, 0.68, 0.06); leg(0.09 * s, 0, 0.42, 0.1, A); }
      tailOf('#ff9ab0', 0.4, -0.15, 0.6, 5, 0.03);
      parts.height = 1.3;
      break;
    }
    case 'bull': case 'elephant': {
      const ele = spec.species === 'elephant';
      bx(0.56, 0.5, 0.86, B, 0, 0.66, 0);
      bx(0.4, 0.38, 0.34, S, 0, 0.86, 0.52);
      if (ele) { for (let i = 0; i < 4; i++) bx(0.12 - i * 0.015, 0.12, 0.12, S, 0, 0.7 - i * 0.12, 0.72 + i * 0.02); for (const s of [-1, 1]) bx(0.04, 0.34, 0.3, shade(S, -0.08), 0.24 * s, 0.9, 0.42); for (const s of [-1, 1]) { const t = put(mesh(new THREE.ConeGeometry(0.03, 0.22, 4), '#f4f0e0'), 0.1 * s, 0.66, 0.72); t.rotation.x = 1.2; } }
      else { for (const s of [-1, 1]) { const h = put(mesh(new THREE.ConeGeometry(0.05, 0.32, 4), '#f4f0e0'), 0.24 * s, 1.08, 0.5); h.rotation.z = -1.1 * s; } bx(0.2, 0.16, 0.1, shade(S, 0.12), 0, 0.78, 0.72); }
      eyes(0.94, 0.695, 0.13);
      for (const x of [-0.18, 0.18]) for (const z of [-0.3, 0.3]) leg(x, z, 0.42, 0.16, A);
      parts.height = 1.15;
      break;
    }
    case 'horse': {
      // Caballo: cuerpo largo, cuello alto, crin y cola del color de acento
      bx(0.36, 0.36, 0.86, B, 0, 0.78, 0);
      const neck = bx(0.2, 0.42, 0.2, B, 0, 1.08, 0.4); neck.rotation.x = 0.45;
      bx(0.2, 0.2, 0.38, S, 0, 1.3, 0.6);
      bx(0.06, 0.34, 0.08, A, 0, 1.18, 0.34).rotation.x = 0.45;
      eyes(1.36, 0.7, 0.09, 0.045);
      for (const s of [-1, 1]) put(mesh(new THREE.ConeGeometry(0.04, 0.12, 4), S), 0.07 * s, 1.46, 0.5);
      for (const x of [-0.12, 0.12]) for (const z of [-0.32, 0.32]) leg(x, z, 0.6, 0.09, shade(B, -0.1));
      const t = put(mesh(box(0.08, 0.42, 0.08), A), 0, 0.68, -0.48); t.rotation.x = -0.4;
      parts.height = 1.5;
      break;
    }
    case 'bike': {
      // Moto (o cualquier vehículo de dos ruedas): dos ruedas, chasis, asiento y manubrio
      for (const z of [-0.36, 0.36]) { const w = put(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 10), '#1a1a1e'), 0, 0.2, z); w.rotation.z = Math.PI / 2; }
      bx(0.2, 0.18, 0.7, B, 0, 0.42, 0);
      bx(0.24, 0.08, 0.3, S, 0, 0.56, -0.1);
      bx(0.42, 0.04, 0.04, A, 0, 0.7, 0.3);
      bx(0.14, 0.14, 0.06, glow ? E : '#fff2a8', 0, 0.5, 0.46);
      parts.height = 0.75;
      break;
    }
    case 'car': {
      // Auto o nave baja: caja con cuatro ruedas y cabina
      for (const x of [-0.3, 0.3]) for (const z of [-0.36, 0.36]) { const w = put(mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 10), '#1a1a1e'), x, 0.15, z); w.rotation.z = Math.PI / 2; }
      bx(0.62, 0.22, 1.0, B, 0, 0.32, 0);
      bx(0.5, 0.2, 0.46, S, 0, 0.54, -0.08);
      bx(0.5, 0.04, 0.06, A, 0, 0.36, 0.52);
      for (const s of [-1, 1]) bx(0.1, 0.08, 0.04, glow ? E : '#fff2a8', 0.22 * s, 0.34, 0.52);
      parts.height = 0.75;
      break;
    }
    case 'brute': default: {
      // Bruto (desviantes, demonios del Limbo, Yakon): encorvado, hombros enormes, brazos hasta el suelo
      bx(0.62, 0.5, 0.42, B, 0, 0.86, 0);
      bx(0.42, 0.3, 0.34, B, 0, 0.56, 0);
      bx(0.3, 0.28, 0.3, S, 0, 1.14, 0.18);
      teeth(1.03, 0.34, 0.22, 6);
      eyes(1.18, 0.335, 0.08);
      if (spec.ears === 'horn' || spec.accessories?.includes('horns')) for (const s of [-1, 1]) { const h = put(mesh(new THREE.ConeGeometry(0.05, 0.26, 4), spec.accessoryColor ?? A), 0.14 * s, 1.36, 0.14); h.rotation.z = -0.4 * s; }
      for (const s of [-1, 1]) { bx(0.18, 0.7, 0.18, B, 0.42 * s, 0.6, 0.06); bx(0.22, 0.14, 0.22, S, 0.42 * s, 0.2, 0.08); leg(0.16 * s, 0, 0.4, 0.18, A); }
      parts.height = 1.4;
    }
  }
}

// ----- Objetos del mundo -----

/** Contenedor temático (data/chests.ts): la forma dice qué trae; el material, la rareza. */
function buildChestLP(st: ChestStyle): THREE.Group {
  const g = new THREE.Group();
  const lid = new THREE.Group();
  const gold = st.tier >= 2 ? '#ffd23d' : st.tier === 1 ? '#c8ccd8' : st.trim;
  const add = (o: THREE.Object3D, x: number, y: number, z: number) => { o.position.set(x, y, z); g.add(o); return o; };
  switch (st.model) {
    case 'caja': {
      // Caja de madera o metal con tablas, refuerzos en las esquinas y una franja con el color de la organización
      add(mesh(box(0.6, 0.4, 0.44), st.body), 0, 0.2, 0);
      for (const y of [0.08, 0.32]) add(mesh(box(0.62, 0.04, 0.46), shade(st.body, -0.12)), 0, y, 0);
      for (const x of [-0.29, 0.29]) for (const z of [-0.21, 0.21]) add(mesh(box(0.05, 0.42, 0.05), gold), x, 0.21, z);
      add(mesh(box(0.3, 0.12, 0.02), st.trim, { emissive: 0.2 }), 0, 0.2, 0.225);
      lid.position.set(0, 0.4, -0.22);
      const top = mesh(box(0.62, 0.06, 0.46), shade(st.body, 0.06)); top.position.set(0, 0.03, 0.22); lid.add(top);
      break;
    }
    case 'capsula': {
      // Cápsula Hoipoi / de Krypton: un cilindro acostado con tapas redondas
      const c = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.5, 10), st.body); c.rotation.z = Math.PI / 2; add(c, 0, 0.18, 0);
      for (const x of [-0.25, 0.25]) { const cap = mesh(new THREE.SphereGeometry(0.17, 10, 6), st.trim); cap.scale.set(0.5, 1, 1); add(cap, x, 0.18, 0); }
      add(mesh(box(0.08, 0.36, 0.36), st.trim), 0, 0.18, 0);
      add(mesh(box(0.06, 0.06, 0.02), gold, { emissive: 0.6 }), 0, 0.3, 0.18);
      lid.position.set(0, 0.35, 0);
      const btn = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 8), '#ff3b2e', { emissive: 0.4 }); btn.position.y = 0.02; lid.add(btn);
      break;
    }
    case 'maletin': {
      // Maletín plano con asa y cierres
      add(mesh(box(0.6, 0.18, 0.4), st.body), 0, 0.09, 0);
      add(mesh(box(0.62, 0.03, 0.42), st.trim), 0, 0.18, 0);
      for (const x of [-0.18, 0.18]) add(mesh(box(0.06, 0.06, 0.03), gold, { emissive: 0.3 }), x, 0.18, 0.21);
      lid.position.set(0, 0.195, -0.2);
      const top = mesh(box(0.6, 0.1, 0.4), shade(st.body, 0.05)); top.position.set(0, 0.05, 0.2); lid.add(top);
      const handle = mesh(new THREE.TorusGeometry(0.07, 0.015, 4, 8, Math.PI), st.trim); handle.position.set(0, 0.1, 0.2); lid.add(handle);
      break;
    }
    case 'arcon': {
      // Arcón grande de tapa curva, con herrajes
      add(mesh(box(0.66, 0.34, 0.44), st.body), 0, 0.17, 0);
      for (const x of [-0.24, 0, 0.24]) add(mesh(box(0.05, 0.36, 0.46), gold), x, 0.17, 0);
      add(mesh(box(0.12, 0.14, 0.04), gold, { emissive: 0.4 }), 0, 0.3, 0.23);
      lid.position.set(0, 0.34, -0.22);
      const dome = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.66, 10, 1, false, 0, Math.PI), shade(st.body, 0.06));
      dome.rotation.z = Math.PI / 2; dome.rotation.y = Math.PI / 2; dome.position.set(0, 0, 0.22); dome.scale.set(1, 1, 0.6); lid.add(dome);
      break;
    }
    case 'urna': {
      // Urna, relicario o vitrina: base, cuerpo redondeado y tapa con remate brillante
      add(mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.08, 8), st.trim), 0, 0.04, 0);
      add(mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.36, 8), st.body), 0, 0.26, 0);
      add(mesh(new THREE.TorusGeometry(0.19, 0.025, 4, 10), gold), 0, 0.36, 0).rotation.x = Math.PI / 2;
      lid.position.set(0, 0.44, -0.18);
      const cap = mesh(new THREE.ConeGeometry(0.2, 0.16, 8), st.trim); cap.position.set(0, 0.08, 0.18); lid.add(cap);
      const orb = mesh(ico(0.06, 1), gold, { emissive: 0.8 }); orb.position.set(0, 0.2, 0.18); lid.add(orb);
      break;
    }
    default: {
      // Cofre clásico
      add(mesh(box(0.56, 0.32, 0.4), st.body), 0, 0.16, 0);
      for (const x of [-0.24, 0.24]) add(mesh(box(0.05, 0.34, 0.42), shade(st.trim, -0.1)), x, 0.17, 0);
      add(mesh(box(0.1, 0.12, 0.04), gold, { emissive: 0.3 }), 0, 0.3, 0.21);
      lid.position.set(0, 0.32, -0.2);
      const top = mesh(box(0.58, 0.14, 0.42), shade(st.body, 0.08)); top.position.set(0, 0.07, 0.2); lid.add(top);
    }
  }
  g.add(lid);
  // Los dorados brillan un poco; los relicarios tienen un aura
  if (st.tier >= 2) { const glow = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.02, 16), gold, { emissive: 1, transparent: 0.25 }); glow.position.y = 0.01; glow.castShadow = false; g.add(glow); }
  if (st.tier === 3) { const beam = mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.2, 6), st.trim, { emissive: 1, transparent: 0.3 }); beam.position.y = 1.3; beam.castShadow = false; g.add(beam); }
  g.userData.lid = lid;
  return g;
}

function buildCollectibleLP(color: string): THREE.Group {
  const g = new THREE.Group();
  const gem = mesh(new THREE.OctahedronGeometry(0.18, 0), color, { emissive: 0.7 });
  gem.position.y = 0.55;
  gem.name = 'spin';
  const glow = mesh(new THREE.IcosahedronGeometry(0.3, 1), color, { emissive: 1, transparent: 0.15 });
  glow.position.y = 0.55;
  glow.castShadow = false;
  const beam = mesh(new THREE.CylinderGeometry(0.03, 0.03, 3, 4), color, { emissive: 1, transparent: 0.25 });
  beam.position.y = 1.8; beam.castShadow = false;
  g.add(gem, glow, beam);
  return g;
}

function buildPortalLP(color: string, sealed: boolean): THREE.Group {
  const g = new THREE.Group();
  const base = mesh(new THREE.CylinderGeometry(0.62, 0.72, 0.16, 8), '#3a3550'); base.position.y = 0.08;
  const ring = mesh(new THREE.TorusGeometry(0.55, 0.08, 5, 10), color, { emissive: sealed ? 0.1 : 0.6 });
  ring.position.y = 0.85;
  const disc = mesh(new THREE.CircleGeometry(0.5, 10), color, { emissive: sealed ? 0.2 : 1.2, transparent: sealed ? 0.4 : 0.55 });
  disc.position.y = 0.85; disc.castShadow = false;
  disc.name = 'spin';
  g.add(base, ring, disc);
  if (sealed) {
    for (const r of [0.7, -0.7]) { const bar = mesh(box(1.2, 0.08, 0.08), '#22202e'); bar.position.y = 0.85; bar.rotation.z = r; g.add(bar); }
  }
  return g;
}

function buildSignLP(model: 'sign' | 'altar' | 'terminal' | 'tower' | 'grieta' | 'x'): THREE.Group {
  const g = new THREE.Group();
  if (model === 'altar') {
    const a = mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.3, 7), '#b8ac94'); a.position.y = 0.15;
    const b = mesh(new THREE.CylinderGeometry(0.3, 0.38, 0.25, 7), '#d4c8ae'); b.position.y = 0.42;
    const c = mesh(new THREE.OctahedronGeometry(0.12, 0), '#ffe680', { emissive: 0.6 }); c.position.y = 0.7; c.name = 'spin';
    g.add(a, b, c);
  } else if (model === 'grieta') {
    // Entrada de cueva oculta (data/story/cuevas.ts): rocas apiladas con una abertura oscura
    for (const [x, z, s, c] of [[-0.38, 0, 0.42, '#6a6458'], [0.38, 0.02, 0.4, '#5a5448'], [0, -0.12, 0.5, '#7a7466'], [-0.2, 0.1, 0.28, '#8a8476'], [0.25, -0.05, 0.3, '#6a6458']] as const) {
      const r = mesh(new THREE.DodecahedronGeometry(s, 0), c); r.position.set(x, s * 0.7, z); g.add(r);
    }
    const hole = mesh(new THREE.CircleGeometry(0.22, 8), '#05050a'); hole.position.set(0, 0.28, 0.33); g.add(hole);
  } else if (model === 'x') {
    // X del mapa del tesoro: dos tablas rojas cruzadas sobre tierra removida
    const dirt = mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.08, 8), '#6a4a2a'); dirt.position.y = 0.04; g.add(dirt);
    for (const a of [Math.PI / 4, -Math.PI / 4]) { const p = mesh(box(0.7, 0.05, 0.12), '#e83a3a', { emissive: 0.4 }); p.position.y = 0.11; p.rotation.y = a; g.add(p); }
    const shovel = mesh(box(0.05, 0.6, 0.05), '#8a6a3a'); shovel.position.set(0.32, 0.32, -0.2); shovel.rotation.z = 0.3; g.add(shovel);
  } else if (model === 'tower') {
    const t = mesh(new THREE.CylinderGeometry(0.28, 0.38, 7, 8), '#e8e0d0'); t.position.y = 3.5;
    const top = mesh(new THREE.CylinderGeometry(0.6, 0.35, 0.5, 8), '#d4a85a'); top.position.y = 7.2;
    const roof = mesh(new THREE.ConeGeometry(0.5, 0.6, 8), '#c0392b'); roof.position.y = 7.75;
    g.add(t, top, roof);
  } else {
    const post = mesh(box(0.08, 0.6, 0.08), '#6a4a2a'); post.position.y = 0.3;
    const plank = mesh(box(0.5, 0.3, 0.06), '#a07a4a'); plank.position.y = 0.6;
    g.add(post, plank);
  }
  return g;
}

/** Marcador sobre enemigos y NPCs en exploración. */
function buildMarkerLP(color: string, kind: 'talk' | 'enemy' | 'boss'): THREE.Group {
  const g = new THREE.Group();
  if (kind === 'talk') {
    const m = mesh(new THREE.OctahedronGeometry(0.1, 0), color, { emissive: 0.9 });
    m.scale.set(1, 1.6, 1);
    g.add(m);
  } else {
    const m = mesh(new THREE.ConeGeometry(kind === 'boss' ? 0.16 : 0.1, 0.22, 4), color, { emissive: 0.9 });
    m.rotation.x = Math.PI;
    g.add(m);
    if (kind === 'boss') {
      const crown = mesh(new THREE.TorusGeometry(0.17, 0.035, 4, 8), '#ffd23d', { emissive: 0.8 });
      crown.rotation.x = Math.PI / 2; crown.position.y = 0.16;
      g.add(crown);
    }
  }
  g.name = 'marker';
  return g;
}

/** Salida a otra zona: un arco de piedra con un velo de color. */
function buildExitLP(color: string, locked: boolean): THREE.Group {
  const g = new THREE.Group();
  for (const x of [-0.42, 0.42]) { const p = mesh(box(0.16, 1.2, 0.16), '#8a8070'); p.position.set(x, 0.6, 0); g.add(p); }
  const top = mesh(box(1.04, 0.16, 0.2), '#a09480'); top.position.y = 1.24;
  const veil = mesh(new THREE.PlaneGeometry(0.68, 1.1), color, { emissive: locked ? 0.1 : 0.9, transparent: locked ? 0.25 : 0.45 });
  veil.position.y = 0.6; veil.castShadow = false;
  veil.material = veil.material.clone();
  veil.material.side = THREE.DoubleSide;
  g.add(top, veil);
  const arrow = mesh(new THREE.ConeGeometry(0.1, 0.2, 4), color, { emissive: 0.9 });
  arrow.rotation.x = Math.PI; arrow.position.y = 1.62; arrow.name = 'marker';
  g.add(arrow);
  return g;
}

/** Tablón de encargos. */
function buildBoardLP(): THREE.Group {
  const g = new THREE.Group();
  for (const x of [-0.36, 0.36]) { const p = mesh(box(0.08, 1, 0.08), '#6a4a2a'); p.position.set(x, 0.5, 0); g.add(p); }
  const plank = mesh(box(0.86, 0.56, 0.06), '#a07a4a'); plank.position.y = 0.78;
  const roof = mesh(box(1, 0.08, 0.26), '#7a3a2a'); roof.position.y = 1.1;
  g.add(plank, roof);
  [['#f4efe4', -0.2, 0.86], ['#ffe680', 0.16, 0.82], ['#f4efe4', -0.05, 0.66], ['#ffb0b0', 0.24, 0.64]].forEach(([c, x, y]) => {
    const n = mesh(box(0.2, 0.16, 0.01), c as string); n.position.set(x as number, y as number, 0.04); g.add(n);
  });
  const mk = buildMarkerLP('#ffd23d', 'talk'); mk.position.y = 1.45; g.add(mk);
  return g;
}

/** Marcador del objetivo del diario: haz de luz dorado con un rombo que gira. */
function buildBeaconLP(color = '#ffd23d'): THREE.Group {
  const g = new THREE.Group();
  const beam = mesh(new THREE.CylinderGeometry(0.06, 0.18, 6, 6, 1, true), color, { emissive: 1, transparent: 0.22 });
  beam.position.y = 3; beam.castShadow = false;
  const gem = mesh(new THREE.OctahedronGeometry(0.16, 0), color, { emissive: 1 });
  gem.position.y = 2.2; gem.scale.set(1, 1.5, 1); gem.name = 'spin';
  const ring = mesh(new THREE.TorusGeometry(0.42, 0.03, 4, 16), color, { emissive: 1, transparent: 0.6 });
  ring.rotation.x = Math.PI / 2; ring.position.y = 0.05; ring.castShadow = false;
  g.add(beam, gem, ring);
  g.userData.beacon = true;
  return g;
}

// ----- Versiones voxel de los objetos del mundo (world/voxel.ts) -----
export function buildChest(st: ChestStyle = DEFAULT_CHEST): THREE.Group { return voxelizeObject(() => buildChestLP(st), `chest:${st.id}`); }
export function buildCollectible(color: string): THREE.Group { return voxelizeObject(() => buildCollectibleLP(color), `gem:${color}`); }
export function buildPortal(color: string, sealed: boolean): THREE.Group { return voxelizeObject(() => buildPortalLP(color, sealed), `portal:${color}:${sealed}`); }
export function buildSign(model: 'sign' | 'altar' | 'terminal' | 'tower' | 'grieta' | 'x'): THREE.Group { return voxelizeObject(() => buildSignLP(model), `sign:${model}`); }
export function buildMarker(color: string, kind: 'talk' | 'enemy' | 'boss'): THREE.Group { return voxelizeObject(() => buildMarkerLP(color, kind), `marker:${color}:${kind}`); }
export function buildExit(color: string, locked: boolean): THREE.Group { return voxelizeObject(() => buildExitLP(color, locked), `exit:${color}:${locked}`); }
export function buildBoard(): THREE.Group { return voxelizeObject(() => buildBoardLP(), 'board'); }
export function buildBeacon(color = '#ffd23d'): THREE.Group { return voxelizeObject(() => buildBeaconLP(color), `beacon:${color}`); }
