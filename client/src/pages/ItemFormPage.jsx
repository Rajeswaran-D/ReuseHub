import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const categories = [
  'Books and Education',
  'Electronics',
  'Furniture',
  'Clothing',
  'Household Items',
  'Accessories',
  'Sports Equipment',
  'Other',
];
export default function ItemFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    description: '',
    category: 'Other',
    condition: 'Good',
    listingType: 'Donation',
    price: 0,
    imageUrl: '',
    status: 'Available',
  });
  const [error, setError] = useState('');
  useEffect(() => {
    if (id) api.get(`/items/${id}`).then(({ data }) => setForm(data.data));
  }, [id]);
  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api[id ? 'patch' : 'post'](`/items${id ? '/' + id : ''}`, form);
      navigate(`/items/${data.data._id}`);
    } catch (e) {
      setError(e.message);
    }
  };
  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="text-3xl font-bold">{id ? 'Edit listing' : 'Create a listing'}</h1>
      {error && <p className="mt-4 rounded bg-red-50 p-3 text-red-700">{error}</p>}
      <form
        onSubmit={submit}
        className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6"
      >
        <label className="block text-sm font-medium">
          Item name
          <input
            required
            maxLength={100}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>
        <label className="block text-sm font-medium">
          Description
          <textarea
            required
            maxLength={2000}
            rows={5}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium">
            Category
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium">
            Condition
            <select
              value={form.condition}
              onChange={(e) => setForm({ ...form, condition: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            >
              {['Like New', 'Good', 'Fair'].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium">
            Listing type
            <select
              value={form.listingType}
              onChange={(e) => setForm({ ...form, listingType: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            >
              <option>Donation</option>
              <option>Exchange</option>
              <option>Selling</option>
            </select>
          </label>
          {form.listingType === 'Selling' && (
            <label className="text-sm font-medium">
              Price (₹)
              <input
                required
                type="number"
                min="0"
                step="1"
                value={form.price || ''}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </label>
          )}
        </div>
        <label className="block text-sm font-medium">
          Image URL
          <input
            type="url"
            value={form.imageUrl || ''}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>
        {id && (
          <label className="block text-sm font-medium">
            Status
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            >
              {['Available', 'Reserved', 'Completed', 'Unavailable'].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        )}
        <button className="w-full rounded-lg bg-emerald-700 py-2.5 font-semibold text-white">
          {id ? 'Save changes' : 'Publish listing'}
        </button>
      </form>
    </div>
  );
}
