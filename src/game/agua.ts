// Energía del agua (con Antúnez de Mayolo, Cañón del Pato, 1913). El agua que baja de los Andes trae energía: cuanta
// más agua pasa por segundo (el caudal) y desde más alto cae (la caída), más fuerte empuja la turbina. En números
// redondos, cada metro cúbico por segundo que cae un metro da unos 10 kilovatios (de verdad, 9,8, y un poco menos por
// lo que se pierde en la turbina). El jugador elige la caída, el caudal o los dos para dar justo la potencia que pide
// el pueblo, sin quitarle al río el agua que necesitan las chacras de abajo. Sirve para cualquier campo de ciencia
// (energía, multiplicar magnitudes); el escenario es de Ciencia.

/** Kilovatios por cada m³/s que cae un metro (redondeado: 1000 kg × 9,8 m/s² ≈ 10 kW). */
export const KW = 10;

/** Caudales que se pueden dejar pasar por la compuerta (m³/s). */
export const CAUDALES = Array.from({ length: 20 }, (_, i) => i + 1);

/** Caídas posibles: dónde se pone la casa de máquinas, más abajo del canal (m). */
export const CAIDAS = Array.from({ length: 40 }, (_, i) => (i + 1) * 10);

export interface AguaDef {
  /** Potencia que pide el pueblo (kW). */
  need: number;
  /** Caudal fijo (m³/s): entonces se elige la caída. */
  caudal?: number;
  /** Caída fija (m): entonces se elige el caudal. */
  caida?: number;
  /** Agua que trae el río en esta temporada (m³/s). Si falta, no hay límite aparte de la compuerta. */
  rio?: number;
  /** Agua que hay que dejar en el río para las chacras de abajo (m³/s). */
  deja?: number;
}

export const potencia = (caudal: number, caida: number) => KW * caudal * caida;

/** Qué elige el jugador: la caída, el caudal o los dos. */
export const modoOf = (d: AguaDef): 'caida' | 'caudal' | 'ambos' => d.caudal !== undefined ? 'caida' : d.caida !== undefined ? 'caudal' : 'ambos';

/** El caudal más grande que se puede usar sin dejar sin agua a las chacras. */
export const maxCaudal = (d: AguaDef) => Math.min(CAUDALES[CAUDALES.length - 1], d.rio !== undefined ? d.rio - (d.deja ?? 0) : Infinity);

/** ¿Esta elección sirve? Da justo la potencia y respeta el agua de las chacras. */
export const sirve = (d: AguaDef, caudal: number, caida: number) => potencia(caudal, caida) === d.need && caudal <= maxCaudal(d);

/** Todas las respuestas que sirven, como [caudal, caída]. */
export function soluciones(d: AguaDef): [number, number][] {
  const qs = d.caudal !== undefined ? [d.caudal] : CAUDALES;
  const hs = d.caida !== undefined ? [d.caida] : CAIDAS;
  return qs.flatMap((q) => hs.filter((hh) => sirve(d, q, hh)).map((hh) => [q, hh] as [number, number]));
}

/** Errores de un reto de agua: tiene solución dentro de lo que se puede elegir y no se resuelve sin pensar. */
export function checkAgua(d: AguaDef): string[] {
  const err: string[] = [];
  if (!(d.need > 0) || d.need % KW) err.push('la potencia tiene que ser positiva y múltiplo de 10');
  if (d.caudal !== undefined && d.caida !== undefined) err.push('si se fijan el caudal y la caída no queda nada que elegir');
  if (d.caudal !== undefined && !CAUDALES.includes(d.caudal)) err.push(`caudal ${d.caudal} fuera de la compuerta (1 a 20)`);
  if (d.caida !== undefined && !CAIDAS.includes(d.caida)) err.push(`caída ${d.caida} fuera de lo posible (10 a 400, de 10 en 10)`);
  if (d.caudal !== undefined && d.caudal > maxCaudal(d)) err.push('el caudal fijo deja sin agua a las chacras');
  if ((d.deja !== undefined) !== (d.rio !== undefined)) err.push('rio y deja van juntos');
  if (d.rio !== undefined && d.deja !== undefined && d.deja >= d.rio) err.push('el río no alcanza ni para las chacras');
  const sol = soluciones(d);
  if (!sol.length) err.push(`no hay forma de dar ${d.need} kW`);
  // En modo «ambos», el límite del río tiene que importar: alguna respuesta que daría la potencia queda prohibida
  if (modoOf(d) === 'ambos' && d.rio !== undefined) {
    const sinLimite = soluciones({ need: d.need }).length;
    if (sinLimite === sol.length) err.push('el límite del río no cambia nada: sácalo o ajústalo');
  }
  return err;
}
