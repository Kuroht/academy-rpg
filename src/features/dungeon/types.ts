import type { Rank } from "../../shared/lib/ranks";

// The look of a floor. Later (step 6) the theme changes what students train and what loot drops.
export type FloorTheme =
  | "Cave"
  | "Fire Cave"
  | "Flooded Crypt"
  | "Crystal Maze"
  | "Undead Tomb"
  | "Forest Field";

// Harder = more XP but more injuries and deaths (used by student raids in step 6).
export type DangerLevel = "Easy" | "Normal" | "Hard";

// A kind of monster the Sage can summon. This is fixed game data.
export type MonsterSpecies = {
  id: string;
  name: string;
  rank: Rank;
  power: number;
  summonManaCost: number;
};

// One individual monster living on a floor. Levels and evolution come later.
export type Monster = {
  id: string;
  speciesId: string;
};

export type DungeonFloor = {
  number: number;
  theme: FloorTheme;
  dangerLevel: DangerLevel;
  monsters: Monster[];
};

export type Dungeon = {
  floors: DungeonFloor[];
};
