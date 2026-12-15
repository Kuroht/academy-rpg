import type { Rank } from "../../shared/lib/ranks";
import type { StudentStats } from "../students";
import type { TeacherSubject } from "../teachers";

// Fields every candidate has, whether student or teacher.
type CandidateBase = {
  id: string;
  name: string;
  background: string; // one short story line
  appraised: boolean; // true once the Sage has used Appraisal; reveals the hidden rank
};

// A young person who could become a student.
export type StudentCandidate = CandidateBase & {
  kind: "student";
  rank: Rank; // visible: current ability
  talentRank: Rank; // hidden until appraised: how strong they can become
  stats: StudentStats;
};

// An adult who could become a teacher.
export type TeacherCandidate = CandidateBase & {
  kind: "teacher";
  subject: TeacherSubject;
  claimedRank: Rank; // visible: how good they look. The salary is based on this.
  trueRank: Rank; // hidden until appraised: how good they really are
  dailySalary: number;
};

// A candidate is EITHER a student OR a teacher. The `kind` field tells them apart:
// after checking `candidate.kind === "teacher"`, TypeScript knows the teacher-only fields exist.
export type Candidate = StudentCandidate | TeacherCandidate;
