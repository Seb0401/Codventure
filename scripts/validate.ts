// Revisa que el contenido (src/data) esté bien armado: ids únicos, referencias que existen, mapas coherentes,
// entidades sobre casillas caminables y guion que apunta a cosas reales. Uso: npm run validate
import { checkDfa, checkDs } from '../src/game/estructuras';
import { checkCpu, checkEr, checkCapas } from '../src/game/modelos';
import { checkTray } from '../src/game/fisica';
import { checkEcu } from '../src/game/quimica';
import { checkPico } from '../src/game/evolucion';
import { checkCircuito } from '../src/game/circuito';
import { checkReloj } from '../src/game/relatividad';
import { checkLunas } from '../src/game/lunas';
import { checkAgua } from '../src/game/agua';
import { checkColor } from '../src/game/color';
import { checkHerencia } from '../src/game/herencia';
import { checkPerspectiva } from '../src/game/perspectiva';
import { checkQuipu } from '../src/game/quipu';
import { checkFresco } from '../src/game/fresco';
import { checkSeked } from '../src/game/seked';
import { checkTipos } from '../src/game/tipos';
import { checkCalendario } from '../src/game/calendario';
import { checkTributo } from '../src/game/tributo';
import { checkCultivo } from '../src/game/cultivo';
import { checkCompas } from '../src/game/compas';
import { checkReparto } from '../src/game/reparto';
import { checkVerso } from '../src/game/verso';
import { checkAcorde } from '../src/game/acorde';
import { checkCorte } from '../src/game/corte';
import { checkRecua } from '../src/game/recua';
import { checkSimetria } from '../src/game/simetria';
import { checkNavegacion } from '../src/game/navegacion';
import { checkAstrolabio } from '../src/game/astrolabio';
import { checkMaquina } from '../src/game/maquina';
import { checkAedo } from '../src/game/aedo';
import { checkRegla } from '../src/game/regla';
import { checkClinica } from '../src/game/clinica';
import { checkDialogo } from '../src/game/dialogo';
import { MODOS } from '../src/data/modos';
import { checkSql } from '../src/game/sql';
import { commandMatches } from '../src/game/terminal';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { FIELDS, abilityById, conceptById, itemById, mapById, shopById, unitById, upgradeById } from '../src/data/registry';
import { RELIC_OF } from '../src/data/celebres/reliquias';
import { BOND_TALKS } from '../src/data/celebres/vinculos';
import { BOND_MAX } from '../src/game/state';
import { ELEMENTS, STATUS_INFO } from '../src/data/elements';
import { tileInfo } from '../src/world/map';
import { STRUCTURE_KINDS } from '../src/world/structures';
import { AREAS, ROLES } from '../src/data/celebres/areas';
import type { Action, Condition, EntityDef, MapDef, Talk } from '../src/data/types';

// ----- ¿Dos condiciones pueden cumplirse a la vez? Lógica proposicional: cada flag (o cualquier otra condición) es
// una variable; se prueban todas las combinaciones (las condiciones de una casilla tienen pocas). -----
const condOf = (e: EntityDef): Condition | undefined => ('if' in e ? e.if : undefined);
function exclusive(a?: Condition, b?: Condition): boolean {
  if (!a || !b) return false;
  const vars: string[] = [];
  const key = (c: Condition) => ('flag' in c ? c.flag : 'notFlag' in c ? c.notFlag : JSON.stringify(c));
  const collect = (c: Condition) => {
    if ('all' in c) c.all.forEach(collect); else if ('any' in c) c.any.forEach(collect); else if ('not' in c) collect(c.not);
    else if (!vars.includes(key(c))) vars.push(key(c));
  };
  collect(a); collect(b);
  if (vars.length > 12) return false;
  const ev = (c: Condition, v: Map<string, boolean>): boolean =>
    'all' in c ? c.all.every((x) => ev(x, v)) : 'any' in c ? c.any.some((x) => ev(x, v)) : 'not' in c ? !ev(c.not, v)
      : 'notFlag' in c ? !v.get(key(c)) : !!v.get(key(c));
  for (let m = 0; m < 1 << vars.length; m++) {
    const v = new Map(vars.map((x, i) => [x, !!(m & (1 << i))]));
    if (ev(a, v) && ev(b, v)) return false;
  }
  return true;
}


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

