// Revisa que el contenido (src/data) esté bien armado: ids únicos, referencias que existen, mapas coherentes,
// entidades sobre casillas caminables y guion que apunta a cosas reales. Uso: npm run validate
import { FIELDS, abilityById, itemById, mapById, unitById } from '../src/data/registry';
import { ELEMENTS, STATUS_INFO } from '../src/data/elements';
import { tileInfo } from '../src/world/map';
import type { Action, Condition, EntityDef, MapDef, Talk } from '../src/data/types';

const errors: string[] = [];
const warns: string[] = [];
const err = (m: string) => errors.push(m);
const warn = (m: string) => warns.push(m);

// ----- Ids únicos entre campos -----
for (const kind of ['units', 'abilities', 'items'] as const) {
  const seen = new Map<string, string>();
  for (const f of FIELDS) for (const x of f[kind]) {
    if (seen.has(x.id)) err(`${kind}: id repetido «${x.id}» (${seen.get(x.id)} y ${f.id})`);
    seen.set(x.id, f.id);
    if (x.field !== f.id) err(`${kind}: «${x.id}» dice field «${x.field}» pero está en «${f.id}»`);
  }
}

// ----- Habilidades -----
for (const a of abilityById.values()) {
  if (!ELEMENTS[a.element]) err(`habilidad ${a.id}: elemento desconocido «${a.element}»`);
  for (const st of a.status ?? []) if (!STATUS_INFO[st.id]) err(`habilidad ${a.id}: estado desconocido «${st.id}»`);
  if ((a.shape === 'area' || a.shape === 'around') && !a.area) warn(`habilidad ${a.id}: forma ${a.shape} sin radio (usa 1)`);
  if (a.cost < 0 || a.cooldown < 0 || a.power < 0) err(`habilidad ${a.id}: costo, enfriamiento o poder negativo`);
  if (a.kind !== 'attack' && a.shape === 'single') warn(`habilidad ${a.id}: apoyo de forma 'single' (¿'ally'?)`);
}

// ----- Unidades -----
for (const u of unitById.values()) {
  if (!ELEMENTS[u.element]) err(`unidad ${u.id}: elemento desconocido «${u.element}»`);
  for (const id of [u.basic ?? 'golpe', ...u.abilities, ...(u.learns ?? []).map((l) => l.ability), ...(u.phases ?? []).flatMap((p) => p.abilities ?? [])]) {
    if (!abilityById.has(id)) err(`unidad ${u.id}: habilidad desconocida «${id}»`);
  }
  for (const id of (u.phases ?? []).flatMap((p) => p.summon ?? [])) if (!unitById.has(id)) err(`unidad ${u.id}: invoca a «${id}», que no existe`);
  for (const d of u.drops ?? []) if (!itemById.has(d.item)) err(`unidad ${u.id}: suelta «${d.item}», que no existe`);
  for (const k of Object.keys(u.resist ?? {})) if (!ELEMENTS[k]) err(`unidad ${u.id}: resiste un elemento desconocido «${k}»`);
  if (u.stats.hp <= 0 || u.stats.mov <= 0) err(`unidad ${u.id}: PV o MOV en cero`);
  const fases = (u.phases ?? []).map((p) => p.atHp);
  if (fases.some((x, i) => i > 0 && x >= fases[i - 1])) err(`unidad ${u.id}: las fases tienen que ir de mayor a menor vida`);
}
if (!unitById.has('yo')) err('falta la unidad «yo» (el protagonista)');

// ----- Guion -----
function checkCond(c: Condition | undefined, where: string) {
  if (!c) return;
  if ('hasItem' in c && !itemById.has(c.hasItem)) err(`${where}: condición con objeto desconocido «${c.hasItem}»`);
  if ('recruited' in c && !unitById.has(c.recruited)) err(`${where}: condición con unidad desconocida «${c.recruited}»`);
  if ('all' in c) c.all.forEach((x) => checkCond(x, where));
  if ('any' in c) c.any.forEach((x) => checkCond(x, where));
  if ('not' in c) checkCond(c.not, where);
}
function checkActions(list: Action[] | undefined, where: string, fieldId: string) {
  for (const a of list ?? []) {
    if ('give' in a && !itemById.has(a.give)) err(`${where}: da «${a.give}», que no existe`);
    if ('take' in a && !itemById.has(a.take)) err(`${where}: quita «${a.take}», que no existe`);
    if ('recruit' in a && !unitById.has(a.recruit)) err(`${where}: recluta a «${a.recruit}», que no existe`);
    if ('learn' in a && !abilityById.has(a.learn)) err(`${where}: enseña «${a.learn}», que no existe`);
    if ('combat' in a) { for (const id of a.combat) if (!unitById.has(id)) err(`${where}: pelea contra «${id}», que no existe`); checkActions(a.onWin, where, fieldId); }
    if ('zone' in a && !mapById.has(`${fieldId}/${a.zone}`)) err(`${where}: lleva a la zona «${a.zone}», que no existe`);
  }
}
function checkTalks(talks: Talk[], where: string, fieldId: string) {
  if (!talks.length) err(`${where}: no tiene charlas`);
  for (const t of talks) {
    checkCond(t.if, where);
    for (const l of [...t.lines, ...(t.choices ?? []).flatMap((c) => c.lines ?? [])]) {
      if (l.who !== 'narrador' && l.who !== 'yo' && !unitById.has(l.who)) err(`${where}: habla «${l.who}», que no existe`);
    }
    checkActions(t.actions, where, fieldId);
    for (const c of t.choices ?? []) checkActions(c.actions, where, fieldId);
  }
}

