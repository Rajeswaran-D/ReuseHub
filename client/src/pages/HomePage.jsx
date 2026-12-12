import { Link } from 'react-router-dom';
import { ArrowRight, PackageSearch, Handshake, Leaf } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '../services/api';

export default function HomePage() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    api
      .get('/items', { params: { limit: 4 } })
      .then(({ data }) => setItems(data.data.items))
      .catch(() => setItems([]));
  }, []);
  return (
    <div>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800">
            Campus resource reuse
          </span>
          <h1 className="mt-5 max-w-xl text-5xl font-bold leading-tight tracking-tight text-slate-950 sm:text-6xl">
            Give campus items a <span className="text-emerald-700">second life.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Students can donate, exchange, and discover useful items across hostels, libraries,
            labs, and sports facilities.
          </p>
          <div className="mt-8 flex gap-3">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white"
            >
              Explore items <ArrowRight size={18} />
            </Link>
            <Link
              to="/register"
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-800"
            >
              Join the community
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {items.slice(0, 4).map((item, i) => (
            <Link
              key={item._id}
              to={`/items/${item._id}`}
              className={`${i % 2 ? 'mt-8' : ''} rounded-2xl border border-slate-200 bg-white p-5 shadow-sm`}
            >
              <div className="mb-5 h-28 overflow-hidden rounded-xl bg-gradient-to-br from-emerald-100 to-slate-100">
                {item.imageUrl && (
                  <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                )}
              </div>
              <h2 className="font-bold text-slate-900">{item.name}</h2>
              <p className="mt-1 text-sm text-slate-500">
                {item.listingType}
                {item.listingType === 'Selling' ? ` · ₹${item.price}` : ''}
              </p>
            </Link>
          ))}
        </div>
      </section>
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-3">
          {[
            {
              icon: PackageSearch,
              title: 'Discover',
              text: 'Search useful items shared by people nearby.',
            },
            {
              icon: Handshake,
              title: 'Connect',
              text: 'Request an item and coordinate with the owner.',
            },
            {
              icon: Leaf,
              title: 'Reuse',
              text: 'Complete exchanges and reduce unnecessary waste.',
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-emerald-100 text-emerald-700">
                <Icon />
              </div>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
