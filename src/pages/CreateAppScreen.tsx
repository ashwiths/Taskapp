import React, { useState, useRef, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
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
  Shield,
  Lock,
  KeyRound,
  ShieldCheck,
  ShieldOff,
  Eye,
  EyeOff,
  Delete,
  Monitor,
  CheckCircle2,
  Sparkle,
  Compass,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import heroFluidWave from '../assets/hero_fluid_wave.jpg';
import lightFluidWave from '../assets/light_fluid_wave.jpg';
import { COMPREHENSIVE_PRESET_APPS, type PresetAppItem } from '../components/BrandIcons';
import ThemeToggle from '../components/ThemeToggle';
import TaskappLogo from '../components/TaskappLogo';
import {
  perform3SecondIconSearch,
  type DiscoveredIconResult,
} from '../utils/iconSearchService';
import { renderIconComponentToPngDataUrl } from '../utils/iconToIco';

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
  launchPolicy?: 'ask_every_time' | 'always_launch_specific';
  browserPreference?: 'chrome' | 'edge' | 'ask_every_time';
  defaultProfileId?: string;
  pin_enabled?: boolean;
  pin_type?: '4_digit' | '6_digit' | 'none';
  pin_code?: string;
  profiles: ProfileDraft[];
  pinToTaskbar: boolean;
}

interface CreateAppScreenProps {
  onBack: () => void;
  onSave: (app: NewAppPayload) => void;
  currentAppCount?: number;
  maxApps?: number;
  defaultLaunchMode?: 'system_browser' | 'standalone_app';
  defaultBrowser?: 'chrome' | 'edge' | 'ask_every_time';
  defaultAutoPin?: boolean;
  defaultRequirePin?: boolean;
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

export const CreateAppScreen: React.FC<CreateAppScreenProps> = ({
  onBack,
  onSave,
  currentAppCount = 0,
  maxApps = 100,
  defaultLaunchMode,
  defaultBrowser,
  defaultAutoPin,
  defaultRequirePin,
}) => {
  // 4-Step Creation Studio State (1: Identity & Icons, 2: Engine & Accounts, 3: Security & PIN, 4: Full Preview & Review)
  const [currentStep, setCurrentStep] = useState<number>(1);

  // App Core Identity (Initially clean until user searches an app)
  const [appName, setAppName] = useState('');
  const [appUrl, setAppUrl] = useState('');
  const [selectedPresetId, setSelectedPresetId] = useState<string>('');

  // Incognito URL Test State
  const [testNotice, setTestNotice] = useState<string | null>(null);
  const [isTestingUrl, setIsTestingUrl] = useState(false);

  // Brand Icon Search & Category Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // 3-Second Universal Icon Search State
  const [isSearchingOnline, setIsSearchingOnline] = useState<boolean>(false);
  const [searchProgress, setSearchProgress] = useState<number>(0);
  const [searchCountdown, setSearchCountdown] = useState<number>(3);
  const [searchStageText, setSearchStageText] = useState<string>('');
  const [discoveredResults, setDiscoveredResults] = useState<DiscoveredIconResult[]>([]);
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [activeSearchTerm, setActiveSearchTerm] = useState<string>('');
  const searchTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Custom Icon Upload State
  const [customIconPreview, setCustomIconPreview] = useState<string | null>(null);
  const [isUsingCustomIcon, setIsUsingCustomIcon] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Launch Engine: Option 1 ("system_browser" - Coming Soon) vs Option 2 ("standalone_app")
  const [launchMode, setLaunchMode] = useState<'system_browser' | 'standalone_app'>('standalone_app');
  const [isStep2Completed, setIsStep2Completed] = useState<boolean>(false);
  const [launchPolicy, setLaunchPolicy] = useState<'ask_every_time' | 'always_launch_specific'>('ask_every_time');
  const [browserPreference, setBrowserPreference] = useState<'chrome' | 'edge' | 'ask_every_time'>(
    defaultBrowser ?? 'ask_every_time'
  );

  // Taskbar Pinning choice
  const [pinToTaskbar, setPinToTaskbar] = useState<boolean>(defaultAutoPin ?? true);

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

  // PIN Security Lock
  const [pinType, setPinType] = useState<'none' | '4_digit' | '6_digit'>(
    defaultRequirePin ? '4_digit' : 'none'
  );
  const [pinCode, setPinCode] = useState<string>('');
  const [showPin, setShowPin] = useState<boolean>(false);
  const [pinError, setPinError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const pinLength = pinType === '4_digit' ? 4 : 6;

  const handleDialPadPress = (digit: string) => {
    if (pinType === 'none') return;
    setPinCode((prev) => {
      if (prev.length >= pinLength) return prev;
      return prev + digit;
    });
    setPinError(null);
  };

  const handleDialPadBackspace = () => {
    setPinCode((prev) => prev.slice(0, -1));
    setPinError(null);
  };

  const handleDialPadClear = () => {
    setPinCode('');
    setPinError(null);
  };

  // Physical keyboard typing support for PIN Typer
  useEffect(() => {
    if (pinType === 'none') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') {
        return;
      }

      const codeMatch = /^(?:Digit|Numpad)([0-9])$/.exec(e.code);
      const digit = /^[0-9]$/.test(e.key) ? e.key : codeMatch ? codeMatch[1] : null;
      if (digit !== null) {
        e.preventDefault();
        handleDialPadPress(digit);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleDialPadBackspace();
      } else if (e.key === 'Escape') {
        handleDialPadClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pinType, pinLength]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    };
  }, []);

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

  // Active preset item for live preview (checks built-in presets and discovered online icons)
  const activePreset = useMemo(() => {
    const fromPresets = COMPREHENSIVE_PRESET_APPS.find((p) => p.id === selectedPresetId);
    if (fromPresets) return fromPresets;
    return discoveredResults.find((p) => p.id === selectedPresetId);
  }, [selectedPresetId, discoveredResults]);

  // Execute 3-Second Universal Icon Search across Global Brand Registries & Favicon Resolvers
  const start3SecondSearch = async (query: string) => {
    const cleanQ = query.trim();
    if (!cleanQ) {
      setIsSearchingOnline(false);
      setHasSearched(false);
      setDiscoveredResults([]);
      return;
    }

    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
    }

    setIsSearchingOnline(true);
    setHasSearched(true);
    setActiveSearchTerm(cleanQ);
    setSearchProgress(5);
    setSearchCountdown(3);
    setSearchStageText(`Scanning global brand registry for "${cleanQ}"...`);

    try {
      const results = await perform3SecondIconSearch(
        cleanQ,
        COMPREHENSIVE_PRESET_APPS,
        (progress, stage) => {
          setSearchProgress(progress);
          setSearchStageText(stage);
          if (progress < 35) {
            setSearchCountdown(3);
          } else if (progress < 75) {
            setSearchCountdown(2);
          } else {
            setSearchCountdown(1);
          }
        }
      );

      setDiscoveredResults(results);
      setSearchProgress(100);
      setSearchCountdown(0);
      setIsSearchingOnline(false);

      // If user hadn't customized app name yet or current app is default Gmail, auto-select the best match
      if (results.length > 0 && (appName === 'Gmail' || appName === 'New Application' || !appName.trim())) {
        handleSelectDiscoveredIcon(results[0]);
      }
    } catch (err) {
      console.error('Error during icon search:', err);
      setIsSearchingOnline(false);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (!value.trim()) {
      setIsSearchingOnline(false);
      setHasSearched(false);
      setDiscoveredResults([]);
      if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
      return;
    }

    // Auto-trigger search after 500ms debounce
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
    searchTimerRef.current = setTimeout(() => {
      start3SecondSearch(value);
    }, 500);
  };

