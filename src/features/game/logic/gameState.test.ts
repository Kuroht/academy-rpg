import { describe, expect, it } from "vitest";
import { advanceDay, createNewGame } from "./gameState";

describe("createNewGame", () => {
  it("starts on day 1 with full mana", () => {
    const game = createNewGame();
    expect(game.day).toBe(1);
    expect(game.resources.mana).toBe(game.resources.maxMana);
  });

  it("gives each new game its own resources object", () => {
    const first = createNewGame();
    const second = createNewGame();
    expect(first.resources).not.toBe(second.resources);
  });
});

describe("advanceDay", () => {
  it("moves to the next day", () => {
    const game = advanceDay(createNewGame());
    expect(game.day).toBe(2);
  });

  it("applies the daily economy", () => {
    const start = createNewGame();
    const next = advanceDay(start);
    expect(next.resources.gold).toBeLessThan(start.resources.gold);
  });

  it("replaces the report with what happened today", () => {
    const next = advanceDay(createNewGame());
    expect(next.lastDayReport.length).toBeGreaterThan(0);
    expect(next.lastDayReport[0]).toContain("upkeep");
  });

  it("does not change the previous state", () => {
    const start = createNewGame();
    advanceDay(start);
    expect(start.day).toBe(1);
  });
});
