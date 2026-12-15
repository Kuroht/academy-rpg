// Teacher rules and starting data. Plain TypeScript, no React.
import type { Teacher } from "../types";

// The academy's first teacher.
export const STARTING_TEACHERS: Teacher[] = [
  {
    id: "teacher-garrick",
    name: "Old Garrick",
    background: "Retired knight who still swings a sword every morning",
    subject: "Combat",
    rank: "C",
    dailySalary: 15,
  },
];

// Total gold needed each day to pay every teacher.
export function getTeacherSalaryTotal(teachers: Teacher[]): number {
  return teachers.reduce((total, teacher) => total + teacher.dailySalary, 0);
}
