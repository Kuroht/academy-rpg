import type { FallenStudent, Student } from "../types";
import { FallenList } from "./FallenList";
import { StudentCard } from "./StudentCard";

// Lists all students (or a friendly message when there are none), then the fallen ones.
type StudentListProps = {
  students: Student[];
  fallenStudents: FallenStudent[];
};

export function StudentList({ students, fallenStudents }: StudentListProps) {
  return (
    <div>
      {students.length === 0 ? (
        <p className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-slate-300">
          No students yet. The Sage should go find some disciples.
        </p>
      ) : (
        <ul aria-label="Students" className="flex flex-col gap-3">
          {students.map((student) => (
            <li key={student.id}>
              <StudentCard student={student} />
            </li>
          ))}
        </ul>
      )}
      <FallenList fallenStudents={fallenStudents} />
    </div>
  );
}
