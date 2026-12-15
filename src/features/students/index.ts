// Public exports of the students feature.
export { StudentList } from "./components/StudentList";
export { healStudents, isStudentHealthy } from "./logic/health";
export { getStudentUpkeepTotal, STARTING_STUDENTS } from "./logic/students";
export { getLearningMultiplier, getTalentMultiplier } from "./logic/talent";
export type { FallenStudent, Student, StudentStats } from "./types";
