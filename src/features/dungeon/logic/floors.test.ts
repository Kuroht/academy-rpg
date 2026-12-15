import { describe, expect, it } from "vitest";
import type { DungeonFloor } from "../types";
import {
  countMonstersBySpecies,
  createFloor,
  getDigManaCost,
  getFloorPower,
  getFloorTier,
  getSummonableSpecies,
  STARTING_DUNGEON,
} from "./floors";

describe("getFloorTier", () => {
  it("follows the tier table at every boundary", () => {
    expect(getFloorTier(1)).toBe("F");
    expect(getFloorTier(10)).toBe("F");
    expect(getFloorTier(11)).toBe("E");
    expect(getFloorTier(60)).toBe("A");
    expect(getFloorTier(61)).toBe("S");
    expect(getFloorTier(80)).toBe("S");
    expect(getFloorTier(81)).toBe("SS");
    expect(getFloorTier(100)).toBe("SS");
    expect(getFloorTier(101)).toBe("SSS");
  });
});

describe("getDigManaCost", () => {
  it("costs 100 mana per floor number", () => {
    expect(getDigManaCost(2)).toBe(200);
    expect(getDigManaCost(10)).toBe(1000);
  });
});

describe("getSummonableSpecies", () => {
  function getRanks(floorNumber: number) {
    return new Set(getSummonableSpecies(floorNumber).map((species) => species.rank));
  }

  it("allows only tier F on floor 5", () => {
    expect([...getRanks(5)]).toEqual(["F"]);
  });

  it("allows F and E on floor 15", () => {
    expect([...getRanks(15)]).toEqual(["F", "E"]);
  });

  it("allows F to C on floor 35", () => {
    expect([...getRanks(35)]).toEqual(["F", "E", "D", "C"]);
  });
});

describe("createFloor and STARTING_DUNGEON", () => {
  it("creates an empty Normal floor", () => {
    expect(createFloor(2, "Fire Cave")).toEqual({
      number: 2,
      theme: "Fire Cave",
      dangerLevel: "Normal",
      monsters: [],
    });
  });

  it("starts with one empty Cave floor", () => {
    expect(STARTING_DUNGEON.floors).toEqual([createFloor(1, "Cave")]);
  });
});

describe("floor power and grouping", () => {
  const floor: DungeonFloor = {
    ...createFloor(1, "Cave"),
    monsters: [
      { id: "monster-1", speciesId: "giant-rat" },
      { id: "monster-2", speciesId: "kobold" },
      { id: "monster-3", speciesId: "giant-rat" },
    ],
  };

  it("adds up the power of every monster", () => {
    expect(getFloorPower(floor)).toBe(2 + 5 + 2);
    expect(getFloorPower(createFloor(1, "Cave"))).toBe(0);
  });

  it("groups monsters by species", () => {
    const groups = countMonstersBySpecies(floor);
    expect(groups.map((group) => [group.species.id, group.count])).toEqual([
      ["giant-rat", 2],
      ["kobold", 1],
    ]);
  });
});