  const handleManualSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
      start3SecondSearch(searchQuery);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setIsSearchingOnline(false);
    setHasSearched(false);
    setDiscoveredResults([]);
    if (searchTimerRef.current) clearTimeout(searchTimerRef.current);
  };

  const handleSkipSearchWait = () => {
    if (searchQuery.trim()) {
      start3SecondSearch(searchQuery);
    }
  };

  // Handler for selecting one of the discovered online / vector icons (icon-only; never overwrites user's pasted URL)
  const handleSelectDiscoveredIcon = async (item: DiscoveredIconResult | PresetAppItem) => {
    setSelectedPresetId(item.id);

    if (!appName.trim()) {
      const cleanName = item.name.replace(/\s*\((Classic|HD Web Icon|Official Vector|Direct Domain)\)\s*/gi, '').trim();
      setAppName(cleanName || item.name);
    }

    if (item.iconUrl) {
      setCustomIconPreview(item.iconUrl);
      setIsUsingCustomIcon(true);
    } else if (item.iconComponent) {
      const pngDataUrl = await renderIconComponentToPngDataUrl(item.iconComponent);
      if (pngDataUrl) {
        setCustomIconPreview(pngDataUrl);
        setIsUsingCustomIcon(true);
      } else {
        setIsUsingCustomIcon(false);
        setCustomIconPreview(null);
      }
    } else {
      setIsUsingCustomIcon(false);
      setCustomIconPreview(null);
    }
  };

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

      // Priority 1: Native Tauri command
      const res = await safeInvoke('open_incognito', { url: urlToTest });
      if (res !== null) {
        launched = true;
      } else {
        // Priority 2: In web preview fallback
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

  // Step Validation Checkers
  const isStep1Valid = appName.trim().length > 0 && appUrl.trim().length > 0;
  const isStep2Valid = isStep2Completed && launchMode === 'standalone_app';
  const isStep3Valid = pinType === 'none' || pinCode.length === pinLength;
  const isStep4Valid = isStep1Valid && isStep3Valid;

  // Step Unlocked & Navigation Handler (Gated Progression)
  const isStepUnlocked = (stepId: number) => {
    if (stepId === 1) return true;
    if (stepId === 2) return isStep1Valid;
    if (stepId === 3) return isStep1Valid && isStep2Valid;
    if (stepId === 4) return isStep1Valid && isStep2Valid && isStep3Valid;
    return false;
  };

  const handleStepClick = (targetStepId: number) => {
    setFormError(null);
    if (targetStepId === currentStep) return;

    // Navigating backwards is always permitted
    if (targetStepId < currentStep) {
      setCurrentStep(targetStepId);
      return;
    }

    // Navigating forward requires previous step validation
    if (targetStepId >= 2 && !isStep1Valid) {
      setFormError('Please complete Step 1 first: Application Name and Target Web URL are required to unlock Step 2.');
      return;
    }

    if (targetStepId >= 3 && !isStep2Valid) {
      setFormError('Please complete Step 2 first to unlock Step 3.');
      return;
    }

    if (targetStepId >= 4 && !isStep3Valid) {
      setFormError(`Please enter all ${pinLength} digits of your PIN in Step 3 before proceeding to Step 4.`);
      return;
    }

    setCurrentStep(targetStepId);
  };

  // Save and submit
  const handleSaveApp = async () => {
    setFormError(null);
    if (!appName.trim()) {
      setFormError('Please enter an application name.');
      setCurrentStep(1);
      return;
    }
    if (!appUrl.trim()) {
      setFormError('Please enter a target web URL.');
      setCurrentStep(1);
      return;
    }

    if (currentAppCount >= maxApps) {
      alert(`Capacity limit reached: You have already saved ${maxApps} apps. Please remove an app from the studio dashboard to add a new one.`);
      return;
    }

    if (pinType !== 'none' && pinCode.length !== pinLength) {
      setPinError(`Please enter all ${pinLength} digits for your ${pinType === '4_digit' ? '4-Digit' : '6-Digit'} PIN.`);
      setCurrentStep(3);
      return;
    }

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

    let resolvedIconPath: string | undefined =
      (isUsingCustomIcon && customIconPreview) ? customIconPreview : (activePreset?.iconUrl || undefined);

    if (!resolvedIconPath && activePreset?.iconComponent) {
      const pngDataUrl = await renderIconComponentToPngDataUrl(activePreset.iconComponent);
      if (pngDataUrl) {
        resolvedIconPath = pngDataUrl;
      }
    }

    const newApp: NewAppPayload = {
      id: appId,
      name: appName.trim(),
      baseUrl: validatedUrl,
      iconPath: resolvedIconPath,
      launchMode,
      launchPolicy: launchMode === 'system_browser' ? launchPolicy : 'always_launch_specific',
      browserPreference: launchMode === 'system_browser' ? browserPreference : undefined,
      defaultProfileId: launchMode === 'standalone_app' ? finalProfiles[0].id : selectedDefaultProfId,
      pin_enabled: pinType !== 'none',
      pin_type: pinType,
      pin_code: pinType !== 'none' ? pinCode : undefined,
      profiles: finalProfiles,
      pinToTaskbar,
    };

    onSave(newApp);
  };

  // 4-Step Dedicated Stepper Definition (Full-Screen Studio)
  const STEPS = [
    { id: 1, title: 'Identity & Icons', subtitle: 'App name, link & brand icon', icon: Globe },
    { id: 2, title: 'Launch Engine', subtitle: 'Chrome/Edge vs Standalone App', icon: Layers },
    { id: 3, title: 'App Security & PIN', subtitle: 'Hardware PIN & dialpad lock', icon: Lock },
    { id: 4, title: 'Review & Live Preview', subtitle: 'Full 360° preview & taskbar', icon: Monitor },
  ];

  // Render Section 1: App Identity & Icons (Full-Screen Layout)
  const renderSectionIdentity = () => (
    <div className="space-y-6">
      {/* 1. App Identity & Web Link */}
      <div className="app-form-card p-6 sm:p-8 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col space-y-6">
        <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-200 flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-400" />
          <span>1. App Identity & Web Link</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* App Name */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-slate-300 tracking-wide">
              Application Name
            </label>
            <input
              type="text"
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              placeholder="e.g. Gmail, Figma, Claude, WhatsApp"
              className="app-form-input w-full px-4 py-3 rounded-xl bg-[#070C18] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-400 focus:bg-[#0B1326] focus:ring-1 focus:ring-blue-400 shadow-inner transition-all"
            />
          </div>

          {/* Target Web URL */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-medium text-slate-300 tracking-wide">
                Target Web URL
              </label>
              {testNotice ? (
                <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1.5 animate-pulse">
                  <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[3]" />
                  <span>{testNotice}</span>
                </span>
              ) : (
                <span className="text-[10px] text-slate-400">Opens in isolated WebView2</span>
              )}
            </div>

            <div className="relative flex items-center">
              <input
                type="url"
                value={appUrl}
                onChange={(e) => setAppUrl(e.target.value)}
                placeholder="https://..."
                className="app-form-input w-full px-4 py-3 rounded-xl bg-[#070C18] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-blue-400 focus:bg-[#0B1326] focus:ring-1 focus:ring-blue-400 shadow-inner transition-all pr-44 font-mono text-xs"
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

        {/* Step 1 Completion / Progression Status Pill */}
        <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {isStep1Valid ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-medium shadow-xs">
                <Check className="w-3.5 h-3.5 stroke-[3] text-emerald-400" />
                <span>Step 1 Completed — Step 2 Unlocked</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-medium">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Step 2 Locked: Enter Application Name & Target URL</span>
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-400">
            {isStep1Valid
              ? 'Great! Select an icon below or click "Continue to Launch Engine".'
              : 'Both fields above are required before proceeding to Step 2.'}
          </p>
        </div>
      </div>

      {/* 2. Brand Icons Grid + Upload (Full-Screen Grid) */}
      <div className="app-form-card p-6 sm:p-8 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-white/[0.08]">
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Search & Select App Icon (Live 3-Second Discovery)</span>
            </h3>
            <p className="text-xs text-slate-300 mt-1">
              Search any app or website to discover authentic brand vectors & 128px HD web favicons.
            </p>
          </div>

          {/* Universal Brand Icon Search Form */}
          <form
            onSubmit={handleManualSearchSubmit}
            className="flex items-center gap-2 w-full lg:w-auto"
          >
            <div className="relative w-full lg:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleManualSearchSubmit();
                  }
                }}
                placeholder="Search any app (e.g. Twitter, Airbnb, Uber)..."
                className="app-form-input w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#070C18] border border-white/15 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-blue-400 focus:bg-[#0B1326] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <button
              type="submit"
              disabled={isSearchingOnline || !searchQuery.trim()}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-md shadow-blue-500/20 shrink-0 cursor-pointer active:scale-95"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
            </button>
          </form>
        </div>

        {/* Dynamic State 1: 3-Second Scanning Animation Card */}
        {isSearchingOnline && (
          <div className="icon-search-scanner p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0c1328] via-[#090f1e] to-[#060a14] border-2 border-blue-500/50 shadow-2xl relative overflow-hidden flex flex-col items-center text-center space-y-4">
            <div className="scanner-glow-bar absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-pulse" />

            <div className="relative w-20 h-20 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-blue-400/30 animate-ping opacity-60" />
              <div className="absolute -inset-2 rounded-full border border-blue-500/20 animate-pulse" />
              <div className="w-16 h-16 rounded-full bg-blue-600/20 border-2 border-blue-400 flex items-center justify-center shadow-lg shadow-blue-500/30 text-blue-300">
                <Compass className="w-8 h-8 text-blue-400 animate-spin" style={{ animationDuration: '4s' }} />
              </div>
              <span className="scanner-countdown-badge absolute -top-1 -right-1 px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 font-bold font-mono text-xs shadow-md ring-2 ring-[#090F1E] animate-bounce">
                {searchCountdown > 0 ? `${searchCountdown}s` : '100%'}
              </span>
            </div>

            <div className="space-y-1.5 max-w-lg">
              <div className="flex items-center justify-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                <h4 className="text-sm sm:text-base font-semibold text-white tracking-wide">
                  Searching & Fetching Authentic Icons for <span className="text-blue-400 underline decoration-blue-500/50 underline-offset-4">"{activeSearchTerm}"</span>
                </h4>
              </div>
              <p className="text-xs text-slate-300 font-mono tracking-tight transition-all duration-300 min-h-[20px]">
                {searchStageText || 'Connecting to online brand directories and favicon resolvers...'}
              </p>
            </div>

            <div className="w-full max-w-md space-y-1.5">
              <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden p-0.5 border border-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 transition-all duration-200 ease-out shadow-sm"
                  style={{ width: `${Math.max(8, searchProgress)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 font-mono">
                <span>Query: "{activeSearchTerm}"</span>
                <span className="text-blue-300 font-semibold">{searchProgress}% complete</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <span className="text-[11px] text-slate-400 italic">
                Scanning brand vectors, Google 128px HD icons & official CDN assets...
              </span>
              <button
                type="button"
                onClick={handleSkipSearchWait}
                className="text-xs text-blue-400 hover:text-blue-300 underline font-medium cursor-pointer"
              >
                Skip wait
              </button>
            </div>
          </div>
        )}

        {/* Dynamic State 2: Discovered Online & Vector Results */}
        {!isSearchingOnline && hasSearched && searchQuery.trim() && (
          <div className="discovered-results-box space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-emerald-300">
                  Discovered Authentic Icons ({discoveredResults.length} Result{discoveredResults.length === 1 ? '' : 's'}) for "{searchQuery}"
                </h4>
              </div>
              <button
                type="button"
                onClick={handleClearSearch}
                className="text-xs text-slate-300 hover:text-white flex items-center gap-1.5 cursor-pointer self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear & Show All Categories</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5">
              {discoveredResults.map((item) => {
                const isSelected = selectedPresetId === item.id;
                const IconComponent = item.iconComponent;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectDiscoveredIcon(item)}
                    className={`discovered-icon-card relative p-3.5 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98] flex flex-col items-center justify-between text-center cursor-pointer min-h-[125px] group overflow-hidden ${
                      isSelected
                        ? 'border-blue-500 bg-blue-500/20 shadow-xl ring-2 ring-blue-400'
                        : 'border-white/15 bg-[#070C18]/90 hover:border-blue-400/50 hover:bg-[#0D1528]'
                    }`}
                    style={isSelected ? { borderColor: item.color } : undefined}
                  >
                    <span className="source-pill text-[9px] font-mono px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-slate-300 mb-1 max-w-full truncate">
                      {item.sourceLabel}
                    </span>

                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center p-2 shadow-md relative z-10 border bg-[#070C18]"
                      style={{ borderColor: isSelected ? item.color : 'rgba(255,255,255,0.15)' }}
                    >
                      {item.iconUrl ? (
                        <img
                          src={item.iconUrl}
                          alt={item.name}
                          className="w-8 h-8 object-contain"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      ) : IconComponent ? (
                        <IconComponent className="w-7 h-7" />
                      ) : (
                        <Globe className="w-7 h-7 text-blue-400" />
                      )}
                    </div>

                    <div className="flex flex-col items-center relative z-10 w-full mt-1.5">
                      <span className="text-xs font-semibold text-slate-100 group-hover:text-white truncate max-w-full">
                        {item.name}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono tracking-tight mt-0.5 truncate max-w-full">
                        {item.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                      </span>
                    </div>

                    {isSelected && (
                      <span
                        className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center text-white shadow-md ring-2 ring-[#050811] z-20"
                        style={{ backgroundColor: item.color || '#3B82F6' }}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Dynamic State 3: Clean Initial State (No icons shown until user searches) */}
        {!isSearchingOnline && (!hasSearched || !searchQuery.trim()) && (
          <div className="space-y-4">
            {/* If an icon was already chosen (e.g. from previous search or file upload), show a compact active icon banner */}
            {(selectedPresetId || (isUsingCustomIcon && customIconPreview)) && (
              <div className="selected-icon-banner p-3.5 rounded-xl bg-blue-500/10 border border-blue-400/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#070C18] border border-white/15 flex items-center justify-center p-1.5 shadow-sm">
                    {isUsingCustomIcon && customIconPreview ? (
                      <img src={customIconPreview} alt="App" className="w-7 h-7 object-contain" />
                    ) : activePreset?.iconUrl ? (
                      <img src={activePreset.iconUrl} alt="App" className="w-7 h-7 object-contain" />
                    ) : activePreset?.iconComponent ? (
                      React.createElement(activePreset.iconComponent, { className: 'w-7 h-7' })
                    ) : (
                      <Globe className="w-7 h-7 text-blue-400" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-white">
                        {activePreset?.name || appName || 'Selected Icon'}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        Selected
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Icon applied to desktop launcher and Windows 11 taskbar preview
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPresetId('');
                    setCustomIconPreview(null);
                    setIsUsingCustomIcon(false);
                  }}
                  className="text-xs text-slate-400 hover:text-red-300 transition-colors cursor-pointer px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10"
                >
                  Clear Icon
                </button>
              </div>
            )}

            {/* Clean, Elegant Search Prompt Box */}
            <div className="icon-search-initial-card p-8 sm:p-10 rounded-2xl bg-[#070C18]/90 border border-white/10 flex flex-col items-center text-center space-y-5">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-400/30 flex items-center justify-center text-blue-400 shadow-xl shadow-blue-500/10">
                <Search className="w-8 h-8" />
              </div>

              <div className="space-y-1.5 max-w-md">
                <h4 className="text-sm sm:text-base font-semibold text-white tracking-wide">
                  Search Any App Icon
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Type any app name (e.g. <span className="text-blue-400 font-medium">Twitter</span>, <span className="text-blue-400 font-medium">WhatsApp</span>, <span className="text-blue-400 font-medium">Slack</span>, <span className="text-blue-400 font-medium">Claude</span>, <span className="text-blue-400 font-medium">Figma</span>, <span className="text-blue-400 font-medium">Spotify</span>, <span className="text-blue-400 font-medium">Uber</span>) in the search bar above to fetch authentic brand vector icons & 128px HD web favicons.
                </p>
              </div>

              {/* Quick Suggestion Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 max-w-xl pt-1">
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-mono mr-1">
                  Popular Apps:
                </span>
                {[
                  'Twitter',
                  'WhatsApp',
                  'Telegram',
                  'Slack',
                  'Discord',
                  'ChatGPT',
                  'Claude',
                  'Figma',
                  'Notion',
                  'Spotify',
                  'YouTube',
                  'Netflix',
                  'Uber',
                  'Airbnb',
                ].map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      setSearchQuery(name);
                      start3SecondSearch(name);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-blue-500/20 border border-white/10 hover:border-blue-400/40 text-xs font-medium text-slate-300 hover:text-white transition-all cursor-pointer active:scale-95 shadow-sm"
                  >
                    {name}
                  </button>
                ))}
              </div>

              {/* Upload Custom Icon Tile */}
              <div className="pt-3 w-full max-w-sm border-t border-white/[0.08] flex items-center justify-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/svg+xml,image/webp,image/x-icon"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-dashed border-white/20 hover:border-blue-400/60 text-xs font-medium text-slate-300 hover:text-white transition-all cursor-pointer"
                >
                  <Upload className="w-4 h-4 text-blue-400" />
                  <span>Or Upload Custom Icon File (PNG, SVG, ICO)</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Render Section 2: Launch Engine & Multi-Account Profiles
  const renderSectionEngine = () => (
    <div className="app-form-card p-6 sm:p-8 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
        <div>
          <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-200 flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-400" />
            <span>2. Choose Launch Engine (Option 1 vs Option 2)</span>
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Select whether to open in Chrome/Edge or in Taskapp's standalone browser shell with persistent login.
          </p>
        </div>
      </div>

      {/* Launch Mode Selection: Option 1 vs Option 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Option 1: Open in Google Chrome / Microsoft Edge (Blurred + Coming Soon) */}
        <div
          aria-disabled="true"
          className="launch-mode-card p-6 rounded-2xl border border-white/10 bg-[#070C18]/70 flex flex-col justify-between space-y-4 relative overflow-hidden cursor-not-allowed select-none"
        >
          {/* Coming Soon Overlay */}
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#050811]/45 backdrop-blur-[2px] p-4 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-200 text-xs font-semibold uppercase tracking-widest shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-blue-300" />
              <span>Coming Soon</span>
            </span>
            <span className="text-[11px] text-slate-300 mt-2 font-medium">
              Chrome & Edge Multi-Browser Support
            </span>
          </div>

          <div className="blur-[2.5px] opacity-45 pointer-events-none flex flex-col justify-between space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Radio
                className="w-4 h-4 text-slate-500"
              />
              <h4 className="text-sm font-medium text-white flex items-center gap-2">
                <span>Option 1: Open in Chrome / Edge</span>
              </h4>
            </div>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/10 border border-white/15 text-slate-200">
              System Browser
            </span>
          </div>

          <div className="google-trust-badge inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-medium self-start">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Safe & Secure • Trusted by Google</span>
          </div>

          <p className="text-xs text-slate-200 leading-relaxed font-normal">
            Opens this app in your regular <span className="text-white font-medium">Google Chrome</span> or <span className="text-white font-medium">Microsoft Edge</span> browser with official Google OAuth sandboxing and zero credential leakage.
          </p>

          <div className="pt-2 border-t border-white/[0.08] text-[11px] text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
              <span>Uses your default browser tabs, bookmarks, and regular profiles.</span>
            </div>

            <div className="flex items-center gap-1.5 self-end sm:self-auto">
              {(['ask_every_time', 'chrome', 'edge'] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  disabled
                  className="browser-pref-pill px-2.5 py-1 rounded text-[10px] font-medium bg-white/5 text-slate-400 border border-white/10"
                >
                  {b === 'ask_every_time' ? 'Ask Every Time' : b === 'chrome' ? 'Chrome' : 'Edge'}
                </button>
              ))}
            </div>
          </div>
          </div>
        </div>

        {/* Option 2: Open in Taskapp Standalone Browser Shell */}
        <div
          onClick={() => setLaunchMode('standalone_app')}
          className={`launch-mode-card p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-4 relative overflow-hidden ${launchMode === 'standalone_app'
            ? 'bg-emerald-600/15 border-emerald-400 shadow-xl shadow-emerald-500/15 ring-1 ring-emerald-400'
            : 'bg-[#070C18]/80 border-white/15 hover:border-white/30 hover:bg-[#0D1528]'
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

          <div className="launch-notice-box p-3.5 rounded-xl bg-black/40 border border-emerald-400/25 space-y-1.5 text-[11px]">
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

      {/* Conditional Account Configuration */}
      {launchMode === 'system_browser' ? (
        <div className="space-y-6 pt-2 border-t border-white/[0.08]">
          <div className="google-security-callout p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3.5 shadow-sm">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h5 className="text-xs font-semibold text-emerald-300">
                  Safe & Secure • Official Google & Microsoft Browser Engine
                </h5>
                <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 font-semibold">
                  Zero Interception
                </span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
                Option 1 opens directly in your installed <strong className="text-white font-medium">Google Chrome</strong> or <strong className="text-white font-medium">Microsoft Edge</strong> browser. All passwords, 2-Step Verification, and OAuth cookies remain strictly in your browser's encrypted profile—Taskapp never reads, intercepts, or transmits your credentials.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
            <div>
              <h4 className="text-sm font-semibold tracking-wider uppercase text-slate-200 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>Multi-Account Profiles & Launch Policy</span>
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                Specify which email accounts to isolate, or prompt the Account Picker popup every time.
              </p>
            </div>

            <button
              type="button"
              onClick={handleAddProfile}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 border border-blue-400/30 text-blue-300 hover:text-white text-xs font-medium transition-all duration-200 cursor-pointer self-start sm:self-auto shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Account</span>
            </button>
          </div>

          {/* Launch Policy Options */}
          <div className="space-y-3">
            <label className="block text-xs font-medium text-slate-300 tracking-wide flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              <span>When clicking the taskbar shortcut:</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                onClick={() => setLaunchPolicy('ask_every_time')}
                className={`launch-policy-card p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 ${launchPolicy === 'ask_every_time'
                  ? 'bg-blue-600/20 border-blue-400 shadow-md shadow-blue-500/15 ring-1 ring-blue-400/80'
                  : 'bg-[#070C18]/80 border-white/15 hover:border-white/30 hover:bg-[#0D1528]'
                  }`}
              >
                <Radio
                  className={`w-4 h-4 mt-0.5 shrink-0 ${launchPolicy === 'ask_every_time' ? 'text-blue-400' : 'text-slate-500'
                    }`}
                />
                <div className="space-y-1">
                  <h5 className="text-xs font-semibold text-white flex items-center gap-2">
                    <span>Ask Every Time (Account Picker)</span>
                    <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-blue-500/25 text-blue-300 border border-blue-400/30 font-mono font-semibold">
                      Recommended
                    </span>
                  </h5>
                  <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
                    Pops up the compact frameless account selector right above the taskbar so you can pick which account to open.
                  </p>
                </div>
              </div>

              <div
                onClick={() => setLaunchPolicy('always_launch_specific')}
                className={`launch-policy-card p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 ${launchPolicy === 'always_launch_specific'
                  ? 'bg-blue-600/20 border-blue-400 shadow-md shadow-blue-500/15 ring-1 ring-blue-400/80'
                  : 'bg-[#070C18]/80 border-white/15 hover:border-white/30 hover:bg-[#0D1528]'
                  }`}
              >
                <Radio
                  className={`w-4 h-4 mt-0.5 shrink-0 ${launchPolicy === 'always_launch_specific' ? 'text-blue-400' : 'text-slate-500'
                    }`}
                />
                <div className="space-y-1">
                  <h5 className="text-xs font-semibold text-white">
                    <span>Always Launch Specific Account</span>
                  </h5>
                  <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
                    Immediately opens the selected primary account window directly without showing the picker popup.
                  </p>
                </div>
              </div>
            </div>

            {launchPolicy === 'always_launch_specific' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-400/30 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-blue-200">
                    Select Primary Account to Launch Automatically:
                  </span>
                  <span className="text-[10px] text-slate-400">Direct launch target</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {profiles.map((p) => {
                    const isPrimary = selectedDefaultProfId === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedDefaultProfId(p.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 border transition-all cursor-pointer ${isPrimary
                          ? 'bg-blue-600/30 border-blue-400 text-white shadow-sm ring-1 ring-blue-400'
                          : 'bg-black/30 border-white/10 text-slate-300 hover:text-white'
                          }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: p.color }}
                        />
                        <span className="truncate max-w-[200px]">{p.label}</span>
                        {isPrimary && <Check className="w-3.5 h-3.5 text-blue-300 stroke-[3]" />}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </div>

          {/* Target Browser Selection for Option 1 */}
          <div className="browser-routing-box p-4 rounded-xl bg-blue-500/10 border border-blue-400/25 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-blue-200 uppercase tracking-wider flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                <span>Target Browser Selection</span>
              </span>
              <span className="text-[10px] text-blue-300 font-mono bg-blue-500/20 px-2 py-0.5 rounded border border-blue-400/30">
                Multi-Account Routing
              </span>
            </div>

            <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
              Choose which browser to open your accounts in, or select <span className="text-white font-medium">Ask Every Time</span> to pick between Chrome and Edge on each launch:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setBrowserPreference('chrome')}
                className={`browser-pref-btn p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${browserPreference === 'chrome'
                  ? 'bg-blue-600/25 border-blue-400 text-white shadow-sm ring-1 ring-blue-400'
                  : 'bg-[#070C18] border-white/10 text-slate-300 hover:text-white hover:bg-white/[0.04]'
                  }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
                  <span className="text-xs font-medium">Google Chrome</span>
                </div>
                {browserPreference === 'chrome' && <Check className="w-3.5 h-3.5 text-blue-300" />}
              </button>

              <button
                type="button"
                onClick={() => setBrowserPreference('edge')}
                className={`browser-pref-btn p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${browserPreference === 'edge'
                  ? 'bg-blue-600/25 border-blue-400 text-white shadow-sm ring-1 ring-blue-400'
                  : 'bg-[#070C18] border-white/10 text-slate-300 hover:text-white hover:bg-white/[0.04]'
                  }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-teal-400 shrink-0" />
                  <span className="text-xs font-medium">Microsoft Edge</span>
                </div>
                {browserPreference === 'edge' && <Check className="w-3.5 h-3.5 text-blue-300" />}
              </button>

              <button
                type="button"
                onClick={() => setBrowserPreference('ask_every_time')}
                className={`browser-pref-btn p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${browserPreference === 'ask_every_time'
                  ? 'bg-emerald-600/25 border-emerald-400 text-white shadow-sm ring-1 ring-emerald-400'
                  : 'bg-[#070C18] border-white/10 text-slate-300 hover:text-white hover:bg-white/[0.04]'
                  }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  <span className="text-xs font-medium">Ask Every Time</span>
                </div>
                {browserPreference === 'ask_every_time' && <Check className="w-3.5 h-3.5 text-emerald-300" />}
              </button>
            </div>
          </div>

          {/* Configured Account Profiles Header */}
          <div className="flex items-center justify-between pt-1">
            <div>
              <label className="block text-xs font-medium text-slate-300 tracking-wide">
                Configured Account Profiles ({profiles.length})
              </label>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Configure individual email and account sessions for Chrome or Edge.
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

          {/* Configured Account Profiles List */}
          <div className="space-y-3">
            <AnimatePresence>
              {profiles.map((prof, index) => (
                <motion.div
                  key={prof.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="profile-config-row p-4 rounded-xl bg-[#070C18]/90 border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="flex-1">
                      <input
                        type="text"
                        value={prof.label}
                        onChange={(e) => handleUpdateProfile(prof.id, { label: e.target.value })}
                        placeholder={`e.g. Account ${index + 1} / username@gmail.com`}
                        className="app-form-input w-full px-3.5 py-2 rounded-lg bg-[#050811] border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-400"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-auto">
                    <div className="color-picker-box flex items-center gap-1.5 bg-black/40 px-2.5 py-1.5 rounded-lg border border-white/10">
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
                      className="p-1.5 rounded-md text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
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
        <div className="launch-notice-box p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5">
            <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
          </div>
          <div className="space-y-1">
            <h5 className="text-xs font-semibold text-emerald-300">
              Single Account Mode (Auto-Saved Login)
            </h5>
            <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
              No manual account setup needed here. When you launch this standalone app for the first time, simply sign in once with your account. Taskapp automatically remembers your login session permanently for all future launches.
            </p>
          </div>
        </div>
      )}
    </div>
  );

  // Render Section 3: App Security & PIN Lock (Pure Focused Security Step)
  const renderSectionSecurity = () => (
    <div className="app-form-card p-6 sm:p-8 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
        <div>
          <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-200 flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-400" />
            <span>3. App Security & PIN Typer</span>
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Require a custom 4-digit or 6-digit security PIN before launching this app.
          </p>
        </div>
        {pinType !== 'none' && (
          <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 self-start sm:self-auto flex items-center gap-1.5 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>{pinType === '4_digit' ? '4-Digit PIN' : '6-Digit PIN'} Active</span>
          </span>
        )}
      </div>

      {/* PIN Type Selector: No PIN vs 4-Digit PIN vs 6-Digit PIN */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {/* Option: No PIN */}
        <div
          onClick={() => {
            setPinType('none');
            setPinCode('');
            setPinError(null);
          }}
          className={`pin-mode-card p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${pinType === 'none'
            ? 'bg-slate-800/40 border-slate-400 shadow-md ring-1 ring-slate-400/50'
            : 'bg-[#070C18]/80 border-white/15 hover:border-white/30 hover:bg-[#0D1528]'
            }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Radio className={`w-4 h-4 ${pinType === 'none' ? 'text-slate-200' : 'text-slate-500'}`} />
              <h4 className="text-xs font-semibold text-white">No PIN</h4>
            </div>
            <ShieldOff className="w-4 h-4 text-slate-400" />
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
            Direct launch with no PIN verification prompt.
          </p>
        </div>

        {/* Option: 4-Digit PIN */}
        <div
          onClick={() => {
            setPinType('4_digit');
            if (pinCode.length > 4) setPinCode(pinCode.slice(0, 4));
            setPinError(null);
          }}
          className={`pin-mode-card p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${pinType === '4_digit'
            ? 'bg-amber-600/15 border-amber-400 shadow-md shadow-amber-500/10 ring-1 ring-amber-400'
            : 'bg-[#070C18]/80 border-white/15 hover:border-white/30 hover:bg-[#0D1528]'
            }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Radio className={`w-4 h-4 ${pinType === '4_digit' ? 'text-amber-400' : 'text-slate-500'}`} />
              <h4 className="text-xs font-semibold text-white">4-Digit PIN</h4>
            </div>
            <KeyRound className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
            Quick 4-number passcode (e.g. 1 2 3 4) for fast access.
          </p>
        </div>

        {/* Option: 6-Digit PIN */}
        <div
          onClick={() => {
            setPinType('6_digit');
            setPinError(null);
          }}
          className={`pin-mode-card p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${pinType === '6_digit'
            ? 'bg-emerald-600/15 border-emerald-400 shadow-md shadow-emerald-500/10 ring-1 ring-emerald-400'
            : 'bg-[#070C18]/80 border-white/15 hover:border-white/30 hover:bg-[#0D1528]'
            }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Radio className={`w-4 h-4 ${pinType === '6_digit' ? 'text-emerald-400' : 'text-slate-500'}`} />
              <h4 className="text-xs font-semibold text-white">6-Digit PIN</h4>
            </div>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
            Maximum security 6-number passcode (e.g. 1 2 3 4 5 6).
          </p>
        </div>
      </div>

      {/* Interactive PIN Typer Workspace */}
      {pinType !== 'none' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="pin-workspace-box p-6 sm:p-8 rounded-xl bg-black/40 border border-white/10 flex flex-col items-center space-y-5"
        >
          <div className="text-center space-y-1">
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-200">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>Set Your {pinType === '4_digit' ? '4-Digit' : '6-Digit'} Security PIN</span>
            </div>
            <p className="text-[11px] text-slate-400 font-light">
              Type using your physical keyboard numbers or tap the dial pad below.
            </p>
          </div>

          {/* PIN Visual Slots */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {Array.from({ length: pinLength }).map((_, idx) => {
              const digit = pinCode[idx];
              const isFilled = digit !== undefined;
              const isCurrent = idx === pinCode.length;

              return (
                <div
                  key={idx}
                  className={`w-12 h-16 sm:w-14 sm:h-18 rounded-xl border flex items-center justify-center text-xl sm:text-2xl font-bold font-mono transition-all duration-200 ${isFilled
                    ? 'pin-slot-filled bg-amber-500/20 border-amber-400 text-amber-200 shadow-lg shadow-amber-500/25'
                    : isCurrent
                      ? 'pin-slot-current bg-[#0D1528] border-amber-400 ring-2 ring-amber-400/50 animate-pulse text-amber-300'
                      : 'pin-slot-unfilled bg-[#070C18] border-white/20 text-slate-500'
                    }`}
                >
                  {isFilled ? (showPin ? digit : '●') : ''}
                </div>
              );
            })}
          </div>

          {/* Visibility Toggle & Digit Counter */}
          <div className="flex items-center justify-between w-full max-w-xs text-xs px-1">
            <button
              type="button"
              onClick={() => setShowPin(!showPin)}
              className="flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              {showPin ? <EyeOff className="w-3.5 h-3.5 text-amber-400" /> : <Eye className="w-3.5 h-3.5 text-slate-400" />}
              <span>{showPin ? 'Hide Digits' : 'Reveal PIN'}</span>
            </button>

            <div className="flex items-center gap-1.5 text-[11px]">
              {pinCode.length === pinLength ? (
                <span className="text-emerald-400 flex items-center gap-1 font-medium">
                  <Check className="w-3.5 h-3.5" />
                  <span>Ready ({pinCode.length}/{pinLength})</span>
                </span>
              ) : (
                <span className="text-slate-400">
                  {pinCode.length} of {pinLength} digits entered
                </span>
              )}
            </div>
          </div>

          {/* Interactive Numeric Dial Pad */}
          <div className="w-full max-w-[280px] grid grid-cols-3 gap-2.5 pt-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleDialPadPress(num.toString())}
                className="dialpad-btn h-13 rounded-xl bg-[#0D1528] hover:bg-amber-500/20 border border-white/15 hover:border-amber-400/40 text-lg font-semibold font-mono text-white hover:text-amber-200 transition-all active:scale-95 flex items-center justify-center cursor-pointer shadow-sm"
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              onClick={handleDialPadClear}
              title="Clear All"
              className="dialpad-action-btn h-13 rounded-xl bg-[#0D1528]/60 hover:bg-red-500/20 border border-white/15 hover:border-red-400/40 text-xs font-medium text-slate-300 hover:text-red-300 transition-all active:scale-95 flex items-center justify-center cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => handleDialPadPress('0')}
              className="dialpad-btn h-13 rounded-xl bg-[#0D1528] hover:bg-amber-500/20 border border-white/15 hover:border-amber-400/40 text-lg font-semibold font-mono text-white hover:text-amber-200 transition-all active:scale-95 flex items-center justify-center cursor-pointer shadow-sm"
            >
              0
            </button>
            <button
              type="button"
              onClick={handleDialPadBackspace}
              title="Backspace"
              className="dialpad-action-btn h-13 rounded-xl bg-[#0D1528]/60 hover:bg-white/15 border border-white/15 hover:border-white/30 text-slate-300 hover:text-white transition-all active:scale-95 flex items-center justify-center cursor-pointer"
            >
              <Delete className="w-4 h-4" />
            </button>
          </div>

          {pinError && (
            <p className="text-xs text-red-400 font-medium bg-red-500/10 border border-red-500/20 px-3 py-1.5 rounded-lg">
              {pinError}
            </p>
          )}
        </motion.div>
      )}

      {/* PIN Security Don'ts Guidelines Box */}
      <div className="pin-donts-box p-5 sm:p-6 rounded-xl bg-amber-500/10 border border-amber-500/25 space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-300 font-bold text-xs shrink-0">
            !
          </div>
          <h4 className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
            PIN Security Don'ts (Important Safety Guidelines)
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-[11px] text-slate-300">
          <div className="flex items-start gap-2.5 bg-black/30 p-3 rounded-lg border border-white/[0.06]">
            <span className="text-red-400 font-bold shrink-0">✕</span>
            <span><strong className="text-white font-medium">Don't use simple sequences:</strong> Avoid predictable codes like <code className="text-amber-300 bg-amber-950/40 px-1 py-0.5 rounded">1234</code>, <code className="text-amber-300 bg-amber-950/40 px-1 py-0.5 rounded">0000</code>, repeated digits, or birth dates.</span>
          </div>

          <div className="flex items-start gap-2.5 bg-black/30 p-3 rounded-lg border border-white/[0.06]">
            <span className="text-red-400 font-bold shrink-0">✕</span>
            <span><strong className="text-white font-medium">Don't share your PIN:</strong> Never send your passcode over chat or write it on desktop sticky notes.</span>
          </div>

          <div className="flex items-start gap-2.5 bg-black/30 p-3 rounded-lg border border-white/[0.06]">
            <span className="text-red-400 font-bold shrink-0">✕</span>
            <span><strong className="text-white font-medium">Don't forget your passcode:</strong> Passcodes use offline zero-knowledge local encryption. If lost, locked sessions cannot be reset.</span>
          </div>

          <div className="flex items-start gap-2.5 bg-black/30 p-3 rounded-lg border border-white/[0.06]">
            <span className="text-red-400 font-bold shrink-0">✕</span>
            <span><strong className="text-white font-medium">Don't reuse the same PIN:</strong> Use distinct passcodes for work, banking, and private social media profiles.</span>
          </div>
        </div>
      </div>
    </div>
  );

  // Render Section 4: Complete App Preview of All & Final Taskbar Review (Dedicated Step 4)
  const renderSectionStep4PreviewAll = () => {
    const ActiveIconComponent = activePreset?.iconComponent;
    const accentColor = isUsingCustomIcon ? '#3B82F6' : activePreset?.color || '#3B82F6';

    return (
      <div className="space-y-8 animate-in fade-in duration-300">
        {/* Section Step 4 Editorial Banner */}
        <div className="preview-header-banner app-form-card p-6 sm:p-8 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="step4-tag flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-blue-400">
              <Sparkle className="w-4 h-4 text-blue-400" />
              <span>Step 4 • Final Review & Live Desktop Preview</span>
            </div>
            <h3 className="step4-heading text-lg sm:text-xl font-semibold text-white">
              Complete Preview of All Configured App Parameters
            </h3>
            <p className="step4-subtext text-xs text-slate-300">
              Inspect your live Windows window preview, taskbar simulator, isolated accounts, and security settings.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="step4-ready-badge text-xs font-medium px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Ready to Launch</span>
            </span>
          </div>
        </div>

        {/* Top Half: 2-Column Split of Live App Window Mockup + Windows 11 Taskbar Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Realistic Windows 11 App Window Mockup (lg:col-span-6) */}
          <div className="lg:col-span-6 app-form-card p-6 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="preview-section-title text-xs font-semibold tracking-wider uppercase text-slate-200">
                  Live Windows Desktop Mockup
                </span>
              </div>
              <span className="mockup-frame-badge text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-slate-300">
                Window Frame
              </span>
            </div>

            {/* Mockup Frame */}
            <div className="app-mockup-window rounded-xl bg-[#070C18] border border-white/15 shadow-2xl overflow-hidden flex flex-col">
              {/* Window Title Bar */}
              <div className="mockup-titlebar h-8 px-3.5 bg-[#0D1528] border-b border-white/10 flex items-center justify-between select-none">
                <div className="flex items-center gap-2.5 truncate max-w-[240px]">
                  <div className="w-4 h-4 rounded flex items-center justify-center shrink-0">
                    {isUsingCustomIcon && customIconPreview ? (
                      <img src={customIconPreview} alt="App" className="w-4 h-4 object-cover rounded-xs" />
                    ) : activePreset?.iconUrl ? (
                      <img src={activePreset.iconUrl} alt="App" className="w-4 h-4 object-contain rounded-xs" />
                    ) : ActiveIconComponent ? (
                      <ActiveIconComponent className="w-4 h-4" />
                    ) : (
                      <Globe className="w-4 h-4 text-blue-400" />
                    )}
                  </div>
                  <span className="mockup-titlebar-text text-xs text-slate-200 font-medium truncate">
                    {appName || 'New Application'}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-0.5 bg-slate-400 rounded-sm" />
                  <span className="w-2.5 h-2.5 border border-slate-400 rounded-xs" />
                  <span className="w-2.5 h-2.5 text-slate-400 flex items-center justify-center text-xs leading-none">✕</span>
                </div>
              </div>

              {/* Window Content Canvas */}
              <div className="mockup-canvas p-8 flex flex-col items-center justify-center text-center space-y-5 relative bg-gradient-to-b from-[#070C18] to-[#040812]">
                {/* Glow Icon Aura */}
                <div
                  className="mockup-icon-box relative w-24 h-24 rounded-2xl flex items-center justify-center p-4 shadow-2xl transition-transform duration-300 hover:scale-105 border bg-[#090F1E]"
                  style={{
                    borderColor: accentColor,
                    boxShadow: `0 0 40px -5px ${accentColor}44, 0 10px 25px -5px rgba(0,0,0,0.8)`,
                  }}
                >
                  {isUsingCustomIcon && customIconPreview ? (
                    <img src={customIconPreview} alt="App" className="w-full h-full object-cover rounded-xl" />
                  ) : activePreset?.iconUrl ? (
                    <img src={activePreset.iconUrl} alt="App" className="w-14 h-14 object-contain rounded-xl" />
                  ) : ActiveIconComponent ? (
                    <ActiveIconComponent className="w-14 h-14" />
                  ) : (
                    <Globe className="w-14 h-14 text-blue-400" />
                  )}

                  {pinType !== 'none' && (
                    <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-amber-500 flex items-center justify-center text-white shadow-md ring-2 ring-[#070C18]">
                      <Lock className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                {/* App Name & URL */}
                <div className="space-y-1.5 w-full px-4">
                  <h4 className="mockup-app-title text-lg font-semibold text-white truncate">
                    {appName || 'Application Name'}
                  </h4>
                  <p className="mockup-app-url text-xs text-slate-400 font-mono truncate flex items-center justify-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="truncate">{appUrl || 'https://...'}</span>
                  </p>
                </div>

                {/* Spec Badges */}
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  <span className={`mockup-badge-engine text-[11px] px-3 py-1 rounded-full font-medium border ${launchMode === 'standalone_app'
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    : 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                    }`}>
                    {launchMode === 'standalone_app' ? 'Standalone WebView2' : `System Browser (${browserPreference})`}
                  </span>

                  <span className="mockup-badge-accounts text-[11px] px-3 py-1 rounded-full font-medium border bg-white/5 text-slate-300 border-white/10">
                    {launchMode === 'standalone_app' ? '1 Account (Auto-Saved)' : `${profiles.length} Profiles`}
                  </span>

                  {pinType !== 'none' ? (
                    <span className="mockup-badge-security text-[11px] px-3 py-1 rounded-full font-medium border bg-amber-500/15 text-amber-300 border-amber-500/30 flex items-center gap-1">
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>{pinType === '4_digit' ? '4-Digit PIN' : '6-Digit PIN'}</span>
                    </span>
                  ) : (
                    <span className="mockup-badge-unprotected text-[11px] px-3 py-1 rounded-full font-medium border bg-slate-500/10 text-slate-400 border-white/10">
                      No PIN Lock
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Windows 11 Taskbar Dock Simulator & Taskbar Pinning Option (lg:col-span-6) */}
          <div className="lg:col-span-6 space-y-6">
            {/* Taskbar Simulator Box */}
            <div className="app-form-card p-6 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <Monitor className="w-4 h-4 text-blue-400" />
                  <span className="preview-section-title text-xs font-semibold tracking-wider uppercase text-slate-200">
                    Windows 11 Taskbar Simulator
                  </span>
                </div>
                <span className={`taskbar-status-badge font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full ${pinToTaskbar ? 'pinned bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'studio-only bg-white/10 text-slate-400'}`}>
                  {pinToTaskbar ? 'Pinned to Taskbar' : 'Studio Only'}
                </span>
              </div>

              {/* Taskbar Bar Strip */}
              <div className="taskbar-strip h-14 rounded-xl bg-[#0E1528]/95 border border-white/15 flex items-center justify-center gap-3.5 px-4 shadow-inner">
                {/* Windows Start Button */}
                <div className="w-7 h-7 rounded flex items-center justify-center opacity-70 hover:opacity-100 cursor-pointer">
                  <div className="grid grid-cols-2 gap-0.5 w-4 h-4">
                    <div className="bg-[#0078D4] rounded-xs"></div>
                    <div className="bg-[#0078D4] rounded-xs"></div>
                    <div className="bg-[#0078D4] rounded-xs"></div>
                    <div className="bg-[#0078D4] rounded-xs"></div>
                  </div>
                </div>

                {/* Windows Search Icon */}
                <div className="w-7 h-7 rounded flex items-center justify-center opacity-60">
                  <Search className="w-4 h-4 text-slate-300" />
                </div>

                {/* Windows Edge Icon */}
                <div className="w-7 h-7 rounded flex items-center justify-center opacity-60">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-teal-500 to-blue-500" />
                </div>

                {/* Taskapp Studio Pinned Item */}
                {pinToTaskbar ? (
                  <div
                    className="pinned-app-item relative group p-2 rounded-lg bg-blue-500/20 border border-blue-400/40 shadow-md flex items-center justify-center cursor-pointer"
                    title={`Pinned to Taskbar: ${appName}`}
                  >
                    <div className="w-6 h-6 flex items-center justify-center">
                      {isUsingCustomIcon && customIconPreview ? (
                        <img src={customIconPreview} alt="App" className="w-5 h-5 object-cover rounded-xs" />
                      ) : activePreset?.iconUrl ? (
                        <img src={activePreset.iconUrl} alt="App" className="w-5 h-5 object-contain rounded-xs" />
                      ) : ActiveIconComponent ? (
                        <ActiveIconComponent className="w-5 h-5" />
                      ) : (
                        <Globe className="w-5 h-5 text-blue-400" />
                      )}
                    </div>
                    {/* Active Running Indicator */}
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-0.5 bg-blue-400 rounded-full" />
                  </div>
                ) : (
                  <div className="text-[11px] text-slate-500 italic px-2">
                    (Taskbar shortcut not generated)
                  </div>
                )}
              </div>
            </div>

            {/* Shortcut File Configuration Card */}
            <div className="app-form-card p-6 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl space-y-4">
              <h4 className="preview-section-title text-xs font-semibold tracking-wider uppercase text-slate-200 flex items-center gap-2">
                <Pin className="w-4 h-4 text-blue-400" />
                <span>App File (.lnk) Download Saver</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div
                  onClick={() => setPinToTaskbar(true)}
                  className={`taskbar-shortcut-card p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${pinToTaskbar
                    ? 'selected bg-blue-600/15 border-blue-400 shadow-md shadow-blue-500/10 ring-1 ring-blue-400'
                    : 'unselected bg-[#070C18]/80 border-white/15 hover:border-white/30'
                    }`}
                >
                  <Radio className={`w-4 h-4 mt-0.5 ${pinToTaskbar ? 'text-blue-400' : 'text-slate-500'}`} />
                  <div>
                    <h5 className="shortcut-title text-xs font-semibold text-white">Yes, Save in Downloads & Files</h5>
                    <p className="shortcut-desc text-[10px] text-slate-300 mt-0.5">
                      Saves <code className="shortcut-code text-blue-300">{appName || 'App'}.lnk</code> in Downloads & Files.
                    </p>
                  </div>
                </div>

                <div
                  onClick={() => setPinToTaskbar(false)}
                  className={`taskbar-shortcut-card p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${!pinToTaskbar
                    ? 'selected bg-blue-600/15 border-blue-400 shadow-md shadow-blue-500/10 ring-1 ring-blue-400'
                    : 'unselected bg-[#070C18]/80 border-white/15 hover:border-white/30'
                    }`}
                >
                  <Radio className={`w-4 h-4 mt-0.5 ${!pinToTaskbar ? 'text-blue-400' : 'text-slate-500'}`} />
                  <div>
                    <h5 className="shortcut-title text-xs font-semibold text-white">No, Studio Only</h5>
                    <p className="shortcut-desc text-[10px] text-slate-300 mt-0.5">
                      Save inside Taskapp Studio dashboard.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Half: Complete 360° Configuration Breakdown Matrix */}
        <div className="app-form-card p-6 sm:p-8 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
            <h4 className="preview-section-title text-xs font-semibold tracking-wider uppercase text-slate-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Complete Specification Breakdown of All Settings</span>
            </h4>
            <span className="spec-validated-badge text-[10px] text-slate-400 font-mono">
              All 4 Steps Validated
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            {/* Identity Card */}
            <div className="spec-matrix-card p-4 rounded-xl bg-[#070C18] border border-white/10 space-y-2">
              <div className="spec-card-label flex items-center justify-between text-slate-400 text-[10px] uppercase tracking-wider">
                <span>1. App Identity</span>
                <Globe className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <div className="space-y-1">
                <p className="spec-card-value font-semibold text-white text-sm truncate">{appName || 'Untitled'}</p>
                <p className="spec-card-detail text-[11px] text-slate-400 font-mono truncate">{appUrl || 'None'}</p>
              </div>
              <span className="spec-pill pill-blue text-[10px] font-mono text-blue-300 bg-blue-500/10 px-2 py-0.5 rounded block text-center">
                {isUsingCustomIcon ? 'Custom Icon Upload' : `Preset: ${activePreset?.name || 'Gmail'}`}
              </span>
            </div>

            {/* Launch Engine Card */}
            <div className="spec-matrix-card p-4 rounded-xl bg-[#070C18] border border-white/10 space-y-2">
              <div className="spec-card-label flex items-center justify-between text-slate-400 text-[10px] uppercase tracking-wider">
                <span>2. Launch Engine</span>
                <Layers className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="space-y-1">
                <p className="spec-card-value font-semibold text-emerald-400 text-sm truncate">
                  {launchMode === 'standalone_app' ? 'Standalone WebView2' : 'System Browser'}
                </p>
                <p className="spec-card-detail text-[11px] text-slate-400 truncate">
                  {launchMode === 'standalone_app' ? 'Persistent 1-Account Auto Login' : `Routing: ${browserPreference}`}
                </p>
              </div>
              <span className="spec-pill pill-emerald text-[10px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded block text-center">
                {launchMode === 'standalone_app' ? 'Zero Browser Clutter' : 'Google Sandbox'}
              </span>
            </div>

            {/* Account Profiles Card */}
            <div className="spec-matrix-card p-4 rounded-xl bg-[#070C18] border border-white/10 space-y-2">
              <div className="spec-card-label flex items-center justify-between text-slate-400 text-[10px] uppercase tracking-wider">
                <span>Accounts & Policy</span>
                <Radio className="w-3.5 h-3.5 text-sky-400" />
              </div>
              <div className="space-y-1">
                <p className="spec-card-value font-semibold text-white text-sm">
                  {launchMode === 'standalone_app' ? '1 Account' : `${profiles.length} Account Profiles`}
                </p>
                <p className="spec-card-detail text-[11px] text-slate-400 truncate">
                  {launchMode === 'standalone_app' ? 'Single Persistent' : launchPolicy === 'ask_every_time' ? 'Account Picker Popup' : 'Auto Launch Specific'}
                </p>
              </div>
              <div className="flex items-center gap-1.5 pt-1 overflow-x-auto no-scrollbar">
                {profiles.map((p) => (
                  <span
                    key={p.id}
                    className="w-2.5 h-2.5 rounded-full shrink-0 shadow-xs"
                    style={{ backgroundColor: p.color }}
                    title={p.label}
                  />
                ))}
              </div>
            </div>

            {/* Security Lock Card */}
            <div className="spec-matrix-card p-4 rounded-xl bg-[#070C18] border border-white/10 space-y-2">
              <div className="spec-card-label flex items-center justify-between text-slate-400 text-[10px] uppercase tracking-wider">
                <span>3. Security PIN</span>
                <Lock className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <div className="space-y-1">
                <p className="spec-card-value font-semibold text-amber-300 text-sm truncate">
                  {pinType === 'none' ? 'No Passcode' : `${pinType === '4_digit' ? '4-Digit' : '6-Digit'} Hardware PIN`}
                </p>
                <p className="spec-card-detail text-[11px] text-slate-400 truncate">
                  {pinType === 'none' ? 'Instant Launch' : 'Protected on Taskbar Launch'}
                </p>
              </div>
              <span className={`spec-pill text-[10px] font-mono px-2 py-0.5 rounded block text-center ${pinType !== 'none' ? 'pill-amber bg-amber-500/15 text-amber-300' : 'pill-slate bg-slate-500/10 text-slate-400'}`}>
                {pinType !== 'none' ? 'PIN Active' : 'Unprotected'}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="app-page-root relative w-full min-h-screen bg-[#050811] text-[#F5F3ED] flex flex-col justify-between overflow-x-hidden select-none">
      {/* 3D Realistic Fluid Wave Image Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Dark Mode Wave */}
        <img
          src={heroFluidWave}
          alt="3D Fluid Wave Dark"
          loading="eager"
          decoding="async"
          className="app-wave-dark absolute inset-0 w-full h-full object-cover object-right-bottom mix-blend-screen opacity-50 select-none pointer-events-none transform-gpu"
        />
        {/* Light Mode Pearlescent Wave */}
        <img
          src={lightFluidWave}
          alt="3D Fluid Wave Light"
          loading="eager"
          decoding="async"
          className="app-wave-light absolute inset-0 w-full h-full object-cover object-bottom opacity-85 select-none pointer-events-none transform-gpu"
        />
        <div className="page-ambient-overlay absolute inset-0 bg-gradient-to-b from-[#050811]/92 via-[#050811]/88 to-[#03060E]/95 pointer-events-none" />
      </div>

      {/* --- Top Navigation Bar (Full-Screen Max-7xl Width) --- */}
      <header className="relative z-30 w-full max-w-7xl mx-auto pl-20 sm:pl-24 pr-6 sm:pr-10 lg:pr-12 pt-8 pb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex items-center gap-2.5 text-xs tracking-[0.2em] uppercase text-slate-400 hover:text-white transition-colors duration-300 font-medium cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
          <span>Back to Studio</span>
        </button>

        <div className="absolute left-1/2 -translate-x-1/2">
          <button
            type="button"
            onClick={onBack}
            className="font-serif-luxury text-2xl tracking-tight text-[#F7F5EE] hover:opacity-80 transition-opacity font-normal cursor-pointer flex items-center gap-2.5"
            title="Navigate to Home Studio"
          >
            <TaskappLogo className="w-6 h-6 shrink-0 shadow-md shadow-blue-500/20" />
            <span>Taskapp</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-blue-400/90 font-medium bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>App {Math.min(currentAppCount + 1, maxApps)} of {maxApps}</span>
          </div>
        </div>
      </header>

      {/* --- Main Content Area (Full-Screen Max-7xl Width) --- */}
      <main className="relative z-20 w-full max-w-7xl mx-auto pl-20 sm:pl-24 pr-6 sm:pr-10 lg:pr-12 py-6 flex-1 flex flex-col space-y-8">
        {/* Section Editorial Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-white/[0.08]">
          <div className="flex flex-col space-y-1.5">
            <span className="text-[11px] font-medium tracking-[0.25em] text-blue-400 uppercase">
              New Web Application Studio
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#F7F5EE] font-normal tracking-tight">
              Configure Your Desktop App
            </h2>
            <p className="font-editorial-italic text-base sm:text-xl text-slate-300 font-light">
              4-Step creation studio with multi-account isolation, PIN security lock, and taskbar live preview.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-400 px-3 py-1 rounded-full bg-white/5 border border-white/10 self-start sm:self-auto">
            Step {currentStep} of 4
          </div>
        </div>

        {/* --- Top Stepper Progress Navigation Tabs (Pure 4-Step Flow with Gated Step Progression) --- */}
        <nav aria-label="Creation Steps" className="stepper-nav-bar w-full flex flex-col space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {STEPS.map((step) => {
              const isCurrent = currentStep === step.id;
              const isPassed = currentStep > step.id;
              const unlocked = isStepUnlocked(step.id);
              const StepIcon = step.icon;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleStepClick(step.id)}
                  disabled={!unlocked && !isPassed}
                  title={
                    !unlocked
                      ? `Complete Step ${step.id - 1} first to unlock ${step.title}`
                      : `Go to ${step.title}`
                  }
                  className={`step-tab-btn p-3.5 rounded-xl border text-left transition-all duration-200 flex items-center justify-between gap-3 ${
                    isCurrent
                      ? 'bg-blue-600/20 border-blue-400 shadow-md shadow-blue-500/20 ring-1 ring-blue-400 cursor-default'
                      : isPassed
                        ? 'bg-[#090F1E]/90 border-emerald-500/30 hover:border-emerald-500/60 cursor-pointer'
                        : unlocked
                          ? 'bg-[#090F1E]/60 border-white/15 hover:border-white/30 cursor-pointer'
                          : 'bg-[#090F1E]/30 border-white/5 opacity-40 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-semibold ${
                        isCurrent
                          ? 'bg-blue-500 text-white shadow-md'
                          : isPassed
                            ? 'bg-emerald-500 text-white'
                            : unlocked
                              ? 'bg-white/10 text-slate-300'
                              : 'bg-white/5 text-slate-500'
                      }`}
                    >
                      {isPassed ? (
                        <Check className="w-4 h-4 stroke-[3]" />
                      ) : !unlocked ? (
                        <Lock className="w-3.5 h-3.5 text-slate-500" />
                      ) : (
                        step.id
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`block text-xs font-semibold truncate ${
                            isCurrent
                              ? 'text-white'
                              : unlocked || isPassed
                                ? 'text-slate-300'
                                : 'text-slate-500'
                          }`}
                        >
                          {step.title}
                        </span>
                        {!unlocked && !isPassed && (
                          <span className="text-[9px] uppercase px-1.5 py-0.2 rounded bg-white/5 text-slate-500 font-mono font-medium border border-white/5">
                            Locked
                          </span>
                        )}
                      </div>
                      <span
                        className={`block text-[10px] truncate ${
                          unlocked || isPassed ? 'text-slate-400' : 'text-slate-600'
                        }`}
                      >
                        {step.subtitle}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0 hidden sm:block">
                    {!unlocked && !isPassed ? (
                      <Lock className="w-3.5 h-3.5 text-slate-600" />
                    ) : (
                      <StepIcon
                        className={`w-4 h-4 ${
                          isCurrent
                            ? 'text-blue-400'
                            : isPassed
                              ? 'text-emerald-400'
                              : 'text-slate-500'
                        }`}
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Stepper Progress Bar (4 Equal Segments) */}
          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 via-sky-400 to-emerald-400 rounded-full"
              initial={false}
              animate={{ width: `${(currentStep / 4) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </nav>

        {/* --- Main Configuration Area (Full-Screen 4-Step Studio) --- */}
        <div className="w-full flex flex-col space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Step 1: Identity & Icons */}
              {currentStep === 1 && renderSectionIdentity()}

              {/* Step 2: Engine & Profiles */}
              {currentStep === 2 && renderSectionEngine()}

              {/* Step 3: Security & PIN */}
              {currentStep === 3 && renderSectionSecurity()}

              {/* Step 4: Complete App Preview of All & Final Taskbar Review */}
              {currentStep === 4 && renderSectionStep4PreviewAll()}

              {/* Wizard Step Navigation Bottom Controls */}
              <div className="step-nav-footer flex items-center justify-between pt-6 border-t border-white/[0.08]">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
                    className="btn-step-prev inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 hover:border-white/30 text-slate-300 hover:text-white text-xs font-medium tracking-wide transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous Step</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onBack}
                    className="btn-cancel-action px-6 py-3 rounded-xl border border-white/10 hover:border-white/20 text-slate-400 hover:text-white text-xs font-medium tracking-wider transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                )}

                {currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setFormError(null);
                      if (currentStep === 1 && !isStep1Valid) {
                        setFormError('Please enter both application name and target URL before continuing to Step 2.');
                        return;
                      }
                      if (currentStep === 2) {
                        setIsStep2Completed(true);
                      }
                      if (currentStep === 3 && !isStep3Valid) {
                        setPinError(`Please enter all ${pinLength} digits for your ${pinType === '4_digit' ? '4-Digit' : '6-Digit'} PIN.`);
                        return;
                      }
                      setCurrentStep((prev) => Math.min(4, prev + 1));
                    }}
                    disabled={currentStep === 1 && !isStep1Valid}
                    className={`btn-step-next inline-flex items-center gap-2 px-7 py-3 rounded-xl text-xs font-semibold tracking-wider transition-all shadow-md ${
                      currentStep === 1 && !isStep1Valid
                        ? 'bg-slate-800/80 text-slate-500 border border-white/10 cursor-not-allowed opacity-50'
                        : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/20 hover:scale-[1.02] active:scale-[0.98] cursor-pointer'
                    }`}
                  >
                    <span>Continue to {STEPS[currentStep].title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSaveApp}
                    className="inline-flex items-center gap-2.5 px-9 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-blue-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    {pinToTaskbar ? <Pin className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                    <span>{pinToTaskbar ? 'Create & Save in Downloads' : 'Create & Save to Studio'}</span>
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {formError && (
            <div className="p-4 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-medium text-center shadow-md animate-in fade-in duration-200">
              {formError}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CreateAppScreen;
