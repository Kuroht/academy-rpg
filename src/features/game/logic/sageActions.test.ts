import { describe, expect, it } from "vitest";
import { assignStudentToClass } from "./gameActions";
import { createNewGame } from "./gameState";
import type { GameState } from "./gameState";
import { setSageClassSubject } from "./sageActions";

// A game where the Sage teaches Fire and Lina already sits in his class.
function gameWithSageClass(): GameState {
  const start = setSageClassSubject(createNewGame(), "Fire");
  return assignStudentToClass(start, "student-lina", "sage");
}

describe("setSageClassSubject", () => {
  it("starts with no Sage class", () => {
    expect(createNewGame().sageClassSubject).toBeNull();
  });

  it("sets the subject", () => {
    expect(setSageClassSubject(createNewGame(), "Fire").sageClassSubject).toBe("Fire");
  });

  it("changes the subject and keeps the students", () => {
    const next = setSageClassSubject(gameWithSageClass(), "Water");
    expect(next.sageClassSubject).toBe("Water");
    expect(next.students[0].teacherId).toBe("sage");
  });

  it("clears the subject and moves his students to self-study", () => {
    const next = setSageClassSubject(gameWithSageClass(), null);
    expect(next.sageClassSubject).toBeNull();
    expect(next.students[0].teacherId).toBeNull();
    expect(next.students[1].teacherId).toBe("teacher-garrick");
  });

  it("returns the same state when nothing changes", () => {
    const game = createNewGame();
    expect(setSageClassSubject(game, null)).toBe(game);
  });
});

describe("assignStudentToClass with the Sage's class", () => {
  it("lets a student join while the Sage teaches", () => {
    expect(gameWithSageClass().students[0].teacherId).toBe("sage");
  });

  it("refuses while the Sage has no subject", () => {
    const game = createNewGame();
    expect(assignStudentToClass(game, "student-lina", "sage")).toBe(game);
  });

  it("refuses a 4th student (3 seats)", () => {
    const start = setSageClassSubject(createNewGame(), "Fire");
    const sageStudents = Array.from({ length: 3 }, (_, index) => ({
      ...start.students[0],
      id: `sage-${index}`,
      teacherId: "sage",
    }));
    const full = { ...start, students: [...start.students, ...sageStudents] };
    expect(assignStudentToClass(full, "student-lina", "sage")).toBe(full);
  });
});
