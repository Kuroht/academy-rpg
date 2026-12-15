import type { DangerLevel, Dungeon, FloorTheme } from "../types";
import { DigFloorForm } from "./DigFloorForm";
import { FloorCard } from "./FloorCard";

// The Dungeon tab: every floor (floor 1 on top) and the form to dig a new one.
// It only shows data it is given; the game decides what happens.
type DungeonPanelProps = {
  dungeon: Dungeon;
  mana: number;
  isAway: boolean;
  onDig: (theme: FloorTheme) => void;
  onSummon: (floorNumber: number, speciesId: string) => void;
  onDismiss: (floorNumber: number, speciesId: string) => void;
  onSetDanger: (floorNumber: number, dangerLevel: DangerLevel) => void;
};

export function DungeonPanel({
  dungeon,
  mana,
  isAway,
  onDig,
  onSummon,
  onDismiss,
  onSetDanger,
}: DungeonPanelProps) {
  // There is always at least one floor, but an empty list must not crash the screen.
  const nextFloorNumber = dungeon.floors.length + 1;

  return (
    <div className="flex flex-col gap-3">
      {isAway && (
        <p
          role="status"
          className="rounded-lg border border-violet-500 bg-slate-800 p-4 text-violet-200"
        >
          The Sage is away — he can't dig or summon until he returns.
        </p>
      )}

      <ul aria-label="Dungeon floors" className="flex flex-col gap-3">
        {dungeon.floors.map((floor) => (
          <li key={floor.number}>
            <FloorCard
              floor={floor}
              mana={mana}
              isAway={isAway}
              onSetDanger={onSetDanger}
              onSummon={onSummon}
              onDismiss={onDismiss}
            />
          </li>
        ))}
      </ul>

      <DigFloorForm nextFloorNumber={nextFloorNumber} mana={mana} isAway={isAway} onDig={onDig} />
    </div>
  );
}
