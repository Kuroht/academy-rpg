import type { Student } from "../types";
import { StudentCard } from "./StudentCard";

// Lists all students, or a friendly message when the academy has none yet.
type StudentListProps = {
  students: Student[];
};

export function StudentList({ students }: StudentListProps) {
  if (students.length === 0) {
    return (
      <p className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-slate-300">
        No students yet. The Sage should go find some disciples.
      </p>
    );
  }

  return (
    <ul aria-label="Students" className="flex flex-col gap-3">
      {students.map((student) => (
        <li key={student.id}>
          <StudentCard student={student} />
        </li>
      ))}
    </ul>
  );
}
