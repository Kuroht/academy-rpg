import { describe, expect, it } from "vitest";
import { assignStudentToClass } from "./gameActions";
import { advanceDay, createNewGame } from "./gameState";
import type { GameState } from "./gameState";
import { setSageClassSubject } from "./sageActions";

// Lina (talent A) attends the Sage's Fire class; Bram stays with Garrick.
function gameWithSageClass(): GameState {
  const taught = setSageClassSubject(createNewGame(), "Fire");
  return assignStudentToClass(taught, "student-lina", "sage");
}

// Lina's magic after one day if she studies alone: 0.02 x 1.75 = 0.035.
const SELF_STUDY_GAIN = 0.035;

describe("advanceDay with the Sage's class", () => {
  it("teaches at SSS speed and reports it", () => {
    const start = gameWithSageClass();
    const next = advanceDay(start);
    // SSS = x9, talent A = x1.75: 0.1 x 9 x 1.75 = 1.575 per Fire stat.
    expect(next.students[0].stats.magic).toBeCloseTo(start.students[0].stats.magic + 1.575);
    expect(next.lastDayReport).toContain("The Sage taught Fire to 1 student.");
  });

  it("does not pay the Sage a salary or list him as a teacher", () => {
    const start = gameWithSageClass();
    const next = advanceDay(start);
    expect(next.resources.gold).toBe(advanceDay(createNewGame()).resources.gold);
    expect(next.teachers).toEqual(start.teachers);
  });

  it("only needs mana for students who attend (not injured ones)", () => {
    const start = gameWithSageClass();
    // Bram joins the Sage's class but is injured, so only Lina attends: 100 mana is enough.
    const withBram = assignStudentToClass(start, "student-bram", "sage");
    const injuredBram = {
      ...withBram,
      students: withBram.students.map((student) =>
        student.id === "student-bram" ? { ...student, injuredDaysLeft: 3 } : student,
      ),
      resources: { ...withBram.resources, mana: 100 },
    };
    expect(advanceDay(injuredBram).lastDayReport).toContain("The Sage taught Fire to 1 student.");
  });

  it("teaches when mana is exactly enough", () => {
    const start = gameWithSageClass();
    const exact = { ...start, resources: { ...start.resources, mana: 100 } };
    expect(advanceDay(exact).lastDayReport).toContain("The Sage taught Fire to 1 student.");
  });

  it("falls back to self-study when not enough mana is left", () => {
    const start = gameWithSageClass();
    const poor = { ...start, resources: { ...start.resources, mana: 99 } };
    const next = advanceDay(poor);
    expect(next.students[0].stats.magic).toBeCloseTo(start.students[0].stats.magic + SELF_STUDY_GAIN);
    expect(next.lastDayReport).toContain(
      "The Sage didn't have enough mana left (needs 100), so his students studied alone.",
    );
  });

  it("falls back to self-study when the Sage is away", () => {
    const start = gameWithSageClass();
    const away = { ...start, expedition: { locationId: "ashvale", daysLeft: 2 } };
    const next = advanceDay(away);
    expect(next.students[0].stats.magic).toBeCloseTo(start.students[0].stats.magic + SELF_STUDY_GAIN);
    expect(next.lastDayReport).toContain("The Sage was away, so his students studied alone.");
  });

  it("does nothing extra on Restday", () => {
    const restday = { ...gameWithSageClass(), day: 7 };
    const next = advanceDay(restday);
    expect(next.students[0].stats).toEqual(restday.students[0].stats);
    expect(next.lastDayReport.filter((line) => line.includes("Sage"))).toEqual([]);
  });
});