// ----- Reliquias, tiendas, mejoras y vínculos -----
const PERK_KEYS = new Set(['crit', 'lifesteal', 'thorns', 'dashNova', 'killHeal', 'bossDmg', 'lowHp', 'energy', 'ult', 'coins', 'xp', 'shield', 'guardBreak', 'allyPower', 'sync']);
const checkPerks = (p: object | undefined, where: string) => { for (const [k, v] of Object.entries(p ?? {})) { if (!PERK_KEYS.has(k)) err(`${where}: efecto desconocido «${k}»`); if (typeof v !== 'number' || v <= 0) err(`${where}: el efecto «${k}» tiene que ser positivo`); } };
for (const it of itemById.values()) {
  checkPerks(it.perks, `objeto ${it.id}`);
  if (it.perks && it.kind !== 'reliquia') err(`objeto ${it.id}: solo las reliquias tienen efectos`);
  if (it.kind === 'consumible' && !it.heal && !it.energy) warn(`objeto ${it.id}: consumible que no cura nada`);
}
for (const u of upgradeById.values()) {
  checkPerks(u.perks, `mejora ${u.id}`);
  if (!u.stats && !u.perks) err(`mejora ${u.id}: no da nada`);
  if (u.max < 1 || u.cost <= 0 || u.growth < 1) err(`mejora ${u.id}: nivel máximo, precio o crecimiento inválido`);
}
for (const t of shopById.values()) {
  if (!unitById.has(t.keeper)) err(`tienda ${t.id}: la atiende «${t.keeper}», que no existe`);
  for (const s of t.stock) {
    const it = itemById.get(s.item);
    if (!it) err(`tienda ${t.id}: vende «${s.item}», que no existe`);
    else if (s.price === undefined && it.price === undefined) err(`tienda ${t.id}: «${s.item}» no tiene precio`);
  }
  for (const id of t.upgrades ?? []) if (!upgradeById.has(id)) err(`tienda ${t.id}: mejora «${id}», que no existe`);
}
for (const [c, it] of Object.entries(RELIC_OF)) {
  if (!unitById.get(`c_${c}`)?.celebre) err(`reliquia de «${c}»: no es un célebre`);
  if (itemById.get(it)?.kind !== 'reliquia') err(`reliquia de «${c}»: «${it}» no es una reliquia`);
}
for (const [c, lines] of Object.entries(BOND_TALKS)) {
  if (!unitById.get(`c_${c}`)?.celebre) err(`vínculo de «${c}»: no es un célebre`);
  if (lines.length !== BOND_MAX + 1) err(`vínculo de «${c}»: tiene ${lines.length} charlas y van ${BOND_MAX + 1} (una por nivel)`);
}

