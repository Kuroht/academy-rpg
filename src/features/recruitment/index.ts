// Public exports of the recruitment feature.
export { RecruitList } from "./components/RecruitList";
export { generateCandidates } from "./logic/generateCandidates";
export {
  APPRAISAL_MANA_COST,
  appraiseCandidate,
  candidateToStudent,
  candidateToTeacher,
} from "./logic/recruitment";
export type { RandomFunction } from "./logic/random";
export type { Candidate, StudentCandidate, TeacherCandidate } from "./types";
