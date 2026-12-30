import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Briefcase, Building2, FileCheck2, MessageSquareWarning, ShieldCheck } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const LandingPage: React.FC = () => {
  const features = [
    {
      title: 'Application Tracking',
      desc: 'Track certificates, welfare applications, and status timelines in real time.',
      icon: FileCheck2,
      color: 'bg-blue-50 text-[#142B4F]',
    },
    {
      title: 'Government Schemes',
      desc: 'Explore central & state welfare schemes with eligibility and required documents.',
      icon: BookOpen,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      title: 'Jobs & Exams',
      desc: 'Stay updated on UPSC, SSC, Banking, and Railway recruitment notifications.',
      icon: Briefcase,
      color: 'bg-teal-50 text-[#0F9D8A]',
    },
    {
      title: 'Grievance Redressal',
      desc: 'File department complaints with unique tracking IDs and resolution history.',
      icon: MessageSquareWarning,
      color: 'bg-rose-50 text-rose-600',
    },
    {
      title: 'Services Directory',
      desc: 'Find processing times, fees, and document checklists for essential citizen services.',
      icon: Building2,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'Secure Document Vault',
      desc: 'Upload and manage Aadhaar, income certificates, and supporting evidence.',
      icon: ShieldCheck,
      color: 'bg-emerald-50 text-emerald-600',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA]">
      <Navbar />

      <section className="bg-gradient-to-br from-[#142B4F] via-[#1B3A6B] to-[#0F2342] text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-[#F59E0B] text-xs font-semibold tracking-wider uppercase mb-4">
            Unified Citizen Services Platform
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5">
            One Platform. All Government Services.
          </h1>
          <p className="text-lg text-slate-200 max-w-2xl mx-auto mb-8">
            Track your government applications, discover eligible welfare schemes, explore public sector jobs, and resolve grievances — all from a single unified dashboard.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F59E0B] text-[#142B4F] font-bold hover:bg-amber-400 transition-colors"
            >
              Get Started Free <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/20 transition-colors"
            >
              Citizen / Admin Login
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 max-w-6xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#142B4F]">Everything You Need as a Citizen</h2>
          <p className="text-slate-600 mt-2">Built for transparency, speed, and ease of access.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
};
