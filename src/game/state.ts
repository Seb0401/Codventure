// Estado de la partida y guardado local. Un solo jugador: el protagonista ('yo') y sus reclutas.
import { abilityById, getUnit, itemById, unitById } from '../data/registry';

/** Avisos al descubrir algo (la interfaz muestra un cartel). */
export const discoverHooks: ((entry: string) => void)[] = [];
import type { ModelSpec, Stats } from '../data/types';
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
}

export const MAX_ACTIVE = 4;
/** Límites del mazo: con menos de MIN_DECK la mano se quedaría vacía seguido. */
export const MIN_DECK = 4;
export const MAX_DECK = 10;
export const MAX_COPIES = 3;
export const MAX_LEVEL = 60;
const KEY = 'codventure.save.v1';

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

export function newSave(name: string, look: Partial<ModelSpec> = {}, career = 'software'): SaveData {
  return {
    v: 1, name, look, career,
    members: [newMember('yo')], active: ['yo'],
    inventory: { galleta: 1 }, coins: 0, flags: {},
    // El juego empieza en la ULS, el primer día de clases (el Archivo se abre desde el laboratorio)
    field: 'programacion', zone: 'campus', pos: [46, 53],
    seen: [], codex: [], retos: {}, answered: 0, kills: {}, quests: {}, playMs: 0,
  };
}

class Game {
  s: SaveData = newSave('Estudiante');

  // ----- Guardado -----
  hasSave() { try { return !!localStorage.getItem(KEY); } catch { return false; } }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.s)); } catch { /* sin almacenamiento: la partida dura la sesión */ } }
  load(): boolean {
    try {
      const raw = localStorage.getItem(KEY);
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
      this.s = d;
      // Desbloqueos (partidas de antes del ritmo poco a poco): lo que ya se tenía, sigue
      if (this.cards().length) d.flags.u_cartas = true;
      if (new Set(this.cards()).size >= 3) d.flags.u_mazo = true;
      if (d.flags.bucle_roto) d.flags.u_definitiva = true;
      return true;
    } catch { return false; }
  }
  wipe() { try { localStorage.removeItem(KEY); } catch { /* nada que borrar */ } }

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
    // El célebre que te acompaña suma su aura
    const aura = m.id === 'yo' && this.s.companion ? unitById.get(`c_${this.s.companion}`)?.celebre?.aura : undefined;
    if (aura) for (const k of Object.keys(aura) as (keyof Stats)[]) st[k] = Math.max(1, st[k] + (aura[k] ?? 0));
    return st;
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
    const st = statsAt(`c_${id}`, lv), k = 1 + stars * 0.06;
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
