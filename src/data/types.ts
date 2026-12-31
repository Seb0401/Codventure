// Tipos del contenido. Todo lo que es «de un campo» (programación, ciencia, arte…) vive en datos con estas formas;
// la lógica del juego no conoce ningún campo por su nombre.
import type { DfaDef, DsDef } from '../game/estructuras';
import type { CpuDef, ErDef, CapasDef } from '../game/modelos';
import type { TrayDef } from '../game/fisica';
import type { EcuDef } from '../game/quimica';
import type { PicoDef } from '../game/evolucion';
import type { CircuitoDef } from '../game/circuito';
import type { RelojDef } from '../game/relatividad';
import type { LunasDef } from '../game/lunas';
import type { AguaDef } from '../game/agua';
import type { ColorDef } from '../game/color';
import type { HerenciaDef } from '../game/herencia';
import type { PerspectivaDef } from '../game/perspectiva';
import type { QuipuDef } from '../game/quipu';
import type { FrescoDef } from '../game/fresco';
import type { SekedDef } from '../game/seked';
import type { TiposDef } from '../game/tipos';
import type { CalendarioDef } from '../game/calendario';
import type { TributoDef } from '../game/tributo';
import type { CultivoDef } from '../game/cultivo';
import type { CompasDef } from '../game/compas';
import type { RepartoDef } from '../game/reparto';
import type { VersoDef } from '../game/verso';
import type { AcordeDef } from '../game/acorde';
import type { CorteDef } from '../game/corte';
import type { RecuaDef } from '../game/recua';
import type { SimetriaDef } from '../game/simetria';
import type { NavegacionDef } from '../game/navegacion';
import type { AstrolabioDef } from '../game/astrolabio';
import type { MaquinaDef } from '../game/maquina';
import type { AedoDef } from '../game/aedo';
import type { ReglaDef } from '../game/regla';
import type { ClinicaDef } from '../game/clinica';
import type { DialogoDef } from '../game/dialogo';
import type { SqlDef } from '../game/sql';

/** Campo del saber (programación, ciencia, arte…). Es el equivalente a un «mundo». */
export type FieldId = string;

/** Tipo de daño. Cada campo puede sumar los suyos en data/elements.ts. */
export type ElementId = string;

// ----- Modelos vóxel -----

export type HairStyle =
  | 'spiky' | 'tall' | 'flat' | 'long' | 'bald' | 'buzz' | 'bun' | 'mohawk' | 'twin'
  | 'afro' | 'ponytail' | 'bob' | 'messy' | 'bangs' | 'curly'
  | 'upward' | 'undercut' | 'sidepart' | 'topknot' | 'hime' | 'ssj3'
  // Peinados reales (célebres): melena de Einstein, peluca de Newton, coleta empolvada de Mozart, calvicie con corona,
  // entradas, engominado, raya al medio, tirabuzones victorianos, recogido, trenzas en corona, trenzas largas, melena
  // inca con flequillo, ondulado, ondas de los 40, rizos cortos, mechones hacia adelante (Napoleón), melón (Cleopatra),
  // melena larga ondulada y la del bardo (calvo arriba y largo a los costados)
  | 'wild' | 'periwig' | 'queue' | 'horseshoe' | 'receding' | 'slick' | 'middlepart' | 'ringlets' | 'updo' | 'crownbraids'
  | 'braids' | 'pageboy' | 'wavy' | 'waves' | 'cropcurl' | 'forward' | 'melon' | 'flowing' | 'bardo';

export type Build = 'slim' | 'normal' | 'broad' | 'kid' | 'fat';
export type TopStyle = 'shirt' | 'gi' | 'jacket' | 'robe' | 'armor' | 'suit' | 'bodysuit'
  // Ropa de época: levita con faldones, uniforme militar, vestido largo, toga griega, unku inca, hanfu, dhoti,
  // bata de laboratorio, jubón renacentista, cuello alto, chaleco y parka de piel
  | 'coat' | 'uniform' | 'dress' | 'toga' | 'tunic' | 'hanfu' | 'dhoti' | 'labcoat' | 'doublet' | 'turtleneck' | 'vest' | 'parka';
export type Accessory = 'scarf' | 'goggles' | 'halo' | 'facemask' | 'backpack' | 'shoulderpads' | 'horns' | 'glasses' | 'headband' | 'turban' | 'dome' | 'webs'
  | 'antennae' | 'antenna' | 'crest' | 'collar' | 'beard' | 'mustache' | 'eyepatch' | 'earrings' | 'wings' | 'scar' | 'third_eye'
  | 'volcano' | 'branches' | 'tentacles' | 'patches' | 'stitches' | 'extra_eyes' | 'panda' | 'nose_line' | 'wheel'
  | 'hood' | 'arms4' | 'crown' | 'visor' | 'cap' | 'hat'
  // Célebres: sombreros y peinados de época, bigotes reconocibles
  | 'bicorne' | 'tophat' | 'flowers' | 'nemes' | 'mascaypacha' | 'brush_mustache' | 'walrus' | 'laurel' | 'aviator' | 'headscarf' | 'fur_hood'
  // Barbas reales, sombreros y cuellos de época
  | 'full_beard' | 'long_beard' | 'goatee' | 'sideburns' | 'stubble' | 'beret' | 'bowler' | 'diadem' | 'cravat' | 'bowtie' | 'medal' | 'unibrow';

