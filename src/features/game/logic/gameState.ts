// The whole game in one object, plus the rule for ending a day.
// Every new system (students, dungeon...) will add its part here and to advanceDay.
import { applyDailyEconomy, STARTING_RESOURCES } from "../../economy";
import type { DailyCost, Resources } from "../../economy";
import { getStudentUpkeepTotal, STARTING_STUDENTS } from "../../students";
import type { Student } from "../../students";
import { getTeacherSalaryTotal, STARTING_TEACHERS } from "../../teachers";
import type { Teacher } from "../../teachers";

export type GameState = {
  day: number;
  resources: Resources;
  students: Student[];
  teachers: Teacher[];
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
    // Story text: keep these names in sync with STARTING_STUDENTS and STARTING_TEACHERS.
    lastDayReport: [
      "The Sage opens the doors of his new academy.",
      "His first disciples, Lina and Bram, arrive, and Old Garrick agrees to teach them.",
    ],
  };
}

// Ends the current day: runs every daily system and moves to the next day.
// Returns a NEW state; the old one is never changed.
export function advanceDay(state: GameState): GameState {
  // Each system tells the economy what it costs today. Order = the order they are paid.
  const dailyCosts: DailyCost[] = [
    { label: "teacher salaries", amount: getTeacherSalaryTotal(state.teachers) },
    { label: "student food and lodging", amount: getStudentUpkeepTotal(state.students) },
  ];
  const economy = applyDailyEconomy(state.resources, dailyCosts);

  return {
    day: state.day + 1,
    resources: economy.resources,
    students: state.students,
    teachers: state.teachers,
    lastDayReport: economy.reportLines,
  };
}
