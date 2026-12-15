import type { WorldLocation } from "../types";

// Shows one place: description, travel time, cost and a "Travel here" button.
// blockedReason is a short text like "Not enough gold". When set, the button is disabled.
type LocationCardProps = {
  location: WorldLocation;
  blockedReason: string | null;
  onTravel: () => void;
};

export function LocationCard({ location, blockedReason, onTravel }: LocationCardProps) {
  const isBlocked = blockedReason !== null;

  return (
    <article className="rounded-lg border border-slate-700 bg-slate-800 p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold">{location.name}</h2>
        <p className="text-amber-300">{location.travelCost} gold</p>
      </div>
      <p className="text-slate-400">{location.description}</p>
      <p className="mb-3 text-slate-300">
        Travel time: {location.travelDays} {location.travelDays === 1 ? "day" : "days"}
      </p>
      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={isBlocked}
          onClick={onTravel}
          aria-label={`Travel to ${location.name}`}
          className="rounded-lg bg-violet-600 px-4 py-2 font-bold hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
        >
          Travel here
        </button>
        {isBlocked && <p className="text-sm text-red-300">{blockedReason}</p>}
      </div>
    </article>
  );
}
