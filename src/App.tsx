import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StudioHero from './pages/StudioHero';
import CreateAppScreen, { type NewAppPayload } from './pages/CreateAppScreen';
import AppCreatedSuccessScreen from './pages/AppCreatedSuccessScreen';
import FeaturesScreen from './pages/FeaturesScreen';
import PhilosophyScreen from './pages/PhilosophyScreen';
import CreativeStudioPhilosophy from './components/CreativeStudioPhilosophy';
import TransparentNavbar from './components/TransparentNavbar';
import { ChromeIcon, EdgeIcon } from './components/BrowserIcons';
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
  X,
  Search,
  SlidersHorizontal,
  Settings,
  ArrowRight,
  ArrowUp,
  Layers,
  Radio,
  Database,
} from 'lucide-react';
import taskappGlassCard from './assets/taskapp_glass_card.jpg';
import heroFluidWave from './assets/hero_fluid_wave.jpg';
import lightFluidWave from './assets/light_fluid_wave.jpg';
import SettingsModal, { type AppSettings, DEFAULT_SETTINGS } from './components/SettingsModal';
import { inkParams } from './ink-bleed/gl/params';
import { convertImageToIcoBase64 } from './utils/iconToIco';

/// Maximum apps supported for a single user (up to 100 apps)
export const MAX_APPS_LIMIT = 100;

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
  launch_policy?: 'ask_every_time' | 'always_launch_specific' | string;
  browser_preference?: 'chrome' | 'edge' | 'ask_every_time' | string;
  default_profile_id?: string;
  pin_enabled?: boolean;
  pin_type?: '4_digit' | '6_digit' | 'none';
  pin_code?: string;
  profiles: AccountProfile[];
}

export { ChromeIcon, EdgeIcon };

export function prepareAccountUrl(baseUrl: string, accountEmail?: string): string {
  if (!baseUrl) return '';
  let url = baseUrl.trim();
  if (!/^https?:\/\//i.test(url)) {
    url = `https://${url}`;
  }
  if (!accountEmail || !accountEmail.trim()) {
    return url;
  }

  const cleanEmail = accountEmail.trim();

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();

    // Check for Google services
    if (host.includes('google.com') || host.includes('gmail.com') || host.includes('youtube.com')) {
      if (host.includes('mail.google.com')) {
        const mailUrl = `https://mail.google.com/mail/u/?authuser=${encodeURIComponent(cleanEmail)}`;
        return `https://accounts.google.com/AccountChooser?Email=${encodeURIComponent(cleanEmail)}&continue=${encodeURIComponent(mailUrl)}`;
      } else if (host.includes('drive.google.com')) {
        const driveUrl = `https://drive.google.com/drive/u/?authuser=${encodeURIComponent(cleanEmail)}`;
        return `https://accounts.google.com/AccountChooser?Email=${encodeURIComponent(cleanEmail)}&continue=${encodeURIComponent(driveUrl)}`;
      } else {
        return `https://accounts.google.com/AccountChooser?Email=${encodeURIComponent(cleanEmail)}&continue=${encodeURIComponent(url)}`;
      }
    }

    // Microsoft services
    if (host.includes('live.com') || host.includes('office.com') || host.includes('microsoft.com')) {
      const sep = url.includes('?') ? '&' : '?';
      return `${url}${sep}login_hint=${encodeURIComponent(cleanEmail)}`;
    }
  } catch {
    // URL parsing fallback
  }

  return url;
}

export async function launchInSystemBrowser(
  url: string,
  email?: string,
  browser?: 'chrome' | 'edge' | 'ask_every_time' | string
): Promise<boolean> {
  const chosenBrowser = browser === 'edge' ? 'edge' : 'chrome';

  // 1. Try native Tauri command (Rust backend)
  const tauriRes = await safeInvoke('launch_system_browser', {
    url,
    email: email || null,
    browser: chosenBrowser,
  });
  if (tauriRes !== null) {
    return true;
  }

  // 2. Try Vite dev server API
  try {
    const res = await fetch('/api/launch-system-browser', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, email, browser: chosenBrowser }),
    });
    const data = await res.json();
    if (data && data.success) {
      return true;
    }
  } catch { }

  // 3. Fallback: browser window.open with prepared AccountChooser URL
  const target = prepareAccountUrl(url, email);
  window.open(target, '_blank', 'noopener,noreferrer');
  return true;
}

