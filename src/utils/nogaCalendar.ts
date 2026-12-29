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

// Days are named after the divine numerals 1-8. Every month starts on Ilun, so
// its 28 days make three full weeks and a short fourth one (Ilun to Quarn).
export const WEEK_DAYS = ["Ilun", "Dara", "Tryel", "Quarn", "Veyh", "Zerith", "Sephe", "Ethol"];
export const DAYS_PER_WEEK = WEEK_DAYS.length;
export const WEEKS_PER_MONTH = Math.ceil(DAYS_PER_MONTH / DAYS_PER_WEEK);

// First day (1, 9, 17 or 25) of the week that a day of the month falls in.
export function firstDayOfWeek(day: number): number {
  return Math.floor((day - 1) / DAYS_PER_WEEK) * DAYS_PER_WEEK + 1;
}

export function getNogaDate(date: Date): NogaDate {
  // Count whole calendar days using the local date, so that daylight saving
  // time (23- and 25-hour days) can't shift when the Noga day begins.
  const dateUtc = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const diffInDays = Math.round((dateUtc - ANCHOR_UTC) / MS_PER_DAY);

  const daysSinceAnchorYear = (ANCHOR_NOGA_DAY_OF_YEAR - 1) + diffInDays;
  const yearsSinceAnchor = Math.floor(daysSinceAnchorYear / NOGA_YEAR_LENGTH);
  const dayOfYear = daysSinceAnchorYear - yearsSinceAnchor * NOGA_YEAR_LENGTH;

  return {
    year: ANCHOR_NOGA_YEAR + yearsSinceAnchor,
    month: Math.floor(dayOfYear / DAYS_PER_MONTH),
    day: (dayOfYear % DAYS_PER_MONTH) + 1,
    dayOfWeek: (dayOfYear % DAYS_PER_MONTH) % DAYS_PER_WEEK,
  };
}

export function formatNogaDate(noga: NogaDate): string {
  return `${MONTH_NAMES[noga.month]} ${noga.day}, Year ${noga.year}`;
}
