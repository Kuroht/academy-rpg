// Things the player can do during a day (not End Day). Plain TypeScript, no React.
// Every action returns a NEW state. If the action is not allowed it returns the SAME state
// unchanged (the screen also disables those buttons, this is a second safety net).
import {
  APPRAISAL_MANA_COST,
  appraiseCandidate,
  candidateToStudent,
  candidateToTeacher,
} from "../../recruitment";
import { getDormsBlockedReason } from "../../academy";
import { canJoinClass } from "../../classes";
import { findLocation, startExpedition } from "../../world";
import type { GameState } from "./gameState";
import { isClassOpen } from "./sageLesson";

// The Sage leaves for a location. Costs gold up front; only one trip at a time.
export function sendSageOnExpedition(state: GameState, locationId: string): GameState {
  const location = findLocation(locationId);
  if (!location) return state;
  if (state.expedition !== null) return state;
  if (state.resources.gold < location.travelCost) return state;

  return {
    ...state,
    resources: { ...state.resources, gold: state.resources.gold - location.travelCost },
    expedition: startExpedition(location),
  };
}

// The Sage appraises a candidate, which reveals their hidden rank and costs mana.
export function appraiseCandidateAction(state: GameState, candidateId: string): GameState {
  const candidate = state.candidates.find((item) => item.id === candidateId);
  if (!candidate) return state;
  if (candidate.appraised) return state;
  if (state.resources.mana < APPRAISAL_MANA_COST) return state;

  return {
    ...state,
    resources: { ...state.resources, mana: state.resources.mana - APPRAISAL_MANA_COST },
    candidates: state.candidates.map((item) =>
      item.id === candidateId ? appraiseCandidate(item) : item,
    ),
  };
}

// The candidate joins the academy as a student or a teacher.
// Teachers need no checks: their salary is paid daily, so hiring itself costs nothing.
// A student needs a free dorm bed (living students only; the fallen do not count).
// A teacher's true rank becomes known once they start teaching (appraisal lets you know BEFORE hiring).
export function acceptCandidate(state: GameState, candidateId: string): GameState {
  const candidate = state.candidates.find((item) => item.id === candidateId);
  if (!candidate) return state;
  if (candidate.kind === "student" && getDormsBlockedReason(state.students.length, state.academy)) {
    return state;
  }

  const remainingCandidates = state.candidates.filter((item) => item.id !== candidateId);
  const newStudent = candidateToStudent(candidate);
  const newTeacher = candidateToTeacher(candidate);

  return {
    ...state,
    candidates: remainingCandidates,
    students: newStudent ? [...state.students, newStudent] : state.students,
    teachers: newTeacher ? [...state.teachers, newTeacher] : state.teachers,
  };
}

// The candidate is sent away and disappears from the list.
export function rejectCandidate(state: GameState, candidateId: string): GameState {
  const exists = state.candidates.some((item) => item.id === candidateId);
  if (!exists) return state;

  return {
    ...state,
    candidates: state.candidates.filter((item) => item.id !== candidateId),
  };
}

// Moves a student to a teacher's class, or to self-study when teacherId is null.
// ("sage" is the Sage's own class, open only while he has a subject.)
// Not allowed if the student or class doesn't exist, or the class is full
// (staying in the class they are already in is fine).
export function assignStudentToClass(
  state: GameState,
  studentId: string,
  teacherId: string | null,
): GameState {
  const student = state.students.find((item) => item.id === studentId);
  if (!student) return state;

  if (teacherId !== null) {
    if (!isClassOpen(state, teacherId)) return state;
    const alreadyInClass = student.teacherId === teacherId;
    if (!alreadyInClass && !canJoinClass(state.students, teacherId)) return state;
  }

  return {
    ...state,
    students: state.students.map((item) => (item.id === studentId ? { ...item, teacherId } : item)),
  };
}
