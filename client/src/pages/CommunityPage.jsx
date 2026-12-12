import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function CommunityPage() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', category: 'Other' });
  const load = () => api.get('/community-requests').then(({ data }) => setItems(data.data));
  useEffect(() => {
    load();
  }, []);
  const submit = async (e) => {
    e.preventDefault();
    await api.post('/community-requests', form);
    setOpen(false);
    setForm({ title: '', description: '', category: 'Other' });
    load();
  };
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex justify-between">
        <div>
          <p className="text-sm font-semibold text-emerald-700">Community board</p>
          <h1 className="mt-1 text-3xl font-bold">Resources needed</h1>
        </div>
        {user && (
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white"
          >
            <Plus size={17} />
            Post request
          </button>
        )}
      </div>
      {open && (
        <form
          onSubmit={submit}
          className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-5 md:grid-cols-2"
        >
          <input
            required
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="rounded-lg border px-3 py-2"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="rounded-lg border px-3 py-2"
          >
            {[
              'Books and Education',
              'Electronics',
              'Furniture',
              'Clothing',
              'Household Items',
              'Accessories',
              'Sports Equipment',
              'Other',
            ].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <textarea
            required
            placeholder="Describe what you need"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="rounded-lg border px-3 py-2 md:col-span-2"
          />
          <button className="rounded-lg bg-emerald-700 py-2 font-semibold text-white md:col-span-2">
            Publish community request
          </button>
        </form>
      )}
      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {items.map((r) => (
          <article key={r._id} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex justify-between">
              <span className="text-xs font-semibold text-emerald-700">{r.category}</span>
              <span className="text-xs text-slate-500">{r.status}</span>
            </div>
            <h2 className="mt-3 font-bold">{r.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{r.description}</p>
            {r.user && (
              <p className="mt-4 text-xs text-slate-500">
                {r.user.name} · {r.user.rollNumber}
              </p>
            )}
          </article>
        ))}
      </div>
      {!items.length && <p className="mt-10 text-slate-500">No community requests yet.</p>}
    </div>
  );
}
