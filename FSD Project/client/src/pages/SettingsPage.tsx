import React from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';

export const SettingsPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-[#142B4F] mb-6">Account Settings</h1>
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm max-w-2xl space-y-4">
        <div>
          <p className="text-xs text-slate-500 uppercase font-semibold">Account Email</p>
          <p className="text-sm font-medium text-slate-900 mt-1">{user?.email}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase font-semibold">Role</p>
          <p className="text-sm font-medium text-slate-900 mt-1">{user?.role}</p>
        </div>
        <div className="pt-4 border-t border-slate-100">
          <p className="text-sm text-slate-600">
            GOVT TRACK uses JWT-based authentication and encrypted password storage.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};
