import { Info, Star } from 'lucide-react';
import { MONTH_NAMES } from '../utils/nogaCalendar';
import { EUDORIA_EVENTS } from '../utils/events';

// Yearly celebrations only: no rest days, birthdays or anniversaries. Shared
// days ("Kinlight / Tui Birthday") show just the celebration.
const CELEBRATIONS = EUDORIA_EVENTS
  .filter(e => e.type !== 'rest-day' && e.type !== 'birthday' && !e.title.toLowerCase().includes('anniversary'))
  .map(e => ({ ...e, title: e.title.split(' / ')[0] }))
  .sort((a, b) => a.month - b.month || a.day - b.day);

const HolidayChart = () => (
  <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
    <div className="bg-emerald-900 p-6 text-white">
      <h2 className="text-2xl font-bold flex items-center gap-3">
        <Star className="text-emerald-200" />
        Holidays & Observances Chart
      </h2>
      <p className="text-emerald-200 text-sm mt-1">A complete list of yearly celebrations in Eudoria.</p>
    </div>
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {MONTH_NAMES.map((name, month) => {
        const events = CELEBRATIONS.filter(e => e.month === month);
        if (events.length === 0) return null;
        return (
          <div key={name} className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-3 border-b border-gray-200 pb-2">
              <h3 className="font-bold text-emerald-900">{name}</h3>
              <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                {events.length} {events.length === 1 ? 'Event' : 'Events'}
              </span>
            </div>
            <ul className="space-y-2.5">
              {events.map((event, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm">
                  <span className="font-mono font-bold text-gray-400 min-w-[20px] text-right">{event.day}</span>
                  <div className="mt-0.5 shrink-0">
                    {event.type === 'holiday'
                      ? <Star size={14} className="text-amber-500" />
                      : <Info size={14} className="text-blue-500" />}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-gray-800 font-medium leading-tight">{event.title}</span>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide font-bold">{event.type}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  </div>
);

export default HolidayChart;