const DEFAULT_APPS: WebAppConfig[] = [
  {
    id: 'app_gmail',
    name: 'Gmail',
    base_url: 'https://mail.google.com',
    launch_mode: 'system_browser',
    browser_preference: 'ask_every_time',
    profiles: [
      { id: 'prof_personal', label: 'personal.user@gmail.com', color: '#3B82F6' },
      { id: 'prof_work', label: 'work.corp@gmail.com', color: '#10B981' },
    ],
  },
  {
    id: 'app_whatsapp',
    name: 'WhatsApp Web',
    base_url: 'https://web.whatsapp.com',
    launch_mode: 'system_browser',
    browser_preference: 'chrome',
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

  const [activeView, setActiveView] = useState<'studio' | 'create' | 'success' | 'features' | 'philosophy'>('studio');
  const [lastCreatedApp, setLastCreatedApp] = useState<NewAppPayload | null>(null);
  const [isPopup, setIsPopup] = useState(false);
  const [popupAppId, setPopupAppId] = useState<string | null>(null);
  const [isConfigLoaded, setIsConfigLoaded] = useState(false);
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

  // Search & Filter state for 100 apps Studio Dashboard
  const [dashboardSearch, setDashboardSearch] = useState<string>('');
  const [dashboardFilter, setDashboardFilter] = useState<'all' | 'standalone' | 'multi' | 'pin'>('all');

  // Filter apps for 100-apps Dashboard Search and Filter (memoized for high-performance rendering)
  const filteredApps = useMemo(() => {
    const q = dashboardSearch.toLowerCase().trim();
    return apps.filter((app) => {
      const matchSearch =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.base_url.toLowerCase().includes(q) ||
        app.profiles.some((p) => p.label.toLowerCase().includes(q));

      if (!matchSearch) return false;

      if (dashboardFilter === 'standalone') return app.launch_mode === 'standalone_app';
      if (dashboardFilter === 'multi') return app.launch_mode !== 'standalone_app';
      if (dashboardFilter === 'pin') return Boolean(app.pin_enabled && app.pin_code);
      return true;
    });
  }, [apps, dashboardSearch, dashboardFilter]);

  // Studio Settings Modal State & Persistent Settings
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [settings, setSettings] = useState<AppSettings>(() => {
    const cached = localStorage.getItem('taskapp_settings');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch { }
    }
    return DEFAULT_SETTINGS;
  });

  const handleUpdateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    try {
      localStorage.setItem('taskapp_settings', JSON.stringify(newSettings));
    } catch { }
    safeInvoke('save_settings', { settings: newSettings });

    // Live shader parameter updates
    if (newSettings.ink_speed === 'fast') inkParams.duration = 0.7;
    else if (newSettings.ink_speed === 'cinematic') inkParams.duration = 2.4;
    else inkParams.duration = 1.4;

    if (newSettings.ink_tendril_level === 'minimal') inkParams.tendril = 0.25;
    else if (newSettings.ink_tendril_level === 'intense') inkParams.tendril = 1.8;
    else inkParams.tendril = 1.0;
  };

  // PIN Verification State ("PIN Typer" Unlock Modal)
  const [unlockingApp, setUnlockingApp] = useState<{ app: WebAppConfig; profile: AccountProfile; browserChoice?: 'chrome' | 'edge' } | null>(null);
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [showPinInput, setShowPinInput] = useState<boolean>(false);
  const [pinShake, setPinShake] = useState<boolean>(false);
  const [popupUnlocked, setPopupUnlocked] = useState<boolean>(false);
  const [popupPinInput, setPopupPinInput] = useState<string>('');
  const [popupPinError, setPopupPinError] = useState<string | null>(null);
  const popupPinFieldRef = useRef<HTMLInputElement | null>(null);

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
        const { app, profile, browserChoice } = unlockingApp;
        setPinError(null);
        setTimeout(() => {
          setUnlockingApp(null);
          setPinInput('');
          executeLaunch(app, profile, browserChoice);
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
      const codeMatch = /^(?:Digit|Numpad)([0-9])$/.exec(e.code);
      const digit = /^[0-9]$/.test(e.key) ? e.key : codeMatch ? codeMatch[1] : null;
      if (digit !== null) {
        e.preventDefault();
        handleUnlockPinPress(digit);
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

  // Shared helper for popup PIN unlock (used by both mouse dial-pad and keyboard)
  const submitPopupPinDigit = (digit: string) => {
    const matchedApp = popupAppId ? apps.find((a) => a.id === popupAppId) : undefined;
    const targetApp = matchedApp || apps[0];
    if (!targetApp || !targetApp.pin_enabled || !targetApp.pin_code || popupUnlocked) return;

    const popupPinLen = targetApp.pin_type === '6_digit' ? 6 : 4;
    if (popupPinInput.length >= popupPinLen) return;

    const next = popupPinInput + digit;
    setPopupPinInput(next);
    setPopupPinError(null);

    if (next.length === popupPinLen) {
      if (next === targetApp.pin_code) {
        if (targetApp.launch_mode !== 'system_browser' && targetApp.profiles.length <= 1) {
          const primaryProfile = targetApp.profiles[0] || {
            id: 'default',
            label: `${targetApp.name} Primary Account`,
            color: '#10B981',
          };
          executeLaunch(targetApp, primaryProfile);
        } else {
          setPopupUnlocked(true);
        }
      } else {
        setPopupPinError('Wrong PIN');
        setTimeout(() => setPopupPinInput(''), 500);
      }
    }
  };

  // Auto-focus hidden PIN input in popup + keyboard listener (0-9, Numpad, Backspace, C/Delete, Escape)
  useEffect(() => {
    if (!isPopup || popupUnlocked) return;
    const matchedApp = popupAppId ? apps.find((a) => a.id === popupAppId) : undefined;
    const targetApp = matchedApp || apps[0];
    if (!targetApp?.pin_enabled || !targetApp?.pin_code) return;

    window.focus();
    popupPinFieldRef.current?.focus();
    const t = setTimeout(() => {
      window.focus();
      popupPinFieldRef.current?.focus();
    }, 60);

    const handlePopupKeyDown = (e: KeyboardEvent) => {
      // Avoid double handling if the hidden input already handles normal digit input
      if (e.target === popupPinFieldRef.current && /^[0-9]$/.test(e.key)) {
        return;
      }
      const codeMatch = /^(?:Digit|Numpad)([0-9])$/.exec(e.code);
      const digit = /^[0-9]$/.test(e.key) ? e.key : codeMatch ? codeMatch[1] : null;

      if (digit !== null) {
        e.preventDefault();
        submitPopupPinDigit(digit);
      } else if (e.key === 'Backspace') {
        if (e.target === popupPinFieldRef.current) return;
        e.preventDefault();
        setPopupPinInput((prev) => prev.slice(0, -1));
        setPopupPinError(null);
      } else if (e.key === 'Delete' || e.key.toLowerCase() === 'c') {
        e.preventDefault();
        setPopupPinInput('');
        setPopupPinError(null);
      } else if (e.key === 'Escape') {
        safeInvoke('close_picker_popup').then(() => window.close());
      }
    };

    window.addEventListener('keydown', handlePopupKeyDown);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', handlePopupKeyDown);
    };
  }, [isPopup, popupUnlocked, popupAppId, apps, popupPinInput]);

  // Load from backend config if running inside native Tauri
  useEffect(() => {
    safeInvoke<{ apps: WebAppConfig[]; settings?: AppSettings }>('load_config').then((res) => {
      if (res && res.apps && res.apps.length > 0) {
        setApps(res.apps);
      }
      if (res && res.settings) {
        setSettings(res.settings);
        const s = res.settings;
        if (s.ink_speed === 'fast') inkParams.duration = 0.7;
        else if (s.ink_speed === 'cinematic') inkParams.duration = 2.4;
        else inkParams.duration = 1.4;

        if (s.ink_tendril_level === 'minimal') inkParams.tendril = 0.25;
        else if (s.ink_tendril_level === 'intense') inkParams.tendril = 1.8;
        else inkParams.tendril = 1.0;
      }
      setIsConfigLoaded(true);
    });

    // Detect if this window is an account picker popup (/popup?app=xxx)
    const params = new URLSearchParams(window.location.search);
    const appParam = params.get('app');
    if (window.location.pathname.startsWith('/popup') || appParam) {
      setIsPopup(true);
      setPopupAppId(appParam);
    }
  }, []);

  // Sync to local storage & backend (supporting up to 100 apps safely)
  const persistApps = (updatedApps: WebAppConfig[]) => {
    const capped = updatedApps.slice(0, MAX_APPS_LIMIT);
    setApps(capped);
    try {
      localStorage.setItem('taskapp_store', JSON.stringify(capped));
    } catch (err) {
      console.warn('[Storage] LocalStorage limit exceeded, persisting directly to native backend:', err);
    }
    safeInvoke('save_config', { store: { apps: capped } });
  };

  // Scroll to Top helper (smooth or instant)
  const scrollToTop = (smooth = true) => {
    window.scrollTo({ top: 0, left: 0, behavior: smooth ? 'smooth' : 'instant' });
  };

  // State for floating back-to-top button
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 350);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // When activeView changes (navigating between pages), ALWAYS scroll to the top of the page
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeView]);

  // Hardware-accelerated smooth scrolling to studio section
  const scrollToStudio = (instant = false) => {
    const el = document.getElementById('studio-section');
    if (!el) return;
    el.scrollIntoView({ behavior: instant ? 'instant' : 'smooth' });
  };

  // Dedicated helper to scroll to My Apps grid or switch from another view and scroll
  const scrollToMyApps = () => {
    if (activeView !== 'studio') {
      setActiveView('studio');
      setTimeout(() => {
        const el = document.getElementById('my-apps-grid') || document.getElementById('studio-section');
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 70);
    } else {
      const el = document.getElementById('my-apps-grid') || document.getElementById('studio-section');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Nav helpers for TransparentNavbar (Home, Create, My Apps, Settings)
  const handleNavHome = () => {
    if (activeView !== 'studio') {
      setActiveView('studio');
      setTimeout(() => scrollToTop(true), 40);
    } else {
      scrollToTop(true);
    }
  };

  const handleNavCreate = () => {
    setActiveView('create');
    scrollToTop(false);
  };

  // When returning home to studio dashboard, jump directly to #studio-section only if jumpToDashboard is requested
  useEffect(() => {
    if (jumpToDashboard && activeView === 'studio') {
      const el = document.getElementById('studio-section');
      if (el) {
        el.scrollIntoView({ behavior: 'instant' });
      }
      setJumpToDashboard(false);
    }
  }, [jumpToDashboard, activeView]);

  // Handle saving newly created app from CreateAppScreen
  const handleSaveNewApp = async (payload: NewAppPayload) => {
    if (apps.length >= MAX_APPS_LIMIT) {
      setPinNotice(`Capacity full: Single user storage is capped at ${MAX_APPS_LIMIT} apps.`);
      setTimeout(() => setPinNotice(null), 5000);
      return;
    }

    const newConfig: WebAppConfig = {
      id: payload.id,
      name: payload.name,
      base_url: payload.baseUrl,
      icon_path: payload.iconPath,
      launch_mode: payload.launchMode,
      launch_policy: payload.launchPolicy,
      browser_preference: payload.browserPreference,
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
    await safeInvoke('save_config', { store: { apps: nextApps.slice(0, MAX_APPS_LIMIT) } });

    // If user requested to pin to taskbar (or auto_pin_taskbar setting is enabled), generate .lnk shortcut with custom icon
    if (payload.pinToTaskbar || settings.auto_pin_taskbar) {
      const iconIcoBase64 = await convertImageToIcoBase64(newConfig.icon_path);
      let shortcutPath = await safeInvoke<string>('create_app_shortcut', {
        appId: newConfig.id,
        appName: newConfig.name,
        iconPath: newConfig.icon_path || null,
        iconIcoBase64,
      });

      if (!shortcutPath) {
        try {
          const apiRes = await fetch('/api/create-app-shortcut', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              appId: newConfig.id,
              appName: newConfig.name,
              url: newConfig.base_url,
              iconPath: newConfig.icon_path || null,
              iconIcoBase64,
            }),
          });
          const data = await apiRes.json();
          if (data?.success && data?.path) shortcutPath = data.path;
        } catch { }
      }

      if (shortcutPath) {
        setPinNotice(`Created ${newConfig.name}.lnk with custom icon on Desktop & Start Menu!`);
      } else {
        setPinNotice(`Saved ${newConfig.name} to Studio Dashboard!`);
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
    const iconIcoBase64 = await convertImageToIcoBase64(app.icon_path);
    let res = await safeInvoke<string>('create_app_shortcut', {
      appId: app.id,
      appName: app.name,
      iconPath: app.icon_path || null,
      iconIcoBase64,
    });

    if (!res) {
      try {
        const apiRes = await fetch('/api/create-app-shortcut', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            appId: app.id,
            appName: app.name,
            url: app.base_url,
            iconPath: app.icon_path || null,
            iconIcoBase64,
          }),
        });
        const data = await apiRes.json();
        if (data?.success && data?.path) res = data.path;
      } catch { }
    }

    if (res) {
      setPinNotice(`Shortcut created on Desktop: ${app.name}.lnk! Right-click -> 'Pin to taskbar'`);
    } else {
      setPinNotice(`Could not create shortcut for ${app.name}.`);
    }

    setTimeout(() => setPinNotice(null), 5000);
  };

  // Core launch execution logic
  const executeLaunch = async (
    app: WebAppConfig,
    profile: AccountProfile,
    browserChoice?: 'chrome' | 'edge'
  ) => {
    const targetUrl = profile.custom_url || app.base_url;

    // Option 1: Open in Google Chrome / Microsoft Edge
    if (app.launch_mode === 'system_browser') {
      const chosenBrowser = browserChoice || (app.browser_preference === 'edge' ? 'edge' : 'chrome');
      await launchInSystemBrowser(targetUrl, profile.label, chosenBrowser);
      const bName = chosenBrowser === 'edge' ? 'Microsoft Edge' : 'Google Chrome';
      setPinNotice(`Opened ${app.name} (${profile.label}) in ${bName}!`);
      setTimeout(() => setPinNotice(null), 4000);

      // If launched from popup, cleanly close the popup window
      if (isPopup) {
        await safeInvoke('close_picker_popup');
        window.close();
      }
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
      if (isPopup) {
        await safeInvoke('close_picker_popup');
        window.close();
      }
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
  const handleLaunchProfile = (
    app: WebAppConfig,
    profile: AccountProfile,
    e?: React.MouseEvent,
    browserChoice?: 'chrome' | 'edge'
  ) => {
    if (e) e.stopPropagation();

    if (app.pin_enabled && app.pin_code) {
      setUnlockingApp({ app, profile, browserChoice });
      setPinInput('');
      setPinError(null);
      return;
    }

    executeLaunch(app, profile, browserChoice);
  };

  // If launched as the compact frameless account picker popup (/popup?app=xxx)
  if (isPopup) {
    const matchedApp = popupAppId ? apps.find((a) => a.id === popupAppId) : undefined;
    if (popupAppId && !matchedApp && !isConfigLoaded) {
      return (
        <div className="account-picker-popup w-full h-screen bg-[#070B14]/98 text-slate-100 flex items-center justify-center rounded-2xl border border-white/15 backdrop-blur-2xl shadow-2xl select-none">
          <div className="w-6 h-6 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
        </div>
      );
    }
    const targetApp = matchedApp || apps[0];
    const isPinRequired = targetApp?.pin_enabled && targetApp?.pin_code && !popupUnlocked;
    const popupPinLen = targetApp?.pin_type === '6_digit' ? 6 : 4;

    if (isPinRequired) {
      return (
        <div
          onClick={() => popupPinFieldRef.current?.focus()}
          className="account-picker-popup w-full h-screen bg-[#070B14]/98 text-slate-100 flex flex-col p-4 rounded-xl border border-white/10 backdrop-blur-xl shadow-2xl select-none justify-between relative"
        >
          {/* Auto-focused hidden numeric input so keyboard & numpad typing works immediately */}
          <input
            ref={popupPinFieldRef}
            type="tel"
            inputMode="numeric"
            autoFocus
            aria-label="Enter PIN"
            value={popupPinInput}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, '').slice(0, popupPinLen);
              setPopupPinInput(digits);
              setPopupPinError(null);
              if (digits.length === popupPinLen) {
                if (digits === targetApp.pin_code) {
                  if (targetApp.launch_mode !== 'system_browser' && targetApp.profiles.length <= 1) {
                    const primaryProfile = targetApp.profiles[0] || {
                      id: 'default',
                      label: `${targetApp.name} Primary Account`,
                      color: '#10B981',
                    };
                    executeLaunch(targetApp, primaryProfile);
                  } else {
                    setPopupUnlocked(true);
                  }
                } else {
                  setPopupPinError('Wrong PIN');
                  setTimeout(() => setPopupPinInput(''), 500);
                }
              }
            }}
            className="absolute opacity-0 w-px h-px pointer-events-none"
          />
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
                  className={`w-8 h-10 rounded-lg border flex items-center justify-center font-mono font-bold text-sm ${popupPinInput[idx]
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
                  onClick={() => submitPopupPinDigit(num.toString())}
                  className="h-9 rounded-lg bg-white/[0.04] hover:bg-amber-500/15 border border-white/10 text-sm font-semibold text-white cursor-pointer"
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setPopupPinInput('');
                  setPopupPinError(null);
                }}
                className="h-9 rounded-lg bg-white/[0.02] hover:bg-red-500/15 border border-white/10 text-[10px] text-slate-400 cursor-pointer"
              >
                C
              </button>
              <button
                type="button"
                onClick={() => submitPopupPinDigit('0')}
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
      <div className="account-picker-popup w-full h-screen bg-[#070B14]/98 text-slate-100 flex flex-col p-4 rounded-2xl border border-white/15 backdrop-blur-2xl shadow-2xl select-none overflow-hidden justify-between">
        {/* Popup Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            {targetApp?.icon_path ? (
              <img src={targetApp.icon_path} alt={targetApp.name} className="w-6 h-6 rounded-md object-cover" />
            ) : (
              <div className="w-6 h-6 rounded-md bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-xs font-semibold text-blue-300">
                {targetApp?.name.charAt(0) || 'A'}
              </div>
            )}
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-[10px] font-semibold tracking-wider uppercase text-blue-400">Select Account</h2>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-xs font-semibold text-white truncate max-w-[170px]">{targetApp?.name || popupAppId || 'Web App'}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={async () => {
              await safeInvoke('close_picker_popup');
              window.close();
            }}
            title="Close"
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Subtitle instructions */}
        <div className="py-2">
          <p className="text-[11px] text-slate-300 leading-snug">
            {targetApp?.launch_mode === 'system_browser' ? (
              targetApp.browser_preference === 'chrome' ? (
                <>Select an account to open in <span className="text-white font-medium">Google Chrome</span></>
              ) : targetApp.browser_preference === 'edge' ? (
                <>Select an account to open in <span className="text-white font-medium">Microsoft Edge</span></>
              ) : (
                <>Which account would you like to open in <span className="text-white font-medium">Chrome</span> or <span className="text-white font-medium">Edge</span>?</>
              )
            ) : (
              <>Select an account to open in <span className="text-emerald-300 font-medium">Taskapp Standalone Browser</span></>
            )}
          </p>
        </div>

        {/* Profiles Account Cards */}
        <div className="flex-1 flex flex-col space-y-2.5 py-1 overflow-y-auto no-scrollbar">
          {targetApp?.profiles.map((p, idx) => (
            <div
              key={p.id}
              className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 flex flex-col gap-2 transition-all group"
            >
              {/* Account Label and Index */}
              <div
                onClick={(e) => handleLaunchProfile(targetApp, p, e)}
                title="Click to launch"
                className="flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                    style={{ backgroundColor: p.color, boxShadow: `0 0 6px ${p.color}80` }}
                  />
                  <span className="text-xs font-medium text-slate-100 group-hover:text-white truncate">
                    {p.label}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-400 font-semibold px-1.5 py-0.5 rounded bg-white/[0.05]">
                  #{idx + 1}
                </span>
              </div>

              {targetApp.launch_mode === 'system_browser' &&
              targetApp.browser_preference !== 'chrome' &&
              targetApp.browser_preference !== 'edge' ? (
                <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-white/5">
                  <button
                    type="button"
                    onClick={(e) => handleLaunchProfile(targetApp, p, e, 'chrome')}
                    title={`Open ${p.label} in Google Chrome`}
                    className="px-2 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/25 border border-blue-400/30 text-[11px] font-medium text-blue-200 hover:text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm active:scale-95"
                  >
                    <ChromeIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Chrome</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => handleLaunchProfile(targetApp, p, e, 'edge')}
                  title={`Open ${p.label} in Microsoft Edge`}
                  className="px-2 py-1.5 rounded-lg bg-teal-500/10 hover:bg-teal-500/25 border border-teal-400/30 text-[11px] font-medium text-teal-200 hover:text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm active:scale-95"
                >
                  <EdgeIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Edge</span>
                </button>
              </div>
              ) : (
                <button
                  type="button"
                  onClick={(e) => handleLaunchProfile(targetApp, p, e)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-[11px] font-medium text-emerald-200 hover:text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm active:scale-95"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {targetApp.launch_mode === 'system_browser'
                      ? `Open in ${targetApp.browser_preference === 'edge' ? 'Microsoft Edge' : 'Google Chrome'}`
                      : 'Open in Taskapp Browser'}
                  </span>
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400">
          <span>Press 1..{targetApp?.profiles.length || 1} or click</span>
          <button
            type="button"
            onClick={async () => {
              await safeInvoke('close_picker_popup');
              window.close();
            }}
            className="text-slate-400 hover:text-slate-200 cursor-pointer"
          >
            Esc to close
          </button>
        </div>
      </div>
    );
  }

  const settingsModalNode = (
    <SettingsModal
      isOpen={isSettingsOpen}
      onClose={() => setIsSettingsOpen(false)}
      settings={settings}
      onUpdateSettings={handleUpdateSettings}
      apps={apps}
      onImportApps={(imported) => {
        persistApps(imported);
        setPinNotice(`Restored backup with ${imported.length} web apps!`);
        setTimeout(() => setPinNotice(null), 4000);
      }}
      onResetApps={() => {
        persistApps(DEFAULT_APPS);
        setPinNotice('Reset studio to default sample applications!');
        setTimeout(() => setPinNotice(null), 4000);
      }}
      onClearApps={() => {
        persistApps([]);
        setPinNotice('Cleared all applications from studio!');
        setTimeout(() => setPinNotice(null), 4000);
      }}
      maxApps={MAX_APPS_LIMIT}
    />
  );

  // If user is currently in the App Builder Screen
  if (activeView === 'create') {
    return (
      <>
        <TransparentNavbar
          activeView={activeView}
          onNavigateHome={handleNavHome}
          onNavigateCreate={handleNavCreate}
          onNavigateMyApps={scrollToMyApps}
          onNavigateFeatures={() => {
            setActiveView('features');
            scrollToTop(true);
          }}
          onNavigatePhilosophy={() => {
            setActiveView('philosophy');
            scrollToTop(true);
          }}
          onOpenSettings={() => setIsSettingsOpen(true)}
          appCount={apps.length}
        />
        <CreateAppScreen
          onBack={() => {
            setActiveView('studio');
            scrollToTop(true);
          }}
          onSave={handleSaveNewApp}
          currentAppCount={apps.length}
          maxApps={MAX_APPS_LIMIT}
          defaultLaunchMode={settings.default_launch_engine}
          defaultBrowser={settings.default_browser}
          defaultAutoPin={settings.auto_pin_taskbar}
          defaultRequirePin={settings.require_pin_by_default}
        />
        {settingsModalNode}
      </>
    );
  }

  // If user completed app configuration: display dedicated success screen with 10s redirect
  if (activeView === 'success' && lastCreatedApp) {
    return (
      <AppCreatedSuccessScreen
        app={lastCreatedApp}
        onGoHome={() => {
          setActiveView('studio');
          scrollToTop(true);
        }}
        onCreateAnother={() => {
          setActiveView('create');
          scrollToTop(false);
        }}
      />
    );
  }

  // If user navigated to the dedicated Features page (in both Dark and Light mode)
  if (activeView === 'features') {
    return (
      <>
        <TransparentNavbar
          activeView={activeView}
          onNavigateHome={handleNavHome}
          onNavigateCreate={handleNavCreate}
          onNavigateMyApps={scrollToMyApps}
          onNavigateFeatures={() => {
            setActiveView('features');
            scrollToTop(true);
          }}
          onNavigatePhilosophy={() => {
            setActiveView('philosophy');
            scrollToTop(true);
          }}
          onOpenSettings={() => setIsSettingsOpen(true)}
          appCount={apps.length}
        />
        <FeaturesScreen
          onBack={() => {
            setActiveView('studio');
            scrollToTop(true);
          }}
          onCreateApp={() => {
            setActiveView('create');
            scrollToTop(false);
          }}
        />
        {settingsModalNode}
      </>
    );
  }

  // If user navigated to the dedicated Philosophy / Architecture page (Image 2)
  if (activeView === 'philosophy') {
    return (
      <>
        <TransparentNavbar
          activeView={activeView}
          onNavigateHome={handleNavHome}
          onNavigateCreate={handleNavCreate}
          onNavigateMyApps={scrollToMyApps}
          onNavigateFeatures={() => {
            setActiveView('features');
            scrollToTop(true);
          }}
          onNavigatePhilosophy={() => {
            setActiveView('philosophy');
            scrollToTop(true);
          }}
          onOpenSettings={() => setIsSettingsOpen(true)}
          appCount={apps.length}
        />
        <PhilosophyScreen
          onBack={() => {
            setActiveView('studio');
            scrollToTop(true);
          }}
          onCreateApp={() => {
            setActiveView('create');
            scrollToTop(false);
          }}
        />
        {settingsModalNode}
      </>
    );
  }

  // Primary Main Window View: StudioHero at the top + Interactive App Studio below
  return (
    <div className="w-full min-h-screen bg-[#050811] text-[#F5F3ED] flex flex-col selection:bg-blue-500/30 selection:text-white">
      {/* Toast Notice for Pinned Shortcuts */}
      {pinNotice && (
        <div className="fixed top-5 right-5 z-50 bg-blue-950 border border-blue-400/40 text-blue-200 px-4 py-3 rounded-xl shadow-2xl text-xs flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <Pin className="w-4 h-4 text-blue-400 shrink-0" />
          <span>{pinNotice}</span>
        </div>
      )}

      {/* Transparent Floating Side Navigation Bar (Requested by user: Home, App Creation, Settings, My Apps) */}
      <TransparentNavbar
        activeView={activeView}
        onNavigateHome={handleNavHome}
        onNavigateCreate={handleNavCreate}
        onNavigateMyApps={scrollToMyApps}
        onNavigateFeatures={() => {
          setActiveView('features');
          scrollToTop(true);
        }}
        onNavigatePhilosophy={() => {
          setActiveView('philosophy');
          scrollToTop(true);
        }}
        onOpenSettings={() => setIsSettingsOpen(true)}
        appCount={apps.length}
      />

      {/* 1. High-End Studio Hero Landing Screen with 3D Fluid Wave */}
      <StudioHero
        onNavigateDashboard={scrollToStudio}
        onCreateApp={() => setActiveView('create')}
        onExploreClick={scrollToStudio}
        onDashboardClick={scrollToStudio}
        onCreateAppClick={() => setActiveView('create')}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onFeaturesClick={() => setActiveView('features')}
        onPhilosophyClick={() => {
          setActiveView('philosophy');
          scrollToTop(true);
        }}
      />

      {/* 2. Visual Theme & Interactive App Studio Section */}
      <section
        id="studio-section"
        className="studio-section-root relative z-20 w-full min-h-screen bg-gradient-to-b from-[#050811] via-[#070B17] to-[#04060E] py-16 sm:py-20 border-t border-white/[0.08] overflow-hidden"
      >
        {/* Ambient Wave Background Layer */}
        <div className="studio-bg-ambient absolute inset-0 pointer-events-none z-0 overflow-hidden">
          {/* Dark Mode Wave */}
          <img
            src={heroFluidWave}
            alt="Studio Dark Wave"
            loading="lazy"
            decoding="async"
            className="studio-wave-dark absolute inset-0 w-full h-full object-cover object-center mix-blend-screen opacity-35 select-none pointer-events-none"
          />
          {/* Light Mode Wave */}
          <img
            src={lightFluidWave}
            alt="Studio Light Wave"
            loading="lazy"
            decoding="async"
            className="studio-wave-light absolute inset-0 w-full h-full object-cover object-bottom opacity-75 select-none pointer-events-none"
          />
          <div className="studio-ambient-overlay absolute inset-0 bg-gradient-to-b from-[#050811]/90 via-[#070B17]/85 to-[#04060E]/95 pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full pl-20 sm:pl-24 pr-6 sm:pr-10 lg:pr-12 flex flex-col space-y-12">
          {/* Section Header with 100 Apps Capacity Indicator */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/[0.08]">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-blue-400 uppercase">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span>Isolated Workspace Studio</span>
              </div>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl text-[#F7F5EE] tracking-tight">
                Multi-Account Desktop Web Apps
              </h2>
            </div>

            <div className="flex items-center gap-3 shrink-0 flex-wrap sm:flex-nowrap">
              {/* 100 Apps Capacity Pill - Compact & Elegant */}
              <div
                title={`App Storage: ${apps.length} of ${MAX_APPS_LIMIT} apps used (${Math.round((apps.length / MAX_APPS_LIMIT) * 100)}%)`}
                className="studio-capacity-pill flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#090F1E] border border-white/15 shadow-sm transition-all"
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <Database className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs text-slate-300 font-medium whitespace-nowrap">Storage</span>
                </div>

                <div className="flex items-center gap-1.5 font-mono text-xs">
                  <span className="text-emerald-400 font-bold">{apps.length}</span>
                  <span className="text-slate-500">/</span>
                  <span className="text-slate-400">{MAX_APPS_LIMIT}</span>
                  <span className="text-[10px] text-slate-500 uppercase font-sans">Apps</span>
                </div>

                <div className="w-16 sm:w-20 h-1.5 rounded-full bg-white/10 overflow-hidden shadow-inner">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 via-sky-400 to-emerald-400 rounded-full transition-all duration-300"
                    style={{ width: `${Math.max(Math.min((apps.length / MAX_APPS_LIMIT) * 100, 100), apps.length > 0 ? 5 : 0)}%` }}
                  />
                </div>

                <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {Math.round((apps.length / MAX_APPS_LIMIT) * 100)}%
                </span>
              </div>

              {/* Studio Settings Button */}
              <button
                type="button"
                onClick={() => setIsSettingsOpen(true)}
                title="Open Studio Settings"
                className="btn-settings-header inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#090F1E] hover:bg-[#0D1528] text-slate-300 hover:text-white text-xs font-medium tracking-wide transition-all duration-200 border border-white/15 shadow-sm cursor-pointer hover:border-white/30 active:scale-[0.98] whitespace-nowrap"
              >
                <Settings className="w-4 h-4 text-slate-400" />
                <span>Settings</span>
              </button>

              {/* Primary Action Button: Create New Web App */}
              <button
                type="button"
                onClick={() => {
                  if (apps.length >= MAX_APPS_LIMIT) {
                    setPinNotice(`Maximum capacity reached: You can save up to ${MAX_APPS_LIMIT} apps.`);
                    setTimeout(() => setPinNotice(null), 5000);
                    return;
                  }
                  setActiveView('create');
                }}
                disabled={apps.length >= MAX_APPS_LIMIT}
                className="btn-create-header inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-blue-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] cursor-pointer disabled:opacity-40 whitespace-nowrap"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Create New Web App</span>
              </button>
            </div>
          </div>

          {/* Theme & Visual Showcase Feature Banner */}
          <div className="studio-feature-banner relative w-full rounded-2xl overflow-hidden border border-white/15 bg-[#090F1E] p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-xl space-y-4">
              <div className="banner-pill inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[11px] font-semibold text-blue-300 tracking-wider uppercase">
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
            <div className="feature-banner-image-container relative group w-full sm:w-[480px] lg:w-[460px] aspect-[16/9] rounded-xl overflow-hidden border border-white/20 shadow-2xl shadow-blue-950/40 transform lg:rotate-1 hover:rotate-0 transition-all duration-500 hover:scale-[1.02] bg-[#070B18]">
              <img
                src={taskappGlassCard}
                alt="3D Glassmorphism UI Mockup"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover select-none"
              />
              <div className="banner-image-overlay absolute inset-0 bg-gradient-to-t from-[#050811]/30 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* --- Home Page Core Features Showcase (User Requested: "in the home add the text text in tyhe thier page daa, i need the contyetn off what it in the page daa, like the main featuire of the page") --- */}
          <div className="home-features-section w-full rounded-2xl bg-[#090F1E]/80 border border-white/15 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Platform Architecture & Capabilities</span>
                </div>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl text-white font-normal">
                  What Taskapp Does For You
                </h3>
                <p className="text-xs text-slate-300 font-light">
                  A high-performance desktop launcher that transforms web services into isolated, secure desktop apps.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveView('features')}
                className="btn-features-guide inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 border border-blue-400/30 text-blue-300 hover:text-white text-xs font-medium tracking-wide transition-all self-start sm:self-auto cursor-pointer shadow-sm group"
              >
                <span>View Full Features Guide</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* 4 Core Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Feature 1 */}
              <div className="home-feature-card p-4 rounded-xl bg-[#070C18]/90 border border-white/10 flex flex-col justify-between space-y-3 hover:border-white/25 transition-all">
                <div className="space-y-2.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-semibold text-white tracking-wide">
                    Multi-Account Isolation
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
                    Run separate instances of Gmail, Slack, and Notion side-by-side with independent cookie directories. Never mix personal and work logins.
                  </p>
                </div>
                <div className="pt-2 border-t border-white/[0.06] flex items-center gap-1.5 text-[10px] text-blue-300 font-medium">
                  <CheckCircle2 className="w-3 h-3 text-blue-400 shrink-0" />
                  <span>Zero Cookie Overwrites</span>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="home-feature-card p-4 rounded-xl bg-[#070C18]/90 border border-white/10 flex flex-col justify-between space-y-3 hover:border-white/25 transition-all">
                <div className="space-y-2.5">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-semibold text-white tracking-wide">
                    Safe & Secure • Trusted
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
                    Direct integration with official Google Chrome and Microsoft Edge profiles. Uses native Google OAuth endpoints with zero credential leakage.
                  </p>
                </div>
                <div className="pt-2 border-t border-white/[0.06] flex items-center gap-1.5 text-[10px] text-emerald-300 font-medium">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Trusted by Google</span>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="home-feature-card p-4 rounded-xl bg-[#070C18]/90 border border-white/10 flex flex-col justify-between space-y-3 hover:border-white/25 transition-all">
                <div className="space-y-2.5">
                  <div className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400">
                    <Pin className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-semibold text-white tracking-wide">
                    Windows Taskbar Shortcuts
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
                    Generates genuine Windows .lnk desktop shortcuts with crisp brand vector logos. Pin any account directly to your taskbar with one click.
                  </p>
                </div>
                <div className="pt-2 border-t border-white/[0.06] flex items-center gap-1.5 text-[10px] text-sky-300 font-medium">
                  <CheckCircle2 className="w-3 h-3 text-sky-400 shrink-0" />
                  <span>1-Click Taskbar Launch</span>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="home-feature-card p-4 rounded-xl bg-[#070C18]/90 border border-white/10 flex flex-col justify-between space-y-3 hover:border-white/25 transition-all">
                <div className="space-y-2.5">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-400">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-semibold text-white tracking-wide">
                    PIN Security Typer
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
                    Protect confidential workspaces with custom 4 or 6-digit dialpad passcodes. Includes physical keyboard numpad typing and local zero-knowledge lock.
                  </p>
                </div>
                <div className="pt-2 border-t border-white/[0.06] flex items-center gap-1.5 text-[10px] text-amber-300 font-medium">
                  <CheckCircle2 className="w-3 h-3 text-amber-400 shrink-0" />
                  <span>Local Zero-Knowledge Lock</span>
                </div>
              </div>
            </div>
          </div>

          {/* Apps Layout: Welcome studio box if empty, or high-contrast 3-col card grid */}
          <div id="my-apps-grid" className="scroll-mt-20 w-full">
            {apps.length === 0 ? (
            <div className="studio-welcome-box w-full rounded-2xl bg-[#090F1E] border border-white/15 p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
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
                    className="btn-sample-apps inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-100 hover:text-white font-medium text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer"
                  >
                    <span>Load Sample Apps (Gmail & WhatsApp)</span>
                  </button>
                </div>
              </div>

              {/* Right side prompt card */}
              <div
                onClick={() => setActiveView('create')}
                className="studio-prompt-card group w-full md:w-80 p-6 rounded-xl bg-black/40 hover:bg-black/60 border-2 border-dashed border-white/20 hover:border-blue-400/60 transition-all duration-300 flex flex-col items-center justify-center text-center space-y-3 cursor-pointer shadow-inner hover:scale-[1.02]"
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
            <div className="flex flex-col space-y-6">
              {/* 100-App Search and Filter Bar */}
              <div className="studio-search-bar flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#090F1E] border border-white/15 shadow-lg">
                {/* Search Input */}
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input
                    type="text"
                    value={dashboardSearch}
                    onChange={(e) => setDashboardSearch(e.target.value)}
                    placeholder={`Search among ${apps.length} saved apps (e.g. Gmail, Notion, Slack)...`}
                    className="w-full pl-9 pr-8 py-2 rounded-xl bg-black/40 border border-white/10 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-blue-400 transition-all"
                  />
                  {dashboardSearch && (
                    <button
                      type="button"
                      onClick={() => setDashboardSearch('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Filter Chips */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 shrink-0 mr-1 hidden sm:block" />
                  {[
                    { id: 'all', label: 'All', count: apps.length },
                    { id: 'standalone', label: 'Standalone', count: apps.filter((a) => a.launch_mode === 'standalone_app').length },
                    { id: 'multi', label: 'Multi-Account', count: apps.filter((a) => a.launch_mode !== 'standalone_app').length },
                    { id: 'pin', label: 'PIN Locked', count: apps.filter((a) => a.pin_enabled && a.pin_code).length },
                  ].map((tab) => {
                    const isActive = dashboardFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setDashboardFilter(tab.id as 'all' | 'standalone' | 'multi' | 'pin')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${isActive
                          ? 'bg-blue-500/20 text-blue-300 border border-blue-400/40'
                          : 'bg-white/[0.02] text-slate-400 hover:text-white hover:bg-white/[0.05] border border-white/5'
                          }`}
                      >
                        <span>{tab.label}</span>
                        <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${isActive ? 'bg-blue-400/30 text-white' : 'bg-white/10 text-slate-400'}`}>
                          {tab.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Grid of Apps (Showing filtered results) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredApps.length === 0 ? (
                  <div className="col-span-full py-12 rounded-2xl bg-[#090F1E]/50 border border-white/10 text-center flex flex-col items-center justify-center space-y-3">
                    <Search className="w-8 h-8 text-slate-500" />
                    <p className="text-sm font-medium text-white">No matching apps found</p>
                    <p className="text-xs text-slate-400">
                      No apps match "{dashboardSearch}". Try a different name or reset filters.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setDashboardSearch('');
                        setDashboardFilter('all');
                      }}
                      className="px-4 py-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400/40 text-blue-200 text-xs font-medium cursor-pointer transition-colors"
                    >
                      Show All {apps.length} Apps
                    </button>
                  </div>
                ) : (
                  filteredApps.map((app) => (
                    <div
                      key={app.id}
                      className="studio-app-card group relative p-5 sm:p-6 rounded-2xl bg-[#090F1E] hover:bg-[#0D152A] border border-white/15 hover:border-blue-400/50 shadow-xl shadow-black/40 transition-all duration-300 flex flex-col justify-between space-y-4"
                    >
                      {/* Top Header Row: Icon + Name/URL + Badges */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          {/* App Icon */}
                          {app.icon_path ? (
                            <div className="w-11 h-11 rounded-xl overflow-hidden border border-white/15 shrink-0 shadow-md bg-[#070C18] flex items-center justify-center p-1">
                              <img src={app.icon_path} alt={app.name} className="w-full h-full object-contain" />
                            </div>
                          ) : (
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600/25 to-blue-900/30 border border-blue-400/30 flex items-center justify-center text-blue-400 font-bold text-lg shrink-0 shadow-sm">
                              {app.name.charAt(0).toUpperCase()}
                            </div>
                          )}

                          <div className="min-w-0">
                            <h3 className="text-sm sm:text-base font-semibold text-white group-hover:text-blue-200 transition-colors truncate leading-tight">
                              {app.name}
                            </h3>
                            <p className="text-[11px] text-slate-400 font-mono truncate leading-tight mt-0.5">
                              {app.base_url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                            </p>
                          </div>
                        </div>

                        {/* Top Right Status Badges */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          {app.pin_enabled && app.pin_code && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold uppercase tracking-wider whitespace-nowrap bg-amber-500/15 border border-amber-500/30 text-amber-300 shadow-xs">
                              <Lock className="w-3 h-3 text-amber-400 shrink-0" />
                              <span>{app.pin_type === '6_digit' ? '6-Digit' : '4-Digit'} PIN</span>
                            </span>
                          )}

                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold uppercase tracking-wider whitespace-nowrap border shadow-xs ${app.launch_mode === 'standalone_app'
                              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                              : 'bg-blue-500/15 text-blue-300 border-blue-400/30'
                              }`}
                          >
                            {app.launch_mode === 'standalone_app'
                              ? 'Standalone'
                              : `${app.profiles.length} ${app.profiles.length === 1 ? 'Profile' : 'Profiles'}`}
                          </span>

                          <button
                            type="button"
                            onClick={(e) => handleDeleteApp(app.id, e)}
                            title="Delete app"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer opacity-60 group-hover:opacity-100"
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
                          <div className="space-y-2">
                            {/* If 2 or more profiles, show the account switcher banner */}
                            {app.launch_mode === 'system_browser' && app.profiles.length > 1 && (
                              <button
                                type="button"
                                onClick={async () => {
                                  const res = await safeInvoke('open_picker_popup', { appId: app.id });
                                  if (res === null && app.profiles.length > 0) {
                                    handleLaunchProfile(app, app.profiles[0]);
                                  }
                                }}
                                className="w-full flex items-center justify-between text-xs py-2 px-3 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 border border-blue-400/30 text-blue-200 hover:text-white transition-all cursor-pointer shadow-xs mb-1.5"
                              >
                                <span className="flex items-center gap-2 font-medium">
                                  <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                                  <span>Open App — Switch Account</span>
                                </span>
                                <span className="text-[10px] font-mono font-semibold bg-blue-500/20 px-1.5 py-0.5 rounded-md border border-blue-400/30">
                                  {app.profiles.length} Accounts
                                </span>
                              </button>
                            )}

                            {app.profiles.map((p) => (
                              <div
                                key={p.id}
                                className="studio-profile-row flex items-center justify-between text-xs py-2.5 px-3 rounded-xl bg-black/40 hover:bg-black/60 border border-white/10 hover:border-blue-400/30 transition-all group/prof gap-2.5"
                              >
                                <div
                                  onClick={(e) => handleLaunchProfile(app, p, e)}
                                  className="flex items-center gap-2.5 min-w-0 flex-1 mr-2 cursor-pointer"
                                  title={`Click to open ${p.label}`}
                                >
                                  <span
                                    className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                                    style={{ backgroundColor: p.color, boxShadow: `0 0 8px ${p.color}80` }}
                                  />
                                  <span className="font-medium text-slate-100 group-hover/prof:text-white truncate">
                                    {p.label}
                                  </span>
                                </div>

                                {app.launch_mode === 'system_browser' ? (
                                  <div className="flex items-center gap-1.5 shrink-0">
                                    <button
                                      type="button"
                                      onClick={(e) => handleLaunchProfile(app, p, e, 'chrome')}
                                      title={`Open ${p.label} in Google Chrome`}
                                      className="h-7 px-2.5 rounded-lg bg-blue-500/15 hover:bg-blue-500/30 border border-blue-400/30 text-[11px] font-medium text-blue-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs active:scale-95"
                                    >
                                      <ChromeIcon className="w-3.5 h-3.5" />
                                      <span>Chrome</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={(e) => handleLaunchProfile(app, p, e, 'edge')}
                                      title={`Open ${p.label} in Microsoft Edge`}
                                      className="h-7 px-2.5 rounded-lg bg-teal-500/15 hover:bg-teal-500/30 border border-teal-400/30 text-[11px] font-medium text-teal-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs active:scale-95"
                                    >
                                      <EdgeIcon className="w-3.5 h-3.5" />
                                      <span>Edge</span>
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={(e) => handleLaunchProfile(app, p, e)}
                                    className="h-7 px-2.5 rounded-lg text-[10px] font-mono font-medium text-blue-400 hover:text-white flex items-center gap-1.5 shrink-0 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 cursor-pointer transition-colors shadow-xs active:scale-95"
                                  >
                                    <span>Launch</span>
                                    <ExternalLink className="w-3 h-3" />
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Card Footer Actions: Balanced Symmetrical Pills */}
                      <div className="flex items-center justify-between pt-3 border-t border-white/[0.08] gap-3">
                        <button
                          type="button"
                          onClick={(e) => handlePinShortcut(app, e)}
                          className="h-8 text-xs text-slate-300 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer group/pin bg-white/5 hover:bg-white/10 px-3 rounded-lg border border-white/10 hover:border-blue-400/40 shadow-xs active:scale-95"
                          title="Generate Windows .lnk shortcut on Desktop to pin to taskbar"
                        >
                          <Pin className="w-3.5 h-3.5 text-blue-400 group-hover/pin:scale-110 transition-transform" />
                          <span className="text-[11px] font-medium">Pin to Taskbar</span>
                        </button>

                        <div
                          className="h-8 text-xs text-slate-400 flex items-center gap-1.5 bg-white/5 px-3 rounded-lg border border-white/10 shadow-xs select-none"
                          title={app.launch_mode === 'standalone_app' ? 'Standalone WebView2 Window' : 'Chrome/Edge Account Picker'}
                        >
                          <MonitorCheck className="w-3.5 h-3.5 text-slate-400" />
                          <span className="text-[11px] font-medium font-mono">
                            {app.launch_mode === 'standalone_app'
                              ? 'Standalone'
                              : app.launch_mode === 'default_profile'
                              ? 'Direct Launch'
                              : 'Picker Popup'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )))}

                {/* Add New Web App Card (High-Contrast Dark Theme Box) */}
                <div
                  onClick={() => setActiveView('create')}
                  className="studio-add-card group relative p-6 rounded-2xl bg-[#090F1E]/80 hover:bg-[#0D152A] border-2 border-dashed border-white/20 hover:border-blue-400/60 transition-all duration-300 flex flex-col items-center justify-center text-center space-y-4 cursor-pointer min-h-[260px] shadow-xl shadow-black/40 backdrop-blur-md hover:scale-[1.01]"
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
            </div>
          )}
          </div>

          {/* --- Creative Studio Philosophy & Architecture (Image 2 - The Last Page Content) --- */}
          <div className="pt-10">
            <CreativeStudioPhilosophy onBackToTop={() => scrollToTop(true)} />
          </div>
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
              className={`unlock-modal-surface w-full max-w-sm rounded-2xl bg-[#090E1B] border border-white/10 shadow-2xl p-6 flex flex-col items-center space-y-6 select-none relative ${pinShake ? 'animate-bounce ring-2 ring-red-500' : ''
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
                      className={`w-11 h-13 rounded-xl border flex items-center justify-center text-lg font-bold font-mono transition-all duration-200 ${isFilled
                        ? 'pin-slot-filled bg-amber-500/20 border-amber-400 text-amber-200 shadow-md shadow-amber-500/25'
                        : isCurrent
                          ? 'pin-slot-current bg-[#0D1528] border-amber-400/90 ring-2 ring-amber-400/40 animate-pulse text-amber-300'
                          : 'pin-slot-unfilled bg-[#070C18] border-white/15 text-slate-500'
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
                    className="dialpad-btn h-11 rounded-xl bg-[#0D1528] hover:bg-amber-500/20 border border-white/15 hover:border-amber-400/40 text-base font-semibold font-mono text-white hover:text-amber-200 transition-all active:scale-95 flex items-center justify-center cursor-pointer shadow-sm"
                  >
                    {num}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleUnlockClear}
                  className="dialpad-action-btn h-11 rounded-xl bg-[#0D1528]/60 hover:bg-red-500/15 border border-white/10 hover:border-red-400/40 text-[11px] font-medium text-slate-400 hover:text-red-300 transition-all active:scale-95 flex items-center justify-center cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => handleUnlockPinPress('0')}
                  className="dialpad-btn h-11 rounded-xl bg-[#0D1528] hover:bg-amber-500/20 border border-white/15 hover:border-amber-400/40 text-base font-semibold font-mono text-white hover:text-amber-200 transition-all active:scale-95 flex items-center justify-center cursor-pointer shadow-sm"
                >
                  0
                </button>
                <button
                  type="button"
                  onClick={handleUnlockBackspace}
                  className="dialpad-action-btn h-11 rounded-xl bg-[#0D1528]/60 hover:bg-white/10 border border-white/10 hover:border-white/20 text-slate-400 hover:text-white transition-all active:scale-95 flex items-center justify-center cursor-pointer"
                >
                  <Delete className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- Studio Settings Modal --- */}
      {settingsModalNode}

      {/* Floating Scroll-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.85 }}
            transition={{ duration: 0.2 }}
            onClick={() => scrollToTop(true)}
            title="Scroll to top of page"
            className="btn-scroll-top fixed bottom-6 right-6 z-40 p-3 rounded-full bg-blue-600/90 hover:bg-blue-500 text-white shadow-xl shadow-blue-500/30 border border-blue-400/40 backdrop-blur-md transition-all hover:scale-110 active:scale-95 cursor-pointer flex items-center justify-center group"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
