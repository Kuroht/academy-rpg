// Economy rules: what happens to gold and mana when a day ends.

export type Resources = {
  gold: number;
  mana: number;
  maxMana: number;
};

// The Sage starts with a small part of his Dragon Hoard and his huge Dragon Mana pool.
export const STARTING_RESOURCES: Resources = {
  gold: 500,
  mana: 1000,
  maxMana: 1000,
};

// Keeping the academy building running costs gold every day.
// Later, students, teachers and rooms will add more income and costs.
export const DAILY_ACADEMY_UPKEEP = 10;

export type DailyEconomyResult = {
  resources: Resources;
  reportLines: string[]; // short messages shown to the player, e.g. "Paid 10 gold upkeep"
};

// Applies one day of income and costs, and refills the Sage's mana.
export function applyDailyEconomy(resources: Resources): DailyEconomyResult {
  const reportLines: string[] = [];

  // Pay what we can. Gold never goes below zero.
  const upkeepPaid = Math.min(resources.gold, DAILY_ACADEMY_UPKEEP);
  const gold = resources.gold - upkeepPaid;
  reportLines.push(`Paid ${upkeepPaid} gold for academy upkeep.`);

  if (upkeepPaid < DAILY_ACADEMY_UPKEEP) {
    reportLines.push("The hoard is empty! Upkeep could not be fully paid.");
  }

  // Dragon Mana is a cheat skill: it fully refills every night.
  const manaRestored = resources.maxMana - resources.mana;
  if (manaRestored > 0) {
    reportLines.push(`Dragon Mana restored ${manaRestored} mana.`);
  }

  return {
    resources: { ...resources, gold, mana: resources.maxMana },
    reportLines,
  };
}
