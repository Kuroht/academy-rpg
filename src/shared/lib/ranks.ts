// Ranks shared by students, teachers and (later) monsters, from weakest to strongest.
// Keeping one list means "B rank" means the same danger everywhere in the game.
export const RANKS = ["F", "E", "D", "C", "B", "A", "S", "SS", "SSS"] as const;

export type Rank = (typeof RANKS)[number];

// Moves a rank up by some steps, e.g. rankUp("F", 2) is "D".
// It never goes above maxRank (default: the top of the list), so hidden talent can be capped.
export function rankUp(rank: Rank, steps: number, maxRank: Rank = "SSS"): Rank {
  const wantedIndex = RANKS.indexOf(rank) + steps;
  const cappedIndex = Math.min(wantedIndex, RANKS.indexOf(maxRank));
  // A rank that is already above the cap stays as it is: this function never lowers a rank.
  return RANKS[Math.max(cappedIndex, RANKS.indexOf(rank))];
}

// Position of a rank in the list: F is 0, E is 1 ... SSS is 8.
// Handy for maths that depends on how high a rank is.
export function getRankIndex(rank: Rank): number {
  return RANKS.indexOf(rank);
}
