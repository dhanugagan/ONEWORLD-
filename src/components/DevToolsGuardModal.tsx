import React from 'react';
import { ShieldAlert, Lock, AlertTriangle, EyeOff, X, Unlock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const DevToolsGuardModal: React.FC = () => {
  const { 
    isDevToolsModalOpen, 
    setIsDevToolsModalOpen, 
    tamperAttemptDetails, 
    antiTamperLocked, 
    setAntiTamperLocked,
    currentTheme,
    playSound
  } = useApp();

  if (!isDevToolsModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="w-full max-w-lg rounded-2xl bg-slate-900 border shadow-2xl overflow-hidden animate-scaleIn"
        style={{ borderColor: currentTheme.colors.primary }}
      >
        {/* Banner */}
        <div className="bg-gradient-to-r from-rose-950/80 to-slate-950 p-6 border-b border-rose-900/40 text-center relative">
          <button
            onClick={() => {
              playSound('click');
              setIsDevToolsModalOpen(false);
            }}
            className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/20 border border-rose-500/40 text-rose-400 mb-3 shadow-lg shadow-rose-500/20 animate-pulse">
            <ShieldAlert className="h-8 w-8" />
          </div>

          <span className="text-[10px] font-mono uppercase tracking-widest text-rose-400 px-2.5 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/30">
            TAMPER DEFENSE PROTOCOL ACTIVE
          </span>
          <h3 className="text-xl font-extrabold text-white mt-2">
            Inspection Intercepted
          </h3>
          <p className="text-xs text-rose-200/80 mt-1">
            ONEWORLD Client-Side Anti-Tamper & Content Integrity Shield
          </p>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-xs text-slate-300">
            <div className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Trigger Event:</div>
            <div className="text-rose-300">{tamperAttemptDetails || 'Unauthorized right-click or developer shortcut attempt.'}</div>
          </div>

          <div className="text-xs text-slate-300 space-y-2 leading-relaxed">
            <p>
              To protect community threat reports, private cyber assessments, and prevent automated indicator scraping, browser DevTools shortcuts and right-click menus are guarded in <strong>High-Security Mode</strong>.
            </p>
            <p className="text-slate-400">
              Authorized security researchers and system administrators may toggle this lock off using the role override below.
            </p>
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-slate-800">
            <div className="text-xs text-slate-400">
              Current Guard Status: <strong className={antiTamperLocked ? 'text-emerald-400' : 'text-amber-400'}>
                {antiTamperLocked ? 'ARMED & ACTIVE' : 'TEMPORARILY UNLOCKED'}
              </strong>
            </div>

            <button
              onClick={() => {
                const nextState = !antiTamperLocked;
                setAntiTamperLocked(nextState);
                playSound(nextState ? 'shield' : 'click');
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors cursor-pointer"
            >
              {antiTamperLocked ? (
                <>
                  <Unlock className="h-3.5 w-3.5 text-amber-400" />
                  <span>Analyst Unlock</span>
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Re-Lock Guard</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex justify-end">
          <button
            onClick={() => {
              playSound('click');
              setIsDevToolsModalOpen(false);
            }}
            className="px-5 py-2 rounded-lg text-xs font-bold text-slate-950 transition-all cursor-pointer shadow-md"
            style={{ backgroundColor: currentTheme.colors.primary }}
          >
            Acknowledge & Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
