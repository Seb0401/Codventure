// Símbolo de una habilidad según cómo pega: así la carta dice de un vistazo si es un proyectil, una onda, un rayo…
import type { AbilityDef } from '../data/types';
import { icon } from './icons';

export function glyphName(a: AbilityDef): string {
  if (a.icon) return a.icon;
  if (a.branch) return 'rama';
  if (a.kind === 'heal' || a.kind === 'buff') return 'hp';
  if (a.shape === 'line') return 'lanza';
  if (a.shape === 'around') return 'onda';
  if (a.shape === 'area') return 'estallido';
  if ((a.hits ?? 1) > 1) return 'triple';
  if (a.shape === 'single' && a.range >= 2) return 'proyectil';
  return 'atk';
}

export const glyph = (a: AbilityDef, size = 22) => icon(glyphName(a), { size });