// ----- Guion -----
function checkCond(c: Condition | undefined, where: string) {
  if (!c) return;
  if ('hasItem' in c && !itemById.has(c.hasItem)) err(`${where}: condición con objeto desconocido «${c.hasItem}»`);
  if ('recruited' in c && !unitById.has(c.recruited)) err(`${where}: condición con unidad desconocida «${c.recruited}»`);
  if ('all' in c) c.all.forEach((x) => checkCond(x, where));
  if ('any' in c) c.any.forEach((x) => checkCond(x, where));
  if ('not' in c) checkCond(c.not, where);
  if ('franja' in c) for (const f of [c.franja].flat()) if (!['manana', 'mediodia', 'tarde', 'noche'].includes(f)) err(`${where}: franja desconocida «${f}»`);
}
function checkActions(list: Action[] | undefined, where: string, fieldId: string) {
  for (const a of list ?? []) {
    if ('give' in a && !itemById.has(a.give)) err(`${where}: da «${a.give}», que no existe`);
    if ('take' in a && !itemById.has(a.take)) err(`${where}: quita «${a.take}», que no existe`);
    if ('recruit' in a && !unitById.has(a.recruit)) err(`${where}: recluta a «${a.recruit}», que no existe`);
    if ('learn' in a && !abilityById.has(a.learn)) err(`${where}: enseña «${a.learn}», que no existe`);
    if ('combat' in a) { for (const id of a.combat) if (!unitById.has(id)) err(`${where}: pelea contra «${id}», que no existe`); checkActions(a.onWin, where, fieldId); }
    if ('zone' in a && !mapById.has(`${fieldId}/${a.zone}`)) err(`${where}: lleva a la zona «${a.zone}», que no existe`);
    if ('celebre' in a) {
      const u = unitById.get(`c_${a.celebre}`);
      if (!u?.celebre) err(`${where}: recluta al célebre «${a.celebre}», que no existe`);
      else if (u.celebre.antagonist) err(`${where}: «${a.celebre}» es antagonista y no se recluta`);
    }
    if ('fichas' in a && (!Number.isInteger(a.fichas) || a.fichas <= 0)) err(`${where}: fichas debe ser un entero positivo`);
    if ('tienda' in a && !shopById.has(a.tienda)) err(`${where}: abre la tienda «${a.tienda}», que no existe`);
    if ('reto' in a) { checkActions(a.onPass, where, fieldId); checkActions(a.onFail, where, fieldId); }
    if ('minijuego' in a) {
      const m = a.minijuego;
      if (m.rival && !unitById.has(m.rival)) err(`${where}: minijuego contra «${m.rival}», que no existe`);
      for (const c of m.concepts ?? []) if (!conceptById.has(c)) err(`${where}: minijuego con concepto desconocido «${c}»`);
      if (m.skill !== undefined && (m.skill < 0 || m.skill > 1)) err(`${where}: la habilidad del rival va de 0 a 1`);
      const kinds = m.tipo === 'duelo' ? ['opcion', 'vf', 'imprime'] : [m.tipo];
      const field = FIELDS.find((f) => f.id === fieldId);
      if (!(field?.challenges ?? []).some((r) => kinds.includes(r.kind))) err(`${where}: minijuego «${m.tipo}» sin retos de ese tipo en el campo`);
      checkActions(a.onWin, where, fieldId); checkActions(a.onLose, where, fieldId);
    }
  }
}
function checkTalks(talks: Talk[], where: string, fieldId: string) {
  if (!talks.length) err(`${where}: no tiene charlas`);
  for (const t of talks) {
    checkCond(t.if, where);
    for (const c of t.choices ?? []) checkActions(c.actions, where, fieldId);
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
  // Eventos al entrar (examen sorpresa…)
  const evIds = new Set<string>();
  for (const ev of m.onEnter ?? []) {
    const w2 = `${where} evento ${ev.id}`;
    if (evIds.has(ev.id)) err(`${w2}: id repetido`);
    evIds.add(ev.id);
    if (ev.chance !== undefined && (ev.chance <= 0 || ev.chance > 1)) err(`${w2}: chance va de 0 a 1`);
    if (!ev.lines?.length && !ev.actions?.length) err(`${w2}: no dice ni hace nada`);
    for (const l of ev.lines ?? []) if (l.who !== 'narrador' && l.who !== 'yo' && !unitById.has(l.who)) err(`${w2}: habla «${l.who}», que no existe`);
    checkCond(ev.if, w2);
    checkActions(ev.actions, w2, fieldId);
  }
  if (m.onEnter?.some((ev) => ev.daily || JSON.stringify(ev.if ?? {}).includes('franja')) && !FIELDS.find((f) => f.id === fieldId)?.clock) warn(`${where}: eventos con hora en un campo sin reloj`);
  // Los muebles sólidos tapan sus casillas
  const solid = new Set<string>();
  for (const st of m.structures ?? []) {
    if (!STRUCTURE_KINDS.includes(st.kind)) err(`${where}: construcción desconocida «${st.kind}»`);
    if (st.solid) for (let z = st.z; z < st.z + (st.d ?? 1); z++) for (let x = st.x; x < st.x + (st.w ?? 1); x++) solid.add(`${x},${z}`);
  }
  const walk = (x: number, z: number) => tileInfo(at(x, z)).walk && !solid.has(`${x},${z}`);
  if (m.below) {
    const base = FIELDS.find((f) => f.id === fieldId)?.maps.find((mm) => mm.id === m.below!.map);
    if (!base) err(`${where}: el mapa de abajo «${m.below.map}» no existe`);
    else if (base.rows.length !== m.rows.length || base.rows[0].length !== m.rows[0].length) err(`${where}: el piso alto no mide lo mismo que «${m.below.map}»`);
  }
  if (!walk(...m.spawn)) err(`${where}: el punto de entrada ${m.spawn} no se camina`);
  const ids = new Set<string>();
  const taken = new Map<string, EntityDef[]>();
  for (const e of m.entities) {
    const ew = `${where} · ${e.id}`;
    if (ids.has(e.id)) err(`${ew}: id repetido`);
    ids.add(e.id);
    // Un cartel oculto puede ir sobre una construcción (la computadora vieja): se lee desde al lado
    if (!walk(e.x, e.z) && !(e.kind === 'sign' && e.model === 'oculto')) err(`${ew}: está sobre una casilla que no se camina (${at(e.x, e.z)})`);
    const k = `${e.x},${e.z}`;
    // Compartir casilla está bien si nunca aparecen a la vez (el profe y su examen final)
    for (const o of taken.get(k) ?? []) if (!exclusive(condOf(e), condOf(o))) warn(`${ew}: comparte casilla con ${o.id}`);
    taken.set(k, [...(taken.get(k) ?? []), e]);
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
      if (!mapById.has(`${e.field ?? fieldId}/${e.zone}`)) err(`${where}: lleva a la zona «${e.field ?? fieldId}/${e.zone}», que no existe`);
      else if (e.to) {
        // Donde aparece tiene que caminarse y no pisar otra salida (rebotaría de vuelta)
        const dest = mapById.get(`${e.field ?? fieldId}/${e.zone}`)!;
        const c = dest.rows[e.to[1]]?.[e.to[0]] ?? 'x';
        const solidHere = (dest.structures ?? []).some((st) => st.solid && e.to![0] >= st.x && e.to![0] < st.x + (st.w ?? 1) && e.to![1] >= st.z && e.to![1] < st.z + (st.d ?? 1));
        if (!tileInfo(c).walk || solidHere) err(`${where}: aparece en ${e.to} de «${e.zone}», que no se camina`);
        if (dest.entities.some((o) => o.kind === 'exit' && Math.hypot(o.x - e.to![0], o.z - e.to![1]) <= 0.6)) err(`${where}: aparece encima de una salida de «${e.zone}»`);
      }
      checkCond(e.lockedUnless, where);
      break;
    case 'portal':
      if (!FIELDS.some((f) => f.id === e.field)) err(`${where}: portal a un campo desconocido «${e.field}»`);
      checkCond(e.sealedUnless, where);
      break;
  }
}

// Jefes: ataque especial y fases
for (const u of unitById.values()) {
  const w = `jefe ${u.id}`;
  const sps = [u.special, ...(u.phases ?? []).map((p) => p.special)].filter(Boolean);
  for (const sp of sps) {
    if (!sp!.steps.length) err(`${w}: el especial «${sp!.name}» no tiene piezas`);
    if (sp!.every < 5) warn(`${w}: el especial «${sp!.name}» se repite muy seguido (${sp!.every} s)`);
    for (const st of sp!.steps) if (st.kind === 'summon') for (const id of st.ids) if (!unitById.has(id)) err(`${w}: el especial llama a «${id}», que no existe`);
  }
  const hp = (u.phases ?? []).map((p) => p.atHp);
  if (hp.some((v, i) => i > 0 && v >= hp[i - 1])) err(`${w}: las fases tienen que ir de más vida a menos`);
  if (u.boss && !u.special && !u.variantOf) warn(`${w}: es jefe y no tiene ataque especial`);
}

// Célebres: tipo, rol y habilidades de ataque para su eco
for (const u of unitById.values()) {
  if (!u.celebre || u.variantOf) continue;
  const w = `célebre ${u.id}`;
  if (!AREAS.some((x) => x.id === u.celebre!.area)) err(`${w}: área desconocida «${u.celebre.area}»`);
  if (!ROLES.some((x) => x.id === u.celebre!.role)) err(`${w}: rol desconocido «${u.celebre.role}»`);
  if (!u.abilities.some((id) => abilityById.get(id)?.kind === 'attack')) err(`${w}: necesita al menos un ataque (su eco pelea con ellos)`);
}

for (const f of FIELDS) {
  if (!/^#[0-9a-f]{6}$/i.test(f.ui.accent)) err(`campo ${f.id}: el acento no es un color #rrggbb`);
  for (const m of f.maps) checkMap(f.id, m);
}
if (!mapById.has('archivo/vestibulo')) err('falta el mapa inicial archivo/vestibulo');

// ----- Conocimiento: conceptos, retos, célebres, misiones -----
for (const f of FIELDS) {
  const topics = new Set((f.topics ?? []).map((t) => t.id));
  for (const c of f.concepts ?? []) {
    if (!topics.has(c.topic)) err(`concepto ${c.id}: tema desconocido «${c.topic}»`);
    if (c.ability && !abilityById.has(c.ability)) err(`concepto ${c.id}: habilidad desconocida «${c.ability}»`);
  }
  for (const r of f.challenges ?? []) {
    const w = `reto ${r.id}`;
    if (!conceptById.has(r.concept)) err(`${w}: concepto desconocido «${r.concept}»`);
    if (r.kind === 'opcion' || r.kind === 'imprime') {
      if (!r.options || r.options.length < 2) err(`${w}: necesita al menos 2 opciones`);
      else if (typeof r.answer !== 'number' || r.answer < 0 || r.answer >= r.options.length) err(`${w}: respuesta fuera de las opciones`);
      else if (new Set(r.options).size !== r.options.length) err(`${w}: opciones repetidas`);
    }
    if (r.kind === 'vf' && typeof r.answer !== 'boolean') err(`${w}: verdadero/falso sin respuesta booleana`);
    if (r.kind === 'ordenar' && (!r.steps || r.steps.length < 2)) err(`${w}: ordenar necesita al menos 2 pasos`);
    if (r.kind === 'imprime' && !r.code?.length) err(`${w}: «¿Qué imprime?» sin código`);
    if (r.kind === 'reparar') {
      if (!r.code?.length || r.bug === undefined || r.bug < 0 || r.bug >= r.code.length) err(`${w}: reparar necesita código y la línea del error (bug)`);
      if (!r.options || r.options.length < 2 || typeof r.answer !== 'number' || r.answer >= r.options.length) err(`${w}: reparar necesita arreglos (options) y cuál es el bueno`);
      else if (r.code && r.bug !== undefined && r.options[r.answer] === r.code[r.bug]) err(`${w}: el arreglo es igual a la línea con error`);
    }
    if (r.kind === 'estructura') {
      if (!r.ds) err(`${w}: estructura necesita ds`);
      else for (const e of checkDs(r.ds)) err(`${w}: ${e}`);
    }
    if (r.kind === 'automata') {
      if (!r.dfa) err(`${w}: automata necesita dfa`);
      else for (const e of checkDfa(r.dfa)) err(`${w}: ${e}`);
    }
    if (r.kind === 'planificador') {
      if (!r.cpu) err(`${w}: planificador necesita cpu`);
      else for (const e of checkCpu(r.cpu)) err(`${w}: ${e}`);
    }
    if (r.kind === 'sql') {
      if (!r.sql) err(`${w}: sql necesita tablas, consulta y huecos`);
      else for (const e of checkSql(r.sql)) err(`${w}: ${e}`);
    }
    if (r.kind === 'trayectoria') {
      if (!r.tray) err(`${w}: trayectoria necesita tray`);
      else for (const e of checkTray(r.tray)) err(`${w}: ${e}`);
    }
    if (r.kind === 'ecuacion') {
      if (!r.ecu) err(`${w}: ecuacion necesita ecu`);
      else for (const e of checkEcu(r.ecu)) err(`${w}: ${e}`);
    }
    if (r.kind === 'lunas') {
      if (!r.lunas) err(`${w}: lunas necesita lunas`);
      else for (const e of checkLunas(r.lunas)) err(`${w}: ${e}`);
    }
    if (r.kind === 'perspectiva') {
      if (!r.perspectiva) err(`${w}: perspectiva necesita perspectiva`);
      else for (const e of checkPerspectiva(r.perspectiva)) err(`${w}: ${e}`);
    }
    if (r.kind === 'seked') {
      if (!r.seked) err(`${w}: seked necesita seked`);
      else for (const e of checkSeked(r.seked)) err(`${w}: ${e}`);
    }
    if (r.kind === 'calendario') {
      if (!r.calendario) err(`${w}: calendario necesita calendario`);
      else for (const e of checkCalendario(r.calendario)) err(`${w}: ${e}`);
    }
    if (r.kind === 'cultivo') {
      if (!r.cultivo) err(`${w}: cultivo necesita cultivo`);
      else for (const e of checkCultivo(r.cultivo)) err(`${w}: ${e}`);
    }
    if (r.kind === 'verso') {
      if (!r.verso) err(`${w}: verso necesita verso`);
      else for (const e of checkVerso(r.verso)) err(`${w}: ${e}`);
    }
    if (r.kind === 'acorde') {
      if (!r.acorde) err(`${w}: acorde necesita acorde`);
      else for (const e of checkAcorde(r.acorde)) err(`${w}: ${e}`);
    }
    if (r.kind === 'corte') {
      if (!r.corte) err(`${w}: corte necesita corte`);
      else for (const e of checkCorte(r.corte)) err(`${w}: ${e}`);
    }
    if (r.kind === 'recua') {
      if (!r.recua) err(`${w}: recua necesita recua`);
      else for (const e of checkRecua(r.recua)) err(`${w}: ${e}`);
    }
    if (r.kind === 'simetria') {
      if (!r.simetria) err(`${w}: simetria necesita simetria`);
      else for (const e of checkSimetria(r.simetria)) err(`${w}: ${e}`);
    }
    if (r.kind === 'navegacion') {
      if (!r.navegacion) err(`${w}: navegacion necesita navegacion`);
      else for (const e of checkNavegacion(r.navegacion)) err(`${w}: ${e}`);
    }
    if (r.kind === 'aedo') {
      if (!r.aedo) err(`${w}: aedo necesita aedo`);
      else for (const e of checkAedo(r.aedo)) err(`${w}: ${e}`);
    }
    if (r.kind === 'regla') {
      if (!r.regla) err(`${w}: regla necesita regla`);
      else for (const e of checkRegla(r.regla)) err(`${w}: ${e}`);
    }
    if (r.kind === 'dialogo') {
      if (!r.dialogo) err(`${w}: dialogo necesita dialogo`);
      else for (const e of checkDialogo(r.dialogo)) err(`${w}: ${e}`);
    }
    if (r.kind === 'clinica') {
      if (!r.clinica) err(`${w}: clinica necesita clinica`);
      else for (const e of checkClinica(r.clinica)) err(`${w}: ${e}`);
    }
    if (r.kind === 'maquina') {
      if (!r.maquina) err(`${w}: maquina necesita maquina`);
      else for (const e of checkMaquina(r.maquina)) err(`${w}: ${e}`);
    }
    if (r.kind === 'astrolabio') {
      if (!r.astrolabio) err(`${w}: astrolabio necesita astrolabio`);
      else for (const e of checkAstrolabio(r.astrolabio)) err(`${w}: ${e}`);
    }
    if (r.kind === 'reparto') {
      if (!r.reparto) err(`${w}: reparto necesita reparto`);
      else for (const e of checkReparto(r.reparto)) err(`${w}: ${e}`);
    }
    if (r.kind === 'compas') {
      if (!r.compas) err(`${w}: compas necesita compas`);
      else for (const e of checkCompas(r.compas)) err(`${w}: ${e}`);
    }
    if (r.kind === 'tributo') {
      if (!r.tributo) err(`${w}: tributo necesita tributo`);
      else for (const e of checkTributo(r.tributo)) err(`${w}: ${e}`);
    }
    if (r.kind === 'tipos') {
      if (!r.tipos) err(`${w}: tipos necesita tipos`);
      else for (const e of checkTipos(r.tipos)) err(`${w}: ${e}`);
    }
    if (r.kind === 'fresco') {
      if (!r.fresco) err(`${w}: fresco necesita fresco`);
      else for (const e of checkFresco(r.fresco)) err(`${w}: ${e}`);
    }
    if (r.kind === 'quipu') {
      if (!r.quipu) err(`${w}: quipu necesita quipu`);
      else for (const e of checkQuipu(r.quipu)) err(`${w}: ${e}`);
    }
    if (r.kind === 'herencia') {
      if (!r.herencia) err(`${w}: herencia necesita herencia`);
      else for (const e of checkHerencia(r.herencia)) err(`${w}: ${e}`);
    }
    if (r.kind === 'color') {
      if (!r.color) err(`${w}: color necesita color`);
      else for (const e of checkColor(r.color)) err(`${w}: ${e}`);
    }
    if (r.kind === 'agua') {
      if (!r.agua) err(`${w}: agua necesita agua`);
      else for (const e of checkAgua(r.agua)) err(`${w}: ${e}`);
    }
    if (r.kind === 'relojes') {
      if (!r.reloj) err(`${w}: relojes necesita reloj`);
      else for (const e of checkReloj(r.reloj)) err(`${w}: ${e}`);
    }
    if (r.kind === 'circuito') {
      if (!r.circuito) err(`${w}: circuito necesita circuito`);
      else for (const e of checkCircuito(r.circuito)) err(`${w}: ${e}`);
    }
    if (r.kind === 'pico') {
      if (!r.pico) err(`${w}: pico necesita pico`);
      else for (const e of checkPico(r.pico)) err(`${w}: ${e}`);
    }
    if (r.kind === 'capas') {
      if (!r.capas) err(`${w}: capas necesita capas y piezas`);
      else for (const e of checkCapas(r.capas)) err(`${w}: ${e}`);
    }
    if (r.kind === 'er') {
      if (!r.er) err(`${w}: er necesita entidades y relaciones`);
      else for (const e of checkEr(r.er)) err(`${w}: ${e}`);
    }
    if (r.kind === 'clase') {
      if (!r.uml || !r.code?.length || !r.blanks?.length) err(`${w}: clase necesita uml, code y blanks`);
      for (const b of r.blanks ?? []) {
        if (b.line < 0 || b.line >= (r.code?.length ?? 0)) err(`${w}: hueco fuera del código (línea ${b.line})`);
        else if (!b.wrong.length || b.wrong.includes(r.code![b.line])) err(`${w}: el hueco de la línea ${b.line} necesita trampas distintas de la correcta`);
      }
      if (r.why && r.why.length !== r.blanks?.length) err(`${w}: clase tiene ${r.why.length} explicaciones para ${r.blanks?.length} huecos`);
    }
    if (r.kind === 'vista') {
      const marks = (r.page?.css.split('/*?*/').length ?? 1) - 1 + (r.page?.html.split('<!--?-->').length ?? 1) - 1;
      if (!r.page) err(`${w}: vista necesita la página (page)`);
      else if (marks !== 1) err(`${w}: la página de vista necesita una sola marca /*?*/ o <!--?--> (tiene ${marks})`);
      if (!r.options?.length || typeof r.answer !== 'number' || !r.options[r.answer]) err(`${w}: vista necesita opciones y la respuesta`);
      else if (new Set(r.options.map((o) => o.replace(/\s+/g, ''))).size !== r.options.length) err(`${w}: vista tiene opciones repetidas`);
    }
    if (r.kind === 'terminal') {
      if (!r.tasks?.length) err(`${w}: terminal necesita misiones (tasks)`);
      for (const [k, t] of (r.tasks ?? []).entries()) {
        if (!t.goal || !t.accept.length) err(`${w}: la misión ${k + 1} necesita objetivo y comandos aceptados`);
        // El primer comando aceptado se muestra como solución: tiene que cumplir la misión
        else if (!t.accept[0].includes('*') && !commandMatches(t.accept[0], t.accept[0])) err(`${w}: misión ${k + 1}: «${t.accept[0]}» no se acepta a sí mismo`);
        // Que dos misiones seguidas no acepten lo mismo (se cumplirían con un solo comando repetido sin pensar)
        const prev = r.tasks![k - 1];
        if (prev && t.accept.some((a) => prev.accept.includes(a)) && t.goal === prev.goal) err(`${w}: misiones ${k} y ${k + 1} repetidas`);
      }
    }
    if (r.kind === 'pesca') {
      if (!r.code || r.code.length < 4) err(`${w}: pesca necesita al menos 4 líneas`);
      if (!r.bugs?.length || r.bugs.some((b) => b < 0 || b >= (r.code?.length ?? 0))) err(`${w}: pesca necesita las líneas con error (bugs) dentro del código`);
      else if (r.bugs.length >= (r.code?.length ?? 0)) err(`${w}: pesca necesita también líneas buenas`);
      if (r.why && r.why.length !== r.bugs?.length) err(`${w}: pesca tiene ${r.why.length} explicaciones para ${r.bugs?.length} errores`);
    }
  }
  // Ids de retos únicos
  const ids = (f.challenges ?? []).map((r) => r.id);
  for (const id of ids.filter((x, i) => ids.indexOf(x) !== i)) err(`reto ${id}: id repetido`);
  for (const q of f.quests ?? []) {
    checkCond(q.startIf, `misión ${q.id}`);
    for (const st of q.steps) {
      checkCond(st.done, `misión ${q.id}`);
      if (st.target) {
        // El objetivo puede estar en otro campo (el prólogo empieza en El Archivo)
        const all = FIELDS.flatMap((g) => g.maps);
        const zone = st.zone ? all.find((m) => m.id === st.zone) : undefined;
        const found = (zone ? [zone] : all).some((m) => m.entities.some((e) => e.id === st.target));
        if (!found) err(`misión ${q.id}: el objetivo «${st.target}» no está en ningún mapa${st.zone ? ` de la zona ${st.zone}` : ''}`);
      }
    }
    checkActions(q.reward, `misión ${q.id}`, f.id);
  }
}
for (const u of unitById.values()) {
  for (const id of u.exam ?? []) if (!conceptById.has(id)) err(`unidad ${u.id}: examen con concepto desconocido «${id}»`);
  for (const d of u.debug ?? []) if (d.bad < 0 || d.bad >= d.code.length) err(`unidad ${u.id}: la línea mala de Depurar está fuera del código`);
  for (const t of u.traces ?? []) if (t.concept && !conceptById.has(t.concept)) err(`unidad ${u.id}: trazado ${t.id} con concepto desconocido`);
}

// ----- C++: con g++ se compila y ejecuta cada «¿Qué imprime?», cada trazado y cada código de Depurar corregido -----
function gpp(): string | null {
  for (const cmd of ['g++', 'g++.exe']) { try { execFileSync(cmd, ['--version'], { stdio: 'ignore', windowsHide: true }); return cmd; } catch { /* no está */ } }
  return null;
}
const PRE = '#include <bits/stdc++.h>\nusing namespace std;\n';
// Caché: cada programa ya comprobado se recuerda por su contenido y no se vuelve a compilar ni ejecutar
// (así no aparecen ejecutables temporales en cada validación; solo los fragmentos nuevos o cambiados).
const CACHE = join('node_modules', '.cache', 'codventure-cpp.json');
const cache: Record<string, { ok: boolean; out: string; error?: string }> = (() => { try { return JSON.parse(readFileSync(CACHE, 'utf8')); } catch { return {}; } })();
let compiled = 0;
function runCpp(cc: string, src: string): { ok: boolean; out: string; error?: string } {
  const key = createHash('sha1').update(src).digest('hex');
  if (cache[key]) return cache[key];
  const res = compileAndRun(cc, src);
  if (res.ok) cache[key] = res;
  compiled++;
  return res;
}
function saveCache() { try { mkdirSync(dirname(CACHE), { recursive: true }); writeFileSync(CACHE, JSON.stringify(cache)); } catch { /* sin caché */ } }
function compileAndRun(cc: string, src: string): { ok: boolean; out: string; error?: string } {
  const dir = mkdtempSync(join(tmpdir(), 'codv-'));
  const file = join(dir, 'a.cpp'), exe = join(dir, process.platform === 'win32' ? 'a.exe' : 'a.out');
  writeFileSync(file, src);
  try {
    execFileSync(cc, ['-std=c++17', '-O0', '-o', exe, file], { stdio: 'pipe', windowsHide: true });
    // Sin retornos de carro (Windows) y con tiempo de sobra: el antivirus revisa cada ejecutable nuevo
    const out = execFileSync(exe, { stdio: 'pipe', timeout: 20000, cwd: dir, windowsHide: true }).toString().split(String.fromCharCode(13)).join('');
    return { ok: true, out };
  } catch (e) {
    const er = e as { stderr?: Buffer; message: string };
    return { ok: false, out: '', error: (er.stderr?.toString() || er.message).split('\n').slice(0, 3).join(' ') };
  } finally {
    // El antivirus a veces retiene el ejecutable un momento: se reintenta y, si sigue bloqueado, se deja (no rompe la validación)
    try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* lo borra Windows después */ }
  }
}
const wrapMain = (code: string[]) => (code.some((l) => /\bmain\s*\(/.test(l)) ? PRE + code.join('\n') : `${PRE}int main() {\n${code.join('\n')}\n}`);
// Solo con --cpp (npm run validate:cpp): compilar crea ejecutables temporales y algunos antivirus los vigilan
const wantCpp = process.argv.includes('--cpp');
const cc = wantCpp ? gpp() : null;
if (!wantCpp) console.log('C++: sin comprobar (usa npm run validate:cpp para compilar los retos con g++)');
else if (!cc) warn('no hay g++: no se comprobaron los retos «¿Qué imprime?», los trazados ni Depurar');
else {
  let n = 0;
  for (const f of FIELDS) for (const r of f.challenges ?? []) {
    if (r.kind !== 'imprime' || !r.code || !r.options || typeof r.answer !== 'number' || (r.lang ?? f.lang ?? 'cpp') !== 'cpp') continue;
    n++;
    const res = runCpp(cc, wrapMain(r.code));
    const want = r.options[r.answer] === '(nada)' ? '' : r.options[r.answer];
    if (!res.ok) err(`reto ${r.id}: no compila o falla: ${res.error}`);
    else if (res.out.trim() !== want.trim()) err(`reto ${r.id}: imprime «${res.out}» y la respuesta dice «${want}»`);
    // Ninguna otra opción puede ser también la salida
    else if (r.options.some((o, i) => i !== r.answer && o.trim() === res.out.trim())) err(`reto ${r.id}: hay otra opción igual a la salida`);
  }
  // Reparar: el código ya arreglado tiene que compilar y correr
  for (const f of FIELDS) for (const r of f.challenges ?? []) {
    if ((r.lang ?? f.lang ?? 'cpp') !== 'cpp' || r.kind !== 'reparar' || !r.code || r.bug === undefined || !r.options || typeof r.answer !== 'number') continue;
    n++;
    const fixed = r.code.map((l, k) => (k === r.bug ? r.options![r.answer as number] : l));
    const res = runCpp(cc, wrapMain(fixed));
    if (!res.ok) err(`reto ${r.id}: el código arreglado no compila o falla: ${res.error}`);
  }
  for (const u of unitById.values()) {
    for (const t of u.traces ?? []) {
      n++;
      const res = runCpp(cc, `${PRE}int x = 0, y = 0;\nvoid golpear(int a, int b) { cout << a << "," << b << "\\n"; }\nint main() {\n${t.code.join('\n')}\n}`);
      if (!res.ok) { err(`trazado ${u.id}/${t.id}: no compila: ${res.error}`); continue; }
      const got = res.out.trim().split('\n').filter(Boolean).sort().join(' ');
      const want = t.tiles.map(([a, b]) => `${a},${b}`).sort().join(' ');
      if (got !== want) err(`trazado ${u.id}/${t.id}: el código golpea ${got} pero tiles dice ${want}`);
    }
    for (const [i, d] of (u.debug ?? []).entries()) {
      if (d.compiles === false) continue;
      n++;
      const fixed = d.code.map((l, k) => (k === d.bad ? d.fix : l));
      const res = runCpp(cc, PRE + fixed.join('\n'));
      if (!res.ok) err(`depurar ${u.id}#${i}: el código corregido no compila: ${res.error}`);
    }
  }
  saveCache();
  console.log(`C++: ${n} programas comprobados (${compiled} compilados ahora, el resto ya estaba en caché) con ${cc}`);
}

// ----- Python y JavaScript: con --py / --js se ejecuta cada «¿Qué imprime?» y cada «reparar» ya arreglado
// (con python o node, sin crear ejecutables) -----
const RUNNERS = [
  { lang: 'python', flag: '--py', name: 'Python', cmds: ['python', 'python3', 'py'], arg: '-c' },
  { lang: 'js', flag: '--js', name: 'JavaScript', cmds: ['node'], arg: '-e' },
  // Java se corre desde un archivo (java Main.java compila en memoria: no deja .class ni .exe)
  { lang: 'java', flag: '--java', name: 'Java', cmds: ['java'], arg: 'file' },
] as const;

/** Arma un Main.java: las clases e interfaces van afuera, los static adentro de Main y lo demás en main. */
function javaSource(lines: readonly string[]): string {
  const outside: string[] = [], members: string[] = [], body: string[] = [];
  let depth = 0, target = body;
  for (const l of lines) {
    if (depth === 0) {
      if (!l.trim()) continue;
      target = /^(public |abstract |final )*(class|interface) /.test(l) ? outside : /^(public |private )?static /.test(l) ? members : body;
    }
    target.push(l);
    depth += (l.match(/{/g) ?? []).length - (l.match(/}/g) ?? []).length;
  }
  const nl = String.fromCharCode(10);
  return ['public class Main {', ...members, '    public static void main(String[] args) throws Exception {', ...body, '    }', '}', ...outside].join(nl) + nl;
}
for (const R of RUNNERS) {
  if (!process.argv.includes(R.flag)) continue;
  let exe: string | null = null;
  for (const cmd of R.cmds) { try { execFileSync(cmd, ['--version'], { stdio: 'ignore', windowsHide: true }); exe = cmd; break; } catch { /* no está */ } }
  if (!exe) { warn(`no hay ${R.cmds[0]}: no se comprobaron los retos de ${R.name}`); continue; }
  let n = 0;
  const tmp = R.arg === 'file' ? mkdtempSync(join(tmpdir(), 'codv-java-')) : '';
  const run = (src: string) => {
    if (R.arg === 'file') { writeFileSync(join(tmp, 'Main.java'), javaSource(src.split(String.fromCharCode(10)))); }
    try { return { ok: true, out: execFileSync(exe!, R.arg === 'file' ? [join(tmp, 'Main.java')] : [R.arg, src], { stdio: 'pipe', timeout: 10000, windowsHide: true, env: { ...process.env, PYTHONIOENCODING: 'utf-8' } }).toString('utf8').split(String.fromCharCode(13)).join('') }; }
    catch (e) { const er = e as { stderr?: Buffer; message: string }; return { ok: false, out: '', error: (er.stderr?.toString() || er.message).trim().split(String.fromCharCode(10)).filter((l) => /Error/.test(l)).slice(-1)[0] ?? 'error' }; }
  };
  for (const f of FIELDS) for (const r of f.challenges ?? []) {
    if ((r.lang ?? conceptById.get(r.concept)?.lang ?? f.lang) !== R.lang || !r.code || !r.options || typeof r.answer !== 'number') continue;
    if (r.kind === 'imprime') {
      n++;
      const res = run(r.code.join(String.fromCharCode(10)));
      const want = r.options[r.answer] === '(nada)' ? '' : r.options[r.answer];
      if (!res.ok) err(`reto ${r.id}: falla en ${R.name}: ${res.error}`);
      else if (res.out.trim() !== want.trim()) err(`reto ${r.id}: imprime «${res.out.trim()}» y la respuesta dice «${want}»`);
      else if (r.options.some((o, i) => i !== r.answer && o.trim() === res.out.trim())) err(`reto ${r.id}: hay otra opción igual a la salida`);
    } else if (r.kind === 'reparar' && r.bug !== undefined) {
      n++;
      const broken = run(r.code.join(String.fromCharCode(10)));
      const res = run(r.code.map((l, k) => (k === r.bug ? r.options![r.answer as number] : l)).join(String.fromCharCode(10)));
      if (!res.ok) err(`reto ${r.id}: el código arreglado falla en ${R.name}: ${res.error}`);
      // El código con el error tiene que fallar o dar otra cosa (si no, no hay nada que reparar)
      else if (broken.ok && broken.out === res.out && !/while/.test(r.code.join(' '))) err(`reto ${r.id}: el código con el error funciona igual que el arreglado`);
    }
  }
  // Armar la clase: la clase completa tiene que compilar
  for (const f of FIELDS) for (const r of f.challenges ?? []) {
    if (r.kind !== 'clase' || (r.lang ?? conceptById.get(r.concept)?.lang ?? f.lang) !== R.lang || !r.code) continue;
    n++;
    const res = run(r.code.join(String.fromCharCode(10)));
    if (!res.ok) err(`reto ${r.id}: la clase no compila en ${R.name}: ${res.error}`);
  }
  if (tmp) rmSync(tmp, { recursive: true, force: true });
  console.log(`${R.name}: ${n} programas comprobados con ${exe}`);
}

// ----- Modos: cada campo es de un modo, y ninguna salida cruza de un modo al otro (para poder separarlos) -----
{
  const modeOf = new Map<string, string>();
  for (const m of MODOS) for (const id of m.fields) if (id !== 'comun') {
    if (modeOf.has(id)) err(`modo ${m.id}: el campo ${id} ya es del modo ${modeOf.get(id)}`);
    modeOf.set(id, m.id);
  }
  for (const f of FIELDS) {
    if (f.id === 'comun') continue;
    if (!modeOf.has(f.id)) { err(`campo ${f.id}: no pertenece a ningún modo (data/modos.ts)`); continue; }
    for (const map of f.maps) for (const e of map.entities) {
      if (e.kind !== 'exit' || !e.field || e.field === f.id) continue;
      if (modeOf.get(e.field) !== modeOf.get(f.id)) err(`mapa ${f.id}/${map.id} · ${e.id}: lleva al campo ${e.field}, que es de otro modo`);
    }
  }
  for (const m of MODOS) if (!mapById.has(`${m.start.field}/${m.start.zone}`)) err(`modo ${m.id}: el mapa de inicio ${m.start.field}/${m.start.zone} no existe`);
}

// ----- Resumen -----
const n = (k: 'units' | 'abilities' | 'items' | 'maps' | 'concepts' | 'challenges') => FIELDS.reduce((a, f) => a + (f[k]?.length ?? 0), 0);
console.log(`Campos ${FIELDS.length} · unidades ${n('units')} · habilidades ${n('abilities')} · objetos ${n('items')} · mapas ${n('maps')} · conceptos ${n('concepts')} · retos ${n('challenges')}`);
for (const w of warns) console.log(`  aviso: ${w}`);
for (const e of errors) console.log(`  ERROR: ${e}`);
if (errors.length) { console.log(`${errors.length} error(es).`); process.exit(1); }
console.log(`Todo bien${warns.length ? ` (${warns.length} aviso/s)` : ''}.`);
