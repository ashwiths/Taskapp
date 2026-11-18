import React, { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Sparkles,
  Upload,
  Plus,
  Trash2,
  Check,
  Globe,
  Radio,
  Layers,
  ExternalLink,
  Pin,
  Search,
  X,
  SlidersHorizontal,
  Shield
} from 'lucide-react';
import heroFluidWave from '../assets/hero_fluid_wave.jpg';
import { COMPREHENSIVE_PRESET_APPS, type PresetAppItem } from '../components/BrandIcons';

export type { PresetAppItem };

export const PROFILE_COLOR_PALETTE = [
  { name: 'Azure Blue', hex: '#3B82F6' },
  { name: 'Emerald Green', hex: '#10B981' },
  { name: 'Amber Gold', hex: '#F59E0B' },
  { name: 'Rose Pink', hex: '#EC4899' },
  { name: 'Violet Purple', hex: '#8B5CF6' },
  { name: 'Cyan Glow', hex: '#06B6D4' },
  { name: 'Crimson Red', hex: '#EF4444' },
  { name: 'Pure Slate', hex: '#94A3B8' },
];

export interface ProfileDraft {
  id: string;
  label: string;
  color: string;
  customUrl?: string;
}

export interface NewAppPayload {
  id: string;
  name: string;
  baseUrl: string;
  iconPath?: string;
  launchMode: 'system_browser' | 'standalone_app' | string;
  defaultProfileId?: string;
  profiles: ProfileDraft[];
  pinToTaskbar: boolean;
}

interface CreateAppScreenProps {
  onBack: () => void;
  onSave: (app: NewAppPayload) => void;
}

const CATEGORIES = [
  'All',
  'Communication',
  'Productivity',
  'AI & Dev',
  'Social & Media',
  'Design & Tools',
] as const;

// Helper to safely invoke Tauri commands in native desktop or fallback in web preview
async function safeInvoke<T>(cmd: string, args?: Record<string, unknown>): Promise<T | null> {
  try {
    const { invoke } = await import('@tauri-apps/api/core');
    return await invoke<T>(cmd, args);
  } catch (err) {
    console.debug(`[Tauri invoke skipped in web preview]: ${cmd}`, err);
    return null;
  }
}