export type WeaponShape = 'sword' | 'katana' | 'knife' | 'staff' | 'spear' | 'hammer' | 'greatsword' | 'gun' | 'shield' | 'roundshield'
  | 'axe' | 'scythe' | 'whip' | 'chain' | 'bow' | 'fan' | 'claws' | 'trident' | 'mace' | 'flail'
  // Cosas en la mano que no son armas: dicen quién es el personaje de un vistazo
  | 'dumbbell' | 'laptop' | 'tablet' | 'book' | 'clipboard' | 'marker' | 'mug'
  | 'bulb' | 'coil' | 'brush' | 'telescope' | 'flask' | 'apple' | 'baton' | 'scroll' | 'guitar' | 'pipe' | 'gear' | 'chalk' | 'quill' | 'rocket' | 'compass'
  // Inventos y descubrimientos: antorcha, celular de 1973, pelota, tablilla de barro, hoz, plantón y rueda
  | 'torch' | 'phone' | 'ball' | 'claytablet' | 'sickle' | 'sapling' | 'wheel';

/** Aspecto del equipo puesto: color de cada pieza visible. */
export interface GearLook {
  helm?: string; shoulders?: string; chest?: string; belt?: string; bracers?: string; knees?: string;
  main?: { shape: WeaponShape; color: string };
  off?: { shape: WeaponShape; color: string };
  ranged?: string;
}

/** Descripción de un modelo vóxel procedural. Lo reconocible va en silueta y color. */
export interface ModelSpec {
  shape?: 'humanoid' | 'blob' | 'beast' | 'drone' | 'giant' | 'serpent' | 'monster';
  /** Monstruo de saber hecho a mano (world/monsters.ts) cuando shape = 'monster'. */
  monster?: 'pergamino' | 'bicho' | 'abaco' | 'romano' | 'noria' | 'fantasma_null' | 'ouroboros' | 'revoltijo' | 'polvo' | 'guanaco' | 'entropia' | 'mascara' | 'columna' | 'esfinge' | 'manzana' | 'prisma' | 'atomo' | 'matraz' | 'pinzon' | 'tortuga' | 'quimera' | 'chispa' | 'foco' | 'bobina' | 'reloj' | 'foton' | 'locomotora' | 'lente' | 'lunita' | 'jupiter' | 'gota' | 'piedra' | 'huaico' | 'pincel' | 'mancha' | 'remolino' | 'vaina' | 'abeja' | 'enredadera' | 'boceto' | 'carro' | 'ornitoptero' | 'enredo' | 'piedra12' | 'puma' | 'putto' | 'prisionero' | 'gigante_marmol' | 'bloque' | 'torbellino' | 'piramidion' | 'tipo' | 'pliego' | 'prensa' | 'rollo' | 'cocodrilo' | 'ureo' | 'salitre' | 'ahuizotl' | 'coatl' | 'germen' | 'vino_picado' | 'bacilo' | 'nota_suelta' | 'metronomo' | 'pianoforte' | 'yorick' | 'utileria' | 'o_madera' | 'libro_caballerias' | 'yelmo' | 'gigante_molino' | 'mascara_baile' | 'peluca' | 'comendador' | 'cabeza_clava' | 'pututo' | 'lanzon' | 'fardo_reparto' | 'vara_corregidor' | 'cerro_rico' | 'judas_carton' | 'calavera_azucar' | 'espejo_dosel' | 'brujula_loca' | 'catalejo_vigia' | 'marejada' | 'esfera_armilar' | 'clepsidra' | 'cono_apolonio' | 'tarjeta_perforada' | 'rueda_cifras' | 'telar_sin_fin' | 'anfora_geometrica' | 'casco_bronce' | 'caballo_troya' | 'triangulo_torcido' | 'regla_rota' | 'compas_gigante' | 'humor_revuelto' | 'ventosa' | 'serpiente_baston' | 'dracma_sabihonda' | 'hombre_paja' | 'tabano_gigante';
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
  /** Banda cruzada del hombro derecho a la cadera izquierda (militares, presidentes). */
  sash?: string;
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
/**
 * QTE al lanzar una carta especial (clavarlo la potencia; fallarlo la deja normal):
 * 'ritmo' = tocar cuando el círculo se cierra; 'secuencia' = flechas en orden (deslizar en el celular);
 * 'concepto' = el QTE imita la idea de la habilidad (orden, repetición, condición...; ver ui/qte.ts);
 * 'cargar' = mantener y soltar en la zona; 'memoria' = repetir un orden; 'blancos' = tocar puntos que se mueven;
 * 'trazar' = dibujar una figura (`qteFigura`).
 */
export type QteKind = 'ritmo' | 'secuencia' | 'concepto' | 'cargar' | 'memoria' | 'blancos' | 'trazar';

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
  /** Figura que se traza en el QTE 'trazar'. */
  qteFigura?: 'circulo' | 'zigzag' | 'v';
  /** Ícono propio de la carta (ui/icons.ts). Si falta, se usa el de su forma de ataque. */
  icon?: string;
  /** Condicional: SI hay un enemigo a `near` casillas o menos, sale la habilidad `then`; SI NO, `else`. */
  branch?: { near: number; then: string; else: string };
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
  /** Transformación: cambia el aspecto (se mezcla sobre su modelo). */
  model?: Partial<ModelSpec>;
  /** Armadura: guardia que solo rompen ciertas formas de ataque (no se rearma sola). */
  guard?: GuardDef;
  /** Arena peligrosa: zonas que caen o se electrifican cada tanto mientras dura la fase. */
  hazard?: HazardDef;
  /** Su ataque especial cambia (más fuerte, otro patrón). */
  special?: SpecialDef;
  /** El examen de esta fase es un minijuego (en vez de una pregunta). */
  minijuego?: MinigameKind;
  /** Se vuelve más rápido (×). */
  haste?: number;
}

