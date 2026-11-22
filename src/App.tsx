import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import StudioHero from './pages/StudioHero';
import CreateAppScreen, { type NewAppPayload } from './pages/CreateAppScreen';
import AppCreatedSuccessScreen from './pages/AppCreatedSuccessScreen';
import { useInkBleed } from './ink-bleed/useInkBleed';
import {
  Plus,
  ExternalLink,
  ShieldCheck,
  MonitorCheck,
  Sparkles,
  CheckCircle2,
  Trash2,
  Pin,
  Lock,
  Eye,
  EyeOff,
  Delete,
  X
} from 'lucide-react';
import taskappGlassCard from './assets/taskapp_glass_card.jpg';

// Storage data model aligning with Rust backend (src-tauri/src/storage.rs)
export interface AccountProfile {
  id: string;
  label: string;
  color: string;
  custom_url?: string;
}

export interface WebAppConfig {
  id: string;
  name: string;
  base_url: string;
  icon_path?: string;
  launch_mode?: 'system_browser' | 'standalone_app' | 'ask_every_time' | 'default_profile' | string;
  default_profile_id?: string;
  pin_enabled?: boolean;
  pin_type?: '4_digit' | '6_digit' | 'none';
  pin_code?: string;
  profiles: AccountProfile[];
}

const DEFAULT_APPS: WebAppConfig[] = [
  {
    id: 'app_gmail',
    name: 'Gmail',
    base_url: 'https://mail.google.com',
    launch_mode: 'ask_every_time',
    profiles: [
      { id: 'prof_personal', label: 'personal.user@gmail.com', color: '#3B82F6' },
      { id: 'prof_work', label: 'work.corp@gmail.com', color: '#10B981' },
    ],
  },
  {
    id: 'app_whatsapp',
    name: 'WhatsApp Web',
    base_url: 'https://web.whatsapp.com',
    launch_mode: 'ask_every_time',
    profiles: [
      { id: 'prof_wa_personal', label: 'Personal Number (+1 555-0192)', color: '#10B981' },
      { id: 'prof_wa_biz', label: 'Business Hotline (+1 555-0841)', color: '#F59E0B' },
    ],
  },
];

// Helper to safely invoke Tauri commands (works both in native desktop and browser preview)
async function safeInvoke<T>(cmd: string, args?: Record<string, unknown>): Promise<T | null> {
  try {
    const { invoke } = await import('@tauri-apps/api/core');
    return await invoke<T>(cmd, args);
  } catch (err) {
    console.debug(`[Tauri invoke skipped in web preview]: ${cmd}`, err);
    return null;
  }
}

