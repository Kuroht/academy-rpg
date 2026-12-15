import type { DungeonFloor } from "../../dungeon";
import { getMonsterPower } from "./combat";

// One line that tells the player what a floor is like, e.g. "Floor 2 · Fire Cave · Normal · power 34".
export function getFloorLabel(floor: DungeonFloor): string {
  const power = Math.round(getMonsterPower(floor));
  return `Floor ${floor.number} · ${floor.theme} · ${floor.dangerLevel} · power ${power}`;
}
