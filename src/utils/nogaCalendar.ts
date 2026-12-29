// Anchor: Jan 4, 2026 (Gregorian) is Zendariyah 9, Year 2021.
// Zendariyah is month index 10 (11th month).
// Days into Noga year = (10 * 28) + 9 = 289 days.

const MS_PER_DAY = 1000 * 60 * 60 * 24;
const ANCHOR_UTC = Date.UTC(2026, 0, 4); // Jan 4, 2026
const ANCHOR_NOGA_DAY_OF_YEAR = 289;

export const ANCHOR_NOGA_YEAR = 2021;
export const DAYS_PER_MONTH = 28;
export const NOGA_YEAR_LENGTH = 364;

export interface NogaDate {
  year: number;
  month: number; // 0-12
  day: number;   // 1-28
  dayOfWeek: number; // 0-7 (Ilun to Ethol)
}

export const MONTH_NAMES = [
  "Eudorasis", "Primoria", "Sera", "Maunox", "Naimara", "Afronox",
  "Eudorine", "Suliamun", "Naaviemun", "Kanythos", "Zendariyah",
  "Afrialuna", "Yahuahor"
];

// Days are named after the divine numerals 1-8. Weeks run on from one month to
// the next, so months take turns starting on Ilun and Veyh.
export const WEEK_DAYS = ["Ilun", "Dara", "Tryel", "Quarn", "Veyh", "Zerith", "Sephe", "Ethol"];
export const DAYS_PER_WEEK = WEEK_DAYS.length;

// Weekday (0-7) that a month starts on. Eudorasis 1, Year 2022 is an Ilun.
const ILUN_YEAR = 2022;
export function firstWeekday(year: number, month: number): number {
  const days = (year - ILUN_YEAR) * NOGA_YEAR_LENGTH + month * DAYS_PER_MONTH;
  return ((days % DAYS_PER_WEEK) + DAYS_PER_WEEK) % DAYS_PER_WEEK;
}

export function getNogaDate(date: Date): NogaDate {
  // Count whole calendar days using the local date, so that daylight saving
  // time (23- and 25-hour days) can't shift when the Noga day begins.
  const dateUtc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const diffInDays = Math.round((dateUtc - ANCHOR_UTC) / MS_PER_DAY);

  const daysSinceAnchorYear = (ANCHOR_NOGA_DAY_OF_YEAR - 1) + diffInDays;
  const yearsSinceAnchor = Math.floor(daysSinceAnchorYear / NOGA_YEAR_LENGTH);
  const dayOfYear = daysSinceAnchorYear - yearsSinceAnchor * NOGA_YEAR_LENGTH;

  const year = ANCHOR_NOGA_YEAR + yearsSinceAnchor;
  const month = Math.floor(dayOfYear / DAYS_PER_MONTH);
  const day = (dayOfYear % DAYS_PER_MONTH) + 1;

  return { year, month, day, dayOfWeek: (firstWeekday(year, month) + day - 1) % DAYS_PER_WEEK };
}

export function formatNogaDate(noga: NogaDate): string {
  return `${MONTH_NAMES[noga.month]} ${noga.day}, Year ${noga.year}`;
}
