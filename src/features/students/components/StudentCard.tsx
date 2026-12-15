import { RankBadge } from "../../../shared/components/RankBadge";
import type { Student } from "../types";

// Shows one student: name, rank, talent, level, story and the four stats.
type StudentCardProps = {
  student: Student;
};

export function StudentCard({ student }: StudentCardProps) {
  const { stats } = student;

  return (
    <article className="rounded-lg border border-slate-700 bg-slate-800 p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold">
          {student.name} <RankBadge rank={student.rank} />
        </h2>
        <p className="text-slate-300">Level {student.level}</p>
      </div>
      <p className="text-slate-300">
        Talent:{" "}
        {student.talentRevealed ? (
          <RankBadge rank={student.talentRank} />
        ) : (
          <span role="img" aria-label="Talent unknown">
            ???
          </span>
        )}
      </p>
      <p className="text-slate-300">Status: {getStatusText(student)}</p>
      <p className="mb-3 text-slate-400">{student.background}</p>
      <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <StatTile label="Power" value={stats.power} />
        <StatTile label="Magic" value={stats.magic} />
        <StatTile label="Mind" value={stats.mind} />
        <StatTile label="Agility" value={stats.agility} />
      </dl>
    </article>
  );
}

// Stats grow in small steps now, so show one decimal (e.g. 3.0 or 3.2).
function formatStat(value: number): string {
  return value.toFixed(1);
}

// One stat name with its number. Kept here because only StudentCard uses it.
type StatTileProps = {
  label: string;
  value: number;
};

function StatTile({ label, value }: StatTileProps) {
  return (
    <div className="rounded bg-slate-900 p-2 text-center">
      <dt className="text-sm text-slate-400">{label}</dt>
      <dd className="font-bold">{formatStat(value)}</dd>
    </div>
  );
}

// "Healthy", or how many days of injury are left.
function getStatusText(student: Student): string {
  if (student.injuredDaysLeft === 0) return "Healthy";
  const dayWord = student.injuredDaysLeft === 1 ? "day" : "days";
  return `Injured (${student.injuredDaysLeft} ${dayWord})`;
}
