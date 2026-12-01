// Registro: junta los campos y da búsquedas por id. La lógica pide todo por aquí, nunca a un campo directo.
import { COMUN } from './fields/comun';
import { ARCHIVO } from './fields/archivo';
import type { AbilityDef, FieldDef, ItemDef, MapDef, UnitDef } from './types';

export const FIELDS: FieldDef[] = [COMUN, ARCHIVO];

export const fieldById = new Map(FIELDS.map((f) => [f.id, f]));
export const unitById = new Map<string, UnitDef>();
export const abilityById = new Map<string, AbilityDef>();
export const itemById = new Map<string, ItemDef>();
/** Mapas por id de campo y de zona: 'archivo/vestibulo'. */
export const mapById = new Map<string, MapDef>();

for (const f of FIELDS) {
  for (const u of f.units) unitById.set(u.id, u);
  for (const a of f.abilities) abilityById.set(a.id, a);
  for (const it of f.items) itemById.set(it.id, it);
  for (const m of f.maps) mapById.set(`${f.id}/${m.id}`, m);
}

function need<T>(map: Map<string, T>, id: string, what: string): T {
  const v = map.get(id);
  if (!v) throw new Error(`${what} desconocido: ${id}`);
  return v;
}

export const getField = (id: string) => need(fieldById, id, 'Campo');
export const getUnit = (id: string) => need(unitById, id, 'Personaje');
export const getAbility = (id: string) => need(abilityById, id, 'Habilidad');
export const getItem = (id: string) => need(itemById, id, 'Objeto');
export const getMap = (field: string, zone?: string) => need(mapById, `${field}/${zone ?? getField(field).maps[0].id}`, 'Mapa');
