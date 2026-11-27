import React, { useState, useEffect, useRef } from 'react';
import { 
  Activity, 
  ShieldAlert, 
  ShieldCheck, 
  Radio, 
  Terminal, 
  Play, 
  Pause, 
  RefreshCw, 
  Filter, 
  Zap, 
  Eye, 
  Lock, 
  CheckCircle2, 
  AlertTriangle, 
  X,
  ExternalLink,
  Cpu,
  Layers,
  Info
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export interface ThreatEvent {
  id: string;
  timestamp: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'INFO';
  module: 'ScamShield' | 'CyberCare' | 'IdentityGuard' | 'CommunitySignal' | 'CollectiveDefense';
  title: string;
  sourceIp: string;
  vector: string;
  defangedVector: string;
  actionTaken: string;
  mitreCode: string;
  reliability: string;
  hash: string;
}

const INITIAL_EVENTS: ThreatEvent[] = [
  {
    id: 'THREAT-9941',
    timestamp: 'Just now',
    severity: 'CRITICAL',
    module: 'ScamShield',
    title: 'Phishing SMS Campaign Impersonating SBI e-KYC',
    sourceIp: '103.241.12.84',
    vector: 'http://sbi-ekyc-kyc-update.live/verify',
    defangedVector: 'hxxps://sbi-ekyc-kyc-update[.]live/verify',
    actionTaken: 'URL Defanged & PII Masked · Helpline 1930 Notice Issued',
    mitreCode: 'T1566.002 (Spearphishing Link)',
    reliability: 'A (Completely Reliable)',
    hash: 'e83a71b2d910f4c39029a1b8e45b84d99c72f10b78d234a4'
  },
  {
    id: 'THREAT-9940',
    timestamp: '12s ago',
    severity: 'HIGH',
    module: 'CyberCare',
    title: 'Clinic EMR Database Ransomware Canary Tripped',
    sourceIp: '192.168.10.45',
    vector: 'PACS-DICOM Server \\\\clinic-store\\records$',
    defangedVector: 'Isolated EMR Segment // Air-Gap 3-2-1 Offline Intact',
    actionTaken: 'Network Segment Quarantined · Encrypted Honeypot Tripped',
    mitreCode: 'T1486 (Data Encrypted for Impact)',
    reliability: 'A (Verified Telemetry)',
    hash: '4bc189d201e74a88f01b33948c201a4e58b192c7304192b1'
  },
  {
    id: 'THREAT-9939',
    timestamp: '28s ago',
    severity: 'MEDIUM',
    module: 'IdentityGuard',
    title: 'Synthetic Deepfake Voice Cloning Impersonation',
    sourceIp: '172.56.88.19',
    vector: 'Audio Voice Clone VPA: refund-verify@okaxis',
    defangedVector: 'Spectral Frequency Mismatch · Flagged VPA [REDACTED]',
    actionTaken: 'Forensic Vault Evidence Sealed · Impersonation Notice Filed',
    mitreCode: 'T1534 (Internal Spearphishing / Synthetic Audio)',
    reliability: 'B (High Confidence)',
    hash: '77a83d91c01e938bfb2910c283749a0293847bca82103847'
  },
  {
    id: 'THREAT-9938',
    timestamp: '45s ago',
    severity: 'CRITICAL',
    module: 'CollectiveDefense',
    title: 'Distributed Credential Stuffing on Health Portal',
    sourceIp: '45.134.20.0/24',
    vector: 'POST /api/v1/auth/login [1,420 requests/min]',
    defangedVector: 'CIDR Block 45.134.20[.]0/24 Blacklisted',
    actionTaken: 'Sliding-Window Rate Limiter Enforced · STIX 2.1 Exported',
    mitreCode: 'T1110.004 (Credential Stuffing)',
    reliability: 'A (Sensor Consensus)',
    hash: '0981b23947ca8210a9382019b8374c0192837482a1029384'
  },
  {
    id: 'THREAT-9937',
    timestamp: '1m ago',
    severity: 'MEDIUM',
    module: 'CommunitySignal',
    title: 'Rogue QR Code Overlays on Merchant Terminals',
    sourceIp: 'N/A (Physical Vector)',
    vector: 'Tampered BharatQR Sticker pointing to spoofed gateway',
    defangedVector: 'hxxps://paytm-merchant-verify[.]online/qr',
    actionTaken: '3-Witness Corroboration Reached · Local Advisory Broadcast',
    mitreCode: 'T1204.001 (Malicious Link via Physical QR)',
    reliability: 'B (Grassroots Corroborated)',
    hash: '128493019283746a81920394857201938471029384710293'
  }
];

export const RealTimeThreatMonitor: React.FC = () => {
  const { playSound, t } = useApp();
  const [events, setEvents] = useState<ThreatEvent[]>(INITIAL_EVENTS);
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [selectedEvent, setSelectedEvent] = useState<ThreatEvent | null>(null);
  const [moduleFilter, setModuleFilter] = useState<string>('ALL');
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');
  
  // Real-time ticking telemetry metrics
  const [packetsPerSec, setPacketsPerSec] = useState<number>(142);
  const [threatsNeutralized, setThreatsNeutralized] = useState<number>(512);
  const [radarDegrees, setRadarDegrees] = useState<number>(0);

  // Rotating radar animation
  useEffect(() => {
    const radarInterval = setInterval(() => {
      setRadarDegrees(prev => (prev + 3) % 360);
    }, 50);
    return () => clearInterval(radarInterval);
  }, []);

  // Live packet stream simulation
  useEffect(() => {
    const packetInterval = setInterval(() => {
      if (isStreaming) {
        setPacketsPerSec(prev => Math.floor(130 + Math.random() * 35));
      }
    }, 1200);
    return () => clearInterval(packetInterval);
  }, [isStreaming]);

  // Stream new threat events automatically
  useEffect(() => {
    if (!isStreaming) return;

    const eventInterval = setInterval(() => {
      const sampleTitles = [
        { title: 'SMS OTP Interception Attempt via Malicious APK', mod: 'ScamShield' as const, sev: 'CRITICAL' as const, vec: 'hxxps://police-echallan-v2[.]apk', mitre: 'T1433' },
        { title: 'Unauthorized EMR Query from Guest Wi-Fi VLAN', mod: 'CyberCare' as const, sev: 'HIGH' as const, vec: '192.168.20.104 -> EMR-CORE:443', mitre: 'T1046' },
        { title: 'Aadhaar Impersonation Notice on Telegram Group', mod: 'IdentityGuard' as const, sev: 'MEDIUM' as const, vec: 'Channel: @sbi_instant_loans_verified', mitre: 'T1585' },
        { title: 'Community Phishing Cluster Reported by 5 Citizens', mod: 'CommunitySignal' as const, sev: 'HIGH' as const, vec: 'hxxps://electricity-bill-pay[.]click', mitre: 'T1566' },
        { title: 'Cross-Module Indicator Correlated to Known APT Trunk', mod: 'CollectiveDefense' as const, sev: 'CRITICAL' as const, vec: 'Trunk: +91-98710-XXXXX [Defanged]', mitre: 'T1589' }
      ];

      const pick = sampleTitles[Math.floor(Math.random() * sampleTitles.length)];
      const newEvent: ThreatEvent = {
        id: `THREAT-${Math.floor(9942 + Math.random() * 900)}`,
        timestamp: 'Just now',
        severity: pick.sev,
        module: pick.mod,
        title: pick.title,
        sourceIp: `103.${Math.floor(100 + Math.random() * 150)}.${Math.floor(10 + Math.random() * 200)}.${Math.floor(1 + Math.random() * 254)}`,
        vector: pick.vec,
        defangedVector: pick.vec.replace('http', 'hxxp').replace('.', '[.]'),
        actionTaken: 'Vector Defanged · Telemetry Logged to Cryptographic Chain',
        mitreCode: `${pick.mitre} (Active Neutralization)`,
        reliability: 'A (Autonomous Sensor Consensus)',
        hash: Array.from({ length: 48 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
      };

      setEvents(prev => [newEvent, ...prev.slice(0, 19)]);
      setThreatsNeutralized(prev => prev + 1);
    }, 4500);

    return () => clearInterval(eventInterval);
  }, [isStreaming]);

  const filteredEvents = events.filter(e => {
    if (moduleFilter !== 'ALL' && e.module !== moduleFilter) return false;
    if (severityFilter !== 'ALL' && e.severity !== severityFilter) return false;
    return true;
  });

  const getSeverityBadge = (sev: ThreatEvent['severity']) => {
    switch (sev) {
      case 'CRITICAL':
        return 'bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse';
      case 'HIGH':
        return 'bg-amber-500/20 text-amber-300 border border-amber-500/40';
      case 'MEDIUM':
        return 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40';
      default:
        return 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40';
    }
  };

  const handleManualInject = () => {
    playSound('alert');
    const newEvent: ThreatEvent = {
      id: `THREAT-${Math.floor(9990 + Math.random() * 100)}`,
      timestamp: 'Just now',
      severity: 'CRITICAL',
      module: 'ScamShield',
      title: 'Manual Telemetry Injection: Rogue UPI Gateway Trap',
      sourceIp: '185.220.101.42',
      vector: 'http://bharat-pay-qr-claim.top/refund',
      defangedVector: 'hxxps://bharat-pay-qr-claim[.]top/refund',
      actionTaken: 'Gateway Intercepted · PII Masked · Helpline 1930 Notice Prepared',
      mitreCode: 'T1566.002 (Web-Based Deception)',
      reliability: 'A (Manual Test Vector)',
      hash: Array.from({ length: 48 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
    };
    setEvents(prev => [newEvent, ...prev]);
    setThreatsNeutralized(prev => prev + 1);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/90 shadow-2xl p-4 sm:p-6 space-y-6">
      
      {/* Top Header & Live Status */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Radio className="h-5 w-5 animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                {t('monitor.title')}
              </h3>
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider ${
                isStreaming ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              }`}>
                {isStreaming ? t('monitor.live_status') : t('monitor.paused_status')}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {t('monitor.subtitle')}
            </p>
          </div>
        </div>

        {/* Live Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => {
              playSound('click');
              setIsStreaming(!isStreaming);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              isStreaming 
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30' 
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
            }`}
          >
            {isStreaming ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isStreaming ? t('monitor.pause_stream') : t('monitor.resume_stream')}</span>
          </button>

          <button
            onClick={handleManualInject}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 text-xs font-semibold transition-all cursor-pointer"
            title="Inject real-time test event into telemetry stream"
          >
            <Zap className="h-3.5 w-3.5 text-cyan-400" />
            <span>{t('tactical.sim_attack_btn')}</span>
          </button>
        </div>
      </div>

      {/* Live Metrics Grid with Cyber Radar */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {/* Packet Velocity */}
        <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400">{t('monitor.packets_sec')}</div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-cyan-400 mt-0.5">{packetsPerSec}</div>
            <div className="text-[10px] text-emerald-400 font-mono mt-0.5 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span>100% In-Spec</span>
            </div>
          </div>
          <Activity className="h-6 w-6 text-cyan-500/40" />
        </div>

        {/* Threats Neutralized */}
        <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400">{t('monitor.threats_blocked')}</div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-rose-400 mt-0.5">{threatsNeutralized}</div>
            <div className="text-[10px] text-slate-500 font-mono mt-0.5">Real-time ledger</div>
          </div>
          <ShieldAlert className="h-6 w-6 text-rose-500/40" />
        </div>

        {/* Defanged IOCs */}
        <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400">{t('monitor.defanged_ioc')}</div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-400 mt-0.5">1,842</div>
            <div className="text-[10px] text-slate-500 font-mono mt-0.5">PII Sanitized</div>
          </div>
          <ShieldCheck className="h-6 w-6 text-emerald-500/40" />
        </div>

        {/* Honeypot Nodes */}
        <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400">{t('monitor.active_sensors')}</div>
            <div className="text-xl sm:text-2xl font-bold font-mono text-indigo-400 mt-0.5">24 / 24</div>
            <div className="text-[10px] text-slate-500 font-mono mt-0.5">National Cluster</div>
          </div>
          <Cpu className="h-6 w-6 text-indigo-500/40" />
        </div>

        {/* Mini Radar Visual */}
        <div className="col-span-2 lg:col-span-1 p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
          <div className="relative h-14 w-14 shrink-0 rounded-full border border-cyan-500/40 bg-slate-950 flex items-center justify-center overflow-hidden">
            <div 
              className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 via-transparent to-transparent origin-center pointer-events-none"
              style={{ transform: `rotate(${radarDegrees}deg)` }}
            />
            <div className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping"></div>
            <div className="absolute inset-0 border border-cyan-500/20 rounded-full scale-50"></div>
          </div>
          <div className="overflow-hidden">
            <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold">CYBER RADAR</div>
            <div className="text-[10px] text-slate-400 truncate">Sectors Armed</div>
            <div className="text-[9px] text-emerald-400 font-mono truncate">Sweep: 360° Zero-Trust</div>
          </div>
        </div>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
            <Filter className="h-3 w-3" />
            <span>Filter Module:</span>
          </span>
          {['ALL', 'ScamShield', 'CyberCare', 'IdentityGuard', 'CommunitySignal', 'CollectiveDefense'].map((mod) => (
            <button
              key={mod}
              onClick={() => {
                playSound('click');
                setModuleFilter(mod);
              }}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                moduleFilter === mod 
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold' 
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {mod}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-slate-400">Severity:</span>
          {['ALL', 'CRITICAL', 'HIGH'].map((sev) => (
            <button
              key={sev}
              onClick={() => {
                playSound('click');
                setSeverityFilter(sev);
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors ${
                severityFilter === sev 
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 font-bold' 
                  : 'bg-slate-900 text-slate-400 border border-slate-800'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Live Stream Table / Terminal Feed */}
      <div className="rounded-xl border border-slate-800/80 bg-slate-950 overflow-hidden">
        <div className="px-4 py-2 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-cyan-400" />
            <span>LIVE INTERCEPTED CYBER THREAT CONSOLE</span>
          </div>
          <span>Showing {filteredEvents.length} events · Buffer: 20</span>
        </div>

        <div className="divide-y divide-slate-900 max-h-96 overflow-y-auto">
          {filteredEvents.map((e) => (
            <div 
              key={e.id}
              onClick={() => {
                playSound('scan');
                setSelectedEvent(e);
              }}
              className="p-3 sm:p-4 hover:bg-slate-900/60 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${getSeverityBadge(e.severity)}`}>
                    {e.severity}
                  </span>
                  <span className="text-xs font-mono font-bold text-cyan-400">
                    {e.id}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    [{e.module}]
                  </span>
                  <span className="text-[11px] text-slate-500">
                    · {e.timestamp}
                  </span>
                </div>

                <div className="text-sm font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                  {e.title}
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
                  <span>Defanged: <span className="text-emerald-400">{e.defangedVector}</span></span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300">
                  {e.mitreCode.split(' ')[0]}
                </span>
                <button
                  className="px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 border border-cyan-500/30 text-xs font-medium transition-colors flex items-center gap-1"
                >
                  <Eye className="h-3 w-3" />
                  <span>Inspect</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Threat Event Inspection Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl p-6 space-y-5 text-slate-100">
            
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${getSeverityBadge(selectedEvent.severity)}`}>
                    {selectedEvent.severity}
                  </span>
                  <span className="text-xs font-mono text-cyan-400 font-bold">{selectedEvent.id}</span>
                  <span className="text-xs text-slate-400 font-mono">[{selectedEvent.module}]</span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  {selectedEvent.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1">
                <div className="text-slate-400">Active Defanged Vector (Safe to Display):</div>
                <div className="text-emerald-400 font-bold break-all">{selectedEvent.defangedVector}</div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-slate-400">Source Observable:</div>
                  <div className="text-white font-semibold mt-0.5">{selectedEvent.sourceIp}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-slate-400">MITRE ATT&CK Mapping:</div>
                  <div className="text-cyan-400 font-semibold mt-0.5">{selectedEvent.mitreCode}</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-slate-400">Automated Defense Action:</div>
                <div className="text-slate-200">{selectedEvent.actionTaken}</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-slate-400">Cryptographic Verification Hash (SHA-256):</div>
                <div className="text-slate-400 text-[10px] break-all">{selectedEvent.hash}</div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t border-slate-800">
              <button
                onClick={() => setSelectedEvent(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
              >
                Dismiss
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
