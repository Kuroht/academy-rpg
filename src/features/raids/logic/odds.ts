// A rough hint of how a raid will go, shown to the player before they plan it.

export type RaidOdds = "Looks easy" | "Even fight" | "Very dangerous";

// Compares party strength with monster strength (before luck is added).
export function getRaidOdds(partyPower: number, monsterPower: number): RaidOdds {
  // An empty floor has nothing to fight.
  if (monsterPower <= 0) return "Looks easy";

  const ratio = partyPower / monsterPower;
  if (ratio >= 1.33) return "Looks easy";
  if (ratio >= 0.75) return "Even fight";
  return "Very dangerous";
}
