// Classes for students who can attend. The classes feature knows nothing about raids or injuries.
import { runClassesDay } from "../../classes";
import type { PlannedRaid } from "../../raids";
import { isStudentHealthy } from "../../students";
import type { Student } from "../../students";
import type { Teacher } from "../../teachers";

// Students who go to class today: healthy, and not leaving on a raid.
export function getAttendingStudents(students: Student[], plannedRaids: PlannedRaid[]): Student[] {
  const raidingIds = plannedRaids.flatMap((raid) => raid.studentIds);
  return students.filter((student) => isStudentHealthy(student) && !raidingIds.includes(student.id));
}

// Injured students and students leaving on a raid skip class and keep their stats.
// Only the students who attend are taught (and counted in the report); then everyone is
// put back together in their original order.
export function runClassesForAttendees(
  students: Student[],
  teachers: Teacher[],
  plannedRaids: PlannedRaid[],
  isRestday: boolean,
  learningBonus = 1,
) {
  const attending = getAttendingStudents(students, plannedRaids);
  const classesDay = runClassesDay(attending, teachers, isRestday, learningBonus);
  const taughtById = new Map(classesDay.students.map((student) => [student.id, student]));

  return {
    students: students.map((student) => taughtById.get(student.id) ?? student),
    reportLines: classesDay.reportLines,
  };
}
