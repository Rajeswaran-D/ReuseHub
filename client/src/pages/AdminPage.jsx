import { useEffect, useState } from 'react';
import api from '../services/api';
export default function AdminPage() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  useEffect(() => {
    Promise.all([api.get('/admin/stats'), api.get('/admin/users'), api.get('/admin/reports')]).then(
      ([a, b, c]) => {
        setStats(a.data.data);
        setUsers(b.data.data);
        setReports(c.data.data);
      },
    );
  }, []);
  const remove = async (id) => {
    if (window.confirm('Remove this listing?'))
      await api.patch(`/items/${id}`, { status: 'Unavailable' });
  };
  if (!stats) return <p className="p-10">Loading administration...</p>;
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold">Administration</h1>
      <div className="mt-7 grid gap-4 sm:grid-cols-4">
        {[
          ['Users', stats.users],
          ['Listings', stats.listings],
          ['Completed', stats.completed],
          ['Open reports', stats.openReports],
        ].map(([l, v]) => (
          <div key={l} className="rounded-xl border bg-white p-5">
            <p className="text-3xl font-bold">{v}</p>
            <p className="text-sm text-slate-500">{l}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border bg-white p-5">
          <h2 className="font-bold">Users</h2>
          <div className="mt-4 divide-y">
            {users.map((u) => (
              <div key={u._id} className="py-3">
                <p className="font-medium">{u.name}</p>
                <p className="text-xs text-slate-500">
                  {u.email} · {u.role}
                </p>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-xl border bg-white p-5">
          <h2 className="font-bold">Reported content</h2>
          <div className="mt-4 divide-y">
            {reports.map((r) => (
              <div key={r._id} className="py-3">
                <p className="text-sm">{r.reason}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {r.status} · {r.item?.name || 'Item'}
                </p>
                {r.status === 'Open' && r.item && (
                  <button
                    onClick={() => remove(r.item._id)}
                    className="mt-2 text-xs font-semibold text-red-700"
                  >
                    Remove listing
                  </button>
                )}
              </div>
            ))}
          </div>
          {!reports.length && <p className="mt-4 text-sm text-slate-500">No reports.</p>}
        </section>
      </div>
    </div>
  );
}
