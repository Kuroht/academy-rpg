import { describe, expect, it } from "vitest";
import { getSpellBlockedReason, SPELLS } from "./spells";

describe("getSpellBlockedReason", () => {
  it("is null when the Sage is home and has enough mana", () => {
    expect(getSpellBlockedReason(SPELLS.heal, 150, false)).toBeNull();
  });

  it("says the Sage is away, even with plenty of mana", () => {
    expect(getSpellBlockedReason(SPELLS.heal, 1000, true)).toBe("The Sage is away");
  });

  it("says how much mana is needed", () => {
    expect(getSpellBlockedReason(SPELLS.revive, 999, false)).toBe("Not enough mana (needs 1000)");
  });
});
