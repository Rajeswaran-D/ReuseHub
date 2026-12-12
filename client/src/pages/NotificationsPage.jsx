import { useEffect, useState } from 'react';
import api from '../services/api';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const load = () => api.get('/notifications').then(({ data }) => setNotifications(data.data));
  useEffect(() => {
    load();
  }, []);
  const markRead = async (id) => {
    await api.patch(`/notifications/${id}/read`);
    load();
  };
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold">Notifications</h1>
      <div className="mt-7 space-y-3">
        {notifications.map((item) => (
          <article
            key={item._id}
            className={`rounded-xl border p-5 ${item.read ? 'border-slate-200 bg-white' : 'border-emerald-200 bg-emerald-50'}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-bold">{item.title}</h2>
                <p className="mt-1 text-sm text-slate-600">{item.message}</p>
              </div>
              {!item.read && (
                <button
                  onClick={() => markRead(item._id)}
                  className="shrink-0 text-xs font-semibold text-emerald-700"
                >
                  Mark read
                </button>
              )}
            </div>
          </article>
        ))}
        {!notifications.length && <p className="text-slate-500">No notifications.</p>}
      </div>
    </div>
  );
}
