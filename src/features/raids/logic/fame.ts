// Fame rules for raids. Plain TypeScript, no React.
import type { DangerLevel } from "../../dungeon";

// Winning a raid on a more dangerous floor makes the academy more famous.
export const FAME_BY_DANGER: Record<DangerLevel, number> = {
  Easy: 0,
  Normal: 1,
  Hard: 2,
};

// Every student who dies in a raid hurts the academy's name.
export const FAME_LOST_PER_DEATH = 3;

// Fame gained from a victory (a defeat gives none).
export function getVictoryFame(dangerLevel: DangerLevel, isVictory: boolean): number {
  return isVictory ? FAME_BY_DANGER[dangerLevel] : 0;
}
