import { Clock, Sunrise } from 'lucide-react';
import { formatNogaDate, WEEK_DAYS } from '../utils/nogaCalendar';
import {
  DAY_START_HOUR, TIME_ZONES, getZoneClock, getZoneNogaDate,
} from '../utils/timeZones';
import { useNow } from '../utils/useNow';

const SUNRISE = `${String(DAY_START_HOUR).padStart(2, '0')}:00`;

const TimeZones = () => {
  const now = useNow();

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-xl border border-white/15 overflow-hidden">
      <div className="bg-emerald-400/20 p-6 text-white">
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
            <section key={zone.union} className="bg-white/5 rounded-xl p-5 border border-white/15">
              <div className="flex justify-between items-start gap-3">
                <div>
                  <h3 className="text-lg font-bold text-emerald-200">{zone.union}</h3>
                  <p className="text-sm text-blue-100">{zone.name} ({zone.abbreviation})</p>
                </div>
                <span className="text-xs font-medium bg-emerald-400/20 text-emerald-200 px-2 py-1 rounded-full whitespace-nowrap">
                  {zone.offset === 0 ? 'Standard time' : `+${zone.offset} hours`}
                </span>
              </div>
              <p className="mt-4 text-4xl font-bold text-white tabular-nums">{getZoneClock(now, zone)}</p>
              <p className="mt-1 text-sm font-medium text-emerald-200">
                {WEEK_DAYS[noga.dayOfWeek]}, {formatNogaDate(noga)}
              </p>
              <p className="mt-4 pt-3 border-t border-white/15 text-sm text-blue-100">
                <span className="font-bold text-white">{zone.direction}:</span> {zone.regions.join(', ')}
              </p>
            </section>
          );
        })}
      </div>

      <div className="px-6 pb-6">
        <p className="flex items-start gap-3 text-sm text-white bg-amber-400/15 border border-amber-300/30 rounded-xl p-4">
          <Sunrise size={20} className="text-amber-200 shrink-0" />
          <span>A new day in Eudoria begins at sunrise, {SUNRISE}. The clock keeps counting, and the Noga date moves on. The Calendar page follows Norvayn.</span>
        </p>
      </div>
    </div>
  );
};

export default TimeZones;
