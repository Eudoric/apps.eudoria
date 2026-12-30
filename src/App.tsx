import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { Calendar as CalendarIcon, Clock, MapPin, Star } from 'lucide-react';
import Calendar from './components/Calendar';
import HolidayChart from './components/HolidayChart';
import NotificationManager from './components/NotificationManager';
import RegionalClock from './components/RegionalClock';
import TimeZones from './components/TimeZones';

// Pages in swipe order. The page is kept in the address (#holidays) so the Back
// button and bookmarks work.
const PAGES = [
  { id: 'calendar', label: 'Calendar', Icon: CalendarIcon },
  { id: 'holidays', label: 'Holidays', Icon: Star },
  { id: 'time-zones', label: 'Time Zones', Icon: Clock },
  { id: 'regional-clock', label: 'Regional Clock', Icon: MapPin },
] as const;

const MIN_SWIPE_PX = 60;

function pageFromHash(): number {
  const index = PAGES.findIndex(p => `#${p.id}` === window.location.hash);
  return Math.max(index, 0);
}

function App() {
  const [page, setPage] = useState(pageFromHash);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setPage(pageFromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const goTo = (index: number) => {
    if (index !== page && PAGES[index]) window.location.assign(`#${PAGES[index].id}`);
  };

  const onTouchStart = (e: TouchEvent) => {
    // Ignore pinches and other multi-finger gestures.
    touchStart.current = e.touches.length === 1
      ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
      : null;
  };

  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    // Only clearly sideways swipes change page, so scrolling isn't affected.
    if (Math.abs(dx) < MIN_SWIPE_PX || Math.abs(dx) < Math.abs(dy) * 2) return;
    goTo(page + (dx < 0 ? 1 : -1));
  };

  return (
    <div
      className="min-h-screen pt-12 pb-28 px-4 touch-pan-y touch-pinch-zoom"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchCancel={() => { touchStart.current = null; }}
    >
      <NotificationManager />
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-white">Noga Calendar</h1>
        </header>

        <nav aria-label="Pages" className="flex justify-center mb-8">
          <div className="grid grid-cols-2 sm:flex gap-1 p-1 bg-white/10 backdrop-blur-md rounded-3xl sm:rounded-full shadow-md border border-white/15">
            {PAGES.map(({ id, label, Icon }, index) => (
              <button
                key={id}
                onClick={() => goTo(index)}
                aria-current={page === index ? 'page' : undefined}
                className={`
                  flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-colors
                  ${page === index ? 'bg-emerald-400/30 text-white' : 'text-blue-100 hover:bg-emerald-400/20'}
                `}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        </nav>

        <main>
          {/* Hidden rather than removed, so the calendar keeps its place. */}
          <div hidden={page !== 0}><Calendar /></div>
          <div hidden={page !== 1}><HolidayChart /></div>
          {page === 2 && <TimeZones />}
          {page === 3 && <RegionalClock />}
        </main>

        <footer className="mt-16 text-center text-blue-100 text-sm">
          <p>&copy; 2026 Apps Eudoria. All rights reserved.</p>
          <p className="mt-1">2023 - Star Sanctum - Wesari &middot; Norvayn &middot; Sundra</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
