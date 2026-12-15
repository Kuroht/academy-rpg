// Rules for the Sage's trips. Plain TypeScript, no React.
import type { SageExpedition, WorldLocation } from "../types";

// The Sage leaves for a location. The gold is paid by the caller.
export function startExpedition(location: WorldLocation): SageExpedition {
  return { locationId: location.id, daysLeft: location.travelDays };
}

export type ExpeditionDayResult = {
  expedition: SageExpedition | null; // null = the Sage is back (or was never away)
  arrivedLocationId: string | null; // set only on the day the Sage returns
};

// One day passes. When the last day is over the Sage is back and the expedition ends.
export function advanceExpedition(expedition: SageExpedition): ExpeditionDayResult {
  const daysLeft = expedition.daysLeft - 1;

  if (daysLeft <= 0) {
    return { expedition: null, arrivedLocationId: expedition.locationId };
  }

  return { expedition: { ...expedition, daysLeft }, arrivedLocationId: null };
}
