import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { GovernmentJob } from '../types';
import { useAuth } from '../context/AuthContext';
import { Search, Bookmark, Calendar, Users, ArrowRight } from 'lucide-react';

export const JobsPage: React.FC = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<GovernmentJob[]>([]);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      api.get('/jobs/saved').then((res) => {
        setSavedIds(new Set(res.data.data.map((j: GovernmentJob) => j.id)));
      });
    }
  }, [user]);

  useEffect(() => {
    setLoading(true);
    api.get('/jobs', { params: { search, category } })
      .then((res) => setJobs(res.data.data))
      .finally(() => setLoading(false));
  }, [search, category]);

  const toggleSave = async (id: string) => {
    if (!user) return;
    const res = await api.post(`/jobs/${id}/save`);
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (res.data.saved) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#142B4F]">Government Jobs & Exams</h1>
        <p className="text-sm text-slate-500">Latest public sector recruitment notifications (Demo Data).</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search by exam, organization, qualification..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#142B4F]"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white"
        >
          {['All', 'UPSC', 'SSC', 'Banking', 'Railways', 'State PSC'].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => <div key={i} className="h-32 bg-white rounded-2xl animate-pulse" />)}
        </div>
      ) : jobs.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center text-slate-500 border border-slate-200">
          No jobs found matching your filters.
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-[#0F9D8A] border border-teal-200">
                    {job.category}
                  </span>
                  <span className="text-xs text-slate-500">{job.organization}</span>
                </div>
                <h3 className="text-lg font-bold text-[#142B4F]">{job.title}</h3>
                <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-slate-600">
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {job.vacancies.toLocaleString()} Vacancies</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Last Date: {new Date(job.lastDate).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {user && (
                  <button
                    onClick={() => toggleSave(job.id)}
                    className={`p-2 rounded-xl border transition-colors ${savedIds.has(job.id) ? 'text-[#F59E0B] border-amber-200 bg-amber-50' : 'text-slate-400 border-slate-200 hover:bg-slate-50'}`}
                  >
                    <Bookmark className="w-4 h-4" fill={savedIds.has(job.id) ? 'currentColor' : 'none'} />
                  </button>
                )}
                <Link
                  to={`/jobs/${job.id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#142B4F] text-white text-sm font-semibold hover:bg-[#1d3b6b]"
                >
                  Details <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};
