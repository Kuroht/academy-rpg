// The places the Sage can visit. Plain data: adding a place = adding an entry.
import type { WorldLocation } from "../types";

export const WORLD_LOCATIONS: WorldLocation[] = [
  {
    id: "ashvale",
    name: "Ashvale",
    description: "A village burned by goblins. Its orphans huddle in the ruins.",
    travelDays: 1,
    travelCost: 20,
    teacherChance: 0.1,
    talentBonus: 2,
  },
  {
    id: "port-merrow-slums",
    name: "Port Merrow Slums",
    description: "Crowded alleys by the harbour, full of thieves, beggars and hungry kids.",
    travelDays: 2,
    travelCost: 40,
    teacherChance: 0.2,
    talentBonus: 3,
  },
  {
    id: "ironhold-battlefield",
    name: "Ironhold Battlefield",
    description: "An old war zone where veterans and deserters still wander.",
    travelDays: 2,
    travelCost: 50,
    teacherChance: 0.6,
    talentBonus: 2,
  },
  {
    id: "ruined-tower-of-velm",
    name: "Ruined Tower of Velm",
    description: "Hermits, exiled mages and cursed children hide among its broken stairs.",
    travelDays: 3,
    travelCost: 80,
    teacherChance: 0.4,
    talentBonus: 5,
  },
];

// Finds a location by its id. Returns undefined if the id is unknown.
export function findLocation(locationId: string): WorldLocation | undefined {
  return WORLD_LOCATIONS.find((location) => location.id === locationId);
}
