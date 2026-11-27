/**
 * ONEWORLD Cyber Theme Engine & Theme Store
 * Dynamically updates CSS custom properties across headings, body text, deadline markers, backgrounds, and accents
 */

export interface CyberBackground {
  id: string;
  name: string;
  badge: string;
  type: 'image' | 'gradient';
  url?: string;
  previewBg: string;
}

export const AI_BACKGROUNDS: CyberBackground[] = [
  {
    id: 'ai_matrix',
    name: 'Neural Defense Matrix',
    badge: 'AI 3D Hologram',
    type: 'image',
    url: '/src/assets/images/ai_cyber_matrix_1791888986004.jpg',
    previewBg: 'from-cyan-950 via-slate-900 to-black'
  },
  {
    id: 'cyber_soc',
    name: 'Planetary Threat Grid',
    badge: 'Global Cyber SOC',
    type: 'image',
    url: '/src/assets/images/cyber_soc_terminal_1791888986615.jpg',
    previewBg: 'from-blue-950 via-indigo-950 to-black'
  },
  {
    id: 'shield_hero',
    name: 'Cyber Shield Operations',
    badge: 'Defense Command',
    type: 'image',
    url: '/src/assets/images/cyber_shield_hero_1791800477538.jpg',
    previewBg: 'from-sky-950 via-slate-900 to-black'
  },
  {
    id: 'role_matrix',
    name: '5-Role Cyber Command Deck',
    badge: 'RBAC Hologram',
    type: 'image',
    url: '/src/assets/images/cyber_role_matrix_1791909329760.jpg',
    previewBg: 'from-cyan-950 via-indigo-950 to-black'
  },
  {
    id: 'attack_defense',
    name: 'Quantum Attack & Defense Deck',
    badge: '3D Simulation',
    type: 'image',
    url: '/src/assets/images/cyber_attack_defense_1791909330039.jpg',
    previewBg: 'from-orange-950 via-slate-900 to-black'
  },
  {
    id: 'radar_map',
    name: 'Threat Radar Telemetry',
    badge: 'Sensor Network',
    type: 'image',
    url: '/src/assets/images/threat_radar_map_1791800489813.jpg',
    previewBg: 'from-teal-950 via-slate-900 to-black'
  },
  {
    id: 'matrix_grid',
    name: 'Cyber Hex Matrix',
    badge: 'Tactical Grid',
    type: 'gradient',
    previewBg: 'from-emerald-950 via-slate-950 to-black'
  },
  {
    id: 'obsidian_void',
    name: 'Obsidian Deep Space',
    badge: 'Minimalist Void',
    type: 'gradient',
    previewBg: 'from-slate-950 via-black to-slate-950'
  }
];

export interface CyberTheme {
  id: string;
  name: string;
  badge: string;
  colors: {
    primary: string;       // Accent / glowing elements (e.g. #06b6d4)
    primaryHover: string;
    heading: string;       // Headings text color (e.g. #ffffff)
    body: string;          // Main body paragraphs (e.g. #cbd5e1)
    deadline: string;      // Urgent timers, countdowns & alerts (e.g. #fbbf24)
    background: string;    // Main page base background (e.g. #070b14)
    cardBg: string;        // Surface/Card panels (e.g. #0b1329)
    cardBorder: string;    // Borders (e.g. #1e293b)
    glow: string;          // Glow shadow color
  };
}