/** Peligro de la arena: cada `every` s caen `count` zonas cerca del jugador (avisadas antes). */
export interface HazardDef { name: string; every: number; count: number; power: number; color: string; radius?: number; status?: StatusApply[] }

/**
 * Pieza de un ataque especial. Se combinan para que cada jefe tenga el suyo (con nombre, grito y colores propios).
 * `at`: segundos desde que empieza el especial.
 * - rain: zonas que caen del cielo (alrededor del jugador, del jefe o de la arena).
 * - ring: anillo de proyectiles hacia afuera, en oleadas (con giro entre oleadas).
 * - beams: rayos que giran alrededor del jefe.
 * - charge: embiste en línea recta hacia el jugador (avisado).
 * - clones: copias que disparan y se rompen de un golpe.
 * - slow: el tiempo del jugador se estira (va lento). pull: lo atrae hacia el jefe.
 * - zones: una figura de casillas que explota (cruz, ajedrez, anillos, líneas, espiral, x).
 * - shield: armadura temporal. summon: secuaces. heal: se cura una fracción.
 */
export type SpecialStep =
  | { kind: 'rain'; at?: number; count: number; power: number; target?: 'player' | 'self' | 'arena'; radius?: number; size?: number; spread?: number; color?: string; status?: StatusApply[] }
  | { kind: 'ring'; at?: number; count: number; power: number; speed?: number; waves?: number; gap?: number; spin?: number; color?: string }
  | { kind: 'beams'; at?: number; count: number; power: number; len?: number; turn?: number; duration?: number; color?: string }
  | { kind: 'charge'; at?: number; times: number; power: number; color?: string }
  | { kind: 'clones'; at?: number; count: number; duration?: number }
  | { kind: 'slow'; at?: number; duration: number }
  | { kind: 'pull'; at?: number; duration: number; strength?: number }
  | { kind: 'zones'; at?: number; pattern: 'cruz' | 'ajedrez' | 'anillos' | 'lineas' | 'espiral' | 'x'; power: number; delay?: number; color?: string; status?: StatusApply[] }
  | { kind: 'shield'; at?: number; points: number; breakBy: AttackForm[] }
  | { kind: 'summon'; at?: number; ids: string[] }
  | { kind: 'heal'; at?: number; amount: number }
  /** El jefe te reta a un minijuego corto en plena pelea: si ganas, queda aturdido y sin armadura; si no, te golpea. */
  | { kind: 'minijuego'; at?: number; tipo: MinigameKind; concepts?: string[] }
  /** Invocación: el eco llama a lo que su célebre descubrió o creó (un agujero negro, el Sol…). Se ve enorme sobre la
   *  arena durante `duration` segundos; el daño lo ponen los otros pasos del mismo especial. */
  | { kind: 'invocacion'; at?: number; visual: InvocacionVisual; duration: number; color?: string };

/** Lo que se ve en una invocación (world/invocaciones.ts). */
export type InvocacionVisual = 'agujero_negro' | 'sol' | 'luna' | 'nube_radio' | 'torre_tesla' | 'arbol_vida' | 'ornitoptero' | 'maquina_analitica' | 'bombe' | 'hoguera'
  | 'flauta_magica' | 'novena' | 'teatro_globo' | 'noche_estrellada' | 'solidos' | 'arco_triunfo' | 'andenes' | 'charkha'
  | 'huascar' | 'condor' | 'espada' | 'polilla' | 'red_web' | 'cohete' | 'reloj_juicio' | 'imprenta' | 'rueda_gigante'
  | 'zigurat' | 'trigal' | 'microscopio' | 'canon_medicina' | 'oro' | 'junco' | 'medallas' | 'balon' | 'sombras' | 'invierno' | 'creacion'
  | 'bombilla' | 'maquina_diferencias' | 'pinguino' | 'smartphone' | 'computadora' | 'letra_c' | 'plus_plus' | 'celular' | 'astrolabio' | 'diagrama_feynman' | 'punto_azul' | 'triangulo' | 'colibri_nazca' | 'infinito' | 'bosque' | 'corona_flores' | 'guitarra' | 'molinos' | 'heraldos' | 'quipu' | 'maquina_escribir' | 'faro' | 'illimani' | 'preguntas' | 'bambu' | 'acueducto' | 'avion' | 'polo' | 'derviche' | 'mandala'
  | 'motor_paulet' | 'turbina' | 'foto51' | 'salto_frecuencia' | 'guisantes' | 'cabezas_clavas' | 'titiras' | 'piramide' | 'nave_ulises' | 'elementos_euclides' | 'platano_cos';

/** Ataque especial característico de un jefe: se anuncia en grande y se repite cada `every` segundos. */
export interface SpecialDef { name: string; shout: string; color: string; every: number; steps: SpecialStep[] }

/**
 * Forma de un ataque: cómo pega, sin importar el campo. Las guardias de los enemigos se rompen con ciertas formas.
 * golpe (cuerpo a cuerpo), ráfaga (varios golpes), proyectil, estallido (área), onda (alrededor), rayo (línea).
 */
export type AttackForm = 'golpe' | 'rafaga' | 'proyectil' | 'estallido' | 'onda' | 'rayo';

/** Guardia de un enemigo: casi no recibe daño hasta que la rompen `breakBy`. Rota, queda expuesto y después se rearma. */
export interface GuardDef { points: number; breakBy: AttackForm[] }

