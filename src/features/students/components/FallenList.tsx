import type { FallenStudent } from "../types";
import { RankBadge } from "../../../shared/components/RankBadge";

// A memorial for students who died in raids. Not shown at all when nobody has fallen.
type FallenListProps = {
  fallenStudents: FallenStudent[];
};

export function FallenList({ fallenStudents }: FallenListProps) {
  if (fallenStudents.length === 0) return null;

  return (
    <section aria-labelledby="fallen-heading" className="mt-6">
      <h2 id="fallen-heading" className="mb-2 text-lg font-bold">
        Fallen
      </h2>
      <ul className="flex flex-col gap-2">
        {fallenStudents.map((fallen) => (
          <li
            key={fallen.student.id}
            className="rounded-lg border border-slate-700 bg-slate-800 p-3"
          >
            <p className="font-bold">
              {fallen.student.name} <RankBadge rank={fallen.student.rank} />
            </p>
            <p className="text-slate-400">
              Died on floor {fallen.floorNumber}, day {fallen.diedOnDay}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
