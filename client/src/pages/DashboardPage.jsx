import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Inbox, Send, RefreshCw } from 'lucide-react';
import api from '../services/api';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  useEffect(() => {
    api.get('/dashboard').then(({ data }) => setData(data.data));
  }, []);
  if (!data) return <p className="p-10">Loading dashboard...</p>;
  const cards = [
    ['Total listings', data.totalListings, Package, '/my-listings'],
    ['Available items', data.availableItems, Package, '/my-listings'],
    ['Incoming requests', data.incomingRequests, Inbox, '/incoming-requests'],
    ['Outgoing requests', data.outgoingRequests, Send, '/my-requests'],
    ['Successful exchanges', data.successfulExchanges, RefreshCw, '/my-requests'],
  ];
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold text-emerald-700">Your activity</p>
          <h1 className="mt-1 text-3xl font-bold">Dashboard</h1>
        </div>
        <Link
          to="/items/new"
          className="rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white"
        >
          Create listing
        </Link>
      </div>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map(([title, value, Icon, path]) => (
          <Link
            key={title}
            to={path}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <Icon className="text-emerald-700" size={20} />
            <p className="mt-5 text-3xl font-bold">{value}</p>
            <p className="mt-1 text-sm text-slate-500">{title}</p>
          </Link>
        ))}
      </div>
      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-bold">Recent activity</h2>
        {data.recentActivity.length ? (
          <div className="mt-4 divide-y">
            {data.recentActivity.map((r) => (
              <div key={r._id} className="flex justify-between py-3 text-sm">
                <span>{r.item?.name}</span>
                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs">{r.status}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-slate-500">No recent exchange activity.</p>
        )}
      </section>
    </div>
  );
}
