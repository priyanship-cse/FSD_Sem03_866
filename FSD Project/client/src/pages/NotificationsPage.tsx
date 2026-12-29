import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { NotificationItem } from '../types';
import { Bell, CheckCheck } from 'lucide-react';

export const NotificationsPage: React.FC = () => {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    api.get('/notifications')
      .then((res) => setItems(res.data.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const markAll = async () => {
    await api.patch('/notifications/read-all');
    load();
  };

  const markOne = async (id: string) => {
    await api.patch(`/notifications/${id}/read`);
    load();
  };

  return (
    <DashboardLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#142B4F]">Notifications</h1>
          <p className="text-sm text-slate-500">Stay updated on application and complaint progress.</p>
        </div>
        <button
          onClick={markAll}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm font-medium hover:bg-slate-50"
        >
          <CheckCheck className="w-4 h-4 text-[#0F9D8A]" /> Mark all read
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-20 bg-white rounded-2xl animate-pulse" />)}</div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center text-slate-500 border border-slate-200">
          No notifications yet.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((n) => (
            <div
              key={n.id}
              onClick={() => !n.isRead && markOne(n.id)}
              className={`p-4 rounded-2xl border transition-colors cursor-pointer ${
                n.isRead ? 'bg-white border-slate-200' : 'bg-blue-50/50 border-blue-200'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <Bell className={`w-5 h-5 mt-0.5 ${n.isRead ? 'text-slate-400' : 'text-[#142B4F]'}`} />
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm">{n.title}</h3>
                    <p className="text-sm text-slate-600 mt-0.5">{n.message}</p>
                    {n.link && (
                      <Link to={n.link} className="text-xs font-semibold text-[#0F9D8A] hover:underline mt-1 inline-block">
                        View details →
                      </Link>
                    )}
                  </div>
                </div>
                <span className="text-xs text-slate-400 shrink-0">{new Date(n.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};
