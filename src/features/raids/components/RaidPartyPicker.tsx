import type { Student } from "../../students";
import { getStudentCombatPower, MAX_RAID_PARTY_SIZE } from "../logic/combat";

// Checkboxes to pick the raid party. Once the party is full, the other boxes are disabled.
type RaidPartyPickerProps = {
  availableStudents: Student[];
  selectedIds: string[];
  onToggle: (studentId: string) => void;
};

export function RaidPartyPicker({ availableStudents, selectedIds, onToggle }: RaidPartyPickerProps) {
  const isPartyFull = selectedIds.length >= MAX_RAID_PARTY_SIZE;

  return (
    <fieldset className="mt-3">
      <legend className="text-slate-300">Party (up to {MAX_RAID_PARTY_SIZE} students)</legend>
      {availableStudents.length === 0 && (
        <p className="py-1 text-slate-400">No students available right now.</p>
      )}
      {availableStudents.map((student) => {
        const isSelected = selectedIds.includes(student.id);
        return (
          <label key={student.id} className="flex items-center gap-2 py-1">
            <input
              type="checkbox"
              checked={isSelected}
              disabled={isPartyFull && !isSelected}
              onChange={() => onToggle(student.id)}
            />
            {student.name}
            <span className="text-slate-400">power {getStudentCombatPower(student).toFixed(1)}</span>
          </label>
        );
      })}
    </fieldset>
  );
}
