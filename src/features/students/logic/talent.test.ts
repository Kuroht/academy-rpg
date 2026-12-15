import { describe, expect, it } from "vitest";
import { STARTING_STUDENTS } from "./students";
import { getLearningMultiplier, getTalentMultiplier } from "./talent";

describe("getTalentMultiplier", () => {
  it("is x0.5 for F, x1.75 for A and x2.5 for SSS", () => {
    expect(getTalentMultiplier("F")).toBeCloseTo(0.5);
    expect(getTalentMultiplier("A")).toBeCloseTo(1.75);
    expect(getTalentMultiplier("SSS")).toBeCloseTo(2.5);
  });
});

describe("getLearningMultiplier", () => {
  // Lina has talent A (x1.75).
  const lina = STARTING_STUDENTS[0];

  it("is the talent multiplier for a living student", () => {
    expect(getLearningMultiplier(lina)).toBeCloseTo(1.75);
  });

  it("is 25% slower for an undead student", () => {
    expect(getLearningMultiplier({ ...lina, isUndead: true })).toBeCloseTo(1.3125);
  });
});
