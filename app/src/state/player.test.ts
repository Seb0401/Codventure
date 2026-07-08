import { beforeEach, describe, expect, it } from "vitest";
import { silverDefeatedSet, usePlayerStore } from "./player";

const store = () => usePlayerStore.getState();

beforeEach(() => {
  store().resetSave();
});

describe("progreso de pasos y forja", () => {
  it("completar pasos es idempotente", () => {
    store().completeStep("1.3-arrays", "bronze", "motivacion");
    store().completeStep("1.3-arrays", "bronze", "motivacion");
    expect(store().progress["1.3-arrays"].bronze?.completedSteps).toEqual([
      "motivacion",
    ]);
  });

  it("las forjas se registran una sola vez", () => {
    store().recordForge("1.3-arrays", "bronze", "Vector dinámico");
    store().recordForge("1.3-arrays", "bronze", "Vector dinámico");
    expect(store().progress["1.3-arrays"].bronze?.forged).toEqual([
      "Vector dinámico",
    ]);
  });

  it("la XP de lección solo se otorga una vez por tier", () => {
    expect(store().awardLessonXp("1.3-arrays", "bronze", 30)).toBe(30);
    expect(store().awardLessonXp("1.3-arrays", "bronze", 30)).toBe(0);
    expect(store().xp).toBe(30);
  });
});

describe("misiones", () => {
  it("AC al primer intento sin pistas da bonus ×1.5", () => {
    const xp = store().recordMissionAC("1.3-arrays", "bronze", "m1", 3);
    expect(xp).toBe(75);
    expect(store().xp).toBe(75);
  });

  it("los fallos previos quitan el bonus de primer intento", () => {
    store().recordMissionFail("1.3-arrays", "bronze", "m1");
    const xp = store().recordMissionAC("1.3-arrays", "bronze", "m1", 3);
    expect(xp).toBe(50);
  });

  it("las pistas penalizan la XP", () => {
    store().recordHint("1.3-arrays", "bronze", "m1");
    store().recordHint("1.3-arrays", "bronze", "m1");
    const xp = store().recordMissionAC("1.3-arrays", "bronze", "m1", 3);
    expect(xp).toBe(30); // 50 × 0.6
  });

  it("repetir una misión ya resuelta no re-otorga XP", () => {
    store().recordMissionAC("1.3-arrays", "bronze", "m1", 2);
    const again = store().recordMissionAC("1.3-arrays", "bronze", "m1", 2);
    expect(again).toBe(0);
    expect(store().xp).toBe(Math.round(25 * 1.5));
  });
});

describe("jefes y desbloqueos", () => {
  it("derrotar un jefe sin perder vidas da 'Sin un rasguño'", () => {
    const xp = store().recordBossDefeat("1.3-arrays", "silver", {
      livesLost: 0,
      hintsUsed: 0,
    });
    expect(xp).toBe(225);
  });

  it("un jefe derrotado no vuelve a dar XP", () => {
    store().recordBossDefeat("1.3-arrays", "silver", { livesLost: 1, hintsUsed: 0 });
    const again = store().recordBossDefeat("1.3-arrays", "silver", {
      livesLost: 0,
      hintsUsed: 0,
    });
    expect(again).toBe(0);
    expect(store().xp).toBe(150);
  });

  it("silverDefeatedSet refleja solo jefes Plata derrotados", () => {
    store().recordBossDefeat("1.1-lenguaje", "silver", { livesLost: 1, hintsUsed: 0 });
    store().recordBossDefeat("1.2-complejidad", "bronze", { livesLost: 0, hintsUsed: 0 });
    const defeated = silverDefeatedSet(store().progress);
    expect(defeated.has("1.1-lenguaje")).toBe(true);
    expect(defeated.has("1.2-complejidad")).toBe(false);
  });
});

describe("logros", () => {
  it("un logro se otorga una sola vez, con su XP", () => {
    expect(store().unlockAchievement("primera-sangre", 20)).toBe(true);
    expect(store().unlockAchievement("primera-sangre", 20)).toBe(false);
    expect(store().xp).toBe(20);
    expect(store().achievements["primera-sangre"]).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });
});

describe("export / import de partida", () => {
  it("la partida sobrevive un roundtrip de export→reset→import", () => {
    store().recordMissionAC("1.3-arrays", "bronze", "m1", 3);
    store().unlockAchievement("primera-sangre", 20);
    store().setLanguage("py");
    const save = store().exportSave();

    store().resetSave();
    expect(store().xp).toBe(0);

    expect(store().importSave(save)).toBe(true);
    expect(store().xp).toBe(95);
    expect(store().settings.lang).toBe("py");
    expect(store().progress["1.3-arrays"].bronze?.missions["m1"].ac).toBe(true);
  });

  it("rechaza JSON corrupto o con forma inválida", () => {
    expect(store().importSave("{no es json")).toBe(false);
    expect(store().importSave('{"xp":"mucho"}')).toBe(false);
    expect(store().importSave('{"xp":-5,"progress":{},"achievements":{},"settings":{}}')).toBe(false);
    expect(store().xp).toBe(0);
  });
});
