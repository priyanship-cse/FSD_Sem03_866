import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { StatusBadge } from '../components/StatusBadge';
import { Application } from '../types';
import { ArrowLeft, Clock } from 'lucide-react';

export const ApplicationDetailPage: React.FC = () => {
  const { id } = useParams();
  const [app, setApp] = useState<Application | null>(null);
  const [status, setStatus] = useState('PROCESSING');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const load = () => {
    api.get(`/applications/${id}`)
      .then((res) => {
        setApp(res.data.data);
        setStatus(res.data.data.status);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, [id]);

  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    setUpdating(true);
    try {
      await api.patch(`/applications/${id}/status`, { status, description });
      setDescription('');
      load();
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <DashboardLayout><div className="p-8 text-slate-500">Loading application...</div></DashboardLayout>;
  if (!app) return <DashboardLayout><div className="p-8 text-red-600">Application not found.</div></DashboardLayout>;

  return (
    <DashboardLayout>
      <Link to="/applications" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-[#142B4F] mb-4">
        <ArrowLeft className="w-4 h-4" /> Back to Applications
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="font-mono text-sm font-bold text-[#0F9D8A] bg-teal-50 px-3 py-1 rounded-lg">
                {app.trackingNumber}
              </span>
              <StatusBadge status={app.status} />
            </div>
            <h1 className="text-2xl font-bold text-[#142B4F]">{app.title}</h1>
            <p className="text-sm text-slate-500 mt-1">
              Applicant: {app.applicantName} • Department: {app.department?.name || 'General'}
            </p>
            {app.notes && <p className="mt-4 text-sm text-slate-700 bg-slate-50 p-3 rounded-xl">{app.notes}</p>}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#142B4F] mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5" /> Status Timeline
            </h2>
            <div className="space-y-4">
              {app.statusHistory?.map((h) => (
                <div key={h.id} className="relative pl-6 pb-4 border-l-2 border-slate-200 last:border-l-0 last:pb-0">
                  <div className="w-3 h-3 rounded-full bg-[#0F9D8A] absolute -left-[7px] top-1.5" />
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <StatusBadge status={h.status} />
                    <span className="text-xs text-slate-400">{new Date(h.changedAt).toLocaleString()}</span>
                  </div>
                  <p className="text-sm text-slate-700">{h.description}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Updated by: {h.updatedBy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm h-fit">
          <h2 className="text-lg font-bold text-[#142B4F] mb-3">Update Status</h2>
          <form onSubmit={handleUpdateStatus} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">New Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="SUBMITTED">Submitted</option>
                <option value="UNDER_VERIFICATION">Under Verification</option>
                <option value="DOCUMENT_REQUIRED">Document Required</option>
                <option value="PROCESSING">Processing</option>
                <option value="APPROVED">Approved</option>
                <option value="REJECTED">Rejected</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Update Note *</label>
              <textarea
                rows={3}
                required
                placeholder="Describe the status update..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={updating}
              className="w-full py-2.5 rounded-xl bg-[#0F9D8A] text-white font-semibold text-sm hover:bg-teal-700 disabled:opacity-60"
            >
              {updating ? 'Updating...' : 'Save Status Update'}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};
