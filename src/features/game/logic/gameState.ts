// The whole game in one object, plus the rule for ending a day.
// Every new system (students, dungeon...) will add its part here and to advanceDay.
import {
  getClassLearningBonus,
  getHealDaysPerDay,
  getRoomUpkeepTotal,
  STARTING_ACADEMY,
} from "../../academy";
import type { Academy } from "../../academy";
import { getSchoolDate } from "../../calendar";
import { STARTING_DUNGEON } from "../../dungeon";
import type { Dungeon } from "../../dungeon";
import { applyDailyEconomy, STARTING_RESOURCES } from "../../economy";
import type { DailyCost, Resources } from "../../economy";
import type { PlannedRaid } from "../../raids";
import type { Candidate, RandomFunction } from "../../recruitment";
import { getStudentUpkeepTotal, healStudents, STARTING_STUDENTS } from "../../students";
import type { FallenStudent, Student } from "../../students";
import { getTeacherSalaryTotal, STARTING_TEACHERS } from "../../teachers";
import type { Teacher, TeacherSubject } from "../../teachers";
import type { SageExpedition } from "../../world";
import { getAttendingStudents, runClassesForAttendees } from "./runClassesForAttendees";
import { runExpeditionDay } from "./runExpeditionDay";
import { runRaidsDay } from "./runRaidsDay";
import { getSageLesson } from "./sageLesson";

export type GameState = {
  day: number;
  resources: Resources;
  students: Student[];
  teachers: Teacher[];
  sageClassSubject: TeacherSubject | null; // what the Sage teaches himself (null = no class)
  expedition: SageExpedition | null; // null = the Sage is at the academy
  candidates: Candidate[]; // possible recruits waiting for the Sage's decision
  nextRecruitNumber: number; // used to give every candidate a unique id
  dungeon: Dungeon; // the training dungeon the Sage builds in his lair
  nextMonsterNumber: number; // used to give every monster a unique id
  academy: Academy; // the rooms the Sage has built
  plannedRaids: PlannedRaid[]; // student parties that go into the dungeon when the day ends
  fallenStudents: FallenStudent[]; // students who died in raids
  lastDayReport: string[]; // what happened during the day that just ended
};

// The state at the very start of a new game.
// Arrays and objects are copied so two games never share (and accidentally change) the same data.
export function createNewGame(): GameState {
  return {
    day: 1,
    resources: { ...STARTING_RESOURCES },
    students: STARTING_STUDENTS.map((student) => ({ ...student, stats: { ...student.stats } })),
    teachers: STARTING_TEACHERS.map((teacher) => ({ ...teacher })),
    sageClassSubject: null,
    expedition: null,
    candidates: [],
    nextRecruitNumber: 1,
    // Copy each floor and its monster list so games don't share the starting dungeon.
    dungeon: {
      floors: STARTING_DUNGEON.floors.map((floor) => ({ ...floor, monsters: [...floor.monsters] })),
    },
    nextMonsterNumber: 1,
    academy: { roomLevels: { ...STARTING_ACADEMY.roomLevels } },
    plannedRaids: [],
    fallenStudents: [],
    // Story text: keep these names in sync with STARTING_STUDENTS and STARTING_TEACHERS.
    lastDayReport: [
      "The Sage opens the doors of his new academy.",
      "His first disciples, Lina and Bram, arrive, and Old Garrick agrees to teach them.",
    ],
  };
}

// Ends the current day: runs every daily system and moves to the next day.
// Returns a NEW state; the old one is never changed.
// `random` is used for raid battles and for finding recruits; tests pass a fixed one.
// Order: heal, economy, classes, raids, Sage expedition, then the raid plans are cleared.
export function advanceDay(state: GameState, random: RandomFunction = Math.random): GameState {
  // Injuries heal first, so a student on their last injured day can join class and raids today.
  // (So an "N days" injury keeps a student out of raids for N days, but out of class for N-1.)
  const healedStudents = healStudents(state.students, getHealDaysPerDay(state.academy));

  // Each system tells the economy what it costs today. Order = the order they are paid.
  const dailyCosts: DailyCost[] = [
    { label: "teacher salaries", amount: getTeacherSalaryTotal(state.teachers) },
    { label: "student food and lodging", amount: getStudentUpkeepTotal(healedStudents) },
    { label: "room upkeep", amount: getRoomUpkeepTotal(state.academy) },
  ];
  const economy = applyDailyEconomy(state.resources, dailyCosts);
  // Classes run for the day that is ending; Restday is a day off.
  const isRestday = getSchoolDate(state.day).weekdayName === "Restday";
  // The Sage's class joins the teacher list only on days he really teaches.
  const attending = getAttendingStudents(healedStudents, state.plannedRaids);
  const sageLesson = getSageLesson(state, attending, isRestday);
  const classesDay = runClassesForAttendees(
    healedStudents,
    [...state.teachers, ...sageLesson.teachers],
    state.plannedRaids,
    isRestday,
    getClassLearningBonus(state.academy),
  );
  const raidsDay = runRaidsDay(
    classesDay.students,
    state.plannedRaids,
    state.dungeon.floors,
    state.day,
    random,
  );
  const expeditionDay = runExpeditionDay(state.expedition, state.nextRecruitNumber, random);

  return {
    day: state.day + 1,
    // Raid loot is added after the daily costs, so it can't be eaten by today's upkeep.
    // Fame never goes below 0 (same rule as the Raise spell).
    resources: {
      ...economy.resources,
      gold: economy.resources.gold + raidsDay.goldEarned,
      fame: Math.max(0, economy.resources.fame + raidsDay.fameChange),
    },
    students: raidsDay.students,
    teachers: state.teachers,
    sageClassSubject: state.sageClassSubject,
    expedition: expeditionDay.expedition,
    candidates: [...state.candidates, ...expeditionDay.newCandidates],
    nextRecruitNumber: state.nextRecruitNumber + expeditionDay.newCandidates.length,
    dungeon: state.dungeon,
    nextMonsterNumber: state.nextMonsterNumber,
    academy: state.academy,
    plannedRaids: [],
    fallenStudents: [...state.fallenStudents, ...raidsDay.newFallen],
    lastDayReport: [
      ...economy.reportLines,
      ...classesDay.reportLines,
      ...sageLesson.reportLines,
      ...raidsDay.reportLines,
      ...expeditionDay.reportLines,
    ],
  };
}
