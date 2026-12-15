import type { Rank } from "../../shared/lib/ranks";

// What a teacher can teach. Each subject matches a magic school (or fighting / potion making).
export type TeacherSubject =
  | "Combat"
  | "Fire"
  | "Water"
  | "Earth"
  | "Wind"
  | "Light"
  | "Dark"
  | "Alchemy";

export type Teacher = {
  id: string;
  name: string;
  background: string; // one short story line, e.g. "Retired knight"
  subject: TeacherSubject;
  rank: Rank;
  dailySalary: number; // gold paid every day
};
