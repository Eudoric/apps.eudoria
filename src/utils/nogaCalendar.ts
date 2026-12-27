// Anchor: Jan 4, 2026 (Gregorian) is Zendariyah 9, Year 3025.
// Zendariyah is month index 10 (11th month).
// Days into Noga year = (10 * 28) + 9 = 289 days.

const MS_PER_DAY = 1000 * 60 * 60 * 24;
const ANCHOR_UTC = Date.UTC(2026, 0, 4); // Jan 4, 2026
const ANCHOR_NOGA_DAY_OF_YEAR = 289;

export const ANCHOR_NOGA_YEAR = 3025;
export const DAYS_PER_MONTH = 28;
export const NOGA_YEAR_LENGTH = 364;

export interface NogaDate {
  year: number;
  month: number; // 0-12
  day: number;   // 1-28
  dayOfWeek: number; // 0-6 (Day 1 to Day 7)
}

export const MONTH_NAMES = [
  "Eudorasis", "Primoria", "Sera", "Maunox", "Naimara", "Afronox",
  "Eudorine", "Suliamun", "Naaviemun", "Kanythos", "Zendariyah",
  "Afrialuna", "Yahuahor"
];

// Eudoria uses numbered days for the week
export const WEEK_DAYS = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"];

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
    dayOfWeek: dayOfYear % 7,
  };
}

export function formatNogaDate(noga: NogaDate): string {
  return `${MONTH_NAMES[noga.month]} ${noga.day}, Year ${noga.year}`;
}
