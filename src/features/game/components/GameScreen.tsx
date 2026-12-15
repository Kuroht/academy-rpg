import { useState } from "react";
import { CalendarDisplay } from "../../calendar";
import { ClassesPanel } from "../../classes";
import { ResourceBar } from "../../economy";
import { RecruitList } from "../../recruitment";
import { StudentList } from "../../students";
import { TeacherList } from "../../teachers";
import { WorldPanel, WORLD_LOCATIONS } from "../../world";
import { useGame } from "../hooks/useGame";
import { GameTabs } from "./GameTabs";
import type { GameTab } from "./GameTabs";
import { OverviewPanel } from "./OverviewPanel";

// The main game screen: date and resources always visible, with tabs for the rest.
export function GameScreen() {
  const { game, endDay, travelTo, appraise, accept, reject, assignClass } =
    useGame();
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

      {activeTab === "overview" && (
        <OverviewPanel reportLines={game.lastDayReport} onEndDay={endDay} />
      )}
      {activeTab === "students" && <StudentList students={game.students} />}
      {activeTab === "teachers" && <TeacherList teachers={game.teachers} />}
      {activeTab === "classes" && (
        <ClassesPanel students={game.students} teachers={game.teachers} onAssign={assignClass} />
      )}
      {activeTab === "world" && (
        <WorldPanel
          locations={WORLD_LOCATIONS}
          gold={game.resources.gold}
          expedition={game.expedition}
          onTravel={travelTo}
        />
      )}
      {activeTab === "recruits" && (
        <RecruitList
          candidates={game.candidates}
          mana={game.resources.mana}
          onAppraise={appraise}
          onAccept={accept}
          onReject={reject}
        />
      )}
    </main>
  );
}
