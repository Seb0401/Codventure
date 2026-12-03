// Retratos para los diálogos y la HUD: una foto en primer plano del mismo modelo vóxel de cada personaje o monstruo.
// Así cualquier personaje (de cualquier campo, presente o futuro) tiene cara sin dibujar nada a mano.
// Se usa un renderizador propio y chico (no toca la escena del juego) y cada retrato se guarda en caché.
import * as THREE from 'three';
import { buildCharacter } from '../world/models';
import type { ModelSpec } from '../data/types';

const SIZE = 160;
let renderer: THREE.WebGLRenderer | null = null;
const cache = new Map<string, string>();

function getRenderer() {
  if (!renderer) {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1);
    renderer.setSize(SIZE, SIZE, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }
  return renderer;
}

/** Devuelve el retrato como imagen (data URL). `key` identifica al personaje para la caché. */
export function portrait(key: string, spec: ModelSpec): string {
  const hit = cache.get(key);
  if (hit) return hit;
  let url = '';
  try {
    const r = getRenderer();
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight('#fff6e8', '#3a3040', 1.6));
    const sun = new THREE.DirectionalLight('#ffffff', 1.8);
    sun.position.set(1.5, 3, 4);
    scene.add(sun);
    const obj = buildCharacter(spec);
    scene.add(obj);
    obj.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(obj);
    const size = box.getSize(new THREE.Vector3());
    const humanoid = (spec.shape ?? 'humanoid') === 'humanoid';
    // Humanos: la cabeza (arriba). Monstruos: la mitad de arriba del cuerpo.
    const frame = humanoid ? Math.min(size.y * 0.42, 0.75) : Math.max(size.y, size.x) * 0.75;
    const cy = humanoid ? box.max.y - frame * 0.5 : box.min.y + size.y * 0.58;
    const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 50);
    const dist = frame / (2 * Math.tan((30 * Math.PI) / 360)) * 1.05;
    cam.position.set(dist * 0.25, cy + frame * 0.06, dist);
    cam.lookAt(0, cy, 0);
    r.setClearColor(0x000000, 0);
    r.render(scene, cam);
    url = r.domElement.toDataURL('image/png');
  } catch { /* sin WebGL: sin retrato */ }
  cache.set(key, url);
  return url;
}

/** Foto de cuerpo entero de cualquier objeto 3D (la vitrina de la galería), en vista de tres cuartos. */
export function snapshot(key: string, build: () => THREE.Object3D, size = 180): string {
  const hit = cache.get(`snap:${key}`);
  if (hit) return hit;
  let url = '';
  try {
    const r = getRenderer();
    r.setSize(size, size, false);
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight('#fff6e8', '#3a3040', 1.6));
    const sun = new THREE.DirectionalLight('#ffffff', 1.8);
    sun.position.set(2, 4, 3);
    scene.add(sun);
    const obj = build();
    scene.add(obj);
    obj.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(obj);
    const c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
    const R = Math.max(s.x, s.y, s.z) * 0.62;
    const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 500);
    const dist = R / Math.sin((15 * Math.PI) / 180);
    cam.position.set(c.x + dist * 0.55, c.y + dist * 0.35, c.z + dist * 0.76);
    cam.lookAt(c);
    r.setClearColor(0x000000, 0);
    r.render(scene, cam);
    url = r.domElement.toDataURL('image/png');
    r.setSize(SIZE, SIZE, false);
  } catch { /* sin WebGL */ }
  cache.set(`snap:${key}`, url);
  return url;
}
