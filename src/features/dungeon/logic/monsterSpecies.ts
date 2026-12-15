import type { MonsterSpecies } from "../types";

// Every monster the Sage can summon. Tiers F-C for now; deeper tiers come later.
// Adding content = adding a line here.
export const MONSTER_SPECIES: MonsterSpecies[] = [
  // Tier F (floors 1-10)
  { id: "giant-rat", name: "Giant Rat", rank: "F", power: 2, summonManaCost: 20 },
  { id: "slime", name: "Slime", rank: "F", power: 3, summonManaCost: 25 },
  { id: "cave-bat", name: "Cave Bat", rank: "F", power: 3, summonManaCost: 30 },
  { id: "horned-rabbit", name: "Horned Rabbit", rank: "F", power: 4, summonManaCost: 35 },
  { id: "kobold", name: "Kobold", rank: "F", power: 5, summonManaCost: 40 },

  // Tier E (floors 11-20)
  { id: "goblin", name: "Goblin", rank: "E", power: 6, summonManaCost: 50 },
  { id: "goblin-archer", name: "Goblin Archer", rank: "E", power: 8, summonManaCost: 60 },
  { id: "goblin-shaman", name: "Goblin Shaman", rank: "E", power: 9, summonManaCost: 70 },
  { id: "wolf", name: "Wolf", rank: "E", power: 10, summonManaCost: 80 },
  { id: "giant-spider", name: "Giant Spider", rank: "E", power: 12, summonManaCost: 90 },

  // Tier D (floors 21-30)
  { id: "hobgoblin", name: "Hobgoblin", rank: "D", power: 15, summonManaCost: 120 },
  { id: "orc", name: "Orc", rank: "D", power: 18, summonManaCost: 140 },
  { id: "lizardman", name: "Lizardman", rank: "D", power: 20, summonManaCost: 160 },
  { id: "skeleton", name: "Skeleton", rank: "D", power: 21, summonManaCost: 170 },
  { id: "zombie", name: "Zombie", rank: "D", power: 23, summonManaCost: 185 },
  { id: "giant-ant", name: "Giant Ant", rank: "D", power: 25, summonManaCost: 200 },

  // Tier C (floors 31-40)
  { id: "orc-warrior", name: "Orc Warrior", rank: "C", power: 30, summonManaCost: 250 },
  { id: "ogre", name: "Ogre", rank: "C", power: 35, summonManaCost: 280 },
  { id: "troll", name: "Troll", rank: "C", power: 40, summonManaCost: 320 },
  { id: "harpy", name: "Harpy", rank: "C", power: 42, summonManaCost: 340 },
  { id: "gargoyle", name: "Gargoyle", rank: "C", power: 46, summonManaCost: 370 },
  { id: "mimic", name: "Mimic", rank: "C", power: 50, summonManaCost: 400 },
];

// Looks up a species by id. Returns undefined for an unknown id.
export function findSpecies(speciesId: string): MonsterSpecies | undefined {
  return MONSTER_SPECIES.find((species) => species.id === speciesId);
}
