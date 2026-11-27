import React, { useState } from 'react';
import { 
  Palette, 
  Check, 
  Sparkles, 
  X, 
  Sliders, 
  RefreshCw, 
  Image as ImageIcon, 
  Clock, 
  ShieldAlert, 
  Eye, 
  Layers 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CyberTheme, THEME_PRESETS, AI_BACKGROUNDS, CyberBackground } from '../services/themeEngine';

export const ThemeStoreModal: React.FC = () => {
  const { 
    isThemeModalOpen, 
    setIsThemeModalOpen, 
    currentTheme, 
    setTheme, 
    allThemes,
    currentBgId,
    setCurrentBgId,
    allBackgrounds,
    playSound 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'backgrounds' | 'presets' | 'custom'>('backgrounds');

  if (!isThemeModalOpen) return null;

  const handleSelectTheme = (theme: CyberTheme) => {
    playSound('shield');
    setTheme(theme);
  };

  const handleSelectBackground = (bg: CyberBackground) => {
    playSound('scan');
    setCurrentBgId(bg.id);
  };

  const handleCustomColorChange = (key: keyof CyberTheme['colors'], val: string) => {
    const updated: CyberTheme = {
      ...currentTheme,
      id: 'custom_tuned',
      name: 'Custom Cyber Config',
      badge: 'User Customized',
      colors: {
        ...currentTheme.colors,
        [key]: val
      }
    };
    setTheme(updated);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="w-full max-w-4xl rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        style={{ borderColor: currentTheme.colors.primary }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <div 
              className="p-2 rounded-xl"
              style={{ backgroundColor: `${currentTheme.colors.primary}20`, color: currentTheme.colors.primary }}
            >
              <Palette className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                Cyber Theme Store & AI Visual Engine
                <span className="text-xs px-2 py-0.5 rounded-full font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  Global Reactive
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Switch AI background wallpapers, color presets, headings, body text & deadline highlights
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              playSound('click');
              setIsThemeModalOpen(false);
            }}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 py-2.5 bg-slate-950/60 border-b border-slate-800/80 text-xs font-semibold">
          <button
            onClick={() => {
              playSound('click');
              setActiveTab('backgrounds');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'backgrounds' 
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            <span>AI Backgrounds ({allBackgrounds.length})</span>
          </button>

          <button
            onClick={() => {
              playSound('click');
              setActiveTab('presets');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'presets' 
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>Cyber Palettes ({allThemes.length})</span>
          </button>

          <button
            onClick={() => {
              playSound('click');
              setActiveTab('custom');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'custom' 
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sliders className="h-4 w-4" />
            <span>Text & Deadline Customizer</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* TAB 1: AI Backgrounds */}
          {activeTab === 'backgrounds' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <ImageIcon className="h-4 w-4 text-cyan-400" />
                    AI Cyber Hologram Background Wallpapers
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Select an AI-generated defense wallpaper to render dynamically behind the entire platform
                  </p>
                </div>
                <span className="text-xs font-mono text-cyan-400 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-800">
                  Active: {allBackgrounds.find(b => b.id === currentBgId)?.name}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                {allBackgrounds.map((bg) => {
                  const isActive = currentBgId === bg.id;
                  return (
                    <div
                      key={bg.id}
                      onClick={() => handleSelectBackground(bg)}
                      className={`relative rounded-xl border overflow-hidden cursor-pointer group transition-all p-3 flex flex-col justify-between h-40 ${
                        isActive 
                          ? 'border-cyan-400 ring-2 ring-cyan-500/50 shadow-xl shadow-cyan-500/20 bg-slate-900' 
                          : 'border-slate-800 hover:border-slate-700 bg-slate-950'
                      }`}
                    >
                      {/* Background Visual */}
                      {bg.type === 'image' && bg.url ? (
                        <div className="absolute inset-0 overflow-hidden">
                          <img 
                            src={bg.url} 
                            alt={bg.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/20" />
                        </div>
                      ) : (
                        <div className={`absolute inset-0 bg-gradient-to-br ${bg.previewBg} opacity-80`} />
                      )}

                      {/* Header Badge */}
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/60 text-cyan-300 border border-cyan-500/30 backdrop-blur-sm">
                          {bg.badge}
                        </span>
                        {isActive && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-500 text-slate-950 shadow-md">
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                        )}
                      </div>

                      {/* Footer Info */}
                      <div className="relative z-10">
                        <h5 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {bg.name}
                        </h5>
                        <p className="text-[10px] text-slate-300">
                          {isActive ? '● Currently Active' : 'Click to apply background'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: Presets */}
          {activeTab === 'presets' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-cyan-400" />
                    Curated Cyber Themes
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Hand-crafted palettes calibrated for security operations, clinics, and incident analysts
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {allThemes.map((th) => {
                  const isActive = currentTheme.id === th.id;
                  return (
                    <button
                      key={th.id}
                      onClick={() => handleSelectTheme(th)}
                      className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer relative group ${
                        isActive 
                          ? 'ring-2 bg-slate-800/90 shadow-lg' 
                          : 'bg-slate-950/60 hover:bg-slate-800/60 border-slate-800 hover:border-slate-700'
                      }`}
                      style={{
                        borderColor: isActive ? th.colors.primary : undefined,
                        boxShadow: isActive ? `0 0 15px ${th.colors.glow}` : undefined
                      }}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-white">{th.name}</span>
                        {isActive && (
                          <span 
                            className="flex h-4 w-4 items-center justify-center rounded-full text-slate-950"
                            style={{ backgroundColor: th.colors.primary }}
                          >
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-slate-400 mb-2.5">{th.badge}</div>

                      {/* Swatches */}
                      <div className="flex items-center gap-1.5">
                        <span className="h-3.5 w-3.5 rounded-full border border-white/20" style={{ backgroundColor: th.colors.primary }} title="Accent" />
                        <span className="h-3.5 w-3.5 rounded-full border border-white/20" style={{ backgroundColor: th.colors.heading }} title="Heading" />
                        <span className="h-3.5 w-3.5 rounded-full border border-white/20" style={{ backgroundColor: th.colors.body }} title="Body" />
                        <span className="h-3.5 w-3.5 rounded-full border border-white/20" style={{ backgroundColor: th.colors.deadline }} title="Deadline/Alert" />
                        <span className="h-3.5 w-3.5 rounded-full border border-white/20" style={{ backgroundColor: th.colors.background }} title="Background" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: Custom Text, Headings & Deadline Colors */}
          {activeTab === 'custom' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Sliders className="h-4 w-4 text-cyan-400" />
                    Interactive Palette Tuner
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Fine-tune specific text colors including Headings, Body, Deadline alerts, and Backgrounds
                  </p>
                </div>
                <button
                  onClick={() => handleSelectTheme(THEME_PRESETS[0])}
                  className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                >
                  <RefreshCw className="h-3 w-3" />
                  Reset to Default
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 bg-slate-950/70 p-4 rounded-xl border border-slate-800">
                {/* Primary Accent */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Interactive Cyber Accent</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={currentTheme.colors.primary}
                      onChange={(e) => handleCustomColorChange('primary', e.target.value)}
                      className="h-8 w-10 cursor-pointer rounded border border-slate-700 bg-transparent p-0"
                    />
                    <span className="font-mono text-xs text-slate-400">{currentTheme.colors.primary}</span>
                  </div>
                </div>

                {/* Heading Text */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Headings & Hero Titles</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={currentTheme.colors.heading}
                      onChange={(e) => handleCustomColorChange('heading', e.target.value)}
                      className="h-8 w-10 cursor-pointer rounded border border-slate-700 bg-transparent p-0"
                    />
                    <span className="font-mono text-xs text-slate-400">{currentTheme.colors.heading}</span>
                  </div>
                </div>

                {/* Body Text */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Body Text & Descriptions</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={currentTheme.colors.body}
                      onChange={(e) => handleCustomColorChange('body', e.target.value)}
                      className="h-8 w-10 cursor-pointer rounded border border-slate-700 bg-transparent p-0"
                    />
                    <span className="font-mono text-xs text-slate-400">{currentTheme.colors.body}</span>
                  </div>
                </div>

                {/* Deadline & Threat Alerts */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-amber-400" />
                      Deadline & Urgent Alerts
                    </span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={currentTheme.colors.deadline || '#fbbf24'}
                      onChange={(e) => handleCustomColorChange('deadline', e.target.value)}
                      className="h-8 w-10 cursor-pointer rounded border border-slate-700 bg-transparent p-0"
                    />
                    <span className="font-mono text-xs text-slate-400">{currentTheme.colors.deadline || '#fbbf24'}</span>
                  </div>
                </div>

                {/* Page Background */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Page Base Background</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={currentTheme.colors.background}
                      onChange={(e) => handleCustomColorChange('background', e.target.value)}
                      className="h-8 w-10 cursor-pointer rounded border border-slate-700 bg-transparent p-0"
                    />
                    <span className="font-mono text-xs text-slate-400">{currentTheme.colors.background}</span>
                  </div>
                </div>

                {/* Card Surface */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Card & Panel Surfaces</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={currentTheme.colors.cardBg}
                      onChange={(e) => handleCustomColorChange('cardBg', e.target.value)}
                      className="h-8 w-10 cursor-pointer rounded border border-slate-700 bg-transparent p-0"
                    />
                    <span className="font-mono text-xs text-slate-400">{currentTheme.colors.cardBg}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Live Preview Card */}
          <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Eye className="h-3.5 w-3.5 text-cyan-400" />
                Live Cyber Interface Preview
              </span>
              <span className="text-[10px] text-slate-400">Updates live across all pages</span>
            </div>

            <div 
              className="p-4 rounded-xl border transition-all"
              style={{
                backgroundColor: currentTheme.colors.cardBg,
                borderColor: currentTheme.colors.primary,
                boxShadow: `0 4px 20px ${currentTheme.colors.glow}`
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span 
                  className="text-xs font-bold font-mono px-2 py-0.5 rounded-full border"
                  style={{
                    backgroundColor: `${currentTheme.colors.primary}15`,
                    borderColor: currentTheme.colors.primary,
                    color: currentTheme.colors.primary
                  }}
                >
                  SEC-LEVEL ALPHA // ZERO-TRUST ACTIVE
                </span>

                {/* Deadline Marker */}
                <div 
                  className="flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-0.5 rounded-md border"
                  style={{
                    color: currentTheme.colors.deadline || '#fbbf24',
                    borderColor: `${currentTheme.colors.deadline || '#fbbf24'}40`,
                    backgroundColor: `${currentTheme.colors.deadline || '#fbbf24'}15`
                  }}
                >
                  <Clock className="h-3 w-3" />
                  <span>DEADLINE: 03h 45m (CRITICAL ADVISORY)</span>
                </div>
              </div>

              <h4 
                className="text-base font-extrabold"
                style={{ color: currentTheme.colors.heading }}
              >
                ONEWORLD Threat Correlation & Collective Defense Engine
              </h4>

              <p 
                className="text-xs mt-1 leading-relaxed"
                style={{ color: currentTheme.colors.body }}
              >
                Live preview showing your customized heading color, body text color, and high-visibility deadline alert styling.
              </p>

              <div className="mt-3 flex items-center gap-2">
                <button
                  className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-950"
                  style={{ backgroundColor: currentTheme.colors.primary }}
                >
                  Accent Action Button
                </button>
                <span className="text-[11px] text-slate-400">
                  Base background: <code className="text-cyan-400">{currentTheme.colors.background}</code>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-slate-950/90">
          <span className="text-xs text-slate-400">
            Active Theme: <strong className="text-white">{currentTheme.name}</strong>
          </span>
          <button
            onClick={() => {
              playSound('success');
              setIsThemeModalOpen(false);
            }}
            className="px-5 py-2 rounded-lg text-xs font-bold text-slate-950 transition-all shadow-md cursor-pointer"
            style={{ backgroundColor: currentTheme.colors.primary }}
          >
            Apply & Close Store
          </button>
        </div>
      </div>
    </div>
  );
};
