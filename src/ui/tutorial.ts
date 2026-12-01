// Carteles de tutorial: cada mecánica nueva se presenta una sola vez, con un ícono, un título y dos líneas.
// Se marcan con el flag `tut:<id>` para no repetirse. El texto cambia si se juega con el dedo o con teclado y ratón.
import { h, mount } from './dom';
import { icon } from './icons';
import { isTouch } from '../engine/engine';
import { game } from '../game/state';

export interface Lesson { title: string; pc: string; touch?: string; icon: string; color?: string }

export const LESSONS: Record<string, Lesson> = {
  mover: { title: 'Moverse y pelear', icon: 'atk', color: '#e8c070',
    pc: 'WASD para moverte. Tu personaje mira al ratón: clic izquierdo ataca (mantenlo para seguir) y clic derecho (o Espacio) esquiva. Mientras esquivas, nada te toca.',
    touch: 'El joystick aparece donde apoyas el pulgar izquierdo. El botón grande ataca y el de al lado esquiva: mientras esquivas, nada te toca.' },
  avisos: { title: 'Los enemigos avisan', icon: 'calavera', color: '#ff5d6c',
    pc: 'Antes de pegar, un enemigo marca en rojo el suelo donde va a caer el golpe y le sale un «¡!». Cuando la marca se llena, pega: sal de ahí o esquiva justo a tiempo.' },
  cartas: { title: 'Tus cartas', icon: 'combo', color: '#5ec8ff',
    pc: 'Lo que aprendes se vuelve carta. Juégala con 1, 2 o 3 (sale hacia el ratón). Gasta energía (la barra azul) y ese hueco roba otra carta al rato.',
    touch: 'Lo que aprendes se vuelve carta. Tócala para jugarla. Gasta energía (la barra azul) y ese hueco roba otra carta al rato.' },
  qte: { title: 'Cartas especiales', icon: 'nivel', color: '#ffd23d',
    pc: 'Las cartas con ✦ lanzan un minijuego en cámara lenta. Si lo clavas, la carta pega hasta ×1,6; si fallas, sale normal. Nunca pierdes la carta.' },
  mazo: { title: 'Arma tu mazo', icon: 'grimorio', color: '#c89aff',
    pc: 'Ya tienes varias cartas. En el menú (Tab), pestaña «Mazo», eliges cuántas copias llevas de cada una. Tu mano saca de ahí.',
    touch: 'Ya tienes varias cartas. En el menú (☰), pestaña «Mazo», eliges cuántas copias llevas de cada una. Tu mano saca de ahí.' },
  definitiva: { title: 'La Definitiva', icon: 'poder', color: '#ffd23d',
    pc: 'Peleando se llena la estrella. Cuando brille, pulsa F: el juego se pausa, respondes un reto y, si aciertas, sale un golpe devastador alrededor tuyo.',
    touch: 'Peleando se llena la estrella. Cuando brille, tócala: el juego se pausa, respondes un reto y, si aciertas, sale un golpe devastador alrededor tuyo.' },
  examen: { title: 'Examen de jefe', icon: 'diario', color: '#c23cff',
    pc: 'Al cambiar de fase, el jefe se cubre con un escudo. Responde su pregunta para romperlo. Si fallas, te golpea y pregunta otra vez.' },
  escudo: { title: 'Escudos y debilidades', icon: 'def', color: '#8fd0ff',
    pc: 'Este enemigo tiene una guardia: casi no le haces daño hasta romperla. El símbolo sobre su cabeza dice qué tipo de ataque la rompe (onda, rayo, proyectil…). Rota, queda expuesto y recibe más daño.' },
  camara: { title: 'Primera persona', icon: 'camara', color: '#9fe8b0',
    pc: 'Haz clic para capturar el ratón: con él miras y apuntas. Clic izquierdo ataca y derecho esquiva. Esc suelta el ratón y V vuelve a la vista de arriba.',
    touch: 'Arrastra con el dedo derecho para mirar. Los ataques salen hacia el centro de la pantalla.' },
};

/** Muestra la lección si todavía no se vio. Devuelve cuando el jugador la cierra. */
export function teach(id: keyof typeof LESSONS): Promise<void> {
  const flag = `tut:${id}`;
  if (game.flag(flag)) return Promise.resolve();
  game.setFlag(flag);
  const l = LESSONS[id];
  return new Promise((resolve) => {
    const done = () => { window.removeEventListener('keydown', onKey, true); el.remove(); resolve(); };
    const onKey = (e: KeyboardEvent) => { e.stopPropagation(); if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); done(); } };
    const el = mount(h('div', { class: 'modal tut-modal' }, h('div', { class: 'tut-card', style: { '--c': l.color ?? '#e8c070' } },
      h('div', { class: 'tut-icon' }, icon(l.icon, { size: 44 })),
      h('div', { class: 'tut-new' }, '¡Nuevo!'),
      h('h3', null, l.title),
      h('p', null, isTouch() && l.touch ? l.touch : l.pc),
      h('button', { class: 'btn primary big', onclick: done }, '¡Entendido!'))));
    window.addEventListener('keydown', onKey, true);
  });
}
