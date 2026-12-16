import { describe, expect, it } from "vitest";
import { APPRAISAL_MANA_COST } from "../../recruitment";
import type { StudentCandidate, TeacherCandidate } from "../../recruitment";
import {
  acceptCandidate,
  appraiseCandidateAction,
  assignStudentToClass,
  rejectCandidate,
  sendSageOnExpedition,
} from "./gameActions";
import { createNewGame } from "./gameState";
import type { GameState } from "./gameState";

const studentCandidate: StudentCandidate = {
  kind: "student",
  id: "recruit-1",
  name: "Mira",
  background: "Orphan",
  appraised: false,
  rank: "F",
  talentRank: "S",
  stats: { power: 2, magic: 3, mind: 4, agility: 5 },
};

const teacherCandidate: TeacherCandidate = {
  kind: "teacher",
  id: "recruit-2",
  name: "Harl",
  background: "Hermit",
  appraised: false,
  subject: "Fire",
  claimedRank: "E",
  trueRank: "A",
  dailySalary: 8,
};

// A new game that already has both candidates waiting.
function gameWithCandidates(): GameState {
  return { ...createNewGame(), candidates: [studentCandidate, teacherCandidate] };
}

describe("sendSageOnExpedition", () => {
  it("pays the travel cost and starts the trip", () => {
    const start = createNewGame();
    const next = sendSageOnExpedition(start, "ashvale");
    expect(next.resources.gold).toBe(start.resources.gold - 20);
    expect(next.expedition).toEqual({ locationId: "ashvale", daysLeft: 1 });
  });

  it("does nothing when the Sage is already away", () => {
    const away = sendSageOnExpedition(createNewGame(), "ashvale");
    expect(sendSageOnExpedition(away, "ironhold-battlefield")).toBe(away);
  });

  it("does nothing when there is not enough gold", () => {
    const poor = { ...createNewGame(), resources: { gold: 10, mana: 1000, maxMana: 1000, fame: 10 } };
    expect(sendSageOnExpedition(poor, "ashvale")).toBe(poor);
  });

  it("does nothing for an unknown location", () => {
    const start = createNewGame();
    expect(sendSageOnExpedition(start, "nowhere")).toBe(start);
  });
});

describe("appraiseCandidateAction", () => {
  it("spends mana and reveals the candidate", () => {
    const start = gameWithCandidates();
    const next = appraiseCandidateAction(start, "recruit-1");
    expect(next.resources.mana).toBe(start.resources.mana - APPRAISAL_MANA_COST);
    expect(next.candidates[0].appraised).toBe(true);
    expect(next.candidates[1].appraised).toBe(false);
  });

  it("does nothing when already appraised", () => {
    const once = appraiseCandidateAction(gameWithCandidates(), "recruit-1");
    expect(appraiseCandidateAction(once, "recruit-1")).toBe(once);
  });

  it("does nothing when there is not enough mana", () => {
    const tired = {
      ...gameWithCandidates(),
      resources: { gold: 100, mana: APPRAISAL_MANA_COST - 1, maxMana: 1000, fame: 10 },
    };
    expect(appraiseCandidateAction(tired, "recruit-1")).toBe(tired);
  });

  it("does nothing for an unknown candidate", () => {
    const start = gameWithCandidates();
    expect(appraiseCandidateAction(start, "recruit-99")).toBe(start);
  });
});

describe("acceptCandidate", () => {
  it("adds a student candidate to the students", () => {
    const start = gameWithCandidates();
    const next = acceptCandidate(start, "recruit-1");
    expect(next.students).toHaveLength(start.students.length + 1);
    expect(next.students[next.students.length - 1].name).toBe("Mira");
    expect(next.candidates.map((candidate) => candidate.id)).toEqual(["recruit-2"]);
  });

  it("adds a teacher candidate to the teachers with the true rank", () => {
    const next = acceptCandidate(gameWithCandidates(), "recruit-2");
    const newTeacher = next.teachers[next.teachers.length - 1];
    expect(newTeacher.name).toBe("Harl");
    expect(newTeacher.rank).toBe("A");
    expect(next.students).toHaveLength(2);
  });

  it("does nothing for an unknown candidate", () => {
    const start = gameWithCandidates();
    expect(acceptCandidate(start, "recruit-99")).toBe(start);
  });
});

describe("rejectCandidate", () => {
  it("removes the candidate without adding anyone", () => {
    const start = gameWithCandidates();
    const next = rejectCandidate(start, "recruit-1");
    expect(next.candidates.map((candidate) => candidate.id)).toEqual(["recruit-2"]);
    expect(next.students).toHaveLength(start.students.length);
  });

  it("does nothing for an unknown candidate", () => {
    const start = gameWithCandidates();
    expect(rejectCandidate(start, "recruit-99")).toBe(start);
  });
});

describe("assignStudentToClass", () => {
  // A game with a second teacher so there is somewhere to move to.
  function gameWithTwoTeachers(): GameState {
    const start = createNewGame();
    const secondTeacher = { ...start.teachers[0], id: "teacher-2", name: "Harl" };
    return { ...start, teachers: [...start.teachers, secondTeacher] };
  }

  it("moves a student to another class", () => {
    const next = assignStudentToClass(gameWithTwoTeachers(), "student-lina", "teacher-2");
    expect(next.students[0].teacherId).toBe("teacher-2");
    expect(next.students[1].teacherId).toBe("teacher-garrick");
  });

  it("moves a student to self-study", () => {
    const next = assignStudentToClass(gameWithTwoTeachers(), "student-lina", null);
    expect(next.students[0].teacherId).toBeNull();
  });

  it("does nothing when the class is full", () => {
    const start = gameWithTwoTeachers();
    const fullStudents = Array.from({ length: 5 }, (_, index) => ({
      ...start.students[0],
      id: `full-${index}`,
      teacherId: "teacher-2",
    }));
    const full = { ...start, students: [...start.students, ...fullStudents] };
    expect(assignStudentToClass(full, "student-lina", "teacher-2")).toBe(full);
  });

  it("does nothing for a missing student or teacher", () => {
    const start = gameWithTwoTeachers();
    expect(assignStudentToClass(start, "nobody", "teacher-2")).toBe(start);
    expect(assignStudentToClass(start, "student-lina", "teacher-99")).toBe(start);
  });
});

describe("acceptCandidate and dorm beds", () => {
  // Pads the academy with copies of Lina until it has `count` living students.
  function gameWithStudents(count: number): GameState {
    const start = gameWithCandidates();
    const students = Array.from({ length: count }, (_, index) => ({
      ...start.students[0],
      id: `extra-${index}`,
    }));
    return { ...start, students };
  }

  it("refuses a student when every bed is taken", () => {
    const full = gameWithStudents(6);
    expect(acceptCandidate(full, "recruit-1")).toBe(full);
  });

  it("accepts a student while a bed is free", () => {
    const next = acceptCandidate(gameWithStudents(5), "recruit-1");
    expect(next.students).toHaveLength(6);
  });

  it("accepts a student again after the Dorms are built", () => {
    const full = gameWithStudents(6);
    const bigger = { ...full, academy: { roomLevels: { library: 0, infirmary: 0, dorms: 1 } } };
    expect(acceptCandidate(bigger, "recruit-1").students).toHaveLength(7);
  });

  it("does not limit teachers", () => {
    const full = gameWithStudents(6);
    const next = acceptCandidate(full, "recruit-2");
    expect(next.teachers).toHaveLength(full.teachers.length + 1);
  });
});
