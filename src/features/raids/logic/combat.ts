// Battle strength rules for raids. Plain TypeScript, no React.
import { getFloorPower } from "../../dungeon";
import type { DangerLevel, DungeonFloor } from "../../dungeon";
import type { Student } from "../../students";
import type { RandomFunction } from "../../recruitment";

export const MAX_RAID_PARTY_SIZE = 4;

// Harder floors make the monsters hit harder, on top of their listed power.
export const DANGER_MULTIPLIER: Record<DangerLevel, number> = {
  Easy: 0.7,
  Normal: 1,
  Hard: 1.5,
};

// How strong one student is in a fight: fighting stats count fully, thinking and speed half.
export function getStudentCombatPower(student: Student): number {
  const { power, magic, mind, agility } = student.stats;
  return power + magic + (mind + agility) / 2;
}

// Combined strength of the whole party.
export function getPartyPower(students: Student[]): number {
  return students.reduce((total, student) => total + getStudentCombatPower(student), 0);
}

// How strong the floor's monsters are, after the danger level is applied.
export function getMonsterPower(floor: DungeonFloor): number {
  return getFloorPower(floor) * DANGER_MULTIPLIER[floor.dangerLevel];
}

// Decides the fight. Uses ONE random() call for luck: from x0.75 to x1.25.
// The party wins when its luck-adjusted strength reaches the monsters' strength.
export function isRaidVictory(
  partyPower: number,
  monsterPower: number,
  random: RandomFunction,
): boolean {
  const luck = 0.75 + random() * 0.5;
  return (partyPower / monsterPower) * luck >= 1;
}
