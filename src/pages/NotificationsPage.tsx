import React from 'react';
import { Bell, CheckCheck, ShieldAlert, Building2, Layers, Radio, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface NotificationsPageProps {
  navigate: (route: string) => void;
}

export const NotificationsPage: React.FC<NotificationsPageProps> = ({ navigate }) => {
  const { notifications, markNotificationRead } = useApp();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
              <Bell className="h-4 w-4" />
              <span>DISPATCH & SECURITY UPDATES</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Platform Notifications
            </h1>
          </div>

          <button
            onClick={() => notifications.forEach(n => markNotificationRead(n.id))}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-900 border border-slate-700 text-slate-300 text-xs font-semibold hover:text-white"
          >
            <CheckCheck className="h-3.5 w-3.5 text-cyan-400" />
            <span>Mark All as Read</span>
          </button>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.map(n => (
            <div 
              key={n.id}
              className={`p-4 rounded-xl border transition-all flex items-start justify-between gap-4 ${
                n.read ? 'bg-slate-900/40 border-slate-800/60 opacity-80' : 'bg-slate-900 border-slate-700 shadow-md'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                    n.type === 'threat' ? 'text-rose-400 border-rose-500/30 bg-rose-500/10' :
                    n.type === 'case' ? 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' :
                    'text-emerald-400 border-emerald-500/30 bg-emerald-500/10'
                  }`}>
                    {n.type}
                  </span>
                  <span className="text-xs font-bold text-white">{n.title}</span>
                </div>
                <p className="text-xs text-slate-300">{n.message}</p>
                <div className="text-[10px] text-slate-500 font-mono">
                  {new Date(n.timestamp).toLocaleTimeString()} · {new Date(n.timestamp).toLocaleDateString()}
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {!n.read && (
                  <button
                    onClick={() => markNotificationRead(n.id)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Mark Read
                  </button>
                )}
                {n.link && (
                  <button
                    onClick={() => {
                      markNotificationRead(n.id);
                      navigate(n.link!);
                    }}
                    className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 hover:text-cyan-300"
                    title="Navigate to item"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
