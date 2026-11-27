import React, { useState, useEffect } from 'react';
import { Sliders, Lock, ShieldCheck, Download, Trash2, Cpu, CheckCircle2, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface SettingsPageProps {
  navigate: (route: string) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ navigate }) => {
  const { 
    currentUser, 
    setCurrentRole, 
    privacySettings, 
    updatePrivacySettings, 
    scamReports, 
    impersonationCases, 
    assessments 
  } = useApp();

  const [healthStatus, setHealthStatus] = useState<any>(null);
  const [checkingHealth, setCheckingHealth] = useState(false);

  const checkServerHealth = async () => {
    setCheckingHealth(true);
    try {
      const res = await fetch('/api/health');
      if (res.ok) {
        const json = await res.json();
        setHealthStatus(json);
      } else {
        setHealthStatus({ status: 'offline', error: 'Server returned non-200 status' });
      }
    } catch (err: any) {
      setHealthStatus({ status: 'offline', error: err.message || 'Connection failed' });
    } finally {
      setCheckingHealth(false);
    }
  };

  useEffect(() => {
    checkServerHealth();
  }, []);

  const handleExportData = () => {
    const fullArchive = {
      user: currentUser,
      privacySettings,
      scamReports,
      impersonationCases,
      assessments,
      exportedAt: new Date().toISOString()
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(fullArchive, null, 2));
    const dl = document.createElement('a');
    dl.setAttribute("href", dataStr);
    dl.setAttribute("download", `oneworld_user_data_export_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(dl);
    dl.click();
    dl.remove();
  };

  const handlePurgeLocalData = () => {
    if (confirm('Are you sure you want to reset local workspace data to defaults? This cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="border-b border-slate-800 pb-6">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
            <Sliders className="h-4 w-4" />
            <span>ACCOUNT & PRIVACY CONTROLS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Platform Settings & Privacy Charter
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage your operational perspective, consent for anonymized threat sharing, and inspect server health.
          </p>
        </div>

        {/* User Profile & Role Selector */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
            User Identity & Operational Role
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 mb-1">Full Name</label>
              <input
                type="text"
                disabled
                value={currentUser.name}
                className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-white font-mono opacity-80"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1">Registered Email</label>
              <input
                type="text"
                disabled
                value={currentUser.email}
                className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-white font-mono opacity-80"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Active Operational Persona:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { id: 'citizen', label: 'Citizen', desc: 'Fraud victim & reporter' },
                { id: 'org_lead', label: 'Org Administrator', desc: 'Clinic / SME hygiene audits' },
                { id: 'coordinator', label: 'Coordinator', desc: 'Community response lead' }
              ].map(r => (
                <button
                  key={r.id}
                  onClick={() => setCurrentRole(r.id as any)}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    currentUser.role === r.id ? 'bg-cyan-950/40 border-cyan-500/60 text-cyan-200' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="font-bold text-white">{r.label}</div>
                  <div className="text-[10px] mt-0.5">{r.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Privacy & Consent Preferences */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wider font-mono">
            <Lock className="h-4 w-4 text-cyan-400" />
            <span>Privacy & Consent Safeguards</span>
          </div>

          <div className="space-y-3">
            <label className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={privacySettings.anonymousSharing}
                onChange={(e) => updatePrivacySettings({ anonymousSharing: e.target.checked })}
                className="mt-0.5 h-4 w-4 rounded border-slate-700 bg-slate-900 text-cyan-500"
              />
              <div className="text-xs">
                <div className="font-bold text-white">Default Consent for Sanitized Threat Sharing</div>
                <div className="text-slate-400 mt-0.5 leading-relaxed">
                  Automatically prepare defanged indicators for the CollectiveDefense library when filing reports. You retain the ability to toggle consent per individual case file.
                </div>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={privacySettings.autoSanitizePii}
                onChange={(e) => updatePrivacySettings({ autoSanitizePii: e.target.checked })}
                className="mt-0.5 h-4 w-4 rounded border-slate-700 bg-slate-900 text-cyan-500"
              />
              <div className="text-xs">
                <div className="font-bold text-white">Strict PII Masking Pipeline</div>
                <div className="text-slate-400 mt-0.5 leading-relaxed">
                  Prohibit raw telephone numbers, Aadhaar mentions, and individual names from reaching any public or coordinator review queue.
                </div>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={privacySettings.auditLogging}
                onChange={(e) => updatePrivacySettings({ auditLogging: e.target.checked })}
                className="mt-0.5 h-4 w-4 rounded border-slate-700 bg-slate-900 text-cyan-500"
              />
              <div className="text-xs">
                <div className="font-bold text-white">Transparent Client-Side Audit Trail</div>
                <div className="text-slate-400 mt-0.5 leading-relaxed">
                  Log all status updates and checklist completions locally for accountability and export.
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Server & AI Health */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wider font-mono">
              <Cpu className="h-4 w-4 text-cyan-400" />
              <span>Full-Stack Backend & AI Engine Connectivity</span>
            </div>
            <button
              onClick={checkServerHealth}
              disabled={checkingHealth}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
            >
              <RefreshCw className={`h-3 w-3 ${checkingHealth ? 'animate-spin' : ''}`} />
              <span>Ping Health</span>
            </button>
          </div>

          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">API Status:</span>
              <span className={healthStatus?.status === 'online' ? 'text-emerald-400 font-bold' : 'text-amber-400'}>
                {healthStatus?.status || 'Connecting...'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">AI Model Target:</span>
              <span className="text-cyan-300 font-bold">{healthStatus?.model || 'gemini-3.8-flash'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Active Provider:</span>
              <span className="text-white">{healthStatus?.aiProvider || 'google-genai / rule-engine'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Core Version:</span>
              <span className="text-slate-300">{healthStatus?.platform || 'ONEWORLD Core v1.4'}</span>
            </div>
          </div>
        </div>

        {/* Data Portability */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="font-bold text-white text-xs">Data Export & Retention</div>
            <p className="text-slate-400 text-xs mt-0.5">
              Download your complete personal case history in structured JSON or purge stored browser state.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportData}
              className="px-3.5 py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5"
            >
              <Download className="h-3.5 w-3.5 text-cyan-400" />
              <span>Export All (JSON)</span>
            </button>

            <button
              onClick={handlePurgeLocalData}
              className="px-3.5 py-2 rounded bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/60 text-rose-300 text-xs font-semibold flex items-center gap-1.5"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Purge Cache</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
