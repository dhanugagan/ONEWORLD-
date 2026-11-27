import React from 'react';
import { Lock, FileText, Shield } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  navigate: (route: string) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ type, navigate }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Toggle between Privacy & Terms */}
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <button
            onClick={() => navigate('/privacy')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg ${
              type === 'privacy' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Privacy Charter & Data Retention
          </button>
          <button
            onClick={() => navigate('/terms')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg ${
              type === 'terms' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Terms of Responsible Use
          </button>
        </div>

        {type === 'privacy' ? (
          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
            <h1 className="text-2xl font-bold text-white">ONEWORLD Privacy Charter</h1>
            
            <section className="space-y-2">
              <h2 className="text-sm font-bold text-cyan-400 uppercase font-mono">1. Zero Monetization of Cyber Threat Data</h2>
              <p>
                ONEWORLD does not sell, broker, or monetize incident reports, indicator logs, or user queries to marketing vendors, data brokers, or credit bureaus. Threat intelligence is maintained exclusively for collective defensive utility and public safety.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-cyan-400 uppercase font-mono">2. PII Sanitization Guarantee</h2>
              <p>
                Prior to indexing any indicator into the CollectiveDefense library or public incident map, all personally identifiable information (citizen names, personal contact numbers, Aadhaar numbers, and residential street coordinates) is systematically redacted or masked.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-cyan-400 uppercase font-mono">3. Consent & Right to Erasure</h2>
              <p>
                Users maintain granular consent for every report submitted. At any time, you can revoke community sharing via your Case Management Workspace or purge your local browser cache completely.
              </p>
            </section>
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
            <h1 className="text-2xl font-bold text-white">Terms of Responsible Use</h1>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-cyan-400 uppercase font-mono">1. Defensive Utility Only</h2>
              <p>
                ONEWORLD is engineered solely for harm reduction, security assessment, and collective defense. Using this platform to probe unauthorized external servers, launch automated denial of service attacks, or harass individuals is strictly prohibited.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-cyan-400 uppercase font-mono">2. Evidence Standards & Non-Defamation</h2>
              <p>
                Users must submit factual, unmanipulated transcripts and screenshots. Never accuse individuals of crimes without corroboration or official law enforcement lodging.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-cyan-400 uppercase font-mono">3. Not a Substitute for Emergency Services</h2>
              <p>
                In circumstances involving immediate physical jeopardy, home invasion, or violent extortion, dial National Emergency Helpline 112 immediately.
              </p>
            </section>
          </div>
        )}

      </div>
    </div>
  );
};
