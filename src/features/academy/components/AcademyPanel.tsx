import { getRoomUpkeepTotal, getStudentBedCount, ROOMS } from "../logic/rooms";
import type { Academy, RoomId } from "../types";
import { RoomCard } from "./RoomCard";

// The Academy tab: a summary (beds and upkeep) and one card per room.
// It only shows data it is given; the game decides what building does.
type AcademyPanelProps = {
  academy: Academy;
  gold: number;
  studentCount: number;
  onBuild: (roomId: RoomId) => void;
};

export function AcademyPanel({ academy, gold, studentCount, onBuild }: AcademyPanelProps) {
  return (
    <div className="flex flex-col gap-3">
      <section
        aria-label="Academy summary"
        className="rounded-lg border border-slate-700 bg-slate-800 p-4 text-slate-300"
      >
        <p>
          Students: {studentCount} / {getStudentBedCount(academy)} beds
        </p>
        <p>Room upkeep: {getRoomUpkeepTotal(academy)} gold per day</p>
      </section>

      <ul aria-label="Academy rooms" className="flex flex-col gap-3">
        {ROOMS.map((room) => (
          <li key={room.id}>
            <RoomCard room={room} academy={academy} gold={gold} onBuild={() => onBuild(room.id)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