/** Tipo de enemigo (sirve en todos los campos): define cómo pelea y qué conviene usar contra él. */
export type EnemyKind = 'comun' | 'acorazado' | 'tirador' | 'veloz' | 'invocador' | 'jefe';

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
  /** Guardia que solo rompen ciertas formas de ataque. */
  guard?: GuardDef;
  /** Tipo de enemigo (se muestra en el bestiario). */
  kind?: EnemyKind;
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
  /** Bestiario: lo que enseña el enemigo (qué es un null, por qué un bucle no termina…). */
  lesson?: string;
  /** Depurar al enemigo: código con un error. Encontrar la línea mala lo aturde (se elige uno al azar). */
  debug?: DebugDef[];
  /** Trazado en vivo: patrones de ataque escritos como programa (el jefe los anuncia un turno antes). */
  traces?: TraceDef[];
  /** Examen del jefe en cada fase: conceptos de los que salen las preguntas. */
  exam?: string[];
  /** Ataque especial característico (jefes). */
  special?: SpecialDef;
  /** Célebre: tipo, rol y rareza (los reclutables, los antagonistas y sus ecos). */
  celebre?: CelebreInfo;
  /** Versión de otra unidad (el eco corrompido de un célebre): la galería no la repite. */
  variantOf?: string;
}

/** Código con un error para «Depurar al enemigo». */
export interface DebugDef {
  /** Líneas del código (sin numerar). */
  code: string[];
  /** Índice (desde 0) de la línea con el error. */
  bad: number;
  /** La línea corregida (validate compila el código con ella si hay g++). */
  fix: string;
  /** Por qué estaba mal. */
  explain: string;
  /** El código corregido tiene que compilar (por defecto sí; desactívalo para pseudocódigo u otros campos). */
  compiles?: boolean;
}

/**
 * Patrón de un jefe escrito como programa. `x`, `y` son la casilla del jefe al anunciarlo (y crece hacia «abajo» de
 * la arena, como en una matriz). `golpear(a, b)` marca la casilla. `tiles` es lo que el código golpea, relativo al jefe
 * (validate lo comprueba compilando el código con g++).
 */
export interface TraceDef {
  id: string;
  name: string;
  code: string[];
  tiles: [number, number][];
  power: number;
  /** Concepto que practica (bucles, condicionales…). */
  concept?: string;
}

// ----- Objetos -----

export type ItemKind = 'consumible' | 'equipo' | 'clave' | 'reliquia';

/** Rarezas: de común a «histórico» (objetos únicos del pasado). */
export type Rarity = 'comun' | 'poco_comun' | 'raro' | 'epico' | 'legendario' | 'historico' | 'mito';

/** Área de un célebre: su tipo. Cada área le gana a la siguiente del ciclo (data/celebres/areas.ts). */
export type AreaId = 'ciencia' | 'poder' | 'arte' | 'tecnologia' | 'exploracion' | 'filosofia' | 'matematicas'
  | 'medicina' | 'deporte' | 'economia' | 'fe';
/** Rol de combate de un célebre (cómo pelea a tu lado). */
export type RoleId = 'atacante' | 'tirador' | 'defensor' | 'apoyo';

/** Ficha de célebre de una unidad: tipo, rol, rareza (por su impacto histórico) y lo que dice. */
export interface CelebreInfo {
  area: AreaId;
  role: RoleId;
  rarity: Rarity;
  years: string;
  /** Antagonista histórico: nunca se recluta; su eco es una lección. */
  antagonist?: boolean;
  /** Frase o idea suya (resumida, no cita textual larga). */
  quote: string;
  /** Lo que dice su eco corrompido por la Entropía. */
  corrupt: string;
  /** Lo que dice al quedar libre (o la lección, si es antagonista). */
  freed: string;
  /** Bono que da al protagonista mientras te acompaña. */
  aura: Partial<Stats>;
  /** Entrada de la Enciclopedia si ya existe con otro id (lovelace, turing…). */
  codex?: string;
  /** Charlas del vínculo, una por nivel (si faltan, cuenta su vida con la biografía). */
  bond?: string[];
  /** Nombre del ataque combinado (si falta, el de su especial). */
  combo?: string;
}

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
  rarity?: Rarity;
  /** Reliquias: efectos al llevarla puesta (hasta RELIC_SLOTS a la vez). */
  perks?: RelicPerks;
  /** Precio en la tienda (si se vende). */
  price?: number;
}

/**
 * Efectos de reliquias y mejoras. Son genéricos (sirven en cualquier campo): la historia la pone cada reliquia.
 * Los porcentajes van como fracción (0,1 = +10 %).
 */
export interface RelicPerks {
  /** Probabilidad extra de crítico. */
  crit?: number;
  /** Parte del daño que haces que te cura. */
  lifesteal?: number;
  /** Parte del daño que recibes que se devuelve. */
  thorns?: number;
  /** Poder de una onda al esquivar. */
  dashNova?: number;
  /** Vida al vencer a un enemigo. */
  killHeal?: number;
  /** Daño extra contra jefes. */
  bossDmg?: number;
  /** Daño extra con poca vida (menos del 35 %). */
  lowHp?: number;
  /** Concentración que se recupera más rápido. */
  energy?: number;
  /** La Definitiva carga más rápido. */
  ult?: number;
  /** Más monedas y más EXP del botín. */
  coins?: number;
  xp?: number;
  /** Golpes que bloquea al entrar a cada zona. */
  shield?: number;
  /** Desgaste extra a las guardias (armaduras). */
  guardBreak?: number;
  /** El célebre que te acompaña pega más. */
  allyPower?: number;
  /** La Sintonía (ataque combinado) se llena más rápido. */
  sync?: number;
}

