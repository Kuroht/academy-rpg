import type { Student } from "../students";

// A party of students the player has chosen to send into one floor when the day ends.
export type PlannedRaid = {
  floorNumber: number;
  studentIds: string[];
  hasTeleportGuard: boolean; // the Sage cast Teleport Guard: a defeat hurts nobody
};

// What one raid changed. The game applies this to its own state.
export type RaidResult = {
  updatedStudents: Student[]; // every academy student after the raid, WITHOUT the ones who died
  fallen: Student[]; // students who died in this raid
  goldEarned: number;
  fameChange: number; // fame won on a victory minus fame lost per death (can be negative)
  reportLines: string[];
};
