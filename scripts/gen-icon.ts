// Genera public/icon.svg (ícono de app y favicon) desde el emblema del logo.
// Uso: npm run gen-icon
import { writeFileSync } from 'node:fs';
import { emblemSvg } from '../src/ui/logo';

writeFileSync('public/icon.svg', emblemSvg(512, true));
console.log('public/icon.svg generado');
