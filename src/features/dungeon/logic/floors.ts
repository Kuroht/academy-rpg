import { getRankIndex } from "../../../shared/lib/ranks";
import type { Rank } from "../../../shared/lib/ranks";
import type { Dungeon, DungeonFloor, FloorTheme, MonsterSpecies } from "../types";
import { findSpecies, MONSTER_SPECIES } from "./monsterSpecies";

// Themes the Sage can pick when digging, with a one-line description each.
// In step 6 the theme will change what students train and what loot drops.
export const FLOOR_THEMES: { theme: FloorTheme; description: string }[] = [
  { theme: "Cave", description: "Damp tunnels and echoing stone." },
  { theme: "Fire Cave", description: "Hot rock, lava pools and burning air." },
  { theme: "Flooded Crypt", description: "Old tombs half under dark water." },
  { theme: "Crystal Maze", description: "Glittering passages that bend light and magic." },
  { theme: "Undead Tomb", description: "Silent halls where the dead do not rest." },
  { theme: "Forest Field", description: "An open green field hidden inside the dungeon." },
];

export const MAX_MONSTERS_PER_FLOOR = 10;

// Which rank of monsters belongs to which floors (DESIGN 5.2.1).
// Checked from the top: the first row whose maxFloor is big enough wins.
const FLOOR_TIERS: { maxFloor: number; rank: Rank }[] = [
  { maxFloor: 10, rank: "F" },
  { maxFloor: 20, rank: "E" },
  { maxFloor: 30, rank: "D" },
  { maxFloor: 40, rank: "C" },
  { maxFloor: 50, rank: "B" },
  { maxFloor: 60, rank: "A" },
  { maxFloor: 80, rank: "S" },
  { maxFloor: 100, rank: "SS" },
];

// The monster rank of a floor. Past floor 100 it is SSS forever.
export function getFloorTier(floorNumber: number): Rank {
  const tier = FLOOR_TIERS.find((row) => floorNumber <= row.maxFloor);
  return tier ? tier.rank : "SSS";
}

// Digging deeper costs more mana: 100 per floor number.
export function getDigManaCost(floorNumber: number): number {
  return floorNumber * 100;
}

// Species the Sage may summon here: the floor's tier and every weaker one.
export function getSummonableSpecies(floorNumber: number): MonsterSpecies[] {
  const tierIndex = getRankIndex(getFloorTier(floorNumber));
  return MONSTER_SPECIES.filter((species) => getRankIndex(species.rank) <= tierIndex);
}

// A new empty floor. Every floor starts at Normal danger.
export function createFloor(number: number, theme: FloorTheme): DungeonFloor {
  return { number, theme, dangerLevel: "Normal", monsters: [] };
}

// The old entrance of the lair: floor 1, empty.
export const STARTING_DUNGEON: Dungeon = { floors: [createFloor(1, "Cave")] };

// Total power of every monster on the floor (used for battles in step 6).
// A monster with an unknown species counts as 0 instead of crashing.
export function getFloorPower(floor: DungeonFloor): number {
  return floor.monsters.reduce((total, monster) => {
    const species = findSpecies(monster.speciesId);
    return total + (species ? species.power : 0);
  }, 0);
}

// How many monsters of each species live on the floor, in the order they first appear.
export function countMonstersBySpecies(
  floor: DungeonFloor,
): { species: MonsterSpecies; count: number }[] {
  const groups: { species: MonsterSpecies; count: number }[] = [];
  for (const monster of floor.monsters) {
    const species = findSpecies(monster.speciesId);
    if (!species) continue;
    const existingGroup = groups.find((group) => group.species.id === species.id);
    if (existingGroup) {
      existingGroup.count += 1;
    } else {
      groups.push({ species, count: 1 });
    }
  }
  return groups;
}
