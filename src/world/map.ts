import * as THREE from 'three';
import type { MapDef } from '../data/types';
/** Efecto de una casilla (lava quema, la fuente cura). */
export type TileEffect = 'lava' | 'heal' | null;
import { mat, shade } from './models';
import { Ambient } from './ambient';
import { caveRock, flowers, glassTower, house, leafy, mountain, pebble, pine, ruin, screenTower, torch, tuft, wall, type PropModel } from './voxprops';
import { buildStructure } from './structures';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

interface TileInfo {
  walk: boolean;
  cost: number;
  h: number;                // altura de la cara superior
  block?: 'tree' | 'rock' | 'building' | 'mountain' | 'wall' | 'struct';
  effect?: TileEffect;
  water?: boolean;
  none?: boolean;
  /** No se dibuja el suelo (pisos altos: el piso lo pone el edificio de abajo). */
  hidden?: boolean;
  base: string;             // color por defecto
}

/** Símbolos de los mapas ASCII. El color se puede sobreescribir por universo (theme.tiles). */
const TILES: Record<string, TileInfo> = {
  '.': { walk: true, cost: 1, h: 0, base: '#7cc65a' },
  ',': { walk: true, cost: 1, h: 0.02, base: '#8fd46a' },
  s: { walk: true, cost: 1, h: -0.04, base: '#f0dc9a' },
  r: { walk: true, cost: 1, h: 0.01, base: '#9a9080' },
  f: { walk: true, cost: 1, h: 0.04, base: '#a9a9a9' },
  p: { walk: true, cost: 1, h: 0.07, base: '#c8b08a' },
  g: { walk: true, cost: 1, h: 0.05, base: '#3b3570' },
  c: { walk: true, cost: 1, h: -0.12, base: '#8a6a4a' },
  b: { walk: true, cost: 1, h: -0.02, base: '#8a6a4a' },
  w: { walk: true, cost: 2, h: -0.22, water: true, base: '#5fb6e8' },
  l: { walk: true, cost: 1, h: -0.1, effect: 'lava', base: '#e8552a' },
  h: { walk: true, cost: 1, h: -0.05, effect: 'heal', base: '#7fe8d0' },
  '~': { walk: false, cost: 99, h: -0.55, water: true, base: '#2f8fd8' },
  '#': { walk: false, cost: 99, h: 0, block: 'wall', base: '#7a7a80' },
  T: { walk: false, cost: 99, h: 0, block: 'tree', base: '#6ab84a' },
  H: { walk: false, cost: 99, h: 0.04, block: 'building', base: '#a9a9a9' },
  m: { walk: false, cost: 99, h: 0, block: 'mountain', base: '#8a7a62' },
  // Torre de vidrio, edificio con pantallas y ruina
  U: { walk: false, cost: 99, h: 0.04, block: 'building', base: '#c8d8e8' },
  Q: { walk: false, cost: 99, h: 0.04, block: 'building', base: '#a9a9a9' },
  X: { walk: false, cost: 99, h: 0.02, block: 'rock', base: '#8a8278' },
  x: { walk: false, cost: 99, h: -5, none: true, base: '#000' },
  // Roca de cueva (muro macizo o estalagmita suelta)
  K: { walk: false, cost: 99, h: 0, block: 'wall', base: '#4a4568' },
  // Base de una construcción hecha a mano (world/structures.ts): no se camina y no lleva prop
  Z: { walk: false, cost: 99, h: 0.04, block: 'struct', base: '#d6c8a8' },
  // Terrazas (plazas escalonadas): se caminan, cada una un poco más alta
  '1': { walk: true, cost: 1, h: 0.35, base: '#e2d6bc' },
  '2': { walk: true, cost: 1, h: 0.7, base: '#e6dcc4' },
  '3': { walk: true, cost: 1, h: 1.05, base: '#eae0ca' },
  // Graderías y tarimas de madera (escalones que se caminan)
  e: { walk: true, cost: 1, h: 0.25, base: '#b8784a' },
  E: { walk: true, cost: 1, h: 0.5, base: '#ad6e42' },
  D: { walk: true, cost: 1, h: 0.75, base: '#b8784a' },
  // Pisos altos (mapas con `below`): el suelo lo dibuja el edificio de abajo
  o: { walk: true, cost: 1, h: 0, hidden: true, base: '#000' },
  k: { walk: false, cost: 99, h: 0, block: 'struct', hidden: true, base: '#000' },
};

