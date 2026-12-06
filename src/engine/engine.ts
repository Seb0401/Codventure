import * as THREE from 'three';
import type { MapTheme } from '../data/types';

/** Dónde está la cámara y a qué mira (las nubes que tapan la vista se esconden). */
export const camView = { cam: new THREE.Vector3(), target: new THREE.Vector3() };

/** Cámara isométrica orbital que sigue un objetivo. */
export class CameraRig {
  target = new THREE.Vector3();
  goal = new THREE.Vector3();
  yaw = Math.PI / 4;
  yawGoal = Math.PI / 4;
  pitch = 0.95;
  dist = 13;
  distGoal = 13;

  constructor(public camera: THREE.PerspectiveCamera) {}

  rotate(steps: number) { this.yawGoal += (Math.PI / 4) * steps; }
  /** Sacudida de cámara (golpes fuertes); se apaga sola. */
  private shakeAmt = 0;
  shake(a: number) { this.shakeAmt = Math.min(0.6, this.shakeAmt + a); }
  zoom(delta: number) { this.distGoal = THREE.MathUtils.clamp(this.distGoal + delta, 6, 26); }
  focus(x: number, z: number, instant = false, y = 0) {
    this.goal.set(x, y, z);
    if (instant) this.target.copy(this.goal);
  }

  /** Si es falso, la cámara la controla otra cosa (cinemáticas). */
  enabled = true;
  /** Primera persona: la cámara va en los ojos del protagonista y mira hacia donde apunta `yaw`. */
  fp = false;
  eye = 1.3;
  /** Mirar arriba (+) o abajo (-) en primera persona. */
  fpPitch = -0.12;

  update(dt: number) {
    if (!this.enabled) return;
    const k = 1 - Math.exp(-dt * 6);
    const c = this.camera;
    if (this.fp) {
      // Sigue rápido (en primera persona el retraso marea)
      const kf = 1 - Math.exp(-dt * 20);
      this.target.lerp(this.goal, kf);
      this.yaw += (this.yawGoal - this.yaw) * kf;
      const fx = -Math.sin(this.yaw), fz = -Math.cos(this.yaw);
      c.position.set(this.target.x - fx * 0.15, this.target.y + this.eye, this.target.z - fz * 0.15);
      c.lookAt(c.position.x + fx * 6 * Math.cos(this.fpPitch), c.position.y + Math.sin(this.fpPitch) * 6, c.position.z + fz * 6 * Math.cos(this.fpPitch));
      camView.cam.copy(c.position); camView.target.copy(this.target);
      if (this.shakeAmt > 0.002) {
        c.position.x += (Math.random() - 0.5) * this.shakeAmt * 0.4;
        c.position.y += (Math.random() - 0.5) * this.shakeAmt * 0.3;
        this.shakeAmt *= Math.exp(-dt * 9);
      }
      return;
    }
    this.target.lerp(this.goal, k);
    this.yaw += (this.yawGoal - this.yaw) * k;
    this.dist += (this.distGoal - this.dist) * k;
    c.position.set(
      this.target.x + Math.sin(this.yaw) * Math.cos(this.pitch) * this.dist,
      this.target.y + Math.sin(this.pitch) * this.dist,
      this.target.z + Math.cos(this.yaw) * Math.cos(this.pitch) * this.dist,
    );
    c.lookAt(this.target);
    camView.cam.copy(c.position); camView.target.copy(this.target);
    if (this.shakeAmt > 0.002) {
      c.position.x += (Math.random() - 0.5) * this.shakeAmt;
      c.position.y += (Math.random() - 0.5) * this.shakeAmt * 0.6;
      c.position.z += (Math.random() - 0.5) * this.shakeAmt;
      this.shakeAmt *= Math.exp(-dt * 9);
    }
  }

  /** Dirección "arriba" de la pantalla proyectada en el suelo (para mover con teclado). */
  screenDirs() {
    const fwd = new THREE.Vector2(-Math.sin(this.yaw), -Math.cos(this.yaw));
    const right = new THREE.Vector2(Math.cos(this.yaw), -Math.sin(this.yaw));
    return { fwd, right };
  }
}

