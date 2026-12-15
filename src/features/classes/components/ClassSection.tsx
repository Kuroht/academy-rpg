import type { Student } from "../../students";
import type { Teacher } from "../../teachers";
import { StudentClassSelect } from "./StudentClassSelect";

// One group of students: a teacher's class, or the self-study group (title only).
// Each student row has the dropdown to move them somewhere else.
type ClassSectionProps = {
  title: string;
  classStudents: Student[];
  allStudents: Student[];
  teachers: Teacher[];
  onAssign: (studentId: string, teacherId: string | null) => void;
};

export function ClassSection({
  title,
  classStudents,
  allStudents,
  teachers,
  onAssign,
}: ClassSectionProps) {
  return (
    <section
      aria-label={title}
      className="rounded-lg border border-slate-700 bg-slate-800 p-4"
    >
      <h2 className="mb-2 font-bold">{title}</h2>
      {classStudents.length === 0 ? (
        <p className="text-slate-400">Nobody here.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {classStudents.map((student) => (
            <li key={student.id} className="flex items-center justify-between gap-2">
              <span>{student.name}</span>
              <StudentClassSelect
                student={student}
                students={allStudents}
                teachers={teachers}
                onAssign={onAssign}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
