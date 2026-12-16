import { describe, expect, it } from "vitest";
import { STARTING_STUDENTS } from "./students";
import { healStudents, isStudentHealthy } from "./health";

const healthy = STARTING_STUDENTS[0];
const injured = { ...STARTING_STUDENTS[1], injuredDaysLeft: 2 };

describe("isStudentHealthy", () => {
  it("is true only with no injury days left", () => {
    expect(isStudentHealthy(healthy)).toBe(true);
    expect(isStudentHealthy(injured)).toBe(false);
  });
});

describe("healStudents", () => {
  it("takes one injury day off injured students and never goes below zero", () => {
    const result = healStudents([healthy, injured]);
    expect(result[0].injuredDaysLeft).toBe(0);
    expect(result[1].injuredDaysLeft).toBe(1);
    expect(injured.injuredDaysLeft).toBe(2);
  });
});

describe("healStudents with an Infirmary", () => {
  it("removes several injury days at once but never goes below zero", () => {
    const result = healStudents([injured, { ...injured, injuredDaysLeft: 5 }], 3);
    expect(result[0].injuredDaysLeft).toBe(0);
    expect(result[1].injuredDaysLeft).toBe(2);
  });
});
