import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
export default function RequestsPage({ type }) {
  const [requests, setRequests] = useState([]);
  const load = useCallback(
    () => api.get(`/exchange-requests/${type}`).then(({ data }) => setRequests(data.data)),
    [type],
  );
  useEffect(() => {
    load();
  }, [load]);
  const update = async (id, status) => {
    await api.patch(`/exchange-requests/${id}/status`, { status });
    await load();
  };
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-bold">
        {type === 'incoming' ? 'Incoming requests' : 'My requests'}
      </h1>
      <div className="mt-7 space-y-4">
        {requests.map((r) => (
          <article key={r._id} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <h2 className="font-bold">{r.item?.name || 'Item'}</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {type === 'incoming'
                    ? `From ${r.requester?.name || 'a user'}`
                    : `For ${r.owner?.name || 'item owner'}`}
                </p>
                {r.message && <p className="mt-3 text-sm">{r.message}</p>}
              </div>
              <span className="h-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold">
                {r.status}
              </span>
            </div>
            {type === 'incoming' && r.status === 'Pending' && (
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => update(r._id, 'Accepted')}
                  className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white"
                >
                  Accept
                </button>
                <button
                  onClick={() => update(r._id, 'Rejected')}
                  className="rounded-lg border px-4 py-2 text-sm"
                >
                  Reject
                </button>
              </div>
            )}
            <>
              {type === 'incoming' && r.status === 'Accepted' && (
                <button
                  onClick={() => update(r._id, 'Completed')}
                  className="mt-4 rounded-lg border border-emerald-700 px-4 py-2 text-sm font-semibold text-emerald-700"
                >
                  Mark completed
                </button>
              )}{' '}
              {type === 'mine' && ['Pending', 'Accepted'].includes(r.status) && (
                <button
                  onClick={() => update(r._id, 'Cancelled')}
                  className="mt-4 rounded-lg border px-4 py-2 text-sm"
                >
                  Cancel
                </button>
              )}
            </>
          </article>
        ))}
      </div>
      {!requests.length && <p className="mt-10 text-slate-500">No requests found.</p>}
    </div>
  );
}
