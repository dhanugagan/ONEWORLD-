import React, { useState } from 'react';
import { 
  Shield, 
  Sparkles, 
  Volume2, 
  Radio, 
  Cpu, 
  RefreshCw, 
  Zap, 
  Terminal, 
  Lock, 
  Activity,
  Layers,
  Crosshair
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface HologramShield3DProps {
  interactive?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const HologramShield3D: React.FC<HologramShield3DProps> = ({ 
  interactive = true,
  size = 'md'
}) => {
  const { currentTheme, playSound, speakBriefing, isSpeaking, t } = useApp();
  const [rotateOffset, setRotateOffset] = useState({ x: 12, y: -8 });
  const [activePulse, setActivePulse] = useState(false);
  const [empBlast, setEmpBlast] = useState(false);
  const [mode, setMode] = useState<'normal' | 'scan' | 'quantum'>('normal');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateOffset({
      x: (y / (rect.height / 2)) * -28,
      y: (x / (rect.width / 2)) * 28
    });
  };

  const handleMouseLeave = () => {
    setRotateOffset({ x: 12, y: -8 });
  };

  const triggerPulse = () => {
    playSound('shield');
    setActivePulse(true);
    setEmpBlast(true);
    setTimeout(() => setActivePulse(false), 800);
    setTimeout(() => setEmpBlast(false), 1200);
  };

  const triggerScan = () => {
    playSound('scan');
    setMode('scan');
    setTimeout(() => setMode('normal'), 2500);
  };

  const triggerVoiceBrief = () => {
    playSound('scan');
    speakBriefing(
      'ONEWORLD Autonomous Defense Matrix synchronized. Five defense modules operational. Zero-trust quantum shield active. Threat correlation online.'
    );
  };

  const sizeClasses = {
    sm: 'w-52 h-52 sm:w-60 sm:h-60',
    md: 'w-72 h-72 sm:w-80 sm:h-80',
    lg: 'w-84 h-84 sm:w-96 sm:h-96'
  }[size];

  return (
    <div className="relative flex flex-col items-center justify-center select-none py-2">
      
      {/* 3D Holographic Container */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={triggerPulse}
        className={`relative ${sizeClasses} cursor-pointer perspective-[1200px] flex items-center justify-center transition-transform duration-200 group`}
        style={{
          transform: `perspective(1000px) rotateX(${rotateOffset.x}deg) rotateY(${rotateOffset.y}deg)`
        }}
        title="Interactive 3D Quantum Defense Matrix - Click to discharge EMP shield"
      >
        {/* EMP Blast Ripple */}
        {empBlast && (
          <div className="absolute inset-0 rounded-full border-2 border-cyan-400 animate-ping duration-1000 opacity-80 pointer-events-none" />
        )}

        {/* Outer Glow Halo */}
        <div 
          className="absolute inset-2 rounded-full blur-3xl opacity-40 transition-opacity group-hover:opacity-80"
          style={{ backgroundColor: currentTheme.colors.primary }}
        />

        {/* Ring 1 - Concentric Outer Hex Coordinates Ring */}
        <div 
          className="absolute inset-2 rounded-full border border-dashed animate-spin duration-[30s] opacity-50"
          style={{ borderColor: currentTheme.colors.primary }}
        />

        {/* Ring 2 - Reverse Orbiting Segmented Ring */}
        <div 
          className="absolute inset-6 rounded-full border-2 border-dotted animate-spin duration-[18s] [animation-direction:reverse] opacity-60"
          style={{ borderColor: `${currentTheme.colors.primary}99` }}
        />

        {/* Ring 3 - 3D Gyroscopic Angular Ring */}
        <div 
          className="absolute inset-10 rounded-full border border-cyan-400/50 animate-spin-3d opacity-70"
          style={{ borderColor: currentTheme.colors.heading }}
        />

        {/* Active Laser Radar Sweep */}
        <div className="absolute inset-8 rounded-full overflow-hidden pointer-events-none opacity-40">
          <div 
            className="w-full h-full animate-radar origin-center bg-[conic-gradient(from_0deg,transparent_0deg,transparent_270deg,rgba(6,182,212,0.5)_360deg)]"
          />
        </div>

        {/* Crosshair Target Marks */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
          <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-cyan-400 to-transparent absolute" />
        </div>

        {/* Central 3D Quantum Holographic Core */}
        <div 
          className={`relative z-10 flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-2xl border backdrop-blur-2xl transition-all duration-300 shadow-2xl ${
            activePulse 
              ? 'scale-115 ring-4 ring-cyan-400 shadow-cyan-400/80 bg-cyan-950/90' 
              : 'scale-100 group-hover:scale-108 group-hover:shadow-cyan-500/50'
          }`}
          style={{ 
            backgroundColor: `${currentTheme.colors.cardBg}fa`,
            borderColor: currentTheme.colors.primary,
            boxShadow: `0 0 35px ${currentTheme.colors.glow}`
          }}
        >
          {/* Cyber Corner Reticles */}
          <span className="absolute top-1 left-1 text-[8px] font-mono text-cyan-400/70">[+]</span>
          <span className="absolute top-1 right-1 text-[8px] font-mono text-cyan-400/70">[+]</span>
          <span className="absolute bottom-1 left-1 text-[8px] font-mono text-cyan-400/70">[-]</span>
          <span className="absolute bottom-1 right-1 text-[8px] font-mono text-cyan-400/70">[-]</span>

          <Shield 
            className="h-14 w-14 sm:h-16 sm:w-16 transition-transform duration-300 group-hover:rotate-6 drop-shadow-lg"
            style={{ color: currentTheme.colors.primary }}
          />
          
          <Sparkles className="absolute top-3 right-3 h-4 w-4 text-cyan-300 animate-pulse" />
          
          <div className="absolute -bottom-2.5 px-2.5 py-0.5 rounded-full bg-slate-950/95 border border-cyan-500/50 shadow-md flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-[9px] font-mono tracking-widest uppercase text-cyan-300 font-bold">
              3D NEXUS
            </span>
          </div>
        </div>

        {/* Orbiting Defense HUD Badges */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-950/95 border border-cyan-500/40 text-[9px] font-mono text-cyan-300 shadow-lg backdrop-blur-md">
          <Radio className="h-2.5 w-2.5 animate-pulse text-cyan-400" />
          <span>CYBER GRID ARMED // ZERO-LEAK</span>
        </div>

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-950/90 border border-slate-800 text-[8px] font-mono text-slate-400 backdrop-blur-md">
          <Activity className="h-2 w-2 text-emerald-400" />
          <span>AES-256 QUANTUM SHIELD</span>
        </div>
      </div>

      {/* Interactive Cyber HUD Toolbar */}
      {interactive && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 z-10">
          <button
            onClick={triggerPulse}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 transition-all shadow-md shadow-cyan-500/10 cursor-pointer"
          >
            <Zap className="h-3.5 w-3.5 text-cyan-400" />
            <span>EMP Pulse</span>
          </button>

          <button
            onClick={triggerScan}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold border border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-slate-200 transition-all cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-emerald-400 ${mode === 'scan' ? 'animate-spin' : ''}`} />
            <span>Radar Sweep</span>
          </button>

          <button
            onClick={triggerVoiceBrief}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold border border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 transition-all cursor-pointer"
          >
            <Volume2 className={`h-3.5 w-3.5 ${isSpeaking ? 'animate-pulse text-emerald-400' : 'text-purple-400'}`} />
            <span>{isSpeaking ? 'Speaking...' : 'Audio Telemetry'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
