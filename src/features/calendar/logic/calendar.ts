// Calendar rules: turns a plain day number (1, 2, 3...) into a school date.
// The game only stores the day number; everything else is calculated here.

export const DAYS_PER_WEEK = 7;
export const WEEKS_PER_TERM = 4;
export const DAYS_PER_TERM = DAYS_PER_WEEK * WEEKS_PER_TERM;

// One school year has four terms, named after the seasons.
export const TERM_NAMES = ["Spring", "Summer", "Autumn", "Winter"] as const;
export const DAYS_PER_YEAR = DAYS_PER_TERM * TERM_NAMES.length;

export const WEEKDAY_NAMES = [
  "Moonday",
  "Fireday",
  "Waterday",
  "Windday",
  "Earthday",
  "Lightday",
  "Restday",
] as const;

export type SchoolDate = {
  day: number; // total days since the academy opened, starting at 1
  year: number;
  termName: (typeof TERM_NAMES)[number];
  week: number; // week inside the term, 1–4
  weekdayName: (typeof WEEKDAY_NAMES)[number];
};

// Works out the school date for a given day number.
export function getSchoolDate(day: number): SchoolDate {
  // Work with a zero-based index so the division maths is simple.
  const dayIndex = day - 1;

  const year = Math.floor(dayIndex / DAYS_PER_YEAR) + 1;
  const dayInYear = dayIndex % DAYS_PER_YEAR;
  const termIndex = Math.floor(dayInYear / DAYS_PER_TERM);
  const dayInTerm = dayInYear % DAYS_PER_TERM;
  const week = Math.floor(dayInTerm / DAYS_PER_WEEK) + 1;
  const weekdayIndex = dayInTerm % DAYS_PER_WEEK;

  return {
    day,
    year,
    termName: TERM_NAMES[termIndex],
    week,
    weekdayName: WEEKDAY_NAMES[weekdayIndex],
  };
}
