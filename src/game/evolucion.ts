// Biología de los minijuegos de Ciencia. El pico justo (con Darwin): en una isla viven pinzones con picos distintos y
// cada pico sirve para una comida. Cambia la comida de la isla (una sequía, una lluvia) y el jugador elige qué pinzones
// sobreviven esta generación. Los que tienen el pico justo comen, tienen crías y se multiplican; los demás pasan
// hambre y quedan menos. Generación tras generación, la población cambia: eso es la selección natural.
// Exclusivo de Ciencia (biología); el resto de campos no lo usa.

export type Beak = 'grueso' | 'mediano' | 'fino' | 'largo';
export type Food = 'semillas_duras' | 'semillas_chicas' | 'insectos' | 'flores_cactus';

export const BEAKS: Record<Beak, { name: string; eats: Food; text: string }> = {
  grueso: { name: 'Pico grueso', eats: 'semillas_duras', text: 'Fuerte como un cascanueces: rompe semillas duras.' },
  mediano: { name: 'Pico mediano', eats: 'semillas_chicas', text: 'Junta semillas chicas del suelo, rápido.' },
  fino: { name: 'Pico fino', eats: 'insectos', text: 'Delgado como una pinza: atrapa insectos.' },
  largo: { name: 'Pico largo', eats: 'flores_cactus', text: 'Llega al fondo de las flores del cactus.' },
};

export const FOODS: Record<Food, { name: string; color: string }> = {
  semillas_duras: { name: 'Semillas duras', color: '#8a5a32' },
  semillas_chicas: { name: 'Semillas chicas', color: '#e8c870' },
  insectos: { name: 'Insectos', color: '#3a8a3a' },
  flores_cactus: { name: 'Flores de cactus', color: '#ffd23d' },
};

export const BEAK_ORDER: Beak[] = ['grueso', 'mediano', 'fino', 'largo'];
/** Tope de pinzones de un tipo (la isla no da para más). */
export const MAX_POP = 16;

export interface PicoDef {
  /** Isla donde pasa («Floreana»…): se muestra. */
  isla: string;
  /** Cuántos pinzones de cada pico hay al empezar. */
  start: Partial<Record<Beak, number>>;
  /** Generaciones: la comida que hay y lo que pasó en la isla. */
  gens: { food: Food[]; text: string }[];
}

export type Pop = Partial<Record<Beak, number>>;

/** Los picos que sirven para la comida que hay. */
export const fits = (food: Food[]) => BEAK_ORDER.filter((b) => food.includes(BEAKS[b].eats));
/** Los picos que hay en la isla (con al menos un pinzón). */
export const present = (pop: Pop) => BEAK_ORDER.filter((b) => (pop[b] ?? 0) > 0);
/** Los que sobreviven esta generación (la respuesta correcta). */
export const survivors = (pop: Pop, food: Food[]) => present(pop).filter((b) => fits(food).includes(b));

/** La generación siguiente: los del pico justo se duplican; los demás quedan en la mitad. */
export function nextGen(pop: Pop, food: Food[]): Pop {
  const ok = fits(food), out: Pop = {};
  for (const b of present(pop)) out[b] = ok.includes(b) ? Math.min(MAX_POP, pop[b]! * 2) : Math.floor(pop[b]! / 2);
  return out;
}

/** Errores de un reto del pico: en cada generación tiene que sobrevivir alguien, y no todos. */
export function checkPico(d: PicoDef): string[] {
  const err: string[] = [];
  if (!d.gens.length) return ['sin generaciones'];
  if (present(d.start).length < 2) err.push('hacen falta al menos dos tipos de pico al empezar');
  let pop = d.start;
  d.gens.forEach((g, i) => {
    if (!g.food.length) err.push(`la generación ${i + 1} no tiene comida`);
    const s = survivors(pop, g.food);
    if (!s.length) err.push(`en la generación ${i + 1} no sobrevive nadie`);
    else if (s.length === present(pop).length) err.push(`en la generación ${i + 1} sobreviven todos (no hay nada que elegir)`);
    pop = nextGen(pop, g.food);
  });
  return err;
}
