import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
export default function ProfilePage() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    rollNumber: user?.rollNumber || '',
    department: user?.department || '',
    course: user?.course || '',
    year: user?.year || '',
    phone: user?.phone || '',
  });
  const [notice, setNotice] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    await api.patch('/auth/profile', form);
    setNotice('Profile updated');
  };
  return (
    <div className="mx-auto max-w-xl px-6 py-10">
      <h1 className="text-3xl font-bold">Student profile</h1>
      <form
        onSubmit={submit}
        className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6"
      >
        <label className="block text-sm font-medium">
          Name
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-1 w-full rounded-lg border px-3 py-2"
          />
        </label>
        <label className="block text-sm font-medium">
          Roll number
          <input
            value={form.rollNumber}
            onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
            className="mt-1 w-full rounded-lg border px-3 py-2"
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm font-medium">
            Department
            <input
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              className="mt-1 w-full rounded-lg border px-3 py-2"
            />
          </label>
          <label className="text-sm font-medium">
            Course
            <input
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              className="mt-1 w-full rounded-lg border px-3 py-2"
            />
          </label>
        </div>
        <label className="block text-sm font-medium">
          Academic year
          <input
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
            className="mt-1 w-full rounded-lg border px-3 py-2"
          />
        </label>
        <label className="block text-sm font-medium">
          Phone
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="mt-1 w-full rounded-lg border px-3 py-2"
          />
        </label>
        <p className="text-sm text-slate-500">Email: {user?.email}</p>
        {notice && <p className="text-sm text-emerald-700">{notice}</p>}
        <button className="w-full rounded-lg bg-emerald-700 py-2.5 font-semibold text-white">
          Save profile
        </button>
      </form>
    </div>
  );
}
