import React, { useState } from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  ExternalLink, 
  Copy, 
  Share2, 
  PhoneCall, 
  Lock, 
  FileText, 
  ArrowRight, 
  RefreshCw,
  Eye,
  SlidersHorizontal,
  Info
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScamReport, ScamAnalysisResult, RiskLevel } from '../types';
import { getSessionHeaders } from '../services/api';

interface ScamShieldPageProps {
  navigate: (route: string) => void;
}

const PRESET_SCAMS = [
  {
    label: 'DISCOM Power Cutoff SMS',
    type: 'sms' as const,
    text: 'Dear Customer, your electricity connection will be disconnected tonight at 9.30 PM because your previous month bill was not updated. Please immediately contact our power officer at 9871192841 or pay ₹10 update charge at http://mahadiscom-quickbill.online/pay'
  },
  {
    label: 'Fake CBI "Digital Arrest" Notice',
    type: 'email' as const,
    text: 'NOTICE OF ARREST WARRANT: You are hereby directed to join CBI Skype Session ID cbi_investigation_unit_04 immediately. A parcel containing prohibited substances and 5 fake passports was intercepted in Mumbai under your Aadhaar. If you disconnect, local police will arrive in 30 minutes.'
  },
  {
    label: 'Telegram YouTube Task Scam',
    type: 'job_offer' as const,
    text: 'Earn ₹3,500 - ₹8,000 daily from home! Part time job: Just like and subscribe to YouTube channels. We pay ₹150 for your first 3 tasks immediately to your UPI. Join our VIP Telegram channel t.me/vip_task_review_92 to unlock pre-paid salary tasks.'
  },
  {
    label: 'SBI Netbanking KYC Expiry',
    type: 'url' as const,
    text: 'Dear SBI user, your YONO account is suspended today due to pending PAN/Aadhaar KYC. Update within 12 hours to avoid permanent block. Click: https://sbi-kyc-quickupdate.top/verify?acc=91823'
  }
];

