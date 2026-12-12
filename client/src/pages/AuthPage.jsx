import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ mode }) {
  const registerMode = mode === 'register';
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    rollNumber: '',
    department: '',
    course: '',
    year: '',
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const payload = registerMode
        ? form
        : { email: form.email.trim().toLowerCase(), password: form.password };
      const { data } = await api.post(`/auth/${registerMode ? 'register' : 'login'}`, payload);
      login(data.data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Unable to continue');
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-950">
          {registerMode ? 'Create your account' : 'Welcome back'}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {registerMode
            ? 'Start sharing and finding useful items.'
            : 'Sign in to manage your reuse activity.'}
        </p>
        {error && (
          <div className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
        )}
        {!registerMode && (
          <button
            type="button"
            onClick={() =>
              setForm((current) => ({
                ...current,
                email: 'meera@campus.edu',
                password: 'Campus123!',
              }))
            }
            className="mt-4 w-full rounded-lg border border-emerald-200 bg-emerald-50 py-2 text-sm font-semibold text-emerald-800"
          >
            Use demo student account
          </button>
        )}
        <form onSubmit={submit} className="mt-6 space-y-4">
          {registerMode && (
            <label className="block text-sm font-medium">
              Name
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </label>
          )}
          <label className="block text-sm font-medium">
            Email
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="block text-sm font-medium">
            Password
            <input
              required
              type="password"
              minLength={8}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
          {registerMode && (
            <>
              <label className="block text-sm font-medium">
                Roll number
                <input
                  required
                  value={form.rollNumber}
                  onChange={(e) => setForm({ ...form, rollNumber: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-sm font-medium">
                  Department
                  <input
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Course
                  <input
                    value={form.course}
                    onChange={(e) => setForm({ ...form, course: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </label>
              </div>
              <label className="block text-sm font-medium">
                Academic year
                <select
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                >
                  <option value="">Select year</option>
                  {[
                    'First year',
                    'Second year',
                    'Third year',
                    'Fourth year',
                    'Postgraduate',
                    'Staff',
                  ].map((y) => (
                    <option key={y}>{y}</option>
                  ))}
                </select>
              </label>
            </>
          )}
          <button
            disabled={busy}
            className="w-full rounded-lg bg-emerald-700 py-2.5 font-semibold text-white disabled:opacity-60"
          >
            {busy ? 'Please wait...' : registerMode ? 'Create account' : 'Sign in'}
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-slate-600">
          {registerMode ? 'Already have an account?' : 'New to Reuse Hub?'}{' '}
          <Link
            className="font-semibold text-emerald-700"
            to={registerMode ? '/login' : '/register'}
          >
            {registerMode ? 'Sign in' : 'Create account'}
          </Link>
        </p>
      </div>
    </div>
  );
}
