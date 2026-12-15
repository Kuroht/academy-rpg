// Rules for the Sage's own class. He is not on the teacher list (no salary, not hired),
// so he is a "virtual" teacher built on the fly from the subject the player picked.
// Plain TypeScript, no React.
import type { Teacher, TeacherSubject } from "../../teachers";

// Students join the Sage's class by setting their teacherId to this.
export const SAGE_TEACHER_ID = "sage";
// A personal class is small: the Sage can only watch over a few students at once.
export const SAGE_CLASS_CAPACITY = 3;
// Every normal teacher's class has this many seats.
export const NORMAL_CLASS_CAPACITY = 5;
// Mana that must still be unspent at the end of the day, for each student in his class.
export const SAGE_LESSON_MANA_PER_STUDENT = 100;

// The Sage as a teacher: top rank, no salary, teaching the chosen subject.
export function createSageTeacher(subject: TeacherSubject): Teacher {
  return {
    id: SAGE_TEACHER_ID,
    name: "The Sage",
    background: "The headmaster himself",
    subject,
    rank: "SSS",
    dailySalary: 0,
  };
}

// How many seats a class has: 3 for the Sage's class, 5 for everyone else.
export function getClassCapacity(teacherId: string): number {
  if (teacherId === SAGE_TEACHER_ID) return SAGE_CLASS_CAPACITY;
  return NORMAL_CLASS_CAPACITY;
}

// The mana the Sage must keep unspent at day's end to teach this many students.
export function getSageLessonManaCost(studentCount: number): number {
  return SAGE_LESSON_MANA_PER_STUDENT * studentCount;
}
