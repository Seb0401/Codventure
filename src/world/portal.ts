// Portales épicos: un arco de piedra con un remolino de luz que gira, motas que suben, una columna de luz hacia el
// cielo y runas que orbitan. Sirven para las luces del Archivo hacia cada época y para las puertas de las arenas.
// Si está cerrado, el remolino es estática gris y no hay columna de luz. `animatePortal` lo mueve cada cuadro.
import * as THREE from 'three';
import type { ModelSpec } from '../data/types';
import { buildCharacter } from './models';

const spiralCache = new Map<string, THREE.CanvasTexture>();

/** Textura de remolino (espiral de luz) pintada en un canvas. */
function spiral(color: string, locked: boolean): THREE.CanvasTexture {
  const key = `${color}:${locked}`;
  const hit = spiralCache.get(key);
  if (hit) return hit;
  const S = 256;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(S / 2, S / 2, 4, S / 2, S / 2, S / 2);
  grad.addColorStop(0, locked ? '#d8d8e0' : '#ffffff');
  grad.addColorStop(0.25, locked ? '#6a6a78' : color);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, S, S);
  // Brazos de la espiral
  g.globalCompositeOperation = 'lighter';
  for (let arm = 0; arm < 4; arm++) {
    g.beginPath();
    for (let k = 0; k < 120; k++) {
      const t = k / 120, a = arm * (Math.PI / 2) + t * Math.PI * 3, r = t * S * 0.48;
      const x = S / 2 + Math.cos(a) * r, y = S / 2 + Math.sin(a) * r;
      if (k) g.lineTo(x, y); else g.moveTo(x, y);
    }
    g.strokeStyle = locked ? 'rgba(200,200,210,.35)' : 'rgba(255,255,255,.55)';
    g.lineWidth = 10;
    g.stroke();
  }
  // Estática si está cerrado
  if (locked) for (let k = 0; k < 900; k++) { g.fillStyle = `rgba(255,255,255,${Math.random() * 0.25})`; g.fillRect(Math.random() * S, Math.random() * S, 3, 3); }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  spiralCache.set(key, tex);
  return tex;
}

const glow = (color: string, opacity: number) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });

export function buildEpicPortal(color: string, locked: boolean, stone = '#8a7a68'): THREE.Group {
  const root = new THREE.Group();
  const face = new THREE.Group();
  face.rotation.y = Math.PI / 4; // mira hacia la cámara de siempre
  root.add(face);
  const stoneM = new THREE.MeshLambertMaterial({ color: stone });
  const darkM = new THREE.MeshLambertMaterial({ color: new THREE.Color(stone).multiplyScalar(0.7) });
  // Arco: dos columnas, dintel y piedras angulares
  for (const s of [-1, 1]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.2, 0.32), stoneM);
    col.position.set(s * 0.95, 1.1, 0);
    face.add(col);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.46), darkM);
    base.position.set(s * 0.95, 0.11, 0);
    face.add(base);
  }
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.3, 0.4), stoneM);
  top.position.set(0, 2.3, 0);
  face.add(top);
  const key = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.4, 0.44), new THREE.MeshLambertMaterial({ color, emissive: color, emissiveIntensity: locked ? 0.1 : 0.8 }));
  key.position.set(0, 2.32, 0.02);
  face.add(key);
  // Remolino (dos capas que giran en sentidos opuestos)
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.82, 40), new THREE.MeshBasicMaterial({ map: spiral(color, locked), transparent: true, depthWrite: false, blending: locked ? THREE.NormalBlending : THREE.AdditiveBlending, side: THREE.DoubleSide }));
  disc.position.set(0, 1.12, 0);
  disc.name = 'vortex';
  face.add(disc);
  const disc2 = disc.clone();
  disc2.material = (disc.material as THREE.MeshBasicMaterial).clone();
  (disc2.material as THREE.MeshBasicMaterial).opacity = 0.6;
  disc2.scale.setScalar(0.7);
  disc2.name = 'vortex2';
  face.add(disc2);
  // Halo del borde
  const halo = new THREE.Mesh(new THREE.RingGeometry(0.8, 0.95, 40), glow(locked ? '#8a8a98' : color, locked ? 0.3 : 0.7));
  halo.position.set(0, 1.12, 0.01);
  halo.name = 'halo';
  face.add(halo);
  if (!locked) {
    // Columna de luz hacia el cielo
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.9, 9, 20, 1, true), glow(color, 0.16));
    pillar.position.y = 4.5;
    pillar.name = 'pillar';
    root.add(pillar);
    // Luz de verdad que tiñe el suelo
    const light = new THREE.PointLight(color, 2.2, 6, 1.6);
    light.position.set(0, 1.2, 0.4);
    light.name = 'light';
    root.add(light);
  }
  // Motas que suben
  const N = 40;
  const pos = new Float32Array(N * 3);
  const seeds: number[] = [];
  for (let i = 0; i < N; i++) { seeds.push(Math.random()); pos[i * 3] = (Math.random() - 0.5) * 2; pos[i * 3 + 1] = Math.random() * 3; pos[i * 3 + 2] = (Math.random() - 0.5) * 2; }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const motes = new THREE.Points(geo, new THREE.PointsMaterial({ color: locked ? '#b8b8c8' : color, size: 0.09, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending }));
  motes.name = 'motes';
  motes.userData.seeds = seeds;
  root.add(motes);
  // Runas que orbitan
  const runes = new THREE.Group();
  runes.name = 'runes';
  for (let k = 0; k < 6; k++) {
    const r = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), new THREE.MeshBasicMaterial({ color: locked ? '#9a9aa8' : k % 2 ? '#ffffff' : color }));
    const a = (k / 6) * Math.PI * 2;
    r.position.set(Math.cos(a) * 1.35, 0.4 + (k % 3) * 0.6, Math.sin(a) * 1.35);
    runes.add(r);
  }
  root.add(runes);
  root.userData.portal = { locked };
  return root;
}

