// La terminal de los minijuegos: compara lo que se escribe con los comandos aceptados (sin DOM: se prueba en node).

/** Compara un comando escrito con uno aceptado: sin espacios de más, comillas simples o dobles, y * = cualquier texto. */
export function commandMatches(typed: string, accept: string): boolean {
  const norm = (s: string) => s.trim().replace(/\s+/g, ' ').replace(/'/g, '"').replace(/;$/, '');
  const t = norm(typed), a = norm(accept);
  if (!a.includes('*')) return t === a || t.toLowerCase() === a.toLowerCase();
  const esc = (p: string) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`^${a.split('*').map(esc).join('.+')}$`, 'i');
  return re.test(t);
}
