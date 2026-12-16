// The raids part of End Day: resolves every planned raid, one floor after another.
import type { DungeonFloor } from "../../dungeon";
import { resolveRaid } from "../../raids";
import type { PlannedRaid } from "../../raids";
import type { RandomFunction } from "../../recruitment";
import type { FallenStudent, Student } from "../../students";

export type RaidsDayResult = {
  students: Student[];
  newFallen: FallenStudent[];
  goldEarned: number;
  fameChange: number; // total fame won and lost today (can be negative)
  reportLines: string[];
};

// Raids run in floor order, each one starting from the students the last one left behind.
// `random` is passed straight on to the battles (see resolveRaid for the order of calls).
export function runRaidsDay(
  students: Student[],
  plannedRaids: PlannedRaid[],
  floors: DungeonFloor[],
  day: number,
  random: RandomFunction,
): RaidsDayResult {
  const result: RaidsDayResult = { students, newFallen: [], goldEarned: 0, fameChange: 0, reportLines: [] };
  const raidsInOrder = [...plannedRaids].sort((first, second) => first.floorNumber - second.floorNumber);

  for (const raid of raidsInOrder) {
    const floor = floors.find((item) => item.number === raid.floorNumber);
    if (!floor) {
      result.reportLines.push(`Raid on floor ${raid.floorNumber} was cancelled: the floor is gone.`);
      continue;
    }

    const raidResult = resolveRaid(raid, floor, result.students, random);
    result.students = raidResult.updatedStudents;
    result.goldEarned += raidResult.goldEarned;
    result.fameChange += raidResult.fameChange;
    result.reportLines.push(...raidResult.reportLines);
    for (const student of raidResult.fallen) {
      result.newFallen.push({ student, diedOnDay: day, floorNumber: raid.floorNumber });
    }
  }

  return result;
}