/** Mueve el portal (llamar cada cuadro). */
export function animatePortal(obj: THREE.Object3D, t: number) {
  if (obj.userData.stair) {
    (obj.userData.stair.mat as THREE.MeshBasicMaterial).opacity = 0.4 + Math.sin(t * 4) * 0.2;
    const c = obj.getObjectByName('chev');
    if (c) c.position.z = -((t * 0.5) % 0.2);
    return;
  }
  const v = obj.getObjectByName('vortex'), v2 = obj.getObjectByName('vortex2');
  const locked = obj.userData.portal?.locked;
  if (v) v.rotation.z = -t * (locked ? 0.6 : 1.6);
  if (v2) v2.rotation.z = t * (locked ? 0.9 : 2.4);
  const halo = obj.getObjectByName('halo');
  if (halo) halo.scale.setScalar(1 + Math.sin(t * 3) * 0.04);
  const pillar = obj.getObjectByName('pillar') as THREE.Mesh | undefined;
  if (pillar) (pillar.material as THREE.MeshBasicMaterial).opacity = 0.12 + Math.sin(t * 2) * 0.05;
  const light = obj.getObjectByName('light') as THREE.PointLight | undefined;
  if (light) light.intensity = 2 + Math.sin(t * 5) * 0.4;
  const runes = obj.getObjectByName('runes');
  if (runes) { runes.rotation.y = t * 0.8; runes.children.forEach((r, k) => { r.rotation.set(t * 2 + k, t * 3, 0); }); }
  const motes = obj.getObjectByName('motes') as THREE.Points | undefined;
  if (motes) {
    const p = motes.geometry.getAttribute('position') as THREE.BufferAttribute;
    const seeds = motes.userData.seeds as number[];
    for (let i = 0; i < seeds.length; i++) {
      const s = seeds[i];
      const y = ((t * (0.4 + s * 0.6) + s * 3) % 3);
      const a = s * 40 + t * (0.5 + s);
      const r = 0.6 + s * 0.6;
      p.setXYZ(i, Math.cos(a) * r, y, Math.sin(a) * r);
    }
    p.needsUpdate = true;
  }
}

/** Marca de una escalera (salida entre pisos): un cuadro de luz en el piso con flechas que laten. */
export function buildStairMark(): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: '#ffe08a', transparent: true, opacity: 0.55, depthWrite: false });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.36, 0.44, 4, 1), mat);
  ring.rotation.set(-Math.PI / 2, 0, Math.PI / 4);
  ring.position.y = 0.06;
  g.add(ring);
  const chev = new THREE.Group();
  chev.name = 'chev';
  for (let i = 0; i < 2; i++) {
    for (const s of [-1, 1]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 0.05), mat);
      bar.position.set(s * 0.07, 0.07, 0.08 - i * 0.16);
      bar.rotation.y = s * 0.7;
      chev.add(bar);
    }
  }
  g.add(chev);
  g.userData.stair = { mat };
  return g;
}

/**
 * Espejo de la Sala de los Ecos: marco de piedra (dorado si el célebre ya está contigo), vidrio violeta que brilla y,
 * delante, una estatuilla del célebre. `south`: está contra la pared sur (mira al norte).
 */
export function buildMirror(model: ModelSpec | undefined, south: boolean, owned: boolean): THREE.Group {
  const g = new THREE.Group();
  const frameC = owned ? '#e8c040' : '#5a4a3a';
  const frame = new THREE.MeshLambertMaterial({ color: frameC });
  const add = (w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; g.add(b); return b; };
  add(0.12, 2, 0.16, -0.5, 1, -0.38, frame); add(0.12, 2, 0.16, 0.5, 1, -0.38, frame);
  add(1.12, 0.14, 0.16, 0, 2.02, -0.38, frame); add(1.12, 0.12, 0.2, 0, 0.06, -0.38, frame);
  add(0.4, 0.14, 0.18, 0, 2.15, -0.38, frame);
  const glass = new THREE.MeshBasicMaterial({ color: owned ? '#ffe9a8' : '#a070ff', transparent: true, opacity: 0.55, depthWrite: false });
  const pane = add(0.88, 1.84, 0.04, 0, 1.04, -0.4, glass);
  pane.castShadow = false;
  pane.name = 'pane';
  if (model) {
    const statue = buildCharacter(model);
    statue.scale.setScalar(0.5 * (model.scale ?? 1));
    statue.position.set(0, 0.1, 0.05);
    g.add(statue);
  }
  add(0.6, 0.1, 0.5, 0, 0.05, 0.05, new THREE.MeshLambertMaterial({ color: '#3a2e28' }));
  g.rotation.y = south ? Math.PI : 0;
  g.userData.mirror = { glass };
  return g;
}
