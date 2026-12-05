// Estado de la partida y guardado local. Un solo jugador: el protagonista ('yo') y sus reclutas.
import { abilityById, getUnit, itemById, unitById, upgradeById } from '../data/registry';

/** Avisos al descubrir algo (la interfaz muestra un cartel). */
export const discoverHooks: ((entry: string) => void)[] = [];
import type { ModelSpec, RelicPerks, Stats } from '../data/types';
import { careerById } from '../data/carreras';

/** Un miembro del grupo. La ficha (UnitDef) da la base; aquí va lo que cambia al jugar. */
export interface MemberState {
  id: string;
  level: number;
  xp: number;
  hp: number;
  energy: number;
  /** Habilidades aprendidas además de las de su ficha. */
  learned: string[];
}

export interface SaveData {
  v: 1;
  name: string;
  /** Aspecto del protagonista (se mezcla sobre el de la ficha 'yo'). */
  look: Partial<ModelSpec>;
  /** Carrera (raza) elegida al empezar. */
  career?: string;
  /** Modo de la partida (si falta, es una partida de antes de los modos: Universidad). */
  modo?: ModoId;
  members: MemberState[];
  /** Quiénes pelean (hasta MAX_ACTIVE). El resto espera en El Archivo. */
  active: string[];
  inventory: Record<string, number>;
  coins: number;
  flags: Record<string, boolean>;
  field: string;
  zone: string;
  pos: [number, number];
  /** Habilidades vistas en combate. */
  seen: string[];
  /** Enciclopedia: entradas descubiertas ('concepto:id', 'celebre:id', 'reliquia:id', 'lugar:id', 'bestia:id'). */
  codex: string[];
  /** Historial de cada reto: aciertos, fallos y cuándo se vio (número de reto respondido). */
  retos: Record<string, { ok: number; fail: number; last: number }>;
  /** Retos respondidos en total (reloj del repaso espaciado). */
  answered: number;
  /** Enemigos vencidos por tipo. */
  kills: Record<string, number>;
  /** Misiones: paso actual (igual al largo = terminada). */
  quests: Record<string, number>;
  /** Mazo del protagonista (ids de habilidad, con repetidas). Sin él, se arma solo. */
  deck?: string[];
  playMs: number;
  /** Fichas de invocación (se ganan jugando). */
  fichas?: number;
  /** Célebres reclutados: estrellas extra por repetidos (0 = recién llegado). */
  celebres?: Record<string, number>;
  /** El célebre que te acompaña (id de roster, sin 'c_'). */
  companion?: string;
  /** Reliquias puestas (hasta RELIC_SLOTS). */
  relics?: string[];
  /** Reloj del juego: día, segundos dentro del día y eventos de una vez por día ya ocurridos. */
  clock?: { day: number; t: number; done: string[] };
  /** Mejoras compradas: nivel de cada una. */
  upgrades?: Record<string, number>;
  /** Vínculo con cada célebre (puntos). */
  bonds?: Record<string, number>;
  /** Cuándo fue la última charla con cada célebre (playMs): una cada BOND_TALK_MS. */
  bondTalk?: Record<string, number>;
  /** Consumible del atajo rápido (G). */
  quick?: string;
}

export const RELIC_SLOTS = 3;
/** Puntos de vínculo para cada nivel (el 0 es el de partida). */
export const BOND_LEVELS = [0, 20, 60, 130, 230, 380];
export const BOND_MAX = BOND_LEVELS.length - 1;
/** Minutos de juego entre charlas con el mismo célebre. */
export const BOND_TALK_MS = 6 * 60 * 1000;
/** Lo que da cada nivel de vínculo (texto para la interfaz; los números se usan abajo). */
export const BOND_PERKS = [
  'Recién llegado',
  '+8 % a sus stats',
  'Su aura vale ×1,5',
  'Sintonía: ataque combinado (R)',
  '+16 % a sus stats y vuelve más rápido',
  'Su aura vale ×2 y la Sintonía pega más',
];

export const MAX_ACTIVE = 4;
/** Límites del mazo: con menos de MIN_DECK la mano se quedaría vacía seguido. */
export const MIN_DECK = 4;
export const MAX_DECK = 10;
export const MAX_COPIES = 3;
export const MAX_LEVEL = 60;
import { getModo, type ModoId } from '../data/modos';

/** Llave del guardado de un modo (cada modo guarda aparte). */
const keyOf = (m: ModoId) => getModo(m).saveKey;

