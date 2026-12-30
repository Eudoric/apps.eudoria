import { useState } from 'react';
import {
  ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight,
  Gift, Utensils, Star, Info,
} from 'lucide-react';
import {
  DAYS_PER_MONTH, DAYS_PER_WEEK, MONTH_NAMES, NOGA_YEAR_LENGTH, WEEK_DAYS,
  firstWeekday, formatNogaDate, getNogaDate,
} from '../utils/nogaCalendar';
import { getEventsForDate, type EudoriaEvent } from '../utils/events';
import { getStandardDay } from '../utils/timeZones';

type View = 'day' | 'week' | 'month' | 'year';

const VIEWS: View[] = ['day', 'week', 'month', 'year'];
const MONTH_DAYS = Array.from({ length: DAYS_PER_MONTH }, (_, i) => i + 1);

function eventColors(type: EudoriaEvent['type'], birthday: string, restDay: string, other: string) {
  return type === 'birthday' ? birthday : type === 'rest-day' ? restDay : other;
}

function EventIcon({ type, size }: { type: EudoriaEvent['type']; size: number }) {
  if (type === 'birthday') return <Gift size={size} />;
  if (type === 'rest-day') return <Utensils size={size} />;
  return <Star size={size} />;
}

const Calendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(() => getStandardDay(new Date()));
  const [view, setView] = useState<View>('month');
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const nogaToday = getNogaDate(getStandardDay(new Date()));
  const nogaView = getNogaDate(currentDate);

  const daysFromView = (days: number) => {
    const date = new Date(currentDate);
    date.setDate(date.getDate() + days);
    return date;
  };

  const moveDays = (days: number) => {
    setCurrentDate(daysFromView(days));
    setSelectedDay(null);
  };

  const step = (offset: 1 | -1) =>
    moveDays(offset * (view === 'day' ? 1 : view === 'week' ? DAYS_PER_WEEK : DAYS_PER_MONTH));

  // The Ilun-to-Ethol week being viewed, which can run into the next month or year.
  const week = WEEK_DAYS.map((_, i) => getNogaDate(daysFromView(i - nogaView.dayOfWeek)));
  const weekStart = week[0];
  const weekEnd = week[week.length - 1];

  // Puts day 1 under its weekday in an 8-column grid; the other days follow it.
  const gridStart = (day: number, month = nogaView.month) =>
    day === 1 ? { gridColumnStart: firstWeekday(nogaView.year, month) + 1 } : undefined;

  const openMonth = (month: number) => {
    moveDays((month - nogaView.month) * DAYS_PER_MONTH);
    setView('month');
  };

  // Birthdays are listed on the Holidays page only.
  const eventsOn = (day: number, month = nogaView.month, year = nogaView.year) =>
    getEventsForDate(year, month, day).filter(e => e.type !== 'birthday');

  const isToday = (day: number, month = nogaView.month, year = nogaView.year) =>
    nogaToday.day === day && nogaToday.month === month && nogaToday.year === year;

  const selectedDayEvents = selectedDay ? eventsOn(selectedDay) : [];

  const renderDay = () => {
    const events = eventsOn(nogaView.day);
    return (
      <div className="p-6 flex flex-col items-center text-center animate-in fade-in zoom-in-95 duration-300">
        <h3 className="text-4xl font-bold text-emerald-200 mb-2">{MONTH_NAMES[nogaView.month]}</h3>
        <div
          className={`
            w-32 h-32 flex items-center justify-center rounded-full text-6xl font-black mb-6 shadow-xl
            ${isToday(nogaView.day) ? 'bg-emerald-700 text-white' : 'bg-white/10 border-4 border-emerald-300/40 text-emerald-200'}
          `}
        >
          {nogaView.day}
        </div>
        <p className="text-blue-100 uppercase tracking-widest font-bold mb-8">{WEEK_DAYS[nogaView.dayOfWeek]}</p>
        <div className="w-full max-w-md space-y-3">
          {events.length > 0 ? (
            events.map((event, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/15 shadow-sm text-left">
                <div className={`p-3 rounded-xl shrink-0 ${eventColors(event.type, 'bg-pink-400/20 text-pink-200', 'bg-blue-400/20 text-blue-200', 'bg-amber-400/20 text-amber-200')}`}>
                  <EventIcon type={event.type} size={24} />
                </div>
                <div>
                  <p className="font-bold text-white text-lg">{event.title}</p>
                  <p className="text-sm text-blue-100 capitalize">{event.type.replace('-', ' ')}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 bg-white/5 rounded-2xl border border-dashed border-white/15 text-blue-200">
              No events for this day
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderWeek = () => {
    const crossesMonths = weekStart.month !== weekEnd.month;
    return (
      <div className="p-4 sm:p-6">
        <h3 className="text-xl font-bold text-emerald-200 mb-6">
          {MONTH_NAMES[weekStart.month]} {weekStart.day} &ndash; {crossesMonths && MONTH_NAMES[weekEnd.month]} {weekEnd.day}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-8 gap-2">
          {week.map(({ year, month, day, dayOfWeek }) => {
            const today = isToday(day, month, year);
            return (
              <div
                key={day}
                className={`
                  min-h-[120px] sm:min-h-[300px] p-3 rounded-xl border flex flex-col relative overflow-hidden sm:p-2
                  ${today ? 'bg-emerald-400/20 border-emerald-300/40 ring-1 ring-emerald-400' : 'bg-white/10 border-white/15'}
                `}
              >
                <div className="flex sm:flex-col-reverse sm:items-center gap-1 justify-between items-start mb-2">
                  <span className="text-xs font-bold text-blue-200 uppercase">{WEEK_DAYS[dayOfWeek]}</span>
                  <span
                    className={`
                      w-7 h-7 flex items-center justify-center rounded-full text-sm font-bold
                      ${today ? 'bg-emerald-700 text-white' : 'text-white bg-white/10'}
                    `}
                  >
                    {day}
                  </span>
                </div>
                {crossesMonths && (
                  <p className="text-[10px] font-semibold text-emerald-200 mb-1 sm:text-center">{MONTH_NAMES[month]}</p>
                )}
                <div className="space-y-1 overflow-y-auto">
                  {eventsOn(day, month, year).map((event, i) => (
                    <div
                      key={i}
                      className={`
                        p-1.5 rounded text-xs font-medium border-l-2
                        ${eventColors(event.type, 'bg-pink-400/15 border-pink-400 text-pink-200', 'bg-blue-400/15 border-blue-400 text-blue-200', 'bg-amber-400/15 border-amber-400 text-amber-200')}
                      `}
                    >
                      {event.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderMonth = () => (
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-8 gap-1 sm:gap-2 mb-4">
        {WEEK_DAYS.map(day => (
          <div key={day} className="text-center text-[9px] sm:text-xs font-black text-blue-200 uppercase tracking-tight sm:tracking-widest">{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-8 gap-1 sm:gap-2">
        {MONTH_DAYS.map(day => {
          const today = isToday(day);
          return (
            <button
              key={day}
              style={gridStart(day)}
              onClick={() => setSelectedDay(day)}
              className={`
                relative h-24 sm:h-32 flex flex-col items-start justify-start p-1.5 rounded-xl border transition-all overflow-hidden group
                ${today ? 'bg-emerald-400/20 border-emerald-300/40 ring-2 ring-emerald-400 z-10' : 'border-white/15 hover:border-emerald-300/40 hover:bg-emerald-400/10 hover:shadow-md hover:-translate-y-0.5'}
                ${selectedDay === day ? 'ring-2 ring-emerald-400 z-20' : ''}
              `}
            >
              <span className={`text-sm font-bold mb-1 w-6 h-6 flex items-center justify-center rounded-full ${today ? 'bg-emerald-700 text-white' : 'text-white group-hover:bg-white/20'}`}>
                {day}
              </span>
              <div className="flex flex-col gap-1 w-full overflow-hidden">
                {eventsOn(day).map((event, idx) => (
                  <div
                    key={idx}
                    className={`
                      text-[10px] sm:text-xs truncate px-1.5 py-0.5 rounded-md w-full text-left font-medium flex items-center gap-1
                      ${eventColors(event.type, 'bg-pink-400/20 text-pink-200', 'bg-blue-400/20 text-blue-200', 'bg-amber-400/20 text-amber-200')}
                    `}
                  >
                    {event.type === 'birthday' && <Gift size={10} className="shrink-0" />}
                    {event.type === 'rest-day' && <Utensils size={10} className="shrink-0" />}
                    {event.type === 'holiday' && <Star size={10} className="shrink-0" />}
                    <span className="truncate">{event.title}</span>
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderYear = () => (
    <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {MONTH_NAMES.map((name, month) => (
        <div
          key={name}
          className="bg-white/5 rounded-xl border border-white/15 p-3 hover:shadow-md transition-shadow cursor-pointer"
          onClick={() => openMonth(month)}
        >
          <h4 className="text-emerald-200 font-bold mb-2 text-center">{name}</h4>
          <div className="grid grid-cols-8 gap-0.5">
            {MONTH_DAYS.map(day => (
              <div
                key={day}
                style={gridStart(day, month)}
                className={`
                  h-6 rounded-sm text-[8px] flex items-center justify-center font-medium
                  ${isToday(day, month) ? 'bg-emerald-700 text-white' : eventsOn(day, month).length > 0 ? 'bg-emerald-400/20 text-emerald-200' : 'text-blue-200 bg-white/10'}
                `}
              >
                {day}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden border border-white/15">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-400/30 to-emerald-400/10 p-4 sm:p-6 text-white">
          <div className="flex flex-wrap justify-center sm:justify-between items-center gap-4">
            <div className="flex items-center gap-2 bg-white/10 px-1 py-1 rounded-full backdrop-blur-md">
              <button
                onClick={() => moveDays(-NOGA_YEAR_LENGTH)}
                aria-label="Previous year"
                className="p-1 hover:bg-white/20 rounded-full transition-colors text-white/80 hover:text-white"
              >
                <ChevronsLeft size={20} />
              </button>
              <span className="text-sm font-bold min-w-[80px] text-center px-2">Year {nogaView.year}</span>
              <button
                onClick={() => moveDays(NOGA_YEAR_LENGTH)}
                aria-label="Next year"
                className="p-1 hover:bg-white/20 rounded-full transition-colors text-white/80 hover:text-white"
              >
                <ChevronsRight size={20} />
              </button>
            </div>

            <div className="bg-black/20 p-1 rounded-lg flex items-center gap-1 backdrop-blur-sm">
              {VIEWS.map(v => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  aria-pressed={view === v}
                  className={`
                    px-3 py-1.5 rounded-md text-sm font-semibold capitalize transition-all whitespace-nowrap
                    ${view === v ? 'bg-white/20 text-white shadow-sm' : 'text-emerald-100 hover:bg-white/10'}
                  `}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {view !== 'year' && (
            <div className="flex justify-center items-center gap-4 mt-4">
              <button onClick={() => step(-1)} aria-label={`Previous ${view}`} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <ChevronLeft size={28} />
              </button>
              <div className="text-center min-w-[160px]">
                <h3 className="text-2xl font-bold tracking-tight">
                  {view === 'day' ? formatNogaDate(nogaView) : MONTH_NAMES[nogaView.month]}
                </h3>
              </div>
              <button onClick={() => step(1)} aria-label={`Next ${view}`} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <ChevronRight size={28} />
              </button>
            </div>
          )}
        </div>

        <div className="min-h-[400px]">
          {view === 'day' && renderDay()}
          {view === 'week' && renderWeek()}
          {view === 'month' && renderMonth()}
          {view === 'year' && renderYear()}
        </div>
      </div>

      {/* Selected Day Details */}
      {view === 'month' && selectedDay && (
        <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-xl p-6 border border-white/15 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex justify-between items-center mb-4 border-b pb-4">
            <h4 className="text-lg font-bold text-white">{MONTH_NAMES[nogaView.month]} {selectedDay}</h4>
            <span className="text-xs text-blue-100 font-medium">Events</span>
          </div>
          <div className="space-y-3">
            {selectedDayEvents.length > 0 ? (
              selectedDayEvents.map((event, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 border border-white/15">
                  <div className={`p-2 rounded-xl ${eventColors(event.type, 'bg-pink-400/20 text-pink-200', 'bg-blue-400/20 text-blue-200', 'bg-amber-400/20 text-amber-200')}`}>
                    <EventIcon type={event.type} size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-white">{event.title}</p>
                    <p className="text-xs text-blue-100 capitalize">{event.type.replace('-', ' ')}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-blue-200">
                <Info size={32} className="mb-2 opacity-20" />
                <p className="text-sm">No specific events recorded for this day.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;
