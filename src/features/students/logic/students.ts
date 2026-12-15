// Student rules and starting data. Plain TypeScript, no React.
import type { Student } from "../types";

// The Sage's first two disciples, each with a story.
// The Sage picked them himself, so their talent is already known.
export const STARTING_STUDENTS: Student[] = [
  {
    id: "student-lina",
    name: "Lina",
    background: "Orphan found in a burned village",
    rank: "F",
    talentRank: "A",
    talentRevealed: true,
    level: 1,
    stats: { power: 3, magic: 6, mind: 5, agility: 4 },
    teacherId: "teacher-garrick",
    injuredDaysLeft: 0,
    isUndead: false,
  },
  {
    id: "student-bram",
    name: "Bram",
    background: "Runaway blacksmith apprentice",
    rank: "E",
    talentRank: "B",
    talentRevealed: true,
    level: 1,
    stats: { power: 8, magic: 4, mind: 5, agility: 6 },
    teacherId: "teacher-garrick",
    injuredDaysLeft: 0,
    isUndead: false,
  },
];

// Food and lodging cost gold per student, per day.
export const STUDENT_DAILY_UPKEEP = 2;

// Total gold needed each day to feed and house every student.
// The undead don't eat, so they cost nothing.
export function getStudentUpkeepTotal(students: Student[]): number {
  const livingCount = students.filter((student) => !student.isUndead).length;
  return livingCount * STUDENT_DAILY_UPKEEP;
}
