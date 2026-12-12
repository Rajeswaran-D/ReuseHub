import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Package, Pencil, UserRound } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ItemDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');
  useEffect(() => {
    api.get(`/items/${id}`).then(({ data }) => setItem(data.data));
  }, [id]);
  if (!item) return <p className="p-10">Loading item...</p>;
  const ownerId = item.owner?._id || item.owner;
  const submit = async () => {
    try {
      await api.post('/exchange-requests', { item: id, message });
      setNotice('Request submitted successfully.');
    } catch (e) {
      setNotice(e.message || 'Unable to submit request');
    }
  };
  const report = async () => {
    const reason = window.prompt('Why are you reporting this listing?');
    if (reason)
      try {
        await api.post(`/items/${id}/reports`, { reason });
        setNotice('Report submitted.');
      } catch (e) {
        setNotice(e.message);
      }
  };
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <div className="grid gap-8 md:grid-cols-[1.2fr_.8fr]">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {item.imageUrl ? (
            <img src={item.imageUrl} alt={item.name} className="h-96 w-full object-cover" />
          ) : (
            <div className="grid h-96 place-items-center bg-gradient-to-br from-emerald-50 to-slate-100 text-emerald-700">
              <Package size={64} />
            </div>
          )}
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            {item.listingType}
          </span>
          <h1 className="mt-4 text-3xl font-bold">{item.name}</h1>
          {item.listingType === 'Selling' && (
            <p className="mt-3 text-2xl font-bold text-emerald-700">₹{item.price}</p>
          )}
          <dl className="mt-6 grid grid-cols-2 gap-3 border-y py-4 text-sm">
            <div>
              <dt className="text-slate-500">Category</dt>
              <dd className="mt-1 font-semibold">{item.category}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Condition</dt>
              <dd className="mt-1 font-semibold">{item.condition}</dd>
            </div>
          </dl>
          <p className="mt-5 leading-7 text-slate-600">{item.description}</p>
          {item.owner && (
            <div className="mt-5 rounded-lg bg-slate-50 p-4">
              <div className="flex items-center gap-2 font-semibold">
                <UserRound size={17} />
                {item.owner.name}
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {item.owner.rollNumber} · {item.owner.department} · {item.owner.course} ·{' '}
                {item.owner.year}
              </p>
            </div>
          )}
          {notice && (
            <p className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
              {notice}
            </p>
          )}
          {(user?.id || user?._id) === ownerId ? (
            <button
              onClick={() => navigate(`/items/${id}/edit`)}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 py-2.5 font-semibold"
            >
              <Pencil size={17} />
              Edit listing
            </button>
          ) : user ? (
            <>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Add a note to the owner"
                className="mt-6 w-full rounded-lg border border-slate-300 p-3"
                disabled={item.status !== 'Available'}
              />
              <button
                onClick={submit}
                disabled={item.status !== 'Available'}
                className="mt-3 w-full rounded-lg bg-emerald-700 py-2.5 font-semibold text-white disabled:opacity-50"
              >
                Request this item
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="mt-6 w-full rounded-lg bg-emerald-700 py-2.5 font-semibold text-white"
            >
              Sign in to request
            </button>
          )}
          <button onClick={report} className="mt-4 w-full text-sm text-slate-500 underline">
            Report listing
          </button>
        </div>
      </div>
    </div>
  );
}
