// The player's choice for the Sage's own class. Same rules as gameActions.ts:
// returns a NEW state, or the SAME state when nothing would change.
import { SAGE_TEACHER_ID } from "../../classes";
import type { TeacherSubject } from "../../teachers";
import type { GameState } from "./gameState";

// Picks the subject the Sage teaches, or null for "not teaching".
// Changing the subject keeps the students (they just learn the new subject).
// Clearing it moves his students to self-study, so no student points at a class that doesn't exist.
export function setSageClassSubject(state: GameState, subject: TeacherSubject | null): GameState {
  if (state.sageClassSubject === subject) return state;
  if (subject !== null) return { ...state, sageClassSubject: subject };

  return {
    ...state,
    sageClassSubject: null,
    students: state.students.map((student) =>
      student.teacherId === SAGE_TEACHER_ID ? { ...student, teacherId: null } : student,
    ),
  };
}
