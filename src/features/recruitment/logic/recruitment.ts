// Rules for appraising and accepting candidates. Plain TypeScript, no React.
import type { Student } from "../../students";
import type { Teacher } from "../../teachers";
import type { Candidate } from "../types";

// Appraisal is the Sage's cheat skill, and it costs this much mana each time.
export const APPRAISAL_MANA_COST = 100;

// Returns a copy of the candidate with the hidden rank revealed.
export function appraiseCandidate(candidate: Candidate): Candidate {
  return { ...candidate, appraised: true };
}

// Turns an accepted student candidate into a real student.
// If the Sage never appraised them, their talent stays hidden on the student card.
export function candidateToStudent(candidate: Candidate): Student | null {
  if (candidate.kind !== "student") return null;

  return {
    id: candidate.id,
    name: candidate.name,
    background: candidate.background,
    rank: candidate.rank,
    talentRank: candidate.talentRank,
    talentRevealed: candidate.appraised,
    level: 1,
    stats: { ...candidate.stats },
    // New students start by studying on their own until the player picks a class.
    teacherId: null,
    injuredDaysLeft: 0,
    isUndead: false,
  };
}

// Turns an accepted teacher candidate into a real teacher.
// The truth comes out once they teach, so the teacher gets the true rank
// (but is still paid the salary based on the claimed rank).
export function candidateToTeacher(candidate: Candidate): Teacher | null {
  if (candidate.kind !== "teacher") return null;

  return {
    id: candidate.id,
    name: candidate.name,
    background: candidate.background,
    subject: candidate.subject,
    rank: candidate.trueRank,
    dailySalary: candidate.dailySalary,
  };
}