/** Mejora permanente que se compra en la tienda, por niveles. */
export interface UpgradeDef {
  id: string;
  name: string;
  description: string;
  /** Lo que suma cada nivel. */
  stats?: Partial<Stats>;
  perks?: RelicPerks;
  max: number;
  /** Precio del primer nivel; cada nivel cuesta `growth` veces el anterior. */
  cost: number;
  growth: number;
}

/** Una tienda: quién atiende, qué vende y si tiene mejoras. */
export interface ShopDef {
  id: string;
  name: string;
  /** Id de la unidad que atiende (para el retrato y el saludo). */
  keeper: string;
  greet: string;
  stock: { item: string; price?: number; if?: Condition }[];
  /** Ids de mejoras que ofrece. */
  upgrades?: string[];
}

// ----- Conocimiento (etapa 2) -----

/** Un concepto del saber. Se aprende jugando: da una habilidad y tiene su ficha en la Enciclopedia. */
export interface ConceptDef {
  id: string;
  field: FieldId;
  name: string;
  /** Tema del curso (agrupa en la Enciclopedia y en los retos): 'variables', 'bucles'… */
  topic: string;
  /** Explicación corta, en una o dos frases. */
  summary: string;
  /** Ejemplo (código o fórmula). */
  example?: string[];
  /** Habilidad que lo pone en juego. */
  ability?: string;
  /** QTE de concepto que imita esta idea (ui/qte.ts): pasos en orden, repetir, elegir una rama. */
  qte?: 'orden' | 'repetir' | 'elegir';
  /** Lenguaje del ejemplo (si falta, el del campo). Sus retos lo heredan. */
  lang?: CodeLang;
}

/**
 * Tipo de reto. Los cuatro primeros son preguntas; 'reparar' y 'pesca' son de los minijuegos (sirven en cualquier
 * campo: arreglar el paso equivocado de un procedimiento, una demostración o una frase; pescar afirmaciones falsas).
 */
export type ChallengeKind = 'opcion' | 'vf' | 'ordenar' | 'imprime' | 'reparar' | 'pesca' | 'terminal' | 'vista' | 'clase' | 'estructura' | 'automata' | 'planificador' | 'er' | 'sql' | 'capas' | 'trayectoria' | 'ecuacion' | 'pico' | 'circuito' | 'relojes' | 'lunas' | 'agua' | 'color' | 'herencia' | 'perspectiva' | 'quipu' | 'fresco' | 'seked' | 'tipos' | 'calendario' | 'tributo' | 'cultivo' | 'compas' | 'reparto' | 'verso' | 'acorde' | 'corte' | 'recua' | 'simetria' | 'navegacion' | 'astrolabio' | 'maquina' | 'aedo' | 'regla' | 'clinica' | 'dialogo';

/** Un reto (pregunta). */
export interface TerminalTask { goal: string; accept: string[]; out?: string[]; windows?: string; cwd?: string }

/** Lenguaje del código de un reto o concepto (resaltado y comprobación). */
export type CodeLang = 'cpp' | 'python' | 'java' | 'js' | 'html' | 'css' | 'bash' | 'sql' | 'texto';

