import { describe, expect, it } from "vitest";
import { castHeal, castRaise, castRevive, castTeleportGuard } from "./spellActions";
import { createNewGame } from "./gameState";
import type { GameState } from "./gameState";

// A game with Lina injured, Bram fallen (his teacher is Garrick) and a raid planned on floor 1.
function makeGame(): GameState {
  const game = createNewGame();
  const [lina, bram] = game.students;
  return {
    ...game,
    students: [{ ...lina, injuredDaysLeft: 3 }],
    fallenStudents: [{ student: bram, diedOnDay: 2, floorNumber: 1 }],
    plannedRaids: [{ floorNumber: 1, studentIds: [lina.id], hasTeleportGuard: false }],
  };
}

const away = { locationId: "ashvale", daysLeft: 2 };

// Every spell must refuse when the Sage is away or short of mana.
const spellCalls = {
  heal: (game: GameState) => castHeal(game, "student-lina"),
  revive: (game: GameState) => castRevive(game, "student-bram"),
  raise: (game: GameState) => castRaise(game, "student-bram"),
  teleportGuard: (game: GameState) => castTeleportGuard(game, 1),
};

describe("every spell", () => {
  for (const [name, cast] of Object.entries(spellCalls)) {
    it(`${name} does nothing while the Sage is away`, () => {
      const game = { ...makeGame(), expedition: away };
      expect(cast(game)).toBe(game);
    });

    it(`${name} does nothing without enough mana`, () => {
      const game = makeGame();
      const poor = { ...game, resources: { ...game.resources, mana: 10 } };
      expect(cast(poor)).toBe(poor);
    });
  }
});

describe("castHeal", () => {
  it("fully heals the student and costs 150 mana", () => {
    const next = castHeal(makeGame(), "student-lina");
    expect(next.students[0].injuredDaysLeft).toBe(0);
    expect(next.resources.mana).toBe(1000 - 150);
  });

  it("refuses a healthy or missing student", () => {
    const game = makeGame();
    const healthy = { ...game, students: [{ ...game.students[0], injuredDaysLeft: 0 }] };
    expect(castHeal(healthy, "student-lina")).toBe(healthy);
    expect(castHeal(game, "nobody")).toBe(game);
  });
});

describe("castRevive", () => {
  it("returns the student healthy, removes them from the fallen and costs 1000 mana", () => {
    const next = castRevive(makeGame(), "student-bram");
    expect(next.fallenStudents).toEqual([]);
    expect(next.students.map((student) => student.id)).toEqual(["student-lina", "student-bram"]);
    const bram = next.students[1];
    expect(bram.injuredDaysLeft).toBe(0);
    expect(bram.isUndead).toBe(false);
    expect(bram.teacherId).toBe("teacher-garrick");
    expect(next.resources.mana).toBe(0);
  });

  it("clears the teacher when the teacher is gone", () => {
    const game = { ...makeGame(), teachers: [] };
    expect(castRevive(game, "student-bram").students[1].teacherId).toBeNull();
  });

  it("sends the student to self-study when their old class is full", () => {
    const game = makeGame();
    const lina = game.students[0];
    // Fill Garrick's class with five students while Bram was gone.
    const fullClass = [1, 2, 3, 4, 5].map((number) => ({
      ...lina,
      id: `student-${number}`,
      teacherId: "teacher-garrick",
    }));
    const next = castRevive({ ...game, students: fullClass }, "student-bram");
    expect(next.students[5].teacherId).toBeNull();
  });

  it("refuses someone who is not fallen", () => {
    const game = makeGame();
    expect(castRevive(game, "student-lina")).toBe(game);
  });
});

describe("castRaise", () => {
  it("returns the student as undead, costs 200 mana and 5 fame", () => {
    const next = castRaise(makeGame(), "student-bram");
    expect(next.students[1].isUndead).toBe(true);
    expect(next.fallenStudents).toEqual([]);
    expect(next.resources.mana).toBe(800);
    expect(next.resources.fame).toBe(5);
  });

  it("never lets fame go below 0", () => {
    const game = makeGame();
    const lowFame = { ...game, resources: { ...game.resources, fame: 3 } };
    expect(castRaise(lowFame, "student-bram").resources.fame).toBe(0);
  });

  it("allows raising someone who is already undead", () => {
    const game = makeGame();
    const undeadFallen = [{ ...game.fallenStudents[0], student: { ...game.fallenStudents[0].student, isUndead: true } }];
    const next = castRaise({ ...game, fallenStudents: undeadFallen }, "student-bram");
    expect(next.students[1].isUndead).toBe(true);
  });

  it("refuses someone who is not fallen", () => {
    const game = makeGame();
    expect(castRaise(game, "nobody")).toBe(game);
  });
});

describe("castTeleportGuard", () => {
  it("guards the raid and costs 300 mana", () => {
    const next = castTeleportGuard(makeGame(), 1);
    expect(next.plannedRaids[0].hasTeleportGuard).toBe(true);
    expect(next.resources.mana).toBe(700);
  });

  it("refuses a floor with no raid, or a raid that is already guarded", () => {
    const game = makeGame();
    expect(castTeleportGuard(game, 5)).toBe(game);
    const guarded = castTeleportGuard(game, 1);
    expect(castTeleportGuard(guarded, 1)).toBe(guarded);
  });
});

describe("reviving into the Sage's class", () => {
  it("returns to the Sage's class only if it has a seat", () => {
    const base = makeGame();
    const fallenInSage = { ...base.fallenStudents[0].student, teacherId: "sage" };
    const withSage = {
      ...base,
      sageClassSubject: "Fire" as const,
      fallenStudents: [{ ...base.fallenStudents[0], student: fallenInSage }],
    };
    expect(castRevive(withSage, "student-bram").students[1].teacherId).toBe("sage");

    const crowd = Array.from({ length: 3 }, (_, index) => ({
      ...base.students[0],
      id: `sage-${index}`,
      teacherId: "sage",
    }));
    const full = { ...withSage, students: [...withSage.students, ...crowd] };
    const next = castRevive(full, "student-bram");
    expect(next.students[next.students.length - 1].teacherId).toBeNull();
  });
});
