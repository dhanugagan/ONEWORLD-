import React from 'react';
import { Shield, PhoneCall, Globe, AlertTriangle, ExternalLink } from 'lucide-react';

interface FooterProps {
  navigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400 text-xs">
      {/* Official Emergency Contact Banner */}
      <div className="bg-slate-900/90 border-b border-slate-800/80 px-4 py-3 sm:px-6">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-slate-200">
            <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
            <span className="font-semibold text-rose-400">Emergency & Fraud Helplines:</span>
            <span className="hidden sm:inline text-slate-400">If money was debited fraudulently within the last 2 hours:</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a 
              href="tel:1930" 
              className="flex items-center gap-1.5 font-mono font-semibold text-emerald-400 hover:text-emerald-300"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>Dial 1930 (Cyber Fraud)</span>
            </a>
            <span className="text-slate-600">·</span>
            <a 
              href="https://cybercrime.gov.in" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>cybercrime.gov.in</span>
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
            <span className="text-slate-600">·</span>
            <a 
              href="https://sancharsaathi.gov.in/sfc" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 text-slate-300 hover:text-white"
            >
              <span>DoT Chakshu (SMS/Call Fraud)</span>
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
            <span className="text-slate-600">·</span>
            <span className="font-mono text-amber-400">Dial 112 (Police)</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          
          {/* Brand info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-cyan-400" />
              <span className="text-base font-bold text-white tracking-tight">ONEWORLD</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              The Real-World Cyber & Community Impact Network. Combining individual threat reports and grassroots collective defense to protect people, clinics, schools, and small enterprises.
            </p>
            <div className="text-[11px] text-slate-500 font-mono">
              Tagline: One Network. Five Defenses. A Safer Digital World.
            </div>
          </div>

          {/* Defenses links */}
          <div className="space-y-2">
            <div className="font-semibold text-slate-200 text-xs uppercase tracking-wider">Five Defenses</div>
            <ul className="space-y-1.5 text-xs">
              <li><button onClick={() => navigate('/scamshield')} className="hover:text-cyan-400 transition-colors">ScamShield AI</button></li>
              <li><button onClick={() => navigate('/cybercare')} className="hover:text-cyan-400 transition-colors">CyberCare Org Audits</button></li>
              <li><button onClick={() => navigate('/identityguard')} className="hover:text-cyan-400 transition-colors">IdentityGuard Verifier</button></li>
              <li><button onClick={() => navigate('/communitysignal')} className="hover:text-cyan-400 transition-colors">CommunitySignal Maps</button></li>
              <li><button onClick={() => navigate('/collectivedefense')} className="hover:text-cyan-400 transition-colors">CollectiveDefense IOCs</button></li>
            </ul>
          </div>

          {/* Platform & Governance */}
          <div className="space-y-2">
            <div className="font-semibold text-slate-200 text-xs uppercase tracking-wider">Governance</div>
            <ul className="space-y-1.5 text-xs">
              <li><button onClick={() => navigate('/dashboard')} className="hover:text-cyan-400 transition-colors">Impact Dashboard</button></li>
              <li><button onClick={() => navigate('/reports')} className="hover:text-cyan-400 transition-colors">Case Management</button></li>
              <li><button onClick={() => navigate('/organizations')} className="hover:text-cyan-400 transition-colors">Organization Registry</button></li>
              <li><button onClick={() => navigate('/admin')} className="hover:text-cyan-400 transition-colors">Moderation & Audits</button></li>
              <li><button onClick={() => navigate('/settings')} className="hover:text-cyan-400 transition-colors">Privacy & Data Consent</button></li>
            </ul>
          </div>

          {/* Standards & Transparency */}
          <div className="space-y-2">
            <div className="font-semibold text-slate-200 text-xs uppercase tracking-wider">Transparency</div>
            <ul className="space-y-1.5 text-xs">
              <li><button onClick={() => navigate('/methodology')} className="hover:text-cyan-400 transition-colors">Scoring Methodology</button></li>
              <li><button onClick={() => navigate('/privacy')} className="hover:text-cyan-400 transition-colors">Privacy Charter & Consent</button></li>
              <li><button onClick={() => navigate('/terms')} className="hover:text-cyan-400 transition-colors">Terms of Responsible Use</button></li>
              <li><button onClick={() => navigate('/platform')} className="hover:text-cyan-400 transition-colors">Technical Architecture</button></li>
            </ul>
          </div>

        </div>

        {/* Legal Disclaimer & Zero Fabrication Standard */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-500/80 flex-shrink-0" />
            <span>
              Advisory standard: AI indicators are probabilistic aids, not legal determinations. Official fraud investigations require police lodging via cybercrime.gov.in.
            </span>
          </div>
          <div>
            © 2026 ONEWORLD Network. Open Community Security Architecture.
          </div>
        </div>

      </div>
    </footer>
  );
};
