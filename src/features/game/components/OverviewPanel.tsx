import { DayReport } from "./DayReport";

// The Overview tab: what happened yesterday and the End Day button.
type OverviewPanelProps = {
  reportLines: string[];
  onEndDay: () => void;
};

export function OverviewPanel({ reportLines, onEndDay }: OverviewPanelProps) {
  return (
    <>
      <DayReport reportLines={reportLines} />

      <button
        type="button"
        onClick={onEndDay}
        className="rounded-lg bg-violet-600 px-6 py-3 text-lg font-bold hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-300"
      >
        End Day
      </button>
    </>
  );
}
