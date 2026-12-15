import type { ChangeEvent } from "react";
import type { Student } from "../../students";
import type { Teacher } from "../../teachers";
import { canJoinClass, countStudentsInClass } from "../logic/growth";
import { getClassCapacity } from "../logic/sageClass";

// A labelled dropdown to move one student to a class or to self-study.
// "" is the value for self-study, because a select value must be a string.
type StudentClassSelectProps = {
  student: Student;
  students: Student[];
  teachers: Teacher[];
  onAssign: (studentId: string, teacherId: string | null) => void;
};

export function StudentClassSelect({
  student,
  students,
  teachers,
  onAssign,
}: StudentClassSelectProps) {
  const selectId = `class-for-${student.id}`;
  // A missing teacher means self-study, so show that option instead of an empty select.
  const teacherExists = teachers.some((teacher) => teacher.id === student.teacherId);
  const selectedValue = teacherExists && student.teacherId !== null ? student.teacherId : "";

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const chosenValue = event.target.value;
    onAssign(student.id, chosenValue === "" ? null : chosenValue);
  }

  return (
    <div className="flex items-center gap-2">
      <label htmlFor={selectId} className="sr-only">
        Class for {student.name}
      </label>
      <select
        id={selectId}
        value={selectedValue}
        onChange={handleChange}
        className="rounded border border-slate-600 bg-slate-900 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-violet-300"
      >
        <option value="">Self-study</option>
        {teachers.map((teacher) => {
          const count = countStudentsInClass(students, teacher.id);
          // Full classes can't be chosen, but the student's current class stays selectable.
          const isFull = !canJoinClass(students, teacher.id) && student.teacherId !== teacher.id;
          return (
            <option key={teacher.id} value={teacher.id} disabled={isFull}>
              {teacher.name} — {teacher.subject} ({count}/{getClassCapacity(teacher.id)})
            </option>
          );
        })}
      </select>
    </div>
  );
}
