import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { GovernmentJob } from '../types';
import { ArrowLeft } from 'lucide-react';

export const JobDetailPage: React.FC = () => {
  const { id } = useParams();
  const [job, setJob] = useState<GovernmentJob | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/jobs/${id}`)
      .then((res) => setJob(res.data.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <DashboardLayout><div className="p-8 text-slate-500">Loading job details...</div></DashboardLayout>;
  if (!job) return <DashboardLayout><div className="p-8 text-red-600">Job not found.</div></DashboardLayout>;

  return (
    <DashboardLayout>
      <Link to="/jobs" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-[#142B4F] mb-4">
        <ArrowLeft className="w-4 h-4" /> Back to Jobs
      </Link>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-[#0F9D8A] border border-teal-200">
            {job.category} • {job.location}
          </span>
          <h1 className="text-2xl font-bold text-[#142B4F] mt-3">{job.title}</h1>
          <p className="text-sm text-slate-500 mt-1">{job.organization} {job.advtNumber ? `(${job.advtNumber})` : ''}</p>
        </div>

        <p className="text-slate-700 leading-relaxed">{job.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs text-slate-500">Vacancies</p>
            <p className="font-bold text-slate-900 mt-1">{job.vacancies.toLocaleString()}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs text-slate-500">Salary Range</p>
            <p className="font-bold text-slate-900 mt-1">{job.salaryRange || 'As per Govt norms'}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs text-slate-500">Last Date to Apply</p>
            <p className="font-bold text-rose-600 mt-1">{new Date(job.lastDate).toLocaleDateString()}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs text-slate-500">Qualification</p>
            <p className="font-semibold text-slate-900 mt-1 text-sm">{job.qualification}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs text-slate-500">Age Limit</p>
            <p className="font-semibold text-slate-900 mt-1 text-sm">{job.ageLimit || '18 - 35 Years'}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs text-slate-500">Application Fee</p>
            <p className="font-semibold text-slate-900 mt-1 text-sm">{job.applicationFee || 'Nominal'}</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
