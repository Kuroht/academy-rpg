import { describe, expect, it } from "vitest";
import {
  BASE_STUDENT_BEDS,
  getClassLearningBonus,
  getDormsBlockedReason,
  getHealDaysPerDay,
  getNextLevelCost,
  getRoomLevel,
  getRoomUpkeepTotal,
  getStudentBedCount,
  MAX_ROOM_LEVEL,
  ROOMS,
  STARTING_ACADEMY,
} from "./rooms";
import type { Academy } from "../types";

function withLevels(library: number, infirmary: number, dorms: number): Academy {
  return { roomLevels: { library, infirmary, dorms } };
}

describe("rooms data", () => {
  it("lists the three rooms with their base costs", () => {
    expect(ROOMS.map((room) => [room.id, room.baseCost])).toEqual([
      ["library", 300],
      ["infirmary", 250],
      ["dorms", 200],
    ]);
  });
});

describe("getRoomLevel and getNextLevelCost", () => {
  it("starts at level 0 and costs base cost x next level", () => {
    expect(getRoomLevel(STARTING_ACADEMY, "library")).toBe(0);
    expect(getNextLevelCost(withLevels(0, 0, 0), "library")).toBe(300);
    expect(getNextLevelCost(withLevels(1, 0, 0), "library")).toBe(600);
    expect(getNextLevelCost(withLevels(2, 0, 0), "library")).toBe(900);
    expect(getNextLevelCost(withLevels(0, 1, 0), "infirmary")).toBe(500);
    expect(getNextLevelCost(withLevels(0, 0, 2), "dorms")).toBe(600);
  });

  it("returns null at the maximum level", () => {
    expect(MAX_ROOM_LEVEL).toBe(3);
    expect(getNextLevelCost(withLevels(3, 0, 0), "library")).toBeNull();
  });
});

describe("getRoomUpkeepTotal", () => {
  it("costs 3 gold per built level, over all rooms", () => {
    expect(getRoomUpkeepTotal(withLevels(0, 0, 0))).toBe(0);
    expect(getRoomUpkeepTotal(withLevels(1, 2, 3))).toBe(18);
  });
});

describe("room effects", () => {
  it("library: +25% learning per level", () => {
    expect(getClassLearningBonus(withLevels(0, 3, 3))).toBe(1);
    expect(getClassLearningBonus(withLevels(2, 0, 0))).toBe(1.5);
    expect(getClassLearningBonus(withLevels(3, 0, 0))).toBe(1.75);
  });

  it("infirmary: 1 extra healing day per level", () => {
    expect(getHealDaysPerDay(withLevels(0, 0, 0))).toBe(1);
    expect(getHealDaysPerDay(withLevels(0, 3, 0))).toBe(4);
  });

  it("dorms: 6 beds plus 4 per level", () => {
    expect(getStudentBedCount(withLevels(0, 0, 0))).toBe(BASE_STUDENT_BEDS);
    expect(getStudentBedCount(withLevels(0, 0, 2))).toBe(14);
  });
});

describe("getDormsBlockedReason", () => {
  it("is null while a bed is free and explains when full", () => {
    expect(getDormsBlockedReason(5, STARTING_ACADEMY)).toBeNull();
    expect(getDormsBlockedReason(6, STARTING_ACADEMY)).toBe(
      "Dorms are full (6/6 beds). Build more on the Academy tab.",
    );
    expect(getDormsBlockedReason(6, withLevels(0, 0, 1))).toBeNull();
  });
});
