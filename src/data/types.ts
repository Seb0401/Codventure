// Tipos del contenido. Todo lo que es «de un campo» (programación, ciencia, arte…) vive en datos con estas formas;
// la lógica del juego no conoce ningún campo por su nombre.

/** Campo del saber (programación, ciencia, arte…). Es el equivalente a un «mundo». */
export type FieldId = string;

/** Tipo de daño. Cada campo puede sumar los suyos en data/elements.ts. */
export type ElementId = string;

// ----- Modelos vóxel -----

export type HairStyle =
  | 'spiky' | 'tall' | 'flat' | 'long' | 'bald' | 'buzz' | 'bun' | 'mohawk' | 'twin'
  | 'afro' | 'ponytail' | 'bob' | 'messy' | 'bangs' | 'curly'
  | 'upward' | 'undercut' | 'sidepart' | 'topknot' | 'hime' | 'ssj3';

export type Build = 'slim' | 'normal' | 'broad' | 'kid' | 'fat';
export type TopStyle = 'shirt' | 'gi' | 'jacket' | 'robe' | 'armor' | 'suit' | 'bodysuit';
export type Accessory = 'scarf' | 'goggles' | 'halo' | 'facemask' | 'backpack' | 'shoulderpads' | 'horns' | 'glasses' | 'headband' | 'turban' | 'dome' | 'webs'
  | 'antennae' | 'antenna' | 'crest' | 'collar' | 'beard' | 'mustache' | 'eyepatch' | 'earrings' | 'wings' | 'scar' | 'third_eye'
  | 'volcano' | 'branches' | 'tentacles' | 'patches' | 'stitches' | 'extra_eyes' | 'panda' | 'nose_line' | 'wheel'
  | 'hood' | 'arms4' | 'crown' | 'visor' | 'cap' | 'hat';

export type WeaponShape = 'sword' | 'katana' | 'knife' | 'staff' | 'spear' | 'hammer' | 'greatsword' | 'gun' | 'shield' | 'roundshield'
  | 'axe' | 'scythe' | 'whip' | 'chain' | 'bow' | 'fan' | 'claws' | 'trident' | 'mace' | 'flail';

/** Aspecto del equipo puesto: color de cada pieza visible. */
export interface GearLook {
  helm?: string; shoulders?: string; chest?: string; belt?: string; bracers?: string; knees?: string;
  main?: { shape: WeaponShape; color: string };
  off?: { shape: WeaponShape; color: string };
  ranged?: string;
}

/** Descripción de un modelo vóxel procedural. Lo reconocible va en silueta y color. */
export interface ModelSpec {
  shape?: 'humanoid' | 'blob' | 'beast' | 'drone' | 'giant' | 'serpent';
  /** Especie cuando shape = 'beast' (world/models.ts buildSpecies). */
  species?: 'trex' | 'raptor' | 'wolf' | 'hound' | 'bear' | 'boar' | 'ape' | 'bat' | 'dragon' | 'ptero' | 'bird' | 'insect' | 'spider' | 'rat' | 'bull' | 'elephant' | 'brute'
    | 'horse' | 'bike' | 'car';
  skin: string;
  body: string;
  legs?: string;
  accent?: string;
  hair?: { style: HairStyle; color: string; split?: string };
  eyeShape?: 'round' | 'big' | 'sharp' | 'narrow' | 'blank' | 'closed' | 'wide' | 'tired';
  mouth?: 'neutral' | 'smile' | 'grin' | 'frown' | 'serious' | 'fangs' | 'open' | 'smirk' | 'teeth' | 'none';
  brow?: 'normal' | 'angry' | 'worried' | 'raised' | 'thick' | 'none';
  lashes?: boolean;
  cape?: string;
  mask?: string;
  maskHalf?: boolean;
  domino?: string;
  head?: 'round' | 'egg' | 'wide' | 'tall' | 'snout' | 'beak';
  pattern?: { kind: 'check' | 'split' | 'zigzag' | 'flame' | 'fade'; colors: [string, string] };
  ears?: 'bat' | 'horn' | 'cat' | 'long' | 'pointy' | 'round';
  blindfold?: string;
  emblem?: string;
  eyes?: string;
  tail?: string;
  aura?: string;
  scale?: number;
  build?: Build;
  height?: number;
  top?: TopStyle;
  boots?: string;
  gloves?: string;
  accessories?: Accessory[];
  accessoryColor?: string;
  brows?: string;
  marks?: string;
  gear?: GearLook;
}

