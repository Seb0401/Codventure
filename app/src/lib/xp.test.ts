import { describe, expect, it } from "vitest";
import {
  bossXp,
  missionXp,
  RANKS,
  rankForXp,
  rankProgress,
} from "./xp";

describe("rangos de gremio", () => {
  it("con 0 XP se es Novato", () => {
    expect(rankForXp(0).id).toBe("novato");
  });

  it("los umbrales son inclusivos", () => {
    expect(rankForXp(499).id).toBe("novato");
    expect(rankForXp(500).id).toBe("aprendiz");
    expect(rankForXp(20000).id).toBe("leyenda");
  });

  it("los rangos están ordenados por XP creciente", () => {
    for (let i = 1; i < RANKS.length; i++) {
      expect(RANKS[i].minXp).toBeGreaterThan(RANKS[i - 1].minXp);
    }
  });

  it("rankProgress reporta avance hacia el siguiente rango", () => {
    const p = rankProgress(1000); // Aprendiz (500) → Escudero (1500)
    expect(p.current.id).toBe("aprendiz");
    expect(p.next?.id).toBe("escudero");
    expect(p.remaining).toBe(500);
    expect(p.progress).toBeCloseTo(0.5);
  });

  it("en el rango máximo no hay siguiente", () => {
    const p = rankProgress(25000);
    expect(p.next).toBeUndefined();
    expect(p.progress).toBe(1);
    expect(p.remaining).toBe(0);
  });
});

describe("XP de misiones", () => {
  it("XP base por estrellas", () => {
    expect(missionXp(1, { hintsUsed: 0, firstTryAC: false })).toBe(10);
    expect(missionXp(2, { hintsUsed: 0, firstTryAC: false })).toBe(25);
    expect(missionXp(3, { hintsUsed: 0, firstTryAC: false })).toBe(50);
  });

  it("primer intento sin pistas multiplica ×1.5", () => {
    expect(missionXp(3, { hintsUsed: 0, firstTryAC: true })).toBe(75);
  });

  it("el bonus de primer intento se pierde si se usaron pistas", () => {
    // 50 × 0.8 = 40, sin el ×1.5
    expect(missionXp(3, { hintsUsed: 1, firstTryAC: true })).toBe(40);
  });

  it("cada pista resta 20 % con piso en ×0.4", () => {
    expect(missionXp(3, { hintsUsed: 2, firstTryAC: false })).toBe(30); // ×0.6
    expect(missionXp(3, { hintsUsed: 4, firstTryAC: false })).toBe(20); // piso ×0.4
    expect(missionXp(3, { hintsUsed: 10, firstTryAC: false })).toBe(20); // sigue en el piso
  });

  it("las misiones de contrato valen 40 XP base", () => {
    expect(missionXp(2, { hintsUsed: 0, firstTryAC: false }, true)).toBe(40);
    expect(missionXp(2, { hintsUsed: 0, firstTryAC: true }, true)).toBe(60);
  });
});

describe("XP de jefes", () => {
  it("XP base por tier", () => {
    expect(bossXp("bronze", { livesLost: 1, hintsUsed: 0 })).toBe(100);
    expect(bossXp("silver", { livesLost: 2, hintsUsed: 0 })).toBe(150);
    expect(bossXp("gold", { livesLost: 1, hintsUsed: 0 })).toBe(250);
  });

  it("'Sin un rasguño' multiplica ×1.5", () => {
    expect(bossXp("silver", { livesLost: 0, hintsUsed: 0 })).toBe(225);
  });

  it("las pistas penalizan también contra jefes", () => {
    expect(bossXp("bronze", { livesLost: 1, hintsUsed: 2 })).toBe(60);
    expect(bossXp("bronze", { livesLost: 0, hintsUsed: 1 })).toBe(120); // 100×0.8×1.5
  });
});
