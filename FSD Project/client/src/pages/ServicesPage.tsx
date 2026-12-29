import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { GovernmentService } from '../types';
import { Search, Clock, IndianRupee } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<GovernmentService[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get('/services', { params: { search, category } })
      .then((res) => setServices(res.data.data))
      .finally(() => setLoading(false));
  }, [search, category]);

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#142B4F]">Government Services Directory</h1>
        <p className="text-sm text-slate-500">Essential citizen services, required documents, and processing timelines.</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search services (e.g. Income Certificate, Aadhaar, Driving License)..."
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
          {['All', 'Certificates', 'Identity', 'Transport', 'Revenue'].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => <div key={i} className="h-44 bg-white rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((svc) => (
            <div key={svc.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-[#142B4F]">
                  {svc.category}
                </span>
                <h3 className="text-lg font-bold text-[#142B4F] mt-2 mb-1">{svc.name}</h3>
                <p className="text-sm text-slate-600 mb-4">{svc.description}</p>
                <div className="flex flex-wrap gap-4 text-xs text-slate-500 mb-4">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {svc.processingTime}</span>
                  <span className="flex items-center gap-1"><IndianRupee className="w-3.5 h-3.5" /> {svc.fee}</span>
                </div>
              </div>
              <Link
                to="/applications/new"
                className="inline-flex justify-center px-4 py-2 rounded-xl bg-slate-100 hover:bg-[#142B4F] hover:text-white text-sm font-semibold text-[#142B4F] transition-colors"
              >
                Track This Service Application
              </Link>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};
