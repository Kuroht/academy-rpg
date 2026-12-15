// Why a raid can't be planned right now. Plain TypeScript so it can be tested.
import { MAX_RAID_PARTY_SIZE } from "./combat";

// Returns a short reason to show the player, or null when the raid can be planned.
export function getRaidBlockedReason(
  freeFloorCount: number,
  availableCount: number,
  pickedCount: number,
): string | null {
  if (freeFloorCount === 0) return "Every floor already has a raid planned";
  if (availableCount === 0) return "No students are available (injured or already raiding)";
  if (pickedCount === 0) return "Pick at least one student";
  if (pickedCount > MAX_RAID_PARTY_SIZE) return `Too many students (max ${MAX_RAID_PARTY_SIZE})`;
  return null;
}
