// Registro: junta los campos y da búsquedas por id. La lógica pide todo por aquí, nunca a un campo directo.
import { COMUN } from './fields/comun';
import { ARCHIVO } from './fields/archivo';
import { PROGRAMACION } from './fields/programacion';
import { PROLOGO } from './fields/prologo';
import { PYTHON } from './fields/python';
import { GIT } from './fields/git';
import { WEB } from './fields/web';
import { JAVA } from './fields/java';
import { CIENCIA } from './fields/ciencia';
import { ARTE } from './fields/arte';
import { HISTORIA } from './fields/historia';
import { COMPUTACION } from './fields/computacion';
import { LITERATURA } from './fields/literatura';
import { MATEMATICAS } from './fields/matematicas';
import { MEDICINA } from './fields/medicina';
import { FILOSOFIA } from './fields/filosofia';
import type { AbilityDef, CelebrityDef, ChallengeDef, ConceptDef, FieldDef, ItemDef, LandmarkDef, MapDef, ShopDef, UnitDef, UpgradeDef } from './types';

export const FIELDS: FieldDef[] = [COMUN, ARCHIVO, PROLOGO, PROGRAMACION, PYTHON, GIT, WEB, JAVA, CIENCIA, ARTE, HISTORIA, COMPUTACION, LITERATURA, MATEMATICAS, MEDICINA, FILOSOFIA];

export const fieldById = new Map(FIELDS.map((f) => [f.id, f]));
export const unitById = new Map<string, UnitDef>();
export const abilityById = new Map<string, AbilityDef>();
export const itemById = new Map<string, ItemDef>();
/** Mapas por id de campo y de zona: 'archivo/vestibulo'. */
export const mapById = new Map<string, MapDef>();
export const conceptById = new Map<string, ConceptDef>();
export const challengeById = new Map<string, ChallengeDef>();
export const celebrityById = new Map<string, CelebrityDef>();
export const landmarkById = new Map<string, LandmarkDef>();
export const shopById = new Map<string, ShopDef>();
export const upgradeById = new Map<string, UpgradeDef>();

for (const f of FIELDS) {
  for (const u of f.units) unitById.set(u.id, u);
  for (const a of f.abilities) abilityById.set(a.id, a);
  for (const it of f.items) itemById.set(it.id, it);
  for (const m of f.maps) mapById.set(`${f.id}/${m.id}`, m);
  for (const c of f.concepts ?? []) conceptById.set(c.id, c);
  for (const r of f.challenges ?? []) challengeById.set(r.id, r);
  for (const c of f.celebrities ?? []) celebrityById.set(c.id, c);
  for (const l of f.landmarks ?? []) landmarkById.set(l.id, l);
  for (const t of f.shops ?? []) shopById.set(t.id, t);
  for (const u of f.upgrades ?? []) upgradeById.set(u.id, u);
}

/** Todos los retos (de todos los campos). */
export const ALL_CHALLENGES = [...challengeById.values()];

function need<T>(map: Map<string, T>, id: string, what: string): T {
  const v = map.get(id);
  if (!v) throw new Error(`${what} desconocido: ${id}`);
  return v;
}

export const getField = (id: string) => need(fieldById, id, 'Campo');
export const getUnit = (id: string) => need(unitById, id, 'Personaje');
export const getAbility = (id: string) => need(abilityById, id, 'Habilidad');
export const getItem = (id: string) => need(itemById, id, 'Objeto');
export const getShop = (id: string) => need(shopById, id, 'Tienda');
export const getConcept = (id: string) => need(conceptById, id, 'Concepto');
export const getMap = (field: string, zone?: string) => need(mapById, `${field}/${zone ?? getField(field).maps[0].id}`, 'Mapa');
