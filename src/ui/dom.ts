type Child = Node | string | number | null | undefined | false | Child[];
type Props = Record<string, unknown> & { class?: string; style?: Partial<CSSStyleDeclaration> | Record<string, string> };

/** Mini helper para crear DOM sin framework. */
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Props | null = null, ...children: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (props) {
    for (const [k, v] of Object.entries(props)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') el.className = String(v);
      else if (k === 'style') {
        for (const [sk, sv] of Object.entries(v as Record<string, string>)) {
          if (sk.startsWith('--')) el.style.setProperty(sk, sv); else (el.style as unknown as Record<string, string>)[sk] = sv;
        }
      } else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v as EventListener);
      else if (v === true) el.setAttribute(k, '');
      else (el as unknown as Record<string, unknown>)[k] = v;
    }
  }
  append(el, children);
  return el;
}

function append(el: HTMLElement, children: Child[]) {
  for (const c of children) {
    if (c === null || c === undefined || c === false) continue;
    if (Array.isArray(c)) append(el, c);
    else el.append(c instanceof Node ? c : String(c));
  }
}

export const uiRoot = () => document.getElementById('ui')!;

export function mount(el: HTMLElement) { uiRoot().append(el); return el; }

export function clearUi() { uiRoot().replaceChildren(); }

let toastBox: HTMLElement | null = null;
export function toast(text: string, opts: { label?: string; color?: string; ms?: number } = {}) {
  if (!toastBox || !toastBox.isConnected) toastBox = mount(h('div', { class: 'toasts' }));
  const t = h('div', { class: 'toast panel', style: opts.color ? { '--c': opts.color } : undefined },
    opts.label ? h('span', { class: 'label' }, opts.label) : null, text);
  toastBox.append(t);
  setTimeout(() => { t.style.transition = 'opacity .4s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 400); }, opts.ms ?? 3200);
}

export function bar(value: number, max: number, cls = '') {
  return h('div', { class: `bar ${cls}` }, h('div', { style: { width: `${Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100))}%` } }));
}

export function initials(name: string) {
  return name.split(/[\s.-]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}

/**
 * El panel abierto ahora (para la ventana con pestañas, ui/hub.ts): cada panel avisa su `close` al abrirse y lo
 * borra al cerrarse, así la ventana puede cerrarlo al cambiar de pestaña.
 */
let activeClose: (() => void) | null = null;
export function panelOpened(close: () => void) { activeClose = close; }
export function panelClosed(close: () => void) { if (activeClose === close) activeClose = null; }
export function closeActivePanel() { const c = activeClose; activeClose = null; c?.(); }
