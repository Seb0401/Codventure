// Simulación del combate en tiempo real. Pura: sin render ni DOM (la vista la dibuja, scripts/simulate.ts la juega
// sola). Todo se mide en casillas y segundos. El protagonista pelea solo; los enemigos tienen IA por comportamiento.
//
// Ritmo: los enemigos ANUNCIAN cada golpe (marca roja en el suelo) antes de darlo, y el jugador puede esquivar con
// invulnerabilidad breve. Así el combate se juega mirando y moviéndose, también en el celular.
//
// Combate híbrido: las habilidades son CARTAS. El jugador arma un mazo fuera de combate; en pelea tiene una mano de 3
// cartas a la vista y, al jugar una, ese hueco roba la siguiente del mazo tras un instante (sin pausar la acción).
// Las cartas especiales piden un QTE: mientras dura, el mundo va en cámara lenta y la carta sale al resolverse
// (clavarlo la potencia hasta ×1,6; fallarlo la deja normal).
import { getAbility, getUnit } from '../data/registry';
import type { InvocacionVisual, AbilityDef, AttackForm, QteKind, TraceDef , AreaId, RoleId , HazardDef, SpecialDef, SpecialStep, ModelSpec, BossPhase, RelicPerks, MinigameKind } from '../data/types';
import { areaMult } from '../data/celebres/areas';
import { formOf } from '../data/forms';
import { rand } from '../game/rng';

export interface Grid { walkable(x: number, z: number): boolean }

export type Team = 'player' | 'enemy';
export type Behavior = 'melee' | 'ranged' | 'boss';

export interface Body {
  id: number;
  defId: string;
  team: Team;
  name: string;
  x: number;
  z: number;
  r: number;
  /** Ángulo hacia donde mira (radianes, 0 = +z). */
  face: number;
  hp: number;
  maxHp: number;
  atk: number;
  def: number;
  speed: number;
  level: number;
  boss: boolean;
  energy: number;
  maxEnergy: number;
  /** Enfriamientos por habilidad (segundos). */
  cd: Record<string, number>;
  /** Invulnerable (esquiva, examen del jefe). */
  inv: number;
  stun: number;
  slow: number;
  burn: number;
  /** Empuje que se va frenando. */
  kx: number;
  kz: number;
  /** Destello al recibir un golpe (la vista lo usa). */
  flash: number;
  dead: boolean;
  // ----- Célebre que acompaña (campos del cuerpo) -----
  ally?: boolean;
  role?: RoleId;
  /** Área (tipo) para las ventajas entre célebres. */
  area?: AreaId;
  /** A quién apunta (enemigos: jugador o célebre). */
  tgt?: number;
  /** Segundos que faltan para que el célebre vuelva después de caer. */
  back?: number;
  // ----- Enemigos -----
  behavior?: Behavior;
  home?: [number, number];
  aggro?: boolean;
  /** Acción en curso: preparar un golpe (windup) o recuperarse. */
  act?: { kind: 'windup' | 'recover' | 'trace' | 'special'; t: number; ability?: string };
  /** Copia de un jefe (especial «clones»): se rompe de un golpe y no da botín. */
  decoy?: boolean;
  /** Peligro de arena activo (fase). */
  hazard?: HazardDef;
  /** Hasta cuándo no lo vuelve a tocar un rayo que gira. */
  tickSafe?: number;
  /** Fases de jefe ya disparadas. */
  phaseIdx?: number;
  /** Rotación de patrones del jefe. */
  pattern?: number;
  xp: number;
  coins: number;
  drops: { item: string; chance: number }[];
  wander?: { x: number; z: number; t: number };
  /** Guardia: puntos que quedan, máximo, formas que la rompen, tiempo expuesto y tiempo para rearmarse. */
  guard?: number;
  guardMax?: number;
  guardBy?: AttackForm[];
  exposed?: number;
  guardBack?: number;
}

/** Golpe pendiente: se ve en el suelo mientras `t` > 0 y pega al llegar a 0. */
export interface Strike {
  id: number;
  team: Team;
  owner: number;
  shape: 'circle' | 'arc' | 'line' | 'tiles';
  x: number;
  z: number;
  r: number;
  /** Arco: dirección y apertura. Línea: dirección y largo (r es el ancho). */
  dir?: number;
  arc?: number;
  len?: number;
  tiles?: [number, number][];
  power: number;
  t: number;
  total: number;
  color: string;
  ability?: string;
  /** Golpes del jugador: no se dibuja el aviso (salen al instante). */
  quiet?: boolean;
  /** Empuje al pegar. */
  push?: number;
  /** Rayo que gira (especial): pega como mucho una vez por segundo a cada uno. */
  tick?: boolean;
  status?: AbilityDef['status'];
  /** Multiplicador del golpe (combo, Definitiva). */
  mult?: number;
  /** Rompe cualquier guardia (la Definitiva). */
  pierce?: boolean;
}

export interface Projectile {
  id: number;
  team: Team;
  owner: number;
  x: number;
  z: number;
  vx: number;
  vz: number;
  r: number;
  life: number;
  power: number;
  color: string;
  /** Al chocar, explota en un área de este radio. */
  blast?: number;
  ability?: string;
  mult?: number;
}

export interface Pickup { id: number; x: number; z: number; kind: 'xp' | 'coin' | 'item'; value: number; item?: string; t: number }

/** Trazado en vivo: el jefe ejecuta el código de su ataque y las casillas se encienden en orden. */
export interface TraceRun { owner: number; def: TraceDef; ox: number; oz: number; step: number; t: number; marked: [number, number][] }

export type SimEvent =
  | { type: 'damage'; id: number; amount: number; crit: boolean; mult: number }
  | { type: 'heal'; id: number; amount: number }
  | { type: 'death'; id: number }
  | { type: 'dodge'; id: number }
  | { type: 'cast'; id: number; name: string; color: string }
  | { type: 'swing'; id: number; dir: number; color: string; step: number }
  | { type: 'boom'; x: number; z: number; r: number; color: string }
  /** Un golpe en línea que sale (rayo, lanza, embestida). */
  | { type: 'beam'; x: number; z: number; dir: number; len: number; w: number; color: string }
  | { type: 'status'; id: number; text: string; color: string }
  | { type: 'pickup'; kind: Pickup['kind']; value: number; item?: string }
  | { type: 'phase'; id: number; name: string; text: string; arena?: { sky: string; fog: string; light: string } }
  | { type: 'special'; id: number; name: string; shout: string; color: string; invocation?: boolean }
  /** Invocación de un eco: algo enorme aparece sobre la arena. */
  | { type: 'invoke'; id: number; visual: InvocacionVisual; x: number; z: number; duration: number; color: string }
  | { type: 'transform'; id: number; model: Partial<ModelSpec> }
  /** El jefe pide examen: la aventura pausa y pregunta, y llama a examResult. */
  | { type: 'exam'; id: number }
  /** El jefe reta a un minijuego en plena pelea: la aventura pausa, lo juega y llama a minigameResult. */
  | { type: 'minigame'; id: number; tipo: MinigameKind; concepts?: string[] }
  | { type: 'trace'; id: number; def: TraceDef }
  | { type: 'traceStep'; line: number }
  | { type: 'summon'; id: number }
  | { type: 'ultReady' }
  /** La Sintonía con el célebre está llena. */
  | { type: 'syncReady' }
  /** Golpe a una guardia (`broke`: se rompió). */
  | { type: 'guard'; id: number; broke: boolean }
  /** Una carta especial pide su QTE: la aventura lo muestra y llama a resolveQte. */
  | { type: 'qte'; ability: string; kind: QteKind }
  | { type: 'qteResult'; ability: string; score: number };

/** Lo que el jugador quiere hacer en este cuadro. */
export interface Intent {
  mx: number;
  mz: number;
  /** Hacia dónde apunta (si falta, hacia donde mira o al enemigo más cercano). */
  aim?: number;
  attack?: boolean;
  dash?: boolean;
  /** Hueco de la mano (0-2) cuya carta se juega. */
  skill?: number;
  /** Hacia dónde mira aunque camine hacia otro lado (el ratón apunta). */
  look?: number;
}

// ----- Constantes de ritmo -----
const COMBO_WINDOW = 0.65;
const ATTACK_CD = 0.3;
const DASH_TIME = 0.18;
const DASH_SPEED = 10;
const DASH_CD = 0.65;
const DASH_INV = 0.32;
const ENERGY_REGEN = 1.1;
const AGGRO = 6;
const LEASH = 11;
/** El jugador recibe menos daño que en los datos (en tiempo real se reciben más golpes). */
const HURT_PLAYER = 0.55;
/** Los enemigos aguantan más (se les pega seguido). */
const ENEMY_HP = 3;
const BOSS_HP = 14;
/** Cartas a la vista. */
export const HAND_SIZE = 3;
/** Cámara lenta mientras dura un QTE. */
const QTE_SLOWMO = 0.12;
/** Los especiales y los peligros de la arena se ven enormes, pero pegan algo menos (se esquivan y no hay que temerles). */
const SPECIAL_POWER = 0.62;
/** Lo más que potencia un QTE perfecto. */
export const QTE_BONUS = 0.6;

export const speedOf = (spd: number, enemy: boolean) => (3.1 + spd * 0.12) * (enemy ? 0.72 : 1);
/** Enfriamiento en segundos de una habilidad (los datos lo dan en rondas). */
export const cooldownOf = (a: AbilityDef) => 1.2 + a.cooldown * 1.6;
/** Segundos que tarda un hueco de la mano en robar otra carta después de jugar `a`. */
export const refillOf = (a: AbilityDef) => 1.1 + a.cooldown * 0.8;

