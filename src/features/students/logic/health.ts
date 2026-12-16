// Injury rules for students. Plain TypeScript, no React.
import type { Student } from "../types";

// A student with no injury days left is healthy.
export function isStudentHealthy(student: Student): boolean {
  return student.injuredDaysLeft === 0;
}

// One day of rest: every injured student has `healDaysPerDay` injury days less (never below 0).
// An Infirmary raises healDaysPerDay. Returns NEW students.
export function healStudents(students: Student[], healDaysPerDay = 1): Student[] {
  return students.map((student) => {
    if (isStudentHealthy(student)) return student;
    return { ...student, injuredDaysLeft: Math.max(0, student.injuredDaysLeft - healDaysPerDay) };
  });
}
