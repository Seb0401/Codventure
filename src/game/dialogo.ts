// El diálogo (Filosofía, con Sócrates en Atenas, hacia 420 a. C.). Sócrates no daba respuestas: pedía una definición, la
// probaba con casos y mostraba que lo dicho antes chocaba con lo dicho después. Tres modos, y en todos se eligen una o
// más tarjetas de una lista:
// 'definicion': halla el contraejemplo. Cada caso dice si entra en la definición y si de verdad es lo que se define; el
//   que rompe la definición es aquel en que las dos cosas no coinciden (es demasiado angosta o demasiado ancha).
// 'contradiccion': halla las frases que no pueden ser todas ciertas a la vez (dos o tres).
// 'falacia': di qué falla en un argumento, o que no falla nada.
// Sirve en cualquier campo: el contraejemplo prueba una regla de matemáticas o un caso de prueba en programación, y las
// contradicciones y las falacias aparecen en noticias, debates y trabajos de Historia.

export type FalaciaId = 'persona' | 'paja' | 'mayoria' | 'dilema' | 'circular' | 'autoridad' | 'pendiente' | 'ninguna';

export interface DialogoDef {
  modo: 'definicion' | 'contradiccion' | 'falacia';
  /** Quién habla (se muestra arriba). */
  quien?: string;
  /** 'definicion' y 'falacia': la definición o el argumento. */
  tesis?: string;
  /** 'definicion': [caso, ¿entra en la definición?, ¿lo es de verdad?]. Justo uno no coincide. */
  casos?: [string, boolean, boolean][];
  /** 'contradiccion': lo que dijo, y los índices de las frases que chocan (2 o 3). */
  dichos?: string[];
  choque?: number[];
  /** 'falacia': las opciones que se muestran y la correcta. */
  opciones?: FalaciaId[];
  falacia?: FalaciaId;
}

export const FALACIAS: Record<FalaciaId, [string, string]> = {
  persona: ['Atacar a la persona', 'critica a quien lo dice, no lo que dice'],
  paja: ['El hombre de paja', 'cambia lo que dijo el otro por algo más fácil de atacar'],
  mayoria: ['Lo dicen todos', 'cree que es cierto porque muchos lo creen'],
  dilema: ['Falso dilema', 'muestra solo dos salidas cuando hay más'],
  circular: ['En círculo', 'se apoya en lo mismo que quiere probar'],
  autoridad: ['Un experto en otra cosa', 'confía en alguien famoso que no sabe del tema'],
  pendiente: ['La pendiente', 'de un paso chico salta a un desastre sin explicar cómo'],
  ninguna: ['No falla nada', 'la conclusión se apoya bien en lo que dice antes'],
};

/** Las tarjetas que se eligen y cuáles son las buenas. */
export function tarjetas(d: DialogoDef): { textos: string[]; buenas: number[] } {
  if (d.modo === 'definicion') return { textos: d.casos!.map((c) => c[0]), buenas: d.casos!.flatMap(([, a, b], i) => (a !== b ? [i] : [])) };
  if (d.modo === 'contradiccion') return { textos: d.dichos!, buenas: [...d.choque!].sort((a, b) => a - b) };
  return { textos: d.opciones!.map((o) => `${FALACIAS[o][0]}: ${FALACIAS[o][1]}`), buenas: [d.opciones!.indexOf(d.falacia!)] };
}

/** ¿Las elegidas son justo las buenas? */
export const acierta = (d: DialogoDef, elegidas: number[]) => { const b = tarjetas(d).buenas; return b.length === elegidas.length && b.every((i) => elegidas.includes(i)); };

export function checkDialogo(d: DialogoDef): string[] {
  const e: string[] = [];
  const largo = (s: string | undefined, w: string, max: number) => { if (!s?.trim()) e.push(`dialogo: falta ${w}`); else if (s.length > max) e.push(`dialogo: «${s.slice(0, 20)}…» es muy largo (máx. ${max})`); };
  if (d.quien) largo(d.quien, 'quien', 50);
  if (d.modo === 'definicion') {
    largo(d.tesis, 'la definición', 110);
    const c = d.casos ?? [];
    if (c.length < 3 || c.length > 5) e.push('dialogo definicion: de 3 a 5 casos');
    c.forEach((x) => largo(x[0], 'un caso', 75));
    const n = c.filter(([, a, b]) => a !== b).length;
    if (n !== 1) e.push(`dialogo definicion: tiene que haber un solo contraejemplo (hay ${n})`);
    if (!c.some(([, a, b]) => a && b)) e.push('dialogo definicion: algún caso tiene que cumplir la definición de verdad');
  } else if (d.modo === 'contradiccion') {
    const x = d.dichos ?? [], k = d.choque ?? [];
    if (x.length < 4 || x.length > 6) e.push('dialogo contradiccion: de 4 a 6 frases');
    x.forEach((t) => largo(t, 'una frase', 75));
    if (new Set(x).size !== x.length) e.push('dialogo contradiccion: frases repetidas');
    if (k.length < 2 || k.length > 3 || new Set(k).size !== k.length || k.some((i) => !Number.isInteger(i) || i < 0 || i >= x.length)) e.push('dialogo contradiccion: choque son 2 o 3 frases distintas de la lista');
    if (x.length - k.length < 2) e.push('dialogo contradiccion: deja al menos dos frases que no chocan');
  } else if (d.modo === 'falacia') {
    largo(d.tesis, 'el argumento', 200);
    const o = d.opciones ?? [];
    if (o.length < 3 || o.length > 5 || new Set(o).size !== o.length || o.some((x) => !(x in FALACIAS))) e.push('dialogo falacia: de 3 a 5 opciones conocidas y distintas');
    if (!d.falacia || !o.includes(d.falacia)) e.push('dialogo falacia: la correcta tiene que estar entre las opciones');
  } else e.push('dialogo: modo desconocido');
  return e;
}
