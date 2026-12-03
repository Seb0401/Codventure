// Ambiente vivo del mapa voxel (sesión 13): lo que el usuario eligió.
//  - Vida en pueblos: humo de chimeneas, faroles que titilan, banderas que flamean y animales chicos (gallinas,
//    gatos) que deambulan cerca de las casas.
//  - Cielo vivo: nubes de cubos que pasan (y dan sombra), bandadas de pájaros y estrellas de noche.
// Todo es visual (Math.random está bien aquí: no toca el estado del juego).
import * as THREE from 'three';
import type { GameMap } from './map';
import { camView } from '../engine/engine';
import { Vox, shadeC } from './voxel';
import { P } from './voxprops';

const UP = new THREE.Vector3(0, 1, 0);

interface Puff { i: number; t: number; life: number; x: number; y: number; z: number; dx: number; dz: number }
interface Critter { obj: THREE.Group; x: number; z: number; tx: number; tz: number; home: [number, number]; wait: number; hop: number }
interface Flock { cx: number; cz: number; r: number; h: number; speed: number; birds: THREE.Group[]; phase: number }

const critterCache = new Map<string, THREE.Group>();
function critterModel(kind: 'gallina' | 'gato', color: string): THREE.Group {
  const key = `${kind}:${color}`;
  let g = critterCache.get(key);
  if (!g) {
    const v = new Vox();
    if (kind === 'gallina') {
      v.box(-2, 1, -2, 4, 3, 5, color); v.box(-1, 4, 2, 2, 2, 2, color);
      v.set(0, 6, 2, '#e8323c'); v.set(-1, 6, 3, '#e8323c'); v.set(0, 4, 4, '#ffb02e'); v.set(-1, 4, 4, '#ffb02e');
      v.set(-1, 5, 3, '#111'); v.set(0, 5, 3, '#111');
      v.box(-2, 3, -3, 4, 2, 1, shadeC(color, -0.1));
      v.set(-1, 0, 0, '#ffb02e'); v.set(0, 0, 0, '#ffb02e');
    } else {
      v.box(-2, 1, -3, 4, 3, 6, color); v.box(-2, 3, 3, 4, 3, 3, color);
      v.set(-2, 6, 4, color); v.set(1, 6, 4, color); v.set(-1, 4, 6, '#2a2a20'); v.set(0, 4, 6, '#2a2a20');
      v.box(-1, 0, 2, 1, 1, 1, color); v.box(0, 0, 2, 1, 1, 1, color); v.box(-1, 0, -3, 1, 1, 1, color); v.box(0, 0, -3, 1, 1, 1, color);
      for (let i = 0; i < 4; i++) v.set(0, 3 + i, -4 - (i > 1 ? 1 : 0), shadeC(color, -0.08));
    }
    g = v.mesh(P * 0.7);
    g.traverse((o) => { o.userData.shared = true; });
    critterCache.set(key, g);
  }
  return g.clone();
}

export class Ambient {
  group = new THREE.Group();
  private last = -1;
  private puffs: Puff[] = [];
  private smoke: THREE.InstancedMesh | null = null;
  private lanterns: THREE.InstancedMesh | null = null;
  private lanternN = 0;
  private flags: { obj: THREE.Group; strips: THREE.Object3D[] }[] = [];
  private critters: Critter[] = [];
  private clouds: THREE.Group[] = [];
  private tmp = new THREE.Vector3();
  private flocks: Flock[] = [];
  private stars: THREE.Points | null = null;
  readonly night: boolean;
  private m4 = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private col = new THREE.Color();

  constructor(private map: GameMap) {
    const sky = new THREE.Color(map.def.theme.sky ?? '#87ceeb');
    this.night = sky.getHSL({ h: 0, s: 0, l: 0 }).l < 0.16;
    this.buildTown();
    this.buildSky();
  }

  // ----- Pueblos -----

