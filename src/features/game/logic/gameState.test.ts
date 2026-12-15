import { describe, expect, it } from "vitest";
import { sendSageOnExpedition } from "./gameActions";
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

  it("starts with the Sage at home and no recruits", () => {
    const game = createNewGame();
    expect(game.expedition).toBeNull();
    expect(game.candidates).toEqual([]);
    expect(game.nextRecruitNumber).toBe(1);
  });

  it("gives each new game its own students and teachers", () => {
    const first = createNewGame();
    const second = createNewGame();
    expect(first.students).not.toBe(second.students);
    expect(first.students[0]).not.toBe(second.students[0]);
    expect(first.teachers).not.toBe(second.teachers);
  });

  it("starts with one empty floor and gives each game its own dungeon", () => {
    const first = createNewGame();
    const second = createNewGame();
    expect(first.dungeon.floors).toHaveLength(1);
    expect(first.nextMonsterNumber).toBe(1);
    expect(first.dungeon).not.toBe(second.dungeon);
    expect(first.dungeon.floors[0]).not.toBe(second.dungeon.floors[0]);
    expect(first.dungeon.floors[0].monsters).not.toBe(second.dungeon.floors[0].monsters);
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
    expect(next.students.map((student) => student.id)).toEqual(
      start.students.map((student) => student.id),
    );
    expect(next.teachers).toEqual(start.teachers);
  });

  it("grows student stats on a weekday and reports the class", () => {
    const start = createNewGame();
    const next = advanceDay(start);
    expect(next.students[0].stats.power).toBeGreaterThan(start.students[0].stats.power);
    expect(next.lastDayReport).toContain("Old Garrick taught Combat to 2 students.");
  });

  it("does not grow student stats on Restday (day 7)", () => {
    const restday = { ...createNewGame(), day: 7 };
    const next = advanceDay(restday);
    expect(next.students[0].stats).toEqual(restday.students[0].stats);
    expect(next.lastDayReport).toContain("Restday: no classes today.");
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

describe("advanceDay with an expedition", () => {
  // Always returns 0, which gives 2 student candidates at Ironhold or Tower.
  const lowRandom = () => 0.99;

  it("reports the trip while the Sage is still travelling", () => {
    const away = sendSageOnExpedition(createNewGame(), "ruined-tower-of-velm");
    const next = advanceDay(away, lowRandom);
    expect(next.expedition).toEqual({ locationId: "ruined-tower-of-velm", daysLeft: 2 });
    expect(next.lastDayReport).toContain(
      "The Sage is travelling to Ruined Tower of Velm (2 days left).",
    );
    expect(next.candidates).toEqual([]);
    expect(next.nextRecruitNumber).toBe(1);
  });

  it("brings back candidates and bumps the recruit number on return", () => {
    const away = sendSageOnExpedition(createNewGame(), "ashvale");
    const next = advanceDay(away, lowRandom);
    expect(next.expedition).toBeNull();
    expect(next.candidates).toHaveLength(3);
    expect(next.candidates[0].id).toBe("recruit-1");
    expect(next.nextRecruitNumber).toBe(4);
    expect(next.lastDayReport).toContain("The Sage returns from Ashvale with 3 possible recruits.");
  });

  it("keeps old candidates and continues the id numbers", () => {
    const first = advanceDay(sendSageOnExpedition(createNewGame(), "ashvale"), lowRandom);
    const second = advanceDay(sendSageOnExpedition(first, "ashvale"), lowRandom);
    expect(second.candidates).toHaveLength(6);
    expect(second.candidates[3].id).toBe("recruit-4");
  });

  it("adds no expedition lines when the Sage is at home", () => {
    const next = advanceDay(createNewGame(), lowRandom);
    expect(next.lastDayReport.some((line) => line.includes("Sage"))).toBe(false);
  });
});