// ----- Mapas -----
function checkMap(fieldId: string, m: MapDef) {
  const where = `mapa ${fieldId}/${m.id}`;
  const w = Math.max(...m.rows.map((r) => r.length));
  if (m.rows.some((r) => r.length !== w)) err(`${where}: las filas no tienen todas el mismo largo`);
  const at = (x: number, z: number) => m.rows[z]?.[x] ?? 'x';
  for (const [z, row] of m.rows.entries()) for (const [x, c] of [...row].entries()) if (!tileInfo(c).known) err(`${where}: símbolo desconocido «${c}» en ${x},${z}`);
  const walk = (x: number, z: number) => tileInfo(at(x, z)).walk;
  if (!walk(...m.spawn)) err(`${where}: el punto de entrada ${m.spawn} no se camina`);
  const ids = new Set<string>();
  const taken = new Map<string, string>();
  for (const e of m.entities) {
    const ew = `${where} · ${e.id}`;
    if (ids.has(e.id)) err(`${ew}: id repetido`);
    ids.add(e.id);
    if (!walk(e.x, e.z)) err(`${ew}: está sobre una casilla que no se camina (${at(e.x, e.z)})`);
    const k = `${e.x},${e.z}`;
    if (taken.has(k)) warn(`${ew}: comparte casilla con ${taken.get(k)}`);
    taken.set(k, e.id);
    checkCond('if' in e ? e.if : undefined, ew);
    checkEntity(fieldId, e, ew);
  }
  // Todo lo importante tiene que poder alcanzarse desde la entrada (sin contar entidades)
  const seen = new Set<string>([`${m.spawn[0]},${m.spawn[1]}`]);
  const q: [number, number][] = [m.spawn];
  while (q.length) {
    const [x, z] = q.shift()!;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, nz = z + dz, nk = `${nx},${nz}`;
      if (seen.has(nk) || !walk(nx, nz)) continue;
      seen.add(nk);
      q.push([nx, nz]);
    }
  }
  for (const e of m.entities) {
    const near = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dz]) => seen.has(`${e.x + dx},${e.z + dz}`));
    if (!near) err(`${where} · ${e.id}: no se puede llegar desde la entrada`);
  }
  for (const p of m.places) if (p.x < 0 || p.z < 0 || p.x >= w || p.z >= m.rows.length) err(`${where}: el lugar ${p.id} está fuera del mapa`);
}

function checkEntity(fieldId: string, e: EntityDef, where: string) {
  switch (e.kind) {
    case 'npc': if (!unitById.has(e.unit)) err(`${where}: unidad desconocida «${e.unit}»`); checkTalks(e.talks, where, fieldId); break;
    case 'sign': checkTalks(e.talks, where, fieldId); break;
    case 'chest': for (const it of e.items ?? []) if (!itemById.has(it.id)) err(`${where}: objeto desconocido «${it.id}»`); break;
    case 'enemy':
      if (!e.group.length) err(`${where}: grupo vacío`);
      for (const id of e.group) if (!unitById.has(id)) err(`${where}: enemigo desconocido «${id}»`);
      if (e.level < 1) err(`${where}: nivel menor que 1`);
      if (e.boss && !e.group.some((id) => unitById.get(id)?.boss)) warn(`${where}: marcado como jefe pero ninguno del grupo lo es`);
      for (const l of e.intro ?? []) if (l.who !== 'narrador' && l.who !== 'yo' && !unitById.has(l.who)) err(`${where}: habla «${l.who}», que no existe`);
      checkActions(e.onWin, where, fieldId);
      break;
    case 'exit':
      if (!mapById.has(`${fieldId}/${e.zone}`)) err(`${where}: lleva a la zona «${e.zone}», que no existe`);
      checkCond(e.lockedUnless, where);
      break;
    case 'portal':
      if (!FIELDS.some((f) => f.id === e.field)) err(`${where}: portal a un campo desconocido «${e.field}»`);
      checkCond(e.sealedUnless, where);
      break;
  }
}

for (const f of FIELDS) {
  if (!/^#[0-9a-f]{6}$/i.test(f.ui.accent)) err(`campo ${f.id}: el acento no es un color #rrggbb`);
  for (const m of f.maps) checkMap(f.id, m);
}
if (!mapById.has('archivo/vestibulo')) err('falta el mapa inicial archivo/vestibulo');

// ----- Resumen -----
const n = (k: 'units' | 'abilities' | 'items' | 'maps') => FIELDS.reduce((a, f) => a + f[k].length, 0);
console.log(`Campos ${FIELDS.length} · unidades ${n('units')} · habilidades ${n('abilities')} · objetos ${n('items')} · mapas ${n('maps')}`);
for (const w of warns) console.log(`  aviso: ${w}`);
for (const e of errors) console.log(`  ERROR: ${e}`);
if (errors.length) { console.log(`${errors.length} error(es).`); process.exit(1); }
console.log(`Todo bien${warns.length ? ` (${warns.length} aviso/s)` : ''}.`);
