// Small lists of names, stories and salaries used to build random candidates. Plain data.
import type { Rank } from "../../../shared/lib/ranks";
import type { TeacherSubject } from "../../teachers";

export const CANDIDATE_NAMES = [
  "Mira", "Tobin", "Elsa", "Kael", "Nessa", "Orin", "Pip", "Sable",
  "Dara", "Joss", "Wren", "Harl", "Isolde", "Fenn", "Maren", "Cato",
];

export const STUDENT_BACKGROUNDS = [
  "Orphan who survived on scraps",
  "Street thief with quick hands",
  "Farm child who set the barn on fire by accident",
  "Runaway who heard rumours of a magic school",
  "Shy kid who talks to birds",
];

export const TEACHER_BACKGROUNDS = [
  "Veteran with more scars than stories",
  "Exiled mage who will not say why",
  "Wandering hermit with a long beard",
  "Deserter looking for an honest job",
  "Former court tutor who lost the king's favour",
];

export const TEACHER_SUBJECTS: TeacherSubject[] = [
  "Combat", "Fire", "Water", "Earth", "Wind", "Light", "Dark", "Alchemy",
];

// Teachers ask for gold per day based on the rank they CLAIM, not their true rank.
// That is why a hidden master can be cheap.
export const SALARY_BY_CLAIMED_RANK: Record<Rank, number> = {
  F: 5,
  E: 8,
  D: 12,
  C: 15,
  B: 20,
  A: 30,
  S: 45,
  SS: 70,
  SSS: 100,
};
