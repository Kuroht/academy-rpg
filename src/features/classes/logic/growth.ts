// Class rules: who may join a class and how much students grow each school day.
// Plain TypeScript, no React.
import { getRankIndex } from "../../../shared/lib/ranks";
import type { Rank } from "../../../shared/lib/ranks";
import type { Student, StudentStats } from "../../students";
import type { Teacher } from "../../teachers";
import { SUBJECT_STATS } from "./subjects";

export const MAX_STUDENTS_PER_TEACHER = 5;
export const BASE_DAILY_GAIN = 0.1;
// Studying alone is slow, but it trains every stat.
export const SELF_STUDY_DAILY_GAIN = 0.02;

const ALL_STATS: (keyof StudentStats)[] = ["power", "magic", "mind", "agility"];

// A better teacher teaches faster: F is x1, SSS is x9.
function getTeacherMultiplier(teacherRank: Rank): number {
  return getRankIndex(teacherRank) + 1;
}

// A student with more talent learns faster: F is x0.5, S is x2, SSS is x2.5.
function getTalentMultiplier(talentRank: Rank): number {
  return 0.5 + getRankIndex(talentRank) * 0.25;
}

// How many students attend this teacher's class.
export function countStudentsInClass(students: Student[], teacherId: string): number {
  return students.filter((student) => student.teacherId === teacherId).length;
}

// A class has a limited number of seats.
export function canJoinClass(students: Student[], teacherId: string): boolean {
  return countStudentsInClass(students, teacherId) < MAX_STUDENTS_PER_TEACHER;
}

// One day of learning. Returns a NEW student; the original is never changed.
// With no teacher (self-study) every stat grows a little.
export function trainStudent(student: Student, teacher: Teacher | null): Student {
  const talentMultiplier = getTalentMultiplier(student.talentRank);
  const stats = { ...student.stats };

  if (teacher === null) {
    ALL_STATS.forEach((statName) => {
      stats[statName] += SELF_STUDY_DAILY_GAIN * talentMultiplier;
    });
    return { ...student, stats };
  }

  const gain = BASE_DAILY_GAIN * getTeacherMultiplier(teacher.rank) * talentMultiplier;
  SUBJECT_STATS[teacher.subject].forEach((statName) => {
    stats[statName] += gain;
  });
  return { ...student, stats };
}

type ClassesDayResult = {
  students: Student[];
  reportLines: string[];
};

// Runs one school day of classes for everyone. Restday: nobody learns.
export function runClassesDay(
  students: Student[],
  teachers: Teacher[],
  isRestday: boolean,
): ClassesDayResult {
  if (isRestday) {
    return { students, reportLines: ["Restday: no classes today."] };
  }

  // A student whose teacher is gone studies alone.
  const findTeacher = (student: Student) =>
    teachers.find((teacher) => teacher.id === student.teacherId) ?? null;
  const trainedStudents = students.map((student) => trainStudent(student, findTeacher(student)));

  const reportLines = teachers
    .map((teacher) => ({ teacher, count: countStudentsInClass(students, teacher.id) }))
    .filter((entry) => entry.count > 0)
    .map((entry) => {
      const studentWord = entry.count === 1 ? "student" : "students";
      return `${entry.teacher.name} taught ${entry.teacher.subject} to ${entry.count} ${studentWord}.`;
    });

  const selfStudyCount = students.filter((student) => findTeacher(student) === null).length;
  if (selfStudyCount > 0) {
    const studentWord = selfStudyCount === 1 ? "student" : "students";
    reportLines.push(`${selfStudyCount} ${studentWord} studied on their own.`);
  }

  return { students: trainedStudents, reportLines };
}
