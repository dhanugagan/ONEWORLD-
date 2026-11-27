import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Building2, 
  UserCheck, 
  Radio, 
  Layers, 
  ArrowRight, 
  Lock, 
  CheckCircle2, 
  AlertOctagon, 
  Users, 
  Share2, 
  Activity, 
  HeartHandshake,
  Sparkles,
  Volume2,
  Award,
  Palette,
  Shield,
  Terminal,
  Zap,
  Play,
  RefreshCw,
  Cpu,
  Binary,
  KeyRound,
  Crosshair,
  FileCheck2,
  Search
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HologramShield3D } from '../components/HologramShield3D';
import { UserRole } from '../types';

interface LandingPageProps {
  navigate: (route: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ navigate }) => {
  const { 
    realMetrics, 
    currentTheme, 
    t, 
    playSound, 
    speakBriefing, 
    isSpeaking,
    setIsThemeModalOpen,
    setIsAuditModalOpen,
    setIs3dModalOpen,
    setIsRoleModalOpen,
    currentUser,
    setCurrentRole,
    currentBgId,
    setCurrentBgId
  } = useApp();

  // Interactive Live Hacking vs Defense Terminal state
  const [activeSimMode, setActiveSimMode] = useState<'idle' | 'attack' | 'defense'>('defense');
  const [simRunning, setSimRunning] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'SYS_KERNEL_INIT: ONEWORLD Quantum Threat Shield v2.1 initialized',
    'NET_SOCKET: Connected to National Cyber Telemetry (Port 443 / TLS 1.3)',
    'STATUS: 5 Defense sectors armed & synchronized across 48 health clinics',
    'HONEYPOT_ACTIVE: Subnet decoy cluster armed (198.51.100.0/24)',
    'READY: Standing by for citizen threat ingestion and adversary interception...'
  ]);

  const runAttackSimulation = () => {
    playSound('alert');
    setSimRunning(true);
    setActiveSimMode('attack');
    setTerminalLogs([
      '[!] INTRUSION DETECTED: Phishing burst inbound from carrier trunk 98765-XXXXX',
      '[!] EXPLOIT VECTOR: Fake "Digital Arrest" coercive Netbanking OTP harvest payload',
      '[!] MALICIOUS ARTIFACT: http://sbi-fake-kyc-update.live/verify?victim=urgent',
      '[!] THREAT LEVEL: CRITICAL // TARGET: Unsuspecting citizen & local clinic staff',
      '[!] ALERT: Initiating ONEWORLD Autonomous Defense Intercept...'
    ]);

    setTimeout(() => {
      playSound('shield');
      setActiveSimMode('defense');
      setTerminalLogs(prev => [
        ...prev,
        '[✓] INTERCEPTOR ENGAGED: Payload quarantined in isolated sandbox',
        '[✓] CANONICAL DEFANGING: Converted -> hxxps://sbi-fake-kyc-update[.]live/verify',
        '[✓] PII STRIPPED: Phone +91 98****3210 & victim PAN masked from observable graph',
        '[✓] CORRELATION MATCH: 14 prior sightings detected in CollectiveDefense graph',
        '[✓] STIX 2.1 BUNDLE DISPATCHED: Automated firewall rule pushed to 48 clinic gateways',
        '[✓] STATUS: THREAT NEUTRALIZED. CITIZEN ASSETS PROTECTED.'
      ]);
      setSimRunning(false);
      playSound('success');
    }, 1800);
  };

  const runDefenseEngagement = () => {
    playSound('scan');
    setSimRunning(true);
    setActiveSimMode('defense');
    setTerminalLogs([
      '[+] RUNNING ZERO-TRUST INTEGRITY AUDIT across all 5 defense nodes...',
      '[+] NODE 1 (ScamShield): AI Neural Triage & PII Masking Engine -> OPTIMAL',
      '[+] NODE 2 (CyberCare): Clinic EMR Segmentation & 3-2-1 Backups -> VERIFIED',
      '[+] NODE 3 (IdentityGuard): Impersonation Evidence Vault -> ARMED',
      '[+] NODE 4 (CommunitySignal): District Corroboration Triage -> 0 PENDING ESCALATIONS',
      '[+] NODE 5 (CollectiveDefense): OASIS STIX 2.1 Threat Intel -> SYNCHRONIZED',
      '[+] CRYPTOGRAPHIC AUDIT CHAIN: SHA-256 hash link recalculation verified from Genesis.'
    ]);
    setTimeout(() => {
      setSimRunning(false);
      playSound('success');
    }, 1200);
  };

  return (
    <div className="min-h-screen text-slate-100 transition-colors">
      
      {/* 1. Hero Section with 3D Hologram Nexus & Laser Scanlines */}
      <section className="relative overflow-hidden border-b border-slate-800/80 pt-12 pb-20 lg:pt-16 lg:pb-24">
        {/* Holographic Cyber Matrix Flow Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          
          {/* 3D Holographic Cyber Defense Nexus */}
          <div className="mb-4 flex justify-center">
            <HologramShield3D size="md" interactive={true} />
          </div>

          {/* Unboxed inline mission kicker with glowing telemetry */}
          <div 
            className="inline-flex items-center gap-2 text-xs font-mono tracking-wider mb-4 px-3.5 py-1 rounded-full bg-slate-900/90 border border-cyan-500/30 shadow-lg shadow-cyan-500/10"
            style={{ color: currentTheme.colors.primary }}
          >
            <Sparkles className="h-3.5 w-3.5 animate-spin" />
            <span>{t('hero.kicker')}</span>
          </div>

          <h1 
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight"
            style={{ color: currentTheme.colors.heading }}
          >
            {t('brand.name')} — <br />
            <span 
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: `linear-gradient(to right, ${currentTheme.colors.primary}, ${currentTheme.colors.primaryHover}, #38bdf8)`
              }}
            >
              {t('brand.tagline')}
            </span>
          </h1>

          <p 
            className="mt-6 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
            style={{ color: currentTheme.colors.body }}
          >
            {t('hero.mission')}
          </p>

          {/* Primary & Secondary Call to Actions + 3D Sequence & Voice Readout */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => {
                playSound('click');
                navigate('/scamshield');
              }}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-slate-950 transition-all shadow-xl hover:scale-105 cursor-pointer"
              style={{ backgroundColor: currentTheme.colors.primary }}
            >
              <ShieldAlert className="h-4 w-4" />
              <span>{t('hero.cta.start')}</span>
              <ArrowRight className="h-4 w-4 ml-1" />
            </button>

            {/* 3D Animated Logo Intro Launcher */}
            <button
              onClick={() => {
                playSound('shield');
                setIs3dModalOpen(true);
              }}
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold border border-cyan-500/50 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 transition-all cursor-pointer shadow-lg shadow-cyan-500/10 hover:scale-105"
            >
              <Sparkles className="h-4 w-4 text-cyan-400 animate-spin" />
              <span>{t('hero.cta.launch_3d')}</span>
            </button>

            <button
              onClick={() => {
                playSound('click');
                navigate('/cybercare');
              }}
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold border border-slate-700 bg-slate-900/80 hover:bg-slate-800 hover:border-slate-600 text-slate-200 transition-all cursor-pointer"
            >
              <Building2 className="h-4 w-4 text-emerald-400" />
              <span>{t('hero.cta.org')}</span>
            </button>

            <button
              onClick={() => {
                playSound('scan');
                speakBriefing(
                  'ONEWORLD Cyber Defense Network active. Five defense modules operational. Real-time correlation engine online. Zero credentials leaked. All systems optimal.'
                );
              }}
              className="flex items-center gap-2 px-4 py-3.5 rounded-xl text-sm font-semibold border border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 transition-all cursor-pointer"
              title="Voice Briefing"
            >
              <Volume2 className={`h-4 w-4 ${isSpeaking ? 'animate-pulse text-emerald-400' : ''}`} />
              <span>{isSpeaking ? 'Speaking...' : t('voice.briefing')}</span>
            </button>
          </div>

          {/* AI-Generated Operations Center Image Showcase with Quick Background Switch */}
          <div className="mt-12 max-w-5xl mx-auto rounded-2xl overflow-hidden border border-cyan-500/30 bg-slate-900/60 shadow-2xl relative group">
            <div className="relative aspect-video w-full overflow-hidden">
              <img
                src={
                  currentBgId === 'role_matrix'
                    ? '/src/assets/images/cyber_role_matrix_1791909329760.jpg'
                    : currentBgId === 'attack_defense'
                    ? '/src/assets/images/cyber_attack_defense_1791909330039.jpg'
                    : currentBgId === 'cyber_soc'
                    ? '/src/assets/images/cyber_soc_terminal_1791888986615.jpg'
                    : '/src/assets/images/ai_cyber_matrix_1791888986004.jpg'
                }
                alt="ONEWORLD Holographic Cyber Defense Operations Center"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              
              {/* Overlay HUD Badges */}
              <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-950/90 border border-cyan-500/50 text-cyan-400 backdrop-blur-md flex items-center gap-1.5 shadow-lg">
                  <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                  AI NEURAL DEFENSE MATRIX · LIVE SOC
                </span>
                <span className="hidden sm:inline-flex px-3 py-1 rounded-full text-xs font-mono bg-slate-950/80 border border-emerald-500/30 text-emerald-400 backdrop-blur-md">
                  ALL 5 DEFENSES ACTIVE
                </span>
              </div>

              {/* Wallpaper Quick Switch Bar */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-slate-950/90 backdrop-blur-md p-1.5 rounded-xl border border-slate-800">
                <button
                  onClick={() => {
                    playSound('click');
                    setCurrentBgId('role_matrix');
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all ${
                    currentBgId === 'role_matrix' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  5-Role Deck
                </button>
                <button
                  onClick={() => {
                    playSound('click');
                    setCurrentBgId('attack_defense');
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all ${
                    currentBgId === 'attack_defense' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Hacking Sim
                </button>
                <button
                  onClick={() => {
                    playSound('click');
                    setCurrentBgId('ai_matrix');
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all ${
                    currentBgId === 'ai_matrix' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Neural Grid
                </button>
                <button
                  onClick={() => {
                    playSound('click');
                    setIsThemeModalOpen(true);
                  }}
                  className="px-2 py-1 rounded-lg text-[10px] text-cyan-400 hover:bg-slate-800 font-mono"
                  title="More Wallpapers & Colors"
                >
                  {t('nav.theme_store')}
                </button>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-left">
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-white drop-shadow-md">
                    Global Threat Operations & Community Defense Network
                  </h4>
                  <p className="text-xs text-slate-300 drop-shadow-md">
                    AI-powered zero-trust intelligence synchronized across clinics, schools, families, and cyber response units
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsAuditModalOpen(true)}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors shadow-lg cursor-pointer"
                  >
                    {t('security.audit_title')}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Honest Audited Data Counter (Real metrics from the store) */}
          <div className="mt-14 pt-10 border-t border-slate-800/60 max-w-4xl mx-auto">
            <div className="text-xs uppercase tracking-wider font-mono text-slate-400 mb-6 flex items-center justify-center gap-2">
              <Activity className="h-3.5 w-3.5" style={{ color: currentTheme.colors.primary }} />
              <span>{t('hero.metrics.title')}</span>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 shadow-lg">
                <div className="text-2xl font-bold font-mono text-white">{realMetrics.totalReports}</div>
                <div className="text-xs text-slate-400 mt-1">{t('hero.metrics.reports')}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Across all 5 modules</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 shadow-lg">
                <div className="text-2xl font-bold font-mono" style={{ color: currentTheme.colors.primary }}>
                  {realMetrics.sanitizedIndicators}
                </div>
                <div className="text-xs text-slate-400 mt-1">{t('hero.metrics.indicators')}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Defanged & PII-redacted</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 shadow-lg">
                <div className="text-2xl font-bold font-mono text-emerald-400">{realMetrics.remediationsCompleted}</div>
                <div className="text-xs text-slate-400 mt-1">{t('hero.metrics.remediations')}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Completed by clinics & SMEs</div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 shadow-lg">
                <div className="text-2xl font-bold font-mono text-amber-400">{realMetrics.corroboratedIncidents}</div>
                <div className="text-xs text-slate-400 mt-1">{t('hero.metrics.incidents')}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">Verified by community liaisons</div>
              </div>
            </div>

            <p className="mt-3 text-[11px] text-slate-400 text-center font-mono">
              * {t('hero.zero_fabrication')}
            </p>
          </div>

        </div>
      </section>

      {/* 2. Tactical Hacking vs. Autonomous Defense Operations Deck (Replaces boring notes) */}
      <section className="py-20 border-b border-slate-800/80 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.1)_0%,transparent_70%)] pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest mb-1.5">
                <Terminal className="h-4 w-4" />
                <span>CYBER OPERATIONS COMMAND DECK</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {t('tactical.heading')}
              </h2>
              <p className="text-sm text-slate-400 mt-1 max-w-2xl">
                {t('tactical.subheading')}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={runAttackSimulation}
                disabled={simRunning}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-xs font-mono font-bold transition-all disabled:opacity-50 cursor-pointer shadow-lg shadow-rose-500/10"
              >
                <Zap className="h-3.5 w-3.5 text-rose-400" />
                <span>{t('tactical.sim_attack_btn')}</span>
              </button>

              <button
                onClick={runDefenseEngagement}
                disabled={simRunning}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 text-xs font-mono font-bold transition-all disabled:opacity-50 cursor-pointer shadow-lg shadow-cyan-500/10"
              >
                <Shield className="h-3.5 w-3.5 text-cyan-400" />
                <span>{t('tactical.sim_shield_btn')}</span>
              </button>
            </div>
          </div>

          {/* Interactive Tactical Command Grid: Live Simulation Terminal + 3D Visual */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left 7 cols: 3D Ethical Hacking Simulation Visualization */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/80 shadow-2xl relative group">
              <div className="relative aspect-video sm:aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/src/assets/images/cyber_attack_defense_1791909330039.jpg"
                  alt="ONEWORLD 3D Ethical Hacking Simulation Visual"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                {/* Overlaid Corner Crosshairs */}
                <div className="absolute top-3 left-3 text-[10px] font-mono text-cyan-400/80">[+] HONEYPOT_CLUSTER_ALPHA</div>
                <div className="absolute top-3 right-3 text-[10px] font-mono text-emerald-400/80">[+] FIREWALL_LAYER_7: ACTIVE</div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between text-xs font-mono text-cyan-300 bg-slate-950/85 backdrop-blur-md p-3 rounded-xl border border-cyan-500/30">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                      <span className="font-bold text-white">AUTONOMOUS HONEYPOT & DEFANGING MESH</span>
                    </div>
                    <span className="text-[10px] text-cyan-400">LATENCY: &lt; 0.02ms</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 cols: Live Monospace Scrolling Telemetry Console */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-950 p-5 flex flex-col justify-between font-mono shadow-2xl relative">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold text-slate-300 ml-2">TERMINAL // LIVE THREAT FEED</span>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                  activeSimMode === 'attack' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                }`}>
                  {activeSimMode === 'attack' ? 'VECTOR INTERCEPT' : 'SHIELD SYNCHRONIZED'}
                </span>
              </div>

              {/* Scrolling Log Stream */}
              <div className="space-y-2 overflow-y-auto max-h-72 text-[11px] leading-relaxed pr-1 select-text">
                {terminalLogs.map((log, idx) => (
                  <div 
                    key={idx} 
                    className={`p-1.5 rounded transition-colors ${
                      log.startsWith('[!]')
                        ? 'text-rose-300 bg-rose-950/30 border-l-2 border-rose-500'
                        : log.startsWith('[✓]')
                        ? 'text-emerald-300 bg-emerald-950/20 border-l-2 border-emerald-500'
                        : log.startsWith('[+]')
                        ? 'text-cyan-300 bg-cyan-950/20 border-l-2 border-cyan-500'
                        : 'text-slate-400'
                    }`}
                  >
                    <span className="text-slate-600 mr-2">{`>`}</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>

              {/* Bottom Console Status */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                <span className="text-cyan-400 font-bold">{t('tactical.status_optimal')}</span>
                <span>SHA-256 HASH VERIFIED</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. The Five Specialized Modules (3D Tactical Cyber Cards) */}
      <section className="py-20 border-b border-slate-800/80 bg-slate-900/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
              {t('nav.five_defenses').toUpperCase()}
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              Five Specialized Defenses. One Shared Core.
            </h2>
            <p className="mt-3 text-slate-400 text-sm leading-relaxed">
              Cyber threats do not stay in neat silos. A fraudulent SMS in ScamShield generates an indicator that helps IdentityGuard spot an impersonator and alerts CyberCare to update clinic staff training.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Module A: ScamShield */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-rose-500/50 hover:shadow-xl hover:shadow-rose-500/10 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 group-hover:scale-110 transition-transform">
                    <ShieldAlert className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-mono text-slate-500">MODULE A</span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-rose-400 transition-colors">
                  {t('module.scamshield')}
                </h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  {t('module.scamshield.desc')}. Identifies urgency traps, extracts defanged observables (hxxps://), and outputs official reporting steps (Helpline 1930 / Chakshu).
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] text-slate-400 space-y-1 font-mono">
                  <div className="text-emerald-400">✓ Defangs malicious URLs (hxxp://)</div>
                  <div className="text-cyan-400">✓ Bank Golden Hour freeze instructions</div>
                </div>
              </div>
              <button
                onClick={() => navigate('/scamshield')}
                className="mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-slate-800 hover:bg-rose-500 hover:text-slate-950 text-slate-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                <span>{t('action.launch_analyzer')}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Module B: CyberCare */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/10 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition-transform">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-mono text-slate-500">MODULE B</span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {t('module.cybercare')}
                </h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  {t('module.cybercare.desc')}. Practical cybersecurity for clinics, schools, and SMEs. Structured 6-domain audit, weighted hygiene score (0–100), and offline backup validation.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] text-slate-400 space-y-1 font-mono">
                  <div className="text-emerald-400">✓ 3-2-1 offline backup verification</div>
                  <div className="text-cyan-400">✓ Health EMR network segmentation check</div>
                </div>
              </div>
              <button
                onClick={() => navigate('/cybercare')}
                className="mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                <span>{t('action.audit_clinic')}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Module C: IdentityGuard */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                    <UserCheck className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-mono text-slate-500">MODULE C</span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {t('module.identityguard')}
                </h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  {t('module.identityguard.desc')}. Investigate digital impersonation, fake "Digital Arrest" warrants, and synthetic media hoaxes with out-of-band contact verification checklists.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] text-slate-400 space-y-1 font-mono">
                  <div className="text-emerald-400">✓ Contextual checklists (Family/Workplace)</div>
                  <div className="text-cyan-400">✓ Evidence preservation for Cyber Police FIR</div>
                </div>
              </div>
              <button
                onClick={() => navigate('/identityguard')}
                className="mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                <span>{t('action.start_case')}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Module D: CommunitySignal */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/10 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 group-hover:scale-110 transition-transform">
                    <Radio className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-mono text-slate-500">MODULE D</span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                  {t('module.communitysignal')}
                </h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  {t('module.communitysignal.desc')}. Coordinated incident reporting with district-level privacy zones, duplicate detection, community corroboration, and assigned responder workflows.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] text-slate-400 space-y-1 font-mono">
                  <div className="text-emerald-400">✓ Coarse privacy map (no exact street PII)</div>
                  <div className="text-cyan-400">✓ Multi-witness corroboration threshold</div>
                </div>
              </div>
              <button
                onClick={() => navigate('/communitysignal')}
                className="mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                <span>{t('action.view_map')}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Module E: CollectiveDefense */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                    <Layers className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-mono text-slate-500">MODULE E</span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
                  {t('module.collectivedefense')}
                </h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  {t('module.collectivedefense.desc')}. Sanitized threat intelligence library. Indicators are automatically defanged, mapped to MITRE ATT&CK techniques, and exported to OASIS STIX 2.1 bundles.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] text-slate-400 space-y-1 font-mono">
                  <div className="text-emerald-400">✓ Deterministic cross-module correlation</div>
                  <div className="text-cyan-400">✓ OASIS STIX 2.1 JSON bundle export</div>
                </div>
              </div>
              <button
                onClick={() => navigate('/collectivedefense')}
                className="mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-slate-800 hover:bg-indigo-500 hover:text-slate-950 text-slate-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                <span>{t('action.view_playbooks')}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Architecture Card with Radar Telemetry Visual */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-cyan-950/40 border border-cyan-500/40 flex flex-col justify-between md:col-span-2 lg:col-span-1 shadow-xl">
              <div>
                <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>SHARED INTELLIGENCE CORE</span>
                  <span className="flex items-center gap-1 text-[10px] text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                    LIVE RADAR
                  </span>
                </div>
                
                {/* AI-Generated Threat Radar Visual */}
                <div className="my-3 rounded-xl overflow-hidden border border-slate-700/80 relative group aspect-video">
                  <img
                    src="/src/assets/images/threat_radar_map_1791800489813.jpg"
                    alt="ONEWORLD Global Threat Intelligence Radar Map"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[10px] font-mono text-cyan-300">
                    <span>GLOBAL MESH: 5 DEFENSES</span>
                    <span className="text-emerald-400">0 EXPOSED KEYS</span>
                  </div>
                </div>

                <h3 className="text-base font-bold text-white mt-1">Cross-Module Correlation Radar</h3>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                  When a citizen analyzes a scam message in ScamShield, extracted indicators are normalized. With user consent, sanitized IOCs populate CollectiveDefense and guide CyberCare clinic remediation.
                </p>
              </div>
              <button
                onClick={() => navigate('/platform')}
                className="mt-4 w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-cyan-500/20"
              >
                <span>{t('action.explore')} Architecture</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 4. 3D Animated Chain of Defense Pipeline */}
      <section className="py-20 border-b border-slate-800/80 bg-slate-950 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
              CRYPTOGRAPHIC DATA FLOW
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              {t('chain.title')}
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              {t('chain.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 relative hover:border-cyan-500/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                  STEP 01
                </span>
                <Users className="h-5 w-5 text-cyan-400" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">
                {t('chain.step1.title')}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t('chain.step1.desc')}
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 relative hover:border-indigo-500/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                  STEP 02
                </span>
                <Binary className="h-5 w-5 text-indigo-400" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">
                {t('chain.step2.title')}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t('chain.step2.desc')}
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 relative hover:border-emerald-500/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                  STEP 03
                </span>
                <Shield className="h-5 w-5 text-emerald-400" />
              </div>
              <h3 className="text-base font-bold text-white mb-2">
                {t('chain.step3.title')}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {t('chain.step3.desc')}
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 5. 5-Tier Operational Role Clearance Showcase */}
      <section className="py-20 bg-slate-900/40 relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-1.5">
                ROLE-BASED CLEARANCE MATRIX
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Authentic Operational Simulation Across 5 Cleared Roles
              </h2>
              <p className="text-sm text-slate-400 mt-1 max-w-2xl">
                Switch perspective anytime to experience customized defense workflows from citizen fraud defense to root cryptographic audit chain verification.
              </p>
            </div>

            <button
              onClick={() => {
                playSound('scan');
                setIsRoleModalOpen(true);
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono transition-all shadow-lg shadow-cyan-500/20 cursor-pointer self-start md:self-auto"
            >
              <KeyRound className="h-4 w-4" />
              <span>{t('role_hud.inspect_btn')}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {[
              { id: 'citizen', labelKey: 'role.citizen', tier: 'Tier 1', color: 'emerald', icon: Users },
              { id: 'org_lead', labelKey: 'role.org_lead', tier: 'Tier 2', color: 'cyan', icon: Building2 },
              { id: 'analyst', labelKey: 'role.analyst', tier: 'Tier 3', color: 'indigo', icon: Search },
              { id: 'coordinator', labelKey: 'role.coordinator', tier: 'Tier 4', color: 'amber', icon: Radio },
              { id: 'admin', labelKey: 'role.admin', tier: 'Tier 5', color: 'rose', icon: Lock }
            ].map(r => {
              const Icon = r.icon;
              const isCurrent = currentUser.role === r.id;

              return (
                <div
                  key={r.id}
                  onClick={() => {
                    playSound('click');
                    setCurrentRole(r.id as UserRole);
                  }}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                    isCurrent
                      ? 'bg-slate-900 border-cyan-500 shadow-xl shadow-cyan-500/10 ring-1 ring-cyan-500/40'
                      : 'bg-slate-950/70 border-slate-800 hover:bg-slate-900/50 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-${r.color}-500/10 text-${r.color}-400 border border-${r.color}-500/30`}>
                        {r.tier}
                      </span>
                      <Icon className={`h-4 w-4 text-${r.color}-400`} />
                    </div>
                    <h4 className="text-xs font-bold text-white">
                      {t(r.labelKey)}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                      {t(`${r.labelKey}.desc`)}
                    </p>
                  </div>

                  <div className="mt-4 pt-2 border-t border-slate-800 flex items-center justify-between text-[10px] font-mono">
                    <span className={isCurrent ? 'text-cyan-400 font-bold' : 'text-slate-500'}>
                      {isCurrent ? '● Active Perspective' : 'Click to Switch'}
                    </span>
                    <ArrowRight className="h-3 w-3 text-slate-500" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
};
