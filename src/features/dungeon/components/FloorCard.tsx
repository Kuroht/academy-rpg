import type { ChangeEvent } from "react";
import { getFloorPower, getFloorTier, MAX_MONSTERS_PER_FLOOR } from "../logic/floors";
import type { DangerLevel, DungeonFloor } from "../types";
import { MonsterGroupList } from "./MonsterGroupList";
import { SummonForm } from "./SummonForm";

const DANGER_LEVELS: DangerLevel[] = ["Easy", "Normal", "Hard"];

// One floor: header, power, danger setting, its monsters and the form to summon more.
type FloorCardProps = {
  floor: DungeonFloor;
  mana: number;
  isAway: boolean;
  onSetDanger: (floorNumber: number, dangerLevel: DangerLevel) => void;
  onSummon: (floorNumber: number, speciesId: string) => void;
  onDismiss: (floorNumber: number, speciesId: string) => void;
};

export function FloorCard({ floor, mana, isAway, onSetDanger, onSummon, onDismiss }: FloorCardProps) {
  const dangerSelectId = `danger-floor-${floor.number}`;

  function handleDangerChange(event: ChangeEvent<HTMLSelectElement>) {
    // The options come from DANGER_LEVELS, so the value is always a valid danger level.
    onSetDanger(floor.number, event.target.value as DangerLevel);
  }

  return (
    <article className="flex flex-col gap-3 rounded-lg border border-slate-700 bg-slate-800 p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold">
          Floor {floor.number} · {floor.theme} · Rank {getFloorTier(floor.number)}
        </h2>
        <p className="text-amber-300">Power {getFloorPower(floor)}</p>
      </div>

      <div className="flex items-center gap-2">
        <label htmlFor={dangerSelectId} className="text-slate-300">
          Danger level
        </label>
        <select
          id={dangerSelectId}
          value={floor.dangerLevel}
          onChange={handleDangerChange}
          className="rounded border border-slate-600 bg-slate-900 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-violet-300"
        >
          {DANGER_LEVELS.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>

      <p className="text-slate-300">
        Monsters: {floor.monsters.length}/{MAX_MONSTERS_PER_FLOOR}
      </p>
      <MonsterGroupList floor={floor} onDismiss={onDismiss} />
      <SummonForm
        floorNumber={floor.number}
        monsterCount={floor.monsters.length}
        mana={mana}
        isAway={isAway}
        onSummon={onSummon}
      />
    </article>
  );
}
