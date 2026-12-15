// Dungeon building actions. Same rules as gameActions.ts: every action returns a NEW state,
// or the SAME state unchanged when the action is not allowed.
import {
  createFloor,
  findSpecies,
  getDigManaCost,
  getSummonableSpecies,
  MAX_MONSTERS_PER_FLOOR,
} from "../../dungeon";
import type { DangerLevel, DungeonFloor, FloorTheme } from "../../dungeon";
import type { GameState } from "./gameState";

// Replaces one floor with a changed copy and leaves the others alone.
function replaceFloor(state: GameState, changedFloor: DungeonFloor): GameState {
  return {
    ...state,
    dungeon: {
      floors: state.dungeon.floors.map((floor) =>
        floor.number === changedFloor.number ? changedFloor : floor,
      ),
    },
  };
}

// The Sage digs a new floor at the bottom. Costs mana; not possible while he is away.
export function digFloor(state: GameState, theme: FloorTheme): GameState {
  if (state.expedition !== null) return state;
  const newFloorNumber = state.dungeon.floors.length + 1;
  const manaCost = getDigManaCost(newFloorNumber);
  if (state.resources.mana < manaCost) return state;

  return {
    ...state,
    resources: { ...state.resources, mana: state.resources.mana - manaCost },
    dungeon: { floors: [...state.dungeon.floors, createFloor(newFloorNumber, theme)] },
  };
}

// The Sage summons one monster onto a floor. Costs mana; the species must suit the floor's tier.
export function summonMonster(state: GameState, floorNumber: number, speciesId: string): GameState {
  if (state.expedition !== null) return state;
  const floor = state.dungeon.floors.find((item) => item.number === floorNumber);
  if (!floor) return state;
  const species = findSpecies(speciesId);
  if (!species) return state;
  const isAllowedHere = getSummonableSpecies(floorNumber).some((item) => item.id === speciesId);
  if (!isAllowedHere) return state;
  if (floor.monsters.length >= MAX_MONSTERS_PER_FLOOR) return state;
  if (state.resources.mana < species.summonManaCost) return state;

  const newMonster = { id: `monster-${state.nextMonsterNumber}`, speciesId };
  const nextState = replaceFloor(state, { ...floor, monsters: [...floor.monsters, newMonster] });
  return {
    ...nextState,
    resources: { ...state.resources, mana: state.resources.mana - species.summonManaCost },
    nextMonsterNumber: state.nextMonsterNumber + 1,
  };
}

// Removes ONE monster of that species from the floor. No mana is refunded.
// Allowed while the Sage is away, to keep things simple.
export function dismissMonster(state: GameState, floorNumber: number, speciesId: string): GameState {
  const floor = state.dungeon.floors.find((item) => item.number === floorNumber);
  if (!floor) return state;
  const monsterIndex = floor.monsters.findIndex((monster) => monster.speciesId === speciesId);
  if (monsterIndex === -1) return state;

  const remainingMonsters = floor.monsters.filter((_, index) => index !== monsterIndex);
  return replaceFloor(state, { ...floor, monsters: remainingMonsters });
}

// Changes how dangerous a floor is for students (Easy, Normal or Hard).
export function setFloorDangerLevel(
  state: GameState,
  floorNumber: number,
  dangerLevel: DangerLevel,
): GameState {
  const floor = state.dungeon.floors.find((item) => item.number === floorNumber);
  if (!floor) return state;
  if (floor.dangerLevel === dangerLevel) return state;

  return replaceFloor(state, { ...floor, dangerLevel });
}
