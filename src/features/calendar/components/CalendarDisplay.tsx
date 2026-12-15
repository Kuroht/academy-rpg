import { getSchoolDate } from "../logic/calendar";

// Shows today's school date, e.g. "Moonday · Week 1 · Spring Term · Year 1".
type CalendarDisplayProps = {
  day: number;
};

export function CalendarDisplay({ day }: CalendarDisplayProps) {
  const date = getSchoolDate(day);

  return (
    <section aria-label="Calendar" className="rounded-lg border border-slate-700 bg-slate-800 p-4">
      <p className="text-sm text-slate-400">Day {date.day}</p>
      <h2 className="text-xl font-bold">{date.weekdayName}</h2>
      <p className="text-slate-300">
        Week {date.week} · {date.termName} Term · Year {date.year}
      </p>
    </section>
  );
}
