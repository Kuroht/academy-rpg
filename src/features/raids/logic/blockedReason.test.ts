import { describe, expect, it } from "vitest";
import { getRaidBlockedReason } from "./blockedReason";
import { MAX_RAID_PARTY_SIZE } from "./combat";

describe("getRaidBlockedReason", () => {
  it("blocks when every floor already has a raid", () => {
    expect(getRaidBlockedReason(0, 2, 1)).toBe("Every floor already has a raid planned");
  });

  it("blocks when no students are available", () => {
    expect(getRaidBlockedReason(1, 0, 0)).toContain("No students are available");
  });

  it("blocks when nobody is picked", () => {
    expect(getRaidBlockedReason(1, 2, 0)).toBe("Pick at least one student");
  });

  it("blocks when the party is too big", () => {
    expect(getRaidBlockedReason(1, 6, MAX_RAID_PARTY_SIZE + 1)).toContain("Too many students");
  });

  it("allows a full party", () => {
    expect(getRaidBlockedReason(1, 6, MAX_RAID_PARTY_SIZE)).toBeNull();
  });
});
