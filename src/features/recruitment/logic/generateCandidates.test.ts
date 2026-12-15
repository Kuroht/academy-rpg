import { describe, expect, it } from "vitest";
import { RANKS } from "../../../shared/lib/ranks";
import { WORLD_LOCATIONS } from "../../world";
import { SALARY_BY_CLAIMED_RANK } from "./candidateData";
import { generateCandidates } from "./generateCandidates";

// A fake random that returns the given numbers in order, then loops back to the start.
function fixedRandom(values: number[]) {
  let position = 0;
  return () => {
    const value = values[position % values.length];
    position += 1;
    return value;
  };
}

const ASHVALE = WORLD_LOCATIONS[0]; // teacherChance 0.1
const IRONHOLD = WORLD_LOCATIONS[2]; // teacherChance 0.6
const TOWER = WORLD_LOCATIONS[3]; // talentBonus 5

function rankNumber(rank: (typeof RANKS)[number]) {
  return RANKS.indexOf(rank);
}

describe("generateCandidates", () => {
  it("makes 2 candidates when the first roll is low", () => {
    expect(generateCandidates(ASHVALE, fixedRandom([0, 0.9]), 1)).toHaveLength(2);
  });

  it("makes 3 candidates when the first roll is high", () => {
    expect(generateCandidates(ASHVALE, fixedRandom([0.99, 0.9]), 1)).toHaveLength(3);
  });

  it("numbers the ids upward from the first id number", () => {
    const candidates = generateCandidates(ASHVALE, fixedRandom([0.99, 0.9]), 7);
    expect(candidates.map((candidate) => candidate.id)).toEqual([
      "recruit-7",
      "recruit-8",
      "recruit-9",
    ]);
  });

  it("makes teachers only when the roll is under the teacher chance", () => {
    // A constant random: 0.9 is above the 0.6 teacher chance, 0.1 is below it.
    const students = generateCandidates(IRONHOLD, fixedRandom([0.9]), 1);
    expect(students.every((candidate) => candidate.kind === "student")).toBe(true);

    const teachers = generateCandidates(IRONHOLD, fixedRandom([0.1]), 1);
    expect(teachers.every((candidate) => candidate.kind === "teacher")).toBe(true);
  });

  it("never makes talent lower than rank, and always starts unappraised", () => {
    for (const seed of [0, 0.3, 0.6, 0.99]) {
      const candidates = generateCandidates(TOWER, fixedRandom([seed, 0.9, 0.2, seed]), 1);
      for (const candidate of candidates) {
        expect(candidate.appraised).toBe(false);
        if (candidate.kind === "student") {
          expect(rankNumber(candidate.talentRank)).toBeGreaterThanOrEqual(rankNumber(candidate.rank));
        }
      }
    }
  });

  it("keeps student rank between F and D and stats between 2 and 8", () => {
    const [student] = generateCandidates(ASHVALE, fixedRandom([0, 0.9, 0.99]), 1);
    if (student.kind !== "student") throw new Error("expected a student");
    expect(["F", "E", "D"]).toContain(student.rank);
    expect(student.stats.power).toBeGreaterThanOrEqual(2);
    expect(student.stats.power).toBeLessThanOrEqual(8);
  });

  it("never makes a teacher's true rank lower than the claimed rank, and bases salary on the claim", () => {
    for (const seed of [0, 0.3, 0.6, 0.99]) {
      const candidates = generateCandidates(IRONHOLD, fixedRandom([0, 0.1, seed]), 1);
      for (const candidate of candidates) {
        if (candidate.kind !== "teacher") continue;
        expect(rankNumber(candidate.trueRank)).toBeGreaterThanOrEqual(rankNumber(candidate.claimedRank));
        expect(candidate.dailySalary).toBe(SALARY_BY_CLAIMED_RANK[candidate.claimedRank]);
      }
    }
  });

  it("caps hidden ranks at S", () => {
    const candidates = generateCandidates(TOWER, fixedRandom([0.99, 0.1, 0.99]), 1);
    for (const candidate of candidates) {
      const hiddenRank = candidate.kind === "student" ? candidate.talentRank : candidate.trueRank;
      expect(rankNumber(hiddenRank)).toBeLessThanOrEqual(rankNumber("S"));
    }
  });
});
