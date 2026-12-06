// Piezas comunes para dibujar las invocaciones (world/invocaciones.ts e invocaciones2.ts).
import * as THREE from 'three';

export interface Invocacion { obj: THREE.Group; tick: (k: number, t: number) => void }

export const glow = (color: THREE.ColorRepresentation, opacity = 0.8) =>
  new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
export const solid = (color: THREE.ColorRepresentation, emissive?: THREE.ColorRepresentation, ei = 0) =>
  new THREE.MeshStandardMaterial({ color, emissive: emissive ?? '#000000', emissiveIntensity: ei, flatShading: true, roughness: 0.7 });
export const box = (w: number, h: number, d: number, m: THREE.Material) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
export const ball = (r: number, m: THREE.Material, seg = 24) => new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)), m);

/** Entra creciendo (primer 12 %) y se va achicando (último 12 %). */
export const pop = (k: number) => (k < 0.12 ? 1 - (1 - k / 0.12) ** 3 : k > 0.88 ? Math.max(0, (1 - k) / 0.12) : 1);

/** Nube de puntos que brillan (polvo, chispas, estrellas). */
export function motes(n: number, color: string, size: number, spread: (i: number) => THREE.Vector3): THREE.Points {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const v = spread(i); pos.set([v.x, v.y, v.z], i * 3); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending }));
}

/** Rayo quebrado entre dos puntos (se rehace cada cuadro para que chispee). */
export function bolt(a: THREE.Vector3, b: THREE.Vector3, color: string): THREE.Line {
  const g = new THREE.BufferGeometry().setFromPoints([a, b]);
  const line = new THREE.Line(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending }));
  line.userData = { a, b };
  return line;
}
export function rebolt(line: THREE.Line) {
  const { a, b } = line.userData as { a: THREE.Vector3; b: THREE.Vector3 };
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 10; i++) {
    const p = a.clone().lerp(b, i / 10);
    if (i > 0 && i < 10) p.add(new THREE.Vector3((Math.random() - 0.5) * 0.9, (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.9));
    pts.push(p);
  }
  line.geometry.setFromPoints(pts);
}

/** Arma una invocación: arma el contenido en `core` y anima con `anim`; entra y sale con `pop`. */
export function inv(build: (core: THREE.Group, obj: THREE.Group) => (k: number, t: number) => void, popIt = true): Invocacion {
  const obj = new THREE.Group(), core = new THREE.Group();
  obj.add(core);
  const anim = build(core, obj);
  return { obj, tick: (k, t) => { if (popIt) core.scale.setScalar(pop(k)); anim(k, t); } };
}

export const flat = (r: number, m: THREE.Material, y = 0.05) => { const c = new THREE.Mesh(new THREE.CircleGeometry(r, 40), m); c.rotation.x = -Math.PI / 2; c.position.y = y; return c; };
export const ringFlat = (a: number, b: number, m: THREE.Material, y = 0.06) => { const c = new THREE.Mesh(new THREE.RingGeometry(a, b, 48), m); c.rotation.x = -Math.PI / 2; c.position.y = y; return c; };
export const cyl = (r1: number, r2: number, h: number, m: THREE.Material, seg = 12) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m);

