// Talent rules shared by every system that trains students (classes, raids).
// Plain TypeScript, no React.
import { getRankIndex } from "../../../shared/lib/ranks";
import type { Rank } from "../../../shared/lib/ranks";

// A student with more talent learns faster: F is x0.5, S is x2, SSS is x2.5.
export function getTalentMultiplier(talentRank: Rank): number {
  return 0.5 + getRankIndex(talentRank) * 0.25;
}
