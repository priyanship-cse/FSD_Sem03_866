import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { DocumentItem } from '../types';
import { FileText, Trash2, Upload } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    state: user?.state || '',
    district: user?.district || '',
    address: user?.address || '',
    pincode: user?.pincode || '',
  });
  const [docs, setDocs] = useState<DocumentItem[]>([]);
  const [docTitle, setDocTitle] = useState('');
  const [docType, setDocType] = useState('Aadhaar');
  const [file, setFile] = useState<File | null>(null);
  const [msg, setMsg] = useState('');

  const loadDocs = () => {
    api.get('/users/documents').then((res) => setDocs(res.data.data));
  };

  useEffect(() => {
    loadDocs();
  }, []);

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.put('/users/profile', form);
    await refreshUser();
    setMsg('Profile updated successfully.');
    setTimeout(() => setMsg(''), 3000);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    fd.append('title', docTitle || file.name);
    fd.append('documentType', docType);
    await api.post('/users/documents', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    setDocTitle('');
    setFile(null);
    loadDocs();
  };

  const handleDeleteDoc = async (id: string) => {
    await api.delete(`/users/documents/${id}`);
    loadDocs();
  };

  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold text-[#142B4F] mb-6">Profile & Document Vault</h1>

      {msg && <div className="mb-4 p-3 rounded-xl bg-emerald-50 text-emerald-700 text-sm">{msg}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#142B4F] mb-4">Personal Details</h2>
          <form onSubmit={handleProfileSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Pincode</label>
                <input
                  type="text"
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">State</label>
                <input
                  type="text"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">District</label>
                <input
                  type="text"
                  value={form.district}
                  onChange={(e) => setForm({ ...form, district: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#142B4F] text-white text-sm font-semibold">
              Save Profile
            </button>
          </form>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#142B4F] mb-4">Document Vault</h2>
          <form onSubmit={handleUpload} className="space-y-3 mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <input
              type="text"
              placeholder="Document Title (e.g. Aadhaar Card)"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
            />
            <div className="flex gap-2">
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              >
                <option value="Aadhaar">Aadhaar</option>
                <option value="PAN">PAN</option>
                <option value="Income Certificate">Income Certificate</option>
                <option value="Domicile">Domicile</option>
                <option value="Other">Other</option>
              </select>
              <input
                type="file"
                required
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="text-xs flex-1"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F9D8A] text-white text-sm font-semibold"
            >
              <Upload className="w-4 h-4" /> Upload Document
            </button>
          </form>

          <div className="space-y-2">
            {docs.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-4">No documents uploaded yet.</p>
            ) : (
              docs.map((d) => (
                <div key={d.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-200">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-[#142B4F]" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{d.title}</p>
                      <p className="text-xs text-slate-500">{d.documentType} • {(d.fileSize / 1024).toFixed(1)} KB</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteDoc(d.id)}
                    className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
