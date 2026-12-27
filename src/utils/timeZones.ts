import { getNogaDate, type NogaDate } from './nogaCalendar';

// Norvayn is Eudoria's standard time. It is fixed at UTC+3 (Israel's summer
// clock), which puts Wesari on Perth, Australia time. Eudorian clocks never change.
const STANDARD_UTC_OFFSET = 3;

// Sunrise: the clock carries on as normal, but the Noga date moves to the next day.
export const DAY_START_HOUR = 6;

export interface TimeZone {
  union: string;
  direction: string;
  name: string;
  abbreviation: string;
  offset: number; // hours ahead of Norvayn
  regions: string[];
}

export const TIME_ZONES: TimeZone[] = [
  { union: 'Norvayn', direction: 'North', name: 'Mountain Time', abbreviation: 'MT / MST', offset: 0,
    regions: ['Kingsland', 'Alexandria', 'Xuerai', 'Zendonia'] },
  { union: 'Sundra', direction: 'South', name: 'Sundra Time', abbreviation: 'ST', offset: 2,
    regions: ['Nubi', 'Polynesia', 'Nawaili', 'Latinara'] },
  { union: 'Estara', direction: 'East', name: 'Estara Time', abbreviation: 'ET', offset: 3,
    regions: ['Deaven', 'Chaka', 'Abarah', 'Atlantea'] },
  { union: 'Wesari', direction: 'West', name: 'Central Time', abbreviation: 'CT', offset: 5,
    regions: ['The Heartland', 'Wakan', 'Aurinia', 'Jamara', 'Zalika'] },
];

export const EARTH_PLACES = [
  { name: 'Israel', timeZone: 'Asia/Jerusalem' },
  { name: 'Perth, Australia', timeZone: 'Australia/Perth' },
  { name: 'Sydney, Australia', timeZone: 'Australia/Sydney' },
];

const MS_PER_HOUR = 60 * 60 * 1000;

// The zone's date and time, held in the UTC fields so that the device's own time
// zone has no effect.
function shifted(now: Date, hours: number): Date {
  return new Date(now.getTime() + hours * MS_PER_HOUR);
}

// 24-hour clock, e.g. "17:05:09".
export function getZoneClock(now: Date, zone: TimeZone): string {
  return shifted(now, STANDARD_UTC_OFFSET + zone.offset).toISOString().slice(11, 19);
}

// The calendar day a zone is on, counting from sunrise, as a date getNogaDate can
// read. Held at noon so that daylight saving time on the device can't shift it.
function getZoneDay(now: Date, offset: number): Date {
  const d = shifted(now, STANDARD_UTC_OFFSET + offset - DAY_START_HOUR);
  return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 12);
}

export function getZoneNogaDate(now: Date, zone: TimeZone): NogaDate {
  return getNogaDate(getZoneDay(now, zone.offset));
}

// "Today" everywhere in the app is Norvayn's day.
export function getStandardDay(now: Date): Date {
  return getZoneDay(now, 0);
}

export function getEarthClock(now: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-AU', {
    timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).format(now);
}
