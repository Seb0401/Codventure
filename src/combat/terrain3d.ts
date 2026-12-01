// Lo que se ve del escenario destructible (combat/terrain.ts): un modelo de cubos por objeto, que se agrieta, se
// rompe en pedazos, explota o cae, y las marcas que quedan en el suelo. Cada objeto es su propia malla (no se fusiona
// con el mapa) para poder sacarlo cuando se rompe; las arenas son chicas, así que no pesa.
import * as THREE from 'three';
import { mat } from '../world/models';
import type { GameMap } from '../world/map';
import { dur, fast, sleep } from '../game/clock';
import { PROPS, type PropKind, type Scar, type TerrainFx } from './terrain';
import { key, type CombatState } from './rules';

export interface TerrainHooks {
  debris(x: number, z: number, color: string, n: number): void;
  burst(x: number, z: number, color: string, size: number): void;
  shake(n: number): void;
  flash(color: string, opacity: number): void;
}

/** Color principal de cada objeto (para los pedazos que saltan). */
const MAIN: Record<PropKind, string> = {
  roca: '#8a8a8a', arbol: '#3fa34a', cerca: '#a07a4a', carreta: '#8a6a3a', barril: '#c83a2a', auto: '#3a7ac8', patrulla: '#f0f0f0',
  caja: '#b08850', puesto: '#d8c8a0', poste: '#4a4a52', vidriera: '#9fd8ff', tanque_gas: '#e8e8e8', pilar: '#c8bca8', capsula: '#f4f4f4',
  linterna: '#9a968c', escombro: '#7a7a7a', muro_tierra: '#8a6a48',
};

export class TerrainView {
  group = new THREE.Group();
  private props = new Map<string, THREE.Group>();
  private scars = new Map<string, THREE.Group>();
  /** Fuego, hielo, charcos, suelo maldito y enredaderas (se rearma entero cuando cambia). */
  private ground = new THREE.Group();
  private flames: THREE.Mesh[] = [];
  private sparks: THREE.Mesh[] = [];

  constructor(private map: GameMap, private s: CombatState, private hooks: TerrainHooks) {}

  build() {
    this.group.add(this.ground);
    for (const [k, p] of this.s.props ?? []) {
      const [x, z] = k.split(',').map(Number);
      this.addProp(x, z, p.kind);
    }
  }

  private colors() {
    const t = this.map.def.theme.props ?? {};
    return { tree: t.tree ?? '#3fa34a', trunk: t.trunk ?? '#7a4f2a', rock: t.rock ?? '#8a8a8a' };
  }

  private addProp(x: number, z: number, kind: PropKind) {
    const g = propModel(kind, this.colors(), hash(x, z));
    g.position.set(x, this.map.heightAt(x, z), z);
    g.rotation.y = kind === 'auto' || kind === 'patrulla' || kind === 'carreta' || kind === 'cerca' ? (hash(z, x) > 0.5 ? Math.PI / 2 : 0) : Math.floor(hash(z, x) * 4) * Math.PI / 2;
    g.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    this.group.add(g);
    this.props.set(key(x, z), g);
    return g;
  }

