// Física de los minijuegos de Ciencia. La trayectoria: un tiro parabólico (la manzana de Newton) con la gravedad de
// cada lugar. Sin rozamiento del aire, como en la escuela: x = v·cos(θ)·t, y = h + v·sen(θ)·t − g·t²/2.
// Exclusivo de Ciencia (física); el resto de campos no lo usa.

export interface TrayDef {
  /** Gravedad en m/s² (Tierra 9,8; Luna 1,6; Marte 3,7). */
  g: number;
  /** Dónde se lanza («la Tierra», «la Luna»…): se muestra. */
  where: string;
  /** Distancia hasta el centro de la canasta, en metros. */
  target: number;
  /** Ancho de la canasta (si falta, 1,2 m). */
  basket?: number;
  /** Un muro (o un árbol) en el camino: su distancia y su alto. */
  wall?: { x: number; h: number };
  /** Altura desde la que se lanza (si falta, 0). */
  height?: number;
  /** Variable fija, para cambiar solo una (el método científico): se fija el ángulo o la fuerza, con su valor. */
  fixed?: { angle: number } | { speed: number };
}

export const ANGLES = { min: 10, max: 80, step: 5 };
export const SPEEDS = { min: 4, max: 20, step: 1 };

export interface Shot {
  /** Puntos del camino (x, y), cada pocos centésimos de segundo. */
  path: [number, number][];
  /** Dónde cayó (o dónde chocó). */
  x: number;
  hit: boolean;
  /** Chocó con el muro. */
  blocked: boolean;
  /** Cuánto le faltó (negativo) o se pasó (positivo) del centro de la canasta. */
  off: number;
}

/** Tira la manzana con un ángulo (en grados) y una rapidez (m/s). */
export function shoot(d: TrayDef, angleDeg: number, speed: number): Shot {
  const a = (angleDeg * Math.PI) / 180, vx = speed * Math.cos(a), vy = speed * Math.sin(a), h0 = d.height ?? 0;
  const path: [number, number][] = [[0, h0]];
  const dt = 0.01;
  for (let t = dt; t < 30; t += dt) {
    const x = vx * t, y = h0 + vy * t - (d.g * t * t) / 2;
    // El muro: si el camino pasa por su x a menos altura, choca ahí
    if (d.wall && x >= d.wall.x && path[path.length - 1][0] < d.wall.x) {
      const tw = d.wall.x / vx, yw = h0 + vy * tw - (d.g * tw * tw) / 2;
      if (yw < d.wall.h) { path.push([d.wall.x, Math.max(0, yw)]); return { path, x: d.wall.x, hit: false, blocked: true, off: d.wall.x - d.target }; }
    }
    if (y <= 0) {
      // Dónde cruzó el suelo, exacto
      const t0 = (vy + Math.sqrt(vy * vy + 2 * d.g * h0)) / d.g, xl = vx * t0;
      path.push([xl, 0]);
      const half = (d.basket ?? 1.2) / 2;
      return { path, x: xl, hit: Math.abs(xl - d.target) <= half, blocked: false, off: xl - d.target };
    }
    if (Math.round(t / dt) % 3 === 0) path.push([x, y]);
  }
  return { path, x: 0, hit: false, blocked: false, off: -d.target };
}

/** Todos los ángulos y rapideces que se pueden elegir (respetando la variable fija). */
export function options(d: TrayDef): { angles: number[]; speeds: number[] } {
  const range = (r: { min: number; max: number; step: number }) => Array.from({ length: Math.floor((r.max - r.min) / r.step) + 1 }, (_, i) => r.min + i * r.step);
  return {
    angles: d.fixed && 'angle' in d.fixed ? [d.fixed.angle] : range(ANGLES),
    speeds: d.fixed && 'speed' in d.fixed ? [d.fixed.speed] : range(SPEEDS),
  };
}

/** Errores de un reto de trayectoria: tiene que poder acertarse, y no con cualquier tiro. */
export function checkTray(d: TrayDef): string[] {
  const err: string[] = [];
  if (!(d.g > 0)) err.push('la gravedad tiene que ser positiva');
  if (!(d.target > 1)) err.push('la canasta tiene que estar a más de 1 m');
  if (d.wall && !(d.wall.x > 0 && d.wall.x < d.target)) err.push('el muro tiene que estar entre el lanzamiento y la canasta');
  const { angles, speeds } = options(d);
  let hits = 0, total = 0;
  for (const a of angles) for (const s of speeds) { total++; if (shoot(d, a, s).hit) hits++; }
  if (!hits) err.push('ningún tiro llega a la canasta');
  else if (hits / total > 0.35) err.push(`demasiado fácil: ${hits} de ${total} tiros aciertan`);
  return err;
}
