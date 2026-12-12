import { useEffect, useState } from 'react';
import api from '../services/api';
export default function ImpactPage() {
  const [data, setData] = useState(null);
  useEffect(() => {
    api.get('/dashboard/impact').then(({ data }) => setData(data.data));
  }, []);
  if (!data) return <p className="p-10">Loading impact data...</p>;
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <p className="text-sm font-semibold text-emerald-700">Measured impact</p>
      <h1 className="mt-1 text-4xl font-bold">Sustainability impact</h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Platform counts are calculated from completed application records. The waste figure is an
        estimate based on a documented assumption.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Completed reuse transactions', data.completedTransactions],
          ['Donated items', data.donatedItems],
          ['Successful exchanges', data.successfulExchanges],
          ['Contributing users', data.contributingUsers],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-4xl font-bold text-emerald-700">{value}</p>
            <p className="mt-2 text-sm text-slate-600">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-xl bg-emerald-900 p-6 text-white">
        <p className="text-sm text-emerald-100">Estimated waste avoided</p>
        <p className="mt-2 text-4xl font-bold">{data.estimatedWasteAvoidedKg} kg</p>
        <p className="mt-3 text-sm text-emerald-100">{data.assumption}</p>
      </div>
    </div>
  );
}