/** EXP para pasar del nivel `lv` al siguiente. */
export const xpToNext = (lv: number) => Math.round(30 + lv * lv * 6);

/** Stats de una ficha a cierto nivel. */
export function statsAt(id: string, level: number): Stats {
  const d = getUnit(id);
  const g = d.growth ?? {};
  const k = level - 1;
  return {
    hp: Math.round(d.stats.hp + (g.hp ?? d.stats.hp * 0.1) * k),
    atk: Math.round(d.stats.atk + (g.atk ?? 1) * k),
    def: Math.round(d.stats.def + (g.def ?? 0.5) * k),
    mov: d.stats.mov + Math.floor((g.mov ?? 0) * k),
    spd: Math.round(d.stats.spd + (g.spd ?? 0.2) * k),
    energy: d.stats.energy + Math.floor((g.energy ?? 0) * k),
  };
}

function newMember(id: string, level = 1): MemberState {
  const st = statsAt(id, level);
  return { id, level, xp: 0, hp: st.hp, energy: st.energy, learned: [] };
}

export function newSave(name: string, look: Partial<ModelSpec> = {}, career = 'software', modo: ModoId = 'universidad'): SaveData {
  // Cada modo empieza en su lugar: la Universidad en el campus, el primer día; la Historia en el Archivo
  const st = getModo(modo).start;
  return {
    v: 1, name, look, career, modo,
    members: [newMember('yo')], active: ['yo'],
    inventory: { galleta: 1 }, coins: 0, flags: { [`modo_${modo}`]: true },
    field: st.field, zone: st.zone, pos: [...st.pos],
    seen: [], codex: [], retos: {}, answered: 0, kills: {}, quests: {}, playMs: 0,
  };
}

class Game {
  s: SaveData = newSave('Estudiante');
  /** Partida de prueba (?prueba): no se guarda, para no pisar la de verdad. */
  noSave = false;

  // ----- Guardado -----
  /** Modo de la partida en curso. */
  get modo(): ModoId { return this.s.modo ?? 'universidad'; }
  hasSave(m: ModoId) { try { return !!localStorage.getItem(keyOf(m)); } catch { return false; } }
  save() { if (this.noSave) return; try { localStorage.setItem(keyOf(this.modo), JSON.stringify(this.s)); } catch { /* sin almacenamiento: la partida dura la sesión */ } }
  load(m: ModoId): boolean {
    try {
      const raw = localStorage.getItem(keyOf(m));
      if (!raw) return false;
      const d = JSON.parse(raw) as SaveData;
      if (d.v !== 1) return false;
      // Miembros que ya no existen en los datos se descartan (cambios de contenido entre versiones)
      d.members = d.members.filter((m) => unitById.has(m.id));
      d.active = d.active.filter((id) => d.members.some((m) => m.id === id));
      if (!d.active.length) d.active = ['yo'];
      // Partidas de la etapa 1: sin Enciclopedia ni historial de retos
      d.codex ??= [];
      d.retos ??= {};
      d.answered ??= 0;
      d.kills ??= {};
      d.quests ??= {};
      d.modo ??= m;
      d.flags[`modo_${m}`] = true;
      this.s = d;
      // Desbloqueos (partidas de antes del ritmo poco a poco): lo que ya se tenía, sigue
      if (this.cards().length) d.flags.u_cartas = true;
      if (new Set(this.cards()).size >= 3) d.flags.u_mazo = true;
      if (d.flags.bucle_roto) d.flags.u_definitiva = true;
      return true;
    } catch { return false; }
  }
  wipe(m: ModoId) { try { localStorage.removeItem(keyOf(m)); } catch { /* nada que borrar */ } }

