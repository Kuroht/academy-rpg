// A place in the world the Sage can travel to in search of recruits.
export type WorldLocation = {
  id: string;
  name: string;
  description: string; // one short flavour line
  travelDays: number; // how many End Days the trip takes
  travelCost: number; // gold paid up front
  teacherChance: number; // 0 to 1: chance that each candidate found here is a teacher
  talentBonus: number; // how many rank steps a hidden talent can jump above the visible rank
};

// The Sage is away on a trip. Only one trip can happen at a time.
export type SageExpedition = {
  locationId: string;
  daysLeft: number; // when this reaches 0 the Sage is back
};
