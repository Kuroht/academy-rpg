// Plays out one raid. Plain TypeScript, no React, no hidden randomness.
import type { DungeonFloor } from "../../dungeon";
import type { RandomFunction } from "../../recruitment";
import { isStudentHealthy } from "../../students";
import type { Student } from "../../students";
import type { PlannedRaid, RaidResult } from "../types";
import { getMonsterPower, getPartyPower, isRaidVictory } from "./combat";
import { FAME_LOST_PER_DEATH, getVictoryFame } from "./fame";
import { applyRaidGains, THEME_STAT } from "./gains";
import { rollInjury } from "./injuries";

// Order of random() calls (tests rely on it):
// 1) luck, once. 2) then for each party member, in the order of raid.studentIds:
// the injury roll, and the death roll only if it is needed (see rollInjury).
// A defeat with a Teleport Guard skips step 2: nobody is hurt, so only the luck roll is used.
// An empty floor or an empty party uses no random numbers at all.
// `students` is EVERY academy student; only the healthy members of the raid go in.
export function resolveRaid(
  raid: PlannedRaid,
  floor: DungeonFloor,
  students: Student[],
  random: RandomFunction,
): RaidResult {
  const party = raid.studentIds
    .map((id) => students.find((student) => student.id === id))
    .filter((student): student is Student => student !== undefined && isStudentHealthy(student));

  if (party.length === 0) {
    const line = `Raid on floor ${floor.number} was cancelled: nobody was able to go.`;
    return { updatedStudents: students, fallen: [], goldEarned: 0, fameChange: 0, reportLines: [line] };
  }

  const monsterPower = getMonsterPower(floor);
  if (monsterPower === 0) {
    const line = `Raid on floor ${floor.number}: the floor was empty.`;
    return { updatedStudents: students, fallen: [], goldEarned: 0, fameChange: 0, reportLines: [line] };
  }

  const isVictory = isRaidVictory(getPartyPower(party), monsterPower, random);
  const goldEarned = isVictory ? Math.round(monsterPower) : 0;
  const victoryFame = getVictoryFame(floor.dangerLevel, isVictory);
  // The fame part is left out when it is 0.
  const fameText = victoryFame > 0 ? `, +${victoryFame} fame` : "";
  const outcomeText = isVictory ? `Victory! +${goldEarned} gold${fameText}.` : "Defeat.";
  const reportLines = [
    `Raid on floor ${floor.number} (${floor.theme}, ${floor.dangerLevel}): ${outcomeText}`,
  ];

  // The Sage's teleport only matters when the party loses. On a victory the mana is just spent.
  const isTeleportedOut = !isVictory && raid.hasTeleportGuard;
  if (isTeleportedOut) {
    reportLines.push("The Sage's teleport pulled the party out unharmed.");
  }

  const fallen: Student[] = [];
  const changedStudents = new Map<string, Student>();
  for (const member of party) {
    const learned = applyRaidGains(member, monsterPower, THEME_STAT[floor.theme], isVictory);
    if (isTeleportedOut) {
      changedStudents.set(member.id, learned);
      continue;
    }
    const injury = rollInjury(floor.dangerLevel, isVictory, random);

    if (injury.kind === "dead") {
      fallen.push(learned);
      reportLines.push(`${member.name} fell on floor ${floor.number}. (-${FAME_LOST_PER_DEATH} fame)`);
      continue;
    }
    if (injury.kind === "injured") {
      reportLines.push(`${member.name} was injured (${injury.days} days).`);
      changedStudents.set(member.id, { ...learned, injuredDaysLeft: injury.days });
      continue;
    }
    changedStudents.set(member.id, learned);
  }

  // Keep the academy's student order; drop the dead, swap in the changed ones.
  const fallenIds = fallen.map((student) => student.id);
  const updatedStudents = students
    .filter((student) => !fallenIds.includes(student.id))
    .map((student) => changedStudents.get(student.id) ?? student);

  const fameChange = victoryFame - fallen.length * FAME_LOST_PER_DEATH;
  return { updatedStudents, fallen, goldEarned, fameChange, reportLines };
}