  private buildTown() {
    const { chimneys, flags, houses } = this.map.spots;
    // Humo: 7 bocanadas por chimenea, todas en una sola malla
    const perChimney = 7;
    const nSmoke = Math.min(chimneys.length, 60) * perChimney;
    if (nSmoke) {
      this.smoke = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: '#d8d8dc', roughness: 1, transparent: true, opacity: 0.75 }), nSmoke);
      this.smoke.frustumCulled = false;
      chimneys.slice(0, 60).forEach((c, ci) => {
        for (let k = 0; k < perChimney; k++) this.puffs.push({ i: ci * perChimney + k, t: (k / perChimney) * 3.2, life: 3.2, x: c.x, y: c.y, z: c.z, dx: 0, dz: 0 });
      });
      this.group.add(this.smoke);
    }
    // Faroles: uno al lado de casi cada casa, en una esquina de una casilla de calle
    const spots: THREE.Vector3[] = [];
    for (const [hx, hz] of houses) {
      if ((hx * 7 + hz * 3) % 3 === 0) continue;
      for (const [dx, dz] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
        const x = hx + dx, z = hz + dz;
        if (!this.map.walkable(x, z)) continue;
        spots.push(new THREE.Vector3(x + (dx ? 0 : 0.38), this.map.heightAt(x, z), z + (dz ? 0 : 0.38)).add(new THREE.Vector3(dx ? -dx * 0.38 : 0, 0, dz ? -dz * 0.38 : 0)));
        break;
      }
    }
    if (spots.length) {
      const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(P, 10 * P, P).translate(0, 5 * P, 0), new THREE.MeshStandardMaterial({ color: '#2e2a26', roughness: 0.9 }), spots.length);
      this.lanterns = new THREE.InstancedMesh(new THREE.BoxGeometry(1.6 * P, 1.8 * P, 1.6 * P), new THREE.MeshBasicMaterial({ color: '#ffffff' }), spots.length);
      const caps = new THREE.InstancedMesh(new THREE.BoxGeometry(2.4 * P, 0.6 * P, 2.4 * P), new THREE.MeshStandardMaterial({ color: '#2e2a26', roughness: 0.9 }), spots.length);
      caps.frustumCulled = false;
      spots.forEach((p, i) => caps.setMatrixAt(i, this.m4.makeTranslation(p.x, p.y + 12.2 * P, p.z)));
      this.group.add(caps);
      spots.forEach((p, i) => {
        posts.setMatrixAt(i, this.m4.makeTranslation(p.x, p.y, p.z));
        this.lanterns!.setMatrixAt(i, this.m4.makeTranslation(p.x, p.y + 11 * P, p.z));
        this.lanterns!.setColorAt(i, this.col.set('#ffd27a'));
      });
      posts.castShadow = true;
      posts.frustumCulled = false; this.lanterns.frustumCulled = false;
      this.lanternN = spots.length;
      this.group.add(posts, this.lanterns);
    }
    // Banderas en los mástiles de los techos planos: tiras que ondulan
    const flagC = [this.map.def.theme.props?.roof ?? '#e8323c', '#ffffff', '#ffd23d', '#3d7aff'];
    for (const f of flags.slice(0, 30)) {
      const obj = new THREE.Group();
      obj.position.copy(f);
      const strips: THREE.Object3D[] = [];
      const c = flagC[Math.floor(Math.abs(f.x * 3 + f.z)) % flagC.length];
      let parent: THREE.Object3D = obj;
      for (let i = 0; i < 5; i++) {
        const s = new THREE.Group();
        s.position.x = i === 0 ? P / 2 : P;
        const m = new THREE.Mesh(new THREE.BoxGeometry(P, 4 * P, P * 0.5).translate(P / 2, -2 * P, 0), new THREE.MeshStandardMaterial({ color: i % 2 ? shadeC(c, -0.08) : c, roughness: 0.9 }));
        m.castShadow = true;
        s.add(m);
        parent.add(s);
        parent = s;
        strips.push(s);
      }
      this.flags.push({ obj, strips });
      this.group.add(obj);
    }
    // Animales: gallinas y gatos cerca de las casas
    const n = Math.min(16, Math.floor(houses.length / 3));
    for (let i = 0; i < n; i++) {
      const [hx, hz] = houses[Math.floor((i * 7919) % houses.length)];
      const free = this.near(hx, hz, 2);
      if (!free) continue;
      const kind = i % 3 === 2 ? 'gato' : 'gallina';
      const color = kind === 'gallina' ? (i % 2 ? '#f4f0e8' : '#a0602a') : ['#e8902a', '#5a5a60', '#f4f0e8'][i % 3];
      const obj = critterModel(kind, color);
      obj.position.set(free[0], this.map.heightAt(free[0], free[1]), free[1]);
      this.group.add(obj);
      this.critters.push({ obj, x: free[0], z: free[1], tx: free[0], tz: free[1], home: [hx, hz], wait: Math.random() * 3, hop: 0 });
    }
  }

  private near(x: number, z: number, r: number): [number, number] | null {
    for (let k = 0; k < 12; k++) {
      const nx = x + Math.round((Math.random() * 2 - 1) * r), nz = z + Math.round((Math.random() * 2 - 1) * r);
      if (this.map.walkable(nx, nz) && !this.map.blocked.has(`${nx},${nz}`)) return [nx, nz];
    }
    return null;
  }

  // ----- Cielo -----

  private buildSky() {
    const W = this.map.width, H = this.map.height;
    // Nubes: racimos de cubos blancos que cruzan el mapa
    const nClouds = Math.min(28, Math.max(4, Math.round((W * H) / 260)));
    const cloudMat = new THREE.MeshStandardMaterial({ color: this.night ? '#4a5070' : '#ffffff', roughness: 1, transparent: true, opacity: this.night ? 0.5 : 0.92 });
    for (let i = 0; i < nClouds; i++) {
      const g = new THREE.Group();
      const parts = 3 + Math.floor(Math.random() * 4);
      for (let k = 0; k < parts; k++) {
        const w = 1 + Math.random() * 1.6, d = 0.8 + Math.random() * 1.2;
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.35 + Math.random() * 0.35, d), cloudMat);
        m.position.set((k - parts / 2) * 0.9 + Math.random() * 0.4, Math.random() * 0.3, (Math.random() - 0.5) * 1.2);
        m.castShadow = !this.night;
        g.add(m);
      }
      g.position.set(Math.random() * W, Math.max(9, this.map.skyTop + 3) + Math.random() * 3, Math.random() * H);
      g.userData.speed = 0.25 + Math.random() * 0.35;
      this.clouds.push(g);
      this.group.add(g);
    }
    // Pájaros (de día): bandadas que dan vueltas
    if (!this.night) {
      const nFlocks = Math.min(5, Math.max(1, Math.round((W * H) / 1500)));
      const birdMat = new THREE.MeshStandardMaterial({ color: '#2a2a32', roughness: 1 });
      for (let f = 0; f < nFlocks; f++) {
        const flock: Flock = { cx: Math.random() * W, cz: Math.random() * H, r: 4 + Math.random() * 6, h: 6 + Math.random() * 2, speed: 0.25 + Math.random() * 0.2, birds: [], phase: Math.random() * 6 };
        const n = 4 + Math.floor(Math.random() * 4);
        for (let b = 0; b < n; b++) {
          const bird = new THREE.Group();
          const body = new THREE.Mesh(new THREE.BoxGeometry(P * 1.2, P, P * 3), birdMat);
          bird.add(body);
          for (const s of [-1, 1]) {
            const wing = new THREE.Group();
            wing.position.x = s * P * 0.6;
            const wm = new THREE.Mesh(new THREE.BoxGeometry(P * 4, P * 0.5, P * 1.6).translate(s * P * 2, 0, 0), birdMat);
            wing.add(wm);
            wing.name = s < 0 ? 'wl' : 'wr';
            bird.add(wing);
          }
          bird.userData.off = [(b % 3 - 1) * 0.6, (Math.random() - 0.5) * 0.4, -Math.floor(b / 3) * 0.7];
          flock.birds.push(bird);
          this.group.add(bird);
        }
        this.flocks.push(flock);
      }
    }
    // Estrellas (de noche)
    if (this.night) {
      const n = Math.min(1500, Math.round(W * H * 0.35));
      const pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { pos[i * 3] = Math.random() * (W + 40) - 20; pos[i * 3 + 1] = 22 + Math.random() * 14; pos[i * 3 + 2] = Math.random() * (H + 40) - 20; }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      this.stars = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#ffffff', size: 0.14, sizeAttenuation: true, transparent: true, opacity: 0.9, fog: false }));
      this.stars.frustumCulled = false;
      this.group.add(this.stars);
    }
  }

  // ----- Bucle -----

  update(t: number) {
    const dt = this.last < 0 ? 0.016 : Math.min(0.1, t - this.last);
    this.last = t;
    const W = this.map.width, H = this.map.height;
    // Humo
    if (this.smoke) {
      for (const p of this.puffs) {
        p.t += dt;
        if (p.t > p.life) { p.t -= p.life; p.dx = (Math.random() - 0.3) * 0.3; p.dz = (Math.random() - 0.5) * 0.2; }
        const k = p.t / p.life;
        const s = (0.07 + k * 0.16) * (1 - Math.max(0, k - 0.75) * 4);
        this.m4.compose(new THREE.Vector3(p.x + p.dx * k * 3 + Math.sin(t + p.i) * 0.04, p.y + k * 1.6, p.z + p.dz * k * 3), this.q.setFromAxisAngle(UP, k * 2), new THREE.Vector3(s, s, s));
        this.smoke.setMatrixAt(p.i, this.m4);
      }
      this.smoke.instanceMatrix.needsUpdate = true;
    }
    // Faroles que titilan
    if (this.lanterns) {
      for (let i = 0; i < this.lanternN; i++) {
        const f = (this.night ? 1 : 0.8) + Math.sin(t * 9 + i * 1.7) * 0.06 + Math.sin(t * 23 + i) * 0.05;
        this.lanterns.setColorAt(i, this.col.setRGB(1 * f, 0.66 * f, 0.26 * f));
      }
      if (this.lanterns.instanceColor) this.lanterns.instanceColor.needsUpdate = true;
    }
    // Banderas
    for (const f of this.flags) f.strips.forEach((s, i) => { s.rotation.y = Math.sin(t * 4 - i * 0.9 + f.obj.position.x) * 0.35; });
    // Animales
    for (const c of this.critters) {
      if (c.wait > 0) { c.wait -= dt; c.obj.position.y = this.map.heightAt(Math.round(c.x), Math.round(c.z)) + (c.obj.userData.peck ? Math.abs(Math.sin(t * 8)) * 0.02 : 0); continue; }
      const dx = c.tx - c.x, dz = c.tz - c.z, d = Math.hypot(dx, dz);
      if (d < 0.05) {
        c.wait = 1 + Math.random() * 3;
        const n = this.near(c.home[0], c.home[1], 3);
        if (n) { c.tx = n[0] + (Math.random() - 0.5) * 0.5; c.tz = n[1] + (Math.random() - 0.5) * 0.5; }
        continue;
      }
      const sp = Math.min(d, dt * 0.9);
      c.x += (dx / d) * sp; c.z += (dz / d) * sp;
      c.hop += dt * 12;
      c.obj.position.set(c.x, this.map.heightAt(Math.round(c.x), Math.round(c.z)) + Math.abs(Math.sin(c.hop)) * 0.05, c.z);
      c.obj.rotation.y = Math.atan2(dx, dz);
    }
    // Nubes
    for (const c of this.clouds) {
      c.position.x += dt * c.userData.speed;
      if (c.position.x > W + 8) c.position.x = -8;
      // Si la nube queda entre la cámara y lo que mira, se esconde para no tapar la vista
      c.getWorldPosition(this.tmp);
      c.visible = segDist(this.tmp, camView.cam, camView.target) > 4.5;
    }
    // Pájaros
    for (const f of this.flocks) {
      const a = f.phase + t * f.speed;
      const cx = f.cx + Math.cos(a) * f.r, cz = f.cz + Math.sin(a) * f.r;
      const heading = Math.atan2(-Math.sin(a), Math.cos(a)) + Math.PI;
      f.cx += Math.sin(t * 0.05 + f.phase) * dt * 0.3;
      f.cz = Math.max(0, Math.min(H, f.cz + Math.cos(t * 0.04 + f.phase) * dt * 0.3));
      f.birds.forEach((b, i) => {
        const [ox, oy, oz] = b.userData.off as number[];
        const off = new THREE.Vector3(ox, oy, oz).applyAxisAngle(UP, heading);
        b.position.set(cx + off.x, f.h + oy + Math.sin(t * 2 + i) * 0.1, cz + off.z);
        b.rotation.y = heading;
        const flap = Math.sin(t * 10 + i * 1.3) * 0.6;
        b.getObjectByName('wl')!.rotation.z = -flap;
        b.getObjectByName('wr')!.rotation.z = flap;
      });
    }
    if (this.stars) (this.stars.material as THREE.PointsMaterial).opacity = 0.75 + Math.sin(t * 0.8) * 0.15;
  }
}

/** Distancia de un punto al segmento a-b. */
function segDist(p: THREE.Vector3, a: THREE.Vector3, b: THREE.Vector3) {
  const ab = b.clone().sub(a), t = Math.max(0, Math.min(1, p.clone().sub(a).dot(ab) / Math.max(1e-6, ab.lengthSq())));
  return a.clone().addScaledVector(ab, t).distanceTo(p);
}
