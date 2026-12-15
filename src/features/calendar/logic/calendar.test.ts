import { describe, expect, it } from "vitest";
import { DAYS_PER_TERM, DAYS_PER_YEAR, getSchoolDate } from "./calendar";

describe("getSchoolDate", () => {
  it("starts on Moonday, week 1 of Spring, year 1", () => {
    expect(getSchoolDate(1)).toEqual({
      day: 1,
      year: 1,
      termName: "Spring",
      week: 1,
      weekdayName: "Moonday",
    });
  });

  it("ends the first week on Restday", () => {
    expect(getSchoolDate(7).weekdayName).toBe("Restday");
    expect(getSchoolDate(7).week).toBe(1);
  });

  it("starts week 2 on day 8", () => {
    expect(getSchoolDate(8).week).toBe(2);
    expect(getSchoolDate(8).weekdayName).toBe("Moonday");
  });

  it("moves to the Summer term after one full term", () => {
    const date = getSchoolDate(DAYS_PER_TERM + 1);
    expect(date.termName).toBe("Summer");
    expect(date.week).toBe(1);
  });

  it("ends the year on the last day of Winter", () => {
    const date = getSchoolDate(DAYS_PER_YEAR);
    expect(date.year).toBe(1);
    expect(date.termName).toBe("Winter");
    expect(date.week).toBe(4);
    expect(date.weekdayName).toBe("Restday");
  });

  it("starts year 2 back in Spring", () => {
    const date = getSchoolDate(DAYS_PER_YEAR + 1);
    expect(date.year).toBe(2);
    expect(date.termName).toBe("Spring");
  });
});
