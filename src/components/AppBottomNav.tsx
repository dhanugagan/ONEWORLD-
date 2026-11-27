import React from 'react';
import { 
  LayoutDashboard, 
  ShieldAlert, 
  Radio, 
  UserCheck, 
  PhoneCall,
  Menu
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface AppBottomNavProps {
  currentRoute: string;
  navigate: (route: string) => void;
}

export const AppBottomNav: React.FC<AppBottomNavProps> = ({ currentRoute, navigate }) => {
  const { playSound, setIsRoleModalOpen, t } = useApp();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-slate-800 bg-slate-950/95 backdrop-blur-lg px-2 py-1 shadow-2xl">
      <div className="flex items-center justify-around">
        {/* Dashboard */}
        <button
          onClick={() => {
            playSound('click');
            navigate('/dashboard');
          }}
          className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-medium transition-colors ${
            currentRoute === '/dashboard' || currentRoute === '/'
              ? 'text-cyan-400 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <LayoutDashboard className="h-5 w-5 mb-0.5" />
          <span>{t('nav.dashboard')}</span>
        </button>

        {/* Real-Time Live Monitor */}
        <button
          onClick={() => {
            playSound('scan');
            navigate('/realtime-monitor');
          }}
          className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-medium transition-colors ${
            currentRoute === '/realtime-monitor'
              ? 'text-cyan-400 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <div className="relative">
            <Radio className="h-5 w-5 mb-0.5" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
          </div>
          <span>Monitor</span>
        </button>

        {/* ScamShield Quick Defense */}
        <button
          onClick={() => {
            playSound('alert');
            navigate('/scamshield');
          }}
          className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-medium transition-colors ${
            currentRoute === '/scamshield'
              ? 'text-cyan-400 font-bold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShieldAlert className="h-5 w-5 mb-0.5 text-cyan-400" />
          <span>Triage</span>
        </button>

        {/* Role Control Center */}
        <button
          onClick={() => {
            playSound('click');
            setIsRoleModalOpen(true);
          }}
          className="flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-medium text-slate-400 hover:text-slate-200 transition-colors"
        >
          <UserCheck className="h-5 w-5 mb-0.5" />
          <span>RBAC</span>
        </button>

        {/* Emergency 1930 Helpline */}
        <a
          href="tel:1930"
          onClick={() => playSound('shield')}
          className="flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-medium text-amber-400 hover:text-amber-300 transition-colors"
          title="National Cyber Fraud Helpline 1930"
        >
          <PhoneCall className="h-5 w-5 mb-0.5" />
          <span>1930 Help</span>
        </a>
      </div>
    </div>
  );
};
