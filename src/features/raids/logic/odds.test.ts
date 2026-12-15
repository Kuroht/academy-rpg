import { describe, expect, it } from "vitest";
import { getRaidOdds } from "./odds";

describe("getRaidOdds", () => {
  it("looks easy from a ratio of 1.33", () => {
    expect(getRaidOdds(133, 100)).toBe("Looks easy");
    expect(getRaidOdds(132, 100)).toBe("Even fight");
  });

  it("is an even fight from a ratio of 0.75", () => {
    expect(getRaidOdds(75, 100)).toBe("Even fight");
    expect(getRaidOdds(74, 100)).toBe("Very dangerous");
  });

  it("looks easy against an empty floor", () => {
    expect(getRaidOdds(0, 0)).toBe("Looks easy");
  });
});