let nextId = 1;
const uid = () => nextId++;
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
}
const dist = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z);

export class Sim {
  bodies: Body[] = [];
  strikes: Strike[] = [];
  projectiles: Projectile[] = [];
  pickups: Pickup[] = [];
  trace: TraceRun | null = null;
  events: SimEvent[] = [];
  player!: Body;
  basic = 'golpe';
  /** Mazo completo, la mano (huecos que pueden estar robando), y las pilas de robo y descarte. */
  deck: string[] = [];
  hand: (string | null)[] = [];
  /** Tiempo que le falta a cada hueco vacío para robar (y el total, para la barra). */
  refill: number[] = [];
  refillMax: number[] = [];
  drawPile: string[] = [];
  discard: string[] = [];
  /** Carta especial esperando su QTE (el mundo va en cámara lenta). */
  pending: { ability: string; aim: number } | null = null;
  /** Si es false, las cartas salen sin QTE. */
  qteEnabled = true;
  /** Barra de Definitiva (0-100). */
  ult = 0;
  combo = { step: 0, t: 0, cd: 0 };
  dash = { t: 0, cd: 0, dx: 0, dz: 0 };
  /** Pausa (examen, Definitiva, diálogo). */
  paused = false;
  /** Golpe congelado (hitstop): unos milisegundos de pausa al pegar fuerte. */
  hitstop = 0;
  time = 0;

  /** Área de la carrera del protagonista. */
  playerArea?: AreaId;
  /** Efectos de reliquias y mejoras. */
  perks: RelicPerks = {};
  /** Golpes que todavía bloquea el escudo de reliquia. */
  shield = 0;
  /** Sintonía con el célebre (0-100); solo se llena si el vínculo la abrió. */
  sync = 0;
  syncOn = false;
  /** Segundos que tarda el célebre en volver (el vínculo lo acorta). */
  allyBack = 8;
  private stealAcc = 0;

  private gainUlt(n: number) { this.ult = Math.min(100, this.ult + n * (1 + (this.perks.ult ?? 0))); }
  private heal(b: Body, n: number) {
    const v = Math.min(b.maxHp - b.hp, Math.round(n));
    if (v <= 0) return;
    b.hp += v;
    this.events.push({ type: 'heal', id: b.id, amount: v });
  }
  private gainSync(n: number) {
    if (!this.syncOn || this.sync >= 100) return;
    const a = this.ally();
    if (!a || a.dead) return;
    this.sync = Math.min(100, this.sync + n * (1 + (this.perks.sync ?? 0)));
    if (this.sync >= 100) this.events.push({ type: 'syncReady' });
  }

  /**
   * Ataque combinado con el célebre: dos ondas (en ti y en él) que rompen guardias. `mult` sale del reto.
   * Devuelve false si la Sintonía no está llena o el célebre no está en pie.
   */
  combined(mult: number, name: string, shout: string, color: string): boolean {
    const a = this.ally(), p = this.player;
    if (this.sync < 100 || !a || a.dead || p.dead) return false;
    this.sync = 0;
    const power = Math.round(16 + a.atk * 1.1);
    for (const [o, x, z] of [[a, a.x, a.z], [p, p.x, p.z]] as const) {
      this.strikes.push({ id: uid(), team: 'player', owner: o.id, shape: 'circle', x, z, r: 3, power, mult, t: 0.05, total: 0.05, color, quiet: true, push: 3, pierce: true });
      this.events.push({ type: 'boom', x, z, r: 3, color });
    }
    this.events.push({ type: 'special', id: a.id, name, shout, color });
    p.inv = Math.max(p.inv, 0.8);
    a.inv = Math.max(a.inv, 0.8);
    this.hitstop = 0.12;
    return true;
  }

  constructor(public grid: Grid) {}

  // ----- Cuerpos -----

  addPlayer(defId: string, x: number, z: number, st: { hp: number; maxHp: number; atk: number; def: number; spd: number; energy: number; maxEnergy: number; level: number }, deck: string[]) {
    const d = getUnit(defId);
    this.basic = d.basic ?? 'golpe';
    this.setDeck(deck);
    this.player = {
      id: uid(), defId, team: 'player', name: d.name, x, z, r: 0.32, face: 0, hp: st.hp, maxHp: st.maxHp, atk: st.atk, def: st.def,
      speed: speedOf(st.spd, false), level: st.level, boss: false, energy: st.energy, maxEnergy: st.maxEnergy, cd: {},
      inv: 0, stun: 0, slow: 0, burn: 0, kx: 0, kz: 0, flash: 0, dead: false, xp: 0, coins: 0, drops: [],
    };
    this.bodies.push(this.player);
    return this.player;
  }

  /** El célebre que te acompaña: pelea solo según su rol (atacante, tirador, defensor, apoyo). */
  addAlly(defId: string, x: number, z: number, st: { hp: number; atk: number; def: number; spd: number }, level: number): Body {
    const d = getUnit(defId);
    const b: Body = {
      id: uid(), defId, team: 'player', name: d.name, x, z, r: 0.3, face: 0, hp: st.hp, maxHp: st.hp, atk: st.atk, def: st.def,
      speed: speedOf(st.spd, false) * 0.95, level, boss: false, energy: 99, maxEnergy: 99, cd: {},
      inv: 0, stun: 0, slow: 0, burn: 0, kx: 0, kz: 0, flash: 0, dead: false, xp: 0, coins: 0, drops: [],
      ally: true, role: d.celebre?.role ?? 'atacante', area: d.celebre?.area,
    };
    for (const a of d.abilities) b.cd[a] = 1 + rand() * 2;
    this.bodies.push(b);
    return b;
  }
  /** El célebre que acompaña (si hay). */
  ally(): Body | undefined { return this.bodies.find((b) => b.ally); }

  addEnemy(defId: string, x: number, z: number, level: number): Body {
    const d = getUnit(defId);
    const g = d.growth ?? {};
    const k = level - 1;
    // En tiempo real los enemigos aguantan un poco más (se les pega seguido)
    const hp = Math.round((d.stats.hp + (g.hp ?? d.stats.hp * 0.1) * k) * (d.boss ? BOSS_HP : ENEMY_HP));
    const ranged = d.abilities.some((id) => getAbility(id).range >= 3);
    const b: Body = {
      id: uid(), defId, team: 'enemy', name: d.name, x, z, r: d.boss ? 0.8 : 0.36, face: 0,
      hp, maxHp: hp, atk: Math.round(d.stats.atk + (g.atk ?? 1) * k), def: Math.round(d.stats.def + (g.def ?? 0.5) * k),
      speed: speedOf(d.stats.spd, true) * (d.boss ? 0.85 : 1), level, boss: !!d.boss, energy: 99, maxEnergy: 99, cd: {},
      inv: 0, stun: 0, slow: 0, burn: 0, kx: 0, kz: 0, flash: 0, dead: false,
      behavior: d.boss ? 'boss' : ranged ? 'ranged' : 'melee', home: [x, z], aggro: false,
      xp: Math.round((d.xp ?? 10) * (1 + k * 0.25)), coins: Math.round((d.coins ?? 3) * (1 + k * 0.2)), drops: d.drops ?? [],
    };
    // Que no empiecen todos atacando a la vez
    for (const a of d.abilities) b.cd[a] = 0.5 + rand() * 1.5;
    if (d.guard) { b.guard = b.guardMax = d.guard.points; b.guardBy = d.guard.breakBy; b.exposed = 0; b.guardBack = 0; }
    this.bodies.push(b);
    return b;
  }

  // ----- Mazo y mano -----

  /** Cambia el mazo: baraja todo y reparte la mano de nuevo. */
  setDeck(deck: string[]) {
    this.deck = deck.filter((id) => id !== this.basic);
    this.drawPile = shuffle([...this.deck]);
    this.discard = [];
    this.hand = [];
    this.refill = [];
    this.refillMax = [];
    // La mano crece con lo aprendido: con una sola carta distinta hay un hueco, con dos hay dos, y después tres
    const slots = Math.min(HAND_SIZE, new Set(this.deck).size);
    for (let i = 0; i < slots; i++) { this.hand.push(this.drawCard()); this.refill.push(0); this.refillMax.push(1); }
  }

  /** Próxima carta que se robará (la HUD la muestra). */
  nextCard(): string | null {
    if (!this.drawPile.length && this.discard.length) { this.drawPile = shuffle(this.discard); this.discard = []; }
    return this.drawPile[0] ?? null;
  }

  private drawCard(): string | null {
    this.nextCard();
    return this.drawPile.shift() ?? null;
  }

  private tickHand(dt: number) {
    for (let i = 0; i < this.hand.length; i++) {
      if (this.hand[i] !== null) continue;
      this.refill[i] -= dt;
      if (this.refill[i] <= 0) this.hand[i] = this.drawCard();
    }
  }

  enemies() { return this.bodies.filter((b) => b.team === 'enemy' && !b.dead); }
  /** Un enemigo se esfuma sin dar premio (los de la noche, al amanecer). */
  vanish(id: number) {
    const b = this.bodies.find((x) => x.id === id);
    if (!b || b.dead) return;
    b.dead = true; b.hp = 0;
    this.events.push({ type: 'status', id: b.id, text: 'Se esfuma', color: '#9ab0ff' });
  }
  /** ¿Hay enemigos peleando (persiguiendo al jugador)? */
  inCombat() { return this.enemies().some((e) => e.aggro); }

  // ----- Movimiento y colisiones -----

  private free(x: number, z: number, r: number) {
    for (const [dx, dz] of [[r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]]) {
      if (!this.grid.walkable(Math.round(x + dx), Math.round(z + dz))) return false;
    }
    return true;
  }

