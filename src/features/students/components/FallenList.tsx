import type { FallenStudent } from "../types";
import { RankBadge } from "../../../shared/components/RankBadge";
import { SPELLS, SpellButton } from "../../sage";
import { UndeadBadge } from "./UndeadBadge";

// A memorial for students who died in raids, with the two ways to bring them back.
// Not shown at all when nobody has fallen.
type FallenListProps = {
  fallenStudents: FallenStudent[];
  reviveBlockedReason: string | null;
  raiseBlockedReason: string | null;
  onRevive: (studentId: string) => void;
  onRaise: (studentId: string) => void;
};

export function FallenList({
  fallenStudents,
  reviveBlockedReason,
  raiseBlockedReason,
  onRevive,
  onRaise,
}: FallenListProps) {
  if (fallenStudents.length === 0) return null;

  return (
    <section aria-labelledby="fallen-heading" className="mt-6">
      <h2 id="fallen-heading" className="mb-2 text-lg font-bold">
        Fallen
      </h2>
      <ul className="flex flex-col gap-2">
        {fallenStudents.map((fallen) => (
          <li
            key={fallen.student.id}
            className="rounded-lg border border-slate-700 bg-slate-800 p-3"
          >
            <p className="font-bold">
              {fallen.student.name} <RankBadge rank={fallen.student.rank} />{" "}
              {fallen.student.isUndead && <UndeadBadge />}
            </p>
            <p className="text-slate-400">
              Died on floor {fallen.floorNumber}, day {fallen.diedOnDay}
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <SpellButton
                label="Revive"
                manaCost={SPELLS.revive.manaCost}
                blockedReason={reviveBlockedReason}
                ariaLabel={`Revive ${fallen.student.name}`}
                onCast={() => onRevive(fallen.student.id)}
              />
              <SpellButton
                label="Raise as undead"
                manaCost={SPELLS.raise.manaCost}
                blockedReason={raiseBlockedReason}
                ariaLabel={`Raise ${fallen.student.name} as undead`}
                onCast={() => onRaise(fallen.student.id)}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
