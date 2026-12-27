import { useEffect, useState } from 'react';
import { Bell, BellOff } from 'lucide-react';
import { formatNogaDate, getNogaDate } from '../utils/nogaCalendar';
import { getEventsForDate, type EudoriaEvent } from '../utils/events';
import { getStandardDay } from '../utils/timeZones';

const LABELS: Record<EudoriaEvent['type'], string> = {
  birthday: '🎂 Birthday',
  'rest-day': '🕯️ Rest Day',
  holiday: '✨ Holiday',
  observance: '✨ Holiday',
};

async function notifyTodaysEvents() {
  const today = getNogaDate(getStandardDay(new Date()));
  const events = getEventsForDate(today.year, today.month, today.day);
  if (events.length === 0) return;

  // Phones only allow notifications through the service worker.
  const registration = 'serviceWorker' in navigator ? await navigator.serviceWorker.ready : null;

  events.forEach(event => {
    const title = `${LABELS[event.type]}: ${event.title}`;
    const options = {
      body: `Today is ${event.title}! Welcome to ${formatNogaDate(today)}.`,
      icon: `${import.meta.env.BASE_URL}pwa-192x192.png`,
    };
    if (registration && 'showNotification' in registration) {
      registration.showNotification(title, options);
    } else {
      new Notification(title, options);
    }
  });
}

const NotificationManager = () => {
  const [permission, setPermission] = useState<NotificationPermission>(
    () => ('Notification' in window ? Notification.permission : 'default')
  );

  // Runs on load if already allowed, and again when permission is granted.
  useEffect(() => {
    if (permission === 'granted') notifyTodaysEvents();
  }, [permission]);

  const requestPermission = async () => {
    if (!('Notification' in window)) {
      alert('This browser does not support desktop notifications');
      return;
    }
    setPermission(await Notification.requestPermission());
  };

  if (permission === 'granted') return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={requestPermission}
        className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-3 rounded-full shadow-lg hover:bg-emerald-700 transition-all animate-bounce"
      >
        {permission === 'denied' ? <BellOff size={20} /> : <Bell size={20} />}
        <span className="font-medium">
          {permission === 'denied' ? 'Notifications Blocked' : 'Enable Event Reminders'}
        </span>
      </button>
    </div>
  );
};

export default NotificationManager;
