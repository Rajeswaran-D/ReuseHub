import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Leaf, LogOut, Bell, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const linkClass = ({ isActive }) =>
    `text-sm font-medium ${isActive ? 'text-emerald-700' : 'text-slate-600 hover:text-slate-950'}`;
  const signOut = () => {
    logout();
    navigate('/');
  };
  return (
    <div className="min-h-screen bg-[#f7faf8]">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2 font-bold text-slate-900">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-700 text-white">
              <Leaf size={20} />
            </span>
            Campus Reuse Hub
          </Link>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            <Menu />
          </button>
          <nav
            className={`${open ? 'flex' : 'hidden'} absolute left-0 top-16 w-full flex-col gap-4 border-b bg-white p-4 md:static md:flex md:w-auto md:flex-row md:border-0 md:p-0`}
          >
            <NavLink to="/explore" className={linkClass}>
              Explore
            </NavLink>
            <NavLink to="/community" className={linkClass}>
              Community
            </NavLink>
            <NavLink to="/impact" className={linkClass}>
              Impact
            </NavLink>
            {user ? (
              <>
                <NavLink to="/dashboard" className={linkClass}>
                  Dashboard
                </NavLink>
                {user.role === 'Admin' && (
                  <NavLink to="/admin" className={linkClass}>
                    Admin
                  </NavLink>
                )}
                <Link to="/notifications" className="text-slate-500" title="Notifications">
                  <Bell size={18} />
                </Link>
                <button
                  onClick={signOut}
                  className="flex items-center gap-1 text-sm font-medium text-slate-600"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-slate-700">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white"
                >
                  Join Reuse Hub
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
