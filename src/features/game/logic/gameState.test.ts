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

  it("starts with the first students and teacher", () => {
    const game = createNewGame();
    expect(game.students.map((student) => student.name)).toEqual(["Lina", "Bram"]);
    expect(game.teachers.map((teacher) => teacher.name)).toEqual(["Old Garrick"]);
  });

  it("gives each new game its own students and teachers", () => {
    const first = createNewGame();
    const second = createNewGame();
    expect(first.students).not.toBe(second.students);
    expect(first.students[0]).not.toBe(second.students[0]);
    expect(first.teachers).not.toBe(second.teachers);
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

  it("pays teacher salaries and student upkeep", () => {
    const start = createNewGame();
    const next = advanceDay(start);
    // Academy 10 + Garrick 15 + two students at 2 each.
    expect(next.resources.gold).toBe(start.resources.gold - 10 - 15 - 4);
    expect(next.lastDayReport).toContain("Paid 15 gold for teacher salaries.");
    expect(next.lastDayReport).toContain("Paid 4 gold for student food and lodging.");
  });

  it("carries students and teachers over to the next day", () => {
    const start = createNewGame();
    const next = advanceDay(start);
    expect(next.students).toEqual(start.students);
    expect(next.teachers).toEqual(start.teachers);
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