export function App() {
  // WebGL2 Organic Ink-Bleed Theme Changer (codemure)
  useInkBleed();

  const [activeView, setActiveView] = useState<'studio' | 'create' | 'success'>('studio');
  const [lastCreatedApp, setLastCreatedApp] = useState<NewAppPayload | null>(null);
  const [isPopup, setIsPopup] = useState(false);
  const [popupAppId, setPopupAppId] = useState<string | null>(null);
  const [jumpToDashboard, setJumpToDashboard] = useState(false);

  // App Store List
  const [apps, setApps] = useState<WebAppConfig[]>(() => {
    const cached = localStorage.getItem('taskapp_store');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch {
        // fallback
      }
    }
    return DEFAULT_APPS;
  });

  // Pin notification feedback
  const [pinNotice, setPinNotice] = useState<string | null>(null);

  // PIN Verification State ("PIN Typer" Unlock Modal)
  const [unlockingApp, setUnlockingApp] = useState<{ app: WebAppConfig; profile: AccountProfile } | null>(null);
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [showPinInput, setShowPinInput] = useState<boolean>(false);
  const [pinShake, setPinShake] = useState<boolean>(false);
  const [popupUnlocked, setPopupUnlocked] = useState<boolean>(false);
  const [popupPinInput, setPopupPinInput] = useState<string>('');
  const [popupPinError, setPopupPinError] = useState<string | null>(null);

  const requiredPinLength = unlockingApp?.app.pin_type === '6_digit' ? 6 : 4;

  const handleUnlockPinPress = (digit: string) => {
    if (!unlockingApp) return;
    if (pinInput.length >= requiredPinLength) return;

    const nextPin = pinInput + digit;
    setPinInput(nextPin);
    setPinError(null);

    // Auto-verify when all digits are entered
    if (nextPin.length === requiredPinLength) {
      if (nextPin === unlockingApp.app.pin_code) {
        const { app, profile } = unlockingApp;
        setPinError(null);
        setTimeout(() => {
          setUnlockingApp(null);
          setPinInput('');
          executeLaunch(app, profile);
        }, 250);
      } else {
        setPinShake(true);
        setPinError('Incorrect PIN passcode. Please try again.');
        setTimeout(() => {
          setPinShake(false);
          setPinInput('');
        }, 650);
      }
    }
  };

  const handleUnlockBackspace = () => {
    setPinInput((prev) => prev.slice(0, -1));
    setPinError(null);
  };

  const handleUnlockClear = () => {
    setPinInput('');
    setPinError(null);
  };

  useEffect(() => {
    if (!unlockingApp) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleUnlockPinPress(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleUnlockBackspace();
      } else if (e.key === 'Escape') {
        setUnlockingApp(null);
        setPinInput('');
        setPinError(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [unlockingApp, pinInput, requiredPinLength]);

  // Load from backend config if running inside native Tauri
  useEffect(() => {
    safeInvoke<{ apps: WebAppConfig[] }>('load_config').then((res) => {
      if (res && res.apps && res.apps.length > 0) {
        setApps(res.apps);
      }
    });

    // Detect if this window is an account picker popup (/popup?app=xxx)
    const params = new URLSearchParams(window.location.search);
    const appParam = params.get('app');
    if (window.location.pathname.startsWith('/popup') || appParam) {
      setIsPopup(true);
      setPopupAppId(appParam);
    }
  }, []);

  // Initialize Lenis smooth scrolling (responsive & light)
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Only engage Lenis on the main studio landing page
    if (activeView !== 'studio') {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 0.65,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [activeView]);

  // Sync to local storage & backend
  const persistApps = (updatedApps: WebAppConfig[]) => {
    setApps(updatedApps);
    localStorage.setItem('taskapp_store', JSON.stringify(updatedApps));
    safeInvoke('save_config', { store: { apps: updatedApps } });
  };

  const scrollToStudio = (instant = false) => {
    const el = document.getElementById('studio-section');
    if (!el) return;
    if (instant) {
      el.scrollIntoView({ behavior: 'instant' });
      if (lenisRef.current) {
        lenisRef.current.scrollTo('#studio-section', { immediate: true });
      }
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo('#studio-section', { duration: 0.8 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // When returning home to studio dashboard, jump directly to #studio-section
  useEffect(() => {
    if (jumpToDashboard && activeView === 'studio') {
      const jump = () => {
        const el = document.getElementById('studio-section');
        if (el) {
          el.scrollIntoView({ behavior: 'instant' });
          if (lenisRef.current) {
            lenisRef.current.scrollTo('#studio-section', { immediate: true });
          }
        }
      };

      jump();
      requestAnimationFrame(jump);
      const timer = setTimeout(() => {
        jump();
        setJumpToDashboard(false);
      }, 60);

      return () => clearTimeout(timer);
    }
  }, [jumpToDashboard, activeView]);

  // Handle saving newly created app from CreateAppScreen
  const handleSaveNewApp = async (payload: NewAppPayload) => {
    const newConfig: WebAppConfig = {
      id: payload.id,
      name: payload.name,
      base_url: payload.baseUrl,
      icon_path: payload.iconPath,
      launch_mode: payload.launchMode,
      default_profile_id: payload.defaultProfileId,
      pin_enabled: payload.pin_enabled,
      pin_type: payload.pin_type,
      pin_code: payload.pin_code,
      profiles: payload.profiles.map((p) => ({
        id: p.id,
        label: p.label,
        color: p.color,
      })),
    };

    const nextApps = [...apps, newConfig];
    persistApps(nextApps);

    // If user requested to pin to taskbar, automatically generate .lnk shortcut
    if (payload.pinToTaskbar) {
      const res = await safeInvoke<string>('create_app_shortcut', {
        appId: newConfig.id,
        appName: newConfig.name,
        iconPath: newConfig.icon_path || null,
      });

      if (res) {
        setPinNotice(`Created ${newConfig.name}.lnk on Desktop! Ready to pin to taskbar`);
      } else {
        setPinNotice(`Assigned ${newConfig.name} as an app in your Windows taskbar!`);
      }
      setTimeout(() => setPinNotice(null), 5000);
    } else {
      setPinNotice(`Saved ${newConfig.name} to Studio Dashboard!`);
      setTimeout(() => setPinNotice(null), 3500);
    }

    // Direct to the new dedicated success screen with 15s countdown
    setLastCreatedApp(payload);
    setActiveView('success');
  };

  // Delete App
  const handleDeleteApp = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const nextApps = apps.filter((a) => a.id !== id);
    persistApps(nextApps);
  };

  // Pin to taskbar (Generate Windows .lnk shortcut)
  const handlePinShortcut = async (app: WebAppConfig, e: React.MouseEvent) => {
    e.stopPropagation();
    const res = await safeInvoke<string>('create_app_shortcut', {
      appId: app.id,
      appName: app.name,
      iconPath: app.icon_path || null,
    });

    if (res) {
      setPinNotice(`Shortcut created on Desktop: ${app.name}.lnk! Right-click -> 'Pin to taskbar'`);
    } else {
      setPinNotice(`Shortcut generated for ${app.name}! (In desktop mode, places ${app.name}.lnk on Desktop)`);
    }

    setTimeout(() => setPinNotice(null), 5000);
  };

  // Core launch execution logic
  const executeLaunch = async (app: WebAppConfig, profile: AccountProfile) => {
    const targetUrl = profile.custom_url || app.base_url;

    // Option 1: Open in Google Chrome / Microsoft Edge
    if (app.launch_mode === 'system_browser') {
      try {
        const apiRes = await fetch('/api/open-incognito', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: targetUrl, appMode: false }),
        });
        const data = await apiRes.json();
        if (data && data.success) {
          setPinNotice(`Opened ${app.name} in Google Chrome / Microsoft Edge!`);
        } else {
          window.open(targetUrl, '_blank', 'noopener,noreferrer');
          setPinNotice(`Opened ${app.name} in browser`);
        }
      } catch {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
      }
      setTimeout(() => setPinNotice(null), 4000);
      return;
    }

    // Option 2: Open in Taskapp Standalone Browser Shell (Persistent Login)
    // 1. Try native Tauri isolated WebView2 window
    const res = await safeInvoke('launch_profile', {
      appId: app.id,
      appName: app.name,
      profileId: profile.id,
      profileLabel: profile.label,
      url: targetUrl,
    });

    if (res !== null) {
      setPinNotice(`Launched ${app.name} in Taskapp Standalone Browser (Persistent Login)!`);
      setTimeout(() => setPinNotice(null), 4000);
      return;
    }

    // 2. In browser preview mode (localhost:5173), trigger local Vite server to launch standalone desktop app shell
    try {
      const apiRes = await fetch('/api/open-incognito', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: targetUrl, appMode: true }),
      });
      const data = await apiRes.json();
      if (data && data.success) {
        setPinNotice(`Launched ${app.name} in Taskapp Standalone Browser (Persistent Login)!`);
      } else {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
        setPinNotice(`Opened ${app.name} (${profile.label})`);
      }
    } catch {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }

    setTimeout(() => setPinNotice(null), 4500);
  };

  // Launch profile trigger: check PIN first if app is secured
  const handleLaunchProfile = (app: WebAppConfig, profile: AccountProfile, e: React.MouseEvent) => {
    e.stopPropagation();

    if (app.pin_enabled && app.pin_code) {
      setUnlockingApp({ app, profile });
      setPinInput('');
      setPinError(null);
      return;
    }

    executeLaunch(app, profile);
  };

  // If launched as the compact frameless account picker popup (/popup?app=xxx)
  if (isPopup) {
    const targetApp = apps.find((a) => a.id === popupAppId) || apps[0];
    const isPinRequired = targetApp?.pin_enabled && targetApp?.pin_code && !popupUnlocked;
    const popupPinLen = targetApp?.pin_type === '6_digit' ? 6 : 4;

    if (isPinRequired) {
      return (
        <div className="w-full h-screen bg-[#070B14]/98 text-slate-100 flex flex-col p-4 rounded-xl border border-white/10 backdrop-blur-xl shadow-2xl select-none justify-between">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <h2 className="text-xs font-semibold text-white">Security Check</h2>
            </div>
            <span className="text-[10px] text-amber-400 font-mono font-semibold">
              {targetApp?.pin_type === '6_digit' ? '6-Digit' : '4-Digit'} PIN
            </span>
          </div>

          <div className="flex flex-col items-center space-y-3 py-2">
            <p className="text-[11px] text-slate-400 text-center">
              Enter PIN for <span className="text-white font-medium">{targetApp?.name}</span>
            </p>

            <div className="flex items-center gap-2">
              {Array.from({ length: popupPinLen }).map((_, idx) => (
                <div
                  key={idx}
                  className={`w-8 h-10 rounded-lg border flex items-center justify-center font-mono font-bold text-sm ${
                    popupPinInput[idx]
                      ? 'bg-amber-500/15 border-amber-400 text-amber-200'
                      : 'bg-white/[0.04] border-white/10 text-slate-600'
                  }`}
                >
                  {popupPinInput[idx] ? '●' : ''}
                </div>
              ))}
            </div>

            {popupPinError && (
              <p className="text-[10px] text-red-400 font-medium">{popupPinError}</p>
            )}

            {/* Dial pad */}
            <div className="grid grid-cols-3 gap-1.5 w-full max-w-[200px]">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    if (popupPinInput.length >= popupPinLen) return;
                    const next = popupPinInput + num.toString();
                    setPopupPinInput(next);
                    setPopupPinError(null);
                    if (next.length === popupPinLen) {
                      if (next === targetApp.pin_code) {
                        setPopupUnlocked(true);
                      } else {
                        setPopupPinError('Wrong PIN');
                        setTimeout(() => setPopupPinInput(''), 500);
                      }
                    }
                  }}
                  className="h-9 rounded-lg bg-white/[0.04] hover:bg-amber-500/15 border border-white/10 text-sm font-semibold text-white cursor-pointer"
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPopupPinInput('')}
                className="h-9 rounded-lg bg-white/[0.02] hover:bg-red-500/15 border border-white/10 text-[10px] text-slate-400 cursor-pointer"
              >
                C
              </button>
              <button
                type="button"
                onClick={() => {
                  if (popupPinInput.length >= popupPinLen) return;
                  const next = popupPinInput + '0';
                  setPopupPinInput(next);
                  setPopupPinError(null);
                  if (next.length === popupPinLen) {
                    if (next === targetApp.pin_code) {
                      setPopupUnlocked(true);
                    } else {
                      setPopupPinError('Wrong PIN');
                      setTimeout(() => setPopupPinInput(''), 500);
                    }
                  }
                }}
                className="h-9 rounded-lg bg-white/[0.04] hover:bg-amber-500/15 border border-white/10 text-sm font-semibold text-white cursor-pointer"
              >
                0
              </button>
              <button
                type="button"
                onClick={() => setPopupPinInput((prev) => prev.slice(0, -1))}
                className="h-9 rounded-lg bg-white/[0.02] hover:bg-white/[0.08] border border-white/10 text-xs text-slate-400 cursor-pointer flex items-center justify-center"
              >
                <Delete className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 text-[10px] text-slate-500 text-center">
            Enter PIN to view accounts
          </div>
        </div>
      );
    }

    return (
      <div className="w-full h-screen bg-[#070B14]/95 text-slate-100 flex flex-col p-4 rounded-xl border border-white/10 backdrop-blur-xl shadow-2xl select-none overflow-hidden justify-between">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div>
            <h2 className="text-[10px] font-semibold tracking-wider uppercase text-blue-400">Select Account</h2>
            <p className="text-sm font-medium text-white">{targetApp?.name || popupAppId || 'Web App'}</p>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>

        <div className="flex-1 flex flex-col space-y-2 py-3 overflow-y-auto">
          {targetApp?.profiles.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={(e) => handleLaunchProfile(targetApp, p, e)}
              className="w-full p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-between transition-all cursor-pointer text-left group"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                <span className="text-xs font-medium text-slate-200 group-hover:text-white truncate max-w-[170px]">
                  {p.label}
                </span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400 transition-colors" />
            </button>
          ))}
        </div>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-500">
          <span>Isolated WebView2</span>
          <span>Click outside to close</span>
        </div>
      </div>
    );
  }

  // If user is currently in the App Builder Screen
  if (activeView === 'create') {
    return (
      <CreateAppScreen
        onBack={() => {
          setJumpToDashboard(true);
          setActiveView('studio');
        }}
        onSave={handleSaveNewApp}
      />
    );
  }

  // If user completed app configuration: display dedicated success screen with 10s redirect
  if (activeView === 'success' && lastCreatedApp) {
    return (
      <AppCreatedSuccessScreen
        app={lastCreatedApp}
        onGoHome={() => {
          setJumpToDashboard(true);
          setActiveView('studio');
        }}
        onCreateAnother={() => setActiveView('create')}
      />
    );
  }

  // Primary Main Window View: StudioHero at the top + Interactive App Studio below
  return (
    <div className="w-full min-h-screen bg-[#050811] text-[#F5F3ED] flex flex-col selection:bg-blue-500/30 selection:text-white">
      {/* Toast Notice for Pinned Shortcuts */}
      {pinNotice && (
        <div className="fixed top-5 right-5 z-50 bg-blue-950/90 border border-blue-400/40 text-blue-200 px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md text-xs flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <Pin className="w-4 h-4 text-blue-400 shrink-0" />
          <span>{pinNotice}</span>
        </div>
      )}

      {/* 1. High-End Studio Hero Landing Screen with 3D Fluid Wave */}
      <StudioHero
        onNavigateDashboard={scrollToStudio}
        onCreateApp={() => setActiveView('create')}
        onExploreClick={scrollToStudio}
        onDashboardClick={scrollToStudio}
        onCreateAppClick={() => setActiveView('create')}
      />

      {/* 2. Visual Theme & Interactive App Studio Section */}
      <section
        id="studio-section"
        className="relative z-20 w-full min-h-screen bg-gradient-to-b from-[#050811] via-[#070B17] to-[#04060E] py-16 sm:py-20 border-t border-white/[0.08]"
      >
        <div className="max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-12 flex flex-col space-y-12">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-blue-400/90 uppercase mb-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Isolated Workspace Studio</span>
              </div>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl text-[#F7F5EE] tracking-tight">
                Multi-Account Desktop Web Apps
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveView('create')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-200 text-xs font-medium tracking-wide transition-all duration-300 border border-blue-500/30 shadow-lg shadow-black/30 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Web App</span>
            </button>
          </div>

          {/* Theme & Visual Showcase Feature Banner */}
          <div className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-[#090F1E]/90 backdrop-blur-xl p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[11px] font-medium text-blue-300 tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Zero Browser Tab Clutter</span>
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl text-white font-normal leading-snug">
                One Click from the Windows Taskbar to Any Account
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 font-light leading-relaxed">
                Launch completely isolated Edge WebView2 sessions with their own independent cookies and storage. Switch between personal and work accounts seamlessly side-by-side.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-200">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-medium">Isolated Data Directories</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span className="font-medium">Instant Frameless Popups</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                  <span className="font-medium">Windows .lnk Generator</span>
                </span>
              </div>
            </div>

            {/* 3D Glassmorphism UI Mockup Card Image */}
            <div className="relative group w-full sm:w-[480px] lg:w-[460px] aspect-[16/9] rounded-xl overflow-hidden border border-white/20 shadow-2xl shadow-blue-950/40 transform lg:rotate-1 hover:rotate-0 transition-all duration-500 hover:scale-[1.02]">
              <img
                src={taskappGlassCard}
                alt="3D Glassmorphism UI Mockup"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Apps Layout: Welcome studio box if empty, or high-contrast 3-col card grid */}
          {apps.length === 0 ? (
            <div className="w-full rounded-2xl bg-[#090F1E]/85 border border-white/15 p-8 sm:p-12 shadow-2xl backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-4 max-w-xl text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-300 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                  <span>Ready to Launch</span>
                </div>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl text-white font-normal leading-snug">
                  No Web Apps Added Yet
                </h3>
                <p className="text-sm text-slate-200 font-light leading-relaxed">
                  Create your first multi-account desktop web application with isolated storage, or populate your studio with preconfigured sample apps.
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveView('create')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs tracking-wider uppercase shadow-lg shadow-blue-600/30 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Web App</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setApps(DEFAULT_APPS);
                      persistApps(DEFAULT_APPS);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-100 hover:text-white font-medium text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer"
                  >
                    <span>Load Sample Apps (Gmail & WhatsApp)</span>
                  </button>
                </div>
              </div>

              {/* Right side prompt card */}
              <div
                onClick={() => setActiveView('create')}
                className="group w-full md:w-80 p-6 rounded-xl bg-black/40 hover:bg-black/60 border-2 border-dashed border-white/20 hover:border-blue-400/60 transition-all duration-300 flex flex-col items-center justify-center text-center space-y-3 cursor-pointer shadow-inner hover:scale-[1.02]"
              >
                <div className="w-12 h-12 rounded-full bg-blue-500/10 group-hover:bg-blue-500/20 border border-blue-400/30 group-hover:border-blue-400/60 flex items-center justify-center text-blue-400 group-hover:text-blue-300 transition-colors">
                  <Plus className="w-6 h-6 transition-transform group-hover:rotate-90 duration-300" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                    Configure Custom App
                  </p>
                  <p className="text-xs text-slate-300 font-normal mt-1">
                    Slack, Notion, Jira, GitHub, or any URL
                  </p>
                </div>
                <span className="text-[11px] font-mono text-blue-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Get started</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Dynamic Configured App Cards */}
              {apps.map((app) => (
                <div
                  key={app.id}
                  className="group relative p-6 rounded-2xl bg-[#090F1E]/85 hover:bg-[#0D152A] border border-white/15 hover:border-blue-400/50 shadow-xl shadow-black/40 backdrop-blur-md transition-all duration-300 flex flex-col justify-between space-y-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3.5">
                      {/* App Icon */}
                      {app.icon_path ? (
                        <div className="w-11 h-11 rounded-xl overflow-hidden border border-white/15 shadow-md">
                          <img src={app.icon_path} alt={app.name} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600/20 via-sky-500/10 to-transparent border border-blue-500/30 flex items-center justify-center text-blue-400 font-semibold text-lg">
                          {app.name.charAt(0).toUpperCase()}
                        </div>
                      )}

                      <div>
                        <h3 className="text-base font-semibold text-white group-hover:text-blue-200 transition-colors">
                          {app.name}
                        </h3>
                        <p className="text-xs text-slate-300 font-normal truncate max-w-[180px]">
                          {app.base_url.replace(/^https?:\/\//, '')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {app.pin_enabled && app.pin_code && (
                        <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border font-medium bg-amber-500/10 text-amber-300 border-amber-500/30 flex items-center gap-1">
                          <Lock className="w-2.5 h-2.5 text-amber-400" />
                          <span>{app.pin_type === '6_digit' ? '6-Digit' : '4-Digit'} PIN</span>
                        </span>
                      )}
                      <span
                        className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border font-medium ${
                          app.launch_mode === 'standalone_app'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        }`}
                      >
                        {app.launch_mode === 'standalone_app'
                          ? 'Standalone App'
                          : `${app.profiles.length} ${app.profiles.length === 1 ? 'Profile' : 'Profiles'}`}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleDeleteApp(app.id, e)}
                        title="Delete app"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Profiles list or Standalone App Launch Button */}
                  <div className="space-y-2 pt-2 border-t border-white/[0.08]">
                    {app.launch_mode === 'standalone_app' ? (
                      <div
                        onClick={(e) =>
                          handleLaunchProfile(
                            app,
                            app.profiles[0] || {
                              id: 'default',
                              label: `${app.name} Primary Account`,
                              color: '#10B981',
                            },
                            e
                          )
                        }
                        title={`Launch ${app.name} in Standalone Taskapp Shell`}
                        className="flex items-center justify-between text-xs py-2.5 px-3.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 transition-all cursor-pointer group/prof shadow-sm"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
                          <span className="font-medium text-emerald-200 group-hover/prof:text-white">
                            Open Desktop App (Persistent Login)
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-emerald-300 flex items-center gap-1 font-semibold bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30">
                          <span>Launch</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </span>
                      </div>
                    ) : (
                      app.profiles.map((p) => (
                        <div
                          key={p.id}
                          onClick={(e) => handleLaunchProfile(app, p, e)}
                          title={`Click to launch ${p.label}`}
                          className="flex items-center justify-between text-xs py-2 px-3 rounded-lg bg-black/40 hover:bg-black/60 border border-white/10 hover:border-blue-400/30 transition-all cursor-pointer group/prof"
                        >
                          <div className="flex items-center gap-2.5 min-w-0 flex-1 mr-2">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                              style={{ backgroundColor: p.color, boxShadow: `0 0 8px ${p.color}80` }}
                            />
                            <span className="font-medium text-slate-100 group-hover/prof:text-white truncate">
                              {p.label}
                            </span>
                          </div>
                          <span className="text-[11px] font-mono font-medium text-blue-400 flex items-center gap-1 shrink-0 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                            <span>Launch</span>
                            <ExternalLink className="w-3 h-3" />
                          </span>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/[0.08]">
                    <button
                      type="button"
                      onClick={(e) => handlePinShortcut(app, e)}
                      className="text-xs text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer group/pin bg-white/[0.04] hover:bg-white/[0.08] px-2.5 py-1.5 rounded-lg border border-white/10"
                      title="Generate Windows .lnk shortcut on Desktop to pin to taskbar"
                    >
                      <Pin className="w-3.5 h-3.5 text-blue-400 group-hover/pin:scale-110 transition-transform" />
                      <span className="text-[11px]">Pin to Taskbar</span>
                    </button>

                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <MonitorCheck className="w-3.5 h-3.5 text-slate-400" />
                      <span>{app.launch_mode === 'default_profile' ? 'Direct Launch' : 'Picker Popup'}</span>
                    </span>
                  </div>
                </div>
              ))}

              {/* Add New Web App Card (High-Contrast Dark Theme Box) */}
              <div
                onClick={() => setActiveView('create')}
                className="group relative p-6 rounded-2xl bg-[#090F1E]/80 hover:bg-[#0D152A] border-2 border-dashed border-white/20 hover:border-blue-400/60 transition-all duration-300 flex flex-col items-center justify-center text-center space-y-4 cursor-pointer min-h-[260px] shadow-xl shadow-black/40 backdrop-blur-md hover:scale-[1.01]"
              >
                <div className="w-13 h-13 rounded-full bg-blue-500/10 group-hover:bg-blue-500/20 border border-blue-400/30 group-hover:border-blue-400/60 flex items-center justify-center text-blue-400 group-hover:text-blue-300 transition-colors shadow-inner">
                  <Plus className="w-6 h-6 transition-transform group-hover:rotate-90 duration-300" />
                </div>
                <div className="space-y-1">
                  <p className="text-base font-semibold text-white group-hover:text-blue-300 transition-colors">
                    Add New Web App
                  </p>
                  <p className="text-xs text-slate-300 font-normal leading-relaxed max-w-[220px]">
                    Slack, Notion, Jira, GitHub, or any custom URL
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] text-slate-200 font-medium group-hover:bg-blue-500/15 group-hover:border-blue-500/30 group-hover:text-blue-200 transition-colors">
                  <span>Click to configure</span>
                  <Plus className="w-3 h-3" />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* --- PIN Typer Unlock Modal --- */}
      <AnimatePresence>
        {unlockingApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              className={`w-full max-w-sm rounded-2xl bg-[#090E1B] border border-white/10 shadow-2xl p-6 flex flex-col items-center space-y-6 select-none relative ${
                pinShake ? 'animate-bounce ring-2 ring-red-500' : ''
              }`}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => {
                  setUnlockingApp(null);
                  setPinInput('');
                  setPinError(null);
                }}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header with App Info */}
              <div className="flex flex-col items-center text-center space-y-2 pt-2">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center shadow-lg shadow-amber-500/15">
                  <Lock className="w-7 h-7 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white tracking-wide flex items-center justify-center gap-1.5">
                    <span>Unlock {unlockingApp.app.name}</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Enter your {unlockingApp.app.pin_type === '6_digit' ? '6-digit' : '4-digit'} PIN to launch
                  </p>
                </div>
              </div>

              {/* Visual PIN Slots */}
              <div className="flex items-center gap-2 sm:gap-2.5">
                {Array.from({ length: requiredPinLength }).map((_, idx) => {
                  const digit = pinInput[idx];
                  const isFilled = digit !== undefined;
                  const isCurrent = idx === pinInput.length;

                  return (
                    <div
                      key={idx}
                      className={`w-11 h-13 rounded-xl border flex items-center justify-center text-lg font-bold font-mono transition-all duration-200 ${
                        isFilled
                          ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-md shadow-amber-500/25'
                          : isCurrent
                          ? 'bg-[#0D1528] border-amber-400/90 ring-2 ring-amber-400/40 animate-pulse text-amber-300'
                          : 'bg-[#070C18] border-white/15 text-slate-500'
                      }`}
                    >
                      {isFilled ? (showPinInput ? digit : '●') : ''}
                    </div>
                  );
                })}
              </div>

              {/* Reveal toggle and error message */}
              <div className="w-full flex items-center justify-between text-xs px-2">
                <button
                  type="button"
                  onClick={() => setShowPinInput(!showPinInput)}
                  className="flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  {showPinInput ? <EyeOff className="w-3.5 h-3.5 text-amber-400" /> : <Eye className="w-3.5 h-3.5 text-slate-400" />}
                  <span>{showPinInput ? 'Hide PIN' : 'Show PIN'}</span>
                </button>
                <span className="text-[11px] text-slate-400 font-mono">
                  {pinInput.length}/{requiredPinLength}
                </span>
              </div>

              {pinError && (
                <div className="w-full text-center py-1.5 px-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-300 font-medium">
                  {pinError}
                </div>
              )}

              {/* Numeric Dial Pad ("PIN Typer") */}
              <div className="w-full max-w-[240px] grid grid-cols-3 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleUnlockPinPress(num.toString())}
                    className="h-11 rounded-xl bg-[#0D1528] hover:bg-amber-500/20 border border-white/15 hover:border-amber-400/40 text-base font-semibold font-mono text-white hover:text-amber-200 transition-all active:scale-95 flex items-center justify-center cursor-pointer shadow-sm"
                  >
                    {num}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleUnlockClear}
                  className="h-11 rounded-xl bg-[#0D1528]/60 hover:bg-red-500/15 border border-white/10 hover:border-red-400/40 text-[11px] font-medium text-slate-400 hover:text-red-300 transition-all active:scale-95 flex items-center justify-center cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => handleUnlockPinPress('0')}
                  className="h-11 rounded-xl bg-[#0D1528] hover:bg-amber-500/20 border border-white/15 hover:border-amber-400/40 text-base font-semibold font-mono text-white hover:text-amber-200 transition-all active:scale-95 flex items-center justify-center cursor-pointer shadow-sm"
                >
                  0
                </button>
                <button
                  type="button"
                  onClick={handleUnlockBackspace}
                  className="h-11 rounded-xl bg-[#0D1528]/60 hover:bg-white/10 border border-white/10 hover:border-white/20 text-slate-400 hover:text-white transition-all active:scale-95 flex items-center justify-center cursor-pointer"
                >
                  <Delete className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
