// Small builders shared by the raid tests. Not part of the game.
import { createFloor } from "../../dungeon";
import type { DangerLevel, DungeonFloor, FloorTheme } from "../../dungeon";
import type { Student } from "../../students";

// A student with equal stats, so combat power = 3 * stat. Talent A = x1.75.
export function makeStudent(id: string, stat = 10): Student {
  return {
    id,
    name: id,
    background: "Test",
    rank: "F",
    talentRank: "A",
    talentRevealed: true,
    level: 1,
    stats: { power: stat, magic: stat, mind: stat, agility: stat },
    teacherId: null,
    injuredDaysLeft: 0,
    isUndead: false,
  };
}

// A floor with `kobolds` kobolds (power 5 each) on it.
export function makeFloor(
  kobolds: number,
  dangerLevel: DangerLevel = "Normal",
  theme: FloorTheme = "Cave",
  number = 1,
): DungeonFloor {
  const floor = createFloor(number, theme);
  const monsters = Array.from({ length: kobolds }, (_, index) => ({
    id: `monster-${index}`,
    speciesId: "kobold",
  }));
  return { ...floor, dangerLevel, monsters };
}

// A random() that returns the given numbers in order, then 0.99 forever.
export function fixedRandom(values: number[]): () => number {
  let nextIndex = 0;
  return () => {
    const value = values[nextIndex] ?? 0.99;
    nextIndex += 1;
    return value;
  };
}
