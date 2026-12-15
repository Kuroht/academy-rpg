import type { DungeonFloor } from "../../dungeon";
import { SPELLS, SpellButton } from "../../sage";
import type { Student } from "../../students";
import { getMonsterPower, getPartyPower } from "../logic/combat";
import { getFloorLabel } from "../logic/floorLabel";
import { getRaidOdds } from "../logic/odds";
import type { PlannedRaid } from "../types";

// One planned raid: where it goes, who is in it, how it looks, a Teleport Guard and a Cancel button.
type PlannedRaidItemProps = {
  raid: PlannedRaid;
  floor: DungeonFloor | undefined;
  students: Student[];
  teleportBlockedReason: string | null;
  onCancel: (floorNumber: number) => void;
  onTeleportGuard: (floorNumber: number) => void;
};

export function PlannedRaidItem({
  raid,
  floor,
  students,
  teleportBlockedReason,
  onCancel,
  onTeleportGuard,
}: PlannedRaidItemProps) {
  // A student who died or left is simply not listed.
  const members = students.filter((student) => raid.studentIds.includes(student.id));
  const memberNames = members.map((student) => student.name).join(", ");
  const title = floor ? getFloorLabel(floor) : `Floor ${raid.floorNumber} (gone)`;
  const oddsText = floor ? getRaidOdds(getPartyPower(members), getMonsterPower(floor)) : "";

  return (
    <article className="flex items-start justify-between gap-2 rounded-lg border border-slate-700 bg-slate-800 p-3">
      <div>
        <h3 className="font-bold">{title}</h3>
        <p className="text-slate-300">Party: {memberNames}</p>
        {oddsText && <p className="text-slate-400">{oddsText}</p>}
        {raid.hasTeleportGuard ? (
          <p className="font-bold text-violet-300">Guarded by teleport</p>
        ) : (
          <div className="mt-2">
            <SpellButton
              label="Teleport Guard"
              manaCost={SPELLS.teleportGuard.manaCost}
              blockedReason={teleportBlockedReason}
              ariaLabel={`Teleport Guard for raid on floor ${raid.floorNumber}`}
              onCast={() => onTeleportGuard(raid.floorNumber)}
            />
          </div>
        )}
      </div>
      <button
        type="button"
        aria-label={`Cancel raid on floor ${raid.floorNumber}`}
        onClick={() => onCancel(raid.floorNumber)}
        className="rounded-lg bg-slate-700 px-3 py-1 font-bold hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-300"
      >
        Cancel
      </button>
      {/* The guard's mana is already spent, so warn that cancelling wastes it. */}
      {raid.hasTeleportGuard && (
        <p className="w-full text-sm text-slate-400">Cancelling loses the Teleport Guard.</p>
      )}
    </article>
  );
}
