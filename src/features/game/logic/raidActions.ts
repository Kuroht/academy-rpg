// Raid planning actions. Same rules as gameActions.ts: every action returns a NEW state,
// or the SAME state unchanged when the action is not allowed.
// Raids may be planned while the Sage is away: the students go on their own.
import { isStudentHealthy } from "../../students";
import { MAX_RAID_PARTY_SIZE } from "../../raids";
import type { GameState } from "./gameState";

// Plans a raid for today. Allowed only when:
// - the party has 1 to MAX_RAID_PARTY_SIZE different students,
// - the floor exists and has no raid planned yet,
// - every student exists, is healthy and is not in another planned raid.
export function planRaid(state: GameState, floorNumber: number, studentIds: string[]): GameState {
  const partySize = studentIds.length;
  if (partySize < 1 || partySize > MAX_RAID_PARTY_SIZE) return state;
  if (new Set(studentIds).size !== partySize) return state;

  const floorExists = state.dungeon.floors.some((floor) => floor.number === floorNumber);
  if (!floorExists) return state;
  if (state.plannedRaids.some((raid) => raid.floorNumber === floorNumber)) return state;

  const alreadyPlannedIds = state.plannedRaids.flatMap((raid) => raid.studentIds);
  for (const studentId of studentIds) {
    const student = state.students.find((item) => item.id === studentId);
    if (!student) return state;
    if (!isStudentHealthy(student)) return state;
    if (alreadyPlannedIds.includes(studentId)) return state;
  }

  return { ...state, plannedRaids: [...state.plannedRaids, { floorNumber, studentIds, hasTeleportGuard: false }] };
}

// Removes the planned raid on that floor. Same state if there is none.
export function cancelRaid(state: GameState, floorNumber: number): GameState {
  const isPlanned = state.plannedRaids.some((raid) => raid.floorNumber === floorNumber);
  if (!isPlanned) return state;

  return {
    ...state,
    plannedRaids: state.plannedRaids.filter((raid) => raid.floorNumber !== floorNumber),
  };
}
