import { useState } from "react";
import { CalendarDisplay } from "../../calendar";
import { ResourceBar } from "../../economy";
import { useGame } from "../hooks/useGame";
import { GameTabs } from "./GameTabs";
import type { GameTab } from "./GameTabs";
import { TabContent } from "./TabContent";

// The main game screen: date and resources always visible, with tabs for the rest.
export function GameScreen() {
  const controller = useGame();
  const { game } = controller;
  // Which tab is open is only a screen detail, so it stays here and not in the game state.
  const [activeTab, setActiveTab] = useState<GameTab>("overview");

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-4 p-4">
      <header>
        <h1 className="text-3xl font-bold">Dragon Academy</h1>
        <p className="text-slate-400">The Sage's school of magic</p>
      </header>

      <CalendarDisplay day={game.day} />
      <ResourceBar resources={game.resources} />

      <GameTabs
        activeTab={activeTab}
        studentCount={game.students.length}
        teacherCount={game.teachers.length}
        recruitCount={game.candidates.length}
        onSelectTab={setActiveTab}
      />

      <TabContent activeTab={activeTab} controller={controller} />
    </main>
  );
}
