import React from 'react';
import { 
  LayoutDashboard, 
  ShieldAlert, 
  Building2, 
  UserCheck, 
  Radio, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Activity, 
  AlertTriangle,
  FileText,
  User,
  Sliders
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RealTimeThreatMonitor } from '../components/RealTimeThreatMonitor';

interface DashboardPageProps {
  navigate: (route: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ navigate }) => {
  const { 
    currentUser, 
    activeOrg, 
    scamReports, 
    impersonationCases, 
    communityIncidents, 
    assessments, 
    realMetrics,
    auditLogs,
    t,
    playSound
  } = useApp();

  const latestAssessment = assessments.length > 0 ? assessments[0] : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
              <LayoutDashboard className="h-4 w-4" />
              <span>{t('nav.dashboard')} · {t('role_hud.active')}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {currentUser.name}
            </h1>
            <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
              <span>{t('role_hud.active')}: <span className="text-cyan-300 font-bold">{t(`role.${currentUser.role}`)}</span></span>
              <span>·</span>
              <span>Organization: <span className="text-slate-200 font-medium">{activeOrg.name}</span></span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                playSound('click');
                navigate('/scamshield');
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all cursor-pointer shadow-lg shadow-cyan-500/20"
            >
              <ShieldAlert className="h-4 w-4" />
              <span>{t('action.launch_analyzer')}</span>
            </button>
          </div>
        </div>

        {/* Real-World Impact Counters */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono uppercase text-slate-300">
              <Activity className="h-4 w-4 text-cyan-400" />
              <span>{t('hero.metrics.title')}</span>
            </div>
            <span className="text-[11px] text-emerald-400 font-mono">
              ● {t('role_hud.token_verified')}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 shadow-md">
              <div className="text-2xl font-bold font-mono text-white">{realMetrics.totalReports}</div>
              <div className="text-xs text-slate-400 mt-1">{t('hero.metrics.reports')}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Across all 5 modules</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 shadow-md">
              <div className="text-2xl font-bold font-mono text-cyan-400">{realMetrics.sanitizedIndicators}</div>
              <div className="text-xs text-slate-400 mt-1">{t('hero.metrics.indicators')}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Defanged in shared feed</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 shadow-md">
              <div className="text-2xl font-bold font-mono text-emerald-400">{realMetrics.remediationsCompleted}</div>
              <div className="text-xs text-slate-400 mt-1">{t('hero.metrics.remediations')}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Completed security tasks</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 shadow-md">
              <div className="text-2xl font-bold font-mono text-amber-400">{realMetrics.corroboratedIncidents}</div>
              <div className="text-xs text-slate-400 mt-1">{t('hero.metrics.incidents')}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Active community alerts</div>
            </div>
          </div>
        </div>

        {/* Live Real-Time Threat Telemetry Console */}
        <RealTimeThreatMonitor />

        {/* 2-Column Main Workspace Widgets */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Organization & Remediations */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* CyberCare Org Card */}
            <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-emerald-400" />
                  <span className="text-sm font-bold text-white">{activeOrg.name}</span>
                </div>
                <div className="px-3 py-1 rounded bg-slate-950 border border-slate-800 text-xs font-mono font-bold text-emerald-400">
                  {activeOrg.hygieneScore} / 100 Score
                </div>
              </div>

              <div className="text-xs text-slate-400">
                Sector: <span className="text-slate-200">{activeOrg.type}</span> · Size: <span className="text-slate-200">{activeOrg.size}</span>
              </div>

              {latestAssessment && latestAssessment.findings.length > 0 ? (
                <div className="space-y-2">
                  <div className="text-[11px] uppercase font-mono text-slate-400">Pending Remediation Tasks:</div>
                  {latestAssessment.findings.slice(0, 3).map(f => (
                    <div key={f.id} className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="font-semibold text-slate-200">{f.title}</div>
                        <div className="text-[11px] text-slate-400">Severity: {f.severity}</div>
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${f.completed ? 'text-emerald-400 bg-emerald-500/10' : 'text-amber-400 bg-amber-500/10'}`}>
                        {f.completed ? 'Done' : 'Open'}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-xs text-slate-400">No active findings logged.</div>
              )}

              <button
                onClick={() => navigate('/cybercare')}
                className="w-full py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <span>Manage CyberCare Workspace</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Recent ScamShield Reports */}
            <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-rose-400" />
                  <span className="text-sm font-bold text-white">Recent ScamShield Triage</span>
                </div>
                <button
                  onClick={() => navigate('/reports')}
                  className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold"
                >
                  View All
                </button>
              </div>

              {scamReports.length > 0 ? (
                <div className="space-y-2">
                  {scamReports.slice(0, 3).map(r => (
                    <div key={r.id} className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white">{r.analysis.category}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                          r.analysis.riskLevel === 'Critical' ? 'text-rose-400 bg-rose-500/10' : 'text-amber-400 bg-amber-500/10'
                        }`}>
                          {r.analysis.riskLevel}
                        </span>
                      </div>
                      <p className="text-slate-400 line-clamp-1 text-[11px] font-mono">
                        {r.rawSnippet}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-xs text-slate-400">No scam reports submitted yet.</div>
              )}
            </div>

          </div>

          {/* Right Column: Community Incidents & Audit Log */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* CommunitySignal Active Alerts */}
            <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Radio className="h-4 w-4 text-amber-400" />
                  <span className="text-sm font-bold text-white">Local Community Incidents</span>
                </div>
                <button
                  onClick={() => navigate('/communitysignal')}
                  className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold"
                >
                  Open Map
                </button>
              </div>

              <div className="space-y-2">
                {communityIncidents.slice(0, 3).map(inc => (
                  <div key={inc.id} className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{inc.title}</span>
                      <span className="font-mono text-cyan-400 text-[11px]">{inc.corroborationCount} confirmed</span>
                    </div>
                    <div className="text-slate-400 text-[11px] flex items-center justify-between">
                      <span>{inc.districtLocation}</span>
                      <span className="text-slate-500">{new Date(inc.reportedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Auditable Event Stream */}
            <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-cyan-400" />
                  <span className="text-sm font-bold text-white">Recent System Audit Trail</span>
                </div>
                <button
                  onClick={() => navigate('/admin')}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Full Governance Log
                </button>
              </div>

              <div className="space-y-2">
                {auditLogs.slice(0, 4).map(log => (
                  <div key={log.id} className="p-2.5 rounded bg-slate-950 border border-slate-800 text-[11px] space-y-0.5">
                    <div className="flex items-center justify-between text-slate-500 font-mono">
                      <span className="text-cyan-400">{log.action}</span>
                      <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <p className="text-slate-300">{log.details}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
