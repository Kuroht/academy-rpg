import type { DungeonFloor } from "../../dungeon";
import type { Student } from "../../students";
import type { PlannedRaid } from "../types";
import { PlannedRaidList } from "./PlannedRaidList";
import { RaidPlanForm } from "./RaidPlanForm";

// The Raids tab: plan student parties for today and see the ones already planned.
// It only shows data it is given; the game decides what happens.
type RaidPanelProps = {
  floors: DungeonFloor[];
  students: Student[];
  plannedRaids: PlannedRaid[];
  teleportBlockedReason: string | null;
  onPlan: (floorNumber: number, studentIds: string[]) => void;
  onCancel: (floorNumber: number) => void;
  onTeleportGuard: (floorNumber: number) => void;
};

export function RaidPanel({
  floors,
  students,
  plannedRaids,
  teleportBlockedReason,
  onPlan,
  onCancel,
  onTeleportGuard,
}: RaidPanelProps) {
  if (students.length === 0) {
    return (
      <p className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-slate-300">
        No students to send.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <RaidPlanForm floors={floors} students={students} plannedRaids={plannedRaids} onPlan={onPlan} />
      <PlannedRaidList
        plannedRaids={plannedRaids}
        floors={floors}
        students={students}
        teleportBlockedReason={teleportBlockedReason}
        onCancel={onCancel}
        onTeleportGuard={onTeleportGuard}
      />
    </div>
  );
}
