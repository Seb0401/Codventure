// Todo lo de los célebres sale de roster.ts:
// - la unidad del célebre ('c_<id>'): el que te acompaña cuando lo reclutas;
// - su eco corrompido ('eco_<id>'): un jefe con su aspecto, aura violeta y sus mismas habilidades de ataque;
// - la arena de su eco ('eco_<id>'), y su espejo en la Sala de los Ecos (Archivo), con la terminal de invocación;
// - su ficha en la Enciclopedia.
// Viven en el campo del Archivo, que guarda todo lo aprendido.
import type { BossPhase, AbilityDef, CelebrityDef, EntityDef, MapDef, QuestDef, Talk, UnitDef } from '../types';
import { AREAS, areaById, roleById, tierOf } from './areas';
import { CELEBS as CELEBS1, type CelebSpec } from './roster';
import { CELEBS2 } from './roster2';
import { CELEBS3 } from './roster3';
import { ECO_EXTRA } from './specials';
import { INVOCACIONES } from './invocaciones';
import { RELIC_OF } from './reliquias';
import { BOND_TALKS } from './vinculos';
import { TECHS } from '../tecnologias/espiritus';

/** Todos los célebres (antagonistas al final: sus espejos quedan juntos). */
export const CELEBS: CelebSpec[] = [...CELEBS1.filter((c) => !c.antagonist), ...CELEBS2, ...CELEBS3, ...CELEBS1.filter((c) => c.antagonist)];
export const celebUnitId = (id: string) => `c_${id}`;
export const ecoUnitId = (id: string) => `eco_${id}`;
export const ecoMapId = (id: string) => `eco_${id}`;
/** Célebres y espíritus de tecnologías (para buscar por id: los dos se reclutan y acompañan igual). */
export const celebById = new Map<string, CelebSpec>([...CELEBS, ...TECHS].map((c) => [c.id, c]));
export const isTech = (id: string) => TECHS.some((t) => t.id === id);
/** Los que se pueden reclutar (sin antagonistas). */
export const RECRUITABLE = CELEBS.filter((c) => !c.antagonist);

const scale = (n: number, k: number) => Math.round(n * k);

function info(c: CelebSpec): UnitDef['celebre'] {
  return { area: c.area, role: c.role, rarity: c.rarity, years: c.years, antagonist: c.antagonist, quote: c.quote, corrupt: c.corrupt, freed: c.freed, aura: c.aura, codex: c.codex, bond: c.bond ?? BOND_TALKS[c.id] };
}

function celebUnit(c: CelebSpec): UnitDef {
  const base = roleById.get(c.role)!.base, k = tierOf(c.rarity).mult;
  return {
    id: celebUnitId(c.id), name: c.name, title: c.title, field: 'archivo', model: c.model,
    stats: { ...base, hp: scale(base.hp, k), atk: scale(base.atk, k), def: scale(base.def, k) },
    growth: { hp: scale(base.hp * 0.1, k), atk: 0.8 * k, def: 0.5 * k },
    element: c.area === 'poder' || c.area === 'deporte' ? 'fisico' : 'ingenio', abilities: c.abilities.map((a) => a.id),
    bio: c.bio, celebre: info(c),
  };
}

/** Si el célebre tiene invocación, su eco la usa en la última fase (reemplaza el especial de esa fase). */
function conInvocacion(id: string, phases: BossPhase[]): BossPhase[] {
  const inv = INVOCACIONES[id];
  if (!inv || !phases.length) return phases;
  return phases.map((p, i) => (i === phases.length - 1 ? { ...p, special: inv } : p));
}

