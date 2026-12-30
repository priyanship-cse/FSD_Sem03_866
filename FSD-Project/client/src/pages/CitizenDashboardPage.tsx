import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { StatusBadge } from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';
import { FileText, Clock, CheckCircle2, MessageSquareWarning, Bookmark, Briefcase, Plus } from 'lucide-react';

export const CitizenDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/users/dashboard')
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-slate-200 rounded w-64" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => <div key={i} className="h-28 bg-white rounded-2xl" />)}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const stats = data?.stats || {};
  const cards = [
    { label: 'Total Applications', value: stats.totalApplications ?? 0, icon: FileText, color: 'text-[#142B4F] bg-blue-50' },
    { label: 'In Progress', value: stats.pendingApplications ?? 0, icon: Clock, color: 'text-amber-600 bg-amber-50' },
    { label: 'Approved / Done', value: stats.approvedApplications ?? 0, icon: CheckCircle2, color: 'text-[#0F9D8A] bg-teal-50' },
    { label: 'Complaints', value: stats.totalComplaints ?? 0, icon: MessageSquareWarning, color: 'text-rose-600 bg-rose-50' },
  ];

  return (
    <DashboardLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#142B4F]">Welcome back, {user?.fullName}</h1>
          <p className="text-sm text-slate-500">Here is an overview of your government services and applications.</p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/applications/new"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#142B4F] text-white text-sm font-semibold hover:bg-[#1d3b6b]"
          >
            <Plus className="w-4 h-4" /> New Application
          </Link>
          <Link
            to="/complaints/new"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F59E0B] text-[#142B4F] text-sm font-semibold hover:bg-amber-400"
          >
            File Complaint
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${c.color} flex items-center justify-center shrink-0`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-slate-500">{c.label}</p>
                <p className="text-2xl font-bold text-slate-900">{c.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#142B4F]">Recent Applications</h2>
            <Link to="/applications" className="text-sm text-[#0F9D8A] font-medium hover:underline">View all</Link>
          </div>
          {data?.recentApplications?.length ? (
            <div className="space-y-3">
              {data.recentApplications.map((app: any) => (
                <Link
                  key={app.id}
                  to={`/applications/${app.id}`}
                  className="block p-3.5 rounded-xl border border-slate-100 hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 text-sm">{app.title}</span>
                    <StatusBadge status={app.status} />
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Tracking: {app.trackingNumber}</p>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 py-6 text-center">No applications yet.</p>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#142B4F] mb-3">Saved Items</h2>
            <div className="grid grid-cols-2 gap-4">
              <Link to="/schemes" className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100 flex items-center gap-3">
                <Bookmark className="w-5 h-5 text-[#F59E0B]" />
                <div>
                  <p className="text-lg font-bold text-slate-900">{stats.savedSchemesCount ?? 0}</p>
                  <p className="text-xs text-slate-500">Saved Schemes</p>
                </div>
              </Link>
              <Link to="/jobs" className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100 flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-[#0F9D8A]" />
                <div>
                  <p className="text-lg font-bold text-slate-900">{stats.savedJobsCount ?? 0}</p>
                  <p className="text-xs text-slate-500">Saved Jobs</p>
                </div>
              </Link>
            </div>
          </div>

          {data?.announcements?.length > 0 && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-bold text-[#142B4F] mb-3">Announcements</h2>
              <div className="space-y-3">
                {data.announcements.map((a: any) => (
                  <div key={a.id} className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/70">
                    <p className="font-semibold text-sm text-slate-900">{a.title}</p>
                    <p className="text-xs text-slate-600 mt-1">{a.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};
