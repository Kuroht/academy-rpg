import { getNextLevelCost, getRoomLevel, MAX_ROOM_LEVEL } from "../logic/rooms";
import type { RoomDefinition } from "../logic/rooms";
import type { Academy } from "../types";

// Shows one room: its level, what the next level gives, and a Build/Upgrade button.
// When the button is disabled the reason is written next to it.
type RoomCardProps = {
  room: RoomDefinition;
  academy: Academy;
  gold: number;
  onBuild: () => void;
};

export function RoomCard({ room, academy, gold, onBuild }: RoomCardProps) {
  const level = getRoomLevel(academy, room.id);
  const cost = getNextLevelCost(academy, room.id);
  const blockedReason = getBlockedReason(cost, gold);
  const verb = level === 0 ? "Build" : "Upgrade";

  return (
    <article className="rounded-lg border border-slate-700 bg-slate-800 p-4">
      <h2 className="text-lg font-bold">{room.name}</h2>
      <p className="text-slate-400">{room.effectPerLevel}</p>
      <p className="mt-2 font-bold text-violet-300">
        Level {level} / {MAX_ROOM_LEVEL}
      </p>
      {cost !== null && (
        <p className="text-slate-300">
          Next level: {room.describeLevel(level + 1)}
        </p>
      )}

      <div className="mt-3 flex flex-col items-start gap-1">
        <button
          type="button"
          disabled={cost === null || blockedReason !== null}
          onClick={onBuild}
          aria-label={`${verb} ${room.name}`}
          className="rounded-lg bg-violet-600 px-4 py-2 font-bold hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
        >
          {cost === null ? "Max level" : `${verb} — ${cost} gold`}
        </button>
        {blockedReason && <p className="text-sm text-red-300">{blockedReason}</p>}
      </div>
    </article>
  );
}

// Why the button is disabled. At max level the button itself already says "Max level",
// so only missing gold needs an extra message.
function getBlockedReason(cost: number | null, gold: number): string | null {
  if (cost === null) return null;
  if (gold < cost) return `Not enough gold (${gold} / ${cost}).`;
  return null;
}
