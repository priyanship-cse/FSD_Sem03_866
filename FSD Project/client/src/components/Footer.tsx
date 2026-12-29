import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <div>
          <span className="font-semibold text-[#142B4F]">GOVT TRACK</span> — One Platform. All Government Services.
        </div>
        <div className="flex items-center gap-5">
          <Link to="/schemes" className="hover:text-[#142B4F]">Schemes</Link>
          <Link to="/jobs" className="hover:text-[#142B4F]">Jobs</Link>
          <Link to="/services" className="hover:text-[#142B4F]">Services</Link>
        </div>
      </div>
    </footer>
  );
};
