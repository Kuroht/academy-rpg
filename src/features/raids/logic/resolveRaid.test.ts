import { describe, expect, it } from "vitest";
import { resolveRaid } from "./resolveRaid";
import { fixedRandom, makeFloor, makeStudent } from "./testHelpers";

// One student with combat power 30 against a floor of 6 kobolds (power 30 on Normal).
const lina = makeStudent("Lina");
const bram = makeStudent("Bram");
const raid = { floorNumber: 1, studentIds: ["Lina"] };
// Random order: luck, then injury roll. 0.6 = lucky win, 0.1 = unlucky loss, 0.99 = unhurt.
const win = 0.6;
const lose = 0.1;

describe("resolveRaid", () => {
  it("wins, earns gold equal to the monster power and trains the party", () => {
    const result = resolveRaid(raid, makeFloor(6), [lina, bram], fixedRandom([win, 0.99]));
    expect(result.goldEarned).toBe(30);
    expect(result.reportLines[0]).toBe("Raid on floor 1 (Cave, Normal): Victory! +30 gold.");
    expect(result.updatedStudents[0].stats.magic).toBeGreaterThan(10);
    expect(result.updatedStudents[1]).toBe(bram);
  });

  it("loses with no gold and half the gains", () => {
    const result = resolveRaid(raid, makeFloor(6), [lina], fixedRandom([lose, 0.99]));
    expect(result.goldEarned).toBe(0);
    expect(result.reportLines[0]).toBe("Raid on floor 1 (Cave, Normal): Defeat.");
    // gain = 0.02 * 30 * 1.75 = 1.05, halved = 0.525
    expect(result.updatedStudents[0].stats.magic).toBeCloseTo(10.525);
  });

  it("reports an empty floor with no gains, gold or random numbers", () => {
    const result = resolveRaid(raid, makeFloor(0), [lina], () => {
      throw new Error("random must not be used");
    });
    expect(result.reportLines).toEqual(["Raid on floor 1: the floor was empty."]);
    expect(result.goldEarned).toBe(0);
    expect(result.updatedStudents).toEqual([lina]);
  });

  it("injures a student and reports the days", () => {
    const result = resolveRaid(raid, makeFloor(6, "Hard"), [lina], fixedRandom([1, 0.1]));
    expect(result.updatedStudents[0].injuredDaysLeft).toBe(5);
    expect(result.reportLines).toContain("Lina was injured (5 days).");
  });

  it("kills only on a Hard defeat", () => {
    const hard = makeFloor(6, "Hard");
    const dead = resolveRaid(raid, hard, [lina, bram], fixedRandom([lose, 0.1, 0.1]));
    expect(dead.fallen.map((student) => student.id)).toEqual(["Lina"]);
    expect(dead.updatedStudents.map((student) => student.id)).toEqual(["Bram"]);
    expect(dead.reportLines).toContain("Lina fell on floor 1.");

    const normal = resolveRaid(raid, makeFloor(6), [lina], fixedRandom([lose, 0.1, 0.1]));
    expect(normal.fallen).toEqual([]);
    expect(normal.updatedStudents[0].injuredDaysLeft).toBe(3);
  });

  it("rolls luck first, then injury per student in party order", () => {
    const party = { floorNumber: 1, studentIds: ["Lina", "Bram"] };
    // luck win, Lina unhurt (0.99), Bram injured (0.01).
    const result = resolveRaid(party, makeFloor(12), [lina, bram], fixedRandom([win, 0.99, 0.01]));
    expect(result.updatedStudents[0].injuredDaysLeft).toBe(0);
    expect(result.updatedStudents[1].injuredDaysLeft).toBe(3);
  });

  it("skips injured members and does nothing without a party", () => {
    const hurt = { ...lina, injuredDaysLeft: 2 };
    const result = resolveRaid(raid, makeFloor(6), [hurt], fixedRandom([win]));
    expect(result.goldEarned).toBe(0);
    expect(result.updatedStudents).toEqual([hurt]);
    expect(result.reportLines[0]).toContain("cancelled");
  });

  it("does not change the original students", () => {
    const before = JSON.stringify([lina, bram]);
    resolveRaid(raid, makeFloor(6, "Hard"), [lina, bram], fixedRandom([lose, 0.1, 0.1]));
    expect(JSON.stringify([lina, bram])).toBe(before);
  });
});
