import { describe, expect, it } from "vitest";
import type { Student } from "../../students";
import type { Teacher } from "../../teachers";
import {
  canJoinClass,
  countStudentsInClass,
  runClassesDay,
  trainStudent,
} from "./growth";
import { NORMAL_CLASS_CAPACITY } from "./sageClass";

// Rank C teacher = x4. Talent A student = 0.5 + 5 * 0.25 = x1.75.
// Gain per trained stat = 0.1 * 4 * 1.75 = 0.7.
const combatTeacher: Teacher = {
  id: "teacher-1",
  name: "Old Garrick",
  background: "Knight",
  subject: "Combat",
  rank: "C",
  dailySalary: 15,
};

function makeStudent(id: string, teacherId: string | null): Student {
  return {
    id,
    name: id,
    background: "Test",
    rank: "F",
    talentRank: "A",
    talentRevealed: true,
    level: 1,
    stats: { power: 5, magic: 5, mind: 5, agility: 5 },
    teacherId,
    injuredDaysLeft: 0,
    isUndead: false,
  };
}

describe("trainStudent", () => {
  it("grows only the subject stats by the right amount", () => {
    const result = trainStudent(makeStudent("lina", "teacher-1"), combatTeacher);
    expect(result.stats.power).toBeCloseTo(5.7);
    expect(result.stats.agility).toBeCloseTo(5.7);
    expect(result.stats.magic).toBe(5);
    expect(result.stats.mind).toBe(5);
  });

  it("grows undead students 25% slower", () => {
    const undead = { ...makeStudent("lina", "teacher-1"), isUndead: true };
    const result = trainStudent(undead, combatTeacher);
    const living = trainStudent(makeStudent("lina", "teacher-1"), combatTeacher);
    expect(result.stats.power - 5).toBeCloseTo((living.stats.power - 5) * 0.75);
  });

  it("grows all four stats slowly in self-study", () => {
    const result = trainStudent(makeStudent("lina", null), null);
    // 0.02 * 1.75 = 0.035
    expect(result.stats.power).toBeCloseTo(5.035);
    expect(result.stats.magic).toBeCloseTo(5.035);
    expect(result.stats.mind).toBeCloseTo(5.035);
    expect(result.stats.agility).toBeCloseTo(5.035);
  });

  it("does not change the original student", () => {
    const student = makeStudent("lina", "teacher-1");
    trainStudent(student, combatTeacher);
    expect(student.stats.power).toBe(5);
  });
});

describe("runClassesDay", () => {
  it("trains students and reports each class", () => {
    const students = [makeStudent("a", "teacher-1"), makeStudent("b", "teacher-1")];
    const result = runClassesDay(students, [combatTeacher], false);
    expect(result.students[0].stats.power).toBeCloseTo(5.7);
    expect(result.reportLines).toEqual(["Old Garrick taught Combat to 2 students."]);
  });

  it("uses the singular for one student", () => {
    const result = runClassesDay([makeStudent("a", "teacher-1")], [combatTeacher], false);
    expect(result.reportLines).toEqual(["Old Garrick taught Combat to 1 student."]);
  });

  it("reports self-study students, singular and plural", () => {
    const one = runClassesDay([makeStudent("a", null)], [combatTeacher], false);
    expect(one.reportLines).toEqual(["1 student studied on their own."]);
    const two = runClassesDay([makeStudent("a", null), makeStudent("b", null)], [], false);
    expect(two.reportLines).toEqual(["2 students studied on their own."]);
  });

  it("treats a missing teacher as self-study", () => {
    const result = runClassesDay([makeStudent("a", "teacher-gone")], [combatTeacher], false);
    expect(result.students[0].stats.power).toBeCloseTo(5.035);
    expect(result.students[0].stats.magic).toBeCloseTo(5.035);
    expect(result.reportLines).toEqual(["1 student studied on their own."]);
  });

  it("skips teachers with no students", () => {
    expect(runClassesDay([], [combatTeacher], false).reportLines).toEqual([]);
  });

  it("does not train anyone on Restday", () => {
    const students = [makeStudent("a", "teacher-1")];
    const result = runClassesDay(students, [combatTeacher], true);
    expect(result.students[0].stats.power).toBe(5);
    expect(result.reportLines).toEqual(["Restday: no classes today."]);
  });
});

describe("class size helpers", () => {
  const students = [makeStudent("a", "teacher-1"), makeStudent("b", null)];

  it("counts only the students in that class", () => {
    expect(countStudentsInClass(students, "teacher-1")).toBe(1);
    expect(countStudentsInClass(students, "teacher-2")).toBe(0);
  });

  it("allows joining until the class is full", () => {
    expect(canJoinClass(students, "teacher-1")).toBe(true);
    const fullClass = Array.from({ length: NORMAL_CLASS_CAPACITY }, (_, index) =>
      makeStudent(`s${index}`, "teacher-1"),
    );
    expect(canJoinClass(fullClass, "teacher-1")).toBe(false);
  });

  it("gives the Sage's class only 3 seats", () => {
    const sageStudents = (count: number) =>
      Array.from({ length: count }, (_, index) => makeStudent(`s${index}`, "sage"));
    expect(canJoinClass(sageStudents(2), "sage")).toBe(true);
    expect(canJoinClass(sageStudents(3), "sage")).toBe(false);
  });
});

describe("learning bonus (Library)", () => {
  it("multiplies the gain of a teacher's class", () => {
    const result = trainStudent(makeStudent("lina", "teacher-1"), combatTeacher, 1.5);
    expect(result.stats.power - 5).toBeCloseTo(0.7 * 1.5);
  });

  it("multiplies the gain of self-study too", () => {
    const result = trainStudent(makeStudent("lina", null), null, 1.75);
    expect(result.stats.power - 5).toBeCloseTo(0.035 * 1.75);
  });

  it("is passed on by runClassesDay", () => {
    const result = runClassesDay([makeStudent("a", "teacher-1")], [combatTeacher], false, 2);
    expect(result.students[0].stats.power - 5).toBeCloseTo(1.4);
  });
});
