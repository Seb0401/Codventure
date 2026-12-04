// Lógica de los minijuegos del planificador de procesos y del diagrama entidad-relación, sin interfaz (la usan el
// minijuego y el validador). Sirven fuera de la computación: atender pedidos en una cocina es planificar, y «un país
// tiene muchas ciudades» es una relación uno a muchos.

// ----- Planificador de procesos -----

export type CpuAlgo = 'fifo' | 'sjf' | 'rr';
export interface CpuProc { id: string; llega: number; dura: number }
export interface CpuDef { algo: CpuAlgo; quantum?: number; procs: CpuProc[] }

/** Una vez que la CPU queda libre: quiénes esperan (en orden de la cola), a quién elige el algoritmo y cuánto corre. */
export interface CpuStep { t: number; ready: string[]; pick: string; run: number }

export const ALGO_NAME: Record<CpuAlgo, string> = { fifo: 'FIFO (el primero que llegó)', sjf: 'SJF (el más corto primero)', rr: 'Round robin' };

/**
 * Corre el planificador. FIFO y SJF no expropian (el elegido corre hasta terminar); round robin corre un quantum y,
 * si le falta, vuelve al final de la cola (detrás de los que llegaron mientras corría). Empates: el que está antes en
 * la cola.
 */
export function schedule(d: CpuDef): { steps: CpuStep[]; finish: Record<string, number>; wait: Record<string, number>; avgWait: number } {
  const procs = [...d.procs].sort((a, b) => a.llega - b.llega);
  const left: Record<string, number> = Object.fromEntries(procs.map((p) => [p.id, p.dura]));
  const finish: Record<string, number> = {};
  const steps: CpuStep[] = [];
  const queue: string[] = [];
  let t = 0, next = 0;
  const arrive = () => { while (next < procs.length && procs[next].llega <= t) queue.push(procs[next++].id); };
  for (let guard = 0; Object.keys(finish).length < procs.length && guard < 1000; guard++) {
    arrive();
    if (!queue.length) { t = procs[next].llega; continue; }
    let pick = queue[0];
    if (d.algo === 'sjf') for (const id of queue) if (left[id] < left[pick]) pick = id;
    const run = d.algo === 'rr' ? Math.min(d.quantum ?? 2, left[pick]) : left[pick];
    steps.push({ t, ready: [...queue], pick, run });
    queue.splice(queue.indexOf(pick), 1);
    t += run;
    left[pick] -= run;
    arrive();
    if (left[pick] > 0) queue.push(pick);
    else finish[pick] = t;
  }
  const wait = Object.fromEntries(procs.map((p) => [p.id, finish[p.id] - p.llega - p.dura]));
  const avgWait = procs.reduce((s, p) => s + wait[p.id], 0) / procs.length;
  return { steps, finish, wait, avgWait };
}

/** Problemas de un reto del planificador (vacío si está bien). */
export function checkCpu(d: CpuDef): string[] {
  const errs: string[] = [];
  if (!['fifo', 'sjf', 'rr'].includes(d.algo)) errs.push(`algoritmo desconocido «${d.algo}»`);
  if (d.algo === 'rr' && !(d.quantum && d.quantum > 0)) errs.push('round robin necesita quantum');
  if (new Set(d.procs.map((p) => p.id)).size !== d.procs.length) errs.push('procesos con el mismo nombre');
  for (const p of d.procs) if (!(p.dura > 0) || p.llega < 0) errs.push(`el proceso ${p.id} tiene tiempos inválidos`);
  if (errs.length) return errs;
  const decisions = schedule(d).steps.filter((s) => s.ready.length > 1).length;
  if (decisions < 2) errs.push(`solo hay ${decisions} decisión con más de un proceso esperando (el jugador casi no elige)`);
  return errs;
}

// ----- Diagrama entidad-relación -----

export type Card = '1:1' | '1:N' | 'N:1' | 'N:M';
export const CARDS: { id: Card; name: string }[] = [
  { id: '1:1', name: 'Uno a uno' }, { id: '1:N', name: 'Uno a muchos' }, { id: 'N:1', name: 'Muchos a uno' }, { id: 'N:M', name: 'Muchos a muchos' },
];
/** Entidades (el primer atributo es la llave primaria) y relaciones «a verbo b» con su cardinalidad. */
export interface ErDef {
  entities: { name: string; attrs: string[] }[];
  rels: { a: string; b: string; verb: string; card: Card; why?: string }[];
}

/** Problemas de un reto entidad-relación (vacío si está bien). */
export function checkEr(d: ErDef): string[] {
  const errs: string[] = [];
  const names = new Set(d.entities.map((e) => e.name));
  if (names.size !== d.entities.length) errs.push('entidades repetidas');
  for (const e of d.entities) if (!e.attrs.length) errs.push(`la entidad ${e.name} no tiene atributos (falta su llave)`);
  if (!d.rels.length) errs.push('no hay relaciones');
  for (const r of d.rels) {
    if (!names.has(r.a) || !names.has(r.b)) errs.push(`la relación «${r.verb}» une entidades que no existen`);
    if (!CARDS.some((c) => c.id === r.card)) errs.push(`cardinalidad desconocida «${r.card}»`);
  }
  return errs;
}

// ----- Las capas -----

/**
 * Pilas de capas: la de arriba primero (aplicación… física; presentación… datos; corteza… núcleo). Cada pieza va en
 * una capa (por su índice); `why` explica la pieza. Sirve para cualquier campo que se piense en capas o niveles.
 */
export interface CapasDef { layers: string[]; items: { text: string; layer: number; why?: string }[] }

/** Problemas de un reto de capas (vacío si está bien). */
export function checkCapas(d: CapasDef): string[] {
  const errs: string[] = [];
  if (d.layers.length < 2 || d.layers.length > 7) errs.push('las capas tienen que ser entre 2 y 7');
  if (new Set(d.layers).size !== d.layers.length) errs.push('capas repetidas');
  if (d.items.length < 4) errs.push('hacen falta al menos 4 piezas');
  if (new Set(d.items.map((i) => i.text)).size !== d.items.length) errs.push('piezas repetidas');
  for (const it of d.items) if (!(it.layer >= 0 && it.layer < d.layers.length)) errs.push(`la pieza «${it.text}» va a una capa que no existe`);
  if (new Set(d.items.map((i) => i.layer)).size < 2) errs.push('todas las piezas van a la misma capa');
  return errs;
}
