import { useState } from "react";
import type { ChangeEvent } from "react";
import type { DungeonFloor } from "../../dungeon";
import { isStudentHealthy } from "../../students";
import type { Student } from "../../students";
import { getRaidBlockedReason } from "../logic/blockedReason";
import { getMonsterPower, getPartyPower } from "../logic/combat";
import { getFloorLabel } from "../logic/floorLabel";
import { getRaidOdds } from "../logic/odds";
import type { PlannedRaid } from "../types";
import { RaidPartyPicker } from "./RaidPartyPicker";

// Form to plan one raid: pick a free floor and up to four available students.
type RaidPlanFormProps = {
  floors: DungeonFloor[];
  students: Student[];
  plannedRaids: PlannedRaid[];
  onPlan: (floorNumber: number, studentIds: string[]) => void;
};

export function RaidPlanForm({ floors, students, plannedRaids, onPlan }: RaidPlanFormProps) {
  const [chosenFloorNumber, setChosenFloorNumber] = useState<number | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Only floors without a raid today, and students who are healthy and not already going.
  const freeFloors = floors.filter(
    (floor) => !plannedRaids.some((raid) => raid.floorNumber === floor.number),
  );
  const plannedIds = plannedRaids.flatMap((raid) => raid.studentIds);
  const availableStudents = students.filter(
    (student) => isStudentHealthy(student) && !plannedIds.includes(student.id),
  );

  // The chosen floor may have just been planned, so fall back to the first free one.
  const floor = freeFloors.find((item) => item.number === chosenFloorNumber) ?? freeFloors[0];
  // Only count picks that are still available (a picked student may have been planned elsewhere).
  const party = availableStudents.filter((student) => selectedIds.includes(student.id));
  const partyIds = party.map((student) => student.id);
  const blockedReason = getRaidBlockedReason(freeFloors.length, availableStudents.length, party.length);

  function handleFloorChange(event: ChangeEvent<HTMLSelectElement>) {
    setChosenFloorNumber(Number(event.target.value));
  }

  // Starts from the still-valid picks, so stale ids are dropped on the next click.
  function toggleStudent(studentId: string) {
    if (partyIds.includes(studentId)) {
      setSelectedIds(partyIds.filter((id) => id !== studentId));
      return;
    }
    setSelectedIds([...partyIds, studentId]);
  }

  function handlePlan() {
    if (!floor) return;
    onPlan(floor.number, partyIds);
    setSelectedIds([]);
  }

  return (
    <section className="rounded-lg border border-slate-700 bg-slate-800 p-4">
      <h2 className="mb-2 text-lg font-bold">Plan a raid</h2>
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor="raid-floor" className="text-slate-300">
          Floor
        </label>
        <select
          id="raid-floor"
          value={floor?.number ?? ""}
          onChange={handleFloorChange}
          disabled={freeFloors.length === 0}
          className="rounded border border-slate-600 bg-slate-900 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-violet-300"
        >
          {freeFloors.map((item) => (
            <option key={item.number} value={item.number}>
              {getFloorLabel(item)}
            </option>
          ))}
        </select>
      </div>

      <RaidPartyPicker
        availableStudents={availableStudents}
        selectedIds={partyIds}
        onToggle={toggleStudent}
      />

      {floor && party.length > 0 && (
        <p className="mt-2 text-slate-300">
          {getRaidOdds(getPartyPower(party), getMonsterPower(floor))}
        </p>
      )}
      <button
        type="button"
        disabled={blockedReason !== null}
        onClick={handlePlan}
        className="mt-3 rounded-lg bg-violet-600 px-4 py-1 font-bold hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
      >
        Plan raid
      </button>
      {blockedReason && <p className="mt-2 text-sm text-red-300">{blockedReason}</p>}
    </section>
  );
}
