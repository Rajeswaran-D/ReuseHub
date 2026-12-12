import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
export default function MyListingsPage() {
  const [items, setItems] = useState([]);
  const load = () => api.get('/items/mine').then(({ data }) => setItems(data.data));
  useEffect(() => {
    load();
  }, []);
  const remove = async (id) => {
    if (window.confirm('Delete this listing?')) {
      await api.delete(`/items/${id}`);
      load();
    }
  };
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex justify-between">
        <h1 className="text-3xl font-bold">My listings</h1>
        <Link to="/items/new" className="rounded-lg bg-emerald-700 px-4 py-2 text-white">
          Create listing
        </Link>
      </div>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((i) => (
          <div key={i._id} className="rounded-xl border border-slate-200 bg-white p-5">
            <span className="text-xs font-semibold text-emerald-700">{i.status}</span>
            <h2 className="mt-2 font-bold">{i.name}</h2>
            <p className="mt-2 line-clamp-2 text-sm text-slate-500">{i.description}</p>
            <div className="mt-5 flex gap-2">
              <Link
                to={`/items/${i._id}/edit`}
                className="flex-1 rounded-lg border px-3 py-2 text-center text-sm"
              >
                Edit
              </Link>
              <button
                onClick={() => remove(i._id)}
                className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      {!items.length && <p className="mt-10 text-slate-500">You have not created any listings.</p>}
    </div>
  );
}
