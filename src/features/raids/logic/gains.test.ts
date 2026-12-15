import { describe, expect, it } from "vitest";
import { applyRaidGains, THEME_STAT } from "./gains";
import { makeStudent } from "./testHelpers";

// Talent A = x1.75, monster power 10: victory gain = 0.02 * 10 * 1.75 = 0.35.
describe("applyRaidGains", () => {
  it("grows power, magic and agility on victory, but not mind", () => {
    const result = applyRaidGains(makeStudent("lina"), 10, "power", true);
    expect(result.stats.magic).toBeCloseTo(10.35);
    expect(result.stats.agility).toBeCloseTo(10.35);
    expect(result.stats.mind).toBeCloseTo(10);
  });

  it("halves the gain on defeat", () => {
    const result = applyRaidGains(makeStudent("lina"), 10, "power", false);
    expect(result.stats.magic).toBeCloseTo(10.175);
  });

  it("gives the theme stat 50% extra", () => {
    const result = applyRaidGains(makeStudent("lina"), 10, "power", true);
    expect(result.stats.power).toBeCloseTo(10.35 + 0.175);
  });

  it("trains mind with half a gain when the theme stat is mind", () => {
    const result = applyRaidGains(makeStudent("lina"), 10, THEME_STAT["Crystal Maze"], true);
    expect(result.stats.mind).toBeCloseTo(10.175);
  });

  it("gives talented students more", () => {
    const lowTalent = { ...makeStudent("low"), talentRank: "F" as const };
    const result = applyRaidGains(lowTalent, 10, "power", true);
    // Talent F = x0.5, so the gain is 0.1.
    expect(result.stats.magic).toBeCloseTo(10.1);
  });

  it("gives undead students 25% less", () => {
    const undead = { ...makeStudent("lina"), isUndead: true };
    const result = applyRaidGains(undead, 10, "power", true);
    expect(result.stats.magic).toBeCloseTo(10 + 0.35 * 0.75);
  });

  it("does not change the original student", () => {
    const original = makeStudent("lina");
    applyRaidGains(original, 10, "power", true);
    expect(original.stats.power).toBe(10);
  });

  it("maps every theme to a stat", () => {
    expect(THEME_STAT).toEqual({
      Cave: "power",
      "Fire Cave": "magic",
      "Flooded Crypt": "mind",
      "Crystal Maze": "mind",
      "Undead Tomb": "magic",
      "Forest Field": "agility",
    });
  });
});
