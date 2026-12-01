// Logo provisional de Codventure: un libro abierto del que suben cubos vóxel (el saber hecho bloques) y una chispa.

/** Cubos que salen del libro: x, y, lado y color (cara de arriba, izquierda y derecha). */
const CUBES: [number, number, number, [string, string, string]][] = [
  [64, 40, 13, ['#ffe9a0', '#e8b84a', '#b8893a']],
  [43, 26, 9, ['#bfe8ff', '#5ec8ff', '#2a8ab8']],
  [86, 22, 10, ['#e8c8ff', '#b07aff', '#7a3cc8']],
  [70, 12, 6, ['#c8f0c8', '#6fdc8c', '#3a9a5a']],
  [34, 46, 6, ['#ffd0c0', '#ff8a6a', '#c84a3a']],
];

/** Cubo isométrico centrado en (x, y). */
function cube(x: number, y: number, s: number, [top, left, right]: [string, string, string]) {
  const h = s * 0.5;
  return `<polygon points="${x},${y - h} ${x + s},${y} ${x},${y + h} ${x - s},${y}" fill="${top}"/>
    <polygon points="${x - s},${y} ${x},${y + h} ${x},${y + h + s} ${x - s},${y + s}" fill="${left}"/>
    <polygon points="${x + s},${y} ${x},${y + h} ${x},${y + h + s} ${x + s},${y + s}" fill="${right}"/>`;
}

/** Emblema en SVG. `bg` agrega el fondo redondeado (para ícono de app). */
export function emblemSvg(size = 128, bg = false): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 128 128" role="img" aria-label="Codventure">
  ${bg ? '<rect width="128" height="128" rx="28" fill="#1e1a14"/>' : ''}
  <circle cx="64" cy="58" r="44" fill="#e8b84a" opacity=".14"/>
  <!-- libro abierto -->
  <path d="M14 78 Q38 70 62 82 L62 112 Q38 100 14 108 Z" fill="#f4ead2" stroke="#6a4a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M114 78 Q90 70 66 82 L66 112 Q90 100 114 108 Z" fill="#e8dcc0" stroke="#6a4a2a" stroke-width="3" stroke-linejoin="round"/>
  <path d="M22 86 Q38 81 54 88M22 94 Q38 89 54 96M74 88 Q90 81 106 86M74 96 Q90 89 106 94" stroke="#b8a888" stroke-width="2" fill="none" stroke-linecap="round"/>
  ${CUBES.map(([x, y, s, c]) => cube(x, y, s, c)).join('')}
  <!-- chispa -->
  <path d="M100 52 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5z" fill="#fff6d0"/>
</svg>`;
}

/** Logotipo completo (emblema + CODVENTURE) como elemento HTML. */
export function logo(opts: { size?: number } = {}): HTMLElement {
  const el = document.createElement('div');
  el.className = 'logo-lockup';
  el.innerHTML = `<div class="logo-emblem">${emblemSvg(opts.size ?? 120)}</div>
    <div class="logo-type"><span class="lt-cod">COD</span><span class="lt-venture">VENTURE</span></div>`;
  return el;
}
