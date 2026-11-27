import React, { useState, useEffect } from 'react';
import { 
  Layers, 
  Search, 
  Download, 
  ShieldCheck, 
  ExternalLink, 
  CheckCircle2, 
  Filter, 
  Plus, 
  Share2, 
  Lock, 
  ArrowRight, 
  BookOpen, 
  Eye, 
  RefreshCw, 
  AlertTriangle, 
  Activity, 
  Clock, 
  HelpCircle,
  FileCheck,
  CheckCircle,
  XCircle,
  Radio as RadioIcon,
  ShieldAlert
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ThreatAdvisory, ThreatIndicator, ThreatCorrelation } from '../types';
import { getSessionHeaders } from '../services/api';
import { correlateIndicatorAcrossModules, CORRELATION_METHODOLOGY_VERSION } from '../../server/correlationEngine';

interface CollectiveDefensePageProps {
  navigate: (route: string) => void;
}

export const CollectiveDefensePage: React.FC<CollectiveDefensePageProps> = ({ navigate }) => {
  const { 
    threatAdvisories, 
    threatIndicators, 
    addThreatAdvisory, 
    addThreatIndicator,
    scamReports,
    communityIncidents,
    currentUser,
    setCurrentRole,
    logAuditAction
  } = useApp();

  const [activeTab, setActiveTab] = useState<'advisories' | 'indicators' | 'correlations' | 'playbooks' | 'contribute'>('advisories');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAdvisory, setSelectedAdvisory] = useState<ThreatAdvisory | null>(() => {
    return threatAdvisories.length > 0 ? threatAdvisories[0] : null;
  });

  // Cross-Module Correlation Explorer State
  const [correlationTargetValue, setCorrelationTargetValue] = useState('hxxps://sbi-kyc-quickupdate[.]top/verify');
  const [correlationTargetType, setCorrelationTargetType] = useState<'url' | 'phone' | 'email' | 'payment_handle' | 'sms_header' | 'ip' | 'hash'>('url');
  const [correlationTargetModule, setCorrelationTargetModule] = useState<'scamshield' | 'communitysignal' | 'identityguard' | 'collectivedefense'>('collectivedefense');
  const [correlations, setCorrelations] = useState<ThreatCorrelation[]>([]);
  const [isCorrelating, setIsCorrelating] = useState(false);
  const [correlationStats, setCorrelationStats] = useState<{ compared: number; excluded: number } | null>(null);

  // Analyst Review Action State
  const [reviewingCorrId, setReviewingCorrId] = useState<string | null>(null);
  const [analystDecision, setAnalystDecision] = useState<'confirmed_threat' | 'false_positive' | 'needs_evidence'>('confirmed_threat');
  const [analystReason, setAnalystReason] = useState('');
  const [analystReviewSuccess, setAnalystReviewSuccess] = useState<string | null>(null);

  // Contribution Form State
  const [contribType, setContribType] = useState<'url' | 'phone' | 'email' | 'payment_handle' | 'sms_header' | 'ip' | 'hash'>('url');
  const [contribRaw, setContribRaw] = useState('');
  const [contribSanitized, setContribSanitized] = useState('');
  const [contribSector, setContribSector] = useState('Small Retailers');
  const [sanitizing, setSanitizing] = useState(false);
  const [submittedContrib, setSubmittedContrib] = useState(false);
  const [exportingStix, setExportingStix] = useState(false);

  // Playbooks State
  const [selectedPlaybookIndex, setSelectedPlaybookIndex] = useState(0);

  const filteredAdvisories = threatAdvisories.filter(adv => {
    return adv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
           adv.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
           adv.mitreTechnique.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const filteredIndicators = threatIndicators.filter(ioc => {
    return ioc.value.toLowerCase().includes(searchQuery.toLowerCase()) ||
           ioc.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
           (ioc.notes && ioc.notes.toLowerCase().includes(searchQuery.toLowerCase()));
  });

  // Run Correlation Query
  const runCorrelationQuery = async (val: string, typ: any, mod: any) => {
    if (!val.trim()) return;
    setIsCorrelating(true);
    setAnalystReviewSuccess(null);

    try {
      const res = await fetch('/api/correlations/query', {
        method: 'POST',
        headers: getSessionHeaders(),
        body: JSON.stringify({
          type: typ,
          value: val,
          sourceModule: mod,
          timeWindowDays: 365
        })
      });

      if (res.ok) {
        const data = await res.json();
        setCorrelations(data.correlations || []);
        if (data.correlations && data.correlations.length > 0) {
          setCorrelationStats({
            compared: data.correlations[0].recordsCompared,
            excluded: data.correlations[0].recordsExcludedByConsent
          });
        }
      } else {
        // Deterministic client-side correlation fallback
        fallbackClientCorrelation(val, typ, mod);
      }
    } catch {
      fallbackClientCorrelation(val, typ, mod);
    } finally {
      setIsCorrelating(false);
    }
  };

  const fallbackClientCorrelation = (val: string, typ: any, mod: any) => {
    const target = {
      id: `query-client-${Date.now()}`,
      type: typ,
      value: val,
      firstSeen: new Date().toISOString(),
      sourceModule: mod,
      consentShared: true
    };
    const results = correlateIndicatorAcrossModules(
      target,
      threatIndicators,
      scamReports,
      communityIncidents,
      [],
      { maxTimeWindowDays: 365 }
    );
    setCorrelations(results);
    if (results.length > 0) {
      setCorrelationStats({
        compared: results[0].recordsCompared,
        excluded: results[0].recordsExcludedByConsent
      });
    }
  };

  // Trigger initial correlation on page load or tab switch
  useEffect(() => {
    if (activeTab === 'correlations' && correlations.length === 0) {
      runCorrelationQuery(correlationTargetValue, correlationTargetType, correlationTargetModule);
    }
  }, [activeTab]);

  const handleSelectIndicatorForCorrelation = (ioc: ThreatIndicator) => {
    setCorrelationTargetValue(ioc.value);
    setCorrelationTargetType(ioc.type as any);
    setCorrelationTargetModule(ioc.sourceModule as any);
    setActiveTab('correlations');
    runCorrelationQuery(ioc.value, ioc.type, ioc.sourceModule);
  };

  const handleSanitizePreview = async (raw: string, type: string) => {
    setContribRaw(raw);
    if (!raw.trim()) {
      setContribSanitized('');
      return;
    }
    setSanitizing(true);
    try {
      const res = await fetch('/api/ai/sanitize-indicator', {
        method: 'POST',
        headers: getSessionHeaders(),
        body: JSON.stringify({ rawValue: raw, type })
      });
      if (res.ok) {
        const data = await res.json();
        setContribSanitized(data.sanitizedValue);
      } else {
        // Fallback defanging
        setContribSanitized(raw.replace(/https?:\/\//i, 'hxxps://').replace(/\./g, '[.]'));
      }
    } catch {
      setContribSanitized(raw.replace(/https?:\/\//i, 'hxxps://').replace(/\./g, '[.]'));
    } finally {
      setSanitizing(false);
    }
  };

  const handlePublishContribution = async () => {
    if (!contribSanitized) return;

    const newIoc: ThreatIndicator = {
      id: `ioc-user-${Date.now()}`,
      type: contribType,
      value: contribSanitized,
      confidence: 85,
      firstSeen: new Date().toISOString(),
      lastSeen: new Date().toISOString(),
      occurrences: 1,
      sourceModule: 'collectivedefense',
      verified: currentUser.role === 'analyst' || currentUser.role === 'admin',
      notes: `Contributed by ${currentUser.name} for sector: ${contribSector}`
    };

    addThreatIndicator(newIoc);

    try {
      await fetch('/api/threats/submit', {
        method: 'POST',
        headers: getSessionHeaders(),
        body: JSON.stringify({
          type: contribType,
          value: contribSanitized,
          notes: `Sector: ${contribSector}`,
          confidence: 85
        })
      });
    } catch (err) {
      console.warn('Could not sync indicator to server store:', err);
    }

    setSubmittedContrib(true);
    setContribRaw('');
    setContribSanitized('');
  };

  // Submit Analyst Review
  const handleSubmitAnalystReview = async (correlationId: string) => {
    try {
      const res = await fetch('/api/correlations/review', {
        method: 'POST',
        headers: getSessionHeaders(),
        body: JSON.stringify({
          correlationId,
          decision: analystDecision,
          reason: analystReason || `Analyst evaluated observable indicators and determined outcome: ${analystDecision}`
        })
      });

      if (res.ok) {
        setAnalystReviewSuccess(`Decision "${analystDecision.replace('_', ' ').toUpperCase()}" recorded in immutable ledger.`);
        logAuditAction('ANALYST_REVIEW_DECISION', 'ThreatCorrelation', correlationId, `Decision: ${analystDecision}`);
        setReviewingCorrId(null);
        setAnalystReason('');
        // Re-run correlation to reflect verification state
        runCorrelationQuery(correlationTargetValue, correlationTargetType, correlationTargetModule);
      } else {
        const errData = await res.json();
        alert(`Review failed: ${errData.message || 'Authorization required'}`);
      }
    } catch {
      alert('Network error submitting analyst review.');
    }
  };

  // Export STIX 2.1 Bundle
  const handleExportStixBundle = async () => {
    setExportingStix(true);
    try {
      const res = await fetch('/api/stix/bundle');
      if (res.ok) {
        const bundle = await res.json();
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(bundle, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `oneworld_stix21_bundle_${new Date().toISOString().slice(0, 10)}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        logAuditAction('EXPORT_STIX_BUNDLE', 'StixBundle', bundle.id, 'Exported OASIS STIX 2.1 Threat Intelligence Bundle');
      } else {
        alert('Server returned an error generating STIX bundle.');
      }
    } catch (err) {
      console.warn('Could not export STIX bundle:', err);
      alert('Could not download STIX bundle.');
    } finally {
      setExportingStix(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
              <Layers className="h-4 w-4" />
              <span>MODULE E — COLLECTIVEDEFENSE & THREAT INTELLIGENCE CORE</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Shared Intelligence & Explainable Defense
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Correlates observable threat patterns across all five defenses with OASIS STIX 2.1 interoperability and transparent analyst verification.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportStixBundle}
              disabled={exportingStix}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-300 text-xs font-semibold disabled:opacity-50"
            >
              <Download className="h-4 w-4 text-cyan-400" />
              <span>{exportingStix ? 'Exporting STIX...' : 'Export STIX 2.1 Bundle'}</span>
            </button>
            <button
              onClick={() => setActiveTab('contribute')}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold"
            >
              <Plus className="h-4 w-4" />
              <span>Contribute Threat IOC</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab('advisories')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'advisories' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Threat Advisories ({threatAdvisories.length})
          </button>
          <button
            onClick={() => setActiveTab('indicators')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'indicators' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Defanged Indicators / IOCs ({threatIndicators.length})
          </button>
          <button
            onClick={() => setActiveTab('correlations')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'correlations' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Activity className="h-3.5 w-3.5 text-indigo-400" />
            <span>Correlation Explorer</span>
          </button>
          <button
            onClick={() => setActiveTab('playbooks')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'playbooks' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Defensive Playbooks
          </button>
          <button
            onClick={() => setActiveTab('contribute')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'contribute' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Contribute Sanitized Pattern
          </button>
        </div>

        {/* Tab 1: Threat Advisories */}
        {activeTab === 'advisories' && (
          <div className="space-y-6">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search advisories by name, vector, or MITRE ID..."
                className="w-full rounded-lg bg-slate-900 border border-slate-800 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* List */}
              <div className="lg:col-span-6 space-y-4">
                {filteredAdvisories.map(adv => (
                  <div
                    key={adv.id}
                    onClick={() => setSelectedAdvisory(adv)}
                    className={`p-5 rounded-xl border transition-all cursor-pointer ${
                      selectedAdvisory?.id === adv.id 
                        ? 'bg-slate-900 border-cyan-500/50 shadow-lg shadow-cyan-950/20' 
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-[11px] font-mono text-cyan-400">
                          <span>{adv.id}</span>
                          <span>·</span>
                          <span className="text-slate-400">{adv.mitreTechnique}</span>
                        </div>
                        <h3 className="text-base font-bold text-white hover:text-cyan-400 transition-colors">
                          {adv.title}
                        </h3>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {adv.targetSectors.map((sec, i) => (
                            <span key={i} className="text-[10px] text-slate-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                              {sec}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                          adv.severity === 'Critical' ? 'text-rose-400 bg-rose-500/10 border-rose-500/30' : 'text-amber-400 bg-amber-500/10 border-amber-500/30'
                        }`}>
                          {adv.severity}
                        </span>
                        <div className="text-[10px] text-slate-500 mt-1 font-mono">
                          {adv.relatedReportCount} linked reports
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Advisory Detail */}
              <div className="lg:col-span-6 space-y-6">
                {selectedAdvisory ? (
                  <div className="p-6 rounded-xl bg-slate-900/90 border border-slate-800 space-y-5">
                    <div className="border-b border-slate-800 pb-4">
                      <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                        <span>Advisory #{selectedAdvisory.id}</span>
                        <span className="text-emerald-400 border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 rounded text-[10px]">
                          ✓ {selectedAdvisory.reviewStatus}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-white mt-1">
                        {selectedAdvisory.title}
                      </h2>
                      <div className="text-xs text-cyan-400 font-mono mt-1">
                        {selectedAdvisory.mitreTechnique}
                      </div>
                    </div>

                    {/* Sanitized Indicators */}
                    <div>
                      <div className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2 font-mono">
                        Defanged Observable Indicators:
                      </div>
                      <div className="space-y-1.5 font-mono text-xs">
                        {selectedAdvisory.sanitizedIndicators.map((ioc, i) => (
                          <div key={i} className="p-2.5 rounded bg-slate-950 border border-slate-800 text-cyan-400 flex items-center justify-between">
                            <span className="break-all">{ioc}</span>
                            <button
                              onClick={() => {
                                setCorrelationTargetValue(ioc);
                                setCorrelationTargetType('url');
                                setActiveTab('correlations');
                                runCorrelationQuery(ioc, 'url', 'collectivedefense');
                              }}
                              className="text-[10px] text-indigo-400 hover:text-indigo-300 ml-2 whitespace-nowrap underline"
                            >
                              Correlate →
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actionable Playbook */}
                    <div>
                      <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2 font-mono">
                        Actionable Defensive Playbook:
                      </div>
                      <ol className="space-y-2 text-xs text-slate-200">
                        {selectedAdvisory.defensePlaybook.map((step, i) => (
                          <li key={i} className="flex items-start gap-2.5 bg-slate-950/60 p-2.5 rounded border border-slate-800/80">
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Provenance */}
                    <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 text-xs space-y-1">
                      <div className="text-slate-400 font-mono text-[11px] uppercase">Intelligence Provenance:</div>
                      <p className="text-slate-300">{selectedAdvisory.provenance}</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center text-xs text-slate-400">
                    Select an advisory to view containment playbooks and indicators.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Defanged Indicators Catalog */}
        {activeTab === 'indicators' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter indicators by value, type, or notes..."
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
                />
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-cyan-400">{filteredIndicators.length} active IOCs</span>
                <span className="text-slate-500">|</span>
                <span className="text-slate-400">Click any card to run cross-module correlation</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredIndicators.map(ioc => (
                <div
                  key={ioc.id}
                  onClick={() => handleSelectIndicatorForCorrelation(ioc)}
                  className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/50 transition-all cursor-pointer space-y-2 group"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-400 uppercase bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      {ioc.type}
                    </span>
                    <span className="text-emerald-400 font-bold">{ioc.occurrences} sightings</span>
                  </div>

                  <div className="text-sm font-mono font-bold text-cyan-300 break-all group-hover:text-cyan-200">
                    {ioc.value}
                  </div>

                  <div className="text-xs text-slate-400">
                    {ioc.notes || 'Documented threat indicator.'}
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span>Source: {ioc.sourceModule}</span>
                    <span className="text-indigo-400 group-hover:underline flex items-center gap-1">
                      <span>Investigate Correlation</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Cross-Module Correlation Explorer */}
        {activeTab === 'correlations' && (
          <div className="space-y-6">
            
            {/* Non-Proof Disclaimer Banner */}
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs">
                <div className="font-bold uppercase tracking-wider text-amber-300 font-mono">
                  Transparency Notice: Correlation is NOT Proof of Malicious Guilt
                </div>
                <p className="leading-relaxed text-amber-200/90">
                  Cross-module correlations identify observable pattern similarities (such as shared root domains, telecom carrier blocks, or payment gateway suffixes) and temporal proximity across privacy-preserved reports. Correlations must be independently corroborated by authorized security analysts before taking defensive blocking action.
                </p>
              </div>
            </div>

            {/* Query Console */}
            <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="text-sm font-bold text-white flex items-center gap-2">
                  <Activity className="h-4 w-4 text-cyan-400" />
                  <span>Explainable Cross-Module Correlation Engine ({CORRELATION_METHODOLOGY_VERSION})</span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  Privacy Guardrail: Voluntary User Consent Enforced
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
                <div className="md:col-span-3">
                  <label className="block text-slate-400 mb-1 font-mono">Indicator Type</label>
                  <select
                    value={correlationTargetType}
                    onChange={(e) => setCorrelationTargetType(e.target.value as any)}
                    className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-white"
                  >
                    <option value="url">URL / Domain</option>
                    <option value="phone">Telephone Number</option>
                    <option value="payment_handle">UPI Payment Handle</option>
                    <option value="sms_header">SMS Sender Header</option>
                    <option value="email">Email Address</option>
                    <option value="ip">IP Address</option>
                    <option value="hash">File Hash (SHA-256)</option>
                  </select>
                </div>

                <div className="md:col-span-6">
                  <label className="block text-slate-400 mb-1 font-mono">Target Indicator Value</label>
                  <input
                    type="text"
                    value={correlationTargetValue}
                    onChange={(e) => setCorrelationTargetValue(e.target.value)}
                    placeholder="Enter URL, phone, handle, or domain..."
                    className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-white font-mono"
                  />
                </div>

                <div className="md:col-span-3 flex items-end">
                  <button
                    onClick={() => runCorrelationQuery(correlationTargetValue, correlationTargetType, correlationTargetModule)}
                    disabled={isCorrelating}
                    className="w-full py-2 rounded bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isCorrelating ? 'animate-spin' : ''}`} />
                    <span>{isCorrelating ? 'Correlating...' : 'Execute Correlation'}</span>
                  </button>
                </div>
              </div>

              {correlationStats && (
                <div className="flex flex-wrap items-center gap-4 pt-2 text-[11px] font-mono text-slate-400 border-t border-slate-800/60">
                  <span>Candidate Records Scanned: <strong className="text-white">{correlationStats.compared}</strong></span>
                  <span>•</span>
                  <span>Records Excluded by Privacy Consent: <strong className="text-amber-400">{correlationStats.excluded}</strong></span>
                  <span>•</span>
                  <span>Correlated Matches: <strong className="text-cyan-400">{correlations.length}</strong></span>
                </div>
              )}
            </div>

            {/* Analyst Review Success Notification */}
            {analystReviewSuccess && (
              <div className="p-3.5 rounded-lg bg-emerald-950/40 border border-emerald-800/40 text-emerald-300 text-xs flex items-center justify-between">
                <span>✓ {analystReviewSuccess}</span>
                <button onClick={() => setAnalystReviewSuccess(null)} className="text-slate-400 hover:text-white">✕</button>
              </div>
            )}

            {/* Results List */}
            {correlations.length === 0 && !isCorrelating ? (
              <div className="p-12 text-center bg-slate-900/40 rounded-xl border border-slate-800 text-slate-400 space-y-2">
                <CheckCircle2 className="h-8 w-8 text-slate-600 mx-auto" />
                <div className="text-sm font-semibold text-slate-300">No Historical Pattern Matches Found</div>
                <p className="text-xs max-w-md mx-auto">
                  No overlapping records were detected within the 365-day observation window across consenting ScamShield, CommunitySignal, or CollectiveDefense databases.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Detected Cross-Module Linkages ({correlations.length}):
                </h3>

                {correlations.map(corr => (
                  <div key={corr.id} className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
                    
                    {/* Top Row: Modules, Strength, Verification Status */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          {corr.matchedFeature.replace('_', ' ')}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-slate-300">
                          {corr.sourceModules.map((mod, i) => (
                            <React.Fragment key={i}>
                              <span className="font-semibold text-cyan-400 capitalize">{mod}</span>
                              {i < corr.sourceModules.length - 1 && <span className="text-slate-500">↔</span>}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-[10px] text-slate-400 font-mono">Correlation Strength</div>
                          <div className="text-xs font-bold text-white">{corr.correlationStrength}/100</div>
                        </div>

                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                          corr.verificationStatus === 'analyst_confirmed' 
                            ? 'text-emerald-300 bg-emerald-500/10 border-emerald-500/30' 
                            : 'text-amber-300 bg-amber-500/10 border-amber-500/30'
                        }`}>
                          {corr.verificationStatus === 'analyst_confirmed' ? '✓ Analyst Confirmed' : '⚠ Heuristically Flagged'}
                        </span>
                      </div>
                    </div>

                    {/* Target vs Matched Indicator values */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                      <div className="p-3 rounded bg-slate-950 border border-slate-800 space-y-1">
                        <div className="text-slate-400 text-[10px] uppercase">Query Target:</div>
                        <div className="text-cyan-300 font-bold break-all">{corr.targetValue}</div>
                      </div>

                      <div className="p-3 rounded bg-slate-950 border border-slate-800 space-y-1">
                        <div className="text-slate-400 text-[10px] uppercase">Correlated Network Sighting:</div>
                        <div className="text-emerald-300 font-bold break-all">{corr.matchedValue}</div>
                      </div>
                    </div>

                    {/* Observable Explanation & Contributing Signals */}
                    <div className="space-y-2 text-xs">
                      <p className="text-slate-300">{corr.explanation}</p>

                      <div className="space-y-1">
                        <div className="text-[10px] font-mono text-slate-400 uppercase">Observable Contributing Signals:</div>
                        <ul className="space-y-1">
                          {corr.contributingSignals.map((sig, i) => (
                            <li key={i} className="flex items-center gap-2 text-slate-300 text-[11px]">
                              <span className="text-cyan-400">•</span>
                              <span>{sig}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Metadata: Admiralty code, Severity, Time Window */}
                    <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-400">
                      <div>
                        <span>Admiralty Reliability: </span>
                        <strong className="text-slate-200">{corr.sourceReliability.replace('_', ' ')}</strong>
                      </div>
                      <div>
                        <span>Severity: </span>
                        <strong className={corr.threatSeverity === 'Critical' ? 'text-rose-400' : 'text-amber-400'}>
                          {corr.threatSeverity}
                        </strong>
                      </div>

                      {/* Analyst Action Trigger */}
                      {(currentUser.role === 'analyst' || currentUser.role === 'admin') && (
                        <div>
                          <button
                            onClick={() => setReviewingCorrId(reviewingCorrId === corr.id ? null : corr.id)}
                            className="px-3 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs"
                          >
                            {reviewingCorrId === corr.id ? 'Cancel Review' : 'Take Analyst Action'}
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Expanded Analyst Review Drawer */}
                    {reviewingCorrId === corr.id && (
                      <div className="p-4 rounded-lg bg-slate-950 border border-indigo-500/40 space-y-3 mt-3">
                        <div className="text-xs font-bold text-indigo-300 font-mono uppercase">
                          Authorized Analyst Decision Submission:
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                          <button
                            onClick={() => setAnalystDecision('confirmed_threat')}
                            className={`p-2 rounded border text-center font-bold ${
                              analystDecision === 'confirmed_threat' 
                                ? 'bg-rose-500/20 border-rose-500 text-rose-300' 
                                : 'bg-slate-900 border-slate-800 text-slate-400'
                            }`}
                          >
                            Confirm Malicious Campaign
                          </button>
                          <button
                            onClick={() => setAnalystDecision('false_positive')}
                            className={`p-2 rounded border text-center font-bold ${
                              analystDecision === 'false_positive' 
                                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' 
                                : 'bg-slate-900 border-slate-800 text-slate-400'
                            }`}
                          >
                            Mark False Positive / Benign
                          </button>
                          <button
                            onClick={() => setAnalystDecision('needs_evidence')}
                            className={`p-2 rounded border text-center font-bold ${
                              analystDecision === 'needs_evidence' 
                                ? 'bg-amber-500/20 border-amber-500 text-amber-300' 
                                : 'bg-slate-900 border-slate-800 text-slate-400'
                            }`}
                          >
                            Request Secondary Evidence
                          </button>
                        </div>

                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1 font-mono">
                            Analyst Justification (Logged to Immutable System Audit Stream):
                          </label>
                          <textarea
                            value={analystReason}
                            onChange={(e) => setAnalystReason(e.target.value)}
                            rows={2}
                            placeholder="State rationale based on observable evidence, DNS history, or out-of-band verification..."
                            className="w-full rounded bg-slate-900 border border-slate-800 p-2 text-xs text-white"
                          />
                        </div>

                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setReviewingCorrId(null)}
                            className="px-3 py-1.5 rounded bg-slate-800 text-xs text-slate-300"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={() => handleSubmitAnalystReview(corr.id)}
                            className="px-4 py-1.5 rounded bg-cyan-500 text-slate-950 font-bold text-xs"
                          >
                            Submit Decision to Ledger
                          </button>
                        </div>
                      </div>
                    )}

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Defensive Playbooks */}
        {activeTab === 'playbooks' && (
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <h3 className="text-lg font-bold text-white">Community & Small Organization Defensive Playbooks</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Actionable step-by-step containment checklists tested by volunteer coordinators and CERT-In guidelines for high-frequency fraud vectors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Playbook 1 */}
              <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-rose-400 font-bold">PB-01</span>
                    <span className="text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">CRITICAL</span>
                  </div>
                  <h4 className="text-sm font-bold text-white">Digital Arrest & Extortion Containment</h4>
                  <p className="text-xs text-slate-400">
                    For individuals targeted by fake police/customs Skype and WhatsApp video calls.
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    <li>1. Disconnect video/voice call immediately.</li>
                    <li>2. Do not transfer any "clearance deposit".</li>
                    <li>3. Call National Cyber Helpline 1930.</li>
                    <li>4. Note that police NEVER arrest via video call.</li>
                  </ul>
                </div>
                <div className="pt-3 border-t border-slate-800/80 text-[11px] font-mono text-cyan-400">
                  Portal: cybercrime.gov.in (Helpline: 1930)
                </div>
              </div>

              {/* Playbook 2 */}
              <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-rose-400 font-bold">PB-02</span>
                    <span className="text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">CRITICAL</span>
                  </div>
                  <h4 className="text-sm font-bold text-white">Community Clinic Ransomware Isolation</h4>
                  <p className="text-xs text-slate-400">
                    For small hospitals, clinics, and diagnostic labs during sudden workstation lockout.
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    <li>1. Disconnect Ethernet and Wi-Fi on all PCs.</li>
                    <li>2. Do NOT reboot the infected server.</li>
                    <li>3. Locate offline 3-2-1 external backup drive.</li>
                    <li>4. Report to CERT-In healthcare triage desk.</li>
                  </ul>
                </div>
                <div className="pt-3 border-t border-slate-800/80 text-[11px] font-mono text-cyan-400">
                  CERT-In Helpline: 1800-11-4949
                </div>
              </div>

              {/* Playbook 3 */}
              <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-amber-400 font-bold">PB-03</span>
                    <span className="text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">HIGH</span>
                  </div>
                  <h4 className="text-sm font-bold text-white">Retail Merchant QR Tampering Defense</h4>
                  <p className="text-xs text-slate-400">
                    For kirana store owners and street vendors experiencing diverted payments.
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    <li>1. Physically inspect standee for overlay stickers.</li>
                    <li>2. Peel off and destroy counterfeit sticker.</li>
                    <li>3. Rely exclusively on audio soundbox chimes.</li>
                    <li>4. Report fraudulent VPA to merchant bank.</li>
                  </ul>
                </div>
                <div className="pt-3 border-t border-slate-800/80 text-[11px] font-mono text-cyan-400">
                  NPCI Merchant Security Protocol
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Tab 5: Contribute Sanitized Pattern */}
        {activeTab === 'contribute' && (
          <div className="p-8 rounded-xl bg-slate-900/90 border border-slate-800 max-w-2xl mx-auto space-y-5">
            <div>
              <h2 className="text-xl font-bold text-white">Contribute Sanitized Threat Pattern</h2>
              <p className="text-xs text-slate-400 mt-1">
                Help protect others by contributing a malicious URL, SMS header, UPI VPA, IP address, or file hash. Our engine guarantees automatic PII redaction and URL defanging before indexing into the national repository.
              </p>
            </div>

            {submittedContrib ? (
              <div className="p-6 rounded-lg bg-emerald-950/30 border border-emerald-800/40 text-center space-y-3">
                <CheckCircle2 className="h-8 w-8 text-emerald-400 mx-auto" />
                <div className="text-sm font-bold text-white">Threat Indicator Indexed Successfully</div>
                <p className="text-xs text-slate-300">
                  Your sanitized indicator has been published to the ONEWORLD CollectiveDefense library.
                </p>
                <button
                  onClick={() => {
                    setSubmittedContrib(false);
                    setActiveTab('indicators');
                  }}
                  className="px-4 py-2 rounded bg-slate-800 text-xs font-semibold text-slate-200"
                >
                  View in Indicators Catalog
                </button>
              </div>
            ) : (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Indicator Type</label>
                  <select
                    value={contribType}
                    onChange={(e) => setContribType(e.target.value as any)}
                    className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-white"
                  >
                    <option value="url">Phishing / Malicious URL</option>
                    <option value="phone">Fraudulent Caller / SMS Number</option>
                    <option value="payment_handle">Deceptive UPI VPA or Payment Handle</option>
                    <option value="sms_header">Unregistered SMS Sender Header</option>
                    <option value="email">Spoofed Email Address</option>
                    <option value="ip">Malicious IP Address</option>
                    <option value="hash">Malware / Evidence File Hash (SHA-256)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Raw Input Value</label>
                  <input
                    type="text"
                    value={contribRaw}
                    onChange={(e) => handleSanitizePreview(e.target.value, contribType)}
                    placeholder="e.g. http://sbi-kyc-quickupdate.top/login, +919871192841, or 103.21.244.12"
                    className="w-full rounded bg-slate-950 border border-slate-800 p-2.5 text-white font-mono"
                  />
                </div>

                {/* Live Sanitization Preview */}
                {contribSanitized && (
                  <div className="p-3.5 rounded-lg bg-slate-950 border border-cyan-800/40 space-y-1">
                    <div className="text-[11px] font-mono uppercase text-cyan-400 flex items-center gap-1.5">
                      <Lock className="h-3 w-3" />
                      <span>Sanitized & Defanged Safe Version (Will Be Stored):</span>
                    </div>
                    <div className="font-mono text-sm text-emerald-400 font-bold break-all">
                      {contribSanitized}
                    </div>
                    <p className="text-[10px] text-slate-400">
                      URLs are defanged to hxxp(s):// to prevent accidental execution. Phone numbers have middle digits masked.
                    </p>
                  </div>
                )}

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Target Sector / Intended Victims</label>
                  <input
                    type="text"
                    value={contribSector}
                    onChange={(e) => setContribSector(e.target.value)}
                    placeholder="e.g. Senior Citizens, Local Retailers, College Students..."
                    className="w-full rounded bg-slate-950 border border-slate-800 p-2 text-white"
                  />
                </div>

                <div className="pt-2">
                  <button
                    onClick={handlePublishContribution}
                    disabled={!contribSanitized}
                    className="w-full py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs disabled:opacity-50 cursor-pointer"
                  >
                    Confirm & Publish to CollectiveDefense
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