  // ----- Grupo -----
  member(id: string) { return this.s.members.find((m) => m.id === id); }
  activeMembers() { return this.s.active.map((id) => this.member(id)!).filter(Boolean); }
  /** Nombre visible: el protagonista usa el del jugador. */
  nameOf(id: string) { return id === 'yo' ? this.s.name : getUnit(id).name; }
  model(id: string): ModelSpec { const base = getUnit(id).model; return id === 'yo' ? { ...base, ...this.s.look } : base; }
  stats(m: MemberState) {
    const st = statsAt(m.id, m.level);
    // La carrera (raza) del protagonista suma su rasgo
    const bonus = m.id === 'yo' ? careerById.get(this.s.career ?? '')?.trait.bonus : undefined;
    if (bonus) for (const k of Object.keys(bonus) as (keyof Stats)[]) st[k] += bonus[k] ?? 0;
    if (m.id !== 'yo') return st;
    // El célebre que te acompaña suma su aura (el vínculo la hace valer más)
    const comp = this.s.companion;
    const aura = comp ? unitById.get(`c_${comp}`)?.celebre?.aura : undefined;
    if (aura) {
      const lv = this.bondLevel(comp!), k = lv >= 5 ? 2 : lv >= 2 ? 1.5 : 1;
      for (const key of Object.keys(aura) as (keyof Stats)[]) st[key] = Math.max(1, st[key] + Math.round((aura[key] ?? 0) * k));
    }
    // Reliquias puestas y mejoras compradas
    const add = (b?: Partial<Stats>, n = 1) => { if (b) for (const key of Object.keys(b) as (keyof Stats)[]) st[key] += (b[key] ?? 0) * n; };
    for (const id of this.relics()) add(itemById.get(id)?.bonus);
    for (const [id, n] of Object.entries(this.s.upgrades ?? {})) add(upgradeById.get(id)?.stats, n);
    return st;
  }

  // ----- Reliquias y mejoras -----
  relics(): string[] { return (this.s.relics ?? []).filter((id) => this.count(id) > 0); }
  /** Pone o quita una reliquia. Devuelve false si no hay hueco. */
  toggleRelic(id: string): boolean {
    const cur = this.relics();
    if (cur.includes(id)) { this.s.relics = cur.filter((x) => x !== id); return true; }
    if (cur.length >= RELIC_SLOTS) return false;
    this.s.relics = [...cur, id];
    return true;
  }
  upgrade(id: string) { return this.s.upgrades?.[id] ?? 0; }
  /** Todos los efectos juntos: reliquias puestas y mejoras. */
  perks(): RelicPerks {
    const out: Record<string, number> = {};
    const add = (p?: RelicPerks, n = 1) => { if (p) for (const [k, v] of Object.entries(p)) out[k] = (out[k] ?? 0) + (v as number) * n; };
    for (const id of this.relics()) add(itemById.get(id)?.perks);
    for (const [id, n] of Object.entries(this.s.upgrades ?? {})) add(upgradeById.get(id)?.perks, n);
    return out as RelicPerks;
  }

  // ----- Vínculos -----
  bond(id: string) { return this.s.bonds?.[id] ?? 0; }
  bondLevel(id: string) { const p = this.bond(id); let lv = 0; while (lv < BOND_MAX && p >= BOND_LEVELS[lv + 1]) lv++; return lv; }
  /** Suma puntos de vínculo; devuelve el nivel nuevo si subió. */
  addBond(id: string, n: number): number | null {
    if (!this.hasCeleb(id)) return null;
    const before = this.bondLevel(id);
    this.s.bonds ??= {};
    this.s.bonds[id] = Math.min(BOND_LEVELS[BOND_MAX], this.bond(id) + n);
    const after = this.bondLevel(id);
    return after > before ? after : null;
  }

  // ----- Célebres -----
  fichas() { return this.s.fichas ?? 0; }
  addFichas(n: number) { this.s.fichas = Math.max(0, this.fichas() + n); }
  hasCeleb(id: string) { return this.s.celebres?.[id] !== undefined; }
  /** Recluta a un célebre; si ya estaba, sube una estrella (hasta el tope). Devuelve si era nuevo. */
  recruitCeleb(id: string, maxDupes = 5): 'nuevo' | 'estrella' | 'tope' {
    this.s.celebres ??= {};
    const cur = this.s.celebres[id];
    this.discover(`celebre:${unitById.get(`c_${id}`)?.celebre?.codex ?? id}`);
    if (cur === undefined) { this.s.celebres[id] = 0; if (!this.s.companion) this.s.companion = id; return 'nuevo'; }
    if (cur >= maxDupes) return 'tope';
    this.s.celebres[id] = cur + 1;
    return 'estrella';
  }
  /** Stats del célebre que acompaña: crece con tu nivel y con sus estrellas (+6 % cada una). */
  celebStats(id: string): Stats {
    const lv = this.member('yo')?.level ?? 1, stars = this.s.celebres?.[id] ?? 0;
    const bl = this.bondLevel(id);
    const st = statsAt(`c_${id}`, lv), k = (1 + stars * 0.06) * (1 + (bl >= 4 ? 0.16 : bl >= 1 ? 0.08 : 0)) * (1 + (this.perks().allyPower ?? 0));
    return { ...st, hp: Math.round(st.hp * k), atk: Math.round(st.atk * k), def: Math.round(st.def * k) };
  }
  abilities(m: MemberState) {
    const d = getUnit(m.id);
    const learnt = (d.learns ?? []).filter((l) => l.level <= m.level).map((l) => l.ability);
    return [...new Set([...d.abilities, ...learnt, ...m.learned])];
  }
  recruit(id: string) {
    if (this.member(id)) return;
    const lv = Math.max(1, Math.round(this.activeMembers().reduce((a, m) => a + m.level, 0) / Math.max(1, this.s.active.length)));
    this.s.members.push(newMember(id, lv));
    if (this.s.active.length < MAX_ACTIVE) this.s.active.push(id);
  }
  /** Suma EXP; devuelve los niveles que subió. */
  giveXp(m: MemberState, xp: number): number {
    let ups = 0;
    m.xp += xp;
    while (m.level < MAX_LEVEL && m.xp >= xpToNext(m.level)) {
      m.xp -= xpToNext(m.level);
      m.level++;
      ups++;
    }
    if (ups) { const st = this.stats(m); m.hp = st.hp; m.energy = st.energy; }
    return ups;
  }
  healAll() { for (const m of this.s.members) { const st = this.stats(m); m.hp = st.hp; m.energy = st.energy; } }