export interface ChallengeDef {
  id: string;
  field: FieldId;
  /** Lenguaje del código (si falta, el del campo; y si el campo no dice, C++). */
  lang?: CodeLang;
  concept: string;
  kind: ChallengeKind;
  /** Dificultad: 1 fácil, 2 media, 3 difícil. */
  level: 1 | 2 | 3;
  prompt: string;
  /** Código que acompaña la pregunta (obligatorio en 'imprime'). */
  code?: string[];
  /** 'opcion' e 'imprime': las opciones; `answer` es el índice de la correcta. */
  options?: string[];
  /** 'opcion'/'imprime': índice; 'vf': verdadero o falso; 'ordenar': no se usa (el orden correcto es `steps`). */
  answer?: number | boolean;
  /** 'ordenar': los pasos en el orden correcto (se muestran mezclados). */
  steps?: string[];
  /** 'reparar': índice de la línea de `code` que tiene el error; `options` son arreglos posibles de esa línea. */
  bug?: number;
  /** 'pesca': índices de las líneas de `code` que tienen error, y por qué está mal cada una (mismo orden). */
  bugs?: number[];
  why?: string[];
  /**
   * 'terminal': misiones en orden; cada una se cumple escribiendo un comando de `accept` (un * vale por cualquier
   * texto, como el mensaje de un commit). `out` es lo que responde la terminal y `windows` el equivalente en Windows.
   */
  tasks?: TerminalTask[];
  /** 'terminal': carpeta donde empieza (se muestra en el prompt). */
  cwd?: string;
  /**
   * 'vista' (minijuego de vista previa): la página fija. El pedazo que se edita va donde está la marca
   * /*?*\/ (en css) o <!--?--> (en html). La meta es la página con `options[answer]`; se gana si lo escrito se ve
   * igual (se comparan los estilos calculados, así que cualquier forma equivalente vale). `start` es lo que trae el
   * editor al empezar.
   */
  page?: { html: string; css: string };
  start?: string;
  /**
   * 'clase' (minijuego armar la clase): el diagrama UML que hay que pasar a código. `code` es la clase completa y
   * `blanks` las líneas que se eligen (la correcta es la de `code`; `wrong`, las trampas). `why` explica cada hueco.
   */
  uml?: { name: string; parent?: string; iface?: string; abstract?: boolean; interface?: boolean; attrs: string[]; methods: string[] };
  blanks?: { line: number; wrong: string[] }[];
  /** Minijuego de estructuras: tipo, contenido inicial y operaciones (game/estructuras.ts). */
  ds?: DsDef;
  /** Minijuego de autómata: estados, flechas y palabras (game/estructuras.ts). */
  dfa?: DfaDef;
  /** Minijuego del planificador: algoritmo y procesos (game/modelos.ts). */
  cpu?: CpuDef;
  /** Minijuego entidad-relación: entidades y relaciones con su cardinalidad (game/modelos.ts). */
  er?: ErDef;
  /** Minijuego de consultas: tablas, la consulta y sus huecos (game/sql.ts). */
  sql?: SqlDef;
  /** Minijuego de las capas: las capas y las piezas que van en cada una (game/modelos.ts). */
  capas?: CapasDef;
  /** 'trayectoria' (Ciencia, física): el tiro de la manzana; ver game/fisica.ts. */
  tray?: TrayDef;
  /** 'ecuacion' (Ciencia, química): la reacción a balancear; ver game/quimica.ts. */
  ecu?: EcuDef;
  /** 'pico' (Ciencia, biología): la isla, sus pinzones y las generaciones; ver game/evolucion.ts. */
  pico?: PicoDef;
  /** 'circuito' (Ciencia, física): la cuadrícula de piezas y qué focos tienen que prender; ver game/circuito.ts. */
  circuito?: CircuitoDef;
  /** 'relojes' (Ciencia, relatividad): la velocidad del tren, el tiempo conocido y qué reloj se pregunta; ver game/relatividad.ts. */
  reloj?: RelojDef;
  /** 'lunas' (Ciencia, astronomía): las fases de las lunas de Júpiter, las noches anotadas y cuál se predice; ver game/lunas.ts. */
  lunas?: LunasDef;
  /** 'agua' (Ciencia, energía): la potencia que pide el pueblo y qué se fija (caudal o caída), con el agua del río; ver game/agua.ts. */
  agua?: AguaDef;
  /** 'color' (Arte): mezclar pinturas o elegir el complementario en la rueda de colores; ver game/color.ts. */
  color?: ColorDef;
  herencia?: HerenciaDef;
  perspectiva?: PerspectivaDef;
  /** 'quipu' (Historia): leer o anudar un número en una cuerda de nudos, o anudar la suma; ver game/quipu.ts. */
  quipu?: QuipuDef;
  /** 'fresco' (Arte): repartir una franja del fresco en jornadas antes de que se seque el yeso; ver game/fresco.ts. */
  fresco?: FrescoDef;
  /** 'seked' (Historia): la pendiente de una pirámide en palmos por codo, o su alto o su base; ver game/seked.ts. */
  seked?: SekedDef;
  /** 'tipos' (Historia): componer la forma de la imprenta al revés, como en un espejo, o leerla; ver game/tipos.ts. */
  tipos?: TiposDef;
  /** 'calendario' (Historia): el año de 365 días que se atrasa un día cada 4 años, o los días de varios años con bisiesto; ver game/calendario.ts. */
  calendario?: CalendarioDef;
  /** 'tributo' (Historia): leer, pagar o juntar números con los signos mexicas de base veinte; ver game/tributo.ts. */
  tributo?: TributoDef;
  /** 'cultivo' (Ciencia): microbios que se duplican; cuántos habrá, cuándo llegan o cuántos había; ver game/cultivo.ts. */
  cultivo?: CultivoDef;
  /** 'compas' (Arte): figuras que llenan compases; poner las barras, la figura que falta o cuántos compases; ver game/compas.ts. */
  compas?: CompasDef;
  /** 'reparto' (Arte): pocos actores para muchos papeles; qué papel dobla, cuántos actores o repartirlos sin choques; ver game/reparto.ts. */
  reparto?: RepartoDef;
  /** 'verso' (Arte): medir un verso, elegir la palabra que rima o el esquema de una estrofa; ver game/verso.ts. */
  verso?: VersoDef;
  /** 'acorde' (Arte): nombrar un intervalo, armar una tríada en el teclado o reconocer su tipo; ver game/acorde.ts. */
  acorde?: AcordeDef;
  /** 'corte' (Ciencia): las capas de un corte arqueológico; ordenarlas por edad, fecharlas o medir cuánto tiempo pasó; ver game/corte.ts. */
  corte?: CorteDef;
  /** 'recua' (Historia): cuántas mulas, cuántas jornadas o el camino más corto por el Camino Real; ver game/recua.ts. */
  recua?: RecuaDef;
  /** 'simetria' (Arte): completar el espejo, marcar los ejes o abrir el papel picado; ver game/simetria.ts. */
  simetria?: SimetriaDef;
  /** 'navegacion' (Historia): nudos y millas, rumbos y giros, y navegación por estima; ver game/navegacion.ts. */
  navegacion?: NavegacionDef;
  /** 'astrolabio' (Ciencia): altura y latitud, la medida de la Tierra y las cónicas; ver game/astrolabio.ts. */
  astrolabio?: AstrolabioDef;
  /** 'maquina' (Computación): tarjetas de operación sobre el Almacén, la que falta y los ciclos; ver game/maquina.ts. */
  maquina?: MaquinaDef;
  /** 'aedo' (Literatura): epítetos, el orden del relato y sus partes; ver game/aedo.ts. */
  aedo?: AedoDef;
  /** 'regla' (Matemáticas): ángulos y lados de figuras, el algoritmo de Euclides y las razones de una demostración; ver game/regla.ts. */
  regla?: ReglaDef;
  /** 'clinica' (Medicina): signos y síntomas, fiebres que vuelven, diagnóstico por descarte y prueba de un remedio; ver game/clinica.ts. */
  clinica?: ClinicaDef;
  /** 'dialogo' (Filosofía): el contraejemplo de una definición, frases que se contradicen y falacias; ver game/dialogo.ts. */
  dialogo?: DialogoDef;
  /** Por qué es así (se muestra siempre después de responder). */
  explain: string;
}

