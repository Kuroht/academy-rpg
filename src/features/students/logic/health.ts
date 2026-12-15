// Injury rules for students. Plain TypeScript, no React.
import type { Student } from "../types";

// A student with no injury days left is healthy.
export function isStudentHealthy(student: Student): boolean {
  return student.injuredDaysLeft === 0;
}

// One day of rest: every injured student has one injury day less. Returns NEW students.
export function healStudents(students: Student[]): Student[] {
  return students.map((student) => {
    if (isStudentHealthy(student)) return student;
    return { ...student, injuredDaysLeft: student.injuredDaysLeft - 1 };
  });
}
