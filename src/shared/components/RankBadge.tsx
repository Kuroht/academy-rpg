import type { Rank } from "../lib/ranks";

// Tailwind class names per rank. Written out in full so Tailwind can find them.
// F-E gray, D-C green, B-A blue, S and above amber.
const RANK_COLOR_CLASSES: Record<Rank, string> = {
  F: "bg-slate-600 text-slate-100",
  E: "bg-slate-600 text-slate-100",
  D: "bg-green-700 text-green-50",
  C: "bg-green-700 text-green-50",
  B: "bg-blue-700 text-blue-50",
  A: "bg-blue-700 text-blue-50",
  S: "bg-amber-500 text-amber-950",
  SS: "bg-amber-500 text-amber-950",
  SSS: "bg-amber-500 text-amber-950",
};

// A small colored pill showing a rank, e.g. "C". Used for students, teachers and later monsters.
type RankBadgeProps = {
  rank: Rank;
};

export function RankBadge({ rank }: RankBadgeProps) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-sm font-bold ${RANK_COLOR_CLASSES[rank]}`}>
      {/* Hidden text so screen readers say "Rank C" instead of just "C". */}
      <span className="sr-only">Rank </span>
      {rank}
    </span>
  );
}
