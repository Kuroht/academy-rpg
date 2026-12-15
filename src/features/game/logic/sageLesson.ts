// Decides whether the Sage teaches his class when the day ends. Plain TypeScript, no React.
import {
  countStudentsInClass,
  createSageTeacher,
  getSageLessonManaCost,
  SAGE_TEACHER_ID,
} from "../../classes";
import type { Student } from "../../students";
import type { Teacher } from "../../teachers";
import type { GameState } from "./gameState";

// True when this class exists: a hired teacher works here, or the Sage teaches a subject.
export function isClassOpen(state: GameState, teacherId: string): boolean {
  if (teacherId === SAGE_TEACHER_ID) return state.sageClassSubject !== null;
  return state.teachers.some((teacher) => teacher.id === teacherId);
}

type SageLessonResult = {
  teachers: Teacher[]; // [the Sage] when he teaches today, otherwise empty
  reportLines: string[]; // why he did not teach (the normal classes line covers the case that he did)
};

// The Sage teaches today only if he has a subject, is home, it is not Restday, and enough
// mana is still unspent. `state.resources.mana` here is what the player left over during the day,
// BEFORE the nightly refill. Nothing is deducted: the refill resets mana anyway, so the real
// cost is that the player had to keep that mana unspent instead of casting spells.
// Without the Sage in the teacher list, his students fall back to self-study.
// `attendingStudents` = students actually in class today (not injured, not raiding):
// he only needs mana for the students he really teaches.
export function getSageLesson(
  state: GameState,
  attendingStudents: Student[],
  isRestday: boolean,
): SageLessonResult {
  const noLesson = (reportLines: string[]): SageLessonResult => ({ teachers: [], reportLines });
  const studentCount = countStudentsInClass(attendingStudents, SAGE_TEACHER_ID);
  if (state.sageClassSubject === null || studentCount === 0) return noLesson([]);
  if (isRestday) return noLesson([]); // the Restday line is already reported by the classes
  if (state.expedition !== null) {
    return noLesson(["The Sage was away, so his students studied alone."]);
  }

  const manaNeeded = getSageLessonManaCost(studentCount);
  if (state.resources.mana < manaNeeded) {
    return noLesson([
      `The Sage didn't have enough mana left (needs ${manaNeeded}), so his students studied alone.`,
    ]);
  }
  return { teachers: [createSageTeacher(state.sageClassSubject)], reportLines: [] };
}
