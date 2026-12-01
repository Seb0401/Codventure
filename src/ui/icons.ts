// Set de íconos propio (24x24). Trazo con relleno suave (dos tonos), geométricos para combinar con el vóxel.
// Uso: icon('fuego') devuelve un <span class="ico"> con el SVG inline; hereda color de currentColor.

const P: Record<string, string> = {
  // ----- Formas de ataque (las cartas muestran cómo pegan) -----
  proyectil: '<circle cx="16" cy="8" r="4"/><path d="M13 11 4 20M10.5 8.5 4 14M15.5 13.5 10 20"/>',
  estallido: '<path d="m12 2 2 6 6-3-3 6 5 2-6 2 3 6-6-3-1 6-2-6-6 3 3-6-6-2 6-2-3-6 6 3z"/>',
  onda: '<circle cx="12" cy="12" r="2.5"/><path d="M7.5 7.5a6.5 6.5 0 0 0 0 9M16.5 7.5a6.5 6.5 0 0 1 0 9M4.5 4.5a11 11 0 0 0 0 15M19.5 4.5a11 11 0 0 1 0 15"/>',
  lanza: '<path d="M4 20 16 8"/><path d="m13 5 7-1-1 7-3-3z"/><path d="m5 15 4 4"/>',
  triple: '<path d="M4 17 13 4M8 20 17 7M12 21 20 10"/>',
  rama: '<path d="M12 22v-8M12 14 6 7M12 14l6-7"/><path d="M3 8l3-1 1-3M21 8l-3-1-1-3"/>',
  interrogacion: '<path d="M8 8a4 4 0 1 1 6 3.5c-1.2.7-2 1.5-2 3V16"/><path d="M12 20h.01"/><path d="m18 3 1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>',
  pasos: '<path d="M4 18h4v-4h4v-4h4V6h4"/><path d="M5 21v-3M9 21v-7M13 21v-11M17 21V6"/>',
  teclas: '<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 11h1M10 11h1M14 11h1M18 11h1M7 14h10"/>',
  // ----- Elementos -----
  fisico: '<path d="M7 11V7.5a1.5 1.5 0 0 1 3 0V11M10 10V6a1.5 1.5 0 0 1 3 0v4M13 10V7a1.5 1.5 0 0 1 3 0v4M16 11V9a1.5 1.5 0 0 1 3 0v5c0 4-3 7-7 7h-1c-3 0-5-2-6-4l-1.5-3a1.5 1.5 0 0 1 2.6-1.5L7 15"/>',
  viento: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
  tierra: '<path d="M2 20 9 7l4 6 3-4 6 11z"/><path d="m9 7 2 5-2 3"/>',
  fuego: '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-6 1-9z"/><path d="M12 21a2.5 2.5 0 0 1-2.5-2.5c0-2 2.5-3.5 2.5-3.5s2.5 1.5 2.5 3.5A2.5 2.5 0 0 1 12 21z"/>',
  agua: '<path d="M12 2 6 12a6 6 0 1 0 12 0z"/><path d="M9 14a3 3 0 0 0 3 3"/>',
  natura: '<path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15z"/><path d="M5 19 13 11"/>',
  oscuridad: '<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z"/>',
  luz: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  hielo: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2M3.5 10.5 6.5 9l.5-3.5M17 18l.5-3.5 3-1.5M3.5 13.5l3 1.5.5 3.5M17 6l.5 3.5 3 1.5"/>',
  ki: '<circle cx="12" cy="12" r="4"/><path d="m12 2 1.5 4.5M12 2l-1.5 4.5M22 12l-4.5 1.5M22 12l-4.5-1.5M12 22l1.5-4.5M12 22l-1.5-4.5M2 12l4.5 1.5M2 12l4.5-1.5"/>',
  maldito: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><path d="M12 9a3 3 0 1 0 3 3"/><path d="M12 12h.01"/>',
  electrico: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  // Codventure: lógica (llaves), ingenio (bombilla), caos (fallo) y confusión
  logica: '<path d="M8 3H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1M16 3h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1"/><path d="M10 12h.01M14 12h.01"/>',
  ingenio: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  caos: '<path d="M4 4h6v6H4zM14 14h6v6h-6z"/><path d="m14 4 6 6M20 4l-6 6M4 14l6 6M10 14l-6 6"/>',
  confundido: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01"/>',
  // ----- Stats -----
  hp: '<path d="M12 21 3.5 12.5a5 5 0 0 1 7-7L12 7l1.5-1.5a5 5 0 0 1 7 7z"/>',
  atk: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6M16 16l4 4M19 21l2-2"/>',
  def: '<path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/><path d="M12 2v20M4 11h16"/>',
  mov: '<path d="M7 20a2 2 0 0 1-2-2c0-3 1-5 1-8a2 2 0 0 1 4 0c0 2-1 4-1 6a4 4 0 0 1-2 4zM17 14a2 2 0 0 1-2-2c0-3 1-5 1-8a2 2 0 0 1 4 0c0 2-1 4-1 6a4 4 0 0 1-2 4z"/>',
  spd: '<path d="M4 6h10M2 12h14M4 18h10"/><path d="m17 6 5 6-5 6"/>',
  energia: '<path d="m12 2 7 5-2 11-5 4-5-4-2-11z"/><path d="m12 2-1 8 1 12M5 7l6 3 8-3"/>',
  nivel: '<path d="m12 3 3 6 6 .9-4.5 4.3 1 6.3L12 17.5 6.5 20.5l1-6.3L3 9.9 9 9z"/>',
  xp: '<path d="M3 20h18M6 16l4-5 4 3 5-8"/><path d="M15 6h4v4"/>',
  // ----- Estados -----
  quemado: '<path d="M12 3c1 3.5 5 5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 1.5.8 2.5 1.6 2.5 0-2.5-.6-5 .9-7.5z"/>',
  envenenado: '<path d="M12 3a7 7 0 0 0-7 7c0 2.5 1.2 4 3 5v3h8v-3c1.8-1 3-2.5 3-5a7 7 0 0 0-7-7z"/><path d="M9.5 10.5h.01M14.5 10.5h.01M10 18v3M14 18v3"/>',
  corroido: '<path d="M12 3 4 6v5c0 4.5 3.4 8.3 8 10 4.6-1.7 8-5.5 8-10V6z"/><path d="M9 9c0 1.5 1 1.5 1 3s-1 1.5-1 3M14 8c0 1.5 1 1.5 1 3s-1 1.5-1 3"/>',
  invulnerable: '<path d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  aturdido: '<circle cx="12" cy="16" r="5"/><path d="m5 5 1 2 2 .5-2 .5-1 2-1-2-2-.5 2-.5zM12 1.5l1 2 2 .5-2 .5-1 2-1-2-2-.5 2-.5zM19 5l1 2 2 .5-2 .5-1 2-1-2-2-.5 2-.5z"/>',
  potenciado: '<path d="m12 3 8 8h-5v10H9V11H4z"/>',
  protegido: '<path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/>',
  transformado: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/><path d="M2 5l2 1M22 5l-2 1M2 19l2-1M22 19l-2-1"/>',
  regenerando: '<path d="M12 4v16M4 12h16"/><circle cx="12" cy="12" r="10"/>',
  ralentizado: '<path d="m12 21-8-8h5V3h6v10h5z"/>',
  // ----- Objetos -----
  consumible: '<path d="M9 2h6M10 2v5L5 15a4 4 0 0 0 3.5 6h7a4 4 0 0 0 3.5-6l-5-8V2"/><path d="M7 15h10"/>',
  equipo: '<path d="M6 3 3 7l2 2v11h14V9l2-2-3-4-4 2h-4z"/><path d="M10 5c0 1 1 2 2 2s2-1 2-2"/>',
  clave: '<circle cx="8" cy="15" r="5"/><path d="m11.5 11.5 9-9M17 6l3 3M14 9l2 2"/>',
  coleccionable: '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M12 21 8 9l4-6 4 6z"/>',
  cristal: '<path d="m12 2 6 6-6 14-6-14z"/><path d="M6 8h12M12 2v20"/>',
  // ----- UI -----
  grimorio: '<path d="M4 4a2 2 0 0 1 2-2h14v17H6a2 2 0 0 0-2 2z"/><path d="M4 21a2 2 0 0 0 2 2h14v-4"/><path d="m12 6 2.5 3.5L12 13 9.5 9.5z"/>',
  escuadron: '<circle cx="9" cy="7" r="3.5"/><path d="M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1"/><path d="M16 3.5a3.5 3.5 0 0 1 0 7M22 21v-1a6 6 0 0 0-4-5.6"/>',
  inventario: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M5 12h14"/>',
  mapa: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  cerrar: '<path d="M6 6l12 12M18 6 6 18"/>',
  atras: '<path d="M15 5 8 12l7 7"/>',
  esperar: '<path d="M6 2h12M6 22h12M7 2c0 5 5 6 5 10s-5 5-5 10M17 2c0 5-5 6-5 10s5 5 5 10"/>',
  fin: '<path d="M5 3v18l14-9z"/>',
  concentrar: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3"/>',
  objeto: '<path d="M9 2h6M10 2v5L5 15a4 4 0 0 0 3.5 6h7a4 4 0 0 0 3.5-6l-5-8V2"/>',
  deshacer: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-4"/>',
  portal: '<ellipse cx="12" cy="12" rx="6" ry="10"/><ellipse cx="12" cy="12" rx="2.5" ry="5.5"/>',
  hablar: '<path d="M4 4h16v12H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  cofre: '<path d="M3 10h18v10H3zM3 10a9 5 0 0 1 18 0"/><path d="M10 13h4v3h-4z"/>',
  candado: '<rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  combo: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/><path d="M9.5 17.5 21 6V3h-3L6.5 14.5M11 19l-6-6M8 16l-4 4M5 21l-2-2"/>',
  vinculo: '<path d="M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1 1"/><path d="M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1-1"/>',
  dado: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01"/>',
  molecula: '<circle cx="12" cy="12" r="2.5"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="12" cy="20.5" r="2"/><path d="M10 10.5 6.5 7.5M14 10.5l3.5-3M12 14.5V18.5"/>',
  esencia: '<path d="m12 2 7 10-7 10-7-10z"/><path d="M12 2v20M5 12h14"/><circle cx="12" cy="12" r="2.5"/>',
  usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a7 7 0 0 1 7-7h2a7 7 0 0 1 7 7v1"/>',
  sonido: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  silencio: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="m16 9 6 6M22 9l-6 6"/>',
  camara: '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>',
  corona: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/><path d="M5 19h14"/>',
  // ----- Casillas y tablero -----
  calavera: '<path d="M12 3a8 8 0 0 0-8 8c0 3 1.5 5 3.5 6v3h9v-3c2-1 3.5-3 3.5-6a8 8 0 0 0-8-8z"/><path d="M9 11.5a1.6 1.6 0 1 0 0 .01M15 11.5a1.6 1.6 0 1 0 0 .01M11 15.5h2M10 20v-2M14 20v-2"/>',
  adn: '<path d="M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9"/><path d="M8.5 6h7M9.5 9h5M9.5 15h5M8.5 18h7"/>',
  olas: '<path d="M2 8c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0M2 13c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0M2 18c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0"/>',
  espadas: '<path d="M4 3h3l9 9-3 3-9-9zM20 3h-3l-9 9 3 3 9-9z"/><path d="m5 19 3-3M19 19l-3-3M3 21l2-2M21 21l-2-2"/>',
  atp: '<path d="M7 7h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/><path d="M10 4h4v3h-4zM13 10l-3 4h4l-3 4"/>',
  volcan: '<path d="M2 21 8 10h2l1-2h2l1 2h2l6 11z"/><path d="M11 8 9 3M13 8l2-5M12 8V2M10 14l2 2 2-2"/>',
  meteoro: '<circle cx="15" cy="15" r="5"/><path d="M3 3l8 8M7 3l6 6M3 7l6 6M13.5 13.5h.01M16.5 16h.01"/>',
  geoda: '<path d="M12 2 20 7v10l-8 5-8-5V7z"/><path d="m12 7 4 3v4l-4 3-4-3v-4zM12 2v5M20 7l-4 3M4 7l4 3M12 22v-5M20 17l-4-3M4 17l4-3"/>',
  mercado: '<path d="M4 9h16l-1.5 11h-13z"/><path d="M8 9V7a4 4 0 0 1 8 0v2M9 13v3M15 13v3"/>',
  remolino: '<path d="M12 12a2 2 0 1 1 2-2c0 3-3 5-6 4s-4-5-1-8 9-2 10 3-2 9-7 10-9-2-9-6"/>',
  bandera: '<path d="M5 21V3M5 4h12l-2 4 2 4H5"/>',
  diario: '<path d="M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2z"/><path d="M5 19a2 2 0 0 1 2-2h12M13 3v7l2-1.5 2 1.5V3"/>',
  pelo: '<path d="M5 14c0-6 3-10 7-10s7 4 7 10"/><path d="M5 14c2-1 3-4 3-7M19 14c-2-1-3-4-3-7M12 4c-1 3-1 6 0 9"/><path d="M7 20l2-3M17 20l-2-3"/>',
  poder: '<circle cx="12" cy="12" r="9"/><path d="M13 5 8 13h4l-1 6 5-8h-4z"/>',
  tablon: '<path d="M4 4h16v11H4zM8 15v6M16 15v6"/><path d="M7 7h4v3H7zM13 7h4M13 10h3"/>',
};

