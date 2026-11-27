import React from 'react';
import { RealTimeThreatMonitor } from '../components/RealTimeThreatMonitor';
import { Radio, ShieldAlert, Cpu, ArrowLeft, PhoneCall } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface RealTimeMonitorPageProps {
  navigate: (route: string) => void;
}

export const RealTimeMonitorPage: React.FC<RealTimeMonitorPageProps> = ({ navigate }) => {
  const { playSound, currentUser, t } = useApp();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8 space-y-8 max-w-7xl mx-auto pb-24">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
            <Radio className="h-4 w-4 animate-pulse" />
            <span>{t('nav.realtime_monitor')} · Telemetry Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Autonomous Threat Operations & Radar Deck
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Live zero-trust correlation across decentralized honeypots, automated URL/IP defanging, and real-time defense posture updates.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              playSound('click');
              navigate('/dashboard');
            }}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Dashboard</span>
          </button>

          <a
            href="tel:1930"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 text-xs font-bold transition-colors cursor-pointer"
            title="Golden Hour Cyber Helpline 1930"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>Emergency 1930</span>
          </a>
        </div>
      </div>

      {/* Main RealTimeThreatMonitor Engine */}
      <RealTimeThreatMonitor />

      {/* Tactical Defense Architecture Note */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400">
          <Cpu className="h-4 w-4" />
          <span>DECENTRALIZED TELEMETRY & PRIVACY GUARANTEE</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Every observable flowing through this console is stripped of Personally Identifiable Information (PII) before ingestion. URLs and IP addresses are deterministically defanged into safe formats (<code className="text-emerald-400 font-mono">hxxps://</code>, <code className="text-emerald-400 font-mono">[.]</code>). Honeypot nodes continuously broadcast SHA-256 state hashes to verify ledger integrity.
        </p>
      </div>
    </div>
  );
};
