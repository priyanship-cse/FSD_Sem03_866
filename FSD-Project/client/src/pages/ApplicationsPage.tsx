import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { StatusBadge } from '../components/StatusBadge';
import { Application } from '../types';
import { Plus, Search, ArrowRight } from 'lucide-react';

export const ApplicationsPage: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get('/applications', { params: { search, status } })
      .then((res) => setApplications(res.data.data))
      .finally(() => setLoading(false));
  }, [search, status]);

  return (
    <DashboardLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#142B4F]">My Applications</h1>
          <p className="text-sm text-slate-500">Track and manage all your government service applications.</p>
        </div>
        <Link
          to="/applications/new"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#142B4F] text-white text-sm font-semibold hover:bg-[#1d3b6b]"
        >
          <Plus className="w-4 h-4" /> Add Application
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by title or tracking number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white"
        >
          <option value="ALL">All Statuses</option>
          <option value="SUBMITTED">Submitted</option>
          <option value="UNDER_VERIFICATION">Under Verification</option>
          <option value="DOCUMENT_REQUIRED">Document Required</option>
          <option value="PROCESSING">Processing</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </div>

      {loading ? (
        <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-24 bg-white rounded-2xl animate-pulse" />)}</div>
      ) : applications.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
          <p className="text-slate-500 mb-4">No applications found.</p>
          <Link to="/applications/new" className="text-sm font-semibold text-[#0F9D8A] hover:underline">
            + Create your first application
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {applications.map((app) => (
            <Link
              key={app.id}
              to={`/applications/${app.id}`}
              className="block bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-[#142B4F]/40 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5 mb-1">
                    <span className="font-mono text-xs font-semibold text-[#0F9D8A] bg-teal-50 px-2 py-0.5 rounded">
                      {app.trackingNumber}
                    </span>
                    <StatusBadge status={app.status} />
                  </div>
                  <h3 className="font-bold text-slate-900">{app.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {app.department?.name || 'General'} • Updated {new Date(app.updatedAt).toLocaleDateString()}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-400 shrink-0 hidden sm:block" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};
