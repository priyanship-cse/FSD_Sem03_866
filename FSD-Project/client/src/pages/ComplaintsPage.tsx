import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { StatusBadge } from '../components/StatusBadge';
import { Complaint } from '../types';
import { Plus, Search } from 'lucide-react';

export const ComplaintsPage: React.FC = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [trackId, setTrackId] = useState('');
  const [tracked, setTracked] = useState<Complaint | null>(null);
  const [trackError, setTrackError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/complaints')
      .then((res) => setComplaints(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError('');
    setTracked(null);
    if (!trackId.trim()) return;
    try {
      const res = await api.get(`/complaints/track/${trackId.trim()}`);
      setTracked(res.data.data);
    } catch {
      setTrackError('No complaint found with that Tracking ID.');
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#142B4F]">Grievance & Complaints</h1>
          <p className="text-sm text-slate-500">Register complaints and track resolution progress.</p>
        </div>
        <Link
          to="/complaints/new"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F59E0B] text-[#142B4F] text-sm font-bold hover:bg-amber-400"
        >
          <Plus className="w-4 h-4" /> Submit Complaint
        </Link>
      </div>

      <form onSubmit={handleTrack} className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 flex gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Track by Complaint ID (e.g. GT-CMP-2026-1001)..."
            value={trackId}
            onChange={(e) => setTrackId(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm"
          />
        </div>
        <button type="submit" className="px-5 py-2 rounded-xl bg-[#142B4F] text-white text-sm font-semibold">
          Track
        </button>
      </form>

      {trackError && <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-700 text-sm">{trackError}</div>}
      {tracked && (
        <div className="mb-6 bg-teal-50/70 border border-teal-200 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-1">
            <span className="font-mono text-xs font-bold text-[#0F9D8A]">{tracked.trackingId}</span>
            <StatusBadge status={tracked.status} />
          </div>
          <h3 className="font-bold text-slate-900">{tracked.subject}</h3>
          <p className="text-xs text-slate-600 mt-1">Department: {tracked.department?.name}</p>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">{[1, 2].map((i) => <div key={i} className="h-24 bg-white rounded-2xl animate-pulse" />)}</div>
      ) : complaints.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center text-slate-500 border border-slate-200">
          You have not filed any complaints yet.
        </div>
      ) : (
        <div className="space-y-3">
          {complaints.map((c) => (
            <Link
              key={c.id}
              to={`/complaints/${c.id}`}
              className="block bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-[#142B4F]/40"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-mono text-xs font-semibold text-[#142B4F] bg-slate-100 px-2 py-0.5 rounded">
                  {c.trackingId}
                </span>
                <StatusBadge status={c.status} />
              </div>
              <h3 className="font-bold text-slate-900">{c.subject}</h3>
              <p className="text-xs text-slate-500 mt-1">{c.department?.name} • Priority: {c.priority}</p>
            </Link>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};