// ----- Combate -----

export type AbilityKind = 'attack' | 'heal' | 'buff';
export type AbilityShape = 'single' | 'line' | 'area' | 'self' | 'ally' | 'around';

export type StatusId = 'quemado' | 'aturdido' | 'potenciado' | 'protegido' | 'regenerando' | 'ralentizado' | 'corroido' | 'confundido';

export interface StatusApply {
  id: StatusId;
  turns: number;
  value?: number;
  /** 0..1, por defecto 1. */
  chance?: number;
  target?: 'self' | 'target';
}

/** Cómo se juega el QTE de la técnica (si falta, sale de los golpes: combo con 3 o más, golpe a tiempo si no). */
export type QteKind = 'golpe' | 'combo' | 'carga' | 'punteria';

/**
 * Habilidad. En Codventure una habilidad es un **concepto** puesto en juego: el bucle repite, la condición elige, la
 * palanca empuja. `concept` la une a su ficha de la Enciclopedia (etapa 2).
 */
export interface AbilityDef {
  id: string;
  name: string;
  field: FieldId;
  description: string;
  element: ElementId;
  kind: AbilityKind;
  shape: AbilityShape;
  /** Distancia Manhattan máxima al objetivo. */
  range: number;
  /** Radio para 'area' y 'around'. */
  area?: number;
  power: number;
  /** Energía. */
  cost: number;
  /** En rondas. */
  cooldown: number;
  hits?: number;
  critChance?: number;
  critMult?: number;
  status?: StatusApply[];
  fx?: 'beam' | 'blast' | 'slash' | 'heal' | 'aura' | 'bolt';
  color?: string;
  qte?: QteKind;
  /** Concepto que enseña (id de la Enciclopedia). */
  concept?: string;
}

export interface Stats {
  hp: number;
  atk: number;
  def: number;
  mov: number;
  spd: number;
  energy: number;
}

/** Fase de un jefe: al bajar de `atHp` (fracción de vida) cambia. */
export interface BossPhase {
  atHp: number;
  name: string;
  text: string;
  abilities?: string[];
  /** Secuaces que invoca (ids de unidad). */
  summon?: string[];
  /** Se cura esta fracción de su vida máxima. */
  heal?: number;
  status?: StatusApply[];
  arena?: { sky: string; fog: string; light: string };
}

export interface UnitDef {
  id: string;
  name: string;
  /** Epíteto o papel («La primera programadora», «Bug de sintaxis»). */
  title: string;
  field: FieldId;
  model: ModelSpec;
  stats: Stats;
  growth?: Partial<Stats>;
  element: ElementId;
  /** Multiplicador de daño recibido (0,5 = resiste, 1,5 = débil). */
  resist?: Partial<Record<ElementId, number>>;
  traits?: string[];
  /** Ataque básico (por defecto 'golpe'). */
  basic?: string;
  abilities: string[];
  /** Habilidades que aprende al llegar a cierto nivel. */
  learns?: { level: number; ability: string }[];
  boss?: boolean;
  phases?: BossPhase[];
  /** EXP que da como enemigo. */
  xp?: number;
  /** Monedas (la moneda de cada campo tiene su nombre en FieldDef). */
  coins?: number;
  drops?: { item: string; chance: number }[];
  bio: string;
}

// ----- Objetos -----

export type ItemKind = 'consumible' | 'equipo' | 'clave' | 'reliquia';

export interface ItemDef {
  id: string;
  name: string;
  field: FieldId;
  kind: ItemKind;
  description: string;
  bonus?: Partial<Stats>;
  heal?: number | 'full';
  energy?: number | 'full';
  color?: string;
  /** Reliquias: su historia real (la Máquina Analítica, la manzana de Newton…). */
  lore?: string;
}