function ecoUnit(c: CelebSpec): UnitDef {
  const base = roleById.get(c.role)!.base, k = tierOf(c.rarity).mult;
  const attacks = c.abilities.filter((a) => a.kind === 'attack').map((a) => a.id);
  return {
    id: ecoUnitId(c.id), name: c.antagonist ? `Eco de ${c.name}` : `${c.name} (eco corrompido)`, title: c.antagonist ? 'Una lección de la historia' : 'Corrompido por la Entropía',
    field: 'archivo', variantOf: celebUnitId(c.id),
    model: { ...c.model, eyes: c.antagonist ? '#ff3b3b' : '#c23cff', aura: c.antagonist ? '#6a1010' : '#c23cff' },
    stats: { ...base, hp: scale(42 + base.hp * 0.4, k), atk: scale(base.atk * (c.role === 'tirador' ? 0.72 : 0.85), k), def: scale(base.def * 0.6, k) },
    growth: { hp: scale(6, k), atk: 1, def: 0.5 },
    element: 'caos', abilities: attacks, boss: true, kind: 'jefe', xp: scale(70, k), coins: scale(25, k),
    special: c.special ?? ECO_EXTRA[c.id]?.special,
    phases: conInvocacion(c.id, c.phases ?? ECO_EXTRA[c.id]?.phases ?? [{ atHp: 0.5, name: c.antagonist ? 'El peso de la historia' : 'El eco se quiebra', text: c.antagonist ? 'Su sombra crece, pero ya no engaña a nadie.' : `La estática del eco de ${c.name} se agrieta: ¡ya casi!`, arena: { sky: '#1a1024', fog: '#2a1838', light: c.antagonist ? '#ff6a5a' : '#c89aff' } }]),
    bio: c.antagonist ? c.bio : `El eco de ${c.name}, torcido por la Entropía. ${c.bio}`,
    lesson: c.antagonist ? c.freed : `Las ideas de ${c.name} se pueden torcer. Vencer al eco las libera.`,
    celebre: info(c),
  };
}

// ----- La arena del eco: un salón redondo con el espejo roto al fondo -----
const ARENA_ROWS = (() => {
  const N = 17, rows: string[] = [];
  for (let z = 0; z < N; z++) {
    let r = '';
    for (let x = 0; x < N; x++) {
      const d = Math.hypot(x - 8, z - 8);
      r += d <= 6.6 ? 'f' : d <= 7.6 ? '#' : '.';
    }
    rows.push(r);
  }
  // Pasillo de salida hacia el sur
  rows[15] = rows[15].slice(0, 8) + 'f' + rows[15].slice(9);
  rows[16] = rows[16].slice(0, 8) + 'f' + rows[16].slice(9);
  return rows;
})();

function ecoMap(c: CelebSpec, back: [number, number]): MapDef {
  const area = areaById.get(c.area)!;
  const recruit: EntityDef[] = c.antagonist ? [] : [{
    kind: 'npc', id: `libre_${c.id}`, x: 8, z: 7, unit: celebUnitId(c.id), facing: 0, if: { flag: `eco_${c.id}` },
    talks: [{ lines: [{ who: celebUnitId(c.id), text: c.freed }, { who: 'narrador', text: `${c.name} se une a ti. Elige quién te acompaña en el menú, en «Célebres».` }] }],
  }];
  return {
    id: ecoMapId(c.id), name: c.antagonist ? `Eco de ${c.name}` : `El eco de ${c.name}`, music: 'combate',
    rows: ARENA_ROWS, spawn: [8, 14],
    theme: {
      sky: '#241834', fog: '#2a1e3a', fogDensity: 0.02, ambient: '#6a5a8a', sun: '#e8d8ff',
      tiles: { f: c.antagonist ? '#5a5050' : '#4a3e62', '#': area.color, '.': '#1a1424' },
      props: { building: '#5a4a7a', roof: '#3a2a5a', tree: '#3a2a5a', trunk: '#2a1a3a', rock: area.color },
    },
    places: [{ id: 'eco', name: c.antagonist ? `Eco de ${c.name}` : `El eco de ${c.name}`, text: c.antagonist ? 'Una lección de la historia.' : `${area.icon} ${area.name} · ${roleById.get(c.role)!.name}`, x: 8, z: 8, r: 7 }],
    entities: [
      {
        kind: 'enemy', id: `jefe_eco_${c.id}`, x: 8, z: 5, group: [ecoUnitId(c.id)], level: 2 + CELEB_LEVEL[c.rarity], boss: true,
        intro: c.antagonist
          ? [{ who: 'narrador', text: `El espejo muestra a ${c.name}. ${c.corrupt}` }, { who: 'narrador', text: 'No es una persona a la que se pueda salvar: es lo que dejó. Véncelo para entender la lección.' }]
          : [{ who: ecoUnitId(c.id), text: c.corrupt }, { who: 'narrador', text: `Es el eco de ${c.name}, torcido por la Entropía. Si lo vences, queda libre.` }],
        onWin: c.antagonist
          ? [{ flag: `eco_${c.id}` }, { codex: `celebre:${c.codex ?? c.id}` }, { fichas: 3 }, { toast: `Lección: ${c.freed}` }]
          : [{ flag: `eco_${c.id}` }, { celebre: c.id }, { fichas: 2 }, ...(RELIC_OF[c.id] ? [{ give: RELIC_OF[c.id] }] : [])],
      },
      ...recruit,
      { kind: 'exit', id: `salida_eco_${c.id}`, x: 8, z: 16, zone: 'sala_ecos', to: back, label: 'Volver a la Sala de los Ecos', lockedUnless: { flag: `eco_${c.id}` }, locked: 'El espejo no te deja salir hasta que el eco se calme.' },
    ],
  };
}
const CELEB_LEVEL: Record<string, number> = { raro: 0, epico: 1, legendario: 2, mito: 3, comun: 0, poco_comun: 0, historico: 2 };

