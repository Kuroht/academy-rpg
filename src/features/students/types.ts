import type { Rank } from "../../shared/lib/ranks";

// The four basic numbers that describe how strong a student is.
export type StudentStats = {
  power: number;
  magic: number;
  mind: number;
  agility: number;
};

export type Student = {
  id: string;
  name: string;
  background: string; // one short story line, e.g. "Orphan found in a burned village"
  rank: Rank; // current ability
  talentRank: Rank; // potential: how strong the student can grow to be
  talentRevealed: boolean; // false until the Sage has appraised the student
  level: number;
  stats: StudentStats;
  teacherId: string | null; // the teacher whose class the student attends; null = self-study
  injuredDaysLeft: number; // 0 = healthy; injured students can't attend class or raid
  isUndead: boolean; // raised by the Sage: needs no food, but learns 25% slower
};

// A student who died in a raid. Kept in a memorial list, shown on the Students tab.
// Lives here (not in raids) because it just wraps a Student and the Students tab displays it.
export type FallenStudent = {
  student: Student;
  diedOnDay: number;
  floorNumber: number;
};
