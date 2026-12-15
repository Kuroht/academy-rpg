import { describe, expect, it } from "vitest";
import { getTalentMultiplier } from "./talent";

describe("getTalentMultiplier", () => {
  it("is x0.5 for F, x1.75 for A and x2.5 for SSS", () => {
    expect(getTalentMultiplier("F")).toBeCloseTo(0.5);
    expect(getTalentMultiplier("A")).toBeCloseTo(1.75);
    expect(getTalentMultiplier("SSS")).toBeCloseTo(2.5);
  });
});
