import type { FallenStudent, Student } from "../types";
import { FallenList } from "./FallenList";
import { StudentCard } from "./StudentCard";

// Lists all students (or a friendly message when there are none), then the fallen ones.
// The spell handlers and blocked reasons come from the game and are passed straight down.
type StudentListProps = {
  students: Student[];
  fallenStudents: FallenStudent[];
  healBlockedReason: string | null;
  reviveBlockedReason: string | null;
  raiseBlockedReason: string | null;
  onHeal: (studentId: string) => void;
  onRevive: (studentId: string) => void;
  onRaise: (studentId: string) => void;
};

export function StudentList({
  students,
  fallenStudents,
  healBlockedReason,
  reviveBlockedReason,
  raiseBlockedReason,
  onHeal,
  onRevive,
  onRaise,
}: StudentListProps) {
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
              <StudentCard
                student={student}
                healBlockedReason={healBlockedReason}
                onHeal={onHeal}
              />
            </li>
          ))}
        </ul>
      )}
      <FallenList
        fallenStudents={fallenStudents}
        reviveBlockedReason={reviveBlockedReason}
        raiseBlockedReason={raiseBlockedReason}
        onRevive={onRevive}
        onRaise={onRaise}
      />
    </div>
  );
}