/** Datos de un símbolo del mapa (sin render: lo usan validate y simulate). */
export function tileInfo(c: string): { walk: boolean; cost: number; block: boolean; known: boolean } {
  const t = TILES[c];
  return { walk: !!t?.walk, cost: t?.cost ?? 99, block: !!t?.block, known: !!t };
}

/** Color y si se camina, para dibujar el mapa en 2D. */
export function tileLook(def: MapDef, c: string): { color: string; walk: boolean; block: boolean } {
  const t = TILES[c] ?? TILES['.'];
  return { color: def.theme.tiles[c] ?? t.base, walk: t.walk, block: !!t.block || !!t.none };
}

function hash(x: number, z: number) {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export class GameMap {
  width: number;
  height: number;
  rows: string[];
  group = new THREE.Group();
  private waterTime = { value: 0 };
  private ambient: Ambient | null = null;
  /** Para el ambiente (world/ambient.ts): chimeneas, mástiles y casas del mapa voxel. */
  spots = { chimneys: [] as THREE.Vector3[], flags: [] as THREE.Vector3[], houses: [] as [number, number][] };
  /** Casillas ocupadas por entidades (NPCs, cofres, etc.) durante la exploración. */
  blocked = new Set<string>();
  /** Casillas tapadas por muebles sólidos (StructureDef.solid). */
  solid = new Set<string>();
  /** Suelo a otra altura bajo las construcciones con `y` (la capilla en lo alto de las terrazas). */
  private groundAt = new Map<string, number>();
  /** Edificios con pisos: se cortan a la altura del jugador cuando entra o cuando lo tapan. */
  /** Altura del techo más alto (las nubes pasan por encima). */
  skyTop = 0;
  private tall: { x0: number; z0: number; x1: number; z1: number; levels: THREE.Object3D[]; box: THREE.Box3; shown: number; hold: number }[] = [];

  constructor(public def: MapDef) {
    this.rows = def.rows;
    this.height = def.rows.length;
    this.width = Math.max(...def.rows.map((r) => r.length));
    for (const st of def.structures ?? []) {
      for (let z = st.z; z < st.z + (st.d ?? 1); z++) for (let x = st.x; x < st.x + (st.w ?? 1); x++) {
        if (st.solid) this.solid.add(`${x},${z}`);
        if (st.y !== undefined && TILES[this.rows[z]?.[x] ?? 'x']?.block === 'struct') this.groundAt.set(`${x},${z}`, st.y);
      }
    }
    this.build();
  }

  ch(x: number, z: number): string {
    // Los que siguen al líder piden la altura en posiciones intermedias
    x = Math.round(x); z = Math.round(z);
    if (z < 0 || z >= this.height || x < 0 || x >= this.width) return 'x';
    return this.rows[z][x] ?? 'x';
  }
  info(x: number, z: number): TileInfo { return TILES[this.ch(x, z)] ?? TILES['.']; }
  walkable(x: number, z: number) { return this.info(x, z).walk && !this.solid.has(`${Math.round(x)},${Math.round(z)}`); }
  isWater(x: number, z: number) { return !!this.info(x, z).water; }
  cost(x: number, z: number) { return this.info(x, z).cost; }
  effect(x: number, z: number): TileEffect { return this.info(x, z).effect ?? null; }
  blocksLine(x: number, z: number) { return !!this.info(x, z).block; }
  heightAt(x: number, z: number) { const i = this.info(x, z); return i.block ? 0 : Math.max(i.h, i.water ? -0.22 : i.h); }
  tileColor(x: number, z: number) {
    const c = this.ch(x, z);
    return this.def.theme.tiles[c] ?? TILES[c]?.base ?? '#888';
  }

  /** Camino A* en exploración (4 direcciones). */
  findPath(sx: number, sz: number, tx: number, tz: number, allowEndBlocked = false): [number, number][] | null {
    const k = (x: number, z: number) => z * this.width + x;
    const passable = (x: number, z: number) => this.walkable(x, z) && !this.blocked.has(`${x},${z}`);
    if (!passable(tx, tz) && !allowEndBlocked) return null;
    const open = new Map<number, { x: number; z: number; g: number; f: number }>();
    const came = new Map<number, number>();
    const gScore = new Map<number, number>();
    const start = k(sx, sz);
    open.set(start, { x: sx, z: sz, g: 0, f: Math.abs(tx - sx) + Math.abs(tz - sz) });
    gScore.set(start, 0);
    let iter = 0;
    while (open.size && iter++ < 4000) {
      let cur: { x: number; z: number; g: number; f: number } | null = null;
      let ck = -1;
      for (const [kk, n] of open) if (!cur || n.f < cur.f) { cur = n; ck = kk; }
      if (!cur) break;
      if (cur.x === tx && cur.z === tz) {
        const path: [number, number][] = [];
        let c: number | undefined = ck;
        while (c !== undefined) { path.unshift([c % this.width, Math.floor(c / this.width)]); c = came.get(c); }
        return path;
      }
      open.delete(ck);
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cur.x + dx, nz = cur.z + dz;
        const isEnd = nx === tx && nz === tz;
        if (!(passable(nx, nz) || (isEnd && allowEndBlocked))) continue;
        const g = cur.g + this.cost(nx, nz);
        const nk = k(nx, nz);
        if (g >= (gScore.get(nk) ?? Infinity)) continue;
        gScore.set(nk, g);
        came.set(nk, ck);
        open.set(nk, { x: nx, z: nz, g, f: g + Math.abs(tx - nx) + Math.abs(tz - nz) });
      }
    }
    return null;
  }

  private build() {
    this.buildRoofs();
    this.buildTorches();
    const theme = this.def.theme;
    const props = theme.props ?? {};
    const tileGeo = new THREE.BoxGeometry(1, 1, 1);
    const cells: { x: number; z: number; c: string; info: TileInfo }[] = [];
    for (let z = 0; z < this.height; z++) for (let x = 0; x < this.width; x++) {
      const c = this.ch(x, z);
      const info = TILES[c] ?? TILES['.'];
      if (info.none || info.hidden) continue;
      cells.push({ x, z, c, info });
    }
    // Suelo: InstancedMesh con color por instancia y pequeñas variaciones. Uno por bloque del
    // mapa (CHUNK), para que la cámara no dibuje el suelo de todo un mapa grande.
    const groundMat = new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.95 });
    // Voxel: la cara de arriba de cada casilla se ve hecha de cubitos (12 por lado) con tonos que varían
    groundMat.onBeforeCompile = (sh) => {
      const vs = ['#include <worldpos_vertex>', 'vec4 wp4 = vec4(transformed, 1.0);', '#ifdef USE_INSTANCING', 'wp4 = instanceMatrix * wp4;', '#endif', 'vWp = (modelMatrix * wp4).xyz;'];
      const fs = ['#include <color_fragment>', 'vec2 g12 = (vWp.xz + 0.5) * 12.0;', 'float n = vh(floor(g12));', 'vec2 f = fract(g12);',
        'float edge = step(0.92, max(f.x, f.y));', 'diffuseColor.rgb *= 0.93 + n * 0.11 - edge * 0.04;'];
      const NL = String.fromCharCode(10);
      sh.vertexShader = ['varying vec3 vWp;', sh.vertexShader].join(NL).replace('#include <worldpos_vertex>', vs.join(NL));
      sh.fragmentShader = ['varying vec3 vWp;', 'float vh(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }', sh.fragmentShader].join(NL)
        .replace('#include <color_fragment>', fs.join(NL));
    };
    const m4 = new THREE.Matrix4();
    const col = new THREE.Color();
    const chunks = new Map<string, typeof cells>();
    for (const c of cells) {
      const k = `${Math.floor(c.x / CHUNK)},${Math.floor(c.z / CHUNK)}`;
      if (!chunks.has(k)) chunks.set(k, []);
      chunks.get(k)!.push(c);
    }
    for (const list of chunks.values()) {
      const ground = new THREE.InstancedMesh(tileGeo, groundMat, list.length);
      ground.receiveShadow = true;
      list.forEach(({ x, z, info }, i) => {
        const jitter = Math.round((hash(x, z) - 0.5) * 1.4) * 0.06;
        let top = (this.groundAt.get(`${x},${z}`) ?? info.h) + jitter;
        if (info.water) top = info.h - 0.25;            // lecho bajo el agua
        if (info.block === 'mountain' || info.block === 'wall') top = 0;
        m4.makeScale(1, 2, 1).setPosition(x, top - 1, z);
        ground.setMatrixAt(i, m4);
        let color = this.tileColor(x, z);
        if (info.water) color = theme.tiles.s ?? '#c8b878';
        if (info.block === 'tree') color = theme.tiles['.'] ?? info.base;
        if (info.block === 'building') color = theme.tiles.f ?? '#888';
        col.set(color).offsetHSL(0, 0, (hash(z, x) - 0.5) * 0.06);
        ground.setColorAt(i, col);
      });
      ground.computeBoundingSphere();
      this.group.add(ground);
    }

    // Agua: un plano por casilla de agua, fusionados. Las olas usan coordenadas de mundo, así que son continuas.
    const waterCells = cells.filter((c) => c.info.water);
    if (waterCells.length) {
      const geos = waterCells.map(({ x, z }) => new THREE.PlaneGeometry(1.04, 1.04, 2, 2).rotateX(-Math.PI / 2).translate(x, 0, z));
      const geo = mergeGeometries(geos, false)!;
      const wm = new THREE.MeshStandardMaterial({
        color: theme.tiles['~'] ?? '#2f8fd8', transparent: true, opacity: 0.8, flatShading: true, roughness: 0.3, metalness: 0.1,
      });
      // Las olas se mueven en la tarjeta gráfica (en mapas grandes hay miles de casillas de agua)
      const time = this.waterTime;
      wm.onBeforeCompile = (sh) => {
        sh.uniforms.uTime = time;
        sh.vertexShader = `uniform float uTime;\n${sh.vertexShader}`.replace('#include <begin_vertex>',
          '#include <begin_vertex>\ntransformed.y += sin(position.x * 1.3 + uTime * 1.6) * 0.035 + cos(position.z * 1.1 + uTime * 1.3) * 0.035;');
      };
      const water = new THREE.Mesh(geo, wm);
      water.position.y = -0.12;
      this.group.add(water);
    }

    // Props: se construyen sueltos y al final se fusionan en una malla por material (menos draw calls, clave en móvil).
    const pg = new THREE.Group();
    const put = (geo: THREE.BufferGeometry, color: string, x: number, y: number, z: number, opts: { ry?: number; rx?: number; rz?: number; s?: [number, number, number]; emissive?: number } = {}) => {
      const m = new THREE.Mesh(geo, mat(color, opts.emissive ? { emissive: opts.emissive } : {}));
      m.position.set(x, y, z);
      m.rotation.set(opts.rx ?? 0, opts.ry ?? 0, opts.rz ?? 0);
      if (opts.s) m.scale.set(...opts.s);
      pg.add(m);
      return m;
    };
    const treeC = props.tree ?? '#3fa34a', trunkC = props.trunk ?? '#7a4f2a', rockC = props.rock ?? '#8a8a8a';
    const bldC = props.building ?? '#d0ccc0', roofC = props.roof ?? '#c0392b';
    const cube = (w: number, h: number, d: number, color: string, x: number, y: number, z: number, emissive = 0) => put(new THREE.BoxGeometry(w, h, d), color, x, y, z, emissive ? { emissive } : {});
    const place = (pm: PropModel, x: number, y: number, z: number, ry = 0) => {
      for (const m of pm.meshes) { const c = new THREE.Mesh(m.geometry, m.material); c.position.set(x, y, z); c.rotation.y = ry; pg.add(c); }
      const rot = (v: [number, number, number]) => new THREE.Vector3(v[0], v[1], v[2]).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry).add(new THREE.Vector3(x, y, z));
      if (pm.chimney) this.spots.chimneys.push(rot(pm.chimney));
      if (pm.flag) this.spots.flags.push(rot(pm.flag));
    };
    for (const { x, z, info } of cells) {
      this.voxelProp(x, z, info, cube, place, { treeC, trunkC, rockC, bldC, roofC });
    }
    this.group.add(mergeByMaterial(pg));
    // Construcciones hechas a mano (fachadas, capillas, muebles…)
    for (const st of this.def.structures ?? []) {
      const g = buildStructure(st);
      if (!g) continue;
      g.position.y = st.y ?? this.info(st.x, st.z).h;
      this.group.add(g);
      const levels = g.userData.levels as THREE.Object3D[] | undefined;
      if (levels) {
        g.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(g);
        this.skyTop = Math.max(this.skyTop, box.max.y);
        this.tall.push({ x0: st.x - 0.5, z0: st.z - 0.5, x1: st.x + (st.w ?? 1) - 0.5, z1: st.z + (st.d ?? 1) - 0.5, levels, box, shown: levels.length, hold: 0 });
      }
    }
    // Ambiente vivo: pueblos y cielo (world/ambient.ts). Un piso alto no lo lleva: ya lo tiene el mapa de abajo.
    if (this.def.below) return;
    this.ambient = new Ambient(this);
    this.group.add(this.ambient.group);
  }

  /** Props vóxel: todo con cubos. */
  private voxelProp(x: number, z: number, info: TileInfo, cube: (w: number, h: number, d: number, c: string, x: number, y: number, z: number, e?: number) => unknown,
    place: (pm: PropModel, x: number, y: number, z: number, ry?: number) => void, { treeC, trunkC, rockC, bldC, roofC }: Record<string, string>) {
    const theme = this.def.theme;
    const night = new THREE.Color(theme.sky ?? '#87ceeb').getHSL({ h: 0, s: 0, l: 0 }).l < 0.16;
    const r = hash(x * 3, z * 7), r2 = hash(z * 5, x * 11);
    const ch = this.ch(x, z);
    const q = (v: number) => Math.round(v * 8) / 8;
    const ox = x + q((r - 0.5) * 0.25), oz = z + q((r2 - 0.5) * 0.25);
    const seed = Math.floor(r * 997 + r2 * 131);
    const ry = Math.floor(r2 * 4) * Math.PI / 2;
    const top = this.heightAt(x, z);
    if (info.block === 'tree') {
      place(r < 0.55 ? pine(r2 > 0.5 ? treeC : shade(treeC, -0.06), trunkC, seed) : leafy(shade(treeC, 0.04), trunkC, seed), ox, top, oz, ry);
    } else if (info.block === 'mountain') {
      const snowy = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dz]) => this.ch(x + dx, z + dz) === 'g');
      place(mountain(rockC, 1.4 + Math.round(r * 4) * 0.4, seed, snowy), x, 0, z, ry);
    } else if (ch === 'K') {
      // Roca de cueva: solo se arma la que toca el piso (la de adentro no se ve); suelta, es estalagmita
      const open = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].filter(([dx, dz]) => this.walkable(x + dx, z + dz)).length;
      const stone = theme.tiles.K ?? '#4a4568';
      if (open >= 6) place(caveRock(stone, 1 + r * 0.6, seed, 'pillar'), x, 0, z);
      else if (open) place(caveRock(stone, 1.7 + Math.round(r * 3) * 0.25, seed, 'wall'), x, 0, z);
      else cube(1, 0.6, 1, shade(stone, -0.12), x, 0.3, z);
    } else if (info.block === 'wall') {
      place(wall(theme.tiles['#'] ?? rockC, 0.9 + Math.round(r * 2) * 0.25), x, 0, z);
    } else if (ch === 'U') {
      place(glassTower(5), x, info.h, z);
    } else if (ch === 'Q') {
      place(screenTower(r2 > 0.5 ? bldC : shade(bldC, -0.05), 3 + Math.floor(r * 3), seed), x, info.h, z, this.faceRoad(x, z));
      this.spots.houses.push([x, z]);
    } else if (ch === 'X') {
      place(ruin(bldC, seed), x, info.h, z, ry);
    } else if (info.block === 'building') {
      // En pueblos (pocas casas alrededor) son de un piso con techo a dos aguas; en ciudades, edificios altos
      let near = 0;
      for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++) if (this.info(x + dx, z + dz).block === 'building') near++;
      const floors = near < 14 ? 1 : 1 + Math.floor(r * 4);
      place(house(r2 > 0.5 ? bldC : shade(bldC, -0.05), roofC, floors, seed, (f) => night && hash(x + f, z - f) > 0.35), x, info.h, z, this.faceRoad(x, z));
      this.spots.houses.push([x, z]);
    } else if (info.effect === 'lava') {
      cube(0.88, 0.05, 0.88, '#ff8a2e', x, info.h + 0.01, z, 1.2);
      if (r > 0.6) cube(0.16, 0.12, 0.16, '#3a1a10', ox, info.h + 0.06, oz);
    } else if (ch === 'b') {
      for (let i = -2; i <= 2; i++) cube(0.18, 0.06, 1, i % 2 ? '#a07a4a' : '#8a6a3a', x + i * 0.2, 0.02, z);
    } else if ((ch === '.' || ch === ',') && theme.tidy) {
      if (r > 0.94) place(flowers(['#ffe680', '#ffffff'][Math.floor(r2 * 2)], seed), ox, top, oz, ry);
    } else if (ch === '.' || ch === ',') {
      if (r > 0.9) place(pebble(rockC, seed), ox, top, oz, ry);
      else if (r > 0.6) place(tuft(shade(theme.tiles[ch] ?? '#6ab84a', -0.1), seed), ox, top, oz, ry);
      else if (r > 0.52) place(flowers(['#ffe680', '#ff9bd2', '#ffffff', '#b9b0ff'][Math.floor(r2 * 4)], seed), ox, top, oz, ry);
    } else if (ch === 's' && r > 0.85) {
      cube(0.14, 0.06, 0.12, '#e8e0d0', ox, 0.0, oz);
    }
  }

  /** Las casas miran hacia la casilla caminable más cercana (la calle). */
  private faceRoad(x: number, z: number) {
    const dirs: [number, number, number][] = [[0, 1, 0], [1, 0, Math.PI / 2], [0, -1, Math.PI], [-1, 0, -Math.PI / 2]];
    for (const [dx, dz, ry] of dirs) if (this.walkable(x + dx, z + dz)) return ry;
    return 0;
  }

  update(t: number) {
    this.waterTime.value = t;
    this.ambient?.update(t);
    // Las antorchas titilan
    this.torches.forEach((l, i) => { l.intensity = 2.3 + Math.sin(t * 9 + i * 2) * 0.35 + Math.sin(t * 23 + i) * 0.2; });
  }

  private torches: THREE.PointLight[] = [];
  private buildTorches() {
    for (const [x, z] of this.def.torches ?? []) {
      const tm = torch();
      const g = new THREE.Group();
      for (const m of tm.meshes) g.add(new THREE.Mesh(m.geometry, m.material));
      g.position.set(x, this.heightAt(x, z), z);
      const light = new THREE.PointLight('#ff9a40', 2.4, 7, 1.6);
      light.position.set(x, this.heightAt(x, z) + 1.5, z);
      this.group.add(g, light);
      this.torches.push(light);
    }
  }

  /** Techos: tejado escalonado con alero sobre cada construcción. */
  private roofs: { r: NonNullable<MapDef['roofs']>[number]; group: THREE.Group; mats: THREE.MeshLambertMaterial[]; opacity: number }[] = [];
  private buildRoofs() {
    for (const r of this.def.roofs ?? []) {
      const group = new THREE.Group();
      const color = r.color ?? this.def.theme.props?.roof ?? '#8a3a2a';
      const mats = [new THREE.MeshLambertMaterial({ color, transparent: true }), new THREE.MeshLambertMaterial({ color: shade(color, -0.08), transparent: true }), new THREE.MeshLambertMaterial({ color: shade(color, 0.1), transparent: true })];
      const W = r.x1 - r.x0 + 1 + 0.5, D = r.z1 - r.z0 + 1 + 0.5;
      const y0 = r.height ?? 1.55;
      if (r.flat) {
        // Losa plana (marquesina, aula moderna) con borde
        const slab = new THREE.Mesh(new THREE.BoxGeometry(W, 0.2, D), mats[0]);
        slab.position.y = y0;
        slab.castShadow = true;
        const rim = new THREE.Mesh(new THREE.BoxGeometry(W + 0.1, 0.12, D + 0.1), mats[1]);
        rim.position.y = y0 + 0.14;
        group.add(slab, rim);
        group.position.set((r.x0 + r.x1) / 2, 0, (r.z0 + r.z1) / 2);
        this.group.add(group);
        this.roofs.push({ r, group, mats, opacity: 1 });
        continue;
      }
      // Capas que se achican hacia arriba (tejas), con una cumbrera al final
      const steps = Math.max(2, Math.floor(Math.min(W, D) / 1.1));
      for (let i = 0; i < steps; i++) {
        const w = W - i * (W / steps) * 0.9, d = D - i * (D / steps) * 0.9;
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.22, d), mats[i % 2]);
        m.position.y = y0 + i * 0.2;
        m.castShadow = true;
        group.add(m);
      }
      const ridge = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.4, W * 0.2), 0.16, Math.max(0.4, D * 0.2)), mats[2]);
      ridge.position.y = y0 + steps * 0.2;
      group.add(ridge);
      group.position.set((r.x0 + r.x1) / 2, 0, (r.z0 + r.z1) / 2);
      this.group.add(group);
      this.roofs.push({ r, group, mats, opacity: 1 });
    }
  }

  /**
   * Corte de los edificios altos (como una maqueta): si el jugador está adentro, o el edificio lo tapa desde la
   * cámara, solo se ven los pisos hasta el suyo (`level`; 0 = planta baja). `y` es la altura del jugador en el
   * mundo de este mapa. En primera persona no se corta nada.
   */
  private ray = new THREE.Ray();
  cutaway(x: number, z: number, level: number, cam: THREE.Vector3, thirdPerson: boolean, y = 0) {
    for (const b of this.tall) {
      const inside = x >= b.x0 - 0.2 && x <= b.x1 + 0.2 && z >= b.z0 - 0.2 && z <= b.z1 + 0.2;
      let cut = inside;
      if (!cut) {
        const p = new THREE.Vector3(x, y + 0.9, z);
        this.ray.set(cam, p.clone().sub(cam).normalize());
        const hit = this.ray.intersectBox(b.box, new THREE.Vector3());
        cut = !!hit && hit.distanceTo(cam) < p.distanceTo(cam) - 0.3;
      }
      // Se queda cortado un momento (si no, parpadea en los bordes)
      const now = performance.now();
      if (cut) b.hold = now + 350;
      const want = !thirdPerson ? b.levels.length : b.hold > now ? (inside ? level + 1 : Math.min(level + 1, 1)) : b.levels.length;
      if (want !== b.shown) {
        b.shown = want;
        b.levels.forEach((g, i) => { g.visible = i < want; });
      }
    }
  }

  /** Desde arriba, el techo de donde estás se vuelve casi transparente (en primera persona da igual). */
  updateRoofs(x: number, z: number, thirdPerson: boolean, dt: number) {
    for (const rf of this.roofs) {
      const inside = thirdPerson && x >= rf.r.x0 - 1 && x <= rf.r.x1 + 1 && z >= rf.r.z0 - 1 && z <= rf.r.z1 + 1;
      const want = inside ? 0.12 : 1;
      rf.opacity += (want - rf.opacity) * Math.min(1, dt * 8);
      for (const m of rf.mats) { m.opacity = rf.opacity; m.depthWrite = rf.opacity > 0.95; }
      rf.group.children.forEach((c) => { c.castShadow = rf.opacity > 0.5; });
    }
  }

  dispose() {
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      // Las mallas compartidas (animales del ambiente) se reutilizan entre mapas
      if (m.geometry && !m.userData.shared) m.geometry.dispose();
    });
  }
}

/** Lado de los bloques en que se parten los mapas grandes (así la cámara solo dibuja los que ve). */
const CHUNK = 20;

/** Fusiona las mallas de un grupo en una por material y por bloque del mapa. */
function mergeByMaterial(src: THREE.Group): THREE.Group {
  const out = new THREE.Group();
  const byKey = new Map<string, { mt: THREE.Material; geos: THREE.BufferGeometry[] }>();
  src.updateMatrixWorld(true);
  src.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    const g = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(m.matrixWorld);
    g.deleteAttribute('uv');
    const mt = m.material as THREE.Material;
    const key = `${mt.uuid}:${Math.floor(m.position.x / CHUNK)},${Math.floor(m.position.z / CHUNK)}`;
    if (!byKey.has(key)) byKey.set(key, { mt, geos: [] });
    byKey.get(key)!.geos.push(g);
  });
  for (const { mt, geos } of byKey.values()) {
    const merged = mergeGeometries(geos, false);
    if (!merged) continue;
    merged.computeBoundingSphere();
    const mesh = new THREE.Mesh(merged, mt);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    out.add(mesh);
    for (const g of geos) g.dispose();
  }
  return out;
}