export type IconName = keyof typeof P;

/** Íconos hechos de líneas: rellenarlos los ensuciaría, se quedan solo con trazo. */
const LINE_ONLY = new Set(['viento', 'hielo', 'spd', 'xp', 'atk', 'menu', 'cerrar', 'atras', 'esperar', 'deshacer', 'combo', 'vinculo', 'silencio', 'camara', 'adn', 'olas', 'remolino', 'mov', 'concentrar', 'fin']);

/** Primer trazo del ícono como relleno de fondo (el segundo tono). */
function fillLayer(body: string): string {
  const first = body.match(/^<(path|circle|rect)[^>]*\/>/)?.[0];
  return first ? first.replace(/^<(\w+)/, '<$1 fill="currentColor" fill-opacity="0.28" stroke="none"') : '';
}

export function iconSvg(name: string, size = 18): string {
  const body = P[name] ?? P.coleccionable;
  const fill = LINE_ONLY.has(name) ? '' : fillLayer(body);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${fill}${body}</svg>`;
}

export function icon(name: string, opts: { size?: number; color?: string; title?: string } = {}): HTMLSpanElement {
  const s = document.createElement('span');
  s.className = 'ico';
  s.innerHTML = iconSvg(name, opts.size ?? 18);
  if (opts.color) s.style.color = opts.color;
  if (opts.title) s.title = opts.title;
  return s;
}

export const hasIcon = (name: string) => name in P;
