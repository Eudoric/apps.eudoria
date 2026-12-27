import { useEffect, useState } from 'react';
import { Clock, Sunrise } from 'lucide-react';
import { formatNogaDate, WEEK_DAYS } from '../utils/nogaCalendar';
import {
  DAY_START_HOUR, EARTH_PLACES, TIME_ZONES, getEarthClock, getZoneClock, getZoneNogaDate,
} from '../utils/timeZones';

const SUNRISE = `${String(DAY_START_HOUR).padStart(2, '0')}:00`;

const TimeZones = () => {
  const [now, setNow] = useState(() => new Date());

  // Tick just as each second begins.
  useEffect(() => {
    const timer = setTimeout(() => setNow(new Date()), 1000 - (Date.now() % 1000));
    return () => clearTimeout(timer);
  }, [now]);

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="bg-emerald-900 p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <Clock className="text-emerald-200" />
          Eudorian Time Zones
        </h2>
        <p className="text-emerald-200 text-sm mt-1">The time right now across the four unions.</p>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {TIME_ZONES.map(zone => {
          const noga = getZoneNogaDate(now, zone);
          return (
            <section key={zone.union} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <div className="flex justify-between items-start gap-3">
                <div>
                  <h3 className="text-lg font-bold text-emerald-900">{zone.union}</h3>
                  <p className="text-sm text-gray-600">{zone.name} ({zone.abbreviation})</p>
                </div>
                <span className="text-xs font-medium bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full whitespace-nowrap">
                  {zone.offset === 0 ? 'Standard time' : `+${zone.offset} hours`}
                </span>
              </div>
              <p className="mt-4 text-4xl font-bold text-gray-900 tabular-nums">{getZoneClock(now, zone)}</p>
              <p className="mt-1 text-sm font-medium text-emerald-800">
                {WEEK_DAYS[noga.dayOfWeek]}, {formatNogaDate(noga)}
              </p>
              <p className="mt-4 pt-3 border-t border-gray-200 text-sm text-gray-600">
                <span className="font-bold text-gray-700">{zone.direction}:</span> {zone.regions.join(', ')}
              </p>
            </section>
          );
        })}
      </div>

      <div className="px-6 pb-6 space-y-6">
        <p className="flex items-start gap-3 text-sm text-gray-700 bg-amber-50 border border-amber-100 rounded-xl p-4">
          <Sunrise size={20} className="text-amber-600 shrink-0" />
          <span>A new day in Eudoria begins at sunrise, {SUNRISE}. The clock keeps counting, and the Noga date moves on. The Calendar page follows Norvayn.</span>
        </p>

        <section>
          <h3 className="text-lg font-bold text-emerald-900">Matching times</h3>
          <dl className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {EARTH_PLACES.map(({ name, timeZone }) => (
              <div key={name} className="flex sm:block justify-between items-center border border-gray-200 rounded-xl px-4 py-3">
                <dt className="text-sm text-gray-600">{name}</dt>
                <dd className="text-2xl font-bold text-gray-900 tabular-nums">{getEarthClock(now, timeZone)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-gray-600">
            Wesari always matches Perth. Norvayn matches Israel in summer and is 1 hour ahead of Israel in winter.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TimeZones;