  async play(list: TerrainFx[]) {
    for (const f of list) {
      const k = key(f.x, f.z);
      const g = this.props.get(k);
      switch (f.k) {
        case 'crack': {
          if (!g) break;
          // Agrietado: más oscuro, inclinado y un poco hundido
          g.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && m.userData.c) m.material = mat(shade(m.userData.c, -0.12), m.userData.e ? { emissive: m.userData.e } : {}); });
          g.rotation.z += (hash(f.x + 3, f.z) - 0.5) * 0.18;
          g.rotation.x += (hash(f.z, f.x + 5) - 0.5) * 0.14;
          g.scale.y *= 0.93;
          this.hooks.debris(f.x, f.z, MAIN[this.kindOf(f.x, f.z) ?? 'roca'], 6);
          this.hooks.shake(0.08);
          await sleep(90);
          break;
        }
        case 'break': {
          this.hooks.debris(f.x, f.z, MAIN[f.kind], 18);
          this.hooks.shake(0.18);
          if (g) await this.crumble(g, k);
          break;
        }
        case 'boom': {
          this.hooks.burst(f.x, f.z, '#ff6a1e', 1.8);
          this.hooks.debris(f.x, f.z, '#ffb347', 22);
          this.hooks.debris(f.x, f.z, '#3a2a20', 10);
          this.hooks.flash('#ffb347', 0.45);
          this.hooks.shake(0.55);
          if (g) { this.group.remove(g); this.props.delete(k); }
          await sleep(260);
          break;
        }
        case 'fall': {
          if (!g) break;
          // Cae girando sobre su base hacia (dx, dz) y se parte al tocar el suelo
          const axis = new THREE.Vector3(f.dz, 0, -f.dx).normalize();
          const t0 = performance.now(), ms = dur(380);
          const q0 = g.quaternion.clone();
          await new Promise<void>((res) => {
            const step = () => {
              const t = Math.min(1, (performance.now() - t0) / ms);
              g.quaternion.copy(q0).premultiply(new THREE.Quaternion().setFromAxisAngle(axis, (Math.PI / 2) * t * t));
              if (t < 1 && !fast()) requestAnimationFrame(step); else res();
            };
            step();
          });
          this.hooks.shake(0.35);
          for (let i = 1; i <= f.len; i++) this.hooks.debris(f.x + f.dx * i, f.z + f.dz * i, MAIN[f.kind], 8);
          this.group.remove(g); this.props.delete(k);
          break;
        }
        case 'scar': this.addScar(f.x, f.z, f.scar); break;
        case 'throw': {
          // Arrojadiza: el objeto vuela en arco hasta el blanco y se parte
          if (!g) break;
          this.props.delete(k);
          const from = g.position.clone(), to = new THREE.Vector3(f.tx, this.map.heightAt(f.tx, f.tz) + 0.3, f.tz);
          const t0 = performance.now(), ms = dur(420);
          await new Promise<void>((res) => {
            const step = () => {
              const t = Math.min(1, (performance.now() - t0) / ms);
              g.position.lerpVectors(from, to, t);
              g.position.y += Math.sin(t * Math.PI) * 1.6;
              g.rotation.x += 0.25; g.rotation.z += 0.18;
              if (t < 1 && !fast()) requestAnimationFrame(step); else res();
            };
            step();
          });
          this.hooks.debris(f.tx, f.tz, MAIN[f.kind], 18);
          this.hooks.shake(0.3);
          this.group.remove(g);
          break;
        }
        case 'prop': {
          const m = this.addProp(f.x, f.z, f.kind);
          m.scale.setScalar(0.01);
          const t0 = performance.now();
          const step = () => { const t = Math.min(1, (performance.now() - t0) / 250); m.scale.setScalar(Math.max(0.01, t)); if (t < 1) requestAnimationFrame(step); };
          step();
          break;
        }
      }
    }
  }

  private kindOf(x: number, z: number) { return this.s.props?.get(key(x, z))?.kind; }

  private async crumble(g: THREE.Group, k: string) {
    const t0 = performance.now(), ms = dur(220);
    await new Promise<void>((res) => {
      const step = () => {
        const t = Math.min(1, (performance.now() - t0) / ms);
        g.scale.set(1 + t * 0.15, Math.max(0.01, 1 - t), 1 + t * 0.15);
        if (t < 1 && !fast()) requestAnimationFrame(step); else res();
      };
      step();
    });
    this.group.remove(g);
    this.props.delete(k);
  }

  private addScar(x: number, z: number, sc: Scar) {
    const k = key(x, z);
    const old = this.scars.get(k);
    if (old) this.group.remove(old);
    const g = new THREE.Group();
    const y = this.map.heightAt(x, z) + 0.02;
    const r = (i: number) => hash(x * 3 + i, z * 7 - i);
    const flat = (w: number, d: number, color: string, px: number, pz: number, ry = 0, e = 0, alpha = 1) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.025, d), mat(color, { ...(e ? { emissive: e } : {}), ...(alpha < 1 ? { transparent: alpha } : {}) }));
      m.position.set(px, 0, pz);
      m.rotation.y = ry;
      m.receiveShadow = true;
      g.add(m);
    };
    if (sc.kind === 'grieta') {
      // Rayas oscuras en zigzag
      for (let i = 0; i < 4; i++) flat(0.36, 0.05, '#2a2420', (r(i) - 0.5) * 0.5, (r(i + 9) - 0.5) * 0.5, r(i + 4) * Math.PI);
    } else if (sc.kind === 'zanja') {
      // Surco quemado (o helado) a medias: se sigue viendo el suelo debajo
      flat(0.9, 0.9, sc.color ?? '#2e2620', 0, 0, 0, sc.color === '#bfe8ff' ? 0.2 : 0, 0.45);
      for (let i = 0; i < 3; i++) flat(0.5, 0.06, '#1a1612', (r(i) - 0.5) * 0.6, (r(i + 5) - 0.5) * 0.6, r(i + 2) * Math.PI);
      if (sc.color === '#3a1a10') for (let i = 0; i < 3; i++) flat(0.06, 0.06, '#ff8a2e', (r(i + 7) - 0.5) * 0.7, (r(i + 8) - 0.5) * 0.7, 0, 1.2);
    } else if (sc.kind === 'crater') {
      const disk = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.4, 0.03, 8), mat('#2a2420'));
      g.add(disk);
      // Borde levantado de tierra
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + r(i);
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08 + r(i + 3) * 0.08, 0.16), mat('#6a5a48'));
        m.position.set(Math.cos(a) * 0.44, 0.04, Math.sin(a) * 0.44);
        m.rotation.y = a;
        g.add(m);
      }
    } else if (sc.kind === 'vacio') {
      // Vacío: la casilla se borró; un hueco negro con borde violeta que no se puede pisar
      const hole = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.04, 0.98), new THREE.MeshBasicMaterial({ color: '#05030a' }));
      g.add(hole);
      for (const [dx, dz, w, d] of [[0, 0.48, 1, 0.04], [0, -0.48, 1, 0.04], [0.48, 0, 0.04, 1], [-0.48, 0, 0.04, 1]] as const) {
        const e = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), mat('#a87aff', { emissive: 1.2 }));
        e.position.set(dx, 0.01, dz);
        g.add(e);
      }
    } else if (sc.kind === 'vidrio') {
      for (let i = 0; i < 9; i++) flat(0.08 + r(i) * 0.08, 0.05 + r(i + 1) * 0.06, '#cfefff', (r(i + 2) - 0.5) * 0.8, (r(i + 3) - 0.5) * 0.8, r(i + 4) * Math.PI, 0.5);
    }
    g.position.set(x, y, z);
    this.group.add(g);
    this.scars.set(k, g);
  }

  drawGround() {
    for (const c of [...this.ground.children]) { this.ground.remove(c); c.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.geometry.dispose(); }); }
    this.flames = []; this.sparks = [];
    for (const [k, g] of this.s.ground ?? []) {
      const [x, z] = k.split(',').map(Number);
      const grp = new THREE.Group();
      grp.position.set(x, this.map.heightAt(x, z) + 0.035, z);
      const r = (i: number) => hash(x * 5 + i, z * 3 - i);
      const slab = (color: string, alpha: number, e = 0) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.02, 0.9), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: alpha, depthWrite: false }));
        m.renderOrder = 2;
        if (e) (m.material as THREE.MeshBasicMaterial).color.multiplyScalar(1 + e);
        grp.add(m);
      };
      if (g.kind === 'fuego') {
        slab('#2a1408', 0.5);
        for (let i = 0; i < 4; i++) {
          const f = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.32, 0.14), mat(i % 2 ? '#ffb347' : '#ff5a1e', { emissive: 1.4 }));
          f.position.set((r(i) - 0.5) * 0.55, 0.16, (r(i + 3) - 0.5) * 0.55);
          f.userData.ph = r(i + 6) * 6;
          grp.add(f);
          this.flames.push(f);
        }
      } else if (g.kind === 'hielo') {
        slab('#cfefff', 0.6);
        for (let i = 0; i < 3; i++) {
          const c = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12 + r(i) * 0.12, 0.1), mat('#e8f8ff', { emissive: 0.3, transparent: 0.85 }));
          c.position.set((r(i + 1) - 0.5) * 0.6, 0.06, (r(i + 2) - 0.5) * 0.6);
          c.rotation.y = r(i) * 3;
          grp.add(c);
        }
      } else if (g.kind === 'charco') {
        slab('#3a8ad8', 0.5);
        if (g.shock) for (let i = 0; i < 3; i++) {
          const b = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.03, 0.04), mat('#ffe14a', { emissive: 1.6 }));
          b.position.set((r(i) - 0.5) * 0.4, 0.04, (r(i + 4) - 0.5) * 0.5);
          b.rotation.y = r(i + 2) * Math.PI;
          grp.add(b);
          this.sparks.push(b);
        }
      } else if (g.kind === 'maldito') {
        slab('#5a2a8a', 0.55);
        for (let i = 0; i < 3; i++) {
          const w = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.08), mat('#2a0a3a', { transparent: 0.7 }));
          w.position.set((r(i) - 0.5) * 0.6, 0.11, (r(i + 4) - 0.5) * 0.6);
          w.userData.ph = r(i) * 6;
          grp.add(w);
          this.flames.push(w);
        }
      } else if (g.kind === 'enredadera') {
        for (let i = 0; i < 5; i++) {
          const v = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.05, 0.07), mat(i % 2 ? '#3a8a3a' : '#2a6a2a'));
          v.position.set((r(i) - 0.5) * 0.4, 0.03, (r(i + 4) - 0.5) * 0.6);
          v.rotation.y = r(i + 2) * Math.PI;
          grp.add(v);
        }
      }
      this.ground.add(grp);
    }
  }

  /** Llamas que bailan y chispas que parpadean. */
  update(t: number) {
    for (const f of this.flames) f.scale.y = 0.7 + Math.sin(t * 9 + f.userData.ph) * 0.35;
    for (const b of this.sparks) b.visible = Math.sin(t * 23 + b.position.x * 9) > -0.2;
  }

  dispose() {
    this.group.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) m.geometry.dispose(); });
  }
}

