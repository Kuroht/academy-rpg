// Lists what happened during the day that just ended.
type DayReportProps = {
  reportLines: string[];
};

export function DayReport({ reportLines }: DayReportProps) {
  return (
    <section aria-label="Day report" className="rounded-lg border border-slate-700 bg-slate-800 p-4">
      <h2 className="mb-2 font-bold">Report</h2>
      <ul className="list-inside list-disc space-y-1 text-slate-300">
        {/* Report lines are plain text with no ids. Within one report they are unique
            and never reordered, so the text itself is a stable key. */}
        {reportLines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </section>
  );
}
