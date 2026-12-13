import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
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
export default function ExplorePage() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    condition: '',
    listingType: '',
    sort: 'newest',
  });
  const [loadedFilters, setLoadedFilters] = useState(null);
  const loading = loadedFilters !== filters;
  useEffect(() => {
    let active = true;
    api
      .get('/items', { params: filters })
      .then(({ data }) => {
        if (active) setItems(data.data.items);
      })
      .finally(() => {
        if (active) setLoadedFilters(filters);
      });
    return () => {
      active = false;
    };
  }, [filters]);
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-emerald-700">Community marketplace</p>
          <h1 className="mt-1 text-3xl font-bold">Explore available items</h1>
        </div>
        <Link
          to="/items/new"
          className="rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white"
        >
          List an item
        </Link>
      </div>
      <div className="mt-7 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 md:grid-cols-3 lg:grid-cols-5">
        <label className="relative">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          <input
            placeholder="Search items"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="w-full rounded-lg border border-slate-300 py-2 pl-10 pr-3"
          />
        </label>
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          value={filters.condition}
          onChange={(e) => setFilters({ ...filters, condition: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2"
        >
          <option value="">All conditions</option>
          {['Like New', 'Good', 'Fair'].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          value={filters.listingType}
          onChange={(e) => setFilters({ ...filters, listingType: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2"
        >
          <option value="">All types</option>
          <option>Donation</option>
          <option>Exchange</option>
          <option>Selling</option>
        </select>
        <select
          value={filters.sort}
          onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2"
        >
          <option value="newest">Newest first</option>
          <option value="name">Name A-Z</option>
          <option value="priceLow">Price low to high</option>
          <option value="priceHigh">Price high to low</option>
        </select>
      </div>
      {loading ? (
        <p className="py-12 text-slate-500">Loading items...</p>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item._id}
              to={`/items/${item._id}`}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="h-44 bg-gradient-to-br from-emerald-50 to-slate-100">
                {item.imageUrl && (
                  <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                )}
              </div>
              <div className="p-5">
                <div className="flex justify-between gap-3">
                  <h2 className="font-bold text-slate-900">{item.name}</h2>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                    {item.listingType}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-sm text-slate-600">{item.description}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span>{item.condition}</span>
                  {item.listingType === 'Selling' && (
                    <strong className="text-base text-slate-900">₹{item.price}</strong>
                  )}
                </div>
              </div>
            </Link>
          ))}
          {!items.length && (
            <p className="col-span-full py-12 text-center text-slate-500">
              No items match these filters.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
