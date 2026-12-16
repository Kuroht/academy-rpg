// Economy rules: what happens to gold and mana when a day ends.

export type Resources = {
  gold: number;
  mana: number;
  maxMana: number;
  fame: number; // never below 0. Won in raid victories; lost when students die in raids and by the Raise spell.
};

// The Sage starts with a small part of his Dragon Hoard and his huge Dragon Mana pool.
export const STARTING_RESOURCES: Resources = {
  gold: 1000,
  mana: 1000,
  maxMana: 1000,
  fame: 10,
};

// Keeping the academy building running costs gold every day.
// Later, students, teachers and rooms will add more income and costs.
export const DAILY_ACADEMY_UPKEEP = 10;

export type DailyEconomyResult = {
  resources: Resources;
  reportLines: string[]; // short messages shown to the player, e.g. "Paid 10 gold upkeep"
};

// An extra cost from another system (teacher salaries, student food...).
// Other features describe their costs this way so economy does not need to know about them.
export type DailyCost = {
  label: string; // e.g. "teacher salaries"
  amount: number; // gold per day
};

// Applies one day of income and costs, and refills the Sage's mana.
// The academy upkeep is paid first, then each extra cost in the order given.
// TODO: unpaid costs have no consequence yet (e.g. unhappy teachers, hungry students).
export function applyDailyEconomy(
  resources: Resources,
  dailyCosts: DailyCost[],
): DailyEconomyResult {
  const reportLines: string[] = [];
  let gold = resources.gold;

  // Pay what we can. Gold never goes below zero.
  const upkeepPaid = Math.min(gold, DAILY_ACADEMY_UPKEEP);
  gold -= upkeepPaid;
  reportLines.push(`Paid ${upkeepPaid} gold for academy upkeep.`);

  if (upkeepPaid < DAILY_ACADEMY_UPKEEP) {
    reportLines.push("The hoard is empty! Upkeep could not be fully paid.");
  }

  for (const cost of dailyCosts) {
    // Nothing to pay (e.g. no teachers yet), so nothing to report.
    if (cost.amount === 0) continue;

    const amountPaid = Math.min(gold, cost.amount);
    gold -= amountPaid;
    reportLines.push(`Paid ${amountPaid} gold for ${cost.label}.`);

    if (amountPaid < cost.amount) {
      reportLines.push(`The hoard is empty! The ${cost.label} could not be fully paid.`);
    }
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
