// Tipos de daño y estados. Los tipos son pocos y abstractos para que sirvan en cualquier campo:
// la fuerza (física), la razón (lógica), la creatividad (ingenio) y lo que corrompe el saber (caos).
// Un campo nuevo puede sumar los suyos aquí si de verdad hacen falta.
import type { ElementId, StatusId } from './types';

export interface ElementInfo { name: string; color: string; text: string }

export const ELEMENTS: Record<ElementId, ElementInfo> = {
  fisico: { name: 'Físico', color: '#e8d8c0', text: 'Golpes y empujones: la fuerza de siempre.' },
  logica: { name: 'Lógica', color: '#5ec8ff', text: 'La razón ordenada: deducciones, algoritmos, demostraciones.' },
  ingenio: { name: 'Ingenio', color: '#ffd23d', text: 'Creatividad e intuición: la idea que nadie vio venir.' },
  caos: { name: 'Caos', color: '#c23cff', text: 'Lo que corrompe el saber: errores, paradojas, olvido.' },
};

export const elementInfo = (id: ElementId): ElementInfo => ELEMENTS[id] ?? { name: id, color: '#ffffff', text: '' };

export const STATUS_INFO: Record<StatusId, { name: string; color: string; text: string }> = {
  quemado: { name: 'Quemado', color: '#ff7a3d', text: 'Pierde vida al empezar su turno.' },
  aturdido: { name: 'Aturdido', color: '#f5f542', text: 'Pierde su próximo turno.' },
  potenciado: { name: 'Potenciado', color: '#ffb347', text: 'Más ataque.' },
  protegido: { name: 'Protegido', color: '#5ec8ff', text: 'Más defensa.' },
  regenerando: { name: 'Regenerando', color: '#6fdc8c', text: 'Recupera vida al empezar su turno.' },
  ralentizado: { name: 'Ralentizado', color: '#9ab0ff', text: 'Se mueve dos casillas menos.' },
  corroido: { name: 'Corroído', color: '#b6f03a', text: 'Menos defensa.' },
  confundido: { name: 'Confundido', color: '#c23cff', text: 'Puede golpear a un aliado o a nadie.' },
};
