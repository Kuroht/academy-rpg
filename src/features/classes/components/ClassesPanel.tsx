import type { Student } from "../../students";
import type { Teacher } from "../../teachers";
import { MAX_STUDENTS_PER_TEACHER } from "../logic/growth";
import { ClassSection } from "./ClassSection";

// The Classes tab: every teacher's class plus self-study, with a way to move students around.
type ClassesPanelProps = {
  students: Student[];
  teachers: Teacher[];
  onAssign: (studentId: string, teacherId: string | null) => void;
};

export function ClassesPanel({ students, teachers, onAssign }: ClassesPanelProps) {
  if (students.length === 0) {
    return (
      <p className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-slate-300">
        No students to assign yet.
      </p>
    );
  }

  // A student whose teacher no longer exists is shown (and trained) as self-study.
  const teacherIds = teachers.map((teacher) => teacher.id);
  const selfStudyStudents = students.filter(
    (student) => student.teacherId === null || !teacherIds.includes(student.teacherId),
  );

  return (
    <div className="flex flex-col gap-3">
      {teachers.length === 0 && (
        <p className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-slate-300">
          No teachers yet — students can only study on their own.
        </p>
      )}
      {teachers.map((teacher) => {
        const classStudents = students.filter((student) => student.teacherId === teacher.id);
        const title = `${teacher.name} — ${teacher.subject} (${classStudents.length}/${MAX_STUDENTS_PER_TEACHER})`;
        return (
          <ClassSection
            key={teacher.id}
            title={title}
            classStudents={classStudents}
            allStudents={students}
            teachers={teachers}
            onAssign={onAssign}
          />
        );
      })}
      <ClassSection
        title="Self-study"
        classStudents={selfStudyStudents}
        allStudents={students}
        teachers={teachers}
        onAssign={onAssign}
      />
    </div>
  );
}
