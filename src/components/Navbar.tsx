import React, { useState } from 'react';
import { 
  Shield, 
  ShieldAlert, 
  Building2, 
  UserCheck, 
  Radio, 
  Layers, 
  LayoutDashboard, 
  FileText, 
  Sliders, 
  Bell, 
  Menu, 
  X, 
  ChevronDown,
  User,
  ShieldCheck,
  LifeBuoy,
  Palette,
  Volume2,
  VolumeX,
  Languages,
  Award,
  Sparkles,
  Cpu
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { SUPPORTED_LANGUAGES } from '../services/i18n';

interface NavbarProps {
  currentRoute: string;
  navigate: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, navigate }) => {
  const { 
    currentUser, 
    setCurrentRole, 
    notifications,
    currentTheme,
    playSound,
    soundEnabled,
    toggleSound,
    language,
    setLanguage,
    setIsThemeModalOpen,
    setIsAuditModalOpen,
    setIs3dModalOpen,
    setIsRoleModalOpen,
    t
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modulesDropdownOpen, setModulesDropdownOpen] = useState(false);
  const [roleSwitcherOpen, setRoleSwitcherOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const unreadNotifs = notifications.filter(n => !n.read).length;

  const roles: { id: UserRole; label: string; desc: string }[] = [
    { id: 'citizen', label: 'Citizen / Individual', desc: 'Personal fraud defense & community reporting' },
    { id: 'org_lead', label: 'Small Org Administrator', desc: 'Clinic, school, SME security audit & compliance' },
    { id: 'analyst', label: 'Threat Intelligence Analyst', desc: 'IOC sanitization & cross-module correlation' },
    { id: 'coordinator', label: 'Incident Coordinator', desc: 'Community triage, corroboration & partner routing' },
    { id: 'admin', label: 'System Administrator', desc: 'Governance, audit logging & review queue' }
  ];

  const handleNav = (route: string) => {
    navigate(route);
    setMobileMenuOpen(false);
    setModulesDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        
        {/* Brand with 3D Cyber Hologram Effect */}
        <div className="flex items-center gap-6">
          <button 
            onClick={() => {
              playSound('shield');
              handleNav('/');
            }}
            className="flex items-center gap-3 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded cursor-pointer"
            title="ONEWORLD 3D Cyber Defense Hub"
          >
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950/90 border border-cyan-500/40 group-hover:border-cyan-300 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] transition-all duration-300 group-hover:scale-105">
              {/* Rotating outer cyber ring */}
              <div className="absolute inset-0 rounded-xl border border-dashed border-cyan-400/40 animate-spin duration-[15s] pointer-events-none" />
              <Shield className="h-6 w-6 text-cyan-400 group-hover:text-cyan-300 transition-colors drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
              </span>
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5 group-hover:text-cyan-300 transition-colors">
                {t('brand.name')}
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  v2.1
                </span>
              </span>
              <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-400">
                {t('brand.sub')}
              </span>
            </div>
          </button>

          {/* Desktop Nav Links (Full Multilanguage) */}
          <nav className="hidden lg:flex items-center gap-1 ml-4">
            <button 
              onClick={() => handleNav('/dashboard')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentRoute === '/dashboard' 
                  ? 'text-cyan-400 bg-slate-900 border border-slate-800' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              {t('nav.dashboard')}
            </button>

            {/* Modules Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setModulesDropdownOpen(!modulesDropdownOpen)}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  ['/scamshield', '/cybercare', '/identityguard', '/communitysignal', '/collectivedefense'].includes(currentRoute)
                    ? 'text-cyan-400 bg-slate-900 border border-slate-800'
                    : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
                }`}
              >
                <span>{t('nav.five_defenses')}</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </button>

              {modulesDropdownOpen && (
                <div 
                  className="absolute left-0 mt-2 w-72 rounded-lg border border-slate-800 bg-slate-900 p-2 shadow-2xl shadow-black/80 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  onMouseLeave={() => setModulesDropdownOpen(false)}
                >
                  <button 
                    onClick={() => handleNav('/scamshield')}
                    className="w-full flex items-start gap-3 p-2.5 rounded-md text-left hover:bg-slate-800/80 transition-colors group"
                  >
                    <div className="p-1.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
                      <ShieldAlert className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-100 group-hover:text-rose-400">ScamShield AI</div>
                      <div className="text-[11px] text-slate-400">Analyze fraud messages, URLs & payment traps</div>
                    </div>
                  </button>

                  <button 
                    onClick={() => handleNav('/cybercare')}
                    className="w-full flex items-start gap-3 p-2.5 rounded-md text-left hover:bg-slate-800/80 transition-colors group"
                  >
                    <div className="p-1.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-100 group-hover:text-emerald-400">CyberCare</div>
                      <div className="text-[11px] text-slate-400">Clinic, school & SME security hygiene audit</div>
                    </div>
                  </button>

                  <button 
                    onClick={() => handleNav('/identityguard')}
                    className="w-full flex items-start gap-3 p-2.5 rounded-md text-left hover:bg-slate-800/80 transition-colors group"
                  >
                    <div className="p-1.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      <UserCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-100 group-hover:text-cyan-400">IdentityGuard</div>
                      <div className="text-[11px] text-slate-400">Impersonation & deepfake forensic verification</div>
                    </div>
                  </button>

                  <button 
                    onClick={() => handleNav('/communitysignal')}
                    className="w-full flex items-start gap-3 p-2.5 rounded-md text-left hover:bg-slate-800/80 transition-colors group"
                  >
                    <div className="p-1.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      <Radio className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-100 group-hover:text-amber-400">CommunitySignal</div>
                      <div className="text-[11px] text-slate-400">District incident maps & response workflows</div>
                    </div>
                  </button>

                  <button 
                    onClick={() => handleNav('/collectivedefense')}
                    className="w-full flex items-start gap-3 p-2.5 rounded-md text-left hover:bg-slate-800/80 transition-colors group"
                  >
                    <div className="p-1.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <Layers className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-100 group-hover:text-indigo-400">CollectiveDefense</div>
                      <div className="text-[11px] text-slate-400">Sanitized threat feed & defensive playbooks</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            <button 
              onClick={() => handleNav('/platform')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentRoute === '/platform' 
                  ? 'text-cyan-400 bg-slate-900 border border-slate-800' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              {t('nav.platform')}
            </button>

            <button 
              onClick={() => handleNav('/reports')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentRoute === '/reports' 
                  ? 'text-cyan-400 bg-slate-900 border border-slate-800' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              {t('nav.reports')}
            </button>

            <button 
              onClick={() => handleNav('/realtime-monitor')}
              className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentRoute === '/realtime-monitor' 
                  ? 'text-cyan-400 bg-slate-900 border border-slate-800' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span>{t('nav.realtime_monitor')}</span>
            </button>

            <button 
              onClick={() => handleNav('/admin')}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                currentRoute === '/admin' 
                  ? 'text-cyan-400 bg-slate-900 border border-slate-800' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              {t('nav.admin')}
            </button>
          </nav>
        </div>

        {/* Right Action Icons & Persona Switcher */}
        <div className="flex items-center gap-3">
          
          {/* Role Switcher Button */}
          <div className="relative">
            <button
              onClick={() => setRoleSwitcherOpen(!roleSwitcherOpen)}
              className="flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-cyan-500/50 hover:bg-slate-800 transition-colors"
              title="Switch user perspective to experience different roles"
            >
              <div className="h-2 w-2 rounded-full bg-emerald-400"></div>
              <span className="hidden sm:inline text-slate-400 font-normal">Role:</span>
              <span className="font-semibold text-slate-100 capitalize">{currentUser.role.replace('_', ' ')}</span>
              <ChevronDown className="h-3 w-3 text-slate-400" />
            </button>

            {roleSwitcherOpen && (
              <div 
                className="absolute right-0 mt-2 w-72 rounded-lg border border-slate-800 bg-slate-900 p-2 shadow-2xl z-50 animate-in fade-in"
                onMouseLeave={() => setRoleSwitcherOpen(false)}
              >
                <div className="px-2 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800 mb-1">
                  Active Operational Roles (RBAC)
                </div>
                {roles.map(r => (
                  <button
                    key={r.id}
                    onClick={() => {
                      playSound('click');
                      setCurrentRole(r.id);
                      setRoleSwitcherOpen(false);
                    }}
                    className={`w-full text-left p-2 rounded-md transition-colors flex items-start gap-2.5 ${
                      currentUser.role === r.id ? 'bg-cyan-950/40 border border-cyan-700/50 text-cyan-200' : 'hover:bg-slate-800 text-slate-300'
                    }`}
                  >
                    <User className="h-3.5 w-3.5 mt-0.5 text-slate-400" />
                    <div>
                      <div className="text-xs font-semibold text-white">{r.label}</div>
                      <div className="text-[10px] text-slate-400">{r.desc}</div>
                    </div>
                  </button>
                ))}
                <div className="pt-2 mt-1 border-t border-slate-800">
                  <button
                    onClick={() => {
                      playSound('scan');
                      setIsRoleModalOpen(true);
                      setRoleSwitcherOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2 rounded bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[11px] font-bold transition-colors"
                  >
                    <span>Role Access & Clearance Matrix</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Language Selector Dropdown (Indian Languages Priority) */}
          <div className="relative">
            <button
              onClick={() => {
                playSound('click');
                setLangDropdownOpen(!langDropdownOpen);
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-cyan-500/30 bg-slate-900/80 text-cyan-200 hover:text-white hover:border-cyan-400 transition-colors cursor-pointer"
              title="Change Language / भाषा बदलें"
            >
              <span>{SUPPORTED_LANGUAGES.find(l => l.code === language)?.flag || '🇮🇳'}</span>
              <span className="font-mono uppercase text-[11px]">{language}</span>
              <ChevronDown className="h-3 w-3 text-slate-400" />
            </button>

            {langDropdownOpen && (
              <div 
                className="absolute right-0 mt-2 w-64 max-h-[80vh] overflow-y-auto rounded-xl border border-slate-800 bg-slate-950 p-2 shadow-2xl z-50 animate-in fade-in"
                onMouseLeave={() => setLangDropdownOpen(false)}
              >
                <div className="px-2 py-1 text-[10px] uppercase font-mono tracking-wider text-cyan-400 font-bold border-b border-slate-800/80 mb-1 flex items-center justify-between">
                  <span>🇮🇳 भारतीय भाषाएं (Indian)</span>
                  <span className="text-[9px] text-slate-500">10 Languages</span>
                </div>
                {SUPPORTED_LANGUAGES.filter(l => l.isIndian).map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      playSound('click');
                      setLanguage(l.code);
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                      language === l.code ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{l.flag}</span>
                      <span>{l.name}</span>
                    </span>
                    <span className="text-[11px] text-cyan-400 font-medium">{l.nativeName}</span>
                  </button>
                ))}

                <div className="px-2 py-1 text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold border-t border-b border-slate-800/80 my-1">
                  <span>🌐 Global Languages</span>
                </div>
                {SUPPORTED_LANGUAGES.filter(l => !l.isIndian).map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      playSound('click');
                      setLanguage(l.code);
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                      language === l.code ? 'bg-cyan-500/20 text-cyan-300 font-bold' : 'text-slate-300 hover:bg-slate-900 hover:text-white'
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

          {/* 3D Intro Sequence Button */}
          <button
            onClick={() => {
              playSound('shield');
              setIs3dModalOpen(true);
            }}
            className="p-2 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-colors cursor-pointer"
            title="Launch 3D Hologram Logo Intro"
            aria-label="3D Logo Intro"
          >
            <Cpu className="h-4 w-4" style={{ color: currentTheme.colors.primary }} />
          </button>

          {/* Theme Store & AI BG Button */}
          <button
            onClick={() => {
              playSound('click');
              setIsThemeModalOpen(true);
            }}
            className="p-2 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-colors cursor-pointer"
            title="Theme Store & AI Wallpapers"
            aria-label="Theme Store"
          >
            <Palette className="h-4 w-4" style={{ color: currentTheme.colors.primary }} />
          </button>

          {/* 100% Security Audit Button */}
          <button
            onClick={() => {
              playSound('scan');
              setIsAuditModalOpen(true);
            }}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors cursor-pointer"
            title="100% Verified Security & Quality Audit"
          >
            <Award className="h-3.5 w-3.5" />
            <span>100% SECURE</span>
          </button>

          {/* Sound FX Toggle */}
          <button
            onClick={() => {
              toggleSound();
              if (!soundEnabled) playSound('click');
            }}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-colors"
            title={soundEnabled ? 'Mute Cyber Audio FX' : 'Enable Cyber Audio FX'}
            aria-label="Toggle Sound Effects"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4 text-cyan-400" /> : <VolumeX className="h-4 w-4 text-slate-500" />}
          </button>

          {/* Notifications button */}
          <button
            onClick={() => handleNav('/notifications')}
            className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-colors"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadNotifs > 0 && (
              <span className="absolute top-1 right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
              </span>
            )}
          </button>

          {/* Settings link */}
          <button
            onClick={() => handleNav('/settings')}
            className={`p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-colors ${
              currentRoute === '/settings' ? 'text-cyan-400 bg-slate-900' : ''
            }`}
            aria-label="Settings"
          >
            <Sliders className="h-4 w-4" />
          </button>

          {/* Quick Threat Analysis Action Button */}
          <button
            onClick={() => handleNav('/scamshield')}
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-950 transition-colors shadow-sm cursor-pointer"
            style={{ backgroundColor: currentTheme.colors.primary }}
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Scan Threat</span>
          </button>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 border border-slate-800"
            aria-label="Open menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-slate-950 px-4 py-4 space-y-2 animate-in fade-in slide-in-from-top-2">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-800">
            <button 
              onClick={() => handleNav('/')}
              className={`px-3 py-2 text-xs font-medium rounded-md text-left ${currentRoute === '/' ? 'bg-slate-800 text-cyan-400' : 'text-slate-300'}`}
            >
              Home
            </button>
            <button 
              onClick={() => handleNav('/dashboard')}
              className={`px-3 py-2 text-xs font-medium rounded-md text-left ${currentRoute === '/dashboard' ? 'bg-slate-800 text-cyan-400' : 'text-slate-300'}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => handleNav('/platform')}
              className={`px-3 py-2 text-xs font-medium rounded-md text-left ${currentRoute === '/platform' ? 'bg-slate-800 text-cyan-400' : 'text-slate-300'}`}
            >
              Platform Overview
            </button>
            <button 
              onClick={() => handleNav('/reports')}
              className={`px-3 py-2 text-xs font-medium rounded-md text-left ${currentRoute === '/reports' ? 'bg-slate-800 text-cyan-400' : 'text-slate-300'}`}
            >
              Case Files
            </button>
          </div>

          <div className="pt-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Five Core Defenses
          </div>
          <div className="space-y-1">
            <button 
              onClick={() => handleNav('/scamshield')}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-md text-slate-200 hover:bg-slate-900"
            >
              <ShieldAlert className="h-4 w-4 text-rose-400" />
              <span>ScamShield AI</span>
            </button>
            <button 
              onClick={() => handleNav('/cybercare')}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-md text-slate-200 hover:bg-slate-900"
            >
              <Building2 className="h-4 w-4 text-emerald-400" />
              <span>CyberCare (Org Audits)</span>
            </button>
            <button 
              onClick={() => handleNav('/identityguard')}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-md text-slate-200 hover:bg-slate-900"
            >
              <UserCheck className="h-4 w-4 text-cyan-400" />
              <span>IdentityGuard (Impersonation)</span>
            </button>
            <button 
              onClick={() => handleNav('/communitysignal')}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-md text-slate-200 hover:bg-slate-900"
            >
              <Radio className="h-4 w-4 text-amber-400" />
              <span>CommunitySignal (Incident Map)</span>
            </button>
            <button 
              onClick={() => handleNav('/collectivedefense')}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-md text-slate-200 hover:bg-slate-900"
            >
              <Layers className="h-4 w-4 text-indigo-400" />
              <span>CollectiveDefense (Threat Library)</span>
            </button>
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <button 
              onClick={() => handleNav('/admin')}
              className="text-xs text-slate-400 hover:text-white"
            >
              Admin Governance
            </button>
            <button 
              onClick={() => handleNav('/methodology')}
              className="text-xs text-slate-400 hover:text-white"
            >
              Scoring Methodology
            </button>
            <button 
              onClick={() => handleNav('/settings')}
              className="text-xs text-slate-400 hover:text-white"
            >
              Settings
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
