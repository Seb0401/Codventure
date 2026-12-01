// Formas de ataque: cómo pega una habilidad (no qué enseña). Sirven para cualquier campo y deciden qué guardias rompe.
import type { AbilityDef, AttackForm, EnemyKind } from './types';

export function formOf(a: AbilityDef): AttackForm {
  if (a.shape === 'line') return 'rayo';
  if (a.shape === 'around') return 'onda';
  if (a.shape === 'area') return 'estallido';
  if ((a.hits ?? 1) > 1) return 'rafaga';
  if (a.shape === 'single' && a.range >= 2) return 'proyectil';
  return 'golpe';
}

export const FORMS: Record<AttackForm, { name: string; icon: string }> = {
  golpe: { name: 'golpe', icon: 'atk' },
  rafaga: { name: 'ráfaga', icon: 'triple' },
  proyectil: { name: 'proyectil', icon: 'proyectil' },
  estallido: { name: 'estallido', icon: 'estallido' },
  onda: { name: 'onda', icon: 'onda' },
  rayo: { name: 'rayo', icon: 'lanza' },
};

export const ENEMY_KINDS: Record<EnemyKind, { name: string; tip: string }> = {
  comun: { name: 'Común', tip: 'Sin trucos: esquiva su aviso y golpea.' },
  acorazado: { name: 'Acorazado', tip: 'Tiene guardia: usa la forma de ataque que la rompe.' },
  tirador: { name: 'Tirador', tip: 'Ataca de lejos: acércate rápido o responde con proyectiles.' },
  veloz: { name: 'Veloz', tip: 'Se mueve mucho: las ondas y estallidos lo alcanzan igual.' },
  invocador: { name: 'Invocador', tip: 'Llama a otros: derríbalo primero.' },
  jefe: { name: 'Jefe', tip: 'Fases, examen y ataques propios.' },
};
