// Which student stats each teaching subject trains. Plain data, so adding a subject = adding a line.
import type { StudentStats } from "../../students";
import type { TeacherSubject } from "../../teachers";

export const SUBJECT_STATS: Record<TeacherSubject, (keyof StudentStats)[]> = {
  Combat: ["power", "agility"],
  Fire: ["magic", "power"],
  Water: ["magic", "mind"],
  Earth: ["power", "mind"],
  Wind: ["agility", "magic"],
  Light: ["mind", "magic"],
  Dark: ["magic", "mind"],
  Alchemy: ["mind"],
};
