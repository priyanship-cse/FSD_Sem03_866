import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  Briefcase,
  Building2,
  MessageSquareWarning,
  Bell,
  User,
  Settings,
  Shield,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
  const { user } = useAuth();

  const citizenLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/applications', label: 'My Applications', icon: FileText },
    { to: '/schemes', label: 'Govt Schemes', icon: BookOpen },
    { to: '/jobs', label: 'Govt Jobs & Exams', icon: Briefcase },
    { to: '/services', label: 'Services Directory', icon: Building2 },
    { to: '/complaints', label: 'Complaints', icon: MessageSquareWarning },
    { to: '/notifications', label: 'Notifications', icon: Bell },
    { to: '/profile', label: 'Profile & Docs', icon: User },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#142B4F] text-white shadow-sm'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } flex flex-col`}
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-100 lg:hidden">
          <span className="font-bold text-[#142B4F]">Navigation</span>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {citizenLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} className={linkClass} onClick={onClose}>
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          {user?.role === 'ADMIN' && (
            <div className="pt-4 mt-4 border-t border-slate-200">
              <p className="px-3.5 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Administration
              </p>
              <NavLink to="/admin" className={linkClass} onClick={onClose}>
                <Shield className="w-4 h-4 shrink-0 text-[#F59E0B]" />
                <span>Admin Panel</span>
              </NavLink>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50/60">
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Demo Platform: Not an official Government of India portal.
          </p>
        </div>
      </aside>
    </>
  );
};
