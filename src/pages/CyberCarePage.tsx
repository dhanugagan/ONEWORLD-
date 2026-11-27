import React, { useState } from 'react';
import { 
  Building2, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Printer, 
  ArrowRight, 
  Users, 
  ExternalLink, 
  Sliders, 
  FileCheck,
  RefreshCw,
  HelpCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ASSESSMENT_QUESTIONS, INITIAL_SERVICE_PROVIDERS } from '../data/initialData';
import { AssessmentDomain, RiskLevel } from '../types';

interface CyberCarePageProps {
  navigate: (route: string) => void;
}

export const CyberCarePage: React.FC<CyberCarePageProps> = ({ navigate }) => {
  const { 
    activeOrg, 
    setActiveOrg, 
    assessments, 
    saveAssessment, 
    toggleFindingCompletion 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'audit' | 'remediation' | 'directory' | 'report'>('overview');
  const [answers, setAnswers] = useState<Record<string, boolean>>(() => {
    return assessments.length > 0 ? { ...assessments[0].answers } : {};
  });
  const [editingOrg, setEditingOrg] = useState(false);
  const [orgForm, setOrgForm] = useState({
    name: activeOrg.name,
    type: activeOrg.type,
    size: activeOrg.size
  });
  const [volunteerReqSent, setVolunteerReqSent] = useState(false);

  const latestAssessment = assessments.length > 0 ? assessments[0] : null;
  const currentScore = activeOrg.hygieneScore;

  const handleAnswerChange = (questionId: string, val: boolean) => {
    const updated = { ...answers, [questionId]: val };
    setAnswers(updated);
  };

  const handleSaveAudit = () => {
    saveAssessment(answers, activeOrg.name);
    setActiveTab('remediation');
  };

  const domainNames: Record<AssessmentDomain, string> = {
    account_security: 'Account Security & MFA',
    access_permissions: 'Access Permissions & RBAC',
    backups_resilience: 'Data Backups & 3-2-1 Resilience',
    phishing_preparedness: 'Phishing Defense & Procedures',
    device_protection: 'Device Encryption & Patching',
    data_handling: 'Data Privacy & PII Handling'
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    if (score >= 60) return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header & Org Banner */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-1">
              <Building2 className="h-4 w-4" />
              <span>MODULE B — CYBERCARE WORKSPACE</span>
            </div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {activeOrg.name}
              </h1>
              <button
                onClick={() => setEditingOrg(!editingOrg)}
                className="px-2.5 py-1 text-xs rounded border border-slate-700 bg-slate-900 text-slate-300 hover:text-white"
              >
                Edit Details
              </button>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
              <span>{activeOrg.type}</span>
              <span>·</span>
              <span>{activeOrg.size}</span>
              <span>·</span>
              <span>Last Audit: {activeOrg.lastAssessmentDate ? new Date(activeOrg.lastAssessmentDate).toLocaleDateString() : 'Pending'}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className={`px-4 py-2 rounded-xl border text-center ${getScoreColor(currentScore)}`}>
              <div className="text-2xl font-bold font-mono">{currentScore}/100</div>
              <div className="text-[10px] uppercase font-mono tracking-wider opacity-80">Security Hygiene</div>
            </div>
          </div>
        </div>

        {/* Edit Org Form Modal/Inline */}
        {editingOrg && (
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Organization Name</label>
              <input
                type="text"
                value={orgForm.name}
                onChange={(e) => setOrgForm({ ...orgForm, name: e.target.value })}
                className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Sector / Type</label>
              <select
                value={orgForm.type}
                onChange={(e) => setOrgForm({ ...orgForm, type: e.target.value as any })}
                className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-xs text-white"
              >
                <option>Clinic / Healthcare</option>
                <option>School / Education</option>
                <option>Small Business</option>
                <option>NGO / Civic</option>
                <option>Startup</option>
              </select>
            </div>
            <div className="flex items-end gap-2">
              <button
                onClick={() => {
                  setActiveOrg({ ...activeOrg, ...orgForm });
                  setEditingOrg(false);
                }}
                className="px-4 py-2 rounded bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400"
              >
                Save Organization
              </button>
              <button
                onClick={() => setEditingOrg(false)}
                className="px-3 py-2 rounded bg-slate-800 text-slate-300 text-xs hover:bg-slate-700"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'overview' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Security Overview
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'audit' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Guided 6-Domain Audit Checklist
          </button>
          <button
            onClick={() => setActiveTab('remediation')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'remediation' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Remediation Tasks ({latestAssessment ? latestAssessment.findings.filter(f => !f.completed).length : 0} open)
          </button>
          <button
            onClick={() => setActiveTab('directory')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'directory' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Support Providers Directory
          </button>
          <button
            onClick={() => setActiveTab('report')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'report' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Printable Audit Report
          </button>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">CURRENT STATUS</div>
                <div className="text-2xl font-bold text-white mt-1">
                  {currentScore >= 80 ? 'Good Baseline' : currentScore >= 60 ? 'Requires Action' : 'High Vulnerability'}
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Calculated using weighted domain compliance across account security, offline backups, phishing barriers, and access controls.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-xs">
                  <button 
                    onClick={() => setActiveTab('audit')}
                    className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
                  >
                    <span>Run Full Re-Assessment →</span>
                  </button>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">OPEN FINDINGS</div>
                <div className="text-2xl font-bold text-rose-400 mt-1">
                  {latestAssessment ? latestAssessment.findings.filter(f => !f.completed).length : 0} Items
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Unmitigated security gaps identified in your clinic or school workspace. Resolving each finding boosts your score.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-xs">
                  <button 
                    onClick={() => setActiveTab('remediation')}
                    className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
                  >
                    <span>View Remediation Roadmap →</span>
                  </button>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">COMMUNITY CLINIC SUPPORT</div>
                <div className="text-2xl font-bold text-emerald-400 mt-1">
                  Verified Mentors
                </div>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Connect with volunteer cybersecurity guilds or CERT-In empanelled auditors who offer pro-bono assistance to non-profits.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-xs">
                  <button 
                    onClick={() => setActiveTab('directory')}
                    className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
                  >
                    <span>Browse Support Providers →</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Domain Breakdown Bars */}
            {latestAssessment && (
              <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                    Domain Compliance Breakdown
                  </h3>
                  <span className="text-xs text-slate-400">Score by Risk Vector</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(latestAssessment.domainScores).map(([dom, score]) => (
                    <div key={dom} className="p-3.5 rounded-lg bg-slate-950 border border-slate-800/80 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-200">{domainNames[dom as AssessmentDomain]}</span>
                        <span className="font-mono text-cyan-400">{score}%</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                        <div 
                          className={`h-2 rounded-full transition-all ${
                            score >= 80 ? 'bg-emerald-500' : score >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                          }`}
                          style={{ width: `${score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Guided 6-Domain Audit */}
        {activeTab === 'audit' && (
          <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-bold text-white">Security Hygiene Questionnaire</h2>
                <p className="text-xs text-slate-400">
                  Assess each standard honestly. Answers are private to your workspace and drive your remediation roadmap.
                </p>
              </div>
              <button
                onClick={handleSaveAudit}
                className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
              >
                Save & Calculate Hygiene Score
              </button>
            </div>

            <div className="space-y-6">
              {(['account_security', 'access_permissions', 'backups_resilience', 'phishing_preparedness', 'device_protection', 'data_handling'] as AssessmentDomain[]).map(domain => {
                const questions = ASSESSMENT_QUESTIONS.filter(q => q.domain === domain);
                return (
                  <div key={domain} className="space-y-3">
                    <div className="text-xs font-mono uppercase text-cyan-400 tracking-wider">
                      {domainNames[domain]}
                    </div>
                    <div className="space-y-2">
                      {questions.map(q => {
                        const isChecked = !!answers[q.id];
                        return (
                          <div 
                            key={q.id}
                            className={`p-4 rounded-lg border transition-all ${
                              isChecked ? 'bg-slate-950/90 border-slate-800' : 'bg-slate-950/40 border-slate-800/80'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="space-y-1">
                                <div className="text-xs sm:text-sm font-semibold text-slate-100">{q.question}</div>
                                <div className="text-xs text-slate-400">{q.description}</div>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleAnswerChange(q.id, true)}
                                  className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                                    isChecked ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400 hover:text-white'
                                  }`}
                                >
                                  Yes / Implemented
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleAnswerChange(q.id, false)}
                                  className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                                    !isChecked ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-slate-800 text-slate-400 hover:text-white'
                                  }`}
                                >
                                  No / Not Yet
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={handleSaveAudit}
                className="px-6 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
              >
                Save & Calculate Hygiene Score
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Remediation Tasks */}
        {activeTab === 'remediation' && (
          <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-lg font-bold text-white">Prioritized Remediation Roadmap</h2>
              <p className="text-xs text-slate-400">
                Check off tasks as you complete them to actively improve your organization’s defense score.
              </p>
            </div>

            {latestAssessment && latestAssessment.findings.length > 0 ? (
              <div className="space-y-3">
                {latestAssessment.findings.map(finding => (
                  <div 
                    key={finding.id}
                    className={`p-4 rounded-lg border transition-all ${
                      finding.completed ? 'bg-slate-950/40 border-slate-800/40 opacity-75' : 'bg-slate-950 border-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                            finding.severity === 'Critical' ? 'text-rose-400 border-rose-500/30 bg-rose-500/10' :
                            finding.severity === 'High' ? 'text-amber-400 border-amber-500/30 bg-amber-500/10' :
                            'text-cyan-400 border-cyan-500/30 bg-cyan-500/10'
                          }`}>
                            {finding.severity}
                          </span>
                          <span className={`text-xs sm:text-sm font-semibold ${finding.completed ? 'line-through text-slate-400' : 'text-slate-100'}`}>
                            {finding.title}
                          </span>
                        </div>

                        <p className="text-xs text-slate-400">
                          {finding.evidence}
                        </p>

                        <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800/80 text-xs text-slate-300">
                          <span className="font-semibold text-emerald-400">Recommended Fix: </span>
                          <span>{finding.remediationStep}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleFindingCompletion(finding.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex-shrink-0 cursor-pointer ${
                          finding.completed 
                            ? 'bg-emerald-500 text-slate-950' 
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                        }`}
                      >
                        {finding.completed ? '✓ Completed' : 'Mark as Fixed'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-400">
                No active findings. Complete an audit to generate tasks.
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Directory */}
        {activeTab === 'directory' && (
          <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-6">
            <div className="border-b border-slate-800 pb-4">
              <h2 className="text-lg font-bold text-white">Verified Security Support Providers</h2>
              <p className="text-xs text-slate-400">
                Vetted community cybersecurity clinics, CERT-In empanelled auditors, and non-profit cyber defense volunteers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INITIAL_SERVICE_PROVIDERS.map(prov => (
                <div key={prov.id} className="p-5 rounded-lg bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-sm font-bold text-white">{prov.name}</div>
                      <div className="text-xs text-cyan-400 font-mono mt-0.5">{prov.type}</div>
                    </div>
                    {prov.verifiedBadge && (
                      <span className="text-[10px] text-emerald-400 font-mono border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 rounded">
                        ✓ Verified
                      </span>
                    )}
                  </div>

                  <div className="text-xs text-slate-400">
                    Location: <span className="text-slate-300">{prov.location}</span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[11px] text-slate-400 uppercase font-mono">Specializations:</div>
                    <div className="flex flex-wrap gap-1">
                      {prov.specialization.map((spec, i) => (
                        <span key={i} className="text-[11px] text-slate-300 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-mono">{prov.contactMethod}</span>
                    <button
                      onClick={() => alert(`Direct contact dispatched to ${prov.name}. A liaison will follow up within 24 hours.`)}
                      className="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
                    >
                      Request Support
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Printable Report */}
        {activeTab === 'report' && (
          <div className="p-8 rounded-xl bg-slate-900/90 border border-slate-800 space-y-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono uppercase text-slate-400">OFFICIAL AUDIT SUMMARY</span>
                <h2 className="text-xl font-bold text-white mt-1">
                  ONEWORLD CyberCare Security Assessment Report
                </h2>
              </div>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                <span>Print / Save PDF</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono">
              <div>
                <div className="text-slate-400">Organization:</div>
                <div className="text-white font-bold">{activeOrg.name}</div>
              </div>
              <div>
                <div className="text-slate-400">Sector:</div>
                <div className="text-white">{activeOrg.type}</div>
              </div>
              <div>
                <div className="text-slate-400">Hygiene Score:</div>
                <div className="text-emerald-400 font-bold">{currentScore} / 100</div>
              </div>
              <div>
                <div className="text-slate-400">Assessed At:</div>
                <div className="text-white">{new Date().toLocaleDateString()}</div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Executive Action Summary
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                This report summarizes the defensive cyber posture of {activeOrg.name}. It establishes actionable baselines for identity access management, ransomware resilience, and data privacy safeguards compliant with general cybersecurity standards and India’s DPDP guidelines.
              </p>

              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-semibold text-slate-200 uppercase font-mono">Key Remediation Priorities:</h4>
                {latestAssessment?.findings.map((f, i) => (
                  <div key={i} className="p-3 rounded bg-slate-950 border border-slate-800 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{i + 1}. {f.title}</span>
                      <span className="font-mono text-xs text-amber-400">[{f.severity}]</span>
                    </div>
                    <div className="text-slate-400 text-[11px]">{f.remediationStep}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 text-[11px] text-slate-400 font-mono text-center">
              Generated by ONEWORLD CyberCare · Methodologically verified against open cybersecurity baselines.
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