export type Updater = (dt: number, t: number) => void;
export type TapHandler = (x: number, y: number, button: number) => void;

/** Dispositivo táctil sin mouse (celular/tablet). */
export const isTouch = () => matchMedia('(hover: none) and (pointer: coarse)').matches;

export class Engine {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera;
  rig: CameraRig;
  sun: THREE.DirectionalLight;
  hemi: THREE.HemisphereLight;
  private updaters = new Set<Updater>();
  private clock = new THREE.Timer();
  private raycaster = new THREE.Raycaster();
  private plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private taps = new Set<TapHandler>();
  private pointers = new Map<number, { x: number; y: number; sx: number; sy: number; t: number }>();
  private pinch = 0;
  private dragged = false;
  time = 0;

  constructor(container: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, isTouch() ? 1.75 : 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    container.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 200);
    this.rig = new CameraRig(this.camera);

    this.hemi = new THREE.HemisphereLight('#ffffff', '#444455', 1.1);
    this.scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#ffffff', 2.2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.setScalar(isTouch() ? 1024 : 2048);
    const sc = this.sun.shadow.camera;
    sc.left = -22; sc.right = 22; sc.top = 22; sc.bottom = -22; sc.near = 1; sc.far = 80;
    this.sun.shadow.bias = -0.0008;
    this.scene.add(this.sun, this.sun.target);

