import type { Rank } from "../../shared/lib/ranks";

// The four basic numbers that describe how strong a student is.
export type StudentStats = {
  power: number;
  magic: number;
  mind: number;
  agility: number;
};

export type Student = {
  id: string;
  name: string;
  background: string; // one short story line, e.g. "Orphan found in a burned village"
  rank: Rank;
  level: number;
  stats: StudentStats;
};
