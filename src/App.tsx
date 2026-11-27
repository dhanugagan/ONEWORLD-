/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { LandingPage } from './pages/LandingPage';
import { PlatformPage } from './pages/PlatformPage';
import { DashboardPage } from './pages/DashboardPage';
import { ScamShieldPage } from './pages/ScamShieldPage';
import { CyberCarePage } from './pages/CyberCarePage';
import { IdentityGuardPage } from './pages/IdentityGuardPage';
import { CommunitySignalPage } from './pages/CommunitySignalPage';
import { CollectiveDefensePage } from './pages/CollectiveDefensePage';
import { ReportsPage } from './pages/ReportsPage';
import { OrganizationsPage } from './pages/OrganizationsPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { SettingsPage } from './pages/SettingsPage';
import { AdminPage } from './pages/AdminPage';
import { MethodologyPage } from './pages/MethodologyPage';
import { LegalPage } from './pages/LegalPage';
import { RealTimeMonitorPage } from './pages/RealTimeMonitorPage';

// Security, Theme, PWA & Audio Modals & Floating Hub
import { ThemeStoreModal } from './components/ThemeStoreModal';
import { SecurityAuditModal } from './components/SecurityAuditModal';
import { DevToolsGuardModal } from './components/DevToolsGuardModal';
import { Cinematic3DIntroModal } from './components/Cinematic3DIntroModal';
import { QuickDefenseHub } from './components/QuickDefenseHub';
import { RoleControlCenterModal } from './components/RoleControlCenterModal';
import { TacticalRoleHUD } from './components/TacticalRoleHUD';
import { PwaInstallPrompt } from './components/PwaInstallPrompt';
import { AppBottomNav } from './components/AppBottomNav';
import { RbacSecurityGate } from './components/RbacSecurityGate';
import { canAccessRoute } from './services/rbac';
import { UserRole } from './types';

function AppLayout({
  currentRoute,
  navigate,
  renderCurrentPage
}: {
  currentRoute: string;
  navigate: (path: string) => void;
  renderCurrentPage: () => React.ReactNode;
}) {
  const { activeBackground, currentTheme } = useApp();

  return (
    <div 
      className="min-h-screen flex flex-col text-slate-100 font-sans selection:bg-cyan-500/20 selection:text-cyan-300 relative transition-colors duration-300 pb-16 md:pb-0"
      style={{ backgroundColor: currentTheme.colors.background }}
    >
      {/* Dynamic AI Cybersecurity Background Wallpaper Layer */}
      {activeBackground.type === 'image' && activeBackground.url && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-25 transition-opacity duration-1000">
          <img 
            src={activeBackground.url}
            alt={activeBackground.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(2,6,23,0.85)_100%)]" />
        </div>
      )}

      {/* Cyber Grid Scanning Pattern */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

      {/* Foreground Content */}
      <div className="relative z-10 flex flex-col flex-1">
        <Navbar currentRoute={currentRoute} navigate={navigate} />
        <PwaInstallPrompt />
        <TacticalRoleHUD />
        <main className="flex-1">
          {renderCurrentPage()}
        </main>
        <Footer navigate={navigate} />
      </div>

      {/* Global Security & Innovation Modals */}
      <ThemeStoreModal />
      <SecurityAuditModal />
      <DevToolsGuardModal />
      <Cinematic3DIntroModal />
      <RoleControlCenterModal />
      <QuickDefenseHub navigate={navigate} />

      {/* Mobile App Dock Bottom Navigation */}
      <AppBottomNav currentRoute={currentRoute} navigate={navigate} />
    </div>
  );
}

function MainRouter({
  currentRoute,
  navigate
}: {
  currentRoute: string;
  navigate: (path: string) => void;
}) {
  const { currentUser, setCurrentRole } = useApp();

  const handleElevateRole = (newRole: UserRole) => {
    setCurrentRole(newRole);
  };

  const renderCurrentPage = () => {
    // Check RBAC Route Clearance
    if (currentRoute === '/admin' && currentUser.role !== 'admin') {
      return (
        <RbacSecurityGate
          requiredRole="admin"
          currentRole={currentUser.role}
          onElevate={handleElevateRole}
          navigate={navigate}
        />
      );
    }

    if (currentRoute === '/organizations' && currentUser.role === 'citizen') {
      return (
        <RbacSecurityGate
          requiredRole="org_lead"
          currentRole={currentUser.role}
          onElevate={handleElevateRole}
          navigate={navigate}
        />
      );
    }

    switch (currentRoute) {
      case '/':
        return <LandingPage navigate={navigate} />;
      case '/platform':
        return <PlatformPage navigate={navigate} />;
      case '/dashboard':
        return <DashboardPage navigate={navigate} />;
      case '/scamshield':
        return <ScamShieldPage navigate={navigate} />;
      case '/cybercare':
        return <CyberCarePage navigate={navigate} />;
      case '/identityguard':
        return <IdentityGuardPage navigate={navigate} />;
      case '/communitysignal':
        return <CommunitySignalPage navigate={navigate} />;
      case '/collectivedefense':
        return <CollectiveDefensePage navigate={navigate} />;
      case '/reports':
        return <ReportsPage navigate={navigate} />;
      case '/organizations':
        return <OrganizationsPage navigate={navigate} />;
      case '/notifications':
        return <NotificationsPage navigate={navigate} />;
      case '/settings':
        return <SettingsPage navigate={navigate} />;
      case '/admin':
        return <AdminPage navigate={navigate} />;
      case '/methodology':
        return <MethodologyPage navigate={navigate} />;
      case '/realtime-monitor':
        return <RealTimeMonitorPage navigate={navigate} />;
      case '/privacy':
        return <LegalPage type="privacy" navigate={navigate} />;
      case '/terms':
        return <LegalPage type="terms" navigate={navigate} />;
      default:
        return <LandingPage navigate={navigate} />;
    }
  };

  return (
    <AppLayout 
      currentRoute={currentRoute} 
      navigate={navigate} 
      renderCurrentPage={renderCurrentPage} 
    />
  );
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  // Sync route with browser history
  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentRoute(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppProvider>
      <MainRouter currentRoute={currentRoute} navigate={navigate} />
    </AppProvider>
  );
}
