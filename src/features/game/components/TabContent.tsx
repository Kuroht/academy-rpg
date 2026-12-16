import { AcademyPanel, getDormsBlockedReason } from "../../academy";
import {
  ClassesPanel,
  countStudentsInClass,
  createSageTeacher,
  SAGE_TEACHER_ID,
} from "../../classes";
import { DungeonPanel } from "../../dungeon";
import { RaidPanel } from "../../raids";
import { getSpellBlockedReason, SageClassCard, SpellBook, SPELLS } from "../../sage";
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
  // Spells only work at the academy and cost mana, so every spell button gets its reason here.
  const isAway = game.expedition !== null;
  const mana = game.resources.mana;

  if (activeTab === "overview") {
    return <OverviewPanel reportLines={game.lastDayReport} onEndDay={controller.endDay} />;
  }
  if (activeTab === "academy") {
    return (
      <AcademyPanel
        academy={game.academy}
        gold={game.resources.gold}
        studentCount={game.students.length}
        onBuild={controller.buildRoom}
      />
    );
  }
  if (activeTab === "students") {
    return (
      <StudentList
        students={game.students}
        fallenStudents={game.fallenStudents}
        healBlockedReason={getSpellBlockedReason(SPELLS.heal, mana, isAway)}
        reviveBlockedReason={getSpellBlockedReason(SPELLS.revive, mana, isAway)}
        raiseBlockedReason={getSpellBlockedReason(SPELLS.raise, mana, isAway)}
        onHeal={controller.castHeal}
        onRevive={controller.castRevive}
        onRaise={controller.castRaise}
      />
    );
  }
  if (activeTab === "teachers") return <TeacherList teachers={game.teachers} />;
  if (activeTab === "classes") {
    // The Sage's class is shown like any other, but only while he teaches a subject.
    // game.teachers itself never holds him, so salaries and the Teachers tab stay correct.
    const classTeachers =
      game.sageClassSubject === null
        ? game.teachers
        : [...game.teachers, createSageTeacher(game.sageClassSubject)];
    return (
      <ClassesPanel
        students={game.students}
        teachers={classTeachers}
        onAssign={controller.assignClass}
      />
    );
  }
  if (activeTab === "dungeon") {
    return (
      <DungeonPanel
        dungeon={game.dungeon}
        mana={mana}
        isAway={isAway}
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
        teleportBlockedReason={getSpellBlockedReason(SPELLS.teleportGuard, mana, isAway)}
        onPlan={controller.planRaid}
        onCancel={controller.cancelRaid}
        onTeleportGuard={controller.castTeleportGuard}
      />
    );
  }
  if (activeTab === "sage") {
    return (
      <div className="flex flex-col gap-3">
        <SageClassCard
          subject={game.sageClassSubject}
          studentCount={countStudentsInClass(game.students, SAGE_TEACHER_ID)}
          isAway={isAway}
          onChangeSubject={controller.setSageSubject}
        />
        <SpellBook isAway={isAway} />
      </div>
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
      studentAcceptBlockedReason={getDormsBlockedReason(game.students.length, game.academy)}
      onAppraise={controller.appraise}
      onAccept={controller.accept}
      onReject={controller.reject}
    />
  );
}
