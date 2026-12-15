import { RankBadge } from "../../../shared/components/RankBadge";
import { countMonstersBySpecies } from "../logic/floors";
import type { DungeonFloor } from "../types";

// The monsters of one floor, grouped by species ("Giant Rat ×3"), each with a "Dismiss one" button.
// Shows an empty message when the floor has no monsters.
type MonsterGroupListProps = {
  floor: DungeonFloor;
  onDismiss: (floorNumber: number, speciesId: string) => void;
};

export function MonsterGroupList({ floor, onDismiss }: MonsterGroupListProps) {
  const groups = countMonstersBySpecies(floor);
  if (groups.length === 0) {
    return <p className="text-slate-400">No monsters yet.</p>;
  }

  return (
    <ul aria-label={`Monsters on floor ${floor.number}`} className="flex flex-col gap-2">
      {groups.map((group) => (
        <li key={group.species.id} className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            {group.species.name} ×{group.count}
            <RankBadge rank={group.species.rank} />
          </span>
          <button
            type="button"
            onClick={() => onDismiss(floor.number, group.species.id)}
            aria-label={`Dismiss one ${group.species.name} from floor ${floor.number}`}
            className="rounded-lg bg-slate-700 px-3 py-1 text-sm hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-300"
          >
            Dismiss one
          </button>
        </li>
      ))}
    </ul>
  );
}
