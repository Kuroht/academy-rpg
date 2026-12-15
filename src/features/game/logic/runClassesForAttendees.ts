// Classes for students who can attend. The classes feature knows nothing about raids or injuries.
import { runClassesDay } from "../../classes";
import type { PlannedRaid } from "../../raids";
import { isStudentHealthy } from "../../students";
import type { Student } from "../../students";
import type { Teacher } from "../../teachers";

// Injured students and students leaving on a raid skip class and keep their stats.
// Only the students who attend are taught (and counted in the report); then everyone is
// put back together in their original order.
export function runClassesForAttendees(
  students: Student[],
  teachers: Teacher[],
  plannedRaids: PlannedRaid[],
  isRestday: boolean,
) {
  const raidingIds = plannedRaids.flatMap((raid) => raid.studentIds);
  const canAttend = (student: Student) =>
    isStudentHealthy(student) && !raidingIds.includes(student.id);

  const classesDay = runClassesDay(students.filter(canAttend), teachers, isRestday);
  const taughtById = new Map(classesDay.students.map((student) => [student.id, student]));

  return {
    students: students.map((student) => taughtById.get(student.id) ?? student),
    reportLines: classesDay.reportLines,
  };
}
