// One day of the Sage's world trip, as part of End Day.
import { generateCandidates } from "../../recruitment";
import type { Candidate, RandomFunction } from "../../recruitment";
import { advanceExpedition, findLocation } from "../../world";
import type { SageExpedition } from "../../world";

type ExpeditionDayResult = {
  expedition: SageExpedition | null;
  newCandidates: Candidate[];
  reportLines: string[];
};

// Still travelling, or back with recruits. Does nothing when the Sage is at home.
export function runExpeditionDay(
  expedition: SageExpedition | null,
  nextRecruitNumber: number,
  random: RandomFunction,
): ExpeditionDayResult {
  if (expedition === null) {
    return { expedition: null, newCandidates: [], reportLines: [] };
  }

  const result = advanceExpedition(expedition);
  const location = findLocation(expedition.locationId);
  // An unknown location should never happen; if it does, the trip simply ends.
  if (!location) {
    return {
      expedition: null,
      newCandidates: [],
      reportLines: ["The Sage got lost and returns empty-handed."],
    };
  }

  if (result.expedition) {
    const daysLeft = result.expedition.daysLeft;
    const dayWord = daysLeft === 1 ? "day" : "days";
    const line = `The Sage is travelling to ${location.name} (${daysLeft} ${dayWord} left).`;
    return { expedition: result.expedition, newCandidates: [], reportLines: [line] };
  }

  const newCandidates = generateCandidates(location, random, nextRecruitNumber);
  const recruitWord = newCandidates.length === 1 ? "recruit" : "recruits";
  const line = `The Sage returns from ${location.name} with ${newCandidates.length} possible ${recruitWord}.`;
  return { expedition: null, newCandidates, reportLines: [line] };
}
