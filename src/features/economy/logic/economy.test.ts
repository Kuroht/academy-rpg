import { describe, expect, it } from "vitest";
import { applyDailyEconomy, DAILY_ACADEMY_UPKEEP } from "./economy";

describe("applyDailyEconomy", () => {
  it("pays the daily upkeep in gold", () => {
    const result = applyDailyEconomy({ gold: 100, mana: 1000, maxMana: 1000 });
    expect(result.resources.gold).toBe(100 - DAILY_ACADEMY_UPKEEP);
  });

  it("never lets gold go below zero and warns the player", () => {
    const result = applyDailyEconomy({ gold: 3, mana: 1000, maxMana: 1000 });
    expect(result.resources.gold).toBe(0);
    expect(result.reportLines.some((line) => line.includes("hoard is empty"))).toBe(true);
  });

  it("refills mana to the maximum and reports how much", () => {
    const result = applyDailyEconomy({ gold: 100, mana: 250, maxMana: 1000 });
    expect(result.resources.mana).toBe(1000);
    expect(result.reportLines).toContain("Dragon Mana restored 750 mana.");
  });

  it("does not mention mana when it is already full", () => {
    const result = applyDailyEconomy({ gold: 100, mana: 1000, maxMana: 1000 });
    expect(result.reportLines.some((line) => line.includes("mana"))).toBe(false);
  });

  it("does not change the original resources object", () => {
    const resources = { gold: 100, mana: 250, maxMana: 1000 };
    applyDailyEconomy(resources);
    expect(resources).toEqual({ gold: 100, mana: 250, maxMana: 1000 });
  });
});
