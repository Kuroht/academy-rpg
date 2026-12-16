import { describe, expect, it } from "vitest";
import { buildRoom } from "./academyActions";
import { createNewGame } from "./gameState";
import type { GameState } from "./gameState";

function withGold(state: GameState, gold: number): GameState {
  return { ...state, resources: { ...state.resources, gold } };
}

describe("buildRoom", () => {
  it("builds level 1, pays the cost and leaves the old state untouched", () => {
    const start = createNewGame();
    const next = buildRoom(start, "library");
    expect(next.academy.roomLevels.library).toBe(1);
    expect(next.resources.gold).toBe(start.resources.gold - 300);
    expect(start.academy.roomLevels.library).toBe(0);
  });

  it("charges more for each next level", () => {
    const first = buildRoom(withGold(createNewGame(), 5000), "library");
    const second = buildRoom(first, "library");
    expect(second.academy.roomLevels.library).toBe(2);
    expect(second.resources.gold).toBe(5000 - 300 - 600);
  });

  it("does nothing for an unknown room", () => {
    const start = createNewGame();
    expect(buildRoom(start, "moat")).toBe(start);
  });

  it("does nothing when there is not enough gold", () => {
    const poor = withGold(createNewGame(), 299);
    expect(buildRoom(poor, "library")).toBe(poor);
  });

  it("does nothing at the maximum level", () => {
    const maxed = {
      ...withGold(createNewGame(), 5000),
      academy: { roomLevels: { library: 3, infirmary: 0, dorms: 0 } },
    };
    expect(buildRoom(maxed, "library")).toBe(maxed);
  });

  it("works while the Sage is away", () => {
    const away = { ...createNewGame(), expedition: { locationId: "ashvale", daysLeft: 1 } };
    expect(buildRoom(away, "dorms").academy.roomLevels.dorms).toBe(1);
  });
});