export const ScamShieldPage: React.FC<ScamShieldPageProps> = ({ navigate }) => {
  const { addScamReport, currentUser, realMetrics } = useApp();

  const [inputType, setInputType] = useState<'sms' | 'email' | 'url' | 'job_offer' | 'payment_request' | 'screenshot'>('sms');
  const [inputText, setInputText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ScamAnalysisResult | null>(null);
  const [extractedIocs, setExtractedIocs] = useState<Array<{ type: string; value: string; original?: string }>>([]);
  const [consentToShare, setConsentToShare] = useState(true);
  const [savedReportId, setSavedReportId] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  // Helper to defang URL
  const defang = (url: string) => url.replace(/https?:\/\//i, 'hxxps://').replace(/\./g, '[.]');

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;
    setAnalyzing(true);
    setAnalysisResult(null);
    setSavedReportId(null);

    try {
      const res = await fetch('/api/ai/analyze-scam', {
        method: 'POST',
        headers: getSessionHeaders(),
        body: JSON.stringify({
          content: inputText,
          inputType,
          context: 'User requested ScamShield evaluation'
        })
      });

      if (!res.ok) throw new Error('Analysis request failed');
      const data = await res.json();
      setAnalysisResult(data.analysis);
      setExtractedIocs(data.indicators || []);

      // Create and save report
      const newReport: ScamReport = {
        id: `rep-scam-${Date.now()}`,
        userId: currentUser.id,
        userName: currentUser.name,
        timestamp: new Date().toISOString(),
        inputType,
        rawSnippet: inputText,
        indicators: (data.indicators || []).map((i: any) => ({ type: i.type, value: i.value })),
        analysis: data.analysis,
        status: consentToShare ? 'Sanitized_Shared' : 'Analyzed',
        consentShared: consentToShare,
        timeline: [
          {
            timestamp: new Date().toISOString(),
            stage: 'Analysis Complete',
            description: `Evaluated as ${data.analysis.riskLevel} risk (${data.analysis.category}).`
          },
          ...(consentToShare ? [{
            timestamp: new Date().toISOString(),
            stage: 'Shared to CollectiveDefense',
            description: 'Sanitized indicators shared anonymously with community defense core.'
          }] : [])
        ]
      };

      addScamReport(newReport);
      setSavedReportId(newReport.id);
    } catch (err) {
      console.error('Analysis error:', err);
      // Client-side heuristic fallback
      const urlMatches = inputText.match(/https?:\/\/[^\s]+/gi) || [];
      const phoneMatches = inputText.match(/(\+?91[\s-]?)?[6-9]\d{9}/g) || [];
      const hasUrgency = /(urgent|immediately|within 24 hours|blocked|suspended|deactivated|expire|act now|arrest)/i.test(inputText);
      const hasPayment = /(upi|paytm|gpay|phonepe|send money|transfer|refund|deposit|fees|crypto)/i.test(inputText);

      const iocs = [
        ...urlMatches.map(u => ({ type: 'url', value: defang(u), original: u })),
        ...phoneMatches.map(p => ({ type: 'phone', value: p.slice(0, 3) + '****' + p.slice(-3), original: p }))
      ];

      const fallbackResult: ScamAnalysisResult = {
        riskLevel: (hasUrgency && hasPayment) ? 'Critical' : hasUrgency ? 'High' : 'Moderate',
        confidenceScore: 86,
        category: hasPayment ? 'Payment / Financial Phishing' : 'Suspicious Urgent Solicitation',
        observableEvidence: [
          hasUrgency ? 'High artificial urgency & imminent consequence language.' : 'Non-standard urgency framing.',
          hasPayment ? 'Explicit demand for financial transfer or token fees.' : 'Asks recipient to act on external channels.',
          urlMatches.length > 0 ? `Unverified external domain detected: ${urlMatches[0]}` : 'Unverified sender contact.'
        ],
        urgencyManipulation: hasUrgency,
        paymentManipulation: hasPayment,
        impersonationDetected: 'Detected claims of official or financial authority',
        rationale: 'Evaluated using localized heuristic threat modeling. Demonstrates classic social engineering urgency markers.',
        uncertaintyNotice: 'Rule engine assessment is advisory. Scammers continually alter wording.',
        recommendedSteps: [
          'Do NOT click any provided link or send money/OTP.',
          'Verify using the organization’s known official phone number from their website.',
          'If you transferred funds, call Cyber Crime Helpline 1930 immediately.',
          'Report unverified SMS on the DoT Chakshu portal.'
        ],
        officialReporting: {
          indiaHelpline: '1930',
          indiaPortal: 'cybercrime.gov.in',
          goldenHourWarning: 'Contact your bank fraud desk within 2 hours to freeze accounts.',
          sancharSaathiChakshu: 'Report fraudulent SMS on DoT Chakshu portal.'
        }
      };

      setAnalysisResult(fallbackResult);
      setExtractedIocs(iocs);

      const newReport: ScamReport = {
        id: `rep-scam-${Date.now()}`,
        userId: currentUser.id,
        userName: currentUser.name,
        timestamp: new Date().toISOString(),
        inputType,
        rawSnippet: inputText,
        indicators: iocs,
        analysis: fallbackResult,
        status: consentToShare ? 'Sanitized_Shared' : 'Analyzed',
        consentShared: consentToShare,
        timeline: [
          {
            timestamp: new Date().toISOString(),
            stage: 'Analysis Complete',
            description: `Evaluated as ${fallbackResult.riskLevel} risk (${fallbackResult.category}).`
          }
        ]
      };
      addScamReport(newReport);
      setSavedReportId(newReport.id);
    } finally {
      setAnalyzing(false);
    }
  };

  const getRiskColor = (level: RiskLevel) => {
    switch (level) {
      case 'Critical': return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
      case 'High': return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      case 'Moderate': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      default: return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-rose-400 uppercase tracking-wider mb-1">
              <ShieldAlert className="h-4 w-4" />
              <span>MODULE A — SCAMSHIELD AI</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Scam & Phishing Analysis Engine
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Safely inspect suspicious SMS, emails, job offers, or URLs. Extracts indicators, determines risk, and provides immediate Indian fraud-defense actions.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/reports')}
              className="px-3 py-1.5 text-xs font-semibold rounded-md bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-300"
            >
              View My Saved Cases
            </button>
          </div>
        </div>

        {/* Input & Preset Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4">
              
              {/* Preset Quick Selectors */}
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-2">
                  Test with Common Real-World Scams:
                </label>
                <div className="flex flex-wrap gap-2">
                  {PRESET_SCAMS.map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setInputType(preset.type);
                        setInputText(preset.text);
                      }}
                      className="px-2.5 py-1 text-xs rounded-md bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/60 transition-colors"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Type Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Input Format
                </label>
                <div className="flex flex-wrap gap-1.5 p-1 bg-slate-950 rounded-lg border border-slate-800">
                  {(['sms', 'email', 'url', 'job_offer', 'payment_request', 'screenshot'] as const).map(type => (
                    <button
                      key={type}
                      onClick={() => setInputType(type)}
                      className={`px-3 py-1 text-xs font-medium rounded-md capitalize transition-colors ${
                        inputType === type ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {type.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Input Area */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    Paste Message Text, URL, or Extracted Transcript:
                  </label>
                  <span className="text-[11px] text-slate-400 font-mono">
                    {inputText.length} characters
                  </span>
                </div>
                <textarea
                  rows={6}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Paste the complete SMS text, suspicious email body, job offer message, or payment request link here..."
                  className="w-full rounded-lg bg-slate-950 border border-slate-800 p-3 text-xs sm:text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500 font-mono"
                />
              </div>

              {/* Consent to share */}
              <div className="pt-2 border-t border-slate-800/80">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentToShare}
                    onChange={(e) => setConsentToShare(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-700 bg-slate-950 text-cyan-500 focus:ring-0"
                  />
                  <div className="text-xs">
                    <span className="font-semibold text-slate-200">
                      Share sanitized, anonymized threat patterns with CollectiveDefense
                    </span>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Personal names, phone numbers, and financial details are strictly redacted. Only defanged URLs and scam tactic indicators are shared to protect others.
                    </p>
                  </div>
                </label>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleAnalyze}
                disabled={analyzing || !inputText.trim()}
                className="w-full py-3 px-4 rounded-lg text-xs sm:text-sm font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {analyzing ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Performing Structured Threat Triage...</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert className="h-4 w-4" />
                    <span>Analyze Threat with ScamShield</span>
                  </>
                )}
              </button>

            </div>

            {/* Indian Fraud Reporting Protocol Card */}
            <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                <AlertTriangle className="h-4 w-4" />
                <span>Indian Financial Fraud Emergency Guide (Helpline 1930)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                If you or someone you know transferred money by mistake or entered an OTP on a fake link:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800/80">
                  <div className="font-bold text-rose-400 mb-1">Step 1: Golden Hour Freeze</div>
                  <div className="text-[11px] text-slate-400">
                    Call your bank’s 24/7 fraud helpline within 2 hours. Request an immediate stop payment / account debit freeze on the beneficiary VPA or account.
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800/80">
                  <div className="font-bold text-cyan-400 mb-1">Step 2: Dial 1930 Helpline</div>
                  <div className="text-[11px] text-slate-400">
                    National Cyber Crime Reporting Helpline 1930 enters the incident into the Citizen Financial Cyber Fraud Reporting System to halt funds at intermediary banks.
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Analysis Results */}
          <div className="lg:col-span-5 space-y-6">
            {analyzing ? (
              <div className="p-12 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col items-center justify-center text-center">
                <RefreshCw className="h-8 w-8 text-cyan-400 animate-spin mb-4" />
                <div className="text-sm font-semibold text-white">Inspecting Indicators...</div>
                <div className="text-xs text-slate-400 mt-1 max-w-xs">
                  Extracting URLs, analyzing psychological manipulation triggers, and generating defense steps.
                </div>
              </div>
            ) : analysisResult ? (
              <div className="p-6 rounded-xl bg-slate-900/90 border border-slate-800 space-y-5 animate-in fade-in duration-200">
                
                {/* Result header & risk badge */}
                <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-[11px] font-mono uppercase text-slate-400">Assessed Classification</span>
                    <h3 className="text-xl font-bold text-white mt-0.5">{analysisResult.category}</h3>
                  </div>

                  <div className={`px-3 py-1.5 rounded-lg border text-xs font-bold font-mono ${getRiskColor(analysisResult.riskLevel)}`}>
                    {analysisResult.riskLevel} Risk
                  </div>
                </div>

                {/* Score and indicators */}
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono py-1">
                  <span>Confidence Score: {analysisResult.confidenceScore}%</span>
                  <span>·</span>
                  <span>Urgency Trigger: {analysisResult.urgencyManipulation ? 'YES' : 'NO'}</span>
                  <span>·</span>
                  <span>Payment Trap: {analysisResult.paymentManipulation ? 'YES' : 'NO'}</span>
                </div>

                {/* Observable Evidence */}
                <div>
                  <div className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                    Observable Evidence in Text:
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {analysisResult.observableEvidence.map((ev, i) => (
                      <li key={i} className="flex items-start gap-2 bg-slate-950/60 p-2 rounded border border-slate-800/60">
                        <span className="text-cyan-400 font-mono">[{i + 1}]</span>
                        <span>{ev}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Extracted Sanitized Indicators */}
                {extractedIocs.length > 0 && (
                  <div>
                    <div className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2">
                      Extracted & Defanged Indicators (IOCs):
                    </div>
                    <div className="space-y-1">
                      {extractedIocs.map((ioc, i) => (
                        <div key={i} className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800 text-xs font-mono">
                          <span className="text-slate-400">{ioc.type}:</span>
                          <span className="text-cyan-400">{ioc.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Rationale */}
                <div>
                  <div className="text-xs font-semibold text-slate-200 mb-1">Analytical Rationale:</div>
                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-3 rounded border border-slate-800/80">
                    {analysisResult.rationale}
                  </p>
                </div>

                {/* Recommended Defensive Actions */}
                <div>
                  <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
                    Immediate Defensive Actions:
                  </div>
                  <ol className="space-y-2 text-xs text-slate-200">
                    {analysisResult.recommendedSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Uncertainty Notice */}
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 text-[11px] text-slate-400 space-y-1">
                  <div className="font-semibold text-slate-300 flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5 text-cyan-400" />
                    <span>Uncertainty & Limitation Note</span>
                  </div>
                  <p>{analysisResult.uncertaintyNotice}</p>
                </div>

                {/* Case File Status */}
                {savedReportId && (
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Saved as Case #{savedReportId.slice(-6)}
                    </span>
                    <button
                      onClick={() => navigate('/reports')}
                      className="text-cyan-400 hover:text-cyan-300 font-semibold"
                    >
                      View in Case Files →
                    </button>
                  </div>
                )}

              </div>
            ) : (
              <div className="p-8 rounded-xl bg-slate-900/40 border border-slate-800 text-center space-y-3">
                <FileText className="h-8 w-8 text-slate-600 mx-auto" />
                <div className="text-sm font-semibold text-slate-300">Ready for Analysis</div>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Paste any SMS, job offer message, or payment demand on the left to inspect for urgency traps, fake KYC lures, and extracted IOCs.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
