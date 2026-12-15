import { describe, expect, it } from "vitest";
import { applyDailyEconomy, DAILY_ACADEMY_UPKEEP } from "./economy";

describe("applyDailyEconomy", () => {
  it("pays the daily upkeep in gold", () => {
    const result = applyDailyEconomy({ gold: 100, mana: 1000, maxMana: 1000, fame: 10 }, []);
    expect(result.resources.gold).toBe(100 - DAILY_ACADEMY_UPKEEP);
  });

  it("never lets gold go below zero and warns the player", () => {
    const result = applyDailyEconomy({ gold: 3, mana: 1000, maxMana: 1000, fame: 10 }, []);
    expect(result.resources.gold).toBe(0);
    expect(result.reportLines.some((line) => line.includes("hoard is empty"))).toBe(true);
  });

  it("refills mana to the maximum and reports how much", () => {
    const result = applyDailyEconomy({ gold: 100, mana: 250, maxMana: 1000, fame: 10 }, []);
    expect(result.resources.mana).toBe(1000);
    expect(result.reportLines).toContain("Dragon Mana restored 750 mana.");
  });

  it("does not mention mana when it is already full", () => {
    const result = applyDailyEconomy({ gold: 100, mana: 1000, maxMana: 1000, fame: 10 }, []);
    expect(result.reportLines.some((line) => line.includes("mana"))).toBe(false);
  });

  it("does not change the original resources object", () => {
    const resources = { gold: 100, mana: 250, maxMana: 1000, fame: 10 };
    applyDailyEconomy(resources, [{ label: "teacher salaries", amount: 15 }]);
    expect(resources).toEqual({ gold: 100, mana: 250, maxMana: 1000, fame: 10 });
  });

  it("pays extra costs after the upkeep and reports one line per cost", () => {
    const result = applyDailyEconomy({ gold: 100, mana: 1000, maxMana: 1000, fame: 10 }, [
      { label: "teacher salaries", amount: 15 },
      { label: "student food and lodging", amount: 4 },
    ]);
    expect(result.resources.gold).toBe(100 - DAILY_ACADEMY_UPKEEP - 15 - 4);
    expect(result.reportLines).toEqual([
      "Paid 10 gold for academy upkeep.",
      "Paid 15 gold for teacher salaries.",
      "Paid 4 gold for student food and lodging.",
    ]);
  });

  it("skips costs with an amount of 0", () => {
    const result = applyDailyEconomy({ gold: 100, mana: 1000, maxMana: 1000, fame: 10 }, [
      { label: "teacher salaries", amount: 0 },
    ]);
    expect(result.reportLines.some((line) => line.includes("teacher salaries"))).toBe(false);
  });

  it("pays what it can when an extra cost is too big, and warns", () => {
    const result = applyDailyEconomy({ gold: 20, mana: 1000, maxMana: 1000, fame: 10 }, [
      { label: "teacher salaries", amount: 15 },
      { label: "student food and lodging", amount: 4 },
    ]);
    expect(result.resources.gold).toBe(0);
    expect(result.reportLines).toContain("Paid 10 gold for teacher salaries.");
    expect(result.reportLines).toContain(
      "The hoard is empty! The teacher salaries could not be fully paid.",
    );
    expect(result.reportLines).toContain("Paid 0 gold for student food and lodging.");
  });
});
