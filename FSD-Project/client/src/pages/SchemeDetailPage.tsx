import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { GovernmentScheme } from '../types';
import { ArrowLeft, CheckCircle2, FileText } from 'lucide-react';

export const SchemeDetailPage: React.FC = () => {
  const { id } = useParams();
  const [scheme, setScheme] = useState<GovernmentScheme | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/schemes/${id}`)
      .then((res) => setScheme(res.data.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <DashboardLayout><div className="p-8 text-slate-500">Loading scheme details...</div></DashboardLayout>;
  if (!scheme) return <DashboardLayout><div className="p-8 text-red-600">Scheme not found.</div></DashboardLayout>;

  return (
    <DashboardLayout>
      <Link to="/schemes" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-[#142B4F] mb-4">
        <ArrowLeft className="w-4 h-4" /> Back to Schemes
      </Link>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            {scheme.category?.name} • {scheme.state}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#142B4F] mt-3">{scheme.title}</h1>
          <p className="text-sm text-slate-500 mt-1">{scheme.department?.name}</p>
        </div>

        <p className="text-slate-700 leading-relaxed">{scheme.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-xl bg-teal-50/60 border border-teal-200">
            <h3 className="font-bold text-[#0F9D8A] mb-2">Key Benefits</h3>
            <p className="text-sm text-slate-700">{scheme.benefits}</p>
          </div>
          <div className="p-5 rounded-xl bg-blue-50/60 border border-blue-200">
            <h3 className="font-bold text-[#142B4F] mb-2">Eligibility</h3>
            <p className="text-sm text-slate-700">{scheme.eligibility}</p>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#142B4F]" /> Required Documents
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {scheme.requiredDocuments.map((doc) => (
              <li key={doc} className="flex items-center gap-2 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-[#0F9D8A] shrink-0" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm text-slate-500">
            Application Mode: <span className="font-medium text-slate-800">{scheme.applicationMode}</span>
          </div>
          <Link
            to="/applications/new"
            className="px-5 py-2.5 rounded-xl bg-[#142B4F] text-white text-sm font-semibold hover:bg-[#1d3b6b]"
          >
            Track Application for This Scheme
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
};
