import { useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import { CITY_OFFSETS, REGION_CITIES } from '../utils/cities';
import { formatNogaDate } from '../utils/nogaCalendar';
import { TIME_ZONES, getZoneClock, getZoneNogaDate } from '../utils/timeZones';
import { useNow } from '../utils/useNow';

const CITIES = TIME_ZONES.flatMap(zone => zone.regions.flatMap(region =>
  REGION_CITIES[region].map(name => ({
    name,
    region,
    majorCity: REGION_CITIES[region][0],
    zone: { ...zone, offset: zone.offset + (CITY_OFFSETS[name] ?? 0) },
  }))
));

// Shown until something is typed: one city for each union.
const UNION_CITIES = CITIES.filter(city =>
  ['Tarik City', 'St. Naimara', 'Malakruz', 'Eudora City'].includes(city.name)
);

// Ignores capitals, accents, spaces and punctuation, so "bahia luna" finds
// "Bahía Luna" and "st naimara" finds "St. Naimara".
function simplify(text: string): string {
  return text.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '');
}

// Best matches first: names starting with the search, then names containing it,
// then every city of a matching region.
function findCities(search: string) {
  const rank = (city: typeof CITIES[number]) => {
    const name = simplify(city.name);
    if (name.startsWith(search)) return 0;
    if (name.includes(search)) return 1;
    return simplify(city.region).includes(search) ? 2 : 3;
  };
  return CITIES.filter(city => rank(city) < 3).sort((a, b) => rank(a) - rank(b));
}

function describeOffset(hours: number): string {
  const count = Math.abs(hours);
  return `${count} ${count === 1 ? 'hour' : 'hours'} ${hours < 0 ? 'behind' : 'ahead of'}`;
}

const RegionalClock = () => {
  const now = useNow();
  const [query, setQuery] = useState('');
  const search = simplify(query);
  const cities = search ? findCities(search) : UNION_CITIES;

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-xl border border-white/15 overflow-hidden">
      <div className="bg-emerald-400/20 p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <MapPin className="text-emerald-200" />
          Regional Clock
        </h2>
        <p className="text-emerald-200 text-sm mt-1">Type any city in Eudoria to see its time.</p>
      </div>

      <div className="p-6">
        <label htmlFor="city-search" className="block text-sm font-bold text-white mb-2">Find a city</label>
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-100 pointer-events-none" />
          <input
            id="city-search"
            type="search"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type a city, like Memphis"
            autoComplete="off"
            className="w-full rounded-xl border border-white/30 bg-white/10 py-3 pl-11 pr-4 text-base text-white placeholder:text-blue-100 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
        </div>

        {cities.length === 0 ? (
          <p role="status" className="py-8 text-center text-blue-100">No city found. Check the spelling and try again.</p>
        ) : (
          <ul className="mt-6 space-y-3">
            {cities.map(({ name, region, majorCity, zone }) => (
              <li key={name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-white/5 rounded-xl p-4 border border-white/15">
                <div>
                  <p className="text-lg font-bold text-white">{name}</p>
                  <p className="text-sm text-blue-100">{region}, {zone.union} Union</p>
                  {CITY_OFFSETS[name] && (
                    <p className="text-sm text-blue-100">{describeOffset(CITY_OFFSETS[name])} {majorCity}</p>
                  )}
                </div>
                <div className="sm:text-right">
                  <p className="text-3xl font-bold text-emerald-200 tabular-nums">{getZoneClock(now, zone)}</p>
                  <p className="text-sm text-blue-100">{formatNogaDate(getZoneNogaDate(now, zone))}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default RegionalClock;
