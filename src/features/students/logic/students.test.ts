import { describe, expect, it } from "vitest";
import { getStudentUpkeepTotal, STARTING_STUDENTS, STUDENT_DAILY_UPKEEP } from "./students";

describe("getStudentUpkeepTotal", () => {
  it("is zero when there are no students", () => {
    expect(getStudentUpkeepTotal([])).toBe(0);
  });

  it("charges the daily upkeep for every student", () => {
    expect(getStudentUpkeepTotal(STARTING_STUDENTS)).toBe(
      STARTING_STUDENTS.length * STUDENT_DAILY_UPKEEP,
    );
  });
});
