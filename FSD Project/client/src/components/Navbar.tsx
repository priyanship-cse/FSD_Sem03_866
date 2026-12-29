import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, LogOut, Menu, ShieldCheck, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onMenuClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onMenuClick }) => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-[#142B4F] text-white border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {onMenuClick && (
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#F59E0B] flex items-center justify-center text-[#142B4F] font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold tracking-wide text-lg leading-none block">GOVT TRACK</span>
              <span className="text-[11px] text-slate-300 leading-none">One Platform. All Government Services.</span>
            </div>
          </Link>
        </div>

        <nav className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                to="/notifications"
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
              </Link>
              <Link
                to="/profile"
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-sm transition-colors"
              >
                <UserIcon className="w-4 h-4 text-[#F59E0B]" />
                <span>{user.fullName}</span>
                {user.role === 'ADMIN' && (
                  <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-[#F59E0B] text-[#142B4F] rounded">
                    ADMIN
                  </span>
                )}
              </Link>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-100 text-sm transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/schemes"
                className="hidden md:inline-block px-3 py-2 text-sm text-slate-200 hover:text-white"
              >
                Schemes
              </Link>
              <Link
                to="/jobs"
                className="hidden md:inline-block px-3 py-2 text-sm text-slate-200 hover:text-white"
              >
                Jobs
              </Link>
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-[#F59E0B] text-[#142B4F] hover:bg-amber-400 transition-colors"
              >
                Register
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};
