import type { SageExpedition, WorldLocation } from "../types";
import { LocationCard } from "./LocationCard";

// The World tab: places to travel to. It only shows data it is given; the game decides what happens.
type WorldPanelProps = {
  locations: WorldLocation[];
  gold: number;
  expedition: SageExpedition | null;
  onTravel: (locationId: string) => void;
};

export function WorldPanel({ locations, gold, expedition, onTravel }: WorldPanelProps) {
  const isAway = expedition !== null;

  return (
    <div className="flex flex-col gap-3">
      {expedition && <TravelStatus expedition={expedition} locations={locations} />}

      <ul aria-label="World locations" className="flex flex-col gap-3">
        {locations.map((location) => (
          <li key={location.id}>
            <LocationCard
              location={location}
              blockedReason={getBlockedReason(isAway, gold, location)}
              onTravel={() => onTravel(location.id)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

// Explains why travelling is not possible right now, or null when the player may go.
function getBlockedReason(isAway: boolean, gold: number, location: WorldLocation): string | null {
  if (isAway) return "The Sage is away";
  if (gold < location.travelCost) return "Not enough gold";
  return null;
}

// "The Sage is travelling to X — N days left". Kept here because only WorldPanel uses it.
type TravelStatusProps = {
  expedition: SageExpedition;
  locations: WorldLocation[];
};

function TravelStatus({ expedition, locations }: TravelStatusProps) {
  const destination = locations.find((location) => location.id === expedition.locationId);
  const destinationName = destination ? destination.name : "a faraway place";
  const dayWord = expedition.daysLeft === 1 ? "day" : "days";

  return (
    <p
      role="status"
      className="rounded-lg border border-violet-500 bg-slate-800 p-4 text-violet-200"
    >
      The Sage is travelling to {destinationName} — {expedition.daysLeft} {dayWord} left
    </p>
  );
}
