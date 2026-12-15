import { describe, expect, it } from "vitest";
import {
  createSageTeacher,
  getClassCapacity,
  getSageLessonManaCost,
  SAGE_TEACHER_ID,
} from "./sageClass";

describe("getClassCapacity", () => {
  it("gives the Sage 3 seats and everyone else 5", () => {
    expect(getClassCapacity(SAGE_TEACHER_ID)).toBe(3);
    expect(getClassCapacity("teacher-garrick")).toBe(5);
  });
});

describe("getSageLessonManaCost", () => {
  it("costs 100 mana per student", () => {
    expect(getSageLessonManaCost(0)).toBe(0);
    expect(getSageLessonManaCost(2)).toBe(200);
    expect(getSageLessonManaCost(3)).toBe(300);
  });
});

describe("createSageTeacher", () => {
  it("is an SSS teacher with no salary in the chosen subject", () => {
    const sage = createSageTeacher("Fire");
    expect(sage.id).toBe("sage");
    expect(sage.name).toBe("The Sage");
    expect(sage.rank).toBe("SSS");
    expect(sage.dailySalary).toBe(0);
    expect(sage.subject).toBe("Fire");
  });
});
