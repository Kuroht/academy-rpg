import { describe, expect, it } from "vitest";
import { resolveRaid } from "./resolveRaid";
import { fixedRandom, makeFloor, makeStudent } from "./testHelpers";

// One student with combat power 30 against a floor of 6 kobolds (power 30 on Normal).
const lina = makeStudent("Lina");
const bram = makeStudent("Bram");
const raid = { floorNumber: 1, studentIds: ["Lina"], hasTeleportGuard: false };
const guardedRaid = { ...raid, hasTeleportGuard: true };
// Random order: luck, then injury roll. 0.6 = lucky win, 0.1 = unlucky loss, 0.99 = unhurt.
const win = 0.6;
const lose = 0.1;

describe("resolveRaid", () => {
  it("wins, earns gold equal to the monster power and trains the party", () => {
    const result = resolveRaid(raid, makeFloor(6), [lina, bram], fixedRandom([win, 0.99]));
    expect(result.goldEarned).toBe(30);
    expect(result.reportLines[0]).toBe("Raid on floor 1 (Cave, Normal): Victory! +30 gold, +1 fame.");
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
    expect(dead.reportLines).toContain("Lina fell on floor 1. (-3 fame)");

    const normal = resolveRaid(raid, makeFloor(6), [lina], fixedRandom([lose, 0.1, 0.1]));
    expect(normal.fallen).toEqual([]);
    expect(normal.updatedStudents[0].injuredDaysLeft).toBe(3);
  });

  it("rolls luck first, then injury per student in party order", () => {
    const party = { ...raid, studentIds: ["Lina", "Bram"] };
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

  it("teleports a guarded party out of a defeat: nobody hurt or dead, gains halved", () => {
    let randomCalls = 0;
    const countingRandom = () => {
      randomCalls += 1;
      return lose; // luck 0.1 = defeat; any injury roll would have hurt (0.1 < chance)
    };
    const result = resolveRaid(guardedRaid, makeFloor(6, "Hard"), [lina, bram], countingRandom);
    expect(randomCalls).toBe(1);
    expect(result.fallen).toEqual([]);
    expect(result.updatedStudents.map((student) => student.injuredDaysLeft)).toEqual([0, 0]);
    expect(result.goldEarned).toBe(0);
    expect(result.reportLines).toContain("The Sage's teleport pulled the party out unharmed.");
    // Hard floor monster power is 45: gain = 0.02 * 45 * 1.75 = 1.575, halved = 0.7875
    expect(result.updatedStudents[0].stats.magic).toBeCloseTo(10.7875);
  });

  it("does nothing special for a guarded victory", () => {
    const guarded = resolveRaid(guardedRaid, makeFloor(6), [lina], fixedRandom([win, 0.01]));
    const plain = resolveRaid(raid, makeFloor(6), [lina], fixedRandom([win, 0.01]));
    expect(guarded).toEqual(plain);
    expect(guarded.updatedStudents[0].injuredDaysLeft).toBe(3);
  });

  it("does not change the original students", () => {
    const before = JSON.stringify([lina, bram]);
    resolveRaid(raid, makeFloor(6, "Hard"), [lina, bram], fixedRandom([lose, 0.1, 0.1]));
    expect(JSON.stringify([lina, bram])).toBe(before);
  });
});

describe("resolveRaid fame", () => {
  it("gives 0 fame on Easy, 1 on Normal and 2 on Hard victories", () => {
    // Easy monster power is 21, so Lina (30) still wins with luck 1.0.
    const easy = resolveRaid(raid, makeFloor(6, "Easy"), [lina], fixedRandom([win, 0.99]));
    expect(easy.fameChange).toBe(0);
    expect(easy.reportLines[0]).toBe("Raid on floor 1 (Cave, Easy): Victory! +21 gold.");
    expect(resolveRaid(raid, makeFloor(6), [lina], fixedRandom([win, 0.99])).fameChange).toBe(1);
    const hard = resolveRaid(raid, makeFloor(4, "Hard"), [lina], fixedRandom([win, 0.99]));
    expect(hard.fameChange).toBe(2);
    expect(hard.reportLines[0]).toContain("+2 fame.");
  });

  it("gives no fame for a defeat and loses 3 per death", () => {
    expect(resolveRaid(raid, makeFloor(6), [lina], fixedRandom([lose, 0.99])).fameChange).toBe(0);
    const dead = resolveRaid(raid, makeFloor(6, "Hard"), [lina], fixedRandom([lose, 0.1, 0.1]));
    expect(dead.fameChange).toBe(-3);
  });

  it("changes no fame when Teleport Guard saves a defeated party", () => {
    const result = resolveRaid(guardedRaid, makeFloor(6, "Hard"), [lina], fixedRandom([lose]));
    expect(result.fameChange).toBe(0);
  });

  it("changes no fame for cancelled or empty raids", () => {
    expect(resolveRaid(raid, makeFloor(0), [lina], fixedRandom([])).fameChange).toBe(0);
    const hurt = { ...lina, injuredDaysLeft: 1 };
    expect(resolveRaid(raid, makeFloor(6), [hurt], fixedRandom([])).fameChange).toBe(0);
  });
});