  // ----- Mazo -----
  /** Cartas que el protagonista puede poner en su mazo (sus habilidades, sin el golpe básico). */
  cards(): string[] {
    const m = this.member('yo');
    if (!m) return [];
    const basic = getUnit('yo').basic ?? 'golpe';
    return this.abilities(m).filter((id) => id !== basic);
  }
  /** Mazo armado solo: cada carta dos veces, y repetidas hasta llegar al mínimo. */
  autoDeck(): string[] {
    const own = this.cards();
    const out: string[] = [];
    for (const id of own) out.push(id, id);
    for (let i = 0; own.length && out.length < MIN_DECK; i++) out.push(own[i % own.length]);
    return out.slice(0, MAX_DECK);
  }
  /** El mazo con el que se pelea (si el guardado no sirve, se arma solo). */
  deck(): string[] {
    const own = this.cards();
    const d = (this.s.deck ?? []).filter((id) => own.includes(id));
    return d.length >= Math.min(MIN_DECK, own.length * MAX_COPIES) && d.length ? d : this.autoDeck();
  }
  setDeck(d: string[]) { this.s.deck = [...d]; this.deckVersion++; }
  /** Sube cuando cambia el mazo (la aventura reparte de nuevo). */
  deckVersion = 0;
  /** Cartas nuevas: entran al mazo (dos copias si caben). */
  addToDeck(id: string) {
    // Sin mazo propio, el automático ya la incluye
    if (!this.s.deck) { this.deckVersion++; return; }
    const d = this.deck();
    if (d.includes(id)) return;
    for (let k = 0; k < 2 && d.length < MAX_DECK; k++) d.push(id);
    this.setDeck(d);
  }

  // ----- Inventario -----
  count(id: string) { return this.s.inventory[id] ?? 0; }
  give(id: string, n = 1) {
    // Las reliquias son únicas: tenerla dos veces no suma nada
    if (itemById.get(id)?.kind === 'reliquia' && this.count(id) > 0) return;
    this.s.inventory[id] = this.count(id) + n;
    if (itemById.get(id)?.kind === 'reliquia') this.discover(`reliquia:${id}`);
  }
  take(id: string, n = 1) {
    const left = this.count(id) - n;
    if (left > 0) this.s.inventory[id] = left; else delete this.s.inventory[id];
  }

  // ----- Flags -----
  flag(id: string) { return !!this.s.flags[id]; }
  setFlag(id: string, on = true) { if (on) this.s.flags[id] = true; else delete this.s.flags[id]; }
  see(abilityId: string) {
    if (!this.s.seen.includes(abilityId)) this.s.seen.push(abilityId);
    const c = abilityById.get(abilityId)?.concept;
    if (c) this.discover(`concepto:${c}`);
  }

  // ----- Enciclopedia -----
  known(entry: string) { return this.s.codex.includes(entry); }
  /** Marca una entrada como descubierta. Devuelve true si es nueva. */
  discover(entry: string): boolean {
    if (this.known(entry)) return false;
    this.s.codex.push(entry);
    for (const fn of discoverHooks) fn(entry);
    return true;
  }
}

export const game = new Game();
