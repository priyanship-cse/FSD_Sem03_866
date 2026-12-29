import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { StatusBadge } from '../components/StatusBadge';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, FileText, MessageSquareWarning, BookOpen } from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const [analytics, setAnalytics] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [complaints, setComplaints] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [tab, setTab] = useState<'overview' | 'users' | 'applications' | 'complaints' | 'audit'>('overview');

  const loadAll = () => {
    api.get('/admin/analytics').then((r) => setAnalytics(r.data.data));
    api.get('/admin/users').then((r) => setUsers(r.data.data));
    api.get('/admin/applications').then((r) => setApplications(r.data.data));
    api.get('/admin/complaints').then((r) => setComplaints(r.data.data));
    api.get('/admin/audit-logs').then((r) => setAuditLogs(r.data.data));
  };

  useEffect(() => {
    loadAll();
  }, []);

  const toggleUser = async (id: string) => {
    await api.patch(`/admin/users/${id}/toggle`);
    loadAll();
  };

  const counts = analytics?.counts || {};

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#142B4F]">Admin Control Center</h1>
        <p className="text-sm text-slate-500">Manage users, applications, complaints, and platform analytics.</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {(['overview', 'users', 'applications', 'complaints', 'audit'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold capitalize transition-colors ${
              tab === t ? 'bg-[#142B4F] text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {t === 'audit' ? 'Audit Logs' : t}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center gap-4">
              <Users className="w-8 h-8 text-[#142B4F]" />
              <div>
                <p className="text-xs text-slate-500">Total Users</p>
                <p className="text-2xl font-bold">{counts.totalUsers ?? 0}</p>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center gap-4">
              <FileText className="w-8 h-8 text-[#0F9D8A]" />
              <div>
                <p className="text-xs text-slate-500">Applications</p>
                <p className="text-2xl font-bold">{counts.totalApplications ?? 0}</p>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center gap-4">
              <MessageSquareWarning className="w-8 h-8 text-rose-500" />
              <div>
                <p className="text-xs text-slate-500">Complaints</p>
                <p className="text-2xl font-bold">{counts.totalComplaints ?? 0}</p>
              </div>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center gap-4">
              <BookOpen className="w-8 h-8 text-[#F59E0B]" />
              <div>
                <p className="text-xs text-slate-500">Schemes</p>
                <p className="text-2xl font-bold">{counts.totalSchemes ?? 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <h2 className="text-lg font-bold text-[#142B4F] mb-4">Applications by Status</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics?.applicationsByStatus || []}>
                  <XAxis dataKey="status" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#142B4F" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {tab === 'users' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-slate-100">
                  <td className="p-4 font-medium">{u.fullName}</td>
                  <td className="p-4 text-slate-600">{u.email}</td>
                  <td className="p-4">{u.role?.name}</td>
                  <td className="p-4">{u.isActive ? 'Active' : 'Inactive'}</td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleUser(u.id)}
                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200"
                    >
                      {u.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'applications' && (
        <div className="space-y-3">
          {applications.map((a) => (
            <div key={a.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-mono text-xs text-[#0F9D8A]">{a.trackingNumber}</span>
                <p className="font-semibold text-slate-900">{a.title}</p>
                <p className="text-xs text-slate-500">Citizen: {a.user?.fullName}</p>
              </div>
              <StatusBadge status={a.status} />
            </div>
          ))}
        </div>
      )}

      {tab === 'complaints' && (
        <div className="space-y-3">
          {complaints.map((c) => (
            <div key={c.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-mono text-xs text-[#142B4F]">{c.trackingId}</span>
                <p className="font-semibold text-slate-900">{c.subject}</p>
                <p className="text-xs text-slate-500">{c.department?.name} • {c.user?.fullName}</p>
              </div>
              <StatusBadge status={c.status} />
            </div>
          ))}
        </div>
      )}

      {tab === 'audit' && (
        <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
          {auditLogs.map((log) => (
            <div key={log.id} className="p-4 flex items-center justify-between text-sm">
              <div>
                <span className="font-semibold text-[#142B4F]">{log.action}</span>
                <span className="text-slate-500 ml-2">({log.entityType})</span>
                <p className="text-xs text-slate-400">By: {log.user?.fullName || 'System'}</p>
              </div>
              <span className="text-xs text-slate-400">{new Date(log.createdAt).toLocaleString()}</span>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};
