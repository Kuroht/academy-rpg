import { describe, expect, it } from "vitest";
import { getTeacherSalaryTotal, STARTING_TEACHERS } from "./teachers";

describe("getTeacherSalaryTotal", () => {
  it("is zero when there are no teachers", () => {
    expect(getTeacherSalaryTotal([])).toBe(0);
  });

  it("adds up the salary of every teacher", () => {
    const garrick = STARTING_TEACHERS[0];
    const secondTeacher = { ...garrick, id: "teacher-test", dailySalary: 10 };
    expect(getTeacherSalaryTotal([garrick, secondTeacher])).toBe(garrick.dailySalary + 10);
  });
});
