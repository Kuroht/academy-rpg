import { describe, expect, it } from "vitest";
import {
  DANGER_MULTIPLIER,
  getMonsterPower,
  getPartyPower,
  getStudentCombatPower,
  isRaidVictory,
} from "./combat";
import { fixedRandom, makeFloor, makeStudent } from "./testHelpers";

describe("getStudentCombatPower", () => {
  it("is power + magic + half of mind and agility", () => {
    const student = { ...makeStudent("lina"), stats: { power: 4, magic: 6, mind: 8, agility: 2 } };
    expect(getStudentCombatPower(student)).toBe(15);
  });

  it("adds up a whole party", () => {
    expect(getPartyPower([makeStudent("a"), makeStudent("b", 5)])).toBe(45);
  });
});

describe("getMonsterPower", () => {
  it("applies the danger multiplier to the floor power", () => {
    expect(DANGER_MULTIPLIER).toEqual({ Easy: 0.7, Normal: 1, Hard: 1.5 });
    expect(getMonsterPower(makeFloor(2, "Easy"))).toBeCloseTo(7);
    expect(getMonsterPower(makeFloor(2, "Normal"))).toBe(10);
    expect(getMonsterPower(makeFloor(2, "Hard"))).toBe(15);
  });

  it("is zero for an empty floor", () => {
    expect(getMonsterPower(makeFloor(0, "Hard"))).toBe(0);
  });
});

describe("isRaidVictory", () => {
  it("wins when the lucky score reaches 1 (luck 1.0 at random 0.5)", () => {
    expect(isRaidVictory(10, 10, fixedRandom([0.5]))).toBe(true);
  });

  it("loses just below 1", () => {
    expect(isRaidVictory(10, 10, fixedRandom([0.49]))).toBe(false);
  });

  it("lets bad luck (x0.75) beat a slightly stronger party", () => {
    expect(isRaidVictory(12, 10, fixedRandom([0]))).toBe(false);
    expect(isRaidVictory(14, 10, fixedRandom([0]))).toBe(true);
  });
});