/** Personaje célebre de la historia del saber (maestro, recluta o jefe corrompido). */
export interface CelebrityDef {
  id: string;
  field: FieldId;
  name: string;
  /** «1815-1852». */
  years: string;
  /** «La primera programadora». */
  title: string;
  bio: string;
  /** Su ficha de combate, si aparece en el juego. */
  unit?: string;
}

/** Lugar histórico (la Casa de la Sabiduría, Bletchley Park…). */
export interface LandmarkDef {
  id: string;
  field: FieldId;
  name: string;
  /** «Bagdad, siglo IX». */
  where: string;
  text: string;
}

/** Clase del personaje (en doble sentido: de RPG y de POO). Las subclases heredan de `parent`. */
export interface ClassDef {
  id: string;
  name: string;
  parent?: string;
  description: string;
  bonus?: Partial<Stats>;
  abilities?: string[];
}

// ----- Guion: condiciones y acciones -----

export type Condition =
  | { flag: string }
  | { notFlag: string }
  | { hasItem: string; qty?: number }
  | { recruited: string }
  /** Enemigos de ese tipo vencidos (en total). */
  | { kills: string; min: number }
  /** Cuántos de esos flags están puestos (coleccionables). */
  | { flagsCount: string[]; min: number }
  | { all: Condition[] }
  | { any: Condition[] }
  | { not: Condition }
  /** Hora del día (campos con reloj): se cumple en esas franjas. */
  | { franja: Franja | Franja[] };

/** Franjas del día del reloj del juego (mundo vivo). */
export type Franja = 'manana' | 'mediodia' | 'tarde' | 'noche';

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
  | { zone: string; at?: [number, number] }
  /** Una ronda de retos fuera del combate (terminales, puertas, profesores). Se pasa con `pass` aciertos de `count`. */
  | { reto: { concepts?: string[]; topics?: string[]; count?: number; pass?: number; title?: string }; onPass?: Action[]; onFail?: Action[] }
  /** Desbloquea una entrada de la Enciclopedia: 'concepto:id', 'celebre:id', 'reliquia:id', 'lugar:id', 'bestia:id'. */
  | { codex: string }
  /** Recluta a un célebre (si ya lo tenías, sube una estrella). */
  | { celebre: string }
  /** Fichas de invocación (se ganan jugando, nunca con dinero). */
  | { fichas: number }
  /** Abre la invocación de célebres. */
  | { invocar: true }
  /** Abre una tienda (ShopDef). */
  | { tienda: string }
  /** Un minijuego (duelo de preguntas, reparar u ordenar, pesca de bugs). */
  | { minijuego: MinigameDef; onWin?: Action[]; onLose?: Action[] }
  /** Descansar: el reloj salta a la franja siguiente (y se recupera la vida). */
  | { descansar: true };

/**
 * Minijuegos (sirven en cualquier campo, salen del banco de retos):
 * - duelo: preguntas contra un rival que también responde (con su rapidez y su puntería); gana quien deja sin
 *   corazones al otro.
 * - reparar: encontrar la línea equivocada y elegir su arreglo, mezclado con «ordenar los pasos».
 * - pesca: pasan líneas flotando; se atrapan las que tienen error y se dejan ir las buenas.
 */
export type MinigameKind = 'duelo' | 'reparar' | 'pesca' | 'terminal' | 'vista' | 'clase' | 'estructura' | 'automata' | 'planificador' | 'er' | 'sql' | 'capas' | 'trayectoria' | 'ecuacion' | 'pico' | 'circuito' | 'relojes' | 'lunas' | 'agua' | 'color' | 'herencia' | 'perspectiva' | 'quipu' | 'fresco' | 'seked' | 'tipos' | 'calendario' | 'tributo' | 'cultivo' | 'compas' | 'reparto' | 'verso' | 'acorde' | 'corte' | 'recua' | 'simetria' | 'navegacion' | 'astrolabio' | 'maquina' | 'aedo' | 'regla' | 'clinica' | 'dialogo';
export interface MinigameDef {
  tipo: MinigameKind;
  /** Contra quién (unidad): pone cara y nombre al reto. */
  rival?: string;
  /** Duelo: 0..1, cuánto acierta y qué tan rápido responde el rival. */
  skill?: number;
  concepts?: string[];
  topics?: string[];
  /** Dificultad máxima de los retos (por defecto, la del nivel). */
  level?: 1 | 2 | 3;
  title?: string;
}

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
  /** Cofre. `hidden`: secreto (casi no se ve hasta acercarse); `flag`: se marca al abrirlo. */
  | { kind: 'chest'; id: string; x: number; z: number; items?: { id: string; qty?: number }[]; coins?: number; if?: Condition; hidden?: boolean; flag?: string }
  /** Grupo de enemigos que ronda por (x, z). Los comunes vuelven a aparecer al volver a la zona; los jefes, no. */
  | { kind: 'enemy'; id: string; x: number; z: number; group: string[]; level: number; boss?: boolean; if?: Condition; onWin?: Action[]; intro?: DialogueLine[]; spread?: number }
  | { kind: 'sign'; id: string; x: number; z: number; talks: Talk[]; model?: 'sign' | 'altar' | 'terminal' | 'tower' | 'pintura' | 'oculto' | 'espejo'; if?: Condition;
      /** Espejo de la Sala de los Ecos: el célebre que se ve adentro. */
      celebre?: string }
  /** Salida a otra zona: del mismo campo, o de `field` (los viajes del prólogo cruzan de campo). */
  | { kind: 'exit'; id: string; x: number; z: number; zone: string; field?: FieldId; to?: [number, number]; label: string; if?: Condition; lockedUnless?: Condition; locked?: string; look?: 'escalera';
      /** Color del portal (si falta, el del campo al que lleva). */
      color?: string }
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
  /** Césped cuidado (campus, jardines): casi sin piedritas, matas ni flores sueltas. */
  tidy?: boolean;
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
  /** Mundo con vida: gente que pasea por el mapa y suelta frases (de noche, en campos con reloj, no hay nadie). */
  wanderers?: { unit: string; lines: string[] }[];
  /** Música de la zona. */
  music?: 'archivo' | 'combate';
  /**
   * Eventos al entrar a la zona (examen sorpresa…): si se cumple `if` y sale la `chance`, se dicen las líneas y
   * corren las acciones. `daily`: como mucho una vez por día del reloj.
   */
  onEnter?: { id: string; if?: Condition; chance?: number; daily?: boolean; lines?: DialogueLine[]; actions?: Action[] }[];
  /** Construcciones hechas a mano (world/structures.ts): fachadas, capillas, graderías, escritorios… Van sobre casillas 'Z'. */
  structures?: StructureDef[];
  /** Techos de las construcciones (rectángulo de casillas). Desde arriba, se vuelven transparentes si entras. */
  roofs?: { x0: number; z0: number; x1: number; z1: number; color?: string; height?: number; flat?: boolean }[];
  /** Antorchas con luz que titila (casillas de piso). */
  torches?: [number, number][];
  /**
   * Piso alto de un edificio: este mapa es solo el piso (casillas 'o' y 'k', lo demás vacío) y debajo se ve `map`
   * entero, bajado `level` pisos. Los edificios de abajo se cortan a la altura del piso en que estás.
   */
  below?: { map: string; level: number };
}

