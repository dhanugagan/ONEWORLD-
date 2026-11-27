import React, { useState } from 'react';
import { 
  Shield, 
  Palette, 
  ShieldCheck, 
  Volume2, 
  VolumeX, 
  Languages, 
  Sparkles, 
  Radio, 
  X, 
  ChevronUp,
  Sliders,
  Award,
  Zap,
  Users
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUPPORTED_LANGUAGES, SupportedLanguage } from '../services/i18n';

interface QuickDefenseHubProps {
  navigate: (path: string) => void;
}

export const QuickDefenseHub: React.FC<QuickDefenseHubProps> = ({ navigate }) => {
  const { 
    currentTheme, 
    playSound, 
    soundEnabled, 
    toggleSound, 
    voiceEnabled, 
    speakBriefing, 
    stopVoice,
    isSpeaking,
    language, 
    setLanguage, 
    setIsThemeModalOpen, 
    setIsAuditModalOpen,
    setIs3dModalOpen,
    setIsRoleModalOpen,
    antiTamperLocked,
    t
  } = useApp();

  const [isOpen, setIsOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const toggleOpen = () => {
    playSound(isOpen ? 'click' : 'scan');
    setIsOpen(!isOpen);
  };

  const handleAction = (cb: () => void) => {
    playSound('click');
    cb();
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 select-none">
      {/* Floating Action Menu Panel */}
      {isOpen && (
        <div 
          className="mb-3 w-80 rounded-2xl bg-slate-900/95 border shadow-2xl backdrop-blur-xl p-4 space-y-3 animate-scaleIn"
          style={{ 
            borderColor: currentTheme.colors.primary,
            boxShadow: `0 10px 30px ${currentTheme.colors.glow}` 
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4" style={{ color: currentTheme.colors.primary }} />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                Quick Defense Hub
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-md"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Quick Action Grid */}
          <div className="grid grid-cols-2 gap-2">
            {/* Theme Store & AI Backgrounds */}
            <button
              onClick={() => handleAction(() => setIsThemeModalOpen(true))}
              className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 text-left transition-all group cursor-pointer"
            >
              <Palette className="h-4 w-4 text-cyan-400 group-hover:scale-110 transition-transform mb-1" />
              <div className="text-xs font-bold text-white">Theme & AI BG</div>
              <div className="text-[10px] text-slate-400">Wallpapers & Colors</div>
            </button>

            {/* 100% Security Audit */}
            <button
              onClick={() => handleAction(() => setIsAuditModalOpen(true))}
              className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 text-left transition-all group cursor-pointer"
            >
              <Award className="h-4 w-4 text-emerald-400 group-hover:scale-110 transition-transform mb-1" />
              <div className="text-xs font-bold text-white">Security Audit</div>
              <div className="text-[10px] text-emerald-400 font-mono">100% Verified</div>
            </button>

            {/* 3D Logo Intro */}
            <button
              onClick={() => handleAction(() => setIs3dModalOpen(true))}
              className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 text-left transition-all group cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-cyan-400 group-hover:scale-110 transition-transform mb-1" />
              <div className="text-xs font-bold text-white">3D Logo Intro</div>
              <div className="text-[10px] text-cyan-300 font-mono">AI Innovation 3D</div>
            </button>

            {/* Audio Voice Briefing */}
            <button
              onClick={() => {
                if (isSpeaking) {
                  stopVoice();
                } else {
                  speakBriefing('ONEWORLD Defense Hub active. Threat detection systems online. Community reports synchronized.');
                }
              }}
              className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 text-left transition-all group cursor-pointer"
            >
              <Volume2 className={`h-4 w-4 ${isSpeaking ? 'text-emerald-400 animate-pulse' : 'text-purple-400'} group-hover:scale-110 transition-transform mb-1`} />
              <div className="text-xs font-bold text-white">{isSpeaking ? 'Stop Voice' : 'Audio Brief'}</div>
              <div className="text-[10px] text-slate-400">{isSpeaking ? 'Reading alert' : 'TTS Synthesizer'}</div>
            </button>
          </div>

          {/* Operational Role Simulator Button */}
          <button
            onClick={() => handleAction(() => setIsRoleModalOpen(true))}
            className="w-full p-2.5 rounded-xl bg-gradient-to-r from-cyan-950/60 to-indigo-950/60 border border-cyan-500/30 hover:border-cyan-400/50 flex items-center justify-between text-left transition-all group cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-300">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">5-Role Operational Simulator</div>
                <div className="text-[10px] text-slate-400">Citizen · SME Admin · Analyst · Coord · SysAdmin</div>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Clearance Matrix
            </span>
          </button>

          {/* Audio FX & Language Quick Controls */}
          <div className="pt-2 border-t border-slate-800 space-y-2">
            {/* Audio FX toggle */}
            <div className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-slate-950/50">
              <span className="text-xs text-slate-300 flex items-center gap-1.5">
                {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-cyan-400" /> : <VolumeX className="h-3.5 w-3.5 text-slate-500" />}
                Cyber Sound FX
              </span>
              <button
                onClick={toggleSound}
                className={`text-[10px] font-mono px-2 py-0.5 rounded cursor-pointer ${
                  soundEnabled ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {soundEnabled ? 'ENABLED' : 'MUTED'}
              </button>
            </div>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="w-full flex items-center justify-between px-2 py-1.5 rounded-lg bg-slate-950/50 text-xs text-slate-300 hover:bg-slate-950 transition-colors"
              >
                <span className="flex items-center gap-1.5">
                  <Languages className="h-3.5 w-3.5 text-cyan-400" />
                  Language / भाषा:
                </span>
                <span className="font-mono text-cyan-300 font-bold flex items-center gap-1">
                  {SUPPORTED_LANGUAGES.find(l => l.code === language)?.flag} {SUPPORTED_LANGUAGES.find(l => l.code === language)?.name}
                </span>
              </button>

              {langMenuOpen && (
                <div className="mt-1 p-1 rounded-xl bg-slate-950 border border-slate-800 shadow-xl grid grid-cols-1 gap-0.5">
                  {SUPPORTED_LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        playSound('click');
                        setLanguage(l.code);
                        setLangMenuOpen(false);
                      }}
                      className={`flex items-center justify-between px-3 py-1.5 rounded-lg text-xs transition-colors ${
                        language === l.code ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-slate-300 hover:bg-slate-900'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{l.flag}</span>
                        <span>{l.name}</span>
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">{l.nativeName}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Anti-tamper guard indicator */}
            <div className="flex items-center justify-between px-2 py-1 text-[11px] text-slate-400 font-mono">
              <span>Anti-Tamper Shield:</span>
              <span className={antiTamperLocked ? 'text-emerald-400' : 'text-amber-400'}>
                {antiTamperLocked ? 'LOCK ON' : 'UNLOCKED'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Main Button */}
      <button
        onClick={toggleOpen}
        className={`relative flex h-14 w-14 items-center justify-center rounded-2xl shadow-2xl transition-all duration-300 cursor-pointer group focus:outline-none focus:ring-4 ${
          isOpen ? 'rotate-90 scale-105' : 'hover:scale-110'
        }`}
        style={{
          backgroundColor: currentTheme.colors.cardBg,
          borderColor: currentTheme.colors.primary,
          borderWidth: '2px',
          boxShadow: `0 0 25px ${currentTheme.colors.glow}`
        }}
        title="ONEWORLD Quick Defense Hub (Theme, Audio, Audit, Languages)"
      >
        <Shield 
          className="h-7 w-7 transition-colors group-hover:rotate-12"
          style={{ color: currentTheme.colors.primary }}
        />
        <Sparkles className="absolute -top-1 -right-1 h-3.5 w-3.5 text-cyan-300 animate-spin" />

        {/* Outer pulse indicator */}
        <span 
          className="absolute -top-1 -left-1 flex h-3 w-3"
        >
          <span 
            className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
            style={{ backgroundColor: currentTheme.colors.primary }}
          />
          <span 
            className="relative inline-flex rounded-full h-3 w-3"
            style={{ backgroundColor: currentTheme.colors.primary }}
          />
        </span>
      </button>
    </div>
  );
};
