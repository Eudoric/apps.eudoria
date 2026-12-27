import { MapPin } from 'lucide-react';
import { CITY_OFFSETS, REGION_CITIES } from '../utils/cities';
import { formatNogaDate, WEEK_DAYS } from '../utils/nogaCalendar';
import { TIME_ZONES, getZoneClock, getZoneNogaDate } from '../utils/timeZones';
import { useNow } from '../utils/useNow';

function describeOffset(hours: number): string {
  const count = Math.abs(hours);
  return `${count} ${count === 1 ? 'hour' : 'hours'} ${hours < 0 ? 'behind' : 'ahead'}`;
}

const RegionalClock = () => {
  const now = useNow();

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="bg-emerald-900 p-6 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <MapPin className="text-emerald-200" />
          Regional Clock
        </h2>
        <p className="text-emerald-200 text-sm mt-1">The time in each region's major city, and the cities that follow it.</p>
      </div>

      <div className="p-6 space-y-10">
        {TIME_ZONES.map(zone => {
          const noga = getZoneNogaDate(now, zone);
          return (
            <section key={zone.union}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-4 pb-2 border-b border-gray-200">
                <h3 className="text-xl font-bold text-emerald-900">{zone.union} Union</h3>
                <p className="text-sm font-medium text-emerald-800">
                  {WEEK_DAYS[noga.dayOfWeek]}, {formatNogaDate(noga)}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {zone.regions.map(region => {
                  const [majorCity, ...others] = REGION_CITIES[region];
                  const sameTime = others.filter(city => !CITY_OFFSETS[city]);
                  const differentTime = others.filter(city => CITY_OFFSETS[city]);
                  return (
                    <div key={region} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                      <p className="text-sm text-gray-600">{region}</p>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <h4 className="text-lg font-bold text-gray-900">{majorCity}</h4>
                        <span className="text-2xl font-bold text-emerald-800 tabular-nums">{getZoneClock(now, zone)}</span>
                      </div>
                      {sameTime.length > 0 && <p className="mt-2 text-sm text-gray-600">{sameTime.join(', ')}</p>}
                      {differentTime.length > 0 && (
                        <ul className="mt-3 pt-3 border-t border-gray-200 space-y-2">
                          {differentTime.map(city => {
                            const cityZone = { ...zone, offset: zone.offset + CITY_OFFSETS[city] };
                            const cityNoga = getZoneNogaDate(now, cityZone);
                            return (
                              <li key={city} className="flex items-center justify-between gap-3">
                                <div>
                                  <p className="font-bold text-gray-900">{city}</p>
                                  <p className="text-sm text-gray-600">
                                    {describeOffset(CITY_OFFSETS[city])}
                                    {/* Its sunrise comes at a different moment, so it can be on another day. */}
                                    {cityNoga.day !== noga.day && `, ${formatNogaDate(cityNoga)}`}
                                  </p>
                                </div>
                                <span className="text-xl font-bold text-emerald-800 tabular-nums">{getZoneClock(now, cityZone)}</span>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default RegionalClock;