export const THEME_PRESETS: CyberTheme[] = [
  {
    id: 'cyber_cyan',
    name: 'Cyber Neon Cyan',
    badge: 'Default Core',
    colors: {
      primary: '#06b6d4',
      primaryHover: '#22d3ee',
      heading: '#ffffff',
      body: '#cbd5e1',
      deadline: '#fbbf24',
      background: '#070b14',
      cardBg: '#0b1329',
      cardBorder: '#1e293b',
      glow: 'rgba(6, 182, 212, 0.25)'
    }
  },
  {
    id: 'emerald_shield',
    name: 'Emerald Shield',
    badge: 'Clinical & Eco Defense',
    colors: {
      primary: '#10b981',
      primaryHover: '#34d399',
      heading: '#e6fffa',
      body: '#c6f6d5',
      deadline: '#f59e0b',
      background: '#04130d',
      cardBg: '#092117',
      cardBorder: '#134e3a',
      glow: 'rgba(16, 185, 129, 0.25)'
    }
  },
  {
    id: 'crimson_alert',
    name: 'Crimson Threat Alert',
    badge: 'SOC Red Team',
    colors: {
      primary: '#f43f5e',
      primaryHover: '#fb7185',
      heading: '#fff1f2',
      body: '#fecdd3',
      deadline: '#fbbf24',
      background: '#130508',
      cardBg: '#210c12',
      cardBorder: '#4c111e',
      glow: 'rgba(244, 63, 94, 0.25)'
    }
  },
  {
    id: 'amethyst_synth',
    name: 'Amethyst Synthwave',
    badge: 'Deep Intelligence',
    colors: {
      primary: '#8b5cf6',
      primaryHover: '#a78bfa',
      heading: '#f5f3ff',
      body: '#ddd6fe',
      deadline: '#f43f5e',
      background: '#0d071d',
      cardBg: '#190e33',
      cardBorder: '#3b1d6d',
      glow: 'rgba(139, 92, 246, 0.25)'
    }
  },
  {
    id: 'solar_amber',
    name: 'Solar Amber Defense',
    badge: 'Industrial Critical Ops',
    colors: {
      primary: '#f59e0b',
      primaryHover: '#fbbf24',
      heading: '#fffbeb',
      body: '#fde68a',
      deadline: '#ef4444',
      background: '#140e04',
      cardBg: '#241a08',
      cardBorder: '#4d3408',
      glow: 'rgba(245, 158, 11, 0.25)'
    }
  },
  {
    id: 'matrix_terminal',
    name: 'Matrix Terminal Green',
    badge: 'Cyber Matrix Terminal',
    colors: {
      primary: '#22c55e',
      primaryHover: '#4ade80',
      heading: '#f0fdf4',
      body: '#bbf7d0',
      deadline: '#eab308',
      background: '#021206',
      cardBg: '#05230c',
      cardBorder: '#14532d',
      glow: 'rgba(34, 197, 94, 0.25)'
    }
  },
  {
    id: 'cyberpunk_ultraviolet',
    name: 'Cyberpunk Ultraviolet',
    badge: 'Neon City Pulse',
    colors: {
      primary: '#ec4899',
      primaryHover: '#f472b6',
      heading: '#fdf2f8',
      body: '#fbcfe8',
      deadline: '#06b6d4',
      background: '#160212',
      cardBg: '#280721',
      cardBorder: '#5b1049',
      glow: 'rgba(236, 72, 153, 0.25)'
    }
  },
  {
    id: 'obsidian_mono',
    name: 'Obsidian Stealth Tactical',
    badge: 'Stealth High-Contrast',
    colors: {
      primary: '#38bdf8',
      primaryHover: '#7dd3fc',
      heading: '#ffffff',
      body: '#e2e8f0',
      deadline: '#fb923c',
      background: '#020617',
      cardBg: '#090d16',
      cardBorder: '#1e293b',
      glow: 'rgba(56, 189, 248, 0.15)'
    }
  }
];

export function applyTheme(theme: CyberTheme): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--color-primary', theme.colors.primary);
  root.style.setProperty('--color-primary-hover', theme.colors.primaryHover);
  root.style.setProperty('--color-heading', theme.colors.heading);
  root.style.setProperty('--color-body', theme.colors.body);
  root.style.setProperty('--color-deadline', theme.colors.deadline || '#fbbf24');
  root.style.setProperty('--color-bg-base', theme.colors.background);
  root.style.setProperty('--color-card-bg', theme.colors.cardBg);
  root.style.setProperty('--color-card-border', theme.colors.cardBorder);
  root.style.setProperty('--color-glow', theme.colors.glow);
  document.body.style.backgroundColor = theme.colors.background;
}
