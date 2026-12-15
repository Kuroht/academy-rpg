import type { Teacher } from "../types";
import { TeacherCard } from "./TeacherCard";

// Lists all teachers, or a friendly message when the academy has none yet.
type TeacherListProps = {
  teachers: Teacher[];
};

export function TeacherList({ teachers }: TeacherListProps) {
  if (teachers.length === 0) {
    return (
      <p className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-slate-300">
        No teachers yet. The Sage should go find some.
      </p>
    );
  }

  return (
    <ul aria-label="Teachers" className="flex flex-col gap-3">
      {teachers.map((teacher) => (
        <li key={teacher.id}>
          <TeacherCard teacher={teacher} />
        </li>
      ))}
    </ul>
  );
}
