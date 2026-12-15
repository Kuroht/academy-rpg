import { describe, expect, it } from "vitest";
import { appraiseCandidate, candidateToStudent, candidateToTeacher } from "./recruitment";
import type { StudentCandidate, TeacherCandidate } from "../types";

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

describe("appraiseCandidate", () => {
  it("returns a copy marked as appraised", () => {
    const result = appraiseCandidate(studentCandidate);
    expect(result.appraised).toBe(true);
    expect(studentCandidate.appraised).toBe(false);
  });
});

describe("candidateToStudent", () => {
  it("starts the student in self-study", () => {
    expect(candidateToStudent(studentCandidate)?.teacherId).toBeNull();
  });

  it("makes a level 1 student with talent hidden when not appraised", () => {
    const student = candidateToStudent(studentCandidate);
    expect(student).toMatchObject({ id: "recruit-1", level: 1, rank: "F", talentRank: "S" });
    expect(student?.talentRevealed).toBe(false);
  });

  it("reveals the talent when the candidate was appraised", () => {
    expect(candidateToStudent(appraiseCandidate(studentCandidate))?.talentRevealed).toBe(true);
  });

  it("returns null for a teacher candidate", () => {
    expect(candidateToStudent(teacherCandidate)).toBeNull();
  });
});

describe("candidateToTeacher", () => {
  it("uses the true rank but keeps the cheap salary", () => {
    expect(candidateToTeacher(teacherCandidate)).toEqual({
      id: "recruit-2",
      name: "Harl",
      background: "Hermit",
      subject: "Fire",
      rank: "A",
      dailySalary: 8,
    });
  });

  it("returns null for a student candidate", () => {
    expect(candidateToTeacher(studentCandidate)).toBeNull();
  });
});
