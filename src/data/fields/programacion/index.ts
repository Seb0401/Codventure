// Campo de Programación. En la etapa 2 trae el conocimiento (conceptos, retos, célebres, lugares, reliquias);
// el campus de la ULS (primer día) vive en uls.ts y la malla de Software en malla.ts.
import type { CelebrityDef, FieldDef, ItemDef, LandmarkDef } from '../../types';
import { CONCEPTS, TOPICS } from './conceptos';
import { CHALLENGES } from './retos';
import { MINI_CHALLENGES } from './retos_minijuegos';
import { ULS, ULS_SHOPS } from './uls';
import { CURSO_ABILITIES, CURSO_CHALLENGES, CURSO_CONCEPTS, CURSO_MAPS, CURSO_QUESTS, CURSO_TOPICS, CURSO_UNITS } from './cursos';

const celebrities: CelebrityDef[] = [
  { id: 'lovelace', field: 'programacion', name: 'Ada Lovelace', years: '1815-1852', title: 'La primera programadora',
    bio: 'Matemática inglesa. En 1843 tradujo un artículo sobre la Máquina Analítica de Babbage y le agregó notas propias; en la Nota G describió un algoritmo para calcular los números de Bernoulli con la máquina. Intuyó que esas máquinas podrían trabajar con algo más que números, como la música.' },
  { id: 'babbage', field: 'programacion', name: 'Charles Babbage', years: '1791-1871', title: 'El padre de la computadora',
    bio: 'Matemático e inventor inglés. Diseñó la Máquina Diferencial y la Máquina Analítica, una computadora mecánica de propósito general con memoria, unidad de cálculo y tarjetas perforadas. Nunca llegó a construirla completa.' },
  { id: 'aljuarismi', field: 'programacion', name: 'Al-Juarismi', years: 'c. 780-850', title: 'El de los algoritmos',
    bio: 'Matemático persa de la Casa de la Sabiduría de Bagdad. Su libro sobre el cálculo con números indios llevó el sistema decimal a Europa, y otro libro suyo dio nombre al álgebra. «Algoritmo» viene de su nombre.' },
  { id: 'turing', field: 'programacion', name: 'Alan Turing', years: '1912-1954', title: 'El padre de la computación',
    bio: 'Matemático inglés. En 1936 describió la «máquina de Turing», un modelo de qué se puede calcular. En la Segunda Guerra Mundial ayudó a descifrar la máquina Enigma en Bletchley Park. También se preguntó si una máquina puede pensar.' },
  { id: 'hopper', field: 'programacion', name: 'Grace Hopper', years: '1906-1992', title: 'La almirante del código',
    bio: 'Matemática y oficial de la Marina de Estados Unidos. Creó uno de los primeros compiladores y empujó la idea de programar con palabras parecidas al inglés, que llevó al lenguaje COBOL. Popularizó la historia del primer «bug».' },
];

const landmarks: LandmarkDef[] = [
  { id: 'casa_sabiduria', field: 'programacion', name: 'Casa de la Sabiduría', where: 'Bagdad, siglo IX',
    text: 'Centro de estudio y traducción del califato abasí, donde se reunían sabios de muchas culturas. Ahí trabajó Al-Juarismi.' },
  { id: 'bletchley', field: 'programacion', name: 'Bletchley Park', where: 'Inglaterra, 1939-1945',
    text: 'Base secreta donde miles de personas descifraron los mensajes de la Alemania nazi. Ahí trabajó Turing y ahí funcionó Colossus, una de las primeras computadoras electrónicas.' },
  { id: 'alejandria', field: 'programacion', name: 'Biblioteca de Alejandría', where: 'Egipto, siglo III a. C.',
    text: 'La gran biblioteca del mundo antiguo, que quiso reunir todo el saber escrito. Inspira a El Archivo.' },
];

const items: ItemDef[] = [
  { id: 'pan_chicharron', name: 'Pan con chicharrón', field: 'programacion', kind: 'consumible', description: 'Con camote y salsa criolla. Recupera 45 de vida.', heal: 45, color: '#c87a3a', price: 22 },
  { id: 'queso_helado', name: 'Queso helado', field: 'programacion', kind: 'consumible', description: 'El postre de Arequipa (no lleva queso). Recupera toda la concentración y 15 de vida.', heal: 15, energy: 'full', color: '#f4ecd0', price: 30 },
  { id: 'nota_g', name: 'Nota G', field: 'programacion', kind: 'reliquia', rarity: 'historico', color: '#e8d8b0', bonus: { energy: 1 }, perks: { ult: 0.25 },
    description: 'La nota de Ada Lovelace con el primer programa publicado.',
    lore: 'En 1843, Lovelace publicó sus notas sobre la Máquina Analítica. La última, la Nota G, describe paso a paso cómo la máquina calcularía los números de Bernoulli: es considerado el primer programa publicado.' },
  { id: 'polilla', name: 'La polilla del Mark II', field: 'programacion', kind: 'reliquia', rarity: 'historico', color: '#a89878', perks: { crit: 0.08 },
    description: 'El «primer bug real», pegado en una bitácora.',
    lore: 'El 9 de septiembre de 1947, el equipo de la computadora Harvard Mark II encontró una polilla atrapada en un relé. La pegaron en la bitácora con la nota «primer caso real de bug encontrado». Grace Hopper hizo famosa la historia.' },
  { id: 'abaco', name: 'Ábaco', field: 'programacion', kind: 'reliquia', rarity: 'raro', color: '#c8a070', perks: { coins: 0.25 },
    description: 'Cuentas que se deslizan: la calculadora más antigua.',
    lore: 'Usado durante miles de años en Mesopotamia, Grecia, Roma y China para sumar y restar moviendo cuentas. Es memoria y cálculo en una sola herramienta.' },
];

export const PROGRAMACION: FieldDef = {
  id: 'programacion', name: 'Programación', subtitle: 'Fundamentos en la ULS', color: '#5ec8ff',
  ui: { accent: '#3ec88a', accent2: '#bff0d8', font: 'JetBrains Mono' },
  energyName: 'Concentración', coinName: 'Créditos', clock: true,
  units: [...ULS.units, ...CURSO_UNITS], abilities: [...ULS.abilities, ...CURSO_ABILITIES], items, maps: [...ULS.maps, ...CURSO_MAPS],
  quests: [...ULS.quests, ...CURSO_QUESTS], shops: ULS_SHOPS,
  concepts: [...CONCEPTS, ...CURSO_CONCEPTS], challenges: [...CHALLENGES, ...MINI_CHALLENGES, ...CURSO_CHALLENGES], celebrities, landmarks,
  topics: [...TOPICS, ...CURSO_TOPICS],
};
