// La perspectiva (Arte, con Leonardo en Florencia, 1503). En un dibujo con perspectiva, las líneas que en la realidad
// son paralelas y se alejan (los bordes de una calle, las baldosas del piso) se juntan en un punto de la línea del
// horizonte: el punto de fuga. Lo que está más lejos se dibuja más chico, y más cerca del horizonte. La luz, además,
// pinta: la sombra cae del lado contrario a la luz (claroscuro). El jugador encuentra el punto de fuga, dibuja del
// tamaño justo una figura lejana o elige hacia dónde cae la sombra. Sirve para cualquier campo de arte, diseño o
// geometría.

/** El lienzo es una cuadrícula de 12 × 8 casillas; x crece a la derecha e y hacia abajo. */
export const ANCHO = 12;
export const ALTO = 8;

/** Las ocho direcciones, empezando arriba y en sentido del reloj. */
export const DIRS = [
  { name: 'arriba', dx: 0, dy: -1 }, { name: 'arriba a la derecha', dx: 1, dy: -1 }, { name: 'la derecha', dx: 1, dy: 0 }, { name: 'abajo a la derecha', dx: 1, dy: 1 },
  { name: 'abajo', dx: 0, dy: 1 }, { name: 'abajo a la izquierda', dx: -1, dy: 1 }, { name: 'la izquierda', dx: -1, dy: 0 }, { name: 'arriba a la izquierda', dx: -1, dy: -1 },
] as const;

export interface PerspectivaDef {
  /**
   * 'fuga': marcar el punto donde se juntan las líneas; 'tamano': dar la altura de una figura lejana igual a una
   * cercana; 'sombra': elegir hacia dónde cae la sombra.
   */
  modo: 'fuga' | 'tamano' | 'sombra';
  /** 'fuga': el punto de fuga [x, y] y dónde empiezan las líneas que van hacia él (los bordes del dibujo). */
  fuga?: [number, number];
  lineas?: [number, number][];
  /** 'tamano': la fila del horizonte; la figura cercana (fila de los pies y altura) y la fila de los pies de la lejana. */
  horizonte?: number;
  cerca?: { y: number; h: number };
  lejos?: number;
  /** 'sombra': de qué dirección viene la luz (índice en DIRS). */
  luz?: number;
}

/** La altura que tiene que tener la figura lejana: crece igual que su distancia al horizonte. */
export const alturaLejos = (d: PerspectivaDef) => d.cerca!.h * (d.lejos! - d.horizonte!) / (d.cerca!.y - d.horizonte!);
/** Hacia dónde cae la sombra: al lado contrario de la luz. */
export const sombraDe = (luz: number) => (luz + 4) % 8;

/** Errores de un reto de perspectiva. */
export function checkPerspectiva(d: PerspectivaDef): string[] {
  const err: string[] = [];
  const dentro = ([x, y]: [number, number]) => Number.isInteger(x) && Number.isInteger(y) && x >= 0 && x <= ANCHO && y >= 0 && y <= ALTO;
  if (d.modo === 'fuga') {
    if (!d.fuga || !dentro(d.fuga)) err.push('punto de fuga fuera del lienzo');
    const l = d.lineas ?? [];
    if (l.length < 2) err.push('hacen falta al menos dos líneas');
    if (l.some((p) => !dentro(p))) err.push('una línea empieza fuera del lienzo');
    if (d.fuga && l.some(([x, y]) => x === d.fuga![0] && y === d.fuga![1])) err.push('una línea empieza en el punto de fuga');
    if (d.fuga && l.length >= 2) {
      // Que no estén todas sobre una misma recta: así el punto queda bien marcado
      const [fx, fy] = d.fuga;
      const ang = new Set(l.map(([x, y]) => Math.round(Math.atan2(y - fy, x - fx) * 100)));
      if (ang.size < 2) err.push('las líneas son la misma recta');
    }
  } else if (d.modo === 'tamano') {
    const { horizonte: H, cerca: c, lejos: L } = d;
    if (H === undefined || !c || L === undefined) err.push('faltan el horizonte o las figuras');
    else {
      if (!(H < L && L < c.y)) err.push('la figura lejana tiene que estar entre el horizonte y la cercana');
      if (c.y > ALTO || H < 0) err.push('fuera del lienzo');
      const h = alturaLejos(d);
      if (!Number.isInteger(h) || h < 1) err.push(`la altura lejana no es entera (${h})`);
      if (c.y - c.h < 0) err.push('la figura cercana se sale por arriba');
    }
  } else if (d.modo === 'sombra') {
    if (d.luz === undefined || !Number.isInteger(d.luz) || d.luz < 0 || d.luz > 7) err.push('luz fuera de las 8 direcciones');
  } else err.push(`modo ${d.modo} no existe`);
  return err;
}
