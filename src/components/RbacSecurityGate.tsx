import React from 'react';
import { ShieldAlert, Lock, ArrowRight, ShieldCheck, UserCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { ROLE_CLEARANCE_REGISTRY } from '../services/rbac';

interface RbacSecurityGateProps {
  requiredRole: UserRole;
  currentRole: UserRole;
  onElevate: (role: UserRole) => void;
  navigate: (route: string) => void;
}

export const RbacSecurityGate: React.FC<RbacSecurityGateProps> = ({
  requiredRole,
  currentRole,
  onElevate,
  navigate
}) => {
  const { playSound, t } = useApp();
  const reqConfig = ROLE_CLEARANCE_REGISTRY[requiredRole] || ROLE_CLEARANCE_REGISTRY.admin;
  const curConfig = ROLE_CLEARANCE_REGISTRY[currentRole] || ROLE_CLEARANCE_REGISTRY.citizen;

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="max-w-xl w-full rounded-2xl bg-slate-900 border border-rose-500/30 p-6 sm:p-8 space-y-6 shadow-2xl text-center">
        
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400">
          <Lock className="h-8 w-8 animate-pulse" />
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[11px] font-mono font-bold tracking-wider uppercase">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>RBAC Security Boundary Active</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Operational Clearance Required
          </h2>

          <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
            This operational sector requires <span className="text-cyan-300 font-bold">{reqConfig.tierName}</span>. Your current identity is assigned to <span className="text-emerald-300 font-bold">{curConfig.tierName}</span>.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-left space-y-2 text-xs font-mono">
          <div className="flex justify-between text-slate-400">
            <span>Required Role Clearance:</span>
            <span className="text-cyan-400 font-bold">{t(`role.${requiredRole}`)}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Current Role Clearance:</span>
            <span className="text-emerald-400 font-bold">{t(`role.${currentRole}`)}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Enforcement Protocol:</span>
            <span className="text-slate-300">Least-Privilege RBAC & Cryptographic Token Check</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => {
              playSound('success');
              onElevate(requiredRole);
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-cyan-500/30 cursor-pointer"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Elevate Clearance to {t(`role.${requiredRole}`)}</span>
          </button>

          <button
            onClick={() => {
              playSound('click');
              navigate('/dashboard');
            }}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
          >
            Return to Dashboard
          </button>
        </div>

      </div>
    </div>
  );
};
