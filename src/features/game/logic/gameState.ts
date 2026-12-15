// The whole game in one object, plus the rule for ending a day.
// Every new system (students, dungeon...) will add its part here and to advanceDay.
import { getSchoolDate } from "../../calendar";
import { runClassesDay } from "../../classes";
import { STARTING_DUNGEON } from "../../dungeon";
import type { Dungeon } from "../../dungeon";
import { applyDailyEconomy, STARTING_RESOURCES } from "../../economy";
import type { DailyCost, Resources } from "../../economy";
import { generateCandidates } from "../../recruitment";
import type { Candidate, RandomFunction } from "../../recruitment";
import { getStudentUpkeepTotal, STARTING_STUDENTS } from "../../students";
import type { Student } from "../../students";
import { getTeacherSalaryTotal, STARTING_TEACHERS } from "../../teachers";
import type { Teacher } from "../../teachers";
import { advanceExpedition, findLocation } from "../../world";
import type { SageExpedition } from "../../world";

export type GameState = {
  day: number;
  resources: Resources;
  students: Student[];
  teachers: Teacher[];
  expedition: SageExpedition | null; // null = the Sage is at the academy
  candidates: Candidate[]; // possible recruits waiting for the Sage's decision
  nextRecruitNumber: number; // used to give every candidate a unique id
  dungeon: Dungeon; // the training dungeon the Sage builds in his lair
  nextMonsterNumber: number; // used to give every monster a unique id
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
    expedition: null,
    candidates: [],
    nextRecruitNumber: 1,
    // Copy each floor and its monster list so games don't share the starting dungeon.
    dungeon: {
      floors: STARTING_DUNGEON.floors.map((floor) => ({ ...floor, monsters: [...floor.monsters] })),
    },
    nextMonsterNumber: 1,
    // Story text: keep these names in sync with STARTING_STUDENTS and STARTING_TEACHERS.
    lastDayReport: [
      "The Sage opens the doors of his new academy.",
      "His first disciples, Lina and Bram, arrive, and Old Garrick agrees to teach them.",
    ],
  };
}

// Ends the current day: runs every daily system and moves to the next day.
// Returns a NEW state; the old one is never changed.
// `random` is only used for finding recruits; tests pass a fixed one.
export function advanceDay(state: GameState, random: RandomFunction = Math.random): GameState {
  // Each system tells the economy what it costs today. Order = the order they are paid.
  const dailyCosts: DailyCost[] = [
    { label: "teacher salaries", amount: getTeacherSalaryTotal(state.teachers) },
    { label: "student food and lodging", amount: getStudentUpkeepTotal(state.students) },
  ];
  const economy = applyDailyEconomy(state.resources, dailyCosts);
  // Classes run for the day that is ending; Restday is a day off.
  const isRestday = getSchoolDate(state.day).weekdayName === "Restday";
  const classesDay = runClassesDay(state.students, state.teachers, isRestday);
  const expeditionDay = runExpeditionDay(state, random);

  return {
    day: state.day + 1,
    resources: economy.resources,
    students: classesDay.students,
    teachers: state.teachers,
    expedition: expeditionDay.expedition,
    candidates: [...state.candidates, ...expeditionDay.newCandidates],
    nextRecruitNumber: state.nextRecruitNumber + expeditionDay.newCandidates.length,
    dungeon: state.dungeon,
    nextMonsterNumber: state.nextMonsterNumber,
    lastDayReport: [
      ...economy.reportLines,
      ...classesDay.reportLines,
      ...expeditionDay.reportLines,
    ],
  };
}

type ExpeditionDayResult = {
  expedition: SageExpedition | null;
  newCandidates: Candidate[];
  reportLines: string[];
};

// One day of the Sage's trip (if he is on one): still travelling, or back with recruits.
function runExpeditionDay(state: GameState, random: RandomFunction): ExpeditionDayResult {
  if (state.expedition === null) {
    return { expedition: null, newCandidates: [], reportLines: [] };
  }

  const result = advanceExpedition(state.expedition);
  const location = findLocation(state.expedition.locationId);
  // An unknown location should never happen; if it does, the trip simply ends.
  if (!location) {
    return {
      expedition: null,
      newCandidates: [],
      reportLines: ["The Sage got lost and returns empty-handed."],
    };
  }

  if (result.expedition) {
    const daysLeft = result.expedition.daysLeft;
    const dayWord = daysLeft === 1 ? "day" : "days";
    const line = `The Sage is travelling to ${location.name} (${daysLeft} ${dayWord} left).`;
    return { expedition: result.expedition, newCandidates: [], reportLines: [line] };
  }

  const newCandidates = generateCandidates(location, random, state.nextRecruitNumber);
  const recruitWord = newCandidates.length === 1 ? "recruit" : "recruits";
  const line = `The Sage returns from ${location.name} with ${newCandidates.length} possible ${recruitWord}.`;
  return { expedition: null, newCandidates, reportLines: [line] };
}