// ----- La Sala de los Ecos: un salón largo con un espejo por célebre y la terminal de invocación al centro -----
const PER_ROW = Math.ceil(CELEBS.length / 2);
const SALA_W = PER_ROW * 2 + 5, SALA_H = 14, SALA_MID = Math.floor(SALA_W / 2);
/** Espejos contra la pared norte (fila 2) y la sur (fila SALA_H - 3); al centro del sur queda la salida. */
const mirrorPos = (i: number): [number, number] => {
  const row = i < PER_ROW ? 0 : 1, k = row ? i - PER_ROW : i;
  let x = 3 + k * 2;
  if (x >= SALA_MID) x += 2;
  return [x, row ? SALA_H - 3 : 2];
};

function mirrorTalks(c: CelebSpec): Talk[] {
  const area = areaById.get(c.area)!, role = roleById.get(c.role)!, tier = tierOf(c.rarity);
  const enter = [{ text: 'Entrar al eco', actions: [{ zone: ecoMapId(c.id), at: [8, 14] as [number, number] }] }, { text: 'Todavía no' }];
  const head = c.antagonist
    ? `${c.name} (${c.years}). Antagonista histórico · ${area.icon} ${area.name}. No se recluta.`
    : `${c.name} (${c.years}): ${c.title}. ${'★'.repeat(tier.stars)} ${rarityName(c.rarity)} · ${area.icon} ${area.name} (le gana a ${areaById.get(area.beats)!.name}) · ${role.icon} ${role.name}.`;
  const out: Talk[] = [
    { if: { flag: `eco_${c.id}` }, lines: [{ who: 'narrador', text: c.antagonist ? `El espejo de ${c.name} está quieto. ${c.freed}` : `El espejo de ${c.name} está limpio: ya está libre y te acompaña cuando quieras.` }] },
  ];
  const unlock = c.antagonist ? 'escena_grecia' : tier.unlock;
  if (unlock) out.push({ if: { notFlag: unlock }, lines: [{ who: 'narrador', text: `${head}` }, { who: 'narrador', text: `El espejo está empañado. Se aclara ${c.antagonist ? 'cuando salves Grecia' : tier.unlockText}.` }] });
  out.push({
    lines: [{ who: 'narrador', text: head }, ...(c.antagonist ? [] : [{ who: 'narrador', text: `«${c.quote}»` }]), { who: 'narrador', text: c.antagonist ? 'Su eco espera detrás del vidrio, oscuro. Enfrentarlo es aprender de lo que hizo.' : `Detrás del vidrio, su eco corrompido repite: «${c.corrupt}»` }],
    choices: enter,
  });
  return out;
}
const rarityName = (r: string) => ({ raro: 'Raro', epico: 'Épico', legendario: 'Legendario', mito: 'Mito' } as Record<string, string>)[r] ?? r;

const salaRows = (() => {
  const rows: string[] = [];
  for (let z = 0; z < SALA_H; z++) {
    let r = '';
    for (let x = 0; x < SALA_W; x++) {
      const wall = z <= 1 || z >= SALA_H - 2 || x === 0 || x === SALA_W - 1;
      r += wall && !(x === SALA_MID && z >= SALA_H - 2) ? '#' : 'f';
    }
    rows.push(r);
  }
  return rows;
})();

