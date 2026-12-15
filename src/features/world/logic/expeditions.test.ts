import { describe, expect, it } from "vitest";
import { advanceExpedition, startExpedition } from "./expeditions";
import { WORLD_LOCATIONS } from "./locations";

const ASHVALE = WORLD_LOCATIONS[0];
const TOWER = WORLD_LOCATIONS[3];

describe("startExpedition", () => {
  it("starts with the full travel time", () => {
    expect(startExpedition(TOWER)).toEqual({ locationId: TOWER.id, daysLeft: 3 });
  });
});

describe("advanceExpedition", () => {
  it("counts one day down while the Sage is still travelling", () => {
    const result = advanceExpedition({ locationId: TOWER.id, daysLeft: 3 });
    expect(result.expedition).toEqual({ locationId: TOWER.id, daysLeft: 2 });
    expect(result.arrivedLocationId).toBeNull();
  });

  it("brings the Sage back when the last day is over", () => {
    const result = advanceExpedition({ locationId: ASHVALE.id, daysLeft: 1 });
    expect(result.expedition).toBeNull();
    expect(result.arrivedLocationId).toBe(ASHVALE.id);
  });

  it("does not change the original expedition", () => {
    const expedition = { locationId: TOWER.id, daysLeft: 3 };
    advanceExpedition(expedition);
    expect(expedition.daysLeft).toBe(3);
  });

  it("takes exactly travelDays days to return", () => {
    let expedition: ReturnType<typeof startExpedition> | null = startExpedition(TOWER);
    let days = 0;
    while (expedition) {
      expedition = advanceExpedition(expedition).expedition;
      days += 1;
    }
    expect(days).toBe(TOWER.travelDays);
  });
});
