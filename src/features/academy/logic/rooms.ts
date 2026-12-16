// Academy room rules. Plain TypeScript, no React.
import type { Academy, RoomId } from "../types";

export const MAX_ROOM_LEVEL = 3;
// Every built level costs this much gold each day.
export const ROOM_UPKEEP_PER_LEVEL = 3;
export const BASE_STUDENT_BEDS = 6;
export const BEDS_PER_DORMS_LEVEL = 4;
const LIBRARY_BONUS_PER_LEVEL = 0.25;

// Everything the screen needs to show a room. Adding a room = adding one entry here.
export type RoomDefinition = {
  id: RoomId;
  name: string;
  baseCost: number; // building level N costs baseCost x N
  effectPerLevel: string; // short text, e.g. "Classes teach +25% faster"
  describeLevel: (level: number) => string; // what the room gives at that level
};

export const ROOMS: RoomDefinition[] = [
  {
    id: "library",
    name: "Library",
    baseCost: 300,
    effectPerLevel: "Classes teach +25% faster per level.",
    describeLevel: (level) => `Classes teach +${level * 25}% faster.`,
  },
  {
    id: "infirmary",
    name: "Infirmary",
    baseCost: 250,
    effectPerLevel: "Injured students heal 1 extra day per End Day per level.",
    describeLevel: (level) => `Injured students heal ${1 + level} days per End Day.`,
  },
  {
    id: "dorms",
    name: "Dorms",
    baseCost: 200,
    effectPerLevel: "+4 student beds per level.",
    describeLevel: (level) => `${BASE_STUDENT_BEDS + level * BEDS_PER_DORMS_LEVEL} student beds.`,
  },
];

// A new game builds nothing yet. Callers copy this (see createNewGame).
export const STARTING_ACADEMY: Academy = {
  roomLevels: { library: 0, infirmary: 0, dorms: 0 },
};

export function findRoom(roomId: string): RoomDefinition | undefined {
  return ROOMS.find((room) => room.id === roomId);
}

export function getRoomLevel(academy: Academy, roomId: RoomId): number {
  return academy.roomLevels[roomId];
}

// Gold needed for the next level, or null when the room is already at the maximum.
export function getNextLevelCost(academy: Academy, roomId: RoomId): number | null {
  const room = findRoom(roomId);
  const level = getRoomLevel(academy, roomId);
  if (!room || level >= MAX_ROOM_LEVEL) return null;
  return room.baseCost * (level + 1);
}

// Gold per day for all built levels together.
export function getRoomUpkeepTotal(academy: Academy): number {
  const totalLevels = ROOMS.reduce((sum, room) => sum + getRoomLevel(academy, room.id), 0);
  return totalLevels * ROOM_UPKEEP_PER_LEVEL;
}

// Multiplies what students learn in class: 1 with no library, 1.75 with a level 3 library.
export function getClassLearningBonus(academy: Academy): number {
  return 1 + LIBRARY_BONUS_PER_LEVEL * getRoomLevel(academy, "library");
}

// How many injury days one End Day removes.
export function getHealDaysPerDay(academy: Academy): number {
  return 1 + getRoomLevel(academy, "infirmary");
}

export function getStudentBedCount(academy: Academy): number {
  return BASE_STUDENT_BEDS + BEDS_PER_DORMS_LEVEL * getRoomLevel(academy, "dorms");
}

// Why a new student can't move in, or null when there is a free bed.
export function getDormsBlockedReason(studentCount: number, academy: Academy): string | null {
  const beds = getStudentBedCount(academy);
  if (studentCount < beds) return null;
  return `Dorms are full (${studentCount}/${beds} beds). Build more on the Academy tab.`;
}
