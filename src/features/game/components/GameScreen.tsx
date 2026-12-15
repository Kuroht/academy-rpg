import { CalendarDisplay } from "../../calendar";
import { ResourceBar } from "../../economy";
import { useGame } from "../hooks/useGame";
import { DayReport } from "./DayReport";

// The main game screen: date, resources, what happened, and the End Day button.
export function GameScreen() {
  const { game, endDay } = useGame();

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-4 p-4">
      <header>
        <h1 className="text-3xl font-bold">Dragon Academy</h1>
        <p className="text-slate-400">The Sage's school of magic</p>
      </header>

      <CalendarDisplay day={game.day} />
      <ResourceBar resources={game.resources} />
      <DayReport reportLines={game.lastDayReport} />

      <button
        type="button"
        onClick={endDay}
        className="rounded-lg bg-violet-600 px-6 py-3 text-lg font-bold hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-300"
      >
        End Day
      </button>
    </main>
  );
}
