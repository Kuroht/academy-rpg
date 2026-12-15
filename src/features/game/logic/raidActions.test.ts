import { describe, expect, it } from "vitest";
import { cancelRaid, planRaid } from "./raidActions";
import { createNewGame } from "./gameState";
import type { GameState } from "./gameState";

// A game with floors 1 and 2, and a third student, so there is room to test the rules.
function makeGame(): GameState {
  const game = createNewGame();
  const thirdStudent = { ...game.students[0], id: "student-extra", name: "Extra" };
  return {
    ...game,
    students: [...game.students, thirdStudent],
    dungeon: { floors: [...game.dungeon.floors, { ...game.dungeon.floors[0], number: 2 }] },
  };
}

describe("planRaid", () => {
  it("adds a planned raid", () => {
    const next = planRaid(makeGame(), 1, ["student-lina", "student-bram"]);
    expect(next.plannedRaids).toEqual([
      { floorNumber: 1, studentIds: ["student-lina", "student-bram"], hasTeleportGuard: false },
    ]);
  });

  it("works while the Sage is away", () => {
    const away = { ...makeGame(), expedition: { locationId: "ashvale", daysLeft: 1 } };
    expect(planRaid(away, 1, ["student-lina"]).plannedRaids).toHaveLength(1);
  });

  it("refuses an empty party or more than 4 students", () => {
    const game = makeGame();
    expect(planRaid(game, 1, [])).toBe(game);
    const five = ["a", "b", "c", "d", "e"];
    expect(planRaid(game, 1, five)).toBe(game);
  });

  it("refuses the same student twice", () => {
    const game = makeGame();
    expect(planRaid(game, 1, ["student-lina", "student-lina"])).toBe(game);
  });

  it("refuses a floor that does not exist", () => {
    const game = makeGame();
    expect(planRaid(game, 9, ["student-lina"])).toBe(game);
  });

  it("refuses a second raid on the same floor", () => {
    const planned = planRaid(makeGame(), 1, ["student-lina"]);
    expect(planRaid(planned, 1, ["student-bram"])).toBe(planned);
  });

  it("refuses unknown, injured or already planned students", () => {
    const game = makeGame();
    expect(planRaid(game, 1, ["nobody"])).toBe(game);

    const injuredGame = {
      ...game,
      students: game.students.map((student) =>
        student.id === "student-lina" ? { ...student, injuredDaysLeft: 1 } : student,
      ),
    };
    expect(planRaid(injuredGame, 1, ["student-lina"])).toBe(injuredGame);

    const planned = planRaid(game, 1, ["student-lina"]);
    expect(planRaid(planned, 2, ["student-lina"])).toBe(planned);
  });
});

describe("cancelRaid", () => {
  it("removes the raid on that floor", () => {
    const planned = planRaid(makeGame(), 1, ["student-lina"]);
    expect(cancelRaid(planned, 1).plannedRaids).toEqual([]);
  });

  it("does nothing when no raid is planned there", () => {
    const game = makeGame();
    expect(cancelRaid(game, 1)).toBe(game);
  });
});
