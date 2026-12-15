import { describe, expect, it } from "vitest";
import { getRankIndex } from "../../../shared/lib/ranks";
import { findSpecies, MONSTER_SPECIES } from "./monsterSpecies";

describe("MONSTER_SPECIES", () => {
  it("gives every species a unique id", () => {
    const ids = MONSTER_SPECIES.map((species) => species.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("only has ranks F to C for now", () => {
    for (const species of MONSTER_SPECIES) {
      expect(getRankIndex(species.rank)).toBeLessThanOrEqual(getRankIndex("C"));
    }
  });
});

describe("findSpecies", () => {
  it("finds a species by id", () => {
    expect(findSpecies("giant-rat")?.name).toBe("Giant Rat");
  });

  it("returns undefined for an unknown id", () => {
    expect(findSpecies("dragon")).toBeUndefined();
  });
});
