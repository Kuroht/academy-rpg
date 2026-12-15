// Who gets hurt or killed in a raid. Plain TypeScript, no React.
import type { DangerLevel } from "../../dungeon";
import type { RandomFunction } from "../../recruitment";

export const INJURY_CHANCE: Record<DangerLevel, number> = {
  Easy: 0.05,
  Normal: 0.15,
  Hard: 0.3,
};

// Only on Hard floors, and only when the party loses.
export const DEATH_CHANCE_ON_HARD_DEFEAT = 0.25;

export type InjuryOutcome = { kind: "unhurt" } | { kind: "injured"; days: number } | { kind: "dead" };

// Hard floors hurt for longer.
function getInjuryDays(dangerLevel: DangerLevel): number {
  if (dangerLevel === "Hard") return 5;
  return 3;
}

// Rolls what happens to ONE student. Random calls, in order:
// 1) the injury roll, always; 2) the death roll, only when the student was injured
// on a Hard floor and the party lost. Defeat doubles the injury chance.
export function rollInjury(
  dangerLevel: DangerLevel,
  isVictory: boolean,
  random: RandomFunction,
): InjuryOutcome {
  const injuryChance = isVictory ? INJURY_CHANCE[dangerLevel] : INJURY_CHANCE[dangerLevel] * 2;
  if (random() >= injuryChance) return { kind: "unhurt" };

  const canDie = dangerLevel === "Hard" && !isVictory;
  if (canDie && random() < DEATH_CHANCE_ON_HARD_DEFEAT) return { kind: "dead" };

  return { kind: "injured", days: getInjuryDays(dangerLevel) };
}
