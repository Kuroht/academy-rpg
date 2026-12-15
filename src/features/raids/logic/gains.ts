// How much students grow from a raid. Plain TypeScript, no React.
import type { FloorTheme } from "../../dungeon";
import { getTalentMultiplier } from "../../students";
import type { Student, StudentStats } from "../../students";

// Each theme gives one stat a bonus. Fire is magic, caves are strength, forests are speed...
export const THEME_STAT: Record<FloorTheme, keyof StudentStats> = {
  Cave: "power",
  "Fire Cave": "magic",
  "Flooded Crypt": "mind",
  "Crystal Maze": "mind",
  "Undead Tomb": "magic",
  "Forest Field": "agility",
};

// The theme stat gets this much extra, as a share of the normal gain.
const THEME_BONUS_SHARE = 0.5;

// Returns a NEW student who learned from the raid. The original is never changed.
// Power, magic and agility grow by the base gain; the theme stat grows extra.
// Defeats teach less (half), but still teach something.
export function applyRaidGains(
  student: Student,
  monsterPower: number,
  themeStat: keyof StudentStats,
  isVictory: boolean,
): Student {
  const victoryGain = 0.02 * monsterPower * getTalentMultiplier(student.talentRank);
  const gain = isVictory ? victoryGain : victoryGain / 2;

  const stats = { ...student.stats };
  stats.power += gain;
  stats.magic += gain;
  stats.agility += gain;
  stats[themeStat] += gain * THEME_BONUS_SHARE;
  return { ...student, stats };
}
