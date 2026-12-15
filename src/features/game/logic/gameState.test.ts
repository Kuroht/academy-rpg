import { describe, expect, it } from "vitest";
import { sendSageOnExpedition } from "./gameActions";
import { advanceDay, createNewGame } from "./gameState";
import type { GameState } from "./gameState";
import { planRaid } from "./raidActions";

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

describe("advanceDay with raids", () => {
  // Floor 1 with 6 kobolds (power 30). Lina has combat power 3 + 6 + 4.5 = 13.5, so she loses.
  const kobolds = Array.from({ length: 6 }, (_, index) => ({ id: `m-${index}`, speciesId: "kobold" }));
  const withMonsters = (game: GameState, danger: "Normal" | "Hard" = "Normal"): GameState => ({
    ...game,
    dungeon: { floors: [{ ...game.dungeon.floors[0], dangerLevel: danger, monsters: kobolds }] },
  });
  const strongLina = (game: GameState): GameState => ({
    ...game,
    students: game.students.map((student) =>
      student.id === "student-lina"
        ? { ...student, stats: { power: 40, magic: 40, mind: 40, agility: 40 } }
        : student,
    ),
  });
  // Luck 1.0 (0.5), then "unhurt" (0.99).
  const winningRandom = () => 0.5;

  it("heals one injury day per day", () => {
    const hurt = { ...createNewGame() };
    hurt.students = hurt.students.map((student) => ({ ...student, injuredDaysLeft: 2 }));
    expect(advanceDay(hurt).students.map((student) => student.injuredDaysLeft)).toEqual([1, 1]);
  });

  it("keeps injured and raiding students out of class", () => {
    const game = planRaid(withMonsters(createNewGame()), 1, ["student-lina"]);
    const hurtBram = {
      ...game,
      students: game.students.map((student) =>
        student.id === "student-bram" ? { ...student, injuredDaysLeft: 3 } : student,
      ),
    };
    const next = advanceDay(hurtBram, () => 0.99);
    const bram = next.students.find((student) => student.id === "student-bram");
    expect(bram?.stats).toEqual(hurtBram.students[1].stats);
    expect(next.lastDayReport.some((line) => line.includes("taught Combat"))).toBe(false);
  });

  it("adds raid gold, clears the plans and reports in order", () => {
    const game = planRaid(strongLina(withMonsters(createNewGame())), 1, ["student-lina"]);
    const next = advanceDay(game, winningRandom);
    // 1000 - 10 - 15 - 4 upkeep + 30 loot
    expect(next.resources.gold).toBe(1000 - 29 + 30);
    expect(next.plannedRaids).toEqual([]);
    const lines = next.lastDayReport;
    const raidIndex = lines.findIndex((line) => line.startsWith("Raid on floor 1"));
    expect(lines.findIndex((line) => line.includes("Paid"))).toBeLessThan(
      lines.findIndex((line) => line.includes("taught Combat")),
    );
    expect(lines.findIndex((line) => line.includes("taught Combat"))).toBeLessThan(raidIndex);
  });

  it("moves students who died to the fallen list", () => {
    const game = planRaid(withMonsters(createNewGame(), "Hard"), 1, ["student-lina"]);
    // Lina loses, is injured (0.1) and dies (0.1).
    const next = advanceDay(game, () => 0.1);
    expect(next.students.map((student) => student.id)).toEqual(["student-bram"]);
    expect(next.fallenStudents).toHaveLength(1);
    expect(next.fallenStudents[0]).toMatchObject({ diedOnDay: 1, floorNumber: 1 });
    expect(next.fallenStudents[0].student.id).toBe("student-lina");
  });

  it("skips a raid on a floor that no longer exists", () => {
    const game = { ...createNewGame(), plannedRaids: [{ floorNumber: 7, studentIds: ["student-lina"], hasTeleportGuard: false }] };
    const next = advanceDay(game);
    expect(next.lastDayReport).toContain("Raid on floor 7 was cancelled: the floor is gone.");
    expect(next.plannedRaids).toEqual([]);
  });
});