// ----- Guion: condiciones y acciones -----

export type Condition =
  | { flag: string }
  | { notFlag: string }
  | { hasItem: string; qty?: number }
  | { recruited: string }
  | { all: Condition[] }
  | { any: Condition[] }
  | { not: Condition };

export type Action =
  | { give: string; qty?: number }
  | { take: string; qty?: number }
  | { recruit: string }
  | { learn: string }
  | { flag: string }
  | { coins: number }
  | { heal: true }
  | { toast: string }
  | { combat: string[]; level?: number; boss?: boolean; onWin?: Action[]; intro?: DialogueLine[] }
  | { zone: string; at?: [number, number] };

export interface DialogueLine {
  /** Id de unidad, 'narrador' o 'yo' (el protagonista). */
  who: string;
  text: string;
}

export interface DialogueChoice {
  text: string;
  lines?: DialogueLine[];
  actions?: Action[];
}

export interface Talk {
  if?: Condition;
  lines: DialogueLine[];
  choices?: DialogueChoice[];
  actions?: Action[];
  /** Flag que se marca al terminar (y la charla deja de estar disponible). */
  once?: string;
}

// ----- Mapas -----

export type EntityDef =
  | { kind: 'npc'; id: string; x: number; z: number; unit: string; talks: Talk[]; if?: Condition; facing?: number }
  | { kind: 'chest'; id: string; x: number; z: number; items?: { id: string; qty?: number }[]; coins?: number; if?: Condition }
  | { kind: 'enemy'; id: string; x: number; z: number; group: string[]; level: number; boss?: boolean; if?: Condition; onWin?: Action[]; intro?: DialogueLine[] }
  | { kind: 'sign'; id: string; x: number; z: number; talks: Talk[]; model?: 'sign' | 'altar' | 'terminal' | 'tower'; if?: Condition }
  /** Salida a otra zona del mismo campo. */
  | { kind: 'exit'; id: string; x: number; z: number; zone: string; to?: [number, number]; label: string; if?: Condition; lockedUnless?: Condition; locked?: string }
  /** Portal a otro campo (en El Archivo). */
  | { kind: 'portal'; id: string; x: number; z: number; field: FieldId; label: string; color: string; sealedUnless?: Condition; sealed?: string };

/** Lugar con nombre dentro de un mapa (sale en pantalla al entrar). */
export interface PlaceDef {
  id: string;
  name: string;
  text: string;
  x: number;
  z: number;
  r: number;
}

export interface MapTheme {
  sky: string;
  fog: string;
  fogDensity?: number;
  ambient: string;
  sun: string;
  /** Color por símbolo del mapa ASCII. */
  tiles: Partial<Record<string, string>>;
  props?: { tree?: string; trunk?: string; rock?: string; building?: string; roof?: string };
}

export interface MapDef {
  id: string;
  name: string;
  /** Filas ASCII (world/map.ts: '.' pasto, '#' muro, 'T' árbol, '~' agua…). */
  rows: string[];
  spawn: [number, number];
  theme: MapTheme;
  places: PlaceDef[];
  entities: EntityDef[];
}

// ----- Campos -----

/** Estética de la interfaz de un campo: la base es neutra (pergamino) y cada campo pone su acento. */
export interface FieldUi {
  /** Color de acento (botones, bordes, resaltados). */
  accent: string;
  /** Segundo color (degradados, detalles). */
  accent2: string;
  /** Fuente de títulos (Google Fonts cargadas en index.html). */
  font?: string;
}

export interface FieldDef {
  id: FieldId;
  name: string;
  subtitle: string;
  color: string;
  ui: FieldUi;
  /** Nombre de la energía de las habilidades (Concentración, Inspiración…). */
  energyName: string;
  /** Nombre de la moneda (Créditos, Monedas de oro…). */
  coinName: string;
  units: UnitDef[];
  abilities: AbilityDef[];
  items: ItemDef[];
  /** Zonas del campo. La primera es la de entrada. */
  maps: MapDef[];
}
