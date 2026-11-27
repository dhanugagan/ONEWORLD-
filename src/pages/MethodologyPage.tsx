import React from 'react';
import { BookOpen, ShieldAlert, CheckCircle2, AlertTriangle, Scale, Lock, Info } from 'lucide-react';

interface MethodologyPageProps {
  navigate: (route: string) => void;
}

export const MethodologyPage: React.FC<MethodologyPageProps> = ({ navigate }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="space-y-3 border-b border-slate-800 pb-6">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider">
            <Scale className="h-4 w-4" />
            <span>TRANSPARENCY & EVIDENCE STANDARDS</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Methodology & Scoring Standards
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            ONEWORLD adheres to open cybersecurity scoring, strict mathematical weighting, and non-simulated real-world criteria.
          </p>
        </div>

        {/* Section 1: ScamShield Risk Classification */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-rose-400" />
            <span>1. ScamShield AI Risk Classification Tiers</span>
          </h2>

          <div className="space-y-3 text-xs text-slate-300">
            <p className="leading-relaxed">
              Risk levels are evaluated based on observable evidence across three primary psychological manipulation axes: artificial urgency, financial diversion, and unauthorized authority impersonation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono">
              <div className="p-3 rounded-lg bg-slate-950 border border-rose-500/30">
                <div className="text-rose-400 font-bold mb-1">CRITICAL RISK</div>
                <div className="text-[11px] text-slate-400">
                  Multiple compounding indicators: immediate monetary demand or credential harvesting link paired with severe threat consequences (e.g. power cutoff tonight, arrest within hours).
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-amber-500/30">
                <div className="text-amber-400 font-bold mb-1">HIGH RISK</div>
                <div className="text-[11px] text-slate-400">
                  Authority impersonation (police, CBI, bank, TRAI) with unverified contact credentials or channel switching.
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-yellow-500/30">
                <div className="text-yellow-400 font-bold mb-1">MODERATE RISK</div>
                <div className="text-[11px] text-slate-400">
                  Unsolicited high-yield job offers, suspicious investment links, or unverified commercial promotions with missing business identifiers.
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-emerald-500/30">
                <div className="text-emerald-400 font-bold mb-1">LOW RISK</div>
                <div className="text-[11px] text-slate-400">
                  Standard transaction receipt, non-urgent informational update from known official shortcodes with no external credential traps.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: CyberCare Hygiene Scoring Formula */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            <span>2. CyberCare Security Hygiene Formula</span>
          </h2>

          <div className="text-xs text-slate-300 space-y-3 leading-relaxed">
            <p>
              The Organization Hygiene Score is calculated on a 0 to 100 scale using weighted baseline controls across six functional domains:
            </p>

            <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 font-mono text-[11px] space-y-1">
              <div className="text-cyan-400 font-bold">HygieneScore = ( Σ (Weight_i * Status_i) / Σ Weight_max ) * 100</div>
              <div className="text-slate-500">Where Status_i = 1 if compliant, 0 if failed.</div>
            </div>

            <div className="space-y-1">
              <div>• Account Security & Tenant MFA (Weight: 12)</div>
              <div>• Access Permissions & Least Privilege (Weight: 7)</div>
              <div>• Backups & 3-2-1 Offline Resilience (Weight: 9)</div>
              <div>• Phishing Preparedness & Dual Vendor Verification (Weight: 9)</div>
              <div>• Device Full-Disk Encryption & Auto-Patching (Weight: 8)</div>
              <div>• Data Handling & PII Redaction Compliance (Weight: 7)</div>
            </div>
          </div>
        </div>

        {/* Section 3: Deepfake Limitations & Disclosures */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Info className="h-5 w-5 text-cyan-400" />
            <span>3. Synthetic Media & Deepfake Disclosures</span>
          </h2>

          <div className="text-xs text-slate-300 space-y-3 leading-relaxed">
            <p>
              ONEWORLD strictly rejects misleading claims of "100% deepfake accuracy." Synthetic media detection models are inherently probabilistic and can fail against novel audio-compression or face-swap models.
            </p>
            <div className="p-4 rounded-lg bg-slate-950 border border-cyan-800/40 text-cyan-200">
              <div className="font-bold mb-1">Human Verification Mandate:</div>
              No person may be accused of fraud, and no family member may be assumed compromised, based solely on an automated deepfake score. Users must perform an out-of-band callback to a trusted stored number before taking irreversible action.
            </div>
          </div>
        </div>

        {/* Section 4: Explainable Threat Correlation vs Proof of Malice */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Scale className="h-5 w-5 text-indigo-400" />
            <span>4. Explainable Cross-Module Correlation (Non-Proof Standard)</span>
          </h2>

          <div className="text-xs text-slate-300 space-y-4 leading-relaxed">
            <p>
              A fundamental tenet of ONEWORLD threat intelligence is that <strong className="text-white">a correlation is never presented as proof of malicious guilt</strong>. Correlations represent mathematical and observable similarities across sanitized reports:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-cyan-400 font-bold mb-1">CANONICAL MATCHING</div>
                <div className="text-[11px] text-slate-400">
                  Normalizes URLs to hostnames, phone numbers to 10-digit carrier blocks, UPI handles to lowercased VPAs, and file hashes to lowercase hex.
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-indigo-400 font-bold mb-1">ADMIRALTY RELIABILITY</div>
                <div className="text-[11px] text-slate-400">
                  Scores sources from A (Completely Reliable) through F (Cannot Judge), preventing unverified claims from inflating threat severity.
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="font-semibold text-slate-200">The 5 Intelligence Tiers:</div>
              <ol className="list-decimal pl-4 space-y-1 text-slate-400">
                <li><strong className="text-slate-200">Raw Reports:</strong> Unfiltered community inputs containing potential personal data.</li>
                <li><strong className="text-slate-200">Sanitized Indicators:</strong> Defanged URLs (hxxps://) and masked phone numbers safe for storage.</li>
                <li><strong className="text-slate-200">AI Assessments:</strong> Probabilistic guidance generated by Gemini or heuristic fallbacks.</li>
                <li><strong className="text-slate-200">Detected Correlations:</strong> Automated multi-module pattern links with temporal deltas.</li>
                <li><strong className="text-slate-200">Analyst Confirmed:</strong> Human-verified campaigns corroborated by incident coordinators.</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Section 5: OASIS STIX 2.1 Threat Sharing Standard */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-emerald-400" />
            <span>5. OASIS STIX 2.1 Threat Sharing Interoperability</span>
          </h2>

          <div className="text-xs text-slate-300 space-y-3 leading-relaxed">
            <p>
              ONEWORLD enables standardized threat intelligence exchange using the Structured Threat Information Expression (STIX 2.1) specification. This allows grass-roots cyber incidents to seamlessly interface with national CERT-In advisories, ISACs, and open-source intelligence feeds:
            </p>

            <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 font-mono text-[11px] text-slate-300 space-y-1">
              <div>• Identity SDO: Identifies the ONEWORLD publisher and sector scope.</div>
              <div>• Indicator SDO: Formal comparison patterns ([url:value = '...']) with timestamps and confidence.</div>
              <div>• Attack-Pattern SDO: MITRE ATT&CK technique IDs (e.g. T1566.002, T1598).</div>
              <div>• Relationship SDO: Explicit "indicates" graph linkages between indicators and tactics.</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

