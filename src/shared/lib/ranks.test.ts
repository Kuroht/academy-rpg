import { describe, expect, it } from "vitest";
import { getRankIndex, rankUp } from "./ranks";

describe("rankUp", () => {
  it("moves up the given number of steps", () => {
    expect(rankUp("F", 2)).toBe("D");
  });

  it("stays the same with 0 steps", () => {
    expect(rankUp("B", 0)).toBe("B");
  });

  it("stops at the given maximum rank", () => {
    expect(rankUp("C", 5, "S")).toBe("S");
  });

  it("stops at the end of the list when no maximum is given", () => {
    expect(rankUp("A", 10)).toBe("SSS");
  });

  it("never lowers a rank that is already above the maximum", () => {
    expect(rankUp("SS", 1, "S")).toBe("SS");
  });
});

describe("getRankIndex", () => {
  it("is 0 for the weakest rank", () => {
    expect(getRankIndex("F")).toBe(0);
  });

  it("is 8 for the strongest rank", () => {
    expect(getRankIndex("SSS")).toBe(8);
  });
});
