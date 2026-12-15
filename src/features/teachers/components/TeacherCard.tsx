import { RankBadge } from "../../../shared/components/RankBadge";
import type { Teacher } from "../types";

// Shows one teacher: name, rank, subject, daily salary and story.
type TeacherCardProps = {
  teacher: Teacher;
};

export function TeacherCard({ teacher }: TeacherCardProps) {
  return (
    <article className="rounded-lg border border-slate-700 bg-slate-800 p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold">
          {teacher.name} <RankBadge rank={teacher.rank} />
        </h2>
        <p className="text-amber-300">{teacher.dailySalary} gold / day</p>
      </div>
      <p className="text-slate-300">Teaches {teacher.subject}</p>
      <p className="text-slate-400">{teacher.background}</p>
    </article>
  );
}
