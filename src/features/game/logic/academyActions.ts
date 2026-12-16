// Academy actions. Same rules as gameActions.ts: every action returns a NEW state,
// or the SAME state unchanged when the action is not allowed.
// Building is allowed while the Sage is away: workers build with gold, he is not needed.
import { findRoom, getNextLevelCost } from "../../academy";
import type { GameState } from "./gameState";

// Builds the next level of a room. Not allowed for an unknown room,
// a room at its maximum level, or when there is not enough gold.
export function buildRoom(state: GameState, roomId: string): GameState {
  const room = findRoom(roomId);
  if (!room) return state;

  const cost = getNextLevelCost(state.academy, room.id);
  if (cost === null) return state;
  if (state.resources.gold < cost) return state;

  return {
    ...state,
    resources: { ...state.resources, gold: state.resources.gold - cost },
    academy: {
      roomLevels: { ...state.academy.roomLevels, [room.id]: state.academy.roomLevels[room.id] + 1 },
    },
  };
}
