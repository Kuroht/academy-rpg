import { ClassesPanel } from "../../classes";
import { DungeonPanel } from "../../dungeon";
import { RaidPanel } from "../../raids";
import { RecruitList } from "../../recruitment";
import { StudentList } from "../../students";
import { TeacherList } from "../../teachers";
import { WorldPanel, WORLD_LOCATIONS } from "../../world";
import type { GameController } from "../hooks/useGame";
import type { GameTab } from "./GameTabs";
import { OverviewPanel } from "./OverviewPanel";

// Shows the panel of the open tab. Kept apart from GameScreen so that file stays short.
type TabContentProps = {
  activeTab: GameTab;
  controller: GameController;
};

export function TabContent({ activeTab, controller }: TabContentProps) {
  const { game } = controller;

  if (activeTab === "overview") {
    return <OverviewPanel reportLines={game.lastDayReport} onEndDay={controller.endDay} />;
  }
  if (activeTab === "students") return <StudentList students={game.students} fallenStudents={game.fallenStudents} />;
  if (activeTab === "teachers") return <TeacherList teachers={game.teachers} />;
  if (activeTab === "classes") {
    return (
      <ClassesPanel
        students={game.students}
        teachers={game.teachers}
        onAssign={controller.assignClass}
      />
    );
  }
  if (activeTab === "dungeon") {
    return (
      <DungeonPanel
        dungeon={game.dungeon}
        mana={game.resources.mana}
        isAway={game.expedition !== null}
        onDig={controller.dig}
        onSummon={controller.summon}
        onDismiss={controller.dismiss}
        onSetDanger={controller.setDanger}
      />
    );
  }
  if (activeTab === "raids") {
    return (
      <RaidPanel
        floors={game.dungeon.floors}
        students={game.students}
        plannedRaids={game.plannedRaids}
        onPlan={controller.planRaid}
        onCancel={controller.cancelRaid}
      />
    );
  }
  if (activeTab === "world") {
    return (
      <WorldPanel
        locations={WORLD_LOCATIONS}
        gold={game.resources.gold}
        expedition={game.expedition}
        onTravel={controller.travelTo}
      />
    );
  }
  return (
    <RecruitList
      candidates={game.candidates}
      mana={game.resources.mana}
      onAppraise={controller.appraise}
      onAccept={controller.accept}
      onReject={controller.reject}
    />
  );
}
