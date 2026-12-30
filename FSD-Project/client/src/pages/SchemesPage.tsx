import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { GovernmentScheme, SchemeCategory } from '../types';
import { useAuth } from '../context/AuthContext';
import { Search, Bookmark, ArrowRight } from 'lucide-react';

export const SchemesPage: React.FC = () => {
  const { user } = useAuth();
  const [schemes, setSchemes] = useState<GovernmentScheme[]>([]);
  const [categories, setCategories] = useState<SchemeCategory[]>([]);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/schemes/categories').then((res) => setCategories(res.data.data));
    if (user) {
      api.get('/schemes/saved').then((res) => {
        setSavedIds(new Set(res.data.data.map((s: GovernmentScheme) => s.id)));
      });
    }
  }, [user]);

  useEffect(() => {
    setLoading(true);
    api.get('/schemes', { params: { search, category } })
      .then((res) => setSchemes(res.data.data))
      .finally(() => setLoading(false));
  }, [search, category]);

  const toggleSave = async (id: string) => {
    if (!user) return;
    const res = await api.post(`/schemes/${id}/save`);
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
        <h1 className="text-2xl font-bold text-[#142B4F]">Government Schemes Explorer</h1>
        <p className="text-sm text-slate-500">Discover central and state welfare schemes (Demo Data).</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search schemes by name, benefit..."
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
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => <div key={i} className="h-44 bg-white rounded-2xl animate-pulse" />)}
        </div>
      ) : schemes.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center text-slate-500 border border-slate-200">
          No schemes matched your search criteria.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {schemes.map((s) => (
            <div key={s.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                    {s.category?.name}
                  </span>
                  {user && (
                    <button
                      onClick={() => toggleSave(s.id)}
                      className={`p-1.5 rounded-lg transition-colors ${savedIds.has(s.id) ? 'text-[#F59E0B] bg-amber-50' : 'text-slate-400 hover:bg-slate-100'}`}
                      title="Save scheme"
                    >
                      <Bookmark className="w-4 h-4" fill={savedIds.has(s.id) ? 'currentColor' : 'none'} />
                    </button>
                  )}
                </div>
                <h3 className="text-lg font-bold text-[#142B4F] mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 line-clamp-2 mb-3">{s.summary}</p>
                <p className="text-xs text-slate-500 mb-4">Department: {s.department?.name}</p>
              </div>
              <Link
                to={`/schemes/${s.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F9D8A] hover:underline"
              >
                View Details & Eligibility <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};