  /**
   * Mueve con deslizamiento contra paredes (primero x, después z). Si una esquina lo frena, lo corre hacia el
   * centro de la casilla para que entre solo por las puertas y pasillos de una casilla (no se engancha).
   */
  private move(b: Body, dx: number, dz: number) {
    if (this.free(b.x + dx, b.z, b.r)) b.x += dx;
    else if (Math.abs(dx) > 1e-4 && Math.abs(dz) < Math.abs(dx) * 0.5) this.nudge(b, 'z', Math.sign(dx), Math.abs(dx));
    if (this.free(b.x, b.z + dz, b.r)) b.z += dz;
    else if (Math.abs(dz) > 1e-4 && Math.abs(dx) < Math.abs(dz) * 0.5) this.nudge(b, 'x', Math.sign(dz), Math.abs(dz));
  }

  /** Corre el cuerpo sobre `axis` hacia el centro de su casilla si así el paso de adelante queda libre. */
  private nudge(b: Body, axis: 'x' | 'z', dir: number, amt: number) {
    const c = Math.round(b[axis]), off = c - b[axis];
    if (Math.abs(off) < 0.01 || Math.abs(off) > 0.45) return;
    const ahead = axis === 'z' ? this.free(b.x + dir * 0.1, c, b.r) : this.free(c, b.z + dir * 0.1, b.r);
    if (!ahead) return;
    const step = Math.sign(off) * Math.min(Math.abs(off), amt * 0.9);
    if (axis === 'z' ? this.free(b.x, b.z + step, b.r) : this.free(b.x + step, b.z, b.r)) b[axis] += step;
  }

  /** Golpe o esquiva apretados un poco antes de tiempo: se guardan y salen apenas se pueda. */
  private buf = { attack: 0, dash: 0, aim: undefined as number | undefined };