    window.addEventListener('resize', () => this.resize());
    this.resize();
    this.bindGestures(this.renderer.domElement);
    this.renderer.setAnimationLoop(() => this.frame());
  }

  applyTheme(theme: MapTheme) {
    this.scene.background = new THREE.Color(theme.sky);
    this.scene.fog = new THREE.FogExp2(theme.fog, theme.fogDensity ?? 0.015);
    this.hemi.color.set(theme.sun);
    this.hemi.groundColor.set(theme.ambient);
    this.sun.color.set(theme.sun);
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    // En vertical (celular) se abre el campo de visión para no perder los costados del tablero.
    // En primera persona, un campo amplio (se ve más de lo que hay alrededor).
    this.camera.fov = this.rig?.fp ? (w < h ? 85 : 72) : w < h ? 58 : 40;
    this.camera.updateProjectionMatrix();
  }

  /** En la aventura, el botón izquierdo del ratón ataca: arrastrar con él ya no gira la cámara. */
  mouseAim = false;

  /** Toque/clic corto sobre el mundo (sin arrastre). */
  onTap(fn: TapHandler) { this.taps.add(fn); return () => this.taps.delete(fn); }

  /** Arrastrar = girar cámara, pellizcar o rueda = zoom, toque corto = tap. */
  private bindGestures(el: HTMLElement) {
    el.style.touchAction = 'none';
    el.addEventListener('pointerdown', (e) => {
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() });
      if (this.pointers.size === 1) this.dragged = false;
      if (this.pointers.size === 2) this.pinch = this.pinchDist();
    });
    el.addEventListener('pointermove', (e) => {
      const p = this.pointers.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      if (this.pointers.size === 2) {
        const d = this.pinchDist();
        if (this.pinch) this.rig.zoom((this.pinch - d) * 0.04);
        this.pinch = d;
        this.dragged = true;
        return;
      }
      if (Math.hypot(e.clientX - p.sx, e.clientY - p.sy) > 10) this.dragged = true;
      // Con ratón, la cámara se gira con el botón del medio (el izquierdo ataca); con el dedo, arrastrando
      if (this.dragged && (e.pointerType !== 'mouse' || e.buttons & 4 || (e.buttons & 1 && !this.mouseAim))) {
        this.rig.yawGoal -= dx * 0.008;
        this.rig.pitch = THREE.MathUtils.clamp(this.rig.pitch + dy * 0.004, 0.55, 1.35);
      }
    });
    const end = (e: PointerEvent) => {
      const p = this.pointers.get(e.pointerId);
      this.pointers.delete(e.pointerId);
      if (this.pointers.size < 2) this.pinch = 0;
      if (!p || this.dragged || performance.now() - p.t > 450) return;
      for (const fn of [...this.taps]) fn(e.clientX, e.clientY, e.button);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', (e) => { this.pointers.delete(e.pointerId); this.dragged = true; });
    el.addEventListener('wheel', (e) => { e.preventDefault(); this.rig.zoom(e.deltaY * 0.01); }, { passive: false });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  private pinchDist() {
    const [a, b] = [...this.pointers.values()];
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  }

  add(u: Updater) { this.updaters.add(u); return () => this.updaters.delete(u); }

  private frame() {
    this.clock.update();
    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.time += dt;
    for (const u of [...this.updaters]) u(dt, this.time);
    this.rig.update(dt);
    // Con la cámara en manos de una cinemática, la vista sale de la cámara misma (las nubes que tapan se esconden igual)
    if (!this.rig.enabled) { camView.cam.copy(this.camera.position); this.camera.getWorldDirection(camView.target).multiplyScalar(15).add(this.camera.position); }
    // La sombra sigue a la cámara para cubrir siempre la zona visible.
    const t = this.rig.target;
    this.sun.position.set(t.x + 10, 18, t.z + 6);
    this.sun.target.position.copy(t);
    this.renderer.render(this.scene, this.camera);
  }

  /** Punto exacto del suelo bajo el puntero (para apuntar con el ratón). */
  pickGround(clientX: number, clientY: number): [number, number] | null {
    const ndc = new THREE.Vector2((clientX / window.innerWidth) * 2 - 1, -(clientY / window.innerHeight) * 2 + 1);
    this.raycaster.setFromCamera(ndc, this.camera);
    const p = new THREE.Vector3();
    if (!this.raycaster.ray.intersectPlane(this.plane, p)) return null;
    return [p.x, p.z];
  }

  /** Casilla bajo el puntero (intersección con el plano del suelo). */
  pickTile(clientX: number, clientY: number): [number, number] | null {
    const ndc = new THREE.Vector2((clientX / window.innerWidth) * 2 - 1, -(clientY / window.innerHeight) * 2 + 1);
    this.raycaster.setFromCamera(ndc, this.camera);
    const p = new THREE.Vector3();
    if (!this.raycaster.ray.intersectPlane(this.plane, p)) return null;
    return [Math.round(p.x), Math.round(p.z)];
  }

  /** Primer objeto de la lista bajo el puntero (personajes, cofres…): así el clic acierta aunque el modelo sea alto. */
  pickObject<T extends THREE.Object3D>(clientX: number, clientY: number, objs: T[]): T | null {
    const ndc = new THREE.Vector2((clientX / window.innerWidth) * 2 - 1, -(clientY / window.innerHeight) * 2 + 1);
    this.raycaster.setFromCamera(ndc, this.camera);
    // Por caja envolvente (no por triángulos): las mallas vóxel fusionadas no siempre devuelven el golpe y,
    // además, así se acierta más fácil a figuras chicas
    let best: T | null = null, bestD = Infinity;
    const box = new THREE.Box3(), at = new THREE.Vector3();
    for (const o of objs) {
      if (!o.visible) continue;
      box.setFromObject(o);
      if (box.isEmpty() || !this.raycaster.ray.intersectBox(box, at)) continue;
      const d = at.distanceTo(this.raycaster.ray.origin);
      if (d < bestD) { bestD = d; best = o; }
    }
    return best;
  }

  /** Proyecta un punto del mundo a píxeles de pantalla. */
  toScreen(v: THREE.Vector3): { x: number; y: number; visible: boolean } {
    const p = v.clone().project(this.camera);
    return { x: (p.x + 1) / 2 * window.innerWidth, y: (1 - p.y) / 2 * window.innerHeight, visible: p.z < 1 && p.z > -1 };
  }
}