/** Misión: pasos en orden, cada uno con su condición y lo que marca el indicador. */
export interface QuestDef {
  id: string;
  name: string;
  /** La principal se muestra primero y empieza sola. */
  main?: boolean;
  /** Empieza cuando se cumple (si falta, desde el principio). */
  startIf?: Condition;
  steps: { text: string; done: Condition; target?: string; zone?: string }[];
  reward?: Action[];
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
  /** El campo tiene reloj (mundo vivo): franjas del día, luz que cambia, gente que se mueve. */
  clock?: boolean;
  /** Lenguaje de su código (retos, conceptos). Por defecto, C++. */
  lang?: CodeLang;
  /** Campo de una tecnología: su espíritu (id de célebre-tecnología) sube de maestría con sus retos. */
  tech?: string;
  /** Campo con varias tecnologías (la Web): qué espíritu sube según el lenguaje del reto. */
  techByLang?: Partial<Record<CodeLang, string>>;
  units: UnitDef[];
  abilities: AbilityDef[];
  items: ItemDef[];
  /** Zonas del campo. La primera es la de entrada. */
  maps: MapDef[];
  concepts?: ConceptDef[];
  challenges?: ChallengeDef[];
  celebrities?: CelebrityDef[];
  landmarks?: LandmarkDef[];
  quests?: QuestDef[];
  /** Tiendas y mejoras permanentes que se compran en ellas. */
  shops?: ShopDef[];
  upgrades?: UpgradeDef[];
  /** Temas en orden (para la Enciclopedia y los retos). */
  topics?: { id: string; name: string }[];
}

// ----- Construcciones del mapa -----

/** Una construcción a mano en el mapa. `x,z` es la esquina noroeste; `w,d` su ancho y fondo en casillas. */
export interface StructureDef {
  kind: string;
  x: number;
  z: number;
  w?: number;
  d?: number;
  /** Giro en cuartos de vuelta (0..3). */
  rot?: number;
  color?: string;
  /** Pisos o altura, según la construcción. */
  h?: number;
  /** Altura de la base (si falta, la de la casilla de su esquina: así un mueble va sobre una tarima o un piso). */
  y?: number;
  /** Sus casillas no se caminan (muebles sobre piso caminable: mesas, pupitres, la mesa de ping pong). */
  solid?: boolean;
  /** Edificios con pisos: caja de la escalera [x, z, ancho, fondo] relativa a la esquina (sube hacia el norte). */
  stairs?: [number, number, number, number];
  /** Puertas en la planta baja [x, z] relativas a la esquina (en las fachadas no queda vidrio ahí). */
  doors?: [number, number][];
}

// ----- Universidad: malla y carreras -----

/** Un curso de la malla. Los de carrera tienen un ataque propio (el del profesor que lo dicta). */
export interface CourseDef {
  id: string;
  code: string;
  name: string;
  cycle: number;
  credits: number;
  area: 'carrera' | 'ciencias' | 'humanidades';
  elective?: boolean;
  prereq?: string[];
  signature?: { name: string; form: AttackForm; qte: QteKind; text: string };
}

/** Carrera = raza del protagonista: da rasgos de base. La especialización (clase) llega después. */
export interface CareerDef {
  id: string;
  name: string;
  /** Solo las carreras con contenido se pueden elegir. */
  available: boolean;
  color: string;
  trait: { name: string; text: string; bonus: Partial<Stats> };
  /** Uniforme por defecto del protagonista. */
  look?: Partial<ModelSpec>;
  /** Tipo del protagonista frente a los célebres. */
  area?: AreaId;
}