function hash(x: number, z: number) {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function shade(hex: string, d: number) { return `#${new THREE.Color(hex).offsetHSL(0, 0, d).getHexString()}`; }

/** Modelo de cubos de cada objeto. La base queda en y = 0 y mide una casilla como mucho. */
function propModel(kind: PropKind, c: { tree: string; trunk: string; rock: string }, r: number): THREE.Group {
  const g = new THREE.Group();
  const box = (w: number, h: number, d: number, color: string, x: number, y: number, z: number, e = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, e ? { emissive: e } : {}));
    m.position.set(x, y + h / 2, z);
    m.userData.c = color; m.userData.e = e;
    g.add(m);
    return m;
  };
  const cyl = (rad: number, h: number, color: string, x: number, y: number, z: number, seg = 8) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, h, seg), mat(color));
    m.position.set(x, y + h / 2, z);
    m.userData.c = color;
    g.add(m);
    return m;
  };
  const wheel = (x: number, z: number, rad = 0.12) => { const m = cyl(rad, 0.08, '#1e1e22', x, 0, z, 8); m.rotation.x = Math.PI / 2; m.position.y = rad; };
  switch (kind) {
    case 'roca':
      box(0.8, 0.5, 0.7, c.rock, 0, 0, 0);
      box(0.55, 0.35, 0.5, shade(c.rock, 0.06), 0.06, 0.5, -0.04);
      box(0.3, 0.2, 0.3, shade(c.rock, -0.05), -0.18, 0.85, 0.1);
      break;
    case 'arbol':
      box(0.2, 0.7, 0.2, c.trunk, 0, 0, 0);
      box(0.8, 0.5, 0.8, c.tree, 0, 0.6, 0);
      box(0.55, 0.4, 0.55, shade(c.tree, 0.06), 0, 1.1, 0);
      box(0.3, 0.25, 0.3, shade(c.tree, 0.1), 0, 1.5, 0);
      break;
    case 'cerca':
      for (const x of [-0.4, 0, 0.4]) box(0.08, 0.55, 0.08, '#8a6a3a', x, 0, 0);
      box(0.92, 0.07, 0.05, '#a07a4a', 0, 0.18, 0);
      box(0.92, 0.07, 0.05, '#a07a4a', 0, 0.4, 0);
      break;
    case 'carreta':
      box(0.8, 0.3, 0.5, '#8a6a3a', 0, 0.18, 0);
      box(0.84, 0.06, 0.54, '#6a4a2a', 0, 0.48, 0);
      wheel(-0.25, 0.3, 0.18); wheel(-0.25, -0.3, 0.18); wheel(0.25, 0.3, 0.18); wheel(0.25, -0.3, 0.18);
      box(0.5, 0.2, 0.4, '#d8c070', 0, 0.54, 0);
      break;
    case 'barril':
      cyl(0.26, 0.62, '#c83a2a', 0, 0, 0, 10);
      cyl(0.27, 0.05, '#3a3a3a', 0, 0.12, 0, 10);
      cyl(0.27, 0.05, '#3a3a3a', 0, 0.46, 0, 10);
      box(0.18, 0.14, 0.02, '#ffd23d', 0, 0.24, 0.26, 0.4);
      break;
    case 'tanque_gas':
      cyl(0.24, 0.75, '#e8e8e8', 0, 0, 0, 10);
      cyl(0.25, 0.12, '#d03a2a', 0, 0.3, 0, 10);
      box(0.1, 0.12, 0.1, '#5a5a62', 0, 0.75, 0);
      break;
    case 'auto': case 'patrulla': {
      const body = kind === 'patrulla' ? '#f0f0f0' : ['#3a7ac8', '#c83a3a', '#e8c040', '#4a9a5a', '#e8e8e8'][Math.floor(r * 5)];
      box(0.95, 0.3, 0.52, body, 0, 0.1, 0);
      box(0.5, 0.24, 0.46, kind === 'patrulla' ? '#1e1e22' : shade(body, -0.08), -0.05, 0.4, 0);
      box(0.4, 0.16, 0.48, '#9fd8ff', -0.05, 0.44, 0, 0.15);
      if (kind === 'patrulla') { box(0.12, 0.07, 0.16, '#ff3b3b', -0.05, 0.64, -0.1, 0.8); box(0.12, 0.07, 0.16, '#3b6bff', -0.05, 0.64, 0.1, 0.8); }
      wheel(-0.3, 0.27); wheel(-0.3, -0.27); wheel(0.3, 0.27); wheel(0.3, -0.27);
      break;
    }
    case 'caja':
      box(0.5, 0.45, 0.5, '#b08850', -0.12, 0, 0.08);
      box(0.4, 0.38, 0.4, '#9a7444', 0.2, 0, -0.15);
      box(0.36, 0.32, 0.36, '#c09a60', -0.08, 0.45, 0.05);
      break;
    case 'puesto':
      box(0.85, 0.06, 0.5, '#8a6a3a', 0, 0.42, 0);
      for (const [x, z] of [[-0.38, -0.2], [0.38, -0.2], [-0.38, 0.2], [0.38, 0.2]]) box(0.06, 0.42, 0.06, '#6a4a2a', x, 0, z);
      for (const [x, z] of [[-0.38, -0.2], [0.38, -0.2]]) box(0.05, 0.5, 0.05, '#6a4a2a', x, 0.48, z);
      for (let i = 0; i < 4; i++) box(0.22, 0.05, 0.55, i % 2 ? '#ffffff' : '#d84a3a', -0.33 + i * 0.22, 0.98, 0.04);
      box(0.18, 0.12, 0.18, '#ffb347', -0.15, 0.48, 0); box(0.16, 0.1, 0.16, '#6fdc8c', 0.15, 0.48, 0.05);
      break;
    case 'poste':
      box(0.12, 1.5, 0.12, '#4a4a52', 0, 0, 0);
      box(0.4, 0.06, 0.08, '#4a4a52', 0.14, 1.45, 0);
      box(0.16, 0.08, 0.14, '#fff2b0', 0.3, 1.38, 0, 0.9);
      break;
    case 'vidriera':
      box(0.92, 0.12, 0.2, '#5a5a62', 0, 0, 0);
      box(0.08, 1.1, 0.2, '#5a5a62', -0.42, 0.12, 0); box(0.08, 1.1, 0.2, '#5a5a62', 0.42, 0.12, 0);
      box(0.92, 0.1, 0.2, '#5a5a62', 0, 1.2, 0);
      { const gl = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.08, 0.04), mat('#9fd8ff', { emissive: 0.15, transparent: 0.55 })); gl.position.set(0, 0.68, 0); g.add(gl); }
      break;
    case 'pilar':
      box(0.66, 0.16, 0.66, shade('#c8bca8', -0.06), 0, 0, 0);
      box(0.46, 1.3, 0.46, '#c8bca8', 0, 0.16, 0);
      box(0.62, 0.14, 0.62, shade('#c8bca8', 0.05), 0, 1.46, 0);
      break;
    case 'capsula':
      cyl(0.36, 0.42, '#f4f4f4', 0, 0, 0, 12);
      { const d = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f4f4f4')); d.position.y = 0.42; d.userData.c = '#f4f4f4'; g.add(d); }
      box(0.2, 0.26, 0.04, '#3a7ac8', 0, 0.05, 0.36);
      box(0.12, 0.06, 0.02, '#e8c040', 0, 0.62, 0.3, 0.3);
      break;
    case 'linterna':
      box(0.5, 0.12, 0.5, '#8a867c', 0, 0, 0);
      box(0.16, 0.5, 0.16, '#9a968c', 0, 0.12, 0);
      box(0.38, 0.28, 0.38, '#9a968c', 0, 0.62, 0);
      box(0.2, 0.14, 0.4, '#ffd27a', 0, 0.69, 0, 0.8);
      box(0.56, 0.08, 0.56, '#7a766c', 0, 0.9, 0);
      box(0.2, 0.12, 0.2, '#7a766c', 0, 0.98, 0);
      break;
    case 'muro_tierra':
      box(0.9, 0.5, 0.42, '#8a6a48', 0, 0, 0);
      box(0.7, 0.4, 0.36, '#9a7a56', 0.05, 0.5, 0.02);
      box(0.3, 0.25, 0.3, '#7a5a3a', -0.2, 0.9, 0);
      break;
    case 'escombro':
      box(0.36, 0.2, 0.3, '#7a7a7a', -0.15, 0, 0.1).rotation.y = r * 2;
      box(0.3, 0.16, 0.26, '#8a8278', 0.18, 0, -0.08).rotation.y = r * 4;
      box(0.22, 0.14, 0.2, '#6a6a6a', 0, 0.18, 0).rotation.z = 0.3;
      break;
  }
  g.userData.kind = kind;
  g.userData.name = PROPS[kind].name;
  return g;
}
