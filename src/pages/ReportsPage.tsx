import React, { useState } from 'react';
import { 
  FileText, 
  ShieldAlert, 
  Building2, 
  UserCheck, 
  Radio, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  Share2, 
  Lock, 
  Eye, 
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScamReport, ImpersonationCase } from '../types';

interface ReportsPageProps {
  navigate: (route: string) => void;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ navigate }) => {
  const { 
    scamReports, 
    impersonationCases, 
    communityIncidents, 
    assessments, 
    updateScamReportConsent 
  } = useApp();

  const [activeFilter, setActiveFilter] = useState<'all' | 'scam' | 'impersonation' | 'assessment'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedScam, setSelectedScam] = useState<ScamReport | null>(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
              <FileText className="h-4 w-4" />
              <span>USER CASE FILES & INCIDENT ARCHIVE</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              My Case Management Workspace
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Review personal scam triage files, impersonation checklists, and organization audit histories. Manage consent and anonymized sharing settings.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/scamshield')}
              className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
            >
              + New Threat Analysis
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeFilter === 'all' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              All Records ({scamReports.length + impersonationCases.length + assessments.length})
            </button>
            <button
              onClick={() => setActiveFilter('scam')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeFilter === 'scam' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              Scam Triage ({scamReports.length})
            </button>
            <button
              onClick={() => setActiveFilter('impersonation')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeFilter === 'impersonation' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              Impersonation Cases ({impersonationCases.length})
            </button>
            <button
              onClick={() => setActiveFilter('assessment')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeFilter === 'assessment' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              Org Audits ({assessments.length})
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search case files..."
              className="rounded bg-slate-950 border border-slate-800 pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500"
            />
          </div>
        </div>

        {/* Content Stream */}
        <div className="space-y-4">
          
          {/* Scam Reports */}
          {(activeFilter === 'all' || activeFilter === 'scam') && scamReports.map(rep => (
            <div key={rep.id} className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="text-rose-400 font-bold">ScamShield Triage</span>
                    <span>·</span>
                    <span className="text-slate-400">ID: {rep.id}</span>
                    <span>·</span>
                    <span className="text-slate-500">{new Date(rep.timestamp).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-base font-bold text-white">{rep.analysis.category}</h3>
                  <p className="text-xs text-slate-400 font-mono line-clamp-2 bg-slate-950 p-2 rounded border border-slate-800/80">
                    "{rep.rawSnippet}"
                  </p>
                </div>

                <div className="text-right flex-shrink-0 space-y-1">
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                    rep.analysis.riskLevel === 'Critical' ? 'text-rose-400 bg-rose-500/10 border-rose-500/30' : 'text-amber-400 bg-amber-500/10 border-amber-500/30'
                  }`}>
                    {rep.analysis.riskLevel} Risk
                  </span>
                  <div className="text-[11px] font-mono text-slate-400">
                    {rep.analysis.confidenceScore}% Confidence
                  </div>
                </div>
              </div>

              {/* Consent Toggle & Actions */}
              <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-slate-400">Anonymous CollectiveDefense Sharing:</span>
                  <button
                    onClick={() => updateScamReportConsent(rep.id, !rep.consentShared)}
                    className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer ${
                      rep.consentShared 
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}
                  >
                    {rep.consentShared ? '✓ Sharing Enabled (Sanitized)' : '✕ Private Only'}
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedScam(rep)}
                    className="text-cyan-400 hover:text-cyan-300 font-semibold"
                  >
                    View Full Evidence & Timeline →
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Impersonation Cases */}
          {(activeFilter === 'all' || activeFilter === 'impersonation') && impersonationCases.map(c => (
            <div key={c.id} className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="text-cyan-400 font-bold">IdentityGuard Investigation</span>
                    <span>·</span>
                    <span className="text-slate-400">ID: {c.id}</span>
                    <span>·</span>
                    <span className="text-slate-500">{new Date(c.createdAt).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-base font-bold text-white">Claimed Persona: {c.claimedIdentity}</h3>
                  <p className="text-xs text-slate-400 line-clamp-1">
                    Channel: {c.channel} · Scenario: {c.scenario}
                  </p>
                </div>

                <div className="text-right flex-shrink-0">
                  <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded">
                    {c.status}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">
                  Checklist Progress: {c.verificationChecklist.filter(s => s.done).length} / {c.verificationChecklist.length} steps complete
                </span>
                <button
                  onClick={() => navigate('/identityguard')}
                  className="text-cyan-400 hover:text-cyan-300 font-semibold"
                >
                  Open in IdentityGuard →
                </button>
              </div>
            </div>
          ))}

          {/* Org Audits */}
          {(activeFilter === 'all' || activeFilter === 'assessment') && assessments.map(a => (
            <div key={a.id} className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="text-emerald-400 font-bold">CyberCare Audit Record</span>
                    <span>·</span>
                    <span className="text-slate-400">ID: {a.id}</span>
                    <span>·</span>
                    <span className="text-slate-500">{new Date(a.assessedAt).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-base font-bold text-white">{a.orgName}</h3>
                  <div className="text-xs text-slate-400">
                    Open findings: {a.findings.filter(f => !f.completed).length} items remaining
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <span className="text-sm font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded">
                    {a.score} / 100 Hygiene
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Assessed by: {a.assessorName}</span>
                <button
                  onClick={() => navigate('/cybercare')}
                  className="text-cyan-400 hover:text-cyan-300 font-semibold"
                >
                  Open CyberCare Workspace →
                </button>
              </div>
            </div>
          ))}

        </div>

        {/* Modal: Full Scam Case Details */}
        {selectedScam && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white">Case File #{selectedScam.id}</h3>
                <button 
                  onClick={() => setSelectedScam(null)}
                  className="text-slate-400 hover:text-white text-xs"
                >
                  ✕ Close
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <div className="font-semibold text-slate-400 uppercase font-mono">Original Snippet:</div>
                  <p className="mt-1 p-3 rounded bg-slate-950 border border-slate-800 font-mono text-slate-200">
                    {selectedScam.rawSnippet}
                  </p>
                </div>

                <div>
                  <div className="font-semibold text-slate-400 uppercase font-mono">Observable Evidence:</div>
                  <ul className="mt-1 space-y-1 text-slate-300">
                    {selectedScam.analysis.observableEvidence.map((ev, i) => (
                      <li key={i} className="p-2 rounded bg-slate-950 border border-slate-800">
                        • {ev}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="font-semibold text-slate-400 uppercase font-mono">Report Status & Timeline:</div>
                  <div className="mt-1 space-y-2 border-l border-slate-800 pl-3">
                    {selectedScam.timeline.map((item, i) => (
                      <div key={i} className="space-y-0.5">
                        <div className="text-[11px] font-mono text-cyan-400">{item.stage}</div>
                        <div className="text-slate-300">{item.description}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex justify-end">
                  <button
                    onClick={() => setSelectedScam(null)}
                    className="px-4 py-2 rounded bg-cyan-500 text-slate-950 font-bold"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
