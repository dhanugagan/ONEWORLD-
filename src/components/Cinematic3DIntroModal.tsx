import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Sparkles, 
  Play, 
  RotateCcw, 
  X, 
  Volume2, 
  VolumeX, 
  Cpu, 
  Lock, 
  Activity, 
  Terminal,
  Zap,
  CheckCircle2,
  Layers
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Cinematic3DIntroModal: React.FC = () => {
  const { 
    is3dModalOpen, 
    setIs3dModalOpen, 
    currentTheme, 
    playSound, 
    soundEnabled, 
    toggleSound,
    speakBriefing, 
    isSpeaking,
    t 
  } = useApp();

  const [stage, setStage] = useState<'locked' | 'opening' | 'open'>('locked');
  const [telemetryLines, setTelemetryLines] = useState<string[]>([]);

  useEffect(() => {
    if (!is3dModalOpen) {
      setStage('locked');
      setTelemetryLines([]);
      return;
    }

    // Start 3D sequence
    playSound('shield');
    setTelemetryLines(['[INIT] Quantum Defense Nexus Bootstrapping...']);

    const timer1 = setTimeout(() => {
      setStage('opening');
      playSound('scan');
      setTelemetryLines(prev => [
        ...prev,
        '[AUTH] Zero-Trust Perimeter Verified: 100% Integrity',
        '[CORE] Unfolding 3D Armored Defense Petals...',
      ]);
    }, 600);

    const timer2 = setTimeout(() => {
      setStage('open');
      playSound('success');
      setTelemetryLines(prev => [
        ...prev,
        '[SYNC] Cross-Module Threat Correlation Online',
        '[READY] ONEWORLD AI Cyber Defense Matrix Active.'
      ]);
      speakBriefing('ONEWORLD Cyber Defense Network active. 3D Neural Matrix online. All systems optimal.');
    }, 1800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [is3dModalOpen]);

  if (!is3dModalOpen) return null;

  const handleReplay = () => {
    setStage('locked');
    setTelemetryLines(['[INIT] Re-energizing 3D Holographic Core...']);
    playSound('shield');

    setTimeout(() => {
      setStage('opening');
      playSound('scan');
      setTelemetryLines(prev => [
        ...prev,
        '[CORE] Unfolding 3D Armored Plates...',
      ]);
    }, 500);

    setTimeout(() => {
      setStage('open');
      playSound('success');
      setTelemetryLines(prev => [
        ...prev,
        '[READY] 3D Neural Shield Fully Deployed.'
      ]);
    }, 1600);
  };

  const handleClose = () => {
    playSound('click');
    setIs3dModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeIn select-none">
      <div 
        className="w-full max-w-4xl rounded-3xl bg-slate-950/95 border shadow-2xl overflow-hidden flex flex-col relative animate-scaleIn"
        style={{ 
          borderColor: currentTheme.colors.primary,
          boxShadow: `0 0 60px ${currentTheme.colors.glow}` 
        }}
      >
        {/* Subtle Cyber Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-25 pointer-events-none" />

        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/80 bg-slate-900/60 relative z-10">
          <div className="flex items-center gap-3">
            <div 
              className="p-2 rounded-xl"
              style={{ backgroundColor: `${currentTheme.colors.primary}20`, color: currentTheme.colors.primary }}
            >
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold tracking-widest uppercase text-cyan-400">
                  AI INNOVATION 3D SEQUENCE
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  SEC-LEVEL 5
                </span>
              </div>
              <h2 className="text-sm font-bold text-white">
                ONEWORLD Holographic 3D Logo Deployment
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleSound}
              className="p-2 rounded-lg text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 transition-colors cursor-pointer"
              title={soundEnabled ? 'Mute Audio FX' : 'Enable Audio FX'}
            >
              {soundEnabled ? <Volume2 className="h-4 w-4 text-cyan-400" /> : <VolumeX className="h-4 w-4" />}
            </button>
            <button
              onClick={handleClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* 3D Visual Stage */}
        <div className="relative py-12 px-6 sm:px-12 flex flex-col items-center justify-center min-h-[380px] overflow-hidden">
          
          {/* Radial Ambient Glow */}
          <div 
            className="absolute h-96 w-96 rounded-full blur-3xl opacity-30 pointer-events-none transition-all duration-1000"
            style={{ 
              backgroundColor: currentTheme.colors.primary,
              transform: stage === 'open' ? 'scale(1.4)' : 'scale(0.8)'
            }}
          />

          {/* 3D Perspective Canvas Container */}
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center [perspective:1200px]">
            
            {/* Outer Orbit Gyro Ring */}
            <div 
              className={`absolute inset-0 rounded-full border border-dashed transition-all duration-1000 ${
                stage !== 'locked' ? 'animate-spin duration-[14s] opacity-60' : 'opacity-20'
              }`}
              style={{ borderColor: currentTheme.colors.primary }}
            />

            {/* Inner Reverse Gyro Ring */}
            <div 
              className={`absolute inset-8 rounded-full border transition-all duration-1000 ${
                stage !== 'locked' ? 'animate-spin duration-[9s] [animation-direction:reverse] opacity-50' : 'opacity-10'
              }`}
              style={{ borderColor: currentTheme.colors.heading }}
            />

            {/* 3D Shield Box with 6 Animated Flaps / Petals */}
            <div 
              className="relative w-40 h-40 flex items-center justify-center transition-all duration-1000 [transform-style:preserve-3d]"
              style={{
                transform: stage === 'locked' 
                  ? 'rotateX(15deg) rotateY(0deg) scale(0.9)'
                  : stage === 'opening'
                  ? 'rotateX(25deg) rotateY(180deg) scale(1.1)'
                  : 'rotateX(15deg) rotateY(360deg) scale(1.15)'
              }}
            >
              {/* Petal 1: Top Plate */}
              <div 
                className="absolute inset-x-2 -top-10 h-12 rounded-t-xl border backdrop-blur-md transition-all duration-1000 flex items-center justify-center shadow-lg"
                style={{
                  backgroundColor: `${currentTheme.colors.cardBg}cc`,
                  borderColor: currentTheme.colors.primary,
                  transform: stage === 'open' ? 'translateY(-24px) rotateX(45deg)' : 'translateY(0px) rotateX(0deg)',
                  boxShadow: `0 0 20px ${currentTheme.colors.glow}`
                }}
              >
                <div className="w-8 h-1 rounded-full bg-cyan-400/80 animate-pulse" />
              </div>

              {/* Petal 2: Bottom Plate */}
              <div 
                className="absolute inset-x-2 -bottom-10 h-12 rounded-b-xl border backdrop-blur-md transition-all duration-1000 flex items-center justify-center shadow-lg"
                style={{
                  backgroundColor: `${currentTheme.colors.cardBg}cc`,
                  borderColor: currentTheme.colors.primary,
                  transform: stage === 'open' ? 'translateY(24px) rotateX(-45deg)' : 'translateY(0px) rotateX(0deg)',
                  boxShadow: `0 0 20px ${currentTheme.colors.glow}`
                }}
              >
                <div className="w-8 h-1 rounded-full bg-emerald-400/80" />
              </div>

              {/* Petal 3: Left Plate */}
              <div 
                className="absolute inset-y-2 -left-10 w-12 rounded-l-xl border backdrop-blur-md transition-all duration-1000 flex items-center justify-center shadow-lg"
                style={{
                  backgroundColor: `${currentTheme.colors.cardBg}cc`,
                  borderColor: currentTheme.colors.primary,
                  transform: stage === 'open' ? 'translateX(-24px) rotateY(-45deg)' : 'translateX(0px) rotateY(0deg)',
                  boxShadow: `0 0 20px ${currentTheme.colors.glow}`
                }}
              >
                <div className="h-8 w-1 rounded-full bg-cyan-400/80" />
              </div>

              {/* Petal 4: Right Plate */}
              <div 
                className="absolute inset-y-2 -right-10 w-12 rounded-r-xl border backdrop-blur-md transition-all duration-1000 flex items-center justify-center shadow-lg"
                style={{
                  backgroundColor: `${currentTheme.colors.cardBg}cc`,
                  borderColor: currentTheme.colors.primary,
                  transform: stage === 'open' ? 'translateX(24px) rotateY(45deg)' : 'translateX(0px) rotateY(0deg)',
                  boxShadow: `0 0 20px ${currentTheme.colors.glow}`
                }}
              >
                <div className="h-8 w-1 rounded-full bg-cyan-400/80" />
              </div>

              {/* Center Holographic Core Shield */}
              <div 
                className="relative z-20 flex h-28 w-28 items-center justify-center rounded-2xl border-2 backdrop-blur-2xl shadow-2xl transition-all duration-700"
                style={{
                  backgroundColor: stage === 'open' ? `${currentTheme.colors.cardBg}fa` : `${currentTheme.colors.cardBg}80`,
                  borderColor: currentTheme.colors.primary,
                  boxShadow: `0 0 30px ${currentTheme.colors.glow}`
                }}
              >
                <Shield 
                  className={`h-14 w-14 transition-all duration-700 ${
                    stage === 'open' ? 'scale-110 drop-shadow-[0_0_15px_#22d3ee]' : 'scale-90'
                  }`}
                  style={{ color: currentTheme.colors.primary }}
                />

                {/* Laser Scan Sweep */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none opacity-40">
                  <div className="w-full h-2 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Holographic Kicker & Title */}
          <div className="text-center mt-6 z-10 max-w-lg">
            <span 
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-widest uppercase mb-2 px-3 py-1 rounded-full bg-slate-900 border"
              style={{ borderColor: `${currentTheme.colors.primary}50`, color: currentTheme.colors.primary }}
            >
              <Sparkles className="h-3.5 w-3.5 animate-spin" />
              {stage === 'locked' ? 'BOOTING 3D SYSTEM...' : stage === 'opening' ? 'EXPANDING DEFENSE SHIELD...' : 'DEFENSE NEXUS OPERATIONAL'}
            </span>
            <h1 
              className="text-2xl sm:text-3xl font-extrabold tracking-tight transition-colors"
              style={{ color: currentTheme.colors.heading }}
            >
              ONEWORLD // AI CYBER DEFENSE
            </h1>
            <p 
              className="text-xs sm:text-sm mt-1 leading-relaxed"
              style={{ color: currentTheme.colors.body }}
            >
              One Network. Five Defenses. Real-time threat correlation & privacy-preserving community resilience.
            </p>
          </div>
        </div>

        {/* Telemetry Console Output & Action Buttons */}
        <div className="p-6 bg-slate-900/80 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 z-10">
          
          {/* Live Terminal Telemetry */}
          <div className="w-full sm:w-auto flex-1 font-mono text-xs text-slate-400 bg-slate-950/80 border border-slate-800 rounded-xl p-3 max-h-24 overflow-y-auto space-y-1">
            <div className="flex items-center gap-1.5 text-[10px] text-cyan-400 pb-1 border-b border-slate-800/60 font-semibold uppercase">
              <Terminal className="h-3 w-3" />
              Security Bus Telemetry
            </div>
            {telemetryLines.map((line, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-slate-300">
                <CheckCircle2 className="h-3 w-3 text-emerald-400 shrink-0" />
                <span>{line}</span>
              </div>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={handleReplay}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-slate-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay 3D Intro</span>
            </button>

            <button
              onClick={handleClose}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 transition-all shadow-lg cursor-pointer"
              style={{ 
                backgroundColor: currentTheme.colors.primary,
                boxShadow: `0 0 20px ${currentTheme.colors.glow}`
              }}
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Enter Command Nexus</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
