// Talent rules shared by every system that trains students (classes, raids).
// Plain TypeScript, no React.
import { getRankIndex } from "../../../shared/lib/ranks";
import type { Rank } from "../../../shared/lib/ranks";
import type { Student } from "../types";

// A student with more talent learns faster: F is x0.5, S is x2, SSS is x2.5.
export function getTalentMultiplier(talentRank: Rank): number {
  return 0.5 + getRankIndex(talentRank) * 0.25;
}

// The undead learn a bit slower than the living.
const UNDEAD_LEARNING_MULTIPLIER = 0.75;

// How fast THIS student learns: their talent, slowed down if they are undead.
// Classes and raids use this instead of getTalentMultiplier.
export function getLearningMultiplier(student: Student): number {
  const talentMultiplier = getTalentMultiplier(student.talentRank);
  if (student.isUndead) return talentMultiplier * UNDEAD_LEARNING_MULTIPLIER;
  return talentMultiplier;
}
