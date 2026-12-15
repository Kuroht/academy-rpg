// Builds the random people the Sage brings back from an expedition.
// ALL randomness goes through the `random` parameter so tests can control it.
import { rankUp } from "../../../shared/lib/ranks";
import type { Rank } from "../../../shared/lib/ranks";
import type { WorldLocation } from "../../world";
import type { Candidate, StudentCandidate, TeacherCandidate } from "../types";
import {
  CANDIDATE_NAMES,
  SALARY_BY_CLAIMED_RANK,
  STUDENT_BACKGROUNDS,
  TEACHER_BACKGROUNDS,
  TEACHER_SUBJECTS,
} from "./candidateData";
import { pickRandom, randomInt } from "./random";
import type { RandomFunction } from "./random";

// Hidden ranks stop at S for now: SS and SSS are saved for later story content.
const HIGHEST_HIDDEN_RANK: Rank = "S";

// Makes 2 or 3 candidates. Ids are recruit-<number>, counting up from firstIdNumber.
export function generateCandidates(
  location: WorldLocation,
  random: RandomFunction,
  firstIdNumber: number,
): Candidate[] {
  const count = randomInt(2, 3, random);
  const candidates: Candidate[] = [];

  for (let index = 0; index < count; index++) {
    const id = `recruit-${firstIdNumber + index}`;
    const isTeacher = random() < location.teacherChance;
    candidates.push(
      isTeacher ? makeTeacherCandidate(id, location, random) : makeStudentCandidate(id, location, random),
    );
  }

  return candidates;
}

// A young person: visible rank F to D, hidden talent at that rank or higher.
function makeStudentCandidate(
  id: string,
  location: WorldLocation,
  random: RandomFunction,
): StudentCandidate {
  const rank = pickRandom<Rank>(["F", "E", "D"], random);

  return {
    kind: "student",
    id,
    name: pickRandom(CANDIDATE_NAMES, random),
    background: pickRandom(STUDENT_BACKGROUNDS, random),
    appraised: false,
    rank,
    talentRank: rankUp(rank, randomInt(0, location.talentBonus, random), HIGHEST_HIDDEN_RANK),
    stats: {
      power: randomInt(2, 8, random),
      magic: randomInt(2, 8, random),
      mind: randomInt(2, 8, random),
      agility: randomInt(2, 8, random),
    },
  };
}

// An adult: claimed rank F to C, true rank at that rank or higher.
function makeTeacherCandidate(
  id: string,
  location: WorldLocation,
  random: RandomFunction,
): TeacherCandidate {
  const claimedRank = pickRandom<Rank>(["F", "E", "D", "C"], random);

  return {
    kind: "teacher",
    id,
    name: pickRandom(CANDIDATE_NAMES, random),
    background: pickRandom(TEACHER_BACKGROUNDS, random),
    appraised: false,
    subject: pickRandom(TEACHER_SUBJECTS, random),
    claimedRank,
    trueRank: rankUp(claimedRank, randomInt(0, location.talentBonus, random), HIGHEST_HIDDEN_RANK),
    dailySalary: SALARY_BY_CLAIMED_RANK[claimedRank],
  };
}
