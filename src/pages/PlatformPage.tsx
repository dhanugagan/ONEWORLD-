import React from 'react';
import { 
  ShieldAlert, 
  Building2, 
  UserCheck, 
  Radio, 
  Layers, 
  ArrowRight, 
  Lock, 
  Share2, 
  Activity, 
  CheckCircle2,
  Workflow,
  Database,
  EyeOff,
  Cpu
} from 'lucide-react';

interface PlatformPageProps {
  navigate: (route: string) => void;
}

export const PlatformPage: React.FC<PlatformPageProps> = ({ navigate }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-cyan-400">
            SYSTEM ARCHITECTURE & PHILOSOPHY
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            The ONEWORLD Integrated Ecosystem
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            ONEWORLD is not five disconnected tools. It is one unified, privacy-conscious cyber defense engine designed to turn individual digital encounters into grassroots collective defense.
          </p>
        </div>

        {/* Workflow Pipeline Diagram */}
        <div className="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider">
            <Workflow className="h-4 w-4" />
            <span>CROSS-MODULE THREAT LIFECYCLE</span>
          </div>
          <h2 className="text-2xl font-bold text-white">How Information Safely Flows</h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-rose-400 font-bold">1. Triage (ScamShield)</div>
              <p className="text-xs text-slate-300">
                A citizen pastes a suspicious SMS. The engine flags urgent threats and extracts raw links or phone numbers.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-cyan-400 font-bold">2. Sanitization Core</div>
              <p className="text-xs text-slate-300">
                PII (names, personal accounts) is permanently redacted. URLs are defanged (hxxps://) to prevent accidental execution.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-amber-400 font-bold">3. Community Map</div>
              <p className="text-xs text-slate-300">
                If identical patterns appear in the same district, CommunitySignal groups them into a localized incident cluster.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-emerald-400 font-bold">4. Org Hardening</div>
              <p className="text-xs text-slate-300">
                CyberCare incorporates recurring vectors (e.g. fake KYC or billing scams) into staff training checklists for clinics & schools.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-indigo-400 font-bold">5. Collective Defense</div>
              <p className="text-xs text-slate-300">
                Sanitized IOCs enter the public threat library with MITRE ATT&CK techniques and containment playbooks.
              </p>
            </div>

          </div>
        </div>

        {/* Deep Dive into the 5 Defenses */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white">Five Specialized Defenses</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300">
            
            <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <ShieldAlert className="h-4 w-4" />
                <span>Module A: ScamShield AI</span>
              </div>
              <p className="leading-relaxed">
                Empowers individuals to evaluate phishing, SMS frauds, fake job offers, and payment traps. Instead of a simple "safe/unsafe" score, ScamShield breaks down observable evidence, urgency triggers, and connects victims immediately to Indian financial fraud reporting (Helpline 1930 & cybercrime.gov.in).
              </p>
              <button onClick={() => navigate('/scamshield')} className="text-cyan-400 font-semibold hover:text-cyan-300 flex items-center gap-1">
                <span>Explore ScamShield Workspace →</span>
              </button>
            </div>

            <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <Building2 className="h-4 w-4" />
                <span>Module B: CyberCare</span>
              </div>
              <p className="leading-relaxed">
                Tailored for small medical clinics, primary schools, non-profits, and micro-enterprises. Features a 6-domain audit (MFA, RBAC, 3-2-1 backups, phishing procedures, device encryption, PII handling), weighted hygiene scoring, live remediation task boards, and a verified provider directory.
              </p>
              <button onClick={() => navigate('/cybercare')} className="text-cyan-400 font-semibold hover:text-cyan-300 flex items-center gap-1">
                <span>Explore CyberCare Workspace →</span>
              </button>
            </div>

            <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
                <UserCheck className="h-4 w-4" />
                <span>Module C: IdentityGuard</span>
              </div>
              <p className="leading-relaxed">
                Solves the crisis of synthetic media, voice clones, and executive/family distress hoaxes. Provides structured out-of-band verification checklists, evidence preservation logs for police filing, and explicitly discloses the probabilistic limitations of AI deepfake detection.
              </p>
              <button onClick={() => navigate('/identityguard')} className="text-cyan-400 font-semibold hover:text-cyan-300 flex items-center gap-1">
                <span>Explore IdentityGuard Workspace →</span>
              </button>
            </div>

            <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <Radio className="h-4 w-4" />
                <span>Module D: CommunitySignal</span>
              </div>
              <p className="leading-relaxed">
                Coordinates grassroots community reports. Uses privacy-preserving district boundaries (never publishing precise street addresses by default), enables neighbor corroboration, duplicate clustering, and coordinator assignments, while routing physical emergencies to 112.
              </p>
              <button onClick={() => navigate('/communitysignal')} className="text-cyan-400 font-semibold hover:text-cyan-300 flex items-center gap-1">
                <span>Explore CommunitySignal Workspace →</span>
              </button>
            </div>

          </div>

          <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3 text-xs text-slate-300">
            <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
              <Layers className="h-4 w-4" />
              <span>Module E: CollectiveDefense</span>
            </div>
            <p className="leading-relaxed">
              The public intelligence core. Hosts sanitized indicators, mapped attack techniques (MITRE ATT&CK), and tested containment playbooks. Features cross-module correlation discovery, allowing users to see if an indicator was sighted in ScamShield or reported in CommunitySignal.
            </p>
            <button onClick={() => navigate('/collectivedefense')} className="text-cyan-400 font-semibold hover:text-cyan-300 flex items-center gap-1">
              <span>Explore CollectiveDefense Workspace →</span>
            </button>
          </div>
        </div>

        {/* Privacy & Trust Safeguards */}
        <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase">
            <EyeOff className="h-4 w-4" />
            <span>ZERO-COMPROMISE PRIVACY STANDARDS</span>
          </div>
          <h3 className="text-xl font-bold text-white">How We Guard User Privacy</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-400">
            <div>
              <div className="font-semibold text-slate-200 mb-1">Consent-First Contribution</div>
              <p>Reports are private by default. Threat intelligence sharing requires explicit user confirmation with a preview of the sanitized record.</p>
            </div>
            <div>
              <div className="font-semibold text-slate-200 mb-1">Deterministic Defanging</div>
              <p>URLs and IP addresses are rendered non-clickable to prevent drive-by malware infections or accidental clicks.</p>
            </div>
            <div>
              <div className="font-semibold text-slate-200 mb-1">Full System Auditability</div>
              <p>Every privileged moderation action, consent grant, and indicator normalization is committed to an immutable audit trail.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
