// Tipos de los célebres: el ÁREA (con ventajas en ciclo, como piedra-papel-tijera) y el ROL de combate (cómo pelea a
// tu lado). La rareza sale del impacto histórico. Todo es genérico: sirve para célebres de cualquier campo.
import type { AreaId, Rarity, RoleId, Stats } from '../types';

export interface AreaDef { id: AreaId; name: string; color: string; icon: string; beats: AreaId; why: string }

/**
 * El ciclo: cada área le gana a la siguiente (×1,5) y pierde contra la anterior (×0,75). Once áreas:
 * Ciencia → Medicina → Deporte → Poder → Arte → Tecnología → Exploración → Economía → Filosofía → Fe → Matemáticas → Ciencia.
 */
export const AREAS: AreaDef[] = [
  { id: 'ciencia', name: 'Ciencia', color: '#3ec88a', icon: '⚛', beats: 'medicina', why: 'El laboratorio pone a prueba cada remedio.' },
  { id: 'medicina', name: 'Medicina', color: '#ff6a7a', icon: '⚕', beats: 'deporte', why: 'El médico conoce el límite de cada cuerpo.' },
  { id: 'deporte', name: 'Deporte', color: '#9ae84a', icon: '🏅', beats: 'poder', why: 'Cuatro oros en Berlín 1936 desmintieron a un régimen.' },
  { id: 'poder', name: 'Poder', color: '#c23c3a', icon: '♛', beats: 'arte', why: 'La censura calla al artista.' },
  { id: 'arte', name: 'Arte', color: '#e86ab0', icon: '✎', beats: 'tecnologia', why: 'La imaginación llega donde la máquina no.' },
  { id: 'tecnologia', name: 'Tecnología', color: '#5ec8ff', icon: '⚙', beats: 'exploracion', why: 'Con la máquina, ya no hay lugar lejano.' },
  { id: 'exploracion', name: 'Exploración', color: '#e8a030', icon: '✈', beats: 'economia', why: 'Una ruta nueva rompe cualquier monopolio.' },
  { id: 'economia', name: 'Economía', color: '#b8865a', icon: '¤', beats: 'filosofia', why: 'Primero vivir, después filosofar.' },
  { id: 'filosofia', name: 'Filosofía', color: '#b07aff', icon: '?', beats: 'fe', why: 'La duda pone a prueba toda creencia.' },
  { id: 'fe', name: 'Fe y espiritualidad', color: '#f4e8b0', icon: '✧', beats: 'matematicas', why: 'La fe mueve montañas; la fórmula solo las mide.' },
  { id: 'matematicas', name: 'Matemáticas', color: '#ffd23d', icon: '∑', beats: 'ciencia', why: 'Sin cálculo, ninguna teoría se sostiene.' },
];
export const areaById = new Map(AREAS.map((a) => [a.id, a]));

/** Multiplicador de daño de un área contra otra (1 si alguna falta). */
export function areaMult(att?: AreaId, def?: AreaId): number {
  if (!att || !def) return 1;
  if (areaById.get(att)?.beats === def) return 1.5;
  if (areaById.get(def)?.beats === att) return 0.75;
  return 1;
}

export interface RoleDef { id: RoleId; name: string; icon: string; text: string; base: Stats }
export const ROLES: RoleDef[] = [
  { id: 'atacante', name: 'Atacante', icon: '⚔', text: 'Va al frente y pega de cerca.', base: { hp: 42, atk: 9, def: 4, mov: 3, spd: 7, energy: 6 } },
  { id: 'tirador', name: 'Tirador', icon: '➶', text: 'Se queda atrás y ataca a distancia.', base: { hp: 32, atk: 9, def: 3, mov: 3, spd: 6, energy: 6 } },
  { id: 'defensor', name: 'Defensor', icon: '⛨', text: 'Atrae a los enemigos y aguanta los golpes por ti.', base: { hp: 62, atk: 6, def: 8, mov: 3, spd: 5, energy: 6 } },
  { id: 'apoyo', name: 'Apoyo', icon: '✚', text: 'Te cura y te potencia; pega poco.', base: { hp: 38, atk: 6, def: 5, mov: 3, spd: 6, energy: 6 } },
];
export const roleById = new Map(ROLES.map((r) => [r.id, r]));

/** Rarezas de los célebres, por impacto histórico: multiplicador de poder, estrellas y peso en la invocación. */
export const CELEB_TIERS: { rarity: Rarity; stars: number; mult: number; weight: number; unlock?: string; unlockText: string }[] = [
  { rarity: 'raro', stars: 3, mult: 1, weight: 58, unlockText: 'siempre' },
  { rarity: 'epico', stars: 4, mult: 1.12, weight: 30, unlock: 'escena_caverna', unlockText: 'cuando salves la caverna' },
  { rarity: 'legendario', stars: 5, mult: 1.25, weight: 10, unlock: 'escena_grecia', unlockText: 'cuando salves Grecia' },
  { rarity: 'mito', stars: 6, mult: 1.4, weight: 2, unlock: 'escena_bagdad', unlockText: 'cuando salves Bagdad' },
];
export const tierOf = (r: Rarity) => CELEB_TIERS.find((t) => t.rarity === r) ?? CELEB_TIERS[0];

/** Precio de una invocación, en fichas. */
export const SUMMON_COST = 3;
/** Estrellas extra máximas por repetidos (cada una: +6 % a todo). */
export const MAX_DUPES = 5;
