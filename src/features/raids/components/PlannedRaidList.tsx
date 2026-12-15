import type { DungeonFloor } from "../../dungeon";
import type { Student } from "../../students";
import type { PlannedRaid } from "../types";
import { PlannedRaidItem } from "./PlannedRaidItem";

// The raids that will leave when the day ends, or a message when there are none.
type PlannedRaidListProps = {
  plannedRaids: PlannedRaid[];
  floors: DungeonFloor[];
  students: Student[];
  teleportBlockedReason: string | null;
  onCancel: (floorNumber: number) => void;
  onTeleportGuard: (floorNumber: number) => void;
};

export function PlannedRaidList({
  plannedRaids,
  floors,
  students,
  teleportBlockedReason,
  onCancel,
  onTeleportGuard,
}: PlannedRaidListProps) {
  return (
    <section aria-labelledby="planned-raids-heading">
      <h2 id="planned-raids-heading" className="mb-2 text-lg font-bold">
        Planned raids
      </h2>
      {plannedRaids.length === 0 ? (
        <p className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-slate-300">
          No raids planned for today.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {plannedRaids.map((raid) => (
            <li key={raid.floorNumber}>
              <PlannedRaidItem
                raid={raid}
                floor={floors.find((floor) => floor.number === raid.floorNumber)}
                students={students}
                teleportBlockedReason={teleportBlockedReason}
                onCancel={onCancel}
                onTeleportGuard={onTeleportGuard}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