  /** Separa los cuerpos que se encimaron. */
  private separate() {
    const list = this.bodies.filter((b) => !b.dead);
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j];
      const d = dist(a, b), min = a.r + b.r;
      if (d >= min || d === 0) continue;
      const push = (min - d) / 2, nx = (b.x - a.x) / d, nz = (b.z - a.z) / d;
      // El jefe no se deja empujar
      const wa = a.boss ? 0 : b.boss ? 2 : 1, wb = b.boss ? 0 : a.boss ? 2 : 1;
      this.move(a, -nx * push * wa, -nz * push * wa);
      this.move(b, nx * push * wb, nz * push * wb);
    }
  }

  // ----- Daño -----

  private damage(target: Body, from: Body | null, power: number, mult = 1, ability?: string, pierce = false) {
    if (target.dead) return;
    if (target.inv > 0) { if (target.team === 'player') this.events.push({ type: 'dodge', id: target.id }); return; }
    // Escudo de reliquia: bloquea los primeros golpes de la zona
    if (target === this.player && this.shield > 0 && from?.team === 'enemy') {
      this.shield--;
      target.inv = 0.3;
      this.events.push({ type: 'status', id: target.id, text: 'Escudo', color: '#8fd0ff' });
      return;
    }
    const a = ability ? getAbility(ability) : null;
    const mine = !!from && from === this.player;
    if (mine && target.boss && this.perks.bossDmg) mult *= 1 + this.perks.bossDmg;
    if (mine && this.perks.lowHp && from!.hp < from!.maxHp * 0.35) mult *= 1 + this.perks.lowHp;
    // Guardia: la forma correcta la desgasta; las demás apenas hacen daño. Rota, el enemigo queda expuesto.
    if (target.team === 'enemy' && target.guardMax) {
      if ((target.guard ?? 0) > 0) {
        const form = a ? formOf(a) : 'golpe';
        if (pierce || target.guardBy?.includes(form)) {
          target.guard = Math.max(0, (target.guard ?? 0) - (pierce || mult > 1.3 ? 2 : 1) - (mine ? Math.round(this.perks.guardBreak ?? 0) : 0));
          this.events.push({ type: 'guard', id: target.id, broke: target.guard === 0 });
          if (target.guard === 0) {
            target.exposed = 5; target.guardBack = 9; target.stun = Math.max(target.stun, 1.6); target.act = undefined;
            this.hitstop = 0.1; this.gainUlt(6);
            this.events.push({ type: 'status', id: target.id, text: '¡Guardia rota!', color: '#8fd0ff' });
          }
        } else {
          mult *= 0.25;
          if (rand() < 0.35) this.events.push({ type: 'status', id: target.id, text: 'Bloqueado', color: '#8fd0ff' });
        }
      } else if ((target.exposed ?? 0) > 0) mult *= 1.5;
    }
    const resist = a ? (getUnit(target.defId).resist?.[a.element] ?? 1) : 1;
    const crit = rand() < (a?.critChance ?? 0.06) + (mine ? this.perks.crit ?? 0 : 0);
    const atk = from ? from.atk : 6;
    // Ventaja de área (célebres y sus ecos; tu carrera también tiene área)
    const am = areaMult(from?.area ?? (from === this.player ? this.playerArea : undefined), target.area ?? (target === this.player ? this.playerArea : undefined));
    if (am !== 1 && rand() < 0.3) this.events.push({ type: 'status', id: target.id, text: am > 1 ? '¡Ventaja!' : 'Desventaja', color: am > 1 ? '#ffd23d' : '#8a8aa0' });
    const raw = (atk + power) * (30 / (30 + target.def)) * (0.9 + rand() * 0.2) * resist * mult * am * (crit ? 1.5 : 1) * (target.team === 'player' ? HURT_PLAYER : 1);
    const amount = Math.max(1, Math.round(raw));
    target.hp = Math.max(0, target.hp - amount);
    target.flash = 0.18;
    this.events.push({ type: 'damage', id: target.id, amount, crit, mult: resist });
    // Empuje desde quien pega
    if (from) {
      const d = Math.max(0.01, dist(from, target));
      const k = target.boss ? 0.6 : target.team === 'player' ? 3.2 : 4.5;
      target.kx += ((target.x - from.x) / d) * k;
      target.kz += ((target.z - from.z) / d) * k;
    }
    // Robo de vida y espinas (reliquias)
    if (mine && this.perks.lifesteal) {
      this.stealAcc += amount * this.perks.lifesteal;
      if (this.stealAcc >= 1) { const n = Math.floor(this.stealAcc); this.stealAcc -= n; this.heal(from!, n); }
    }
    if (target === this.player && from?.team === 'enemy' && this.perks.thorns && !from.dead && from.inv <= 0) {
      const back = Math.max(1, Math.round((amount / HURT_PLAYER) * this.perks.thorns));
      from.hp = Math.max(0, from.hp - back);
      from.flash = 0.18;
      this.events.push({ type: 'damage', id: from.id, amount: back, crit: false, mult: 1 });
      if (from.hp <= 0) this.kill(from);
    }
    if (target.team === 'enemy') {
      this.gainSync(from?.ally ? 5 : mine ? 1.6 : 0);
      target.aggro = true;
      this.gainUlt(crit ? 6 : 3.5);
      if (crit || amount >= target.maxHp * 0.25) this.hitstop = 0.06;
      // Interrumpe la preparación de un golpe si le pegan fuerte (no a los jefes)
      if (!target.boss && target.act?.kind === 'windup' && amount >= target.maxHp * 0.3) { target.act = { kind: 'recover', t: 0.4 }; target.stun = 0.3; }
    }
    if (target.hp <= 0) this.kill(target);
    else if (target.boss) this.checkPhase(target);
  }

  private applyStatus(t: Body, st: NonNullable<AbilityDef['status']>[number]) {
    if (t.dead || rand() > (st.chance ?? 1)) return;
    const secs = st.turns * 1.2;
    if (st.id === 'aturdido') { t.stun = Math.max(t.stun, Math.min(1.2, secs * 0.6)); this.events.push({ type: 'status', id: t.id, text: 'Aturdido', color: '#f5f542' }); }
    else if (st.id === 'ralentizado' || st.id === 'confundido') { t.slow = Math.max(t.slow, secs); this.events.push({ type: 'status', id: t.id, text: st.id === 'confundido' ? 'Confundido' : 'Lento', color: '#c23cff' }); }
    else if (st.id === 'quemado') { t.burn = Math.max(t.burn, secs); this.events.push({ type: 'status', id: t.id, text: 'Quemado', color: '#ff7a3d' }); }
  }

  private kill(b: Body) {
    b.dead = true;
    b.act = undefined;
    this.events.push({ type: 'death', id: b.id });
    if (b.decoy) return;
    if (b.ally) { b.back = this.allyBack; this.events.push({ type: 'status', id: this.player.id, text: `${b.name} cayó`, color: '#ff8a8a' }); return; }
    if (b.team !== 'enemy') return;
    this.gainUlt(8);
    if (this.perks.killHeal && !this.player.dead) this.heal(this.player, this.perks.killHeal);
    // Botín: orbes de EXP y monedas que vuelan al jugador
    const n = Math.max(1, Math.min(6, Math.round(b.xp / 8)));
    for (let i = 0; i < n; i++) this.pickups.push({ id: uid(), x: b.x + (rand() - 0.5), z: b.z + (rand() - 0.5), kind: 'xp', value: Math.round(b.xp / n), t: 0 });
    if (b.coins) this.pickups.push({ id: uid(), x: b.x, z: b.z, kind: 'coin', value: b.coins, t: 0 });
    for (const d of b.drops) if (rand() < d.chance) this.pickups.push({ id: uid(), x: b.x, z: b.z, kind: 'item', value: 1, item: d.item, t: 0 });
    // Los secuaces de un jefe caído se desvanecen
    for (const o of this.enemies()) if (o.home && b.boss && o.id !== b.id) { o.dead = true; this.events.push({ type: 'death', id: o.id }); }
  }

  // ----- Jefes: fases, examen y trazado -----

  private checkPhase(b: Body) {
    const idx = b.phaseIdx ?? 0;
    const ph = getUnit(b.defId).phases?.[idx];
    if (!ph || b.hp > b.maxHp * ph.atHp) return;
    b.phaseIdx = idx + 1;
    b.inv = 999;      // invulnerable hasta aprobar el examen
    b.act = undefined;
    this.strikes = this.strikes.filter((s) => s.owner !== b.id);
    this.trace = null;
    this.events.push({ type: 'phase', id: b.id, name: ph.name, text: ph.text, arena: ph.arena });
    if (getUnit(b.defId).exam?.length || ph.minijuego) this.events.push({ type: 'exam', id: b.id });
    else this.examResult(b.id, true);
  }

  /** Lo que trae la fase nueva: transformación, armadura, arena peligrosa y prisa. */
  private applyPhase(b: Body, ph: BossPhase | undefined) {
    if (!ph) return;
    if (ph.model) this.events.push({ type: 'transform', id: b.id, model: ph.model });
    if (ph.guard) { b.guard = b.guardMax = ph.guard.points; b.guardBy = ph.guard.breakBy; b.exposed = 0; b.guardBack = 12; this.events.push({ type: 'status', id: b.id, text: '¡Armadura!', color: '#8fd0ff' }); }
    if (ph.hazard) { b.hazard = ph.hazard; b.cd.hazard = 2; this.events.push({ type: 'status', id: this.player.id, text: ph.hazard.name, color: ph.hazard.color }); }
    if (ph.haste) b.speed *= ph.haste;
    if (ph.special) b.cd.special = 2.5;
  }

  /** Resultado del examen del jefe: aprobado, queda aturdido y pierde vida; si no, sigue invulnerable (se repite). */
  examResult(id: number, ok: boolean) {
    const b = this.bodies.find((x) => x.id === id);
    if (!b || b.dead) return;
    const ph = getUnit(b.defId).phases?.[(b.phaseIdx ?? 1) - 1];
    if (ok) {
      b.inv = 0;
      b.stun = 3;
      b.flash = 0.3;
      b.hp = Math.max(1, b.hp - Math.round(b.maxHp * 0.08));
      this.events.push({ type: 'status', id: b.id, text: '¡Examen aprobado!', color: '#ffd23d' });
      this.applyPhase(b, ph);
      for (const sid of ph?.summon ?? []) {
        const e = this.addEnemy(sid, b.x + (rand() - 0.5) * 3, b.z + (rand() - 0.5) * 3, Math.max(1, b.level - 1));
        e.aggro = true; e.xp = Math.round(e.xp / 2); e.coins = 0; e.drops = [];
        this.events.push({ type: 'summon', id: e.id });
      }
    } else {
      // Costo pequeño: el jefe pega una onda y el examen se repite
      this.damage(this.player, b, 4);
      this.events.push({ type: 'status', id: b.id, text: 'Sigue invulnerable', color: '#ff5d6c' });
    }
  }

  private startTrace(b: Body, def: TraceDef) {
    const ox = Math.round(b.x), oz = Math.round(b.z);
    b.act = { kind: 'trace', t: 0 };
    this.trace = { owner: b.id, def, ox, oz, step: 0, t: 0.9, marked: [] };
    this.events.push({ type: 'trace', id: b.id, def }, { type: 'cast', id: b.id, name: def.name, color: '#c23cff' });
  }

  private tickTrace(dt: number) {
    const tr = this.trace;
    if (!tr) return;
    const b = this.bodies.find((x) => x.id === tr.owner);
    if (!b || b.dead) { this.trace = null; return; }
    tr.t -= dt;
    if (tr.t > 0) return;
    if (tr.step < tr.def.tiles.length) {
      // Cada golpe del código enciende su casilla (avisa la línea donde va)
      const [dx, dz] = tr.def.tiles[tr.step];
      tr.marked.push([tr.ox + dx, tr.oz + dz]);
      this.events.push({ type: 'traceStep', line: tr.step });
      tr.step++;
      tr.t = 0.42;
      if (tr.step === tr.def.tiles.length) tr.t = 0.95;
      return;
    }
    // Termina el programa: todas las casillas marcadas explotan a la vez
    this.strikes.push({ id: uid(), team: 'enemy', owner: b.id, shape: 'tiles', x: tr.ox, z: tr.oz, r: 0.5, tiles: tr.marked, power: tr.def.power, t: 0, total: 0, color: '#c23cff' });
    for (const [x, z] of tr.marked) this.events.push({ type: 'boom', x, z, r: 0.6, color: '#c23cff' });
    this.trace = null;
    b.act = { kind: 'recover', t: 0.8 };
  }

  // ----- IA de enemigos -----

  /** A quién ataca un enemigo: al célebre defensor si está cerca; si no, al más cercano (jugador o célebre). */
  private targetFor(b: Body): Body {
    const al = this.ally();
    if (!al || al.dead) return this.player;
    const da = dist(b, al), dp = dist(b, this.player);
    if (al.role === 'defensor' && da < 5) return al;
    return da < dp - 0.8 ? al : this.player;
  }

  private ai(b: Body, dt: number) {
    const p = this.targetFor(b);
    b.tgt = p.id;
    const d = dist(b, p);
    // Los jefes esperan en su arena hasta que llegas (un poco más lejos que los demás)
    if (!b.aggro && !p.dead && d < (b.boss ? AGGRO + 3 : AGGRO)) b.aggro = true;
    if (b.aggro && !b.boss && b.home && dist(b, { x: b.home[0], z: b.home[1] }) > LEASH) b.aggro = false;
    const spd = b.speed * (b.slow > 0 ? 0.55 : 1) * dt;
    if (b.act) {
      b.act.t -= dt;
      if (b.act.kind === 'trace') return;
      if (b.act.t <= 0) b.act = b.act.kind === 'windup' ? { kind: 'recover', t: b.boss ? 0.5 : 0.65 } : undefined;
      return;
    }
    if (!b.aggro || p.dead) {
      // Pasea cerca de su casa
      if (!b.wander || b.wander.t <= 0) b.wander = { x: (b.home?.[0] ?? b.x) + (rand() - 0.5) * 4, z: (b.home?.[1] ?? b.z) + (rand() - 0.5) * 4, t: 2 + rand() * 3 };
      b.wander.t -= dt;
      const wd = dist(b, b.wander);
      if (wd > 0.2) { b.face = Math.atan2(b.wander.x - b.x, b.wander.z - b.z); this.move(b, Math.sin(b.face) * spd * 0.4, Math.cos(b.face) * spd * 0.4); }
      return;
    }
    b.face = Math.atan2(p.x - b.x, p.z - b.z);
    const abilities = getUnit(b.defId).abilities.filter((id) => (b.cd[id] ?? 0) <= 0);
    if (b.behavior === 'boss') return this.bossAi(b, d, spd, abilities);
    const ready = abilities.map((id) => getAbility(id)).sort((x, y) => y.power - x.power)
      .find((a) => d <= (a.range >= 3 ? a.range + 0.5 : a.shape === 'around' ? (a.area ?? 1) + 0.6 : 1.25 + b.r));
    if (ready) return this.enemyCast(b, ready);
    // Acercarse (los de distancia se quedan a unas 3,5 casillas)
    const want = b.behavior === 'ranged' ? 3.5 : 0.9 + b.r;
    if (d > want) this.move(b, Math.sin(b.face) * spd, Math.cos(b.face) * spd);
    else if (b.behavior === 'ranged' && d < want - 1) this.move(b, -Math.sin(b.face) * spd, -Math.cos(b.face) * spd);
  }

  /** El especial vigente del jefe: el de su última fase que lo cambie, o el suyo. */
  private specialOf(b: Body): SpecialDef | undefined {
    const u = getUnit(b.defId);
    for (let i = (b.phaseIdx ?? 0) - 1; i >= 0; i--) if (u.phases?.[i]?.special) return u.phases[i].special;
    return u.special;
  }

  private bossAi(b: Body, d: number, spd: number, ready: string[]) {
    // Peligro de la arena (fase): zonas avisadas cerca del jugador
    if (b.hazard && (b.cd.hazard ?? 0) <= 0) {
      const hz = b.hazard, p = this.player;
      b.cd.hazard = hz.every;
      for (let k = 0; k < hz.count; k++) {
        const x = p.x + (rand() - 0.5) * 7, z = p.z + (rand() - 0.5) * 7;
        if (!this.grid.walkable(Math.round(x), Math.round(z))) continue;
        this.strikes.push({ id: uid(), team: 'enemy', owner: b.id, shape: 'tiles', x, z, r: 0.5, tiles: [[Math.round(x), Math.round(z)]], power: hz.power * SPECIAL_POWER, t: 1.1, total: 1.1, color: hz.color, status: hz.status });
      }
    }
    // Ataque especial característico
    const sp = this.specialOf(b);
    if (sp && d < 12) {
      b.cd.special ??= 5;
      if (b.cd.special <= 0) { b.cd.special = sp.every * 1.2; b.pattern = (b.pattern ?? 0) + 1; return this.startSpecial(b, sp); }
    }

    const traces = getUnit(b.defId).traces ?? [];
    // Rotación: dos ataques normales y un trazado
    b.pattern ??= 0;
    if (traces.length && b.pattern % 3 === 2 && (b.cd.trace ?? 0) <= 0) {
      b.pattern++;
      b.cd.trace = 5;
      return this.startTrace(b, traces[Math.floor(rand() * traces.length)]);
    }
    const a = ready.map((id) => getAbility(id)).find((x) => d <= (x.shape === 'around' ? (x.area ?? 1) + 1.4 : x.range + 1.2));
    if (a) { b.pattern++; return this.enemyCast(b, a); }
    if (d > 1.6) this.move(b, Math.sin(b.face) * spd, Math.cos(b.face) * spd);
  }

  /** El enemigo prepara su golpe: queda marcado en el suelo y pega al terminar la preparación. */
  private enemyCast(b: Body, a: AbilityDef) {
    const windup = b.boss ? 0.85 : 0.6;
    b.cd[a.id] = cooldownOf(a) + (b.boss ? 0 : b.behavior === 'ranged' ? 2.4 : 0.6);
    b.act = { kind: 'windup', t: windup, ability: a.id };
    const color = a.color ?? '#ff5d6c';
    const p = this.bodies.find((o) => o.id === b.tgt && !o.dead) ?? this.player;
    if (a.range >= 3 && a.shape === 'single') {
      // Disparo: avisa la línea y después sale el proyectil
      this.strikes.push({ id: uid(), team: 'enemy', owner: b.id, shape: 'line', x: b.x, z: b.z, r: 0.35, dir: b.face, len: a.range + 1, power: 0, t: windup, total: windup, color, ability: a.id });
      this.later(windup, () => {
        if (b.dead || b.stun > 0) return;
        const dir = Math.atan2(p.x - b.x, p.z - b.z);
        this.projectiles.push({ id: uid(), team: 'enemy', owner: b.id, x: b.x, z: b.z, vx: Math.sin(dir) * 5.5, vz: Math.cos(dir) * 5.5, r: 0.22, life: 1.4, power: a.power, color, ability: a.id });
      });
    } else if (a.shape === 'around') {
      this.strikes.push({ id: uid(), team: 'enemy', owner: b.id, shape: 'circle', x: b.x, z: b.z, r: (a.area ?? 1) + (b.boss ? 1.1 : 0.6), power: a.power * (a.hits ?? 1), t: windup, total: windup, color, ability: a.id, status: a.status, push: 1 });
    } else if (a.shape === 'line') {
      this.strikes.push({ id: uid(), team: 'enemy', owner: b.id, shape: 'line', x: b.x, z: b.z, r: 0.5, dir: b.face, len: a.range + 0.5, power: a.power, t: windup, total: windup, color, ability: a.id, status: a.status });
    } else {
      this.strikes.push({ id: uid(), team: 'enemy', owner: b.id, shape: 'arc', x: b.x, z: b.z, r: 1.35 + b.r, dir: b.face, arc: 1.9, power: a.power * (a.hits ?? 1), t: windup, total: windup, color, ability: a.id, status: a.status });
    }
    this.events.push({ type: 'cast', id: b.id, name: a.name, color });
  }

  // ----- Ataques especiales de jefe -----

  private startSpecial(b: Body, sp: SpecialDef) {
    const end = Math.max(...sp.steps.map((st) => (st.at ?? 0) + this.stepLength(st)));
    b.act = { kind: 'special', t: end + 0.6 };
    this.events.push({ type: 'special', id: b.id, name: sp.name, shout: sp.shout, color: sp.color, invocation: sp.steps.some((st) => st.kind === 'invocacion') });
    for (const st of sp.steps) this.later((st.at ?? 0) + 0.9, () => { if (!b.dead) this.runStep(b, st, sp.color); });
  }

  private stepLength(st: SpecialStep): number {
    switch (st.kind) {
      case 'rain': return (st.spread ?? 1.5) + 1;
      case 'ring': return ((st.waves ?? 1) - 1) * (st.gap ?? 0.5) + 0.3;
      case 'beams': return 0.8 + (st.duration ?? 3);
      case 'charge': return st.times * 1.4;
      case 'slow': case 'pull': case 'invocacion': return st.duration;
      case 'zones': return (st.delay ?? 1.2) + 0.2;
      default: return 0.5;
    }
  }

  private zoneTiles(cx: number, cz: number, pattern: Extract<SpecialStep, { kind: 'zones' }>['pattern']): [number, number][] {
    const out: [number, number][] = [];
    for (let dz = -7; dz <= 7; dz++) for (let dx = -7; dx <= 7; dx++) {
      const r = Math.hypot(dx, dz);
      let on = false;
      if (pattern === 'cruz') on = (dx === 0 || dz === 0) && r > 0.5;
      else if (pattern === 'x') on = Math.abs(dx) === Math.abs(dz) && r > 0.5;
      else if (pattern === 'ajedrez') on = r <= 6 && (dx + dz + 20) % 2 === 0;
      else if (pattern === 'anillos') on = r > 1 && Math.round(r) % 2 === 0;
      else if (pattern === 'lineas') on = r <= 7 && (dz + 21) % 3 === 0;
      else if (pattern === 'espiral') { const a = Math.atan2(dz, dx); const want = ((a + Math.PI) / (2 * Math.PI)) * 2.2 + 1; on = r > 1 && Math.abs(((r - want) % 2.2 + 2.2) % 2.2) < 0.7; }
      const x = Math.round(cx) + dx, z = Math.round(cz) + dz;
      if (on && this.grid.walkable(x, z)) out.push([x, z]);
    }
    return out;
  }

  private runStep(b: Body, st: SpecialStep, color: string) {
    const p = this.player;
    const c = ('color' in st && st.color) || color;
    switch (st.kind) {
      case 'rain': {
        const n = st.count, spread = st.spread ?? 1.5, R = st.radius ?? 3.5;
        for (let i = 0; i < n; i++) this.later((i / n) * spread, () => {
          const o = st.target === 'self' || st.target === 'arena' ? b : p;
          const rr = (st.target === 'arena' ? R * 2 : R) * (i % 3 === 0 && st.target !== 'arena' ? 0.25 : 1);
          const x = o.x + (rand() - 0.5) * rr, z = o.z + (rand() - 0.5) * rr;
          this.strikes.push({ id: uid(), team: 'enemy', owner: b.id, shape: 'tiles', x, z, r: st.size ?? 0.9, tiles: [[Math.round(x), Math.round(z)]], power: st.power * SPECIAL_POWER, t: 0.9, total: 0.9, color: c, status: st.status });
        });
        break;
      }
      case 'ring': {
        const waves = st.waves ?? 1, v = st.speed ?? 4.5;
        for (let w = 0; w < waves; w++) this.later(w * (st.gap ?? 0.5), () => {
          if (b.dead) return;
          for (let k = 0; k < st.count; k++) {
            const a = (k / st.count) * Math.PI * 2 + w * (st.spin ?? 0.25);
            this.projectiles.push({ id: uid(), team: 'enemy', owner: b.id, x: b.x, z: b.z, vx: Math.sin(a) * v, vz: Math.cos(a) * v, r: 0.24, life: 9 / v, power: st.power * SPECIAL_POWER, color: c });
          }
        });
        break;
      }
      case 'beams': {
        const len = st.len ?? 7, turn = st.turn ?? 0.9, dur = st.duration ?? 3, a0 = rand() * Math.PI * 2;
        for (let k = 0; k < st.count; k++) this.strikes.push({ id: uid(), team: 'enemy', owner: b.id, shape: 'line', x: b.x, z: b.z, r: 0.45, dir: a0 + (k / st.count) * Math.PI * 2, len, power: 0, t: 0.8, total: 0.8, color: c });
        for (let t = 0; t < dur; t += 0.3) this.later(0.8 + t, () => {
          if (b.dead) return;
          for (let k = 0; k < st.count; k++) {
            const dir = a0 + (k / st.count) * Math.PI * 2 + turn * t;
            this.strikes.push({ id: uid(), team: 'enemy', owner: b.id, shape: 'line', x: b.x, z: b.z, r: 0.45, dir, len, power: st.power * SPECIAL_POWER, t: 0.01, total: 0.01, color: c, tick: true });
          }
        });
        break;
      }
      case 'charge': {
        for (let i = 0; i < st.times; i++) this.later(i * 1.4, () => {
          if (b.dead) return;
          const dir = Math.atan2(p.x - b.x, p.z - b.z), tiles: [number, number][] = [];
          for (let s = 1; s <= 8; s++) {
            const x = Math.round(b.x + Math.sin(dir) * s), z = Math.round(b.z + Math.cos(dir) * s);
            if (!this.grid.walkable(x, z)) break;
            if (!tiles.some(([a, bb]) => a === x && bb === z)) tiles.push([x, z]);
          }
          b.face = dir;
          this.strikes.push({ id: uid(), team: 'enemy', owner: b.id, shape: 'tiles', x: b.x, z: b.z, r: 0.5, tiles, power: st.power * SPECIAL_POWER, t: 0.75, total: 0.75, color: c, push: 2 });
          for (let s = 0; s < 8; s++) this.later(0.72 + s * 0.03, () => { if (!b.dead) this.move(b, (Math.sin(dir) * tiles.length) / 8, (Math.cos(dir) * tiles.length) / 8); });
        });
        break;
      }
      case 'clones': {
        for (let k = 0; k < st.count; k++) {
          const a = (k / st.count) * Math.PI * 2;
          const x = b.x + Math.sin(a) * 2.5, z = b.z + Math.cos(a) * 2.5;
          if (!this.grid.walkable(Math.round(x), Math.round(z))) continue;
          const e = this.addEnemy(b.defId, x, z, b.level);
          e.boss = false; e.decoy = true; e.hp = e.maxHp = Math.max(1, Math.round(b.maxHp * 0.02)); e.r = 0.5;
          e.xp = 0; e.coins = 0; e.drops = []; e.aggro = true; e.behavior = 'ranged'; e.atk = Math.round(b.atk * 0.6);
          this.events.push({ type: 'summon', id: e.id });
          this.later(st.duration ?? 8, () => { if (!e.dead) { e.dead = true; this.events.push({ type: 'death', id: e.id }); } });
        }
        break;
      }
      case 'slow': p.slow = Math.max(p.slow, st.duration); this.events.push({ type: 'status', id: p.id, text: 'El tiempo se estira…', color: c }); break;
      case 'pull': {
        const k = st.strength ?? 2.2;
        for (let t = 0; t < st.duration; t += 0.05) this.later(t, () => {
          if (b.dead || this.dash.t > 0) return;
          const d = Math.max(0.6, dist(b, p));
          this.move(p, ((b.x - p.x) / d) * k * 0.05, ((b.z - p.z) / d) * k * 0.05);
        });
        this.events.push({ type: 'status', id: p.id, text: '¡Te atrae!', color: c });
        break;
      }
      case 'zones': {
        const tiles = this.zoneTiles(b.x, b.z, st.pattern);
        this.strikes.push({ id: uid(), team: 'enemy', owner: b.id, shape: 'tiles', x: b.x, z: b.z, r: 0.5, tiles, power: st.power * SPECIAL_POWER, t: st.delay ?? 1.2, total: st.delay ?? 1.2, color: c, status: st.status });
        break;
      }
      case 'shield':
        b.guard = b.guardMax = st.points; b.guardBy = st.breakBy; b.exposed = 0; b.guardBack = 9999;
        this.events.push({ type: 'status', id: b.id, text: '¡Armadura!', color: '#8fd0ff' });
        break;
      case 'summon':
        for (const sid of st.ids) {
          const e = this.addEnemy(sid, b.x + (rand() - 0.5) * 3, b.z + (rand() - 0.5) * 3, Math.max(1, b.level - 1));
          e.aggro = true; e.xp = Math.round(e.xp / 2); e.coins = 0; e.drops = [];
          this.events.push({ type: 'summon', id: e.id });
        }
        break;
      case 'heal': b.hp = Math.min(b.maxHp, b.hp + Math.round(b.maxHp * st.amount)); this.events.push({ type: 'status', id: b.id, text: 'Se recupera', color: '#6fdc8c' }); break;
      case 'invocacion':
        this.events.push({ type: 'invoke', id: b.id, visual: st.visual, x: b.x, z: b.z, duration: st.duration, color: c });
        break;
      case 'minijuego':
        // Nadie pega mientras se juega: el jefe queda quieto e invulnerable hasta el resultado
        b.inv = 999; b.act = undefined;
        this.strikes = this.strikes.filter((s) => s.owner !== b.id);
        this.events.push({ type: 'minigame', id: b.id, tipo: st.tipo, concepts: st.concepts });
        break;
    }
  }

  /** Resultado del minijuego del jefe: ganado, queda aturdido, sin armadura y pierde vida; perdido, te golpea. */
  minigameResult(id: number, ok: boolean) {
    const b = this.bodies.find((x) => x.id === id);
    if (!b || b.dead) return;
    b.inv = 0;
    if (ok) {
      b.stun = 3.5; b.flash = 0.3;
      if (b.guard) { b.guard = 0; b.exposed = 6; b.guardBack = 9; this.events.push({ type: 'guard', id: b.id, broke: true }); }
      b.hp = Math.max(1, b.hp - Math.round(b.maxHp * 0.08));
      this.events.push({ type: 'status', id: b.id, text: '¡Reto ganado!', color: '#ffd23d' });
    } else {
      this.damage(this.player, b, 6);
      this.events.push({ type: 'status', id: b.id, text: 'Reto perdido', color: '#ff5d6c' });
    }
  }

  // ----- Célebre que acompaña -----


  private allyAi(b: Body, dt: number) {
    const p = this.player;
    if (p.dead) return;
    const spd = b.speed * (b.slow > 0 ? 0.55 : 1) * dt;
    const towards = (tx: number, tz: number, k = 1) => { const a = Math.atan2(tx - b.x, tz - b.z); b.face = a; this.move(b, Math.sin(a) * spd * k, Math.cos(a) * spd * k); };
    const u = getUnit(b.defId);
    const ready = u.abilities.map((id) => getAbility(id)).filter((a) => (b.cd[a.id] ?? 0) <= 0);
    // Apoyo: cura cuando te falta vida y potencia en pelea
    const healA = ready.find((a) => a.kind === 'heal');
    if (healA && p.hp < p.maxHp * 0.65 && dist(b, p) < 7) {
      const amt = Math.round(healA.power + p.maxHp * 0.08);
      p.hp = Math.min(p.maxHp, p.hp + amt);
      b.cd[healA.id] = cooldownOf(healA) + 4;
      this.events.push({ type: 'cast', id: b.id, name: healA.name, color: healA.color ?? '#6fdc8c' });
      this.events.push({ type: 'status', id: p.id, text: `+${amt}`, color: '#6fdc8c' });
      return;
    }
    // Enemigo más cercano que pelea, cerca tuyo o suyo
    let foe: Body | null = null, fd = Infinity;
    for (const e of this.enemies()) {
      if (!e.aggro && dist(e, p) > 5) continue;
      const d = Math.min(dist(e, b), dist(e, p) + 1);
      if (d < fd && d < 9) { fd = d; foe = e; }
    }
    const buffA = ready.find((a) => a.kind === 'buff');
    if (buffA && foe) {
      b.cd[buffA.id] = cooldownOf(buffA) + 6;
      const stt = buffA.status?.[0]?.id;
      this.events.push({ type: 'cast', id: b.id, name: buffA.name, color: buffA.color ?? '#8fd0ff' });
      if (stt === 'protegido') { p.inv = Math.max(p.inv, 0.8); this.events.push({ type: 'status', id: p.id, text: 'Protegido', color: '#8fd0ff' }); }
      else if (stt === 'regenerando') { p.hp = Math.min(p.maxHp, p.hp + Math.round(p.maxHp * 0.15)); this.events.push({ type: 'status', id: p.id, text: 'Regenerando', color: '#6fdc8c' }); }
      else { p.energy = Math.min(p.maxEnergy, p.energy + 2); this.gainUlt(8); this.events.push({ type: 'status', id: p.id, text: 'Potenciado', color: '#ffd23d' }); }
      return;
    }
    if (b.act) { b.act.t -= dt; if (b.act.t <= 0) b.act = undefined; return; }
    if (!foe) {
      // Sin pelea: te sigue de cerca, un poco atrás
      const d = dist(b, p);
      if (d > 2.2) towards(p.x, p.z, d > 5 ? 1.4 : 1);
      if (d > 14) { b.x = p.x + 0.6; b.z = p.z + 0.6; }
      return;
    }
    const d = dist(b, foe);
    b.face = Math.atan2(foe.x - b.x, foe.z - b.z);
    const atkA = ready.filter((a) => a.kind === 'attack').sort((x, y) => y.power * (y.hits ?? 1) - x.power * (x.hits ?? 1))
      .find((a) => d <= (a.shape === 'around' ? (a.area ?? 1) + 0.6 : a.range >= 2 ? a.range + 0.3 : 1.3 + foe!.r));
    if (atkA) return this.allyCast(b, atkA, foe);
    const want = b.role === 'tirador' || b.role === 'apoyo' ? 3.2 : 0.9 + foe.r;
    if (d > want + 0.3) towards(foe.x, foe.z);
    else if (d < want - 1) towards(b.x * 2 - foe.x, b.z * 2 - foe.z, 0.7);
    else if ((b.cd.golpe ?? 0) <= 0 && d < 1.4 + foe.r) {
      // Golpe básico entre habilidad y habilidad
      b.cd.golpe = 0.9;
      this.strikes.push({ id: uid(), team: 'player', owner: b.id, shape: 'arc', x: b.x, z: b.z, r: 1.3, dir: b.face, arc: 1.6, power: 3, t: 0.12, total: 0.12, color: '#ffffff', ability: 'golpe', quiet: true, push: 0.5 });
      this.events.push({ type: 'swing', id: b.id, dir: b.face, color: '#ffffff', step: 0 });
    }
  }

  private allyCast(b: Body, a: AbilityDef, foe: Body) {
    b.cd[a.id] = cooldownOf(a) + 1.2;
    b.act = { kind: 'recover', t: 0.45 };
    const color = a.color ?? '#ffd23d';
    this.events.push({ type: 'cast', id: b.id, name: a.name, color });
    const hits = a.hits ?? 1;
    for (let h = 0; h < hits; h++) {
      if (a.shape === 'single' && a.range >= 2) {
        const dir = Math.atan2(foe.x - b.x, foe.z - b.z), v = 9;
        this.later(h * 0.15, () => { if (!b.dead) this.projectiles.push({ id: uid(), team: 'player', owner: b.id, x: b.x, z: b.z, vx: Math.sin(dir) * v, vz: Math.cos(dir) * v, r: 0.3, life: (a.range + 1) / v, power: a.power, color, ability: a.id }); });
      } else if (a.shape === 'area') {
        this.strikes.push({ id: uid(), team: 'player', owner: b.id, shape: 'circle', x: foe.x, z: foe.z, r: (a.area ?? 1) + 0.4, power: a.power, t: 0.35 + h * 0.15, total: 0.35, color, ability: a.id, status: a.status });
      } else if (a.shape === 'around') {
        this.strikes.push({ id: uid(), team: 'player', owner: b.id, shape: 'circle', x: b.x, z: b.z, r: (a.area ?? 1) + 0.4, power: a.power, t: 0.2 + h * 0.15, total: 0.2, color, ability: a.id, status: a.status, push: 1 });
      } else if (a.shape === 'line') {
        this.strikes.push({ id: uid(), team: 'player', owner: b.id, shape: 'line', x: b.x, z: b.z, r: 0.5, dir: b.face, len: a.range + 0.5, power: a.power, t: 0.25 + h * 0.15, total: 0.25, color, ability: a.id, status: a.status });
        if (h === 0) this.events.push({ type: 'beam', x: b.x, z: b.z, dir: b.face, len: a.range + 0.5, w: 0.5, color });
      } else {
        this.strikes.push({ id: uid(), team: 'player', owner: b.id, shape: 'arc', x: b.x, z: b.z, r: 1.4 + b.r, dir: b.face, arc: 1.8, power: a.power, t: 0.12 + h * 0.18, total: 0.12, color, ability: a.id, status: a.status });
        if (h === 0) this.events.push({ type: 'swing', id: b.id, dir: b.face, color, step: 1 });
      }
    }
  }

  private timers: { t: number; fn: () => void }[] = [];
  private later(t: number, fn: () => void) { this.timers.push({ t, fn }); }

  // ----- Jugador -----

  /** Hacia dónde apuntar: el enemigo más cercano delante (ayuda en el celular) o hacia donde mira. */
  autoAim(range = 3): number {
    const p = this.player;
    let best: Body | null = null, bd = Infinity;
    for (const e of this.enemies()) {
      const d = dist(p, e);
      if (d > range) continue;
      const off = Math.abs(wrap(Math.atan2(e.x - p.x, e.z - p.z) - p.face));
      const score = d + off * 1.2;
      if (score < bd) { bd = score; best = e; }
    }
    return best ? Math.atan2(best.x - p.x, best.z - p.z) : p.face;
  }

  private playerTick(dt: number, i: Intent) {
    const p = this.player;
    if (p.dead) return;
    // El búfer de entrada se llena también durante la esquiva o un golpe (así se encadenan)
    this.buf.attack -= dt; this.buf.dash -= dt;
    if (i.attack) { this.buf.attack = 0.2; this.buf.aim = i.aim; }
    if (i.dash) this.buf.dash = 0.15;
    this.combo.cd -= dt; this.combo.t -= dt; this.dash.cd -= dt;
    if (this.combo.t <= 0) this.combo.step = 0;
    p.energy = Math.min(p.maxEnergy, p.energy + (dt / ENERGY_REGEN) * (1 + (this.perks.energy ?? 0)));
    this.tickHand(dt);
    if (this.pending) return;
    if (p.stun > 0) return;
    // Esquiva: un salto corto con invulnerabilidad
    if (this.dash.t > 0) {
      this.dash.t -= dt;
      this.move(p, this.dash.dx * DASH_SPEED * dt, this.dash.dz * DASH_SPEED * dt);
      return;
    }
    const len = Math.hypot(i.mx, i.mz);
    const wantDash = i.dash || this.buf.dash > 0, wantAttack = i.attack || this.buf.attack > 0;
    if (wantDash && this.dash.cd <= 0) {
      this.buf.dash = 0;
      const dir = len > 0.1 ? Math.atan2(i.mx, i.mz) : p.face;
      this.dash = { t: DASH_TIME, cd: DASH_CD, dx: Math.sin(dir), dz: Math.cos(dir) };
      p.inv = Math.max(p.inv, DASH_INV);
      // Reliquia: una onda al esquivar (solo si hay pelea cerca)
      if (this.perks.dashNova && this.enemies().some((e) => dist(e, p) < 3)) {
        this.strikes.push({ id: uid(), team: 'player', owner: p.id, shape: 'circle', x: p.x, z: p.z, r: 1.4, power: this.perks.dashNova, t: 0.05, total: 0.05, color: '#ffd23d', quiet: true, push: 2 });
        this.events.push({ type: 'boom', x: p.x, z: p.z, r: 1.4, color: '#ffd23d' });
      }
      p.face = dir;
      return;
    }
    if (wantAttack && this.combo.cd <= 0) { this.buf.attack = 0; return this.basicAttack(i.aim ?? this.buf.aim); }
    if (i.skill !== undefined) this.playCard(i.skill, i.aim);
    if (len > 0.1) {
      const k = Math.min(1, len) * p.speed * (p.slow > 0 ? 0.6 : 1) * dt * (this.combo.t > 0.35 ? 0.4 : 1);
      p.face = Math.atan2(i.mx, i.mz);
      this.move(p, (i.mx / len) * k, (i.mz / len) * k);
    }
    if (i.look !== undefined && this.combo.t <= 0.35) p.face = i.look;
  }

  /** Golpe básico en combo de tres: el tercero pega más y empuja. */
  private basicAttack(aim?: number) {
    const p = this.player;
    const a = getAbility(this.basic);
    p.face = aim ?? this.autoAim(2.6);
    const step = this.combo.step;
    const last = step === 2;
    // Un pasito hacia adelante en cada golpe
    this.move(p, Math.sin(p.face) * 0.22, Math.cos(p.face) * 0.22);
    this.strikes.push({ id: uid(), team: 'player', owner: p.id, shape: 'arc', x: p.x, z: p.z, r: last ? 1.6 : 1.4, dir: p.face, arc: last ? 2.2 : 1.6, power: a.power, mult: last ? 1.6 : 1, t: 0.06, total: 0.06, color: '#ffffff', ability: a.id, quiet: true, push: last ? 1.5 : 0.6 });
    this.events.push({ type: 'swing', id: p.id, dir: p.face, color: a.color ?? '#ffffff', step });
    this.combo = { step: (step + 1) % 3, t: COMBO_WINDOW, cd: last ? ATTACK_CD * 1.6 : ATTACK_CD };
  }

  /** ¿Se puede jugar la carta de ese hueco? (que haya carta, energía y nada pendiente) */
  canPlay(slot: number) {
    const id = this.hand[slot];
    return !!id && !this.pending && this.player.energy >= getAbility(id).cost && !this.player.dead;
  }

  /** Juega la carta de un hueco: gasta energía, el hueco empieza a robar, y la carta sale (o pide su QTE). */
  playCard(slot: number, aim?: number) {
    if (!this.canPlay(slot)) return;
    const id = this.hand[slot]!;
    const a = getAbility(id);
    const p = this.player;
    p.energy -= a.cost;
    this.hand[slot] = null;
    this.refill[slot] = this.refillMax[slot] = refillOf(a);
    this.discard.push(id);
    const dir = aim ?? this.autoAim(a.range >= 3 ? a.range + 1 : 2.6);
    p.face = dir;
    if (a.qte && this.qteEnabled) {
      this.pending = { ability: id, aim: dir };
      this.events.push({ type: 'qte', ability: id, kind: a.qte });
      return;
    }
    this.cast(id, dir, 1);
  }

  /** Resultado del QTE (0 = fallado, 1 = perfecto): la carta pendiente sale con esa potencia. */
  resolveQte(score: number) {
    const pd = this.pending;
    if (!pd) return;
    this.pending = null;
    const s = Math.max(0, Math.min(1, score));
    this.events.push({ type: 'qteResult', ability: pd.ability, score: s });
    // Vuelve a apuntar (en cámara lenta los enemigos pudieron moverse un poco)
    const a = getAbility(pd.ability);
    this.player.face = pd.aim;
    this.cast(pd.ability, this.autoAim(a.range >= 3 ? a.range + 1 : 2.6), 1 + QTE_BONUS * s);
  }

  /** La carta sale: la forma de la habilidad decide cómo se juega en tiempo real. */
  private cast(id: string, aim: number, mult: number): void {
    const p = this.player;
    const a = getAbility(id);
    p.face = aim;
    // Carta condicional: SI hay alguien cerca sale una rama, SI NO la otra
    if (a.branch) {
      const near = this.enemies().some((e) => dist(e, p) <= a.branch!.near + e.r);
      const next = near ? a.branch.then : a.branch.else;
      this.events.push({ type: 'status', id: p.id, text: near ? 'SI cerca → ENTONCES' : 'SI NO →', color: a.color ?? '#5ec8ff' });
      this.cast(next, near ? aim : this.autoAim(getAbility(next).range + 1), mult);
      return;
    }
    const color = a.color ?? '#5ec8ff';
    this.events.push({ type: 'cast', id: p.id, name: a.name, color });
    if (a.kind === 'heal' || a.kind === 'buff') {
      const amount = Math.min(p.maxHp - p.hp, Math.round((a.power + p.atk * 0.5) * mult));
      if (amount > 0) { p.hp += amount; this.events.push({ type: 'heal', id: p.id, amount }); }
      for (const st of a.status ?? []) if (st.id === 'protegido') p.inv = Math.max(p.inv, 0.6);
      return;
    }
    if (a.shape === 'area' || (a.shape === 'single' && a.range >= 2)) {
      const v = 9;
      this.projectiles.push({ id: uid(), team: 'player', owner: p.id, x: p.x, z: p.z, vx: Math.sin(p.face) * v, vz: Math.cos(p.face) * v, r: 0.3, life: (a.range + 1) / v, power: a.power, mult, color, blast: a.shape === 'area' ? (a.area ?? 1) + 0.7 : undefined, ability: a.id });
      return;
    }
    if (a.shape === 'around') {
      this.strikes.push({ id: uid(), team: 'player', owner: p.id, shape: 'circle', x: p.x, z: p.z, r: (a.area ?? 1) + 0.8 + (mult > 1.3 ? 0.4 : 0), power: a.power * (a.hits ?? 1), mult, t: 0.05, total: 0.05, color, ability: a.id, quiet: true, push: 1.4 * mult });
      this.events.push({ type: 'boom', x: p.x, z: p.z, r: (a.area ?? 1) + 0.8, color });
      return;
    }
    if (a.shape === 'line') {
      this.strikes.push({ id: uid(), team: 'player', owner: p.id, shape: 'line', x: p.x, z: p.z, r: 0.6, dir: p.face, len: a.range + 1, power: a.power * (a.hits ?? 1), mult, t: 0.05, total: 0.05, color, ability: a.id, quiet: true });
      this.events.push({ type: 'beam', x: p.x, z: p.z, dir: p.face, len: a.range + 1, w: 0.6, color });
      return;
    }
    // Golpes seguidos (Secuencia): ráfaga de cortes con un avance
    const n = a.hits ?? 1;
    for (let k = 0; k < n; k++) this.later(k * 0.11, () => {
      if (p.dead) return;
      this.move(p, Math.sin(p.face) * 0.18, Math.cos(p.face) * 0.18);
      this.strikes.push({ id: uid(), team: 'player', owner: p.id, shape: 'arc', x: p.x, z: p.z, r: 1.6, dir: p.face, arc: 2.1, power: a.power, mult: mult * (k === n - 1 ? 1.3 : 1), t: 0.03, total: 0.03, color, ability: a.id, quiet: true, push: k === n - 1 ? 1.3 : 0.3 });
      this.events.push({ type: 'swing', id: p.id, dir: p.face, color, step: k });
    });
  }

  /** Definitiva: onda enorme alrededor. `mult` sale del reto (acertarlo la hace devastadora). */
  ultimate(mult: number) {
    const p = this.player;
    if (this.ult < 100 || p.dead) return;
    this.ult = 0;
    const best = [this.basic, ...this.deck].map((id) => getAbility(id)).filter((a) => a.kind === 'attack').reduce((x, y) => (y.power * (y.hits ?? 1) > x.power * (x.hits ?? 1) ? y : x));
    const power = Math.round(best.power * (best.hits ?? 1) * 2.4 + 14);
    this.strikes.push({ id: uid(), team: 'player', owner: p.id, shape: 'circle', x: p.x, z: p.z, r: 3.6, power, mult, t: 0.05, total: 0.05, color: '#ffd23d', ability: best.id, quiet: true, push: 3, pierce: true });
    this.events.push({ type: 'boom', x: p.x, z: p.z, r: 3.6, color: '#ffd23d' });
    p.inv = Math.max(p.inv, 0.8);
    this.hitstop = 0.12;
  }

  // ----- Paso de simulación -----

  private hits(s: Strike, b: Body): boolean {
    const dx = b.x - s.x, dz = b.z - s.z, d = Math.hypot(dx, dz);
    if (s.shape === 'circle') return d <= s.r + b.r;
    if (s.shape === 'arc') return d <= s.r + b.r && Math.abs(wrap(Math.atan2(dx, dz) - (s.dir ?? 0))) <= (s.arc ?? 2) / 2 + b.r / Math.max(0.5, d);
    if (s.shape === 'line') {
      const ux = Math.sin(s.dir ?? 0), uz = Math.cos(s.dir ?? 0);
      const along = dx * ux + dz * uz, across = Math.abs(dx * uz - dz * ux);
      return along >= -0.2 && along <= (s.len ?? 1) + b.r && across <= s.r + b.r;
    }
    return !!s.tiles?.some(([x, z]) => Math.abs(b.x - x) <= 0.5 + b.r * 0.5 && Math.abs(b.z - z) <= 0.5 + b.r * 0.5);
  }

  step(dt: number, intent: Intent) {
    if (this.paused) return;
    if (this.hitstop > 0) { this.hitstop -= dt; return; }
    if (this.pending) dt *= QTE_SLOWMO;
    this.time += dt;
    for (const t of [...this.timers]) { t.t -= dt; if (t.t <= 0) { this.timers.splice(this.timers.indexOf(t), 1); t.fn(); } }
    for (const b of this.bodies) {
      if (b.dead) continue;
      b.inv = Math.max(0, b.inv - dt);
      b.flash = Math.max(0, b.flash - dt);
      b.slow = Math.max(0, b.slow - dt);
      for (const k of Object.keys(b.cd)) b.cd[k] -= dt;
      // Guardia rota: expuesto un rato y después se rearma
      if (b.guardMax && (b.guard ?? 0) <= 0) {
        b.exposed = Math.max(0, (b.exposed ?? 0) - dt);
        b.guardBack = (b.guardBack ?? 0) - dt;
        if (b.guardBack <= 0) { b.guard = b.guardMax; this.events.push({ type: 'status', id: b.id, text: 'Guardia arriba', color: '#8fd0ff' }); }
      }
      if (b.burn > 0) { b.burn -= dt; if (Math.floor(b.burn * 1.5) !== Math.floor((b.burn + dt) * 1.5)) { b.hp = Math.max(1, b.hp - Math.max(1, Math.round(b.maxHp * 0.02))); } }
      // Empuje que se frena
      if (Math.abs(b.kx) + Math.abs(b.kz) > 0.01) { this.move(b, b.kx * dt, b.kz * dt); b.kx *= Math.exp(-dt * 10); b.kz *= Math.exp(-dt * 10); }
      if (b.stun > 0) { b.stun -= dt; continue; }
      if (b.team === 'enemy') this.ai(b, dt);
      else if (b.ally) this.allyAi(b, dt);
    }
    // El célebre caído vuelve al rato, al lado tuyo
    const al = this.ally();
    if (al?.dead && al.back !== undefined && (al.back -= dt) <= 0) {
      al.dead = false; al.back = undefined; al.hp = Math.round(al.maxHp * 0.5); al.x = this.player.x + 0.6; al.z = this.player.z + 0.6; al.inv = 1;
      this.events.push({ type: 'status', id: al.id, text: '¡Vuelve!', color: '#6fdc8c' });
    }
    this.playerTick(dt, intent);
    this.separate();
    this.tickTrace(dt);
    // Golpes pendientes
    for (const s of [...this.strikes]) {
      s.t -= dt;
      if (s.t > 0) continue;
      this.strikes.splice(this.strikes.indexOf(s), 1);
      const owner = this.bodies.find((b) => b.id === s.owner);
      if (!owner || (owner.dead && s.team === 'enemy') || (owner.stun > 0 && s.team === 'enemy' && s.shape !== 'tiles')) continue;
      if (s.team === 'enemy' && s.shape !== 'tiles') { s.x = owner.x; s.z = owner.z; }
      if (s.team === 'enemy' && s.shape === 'line' && s.power > 0) this.events.push({ type: 'beam', x: s.x, z: s.z, dir: s.dir ?? 0, len: s.len ?? 1, w: s.r, color: s.color });
      for (const b of this.bodies) {
        if (b.dead || b.team === s.team || !this.hits(s, b)) continue;
        // Los rayos que giran pegan como mucho una vez por segundo a cada uno
        if (s.tick) { if ((b.tickSafe ?? 0) > this.time) continue; b.tickSafe = this.time + 1; }
        this.damage(b, owner, s.power, s.mult ?? 1, s.ability, s.pierce);
        if (!b.dead && b.inv <= 0) for (const st of s.status ?? []) this.applyStatus(b, st);
      }
    }
    // Proyectiles
    for (const pr of [...this.projectiles]) {
      pr.x += pr.vx * dt; pr.z += pr.vz * dt; pr.life -= dt;
      const hit = this.bodies.find((b) => !b.dead && b.team !== pr.team && Math.hypot(b.x - pr.x, b.z - pr.z) <= b.r + pr.r);
      const wall = !this.grid.walkable(Math.round(pr.x), Math.round(pr.z));
      if (!hit && !wall && pr.life > 0) continue;
      this.projectiles.splice(this.projectiles.indexOf(pr), 1);
      const owner = this.bodies.find((b) => b.id === pr.owner) ?? null;
      if (pr.blast) {
        this.events.push({ type: 'boom', x: pr.x, z: pr.z, r: pr.blast, color: pr.color });
        for (const b of this.bodies) if (!b.dead && b.team !== pr.team && Math.hypot(b.x - pr.x, b.z - pr.z) <= pr.blast + b.r) this.damage(b, owner, pr.power, pr.mult ?? 1, pr.ability);
      } else if (hit) this.damage(hit, owner, pr.power, pr.mult ?? 1, pr.ability);
    }
    // Botín: vuela hacia el jugador
    const p = this.player;
    for (const k of [...this.pickups]) {
      k.t += dt;
      if (k.t < 0.35 || p.dead) continue;
      const d = Math.hypot(p.x - k.x, p.z - k.z);
      const v = Math.min(1, dt * (6 + k.t * 8) / Math.max(0.01, d));
      k.x += (p.x - k.x) * v; k.z += (p.z - k.z) * v;
      if (d < 0.4) { this.pickups.splice(this.pickups.indexOf(k), 1); this.events.push({ type: 'pickup', kind: k.kind, value: k.value, item: k.item }); }
    }
    // Los muertos se van de la lista después de un rato (la vista ya los animó)
    if (this.bodies.length > 40) this.bodies = this.bodies.filter((b) => !b.dead || b === p);
  }

  /** Saca los eventos acumulados. */
  drain(): SimEvent[] { const e = this.events; this.events = []; return e; }
}
