// The Sage's spells as game actions. Same rules as gameActions.ts: every action returns a
// NEW state, or the SAME state unchanged when the spell is not allowed.
// All spells cost mana and can only be cast while the Sage is at the academy.
import { canJoinClass } from "../../classes";
import { getSpellBlockedReason, RAISE_FAME_PENALTY, SPELLS } from "../../sage";
import type { Spell } from "../../sage";
import type { FallenStudent, Student } from "../../students";
import type { GameState } from "./gameState";
import { isClassOpen } from "./sageLesson";

// True when the Sage is home and has the mana for this spell.
function canCast(state: GameState, spell: Spell): boolean {
  const isAway = state.expedition !== null;
  return getSpellBlockedReason(spell, state.resources.mana, isAway) === null;
}

// Heals one injured student completely.
export function castHeal(state: GameState, studentId: string): GameState {
  if (!canCast(state, SPELLS.heal)) return state;
  const student = state.students.find((item) => item.id === studentId);
  if (!student) return state;
  if (student.injuredDaysLeft === 0) return state;

  return {
    ...state,
    resources: { ...state.resources, mana: state.resources.mana - SPELLS.heal.manaCost },
    students: state.students.map((item) =>
      item.id === studentId ? { ...item, injuredDaysLeft: 0 } : item,
    ),
  };
}

// Brings a fallen student back exactly as they were.
export function castRevive(state: GameState, studentId: string): GameState {
  if (!canCast(state, SPELLS.revive)) return state;
  const fallen = state.fallenStudents.find((item) => item.student.id === studentId);
  if (!fallen) return state;

  // No bed check on purpose: a revived student gets their old bed back, even past the dorm limit.
  // (The dorms only stop NEW recruits from joining.)
  const returned = makeReturnedStudent(state, fallen);
  return {
    ...state,
    resources: { ...state.resources, mana: state.resources.mana - SPELLS.revive.manaCost },
    students: [...state.students, returned],
    fallenStudents: state.fallenStudents.filter((item) => item.student.id !== studentId),
  };
}

// Raises a fallen student as undead. Cheap, but the academy loses fame (never below 0).
// Raising someone who is already undead is allowed.
export function castRaise(state: GameState, studentId: string): GameState {
  if (!canCast(state, SPELLS.raise)) return state;
  const fallen = state.fallenStudents.find((item) => item.student.id === studentId);
  if (!fallen) return state;

  // Like Revive, Raise ignores the dorm limit (the student had a bed before).
  const returned = { ...makeReturnedStudent(state, fallen), isUndead: true };
  return {
    ...state,
    resources: {
      ...state.resources,
      mana: state.resources.mana - SPELLS.raise.manaCost,
      fame: Math.max(0, state.resources.fame - RAISE_FAME_PENALTY),
    },
    students: [...state.students, returned],
    fallenStudents: state.fallenStudents.filter((item) => item.student.id !== studentId),
  };
}

// Guards the planned raid on that floor. A raid can only be guarded once.
export function castTeleportGuard(state: GameState, floorNumber: number): GameState {
  if (!canCast(state, SPELLS.teleportGuard)) return state;
  const raid = state.plannedRaids.find((item) => item.floorNumber === floorNumber);
  if (!raid) return state;
  if (raid.hasTeleportGuard) return state;

  return {
    ...state,
    resources: { ...state.resources, mana: state.resources.mana - SPELLS.teleportGuard.manaCost },
    plannedRaids: state.plannedRaids.map((item) =>
      item.floorNumber === floorNumber ? { ...item, hasTeleportGuard: true } : item,
    ),
  };
}

// The student who comes back: healthy again. They return to their old class only if that
// teacher still works at the academy (or the Sage still teaches) AND the class has a free seat; otherwise they study alone.
function makeReturnedStudent(state: GameState, fallen: FallenStudent): Student {
  const oldTeacherId = fallen.student.teacherId;
  const back = { ...fallen.student, injuredDaysLeft: 0 };
  if (oldTeacherId === null) return back;

  // The Sage's class counts too: it must still be taught and have a seat (3, not 5).
  if (!isClassOpen(state, oldTeacherId) || !canJoinClass(state.students, oldTeacherId)) {
    return { ...back, teacherId: null };
  }
  return back;
}