const sala: MapDef = {
  id: 'sala_ecos', name: 'La Sala de los Ecos', music: 'archivo',
  rows: salaRows, spawn: [SALA_MID, SALA_H - 5],
  theme: {
    sky: '#2a2238', fog: '#3a2e4a', fogDensity: 0.012, ambient: '#8a7aa8', sun: '#fff2e0', tidy: true,
    tiles: { f: '#6a5a4a', '#': '#3a2e28' },
    props: { building: '#5a4a3a', roof: '#3a2a20', tree: '#4a8a4a', trunk: '#6a4a2a', rock: '#5a4a3a' },
  },
  torches: [[2, 6], [SALA_W - 3, 6], [2, SALA_H - 6], [SALA_W - 3, SALA_H - 6]],
  places: [{ id: 'sala', name: 'La Sala de los Ecos', text: 'Cada espejo guarda a alguien que cambió el mundo.', x: SALA_MID, z: 6, r: 8 }],
  entities: [
    ...CELEBS.map((c, i): EntityDef => {
      const [x, z] = mirrorPos(i);
      return { kind: 'sign', id: `espejo_${c.id}`, x, z, model: 'espejo', celebre: celebUnitId(c.id), talks: mirrorTalks(c) };
    }),
    {
      kind: 'sign', id: 'terminal_ecos', x: SALA_MID, z: 6, model: 'terminal',
      talks: [
        { if: { notFlag: 'ecos_bienvenida' }, lines: [
          { who: 'narrador', text: 'Una terminal vieja zumba en medio de la sala: «ECOS DEL ARCHIVO. Invoca a un célebre con 3 fichas».' },
          { who: 'narrador', text: 'Las fichas se ganan jugando: venciendo jefes, cumpliendo misiones y liberando ecos. Nunca se compran.' },
          { who: 'narrador', text: 'También puedes entrar a un espejo y vencer al eco corrompido: así el célebre queda libre y se une a ti.' },
          { who: 'narrador', text: 'La terminal escupe tres fichas de bronce: «Para empezar».' },
        ], actions: [{ fichas: 3 }, { flag: 'ecos_bienvenida' }, { invocar: true }] },
        { lines: [{ who: 'narrador', text: '«ECOS DEL ARCHIVO». La pantalla espera.' }], actions: [{ invocar: true }] },
      ],
    },
    { kind: 'sign', id: 'tabla_areas', x: SALA_MID - 3, z: 6, model: 'altar',
      talks: [{ lines: [
        { who: 'narrador', text: 'Una tabla de piedra: «Cada área le gana a la siguiente (daño ×1,5) y pierde contra la anterior (×0,75)».' },
        { who: 'narrador', text: AREAS.map((a) => `${a.icon} ${a.name} → ${areaById.get(a.beats)!.name}: ${a.why}`).join(' ') },
        { who: 'narrador', text: 'Tu carrera también tiene área: Software es Tecnología. Lleva al célebre que le gane al eco que vas a enfrentar.' },
      ] }] },
    { kind: 'exit', id: 'salida_sala', x: SALA_MID, z: SALA_H - 1, zone: 'vestibulo', to: [11, 4], label: 'Volver al vestíbulo' },
  ],
};

// Los espíritus de tecnologías tienen unidad y eco (su ataque especial da nombre a la Sintonía), pero no espejo ni arena
export const CELEB_UNITS: UnitDef[] = [...CELEBS.map(celebUnit), ...CELEBS.map(ecoUnit), ...TECHS.map(celebUnit), ...TECHS.map(ecoUnit)];
export const CELEB_ABILITIES: AbilityDef[] = [...CELEBS, ...TECHS].flatMap((c) => c.abilities);
export const CELEB_MAPS: MapDef[] = [sala, ...CELEBS.map((c, i) => { const [x, z] = mirrorPos(i); return ecoMap(c, [x, z === 2 ? 3 : z - 1]); })];
export const CELEB_CODEX: CelebrityDef[] = [...CELEBS, ...TECHS].filter((c) => !c.codex).map((c) => ({ id: c.id, field: 'archivo', name: c.name, years: c.years, title: c.title, bio: c.bio, unit: celebUnitId(c.id) }));
export const CELEB_QUESTS: QuestDef[] = [
  {
    id: 'sala_ecos', name: 'La Sala de los Ecos', startIf: { flag: 'zona:sala_ecos' },
    steps: [
      { text: 'Usa la terminal de invocación', done: { flag: 'ecos_bienvenida' }, target: 'terminal_ecos', zone: 'sala_ecos' },
      { text: 'Libera a un célebre venciendo su eco', done: { any: RECRUITABLE.map((c) => ({ flag: `eco_${c.id}` })) } },
    ],
    reward: [{ fichas: 3 }, { toast: 'Misión cumplida: La Sala de los Ecos (+3 fichas)' }],
  },
];
