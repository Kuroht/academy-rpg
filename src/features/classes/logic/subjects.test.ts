import { describe, expect, it } from "vitest";
import type { TeacherSubject } from "../../teachers";
import { SUBJECT_STATS } from "./subjects";

describe("SUBJECT_STATS", () => {
  it("trains at least one stat for every subject", () => {
    const subjects = Object.keys(SUBJECT_STATS) as TeacherSubject[];
    expect(subjects).toHaveLength(8);
    subjects.forEach((subject) => {
      expect(SUBJECT_STATS[subject].length).toBeGreaterThan(0);
    });
  });
});
