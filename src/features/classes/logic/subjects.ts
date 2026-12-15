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

// Every subject, for dropdowns. Taken from SUBJECT_STATS so a new subject shows up automatically.
// The cast is safe because the keys of that record are exactly the TeacherSubject values.
export const TEACHER_SUBJECTS = Object.keys(SUBJECT_STATS) as TeacherSubject[];
