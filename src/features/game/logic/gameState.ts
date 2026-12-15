// The whole game in one object, plus the rule for ending a day.
// Every new system (students, dungeon...) will add its part here and to advanceDay.
import { applyDailyEconomy, STARTING_RESOURCES } from "../../economy";
import type { Resources } from "../../economy";

export type GameState = {
  day: number;
  resources: Resources;
  lastDayReport: string[]; // what happened during the day that just ended
};

// The state at the very start of a new game.
export function createNewGame(): GameState {
  return {
    day: 1,
    resources: { ...STARTING_RESOURCES },
    lastDayReport: ["The Sage opens the doors of his new academy."],
  };
}

// Ends the current day: runs every daily system and moves to the next day.
// Returns a NEW state; the old one is never changed.
export function advanceDay(state: GameState): GameState {
  const economy = applyDailyEconomy(state.resources);

  return {
    day: state.day + 1,
    resources: economy.resources,
    lastDayReport: economy.reportLines,
  };
}
