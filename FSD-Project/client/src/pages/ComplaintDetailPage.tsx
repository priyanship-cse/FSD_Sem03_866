import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { StatusBadge } from '../components/StatusBadge';
import { Complaint } from '../types';
import { ArrowLeft, Clock } from 'lucide-react';

export const ComplaintDetailPage: React.FC = () => {
  const { id } = useParams();
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/complaints/${id}`)
      .then((res) => setComplaint(res.data.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <DashboardLayout><div className="p-8 text-slate-500">Loading complaint...</div></DashboardLayout>;
  if (!complaint) return <DashboardLayout><div className="p-8 text-red-600">Complaint not found.</div></DashboardLayout>;

  return (
    <DashboardLayout>
      <Link to="/complaints" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-[#142B4F] mb-4">
        <ArrowLeft className="w-4 h-4" /> Back to Complaints
      </Link>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-mono text-sm font-bold text-[#142B4F] bg-slate-100 px-3 py-1 rounded-lg">
            {complaint.trackingId}
          </span>
          <StatusBadge status={complaint.status} />
        </div>
        <h1 className="text-2xl font-bold text-[#142B4F]">{complaint.subject}</h1>
        <p className="text-sm text-slate-500 mt-1">
          Department: {complaint.department?.name} • Priority: {complaint.priority}
        </p>
        <p className="mt-4 text-slate-700 leading-relaxed">{complaint.description}</p>
        {complaint.resolutionNotes && (
          <div className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-800">
            <strong>Resolution Notes:</strong> {complaint.resolutionNotes}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h2 className="text-lg font-bold text-[#142B4F] mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5" /> Complaint History
        </h2>
        <div className="space-y-4">
          {complaint.statusHistory?.map((h) => (
            <div key={h.id} className="relative pl-6 pb-4 border-l-2 border-slate-200 last:border-l-0 last:pb-0">
              <div className="w-3 h-3 rounded-full bg-[#F59E0B] absolute -left-[7px] top-1.5" />
              <div className="flex items-center gap-2 mb-1">
                <StatusBadge status={h.status} />
                <span className="text-xs text-slate-400">{new Date(h.changedAt).toLocaleString()}</span>
              </div>
              <p className="text-sm text-slate-700">{h.description}</p>
              <p className="text-xs text-slate-400 mt-0.5">Updated by: {h.updatedBy}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};