export const CreateAppScreen: React.FC<CreateAppScreenProps> = ({ onBack, onSave }) => {
  // App Core Identity
  const [appName, setAppName] = useState('Gmail');
  const [appUrl, setAppUrl] = useState('https://mail.google.com');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('gmail');

  // Incognito URL Test State
  const [testNotice, setTestNotice] = useState<string | null>(null);
  const [isTestingUrl, setIsTestingUrl] = useState(false);

  // Brand Icon Search & Category Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Custom Icon Upload State
  const [customIconPreview, setCustomIconPreview] = useState<string | null>(null);
  const [isUsingCustomIcon, setIsUsingCustomIcon] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Launch Engine: Option 1 ("system_browser") vs Option 2 ("standalone_app")
  const [launchMode, setLaunchMode] = useState<'system_browser' | 'standalone_app'>('standalone_app');

  // Taskbar Pinning choice ("whether is want to pin in the task bar")
  const [pinToTaskbar, setPinToTaskbar] = useState<boolean>(true);

  // Profiles List (Gmail IDs or accounts)
  const [profiles, setProfiles] = useState<ProfileDraft[]>([
    {
      id: 'prof_personal',
      label: 'personal.user@gmail.com',
      color: '#3B82F6',
    },
    {
      id: 'prof_work',
      label: 'work.corp@gmail.com',
      color: '#10B981',
    },
  ]);

  const [selectedDefaultProfId, setSelectedDefaultProfId] = useState<string>('prof_personal');

  // Filtered preset apps calculation
  const filteredPresets = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return COMPREHENSIVE_PRESET_APPS.filter((item) => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.url.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

  // Handler for selecting one of the 35+ brand presets
  const handleSelectPreset = (preset: PresetAppItem) => {
    setSelectedPresetId(preset.id);
    setIsUsingCustomIcon(false);
    setAppName(preset.name);
    setAppUrl(preset.url);

    // Contextual multi-account profile suggestions
    if (preset.defaultProfiles && preset.defaultProfiles.length > 0) {
      const newProfiles = preset.defaultProfiles.map((p, idx) => ({
        id: `prof_${Date.now()}_${idx + 1}`,
        label: p.label,
        color: p.color,
      }));
      setProfiles(newProfiles);
      setSelectedDefaultProfId(newProfiles[0].id);
    } else {
      const defaultP = [
        { id: `prof_${Date.now()}_1`, label: 'personal@gmail.com', color: '#3B82F6' },
        { id: `prof_${Date.now()}_2`, label: 'work.corp@company.com', color: '#10B981' },
      ];
      setProfiles(defaultP);
      setSelectedDefaultProfId(defaultP[0].id);
    }
  };

  // Handler to test the target link in Incognito / Private browser
  const handleTestUrlIncognito = async () => {
    if (!appUrl.trim()) return;

    let urlToTest = appUrl.trim();
    if (!/^https?:\/\//i.test(urlToTest)) {
      urlToTest = `https://${urlToTest}`;
    }

    setIsTestingUrl(true);
    setTestNotice('Launching InPrivate / Incognito window...');

    try {
      let launched = false;

      // Priority 1: Native Tauri command (when running in compiled desktop app)
      const res = await safeInvoke('open_incognito', { url: urlToTest });
      if (res !== null) {
        launched = true;
      } else {
        // Priority 2: In web preview (localhost:5173), trigger Vite local server to spawn real Edge InPrivate / Chrome Incognito
        try {
          const apiRes = await fetch('/api/open-incognito', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url: urlToTest }),
          });
          const data = await apiRes.json();
          if (data && data.success) {
            launched = true;
          }
        } catch (fetchErr) {
          console.debug('Dev server incognito API fallback error:', fetchErr);
        }
      }

      if (launched) {
        setTestNotice('Launched in Edge InPrivate / Chrome Incognito window!');
      } else {
        window.open(urlToTest, '_blank', 'noopener,noreferrer');
        setTestNotice('Opened in private preview tab');
      }
    } catch (err) {
      console.error('Failed to launch incognito:', err);
      setTestNotice('Failed to launch incognito');
    } finally {
      setIsTestingUrl(false);
      setTimeout(() => {
        setTestNotice(null);
      }, 5000);
    }
  };

  // Handler for custom icon upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCustomIconPreview(event.target.result as string);
          setIsUsingCustomIcon(true);
          setSelectedPresetId('custom');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Profile management helpers
  const handleAddProfile = () => {
    const nextIndex = profiles.length + 1;
    const nextColor = PROFILE_COLOR_PALETTE[(nextIndex - 1) % PROFILE_COLOR_PALETTE.length].hex;
    const newProf: ProfileDraft = {
      id: `prof_${Date.now()}`,
      label: `Account ${nextIndex} (e.g. user${nextIndex}@gmail.com)`,
      color: nextColor,
    };
    setProfiles([...profiles, newProf]);
  };

  const handleDeleteProfile = (id: string) => {
    if (profiles.length <= 1) return;
    setProfiles(profiles.filter((p) => p.id !== id));
  };

  const handleUpdateProfile = (id: string, updates: Partial<ProfileDraft>) => {
    setProfiles(profiles.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  // Save and submit
  const handleSaveApp = () => {
    if (!appName.trim() || !appUrl.trim()) return;

    let validatedUrl = appUrl.trim();
    if (!/^https?:\/\//i.test(validatedUrl)) {
      validatedUrl = `https://${validatedUrl}`;
    }

    const appId = `app_${appName.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${Date.now()}`;

    const finalProfiles =
      launchMode === 'standalone_app'
        ? [
          {
            id: `prof_${Date.now()}`,
            label: `${appName.trim() || 'Primary'} Account`,
            color: '#10B981',
          },
        ]
        : profiles.map((p) => ({
          ...p,
          label: p.label.trim() || 'Default Profile',
        }));

    const newApp: NewAppPayload = {
      id: appId,
      name: appName.trim(),
      baseUrl: validatedUrl,
      iconPath: isUsingCustomIcon && customIconPreview ? customIconPreview : undefined,
      launchMode,
      defaultProfileId: launchMode === 'standalone_app' ? finalProfiles[0].id : selectedDefaultProfId,
      profiles: finalProfiles,
      pinToTaskbar,
    };

    onSave(newApp);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#050811] text-[#F5F3ED] flex flex-col justify-between overflow-x-hidden select-none">
      {/* 3D Realistic Fluid Wave Image Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.img
          src={heroFluidWave}
          alt="3D Fluid Wave"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 w-full h-full object-cover object-right-bottom mix-blend-screen opacity-60 select-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050811]/90 via-[#050811]/85 to-[#03060E]/95" />
      </div>

      {/* --- Top Navigation Bar --- */}
      <header className="relative z-30 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pt-8 pb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex items-center gap-2.5 text-xs tracking-[0.2em] uppercase text-slate-400 hover:text-white transition-colors duration-300 font-medium cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          <span>Back to Studio</span>
        </button>

        <div className="absolute left-1/2 -translate-x-1/2">
          <h1 className="font-serif-luxury text-2xl tracking-tight text-[#F7F5EE] font-normal cursor-default">
            Taskapp
          </h1>
        </div>

        <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-blue-400/90 font-medium bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>App Builder</span>
        </div>
      </header>

      {/* --- Main Content Area --- */}
      <main className="relative z-20 w-full max-w-5xl mx-auto px-4 sm:px-8 py-8 flex-1 flex flex-col space-y-10">
        {/* Section Editorial Title */}
        <div className="flex flex-col space-y-2">
          <span className="text-[11px] font-medium tracking-[0.25em] text-blue-400 uppercase">
            New Web Application
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#F7F5EE] font-normal tracking-tight">
            Configure Your Desktop App
          </h2>
          <p className="font-editorial-italic text-lg sm:text-xl text-slate-300 font-light">
            select from 35+ animated brand icons or upload custom, enter your link, and configure accounts
          </p>
        </div>

        {/* --- Form Container --- */}
        <div className="flex flex-col space-y-8">
          {/* CARD 1: App Identity & Web Link */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-xl shadow-xl flex flex-col space-y-6">
            <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-300 flex items-center gap-2">
              <Globe className="w-4 h-4 text-blue-400" />
              <span>1. App Identity & Web Link</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* App Name */}
              <div className="space-y-2">
                <label className="block text-xs font-medium text-slate-400 tracking-wide">
                  Application Name
                </label>
                <input
                  type="text"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  placeholder="e.g. Gmail, Figma, Claude, WhatsApp"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-all"
                />
              </div>

              {/* Target Web URL */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-medium text-slate-400 tracking-wide">
                    Target Web URL
                  </label>
                  {testNotice ? (
                    <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1.5 animate-pulse">
                      <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
                      <span>{testNotice}</span>
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-500">Opens in isolated WebView2</span>
                  )}
                </div>

                <div className="relative flex items-center">
                  <input
                    type="url"
                    value={appUrl}
                    onChange={(e) => setAppUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-all pr-44 font-mono text-xs"
                  />

                  {/* Interactive Incognito Test Button */}
                  <button
                    type="button"
                    onClick={handleTestUrlIncognito}
                    disabled={isTestingUrl || !appUrl.trim()}
                    title="Launch this URL in Microsoft Edge InPrivate or Chrome Incognito"
                    className="absolute right-2 px-3 py-1.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/40 text-indigo-300 hover:text-white flex items-center gap-1.5 text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer shadow-sm group active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Shield className="w-3.5 h-3.5 text-indigo-400 group-hover:scale-110 transition-transform" />
                    <span>Test in Incognito</span>
                    <ExternalLink className="w-3.5 h-3.5 text-indigo-300/80 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2: 35+ Animated Brand Icons + Custom Icon Upload (Pinterest-Inspired Luxury Grid) */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-xl shadow-xl flex flex-col space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-white/[0.06]">
              <div>
                <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>2. Select App Icon or Upload Custom (35+ Brand Icons)</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Choose an authentic brand vector icon or upload your personal desktop icon.
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative w-full lg:w-72">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 35+ apps (e.g. Figma, Claude)..."
                  className="w-full pl-9 pr-8 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-blue-400 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 shrink-0 mr-1" />
              {CATEGORIES.map((cat) => {
                const count =
                  cat === 'All'
                    ? COMPREHENSIVE_PRESET_APPS.length
                    : COMPREHENSIVE_PRESET_APPS.filter((p) => p.category === cat).length;
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${isActive
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-400/40 shadow-sm'
                        : 'bg-white/[0.02] text-slate-400 hover:text-slate-200 hover:bg-white/[0.05] border border-transparent'
                      }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-blue-400/30 text-white font-mono' : 'bg-white/10 text-slate-400'
                        }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Icons Grid: User Custom Upload + 35 Authentic Brand SVG Icons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 max-h-[480px] overflow-y-auto pr-1 no-scrollbar pt-1">
              {/* Tile 0: Custom Icon Upload */}
              <motion.div
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => fileInputRef.current?.click()}
                className={`relative p-3.5 rounded-2xl border border-dashed transition-all duration-300 flex flex-col items-center justify-center gap-2 text-center cursor-pointer min-h-[110px] ${isUsingCustomIcon
                    ? 'bg-blue-600/15 border-blue-400 shadow-lg shadow-blue-500/20 ring-1 ring-blue-400'
                    : 'bg-white/[0.015] border-white/20 hover:border-blue-400/60 hover:bg-white/[0.04]'
                  }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/svg+xml,image/webp,image/x-icon"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                {customIconPreview ? (
                  <div className="w-12 h-12 rounded-xl overflow-hidden border border-blue-400/50 shadow-md">
                    <img src={customIconPreview} alt="Custom" className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-white/[0.04] group-hover:bg-blue-500/20 border border-white/10 group-hover:border-blue-400/40 flex items-center justify-center text-slate-400 group-hover:text-blue-300 transition-colors">
                    <Upload className="w-5 h-5" />
                  </div>
                )}

                <div className="flex flex-col items-center">
                  <span className="text-xs font-medium text-blue-300 truncate max-w-full">
                    {customIconPreview ? 'Custom Icon' : 'Upload Icon'}
                  </span>
                  <span className="text-[10px] text-slate-500 mt-0.5">PNG, SVG, ICO</span>
                </div>

                {isUsingCustomIcon && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-md ring-2 ring-[#050811]">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                )}
              </motion.div>

              {/* 35+ Animated Authentic Brand SVG Icons */}
              {filteredPresets.map((preset) => {
                const isSelected = selectedPresetId === preset.id && !isUsingCustomIcon;
                const IconComponent = preset.iconComponent;

                return (
                  <motion.button
                    key={preset.id}
                    type="button"
                    whileHover={{ y: -4, scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSelectPreset(preset)}
                    className="relative p-3.5 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-between text-center cursor-pointer min-h-[110px] group overflow-hidden"
                    style={{
                      borderColor: isSelected ? preset.color : 'rgba(255, 255, 255, 0.08)',
                      backgroundColor: isSelected
                        ? 'rgba(255, 255, 255, 0.04)'
                        : 'rgba(255, 255, 255, 0.015)',
                      boxShadow: isSelected
                        ? `0 0 24px -2px ${preset.color}44, 0 8px 16px -4px rgba(0,0,0,0.6)`
                        : undefined,
                    }}
                  >
                    {/* Background glow sheen */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
                      style={{
                        background: `radial-gradient(circle at 50% 0%, ${preset.color}15 0%, transparent 75%)`,
                      }}
                    />

                    {/* Vector Brand Logo Container */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center p-2.5 transition-transform duration-300 group-hover:scale-110 shadow-lg relative z-10"
                      style={{
                        backgroundColor: '#0A0E1A',
                        border: isSelected
                          ? `1.5px solid ${preset.color}`
                          : '1px solid rgba(255,255,255,0.12)',
                      }}
                    >
                      <IconComponent className="w-7 h-7" />
                    </div>

                    {/* Label & Category */}
                    <div className="flex flex-col items-center relative z-10 w-full mt-2">
                      <span className="text-xs font-medium text-slate-200 group-hover:text-white truncate max-w-full">
                        {preset.name}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono tracking-tight mt-0.5 truncate max-w-full">
                        {preset.category}
                      </span>
                    </div>

                    {/* Active Selected Checkmark */}
                    {isSelected && (
                      <span
                        className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-white shadow-md ring-2 ring-[#050811] z-20"
                        style={{ backgroundColor: preset.color }}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {filteredPresets.length === 0 && (
              <div className="py-8 text-center text-slate-500 text-xs">
                No apps found matching "{searchQuery}". You can upload a custom icon above or enter any custom URL.
              </div>
            )}
          </div>

          {/* CARD 3: Launch Option Selection (Option 1 vs Option 2) */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-xl shadow-xl flex flex-col space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
              <div>
                <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-300 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-400" />
                  <span>3. Choose Launch Engine (Option 1 vs Option 2)</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Select whether to open in Chrome/Edge or in Taskapp's standalone browser shell with persistent login.
                </p>
              </div>
            </div>

            {/* Launch Mode Selection: Option 1 vs Option 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Option 1: Open in Google Chrome / Microsoft Edge */}
              <div
                onClick={() => setLaunchMode('system_browser')}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 relative overflow-hidden ${launchMode === 'system_browser'
                    ? 'bg-blue-600/15 border-blue-400 shadow-xl shadow-blue-500/15 ring-1 ring-blue-400'
                    : 'bg-white/[0.015] border-white/10 hover:border-white/25 hover:bg-white/[0.03]'
                  }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Radio
                      className={`w-4 h-4 ${launchMode === 'system_browser' ? 'text-blue-400' : 'text-slate-500'
                        }`}
                    />
                    <h4 className="text-sm font-medium text-white flex items-center gap-2">
                      <span>Option 1: Open in Chrome / Edge</span>
                    </h4>
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300">
                    System Browser
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Opens this app in your regular <span className="text-white font-medium">Google Chrome</span> or <span className="text-white font-medium">Microsoft Edge</span> browser.
                </p>

                <div className="pt-2 border-t border-white/[0.06] text-[11px] text-slate-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                  <span>Uses your default browser tabs, bookmarks, and regular browser profiles.</span>
                </div>
              </div>

              {/* Option 2: Open in Taskapp Standalone Browser Shell */}
              <div
                onClick={() => setLaunchMode('standalone_app')}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 relative overflow-hidden ${launchMode === 'standalone_app'
                    ? 'bg-emerald-600/15 border-emerald-400 shadow-xl shadow-emerald-500/15 ring-1 ring-emerald-400'
                    : 'bg-white/[0.015] border-white/10 hover:border-white/25 hover:bg-white/[0.03]'
                  }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Radio
                      className={`w-4 h-4 ${launchMode === 'standalone_app' ? 'text-emerald-400' : 'text-slate-500'
                        }`}
                    />
                    <h4 className="text-sm font-medium text-white flex items-center gap-2">
                      <span>Option 2: Open in Taskapp Browser</span>
                    </h4>
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-semibold">
                    Recommended
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Launches as a pure standalone desktop app with zero browser tab or address bar clutter.
                </p>

                {/* Important notice requested by the user */}
                <div className="p-3 rounded-xl bg-black/40 border border-emerald-400/25 space-y-1.5 text-[11px]">
                  <div className="flex items-center gap-1.5 text-emerald-300 font-medium">
                    <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
                    <span>Single-Account Persistent Login:</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed font-light">
                    • For new users, log in to <span className="text-white font-medium">1 account</span> during first launch.<br />
                    • Once logged in, every time you open this app in the future, it directly opens that <span className="text-white font-medium">same logged-in account/mail</span> automatically without asking you to sign in again!
                  </p>
                </div>
              </div>
            </div>

            {/* Conditional Account Configuration:
                Option 1 (Chrome / Edge): Multi-Account setup enabled with "+ Add Account"
                Option 2 (Standalone Taskapp): Single account with persistent login (no manual "+ Add Account" needed)
            */}
            {launchMode === 'system_browser' ? (
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 tracking-wide">
                      Configured Account Profiles ({profiles.length})
                    </label>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Configure multiple account profiles for Chrome or Edge.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddProfile}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-medium transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Account</span>
                  </button>
                </div>

                <div className="space-y-3">
                  <AnimatePresence>
                    {profiles.map((prof, index) => (
                      <motion.div
                        key={prof.id}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        {/* Left: Account label text input */}
                        <div className="flex items-center gap-3 flex-1">
                          <div className="flex-1">
                            <input
                              type="text"
                              value={prof.label}
                              onChange={(e) => handleUpdateProfile(prof.id, { label: e.target.value })}
                              placeholder={`e.g. Account ${index + 1} / username@gmail.com`}
                              className="w-full px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-400"
                            />
                          </div>
                        </div>

                        {/* Right: Color badge picker + Delete */}
                        <div className="flex items-center gap-3 self-end sm:self-auto">
                          <div className="flex items-center gap-1.5 bg-black/30 px-2 py-1 rounded-lg border border-white/5">
                            {PROFILE_COLOR_PALETTE.map((c) => (
                              <button
                                key={c.hex}
                                type="button"
                                onClick={() => handleUpdateProfile(prof.id, { color: c.hex })}
                                title={c.name}
                                className={`w-4 h-4 rounded-full transition-transform cursor-pointer ${prof.color === c.hex
                                    ? 'scale-125 ring-2 ring-white/60'
                                    : 'hover:scale-110 opacity-70'
                                  }`}
                                style={{ backgroundColor: c.hex }}
                              />
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleDeleteProfile(prof.id)}
                            disabled={profiles.length <= 1}
                            className="p-1.5 rounded-md text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                            title="Delete account"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
                </div>
                <div className="space-y-1">
                  <h5 className="text-xs font-semibold text-emerald-300">
                    Single Account Mode (Auto-Saved Login)
                  </h5>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                    No manual account setup needed here. When you launch this standalone app for the first time, simply sign in once with your account. Taskapp automatically remembers your login session permanently for all future launches.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* CARD 4: Windows Taskbar Pinning Option */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-xl shadow-xl flex flex-col space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
              <div>
                <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-300 flex items-center gap-2">
                  <Pin className="w-4 h-4 text-blue-400" />
                  <span>4. Windows Taskbar Pinning</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Do you want to generate a Windows shortcut to pin this app directly to your taskbar?
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Option 1: Yes, Pin to Windows Taskbar */}
              <div
                onClick={() => setPinToTaskbar(true)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${pinToTaskbar
                    ? 'bg-blue-600/15 border-blue-400 shadow-md shadow-blue-500/10'
                    : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                  }`}
              >
                <Radio
                  className={`w-4 h-4 mt-0.5 ${pinToTaskbar ? 'text-blue-400' : 'text-slate-500'}`}
                />
                <div>
                  <h4 className="text-xs font-medium text-white flex items-center gap-1.5">
                    <span>Yes, Pin to Windows Taskbar</span>
                    <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      Recommended
                    </span>
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Automatically creates <code className="text-blue-300 bg-blue-950/50 px-1 py-0.5 rounded">{appName}.lnk</code> on your Desktop so you can right-click and choose "Pin to taskbar".
                  </p>
                </div>
              </div>

              {/* Option 2: No, Keep in Taskapp Studio Only */}
              <div
                onClick={() => setPinToTaskbar(false)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${!pinToTaskbar
                    ? 'bg-blue-600/15 border-blue-400 shadow-md shadow-blue-500/10'
                    : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                  }`}
              >
                <Radio
                  className={`w-4 h-4 mt-0.5 ${!pinToTaskbar ? 'text-blue-400' : 'text-slate-500'}`}
                />
                <div>
                  <h4 className="text-xs font-medium text-white">
                    <span>No, Keep in Studio Only</span>
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Save this app inside Taskapp Studio without generating a Desktop shortcut. You can always pin it later.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- Action Buttons Footer --- */}
        <div className="flex items-center justify-end gap-4 pt-4 pb-12 border-t border-white/[0.08]">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-2.5 rounded-xl border border-white/10 hover:border-white/20 text-slate-400 hover:text-white text-xs font-medium tracking-wider transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSaveApp}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-blue-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            {pinToTaskbar ? <Pin className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            <span>{pinToTaskbar ? 'Create & Pin to Taskbar' : 'Create & Save to Studio'}</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default CreateAppScreen;
