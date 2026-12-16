// Public exports of the academy feature.
export { AcademyPanel } from "./components/AcademyPanel";
export {
  findRoom,
  getClassLearningBonus,
  getDormsBlockedReason,
  getHealDaysPerDay,
  getNextLevelCost,
  getRoomLevel,
  getRoomUpkeepTotal,
  getStudentBedCount,
  MAX_ROOM_LEVEL,
  ROOMS,
  ROOM_UPKEEP_PER_LEVEL,
  STARTING_ACADEMY,
} from "./logic/rooms";
export type { Academy, RoomId } from "./types";
