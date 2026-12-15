import { describe, expect, it } from "vitest";
import { rollInjury } from "./injuries";
import { fixedRandom } from "./testHelpers";

describe("rollInjury", () => {
  it("injures on Easy only below 5%", () => {
    expect(rollInjury("Easy", true, fixedRandom([0.04]))).toEqual({ kind: "injured", days: 3 });
    expect(rollInjury("Easy", true, fixedRandom([0.05]))).toEqual({ kind: "unhurt" });
  });

  it("is more dangerous on Hard: 30% chance and 5 days", () => {
    expect(rollInjury("Hard", true, fixedRandom([0.29]))).toEqual({ kind: "injured", days: 5 });
    expect(rollInjury("Hard", true, fixedRandom([0.3]))).toEqual({ kind: "unhurt" });
  });

  it("doubles the chance on defeat", () => {
    expect(rollInjury("Normal", true, fixedRandom([0.2]))).toEqual({ kind: "unhurt" });
    expect(rollInjury("Normal", false, fixedRandom([0.2]))).toEqual({ kind: "injured", days: 3 });
  });

  it("kills on Hard defeat when the death roll is below 25%", () => {
    expect(rollInjury("Hard", false, fixedRandom([0.1, 0.24]))).toEqual({ kind: "dead" });
    expect(rollInjury("Hard", false, fixedRandom([0.1, 0.25]))).toEqual({ kind: "injured", days: 5 });
  });

  it("never kills on Hard victory or on Normal defeat", () => {
    expect(rollInjury("Hard", true, fixedRandom([0.1, 0]))).toEqual({ kind: "injured", days: 5 });
    expect(rollInjury("Normal", false, fixedRandom([0.1, 0]))).toEqual({ kind: "injured", days: 3 });
  });
});
