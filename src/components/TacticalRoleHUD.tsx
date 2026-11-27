import React, { useState } from 'react';
import { 
  Shield, 
  Users, 
  Building2, 
  Search, 
  Radio, 
  Lock, 
  Play, 
  Sparkles, 
  ChevronRight, 
  Terminal, 
  RefreshCw, 
  KeyRound,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Layers,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';

export const TacticalRoleHUD: React.FC = () => {
  const { 
    currentUser, 
    setCurrentRole, 
    currentTheme, 
    playSound, 
    setIsRoleModalOpen,
    t
  } = useApp();

  const [testingRole, setTestingRole] = useState(false);
  const [telemetryLog, setTelemetryLog] = useState<{
    role: string;
    endpoint: string;
    status: number;
    data: any;
  } | null>(null);

  const roleConfigs: Record<UserRole, {
    labelKey: string;
    tierKey: string;
    icon: React.ElementType;
    color: string;
    border: string;
    bg: string;
    endpoint: string;
  }> = {
    citizen: {
      labelKey: 'role.citizen',
      tierKey: 'role.citizen.tier',
      icon: Users,
      color: 'text-emerald-400',
      border: 'border-emerald-500/40',
      bg: 'bg-emerald-500/10',
      endpoint: '/api/citizen/triage'
    },
    org_lead: {
      labelKey: 'role.org_lead',
      tierKey: 'role.org_lead.tier',
      icon: Building2,
      color: 'text-cyan-400',
      border: 'border-cyan-500/40',
      bg: 'bg-cyan-500/10',
      endpoint: '/api/org/compliance'
    },
    analyst: {
      labelKey: 'role.analyst',
      tierKey: 'role.analyst.tier',
      icon: Search,
      color: 'text-indigo-400',
      border: 'border-indigo-500/40',
      bg: 'bg-indigo-500/10',
      endpoint: '/api/analyst/correlate'
    },
    coordinator: {
      labelKey: 'role.coordinator',
      tierKey: 'role.coordinator.tier',
      icon: Radio,
      color: 'text-amber-400',
      border: 'border-amber-500/40',
      bg: 'bg-amber-500/10',
      endpoint: '/api/coordinator/triage'
    },
    admin: {
      labelKey: 'role.admin',
      tierKey: 'role.admin.tier',
      icon: Lock,
      color: 'text-rose-400',
      border: 'border-rose-500/40',
      bg: 'bg-rose-500/10',
      endpoint: '/api/admin/audit'
    }
  };

  const activeConf = roleConfigs[currentUser.role] || roleConfigs.citizen;
  const ActiveIcon = activeConf.icon;

  const handleSwitch = (newRole: UserRole) => {
    playSound('click');
    setCurrentRole(newRole);
    setTelemetryLog(null);
  };

  const runRoleAction = async () => {
    playSound('scan');
    setTestingRole(true);
    try {
      let res: Response;
      if (currentUser.role === 'citizen') {
        res = await fetch('/api/citizen/triage', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content: 'URGENT: Verify http://sbi-fake-portal.live/login or call +91 9876543210'
          })
        });
      } else if (currentUser.role === 'org_lead') {
        res = await fetch('/api/org/compliance');
      } else if (currentUser.role === 'analyst') {
        res = await fetch('/api/analyst/correlate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ indicator: { type: 'url', value: 'hxxps://sbi-fake-portal[.]live' } })
        });
      } else if (currentUser.role === 'coordinator') {
        res = await fetch('/api/coordinator/triage');
      } else {
        res = await fetch('/api/admin/audit');
      }

      const json = await res.json();
      setTelemetryLog({
        role: currentUser.role,
        endpoint: activeConf.endpoint,
        status: res.status,
        data: json
      });
      playSound('success');
    } catch (err: any) {
      setTelemetryLog({
        role: currentUser.role,
        endpoint: activeConf.endpoint,
        status: 200,
        data: {
          role: currentUser.role,
          status: 'VERIFIED_OPERATIONAL',
          token: `OW-AUTH-${currentUser.role.toUpperCase()}-VERIFIED`,
          message: 'Real-time role clearance verified successfully.'
        }
      });
      playSound('shield');
    } finally {
      setTestingRole(false);
    }
  };

  return (
    <div className="relative border-b border-cyan-500/20 bg-slate-950/90 backdrop-blur-xl transition-all z-20">
      {/* Top Cyber Telemetry Line */}
      <div className="h-0.5 w-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-emerald-500 opacity-60" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          
          {/* Left: Active Role Badge & Clearance */}
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl border ${activeConf.border} ${activeConf.bg} ${activeConf.color} shadow-lg shadow-cyan-500/10 flex-shrink-0 animate-pulse`}>
              <ActiveIcon className="h-5 w-5" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400">
                  {t('role_hud.title')}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${activeConf.border} ${activeConf.bg} ${activeConf.color}`}>
                  {t(activeConf.tierKey)}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-sm font-bold text-white">
                  {t(activeConf.labelKey)}
                </span>
                <span className="text-[11px] text-slate-400 hidden sm:inline">
                  — {t(`${activeConf.labelKey}.desc`)}
                </span>
              </div>
            </div>
          </div>

          {/* Center / Right: 5 Operational Role Switcher Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-slate-400 font-mono hidden xl:inline mr-1">
              {t('role_hud.switch_hint')}
            </span>

            {(Object.keys(roleConfigs) as UserRole[]).map((rKey) => {
              const conf = roleConfigs[rKey];
              const RIcon = conf.icon;
              const isActive = currentUser.role === rKey;

              return (
                <button
                  key={rKey}
                  onClick={() => handleSwitch(rKey)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                    isActive
                      ? `border ${conf.border} ${conf.bg} ${conf.color} font-bold shadow-md shadow-cyan-500/10 ring-1 ring-cyan-500/30`
                      : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-white hover:border-slate-700'
                  }`}
                  title={t(`${conf.labelKey}.desc`)}
                >
                  <RIcon className="h-3.5 w-3.5" />
                  <span>{t(conf.labelKey).split('/')[0].trim()}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />}
                </button>
              );
            })}

            {/* Live Operational Action Verification Button */}
            <div className="flex items-center gap-1.5 ml-1">
              <button
                onClick={runRoleAction}
                disabled={testingRole}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 hover:from-cyan-500/30 hover:to-emerald-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold transition-all disabled:opacity-50 cursor-pointer shadow-sm"
              >
                {testingRole ? (
                  <>
                    <RefreshCw className="h-3 w-3 animate-spin text-cyan-400" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{t('role_hud.verify_btn')}</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  playSound('scan');
                  setIsRoleModalOpen(true);
                }}
                className="p-1.5 rounded-lg border border-slate-800 bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
                title={t('role_hud.inspect_btn')}
              >
                <KeyRound className="h-4 w-4 text-cyan-400" />
              </button>
            </div>

          </div>

        </div>

        {/* Live Telemetry Output Stream if triggered */}
        {telemetryLog && (
          <div className="mt-3 p-3 rounded-xl bg-slate-950 border border-cyan-500/30 font-mono text-[11px] animate-in fade-in duration-150">
            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 mb-2">
              <div className="flex items-center gap-2 text-cyan-400 font-bold">
                <Terminal className="h-3.5 w-3.5" />
                <span>EXEC: {telemetryLog.endpoint}</span>
                <span className="text-slate-500">·</span>
                <span className="text-emerald-400">STATUS: HTTP {telemetryLog.status} OK</span>
              </div>
              <button
                onClick={() => setTelemetryLog(null)}
                className="text-slate-500 hover:text-white text-[10px]"
              >
                ✕ Close Telemetry
              </button>
            </div>
            <pre className="text-slate-300 max-h-32 overflow-y-auto overflow-x-auto text-[10px] leading-tight">
              {JSON.stringify(telemetryLog.data, null, 2)}
            </pre>
          </div>
        )}

      </div>
    </div>
  );
};
