import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Settings,
  Rocket,
  Palette,
  Database,
  Shield,
  Download,
  Upload,
  RefreshCw,
  Trash2,
  ExternalLink,
  Laptop,
  Globe,
  Radio,
  Play
} from 'lucide-react';
import { inkParams } from '../ink-bleed/gl/params';
import { type WebAppConfig } from '../App';

export interface AppSettings {
  default_launch_engine: 'standalone_app' | 'system_browser';
  default_browser: 'ask_every_time' | 'edge' | 'chrome';
  auto_pin_taskbar: boolean;
  default_theme: 'dark' | 'light';
  ink_speed: 'fast' | 'normal' | 'cinematic';
  ink_tendril_level: 'minimal' | 'balanced' | 'intense';
  require_pin_by_default: boolean;
}

export const DEFAULT_SETTINGS: AppSettings = {
  default_launch_engine: 'standalone_app',
  default_browser: 'ask_every_time',
  auto_pin_taskbar: true,
  default_theme: 'dark',
  ink_speed: 'normal',
  ink_tendril_level: 'balanced',
  require_pin_by_default: false,
};

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
  apps: WebAppConfig[];
  onImportApps: (importedApps: WebAppConfig[]) => void;
  onResetApps: () => void;
  onClearApps: () => void;
  maxApps?: number;
}

type TabKey = 'launch' | 'theme' | 'storage' | 'security';

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  apps,
  onImportApps,
  onResetApps,
  onClearApps,
  maxApps = 100,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>('launch');
  const [notice, setNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showNotification = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 3500);
  };

  const handleUpdate = <K extends keyof AppSettings>(key: K, val: AppSettings[K]) => {
    const updated = { ...settings, [key]: val };
    onUpdateSettings(updated);

    // Apply live shader mutations immediately if shader params are changed
    if (key === 'ink_speed') {
      if (val === 'fast') inkParams.duration = 0.7;
      else if (val === 'cinematic') inkParams.duration = 2.4;
      else inkParams.duration = 1.4;
    } else if (key === 'ink_tendril_level') {
      if (val === 'minimal') inkParams.tendril = 0.25;
      else if (val === 'intense') inkParams.tendril = 1.8;
      else inkParams.tendril = 1.0;
    }

    showNotification('Settings updated & saved');
  };

  // Export JSON configuration backup
  const handleExportConfig = () => {
    const backupData = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      settings,
      apps,
    };
    const jsonStr = JSON.stringify(backupData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `taskapp-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotification(`Exported backup of ${apps.length} apps!`);
  };

  // Import JSON configuration
  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        const importedApps: WebAppConfig[] = Array.isArray(parsed.apps)
          ? parsed.apps
          : Array.isArray(parsed)
            ? parsed
            : [];

        if (importedApps.length === 0) {
          showNotification('No valid web apps found in this file');
          return;
        }

        onImportApps(importedApps);
        if (parsed.settings) {
          onUpdateSettings({ ...settings, ...parsed.settings });
        }
        showNotification(`Successfully restored ${importedApps.length} apps!`);
      } catch (err) {
        console.error('Failed to parse backup JSON:', err);
        showNotification('Invalid JSON backup file');
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Trigger test shader animation
  const handleTestShader = () => {
    const ink = (window as unknown as { __ink?: { toggle: () => void } }).__ink;
    if (ink) {
      ink.toggle();
      showNotification('Playing organic ink bleed transition!');
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xl select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[90vh] rounded-2xl bg-[#070C18] border border-white/15 shadow-2xl text-[#EAE6DF] flex flex-col overflow-hidden"
        >
          {/* Hidden file input for JSON import */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileImport}
            className="hidden"
          />

          {/* Toast Notification */}
          {notice && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-1.5 rounded-full bg-blue-600/90 text-white border border-blue-400 text-xs font-medium shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
              {notice}
            </div>
          )}

          {/* --- Modal Header --- */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Settings className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white tracking-tight">Studio Settings</h2>
                <p className="text-xs text-slate-400">
                  Manage runtime launch engines, organic shaders, and 100-app storage quotas.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* --- Main Body: Left Tabs + Right Content --- */}
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden min-h-[460px]">
            {/* Sidebar Tabs */}
            <div className="w-full md:w-56 p-4 border-b md:border-b-0 md:border-r border-white/10 flex md:flex-col gap-1.5 shrink-0 bg-white/[0.01]">
              {[
                { id: 'launch', label: 'Launch & Engine', icon: Rocket },
                { id: 'theme', label: 'Theme & Ink Bleed', icon: Palette },
                { id: 'storage', label: '100 Apps & Storage', icon: Database },
                { id: 'security', label: 'Security & PIN', icon: Shield },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as TabKey)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-all cursor-pointer text-left ${
                      isActive
                        ? 'bg-blue-600/20 text-blue-300 border border-blue-400/30 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Content Panel */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              {/* TAB 1: Launch & Engine Preferences */}
              {activeTab === 'launch' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Default Launch Engine for New Apps</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Choose which runtime is selected by default when creating a desktop web application.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* Option 2: Standalone Shell */}
                    <div
                      onClick={() => handleUpdate('default_launch_engine', 'standalone_app')}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
                        settings.default_launch_engine === 'standalone_app'
                          ? 'bg-emerald-500/15 border-emerald-400 shadow-md ring-1 ring-emerald-400/40'
                          : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Radio className={`w-4 h-4 ${settings.default_launch_engine === 'standalone_app' ? 'text-emerald-400' : 'text-slate-500'}`} />
                          <span className="text-xs font-semibold text-white">Taskapp Standalone Shell</span>
                        </div>
                        <Laptop className="w-4 h-4 text-emerald-400" />
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                        Option 2: Standalone native desktop app with zero tab clutter and persistent 1-account login.
                      </p>
                    </div>

                    {/* Option 1: System Browser */}
                    <div
                      onClick={() => handleUpdate('default_launch_engine', 'system_browser')}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
                        settings.default_launch_engine === 'system_browser'
                          ? 'bg-blue-600/15 border-blue-400 shadow-md ring-1 ring-blue-400/40'
                          : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Radio className={`w-4 h-4 ${settings.default_launch_engine === 'system_browser' ? 'text-blue-400' : 'text-slate-500'}`} />
                          <span className="text-xs font-semibold text-white">System Browser</span>
                        </div>
                        <Globe className="w-4 h-4 text-blue-400" />
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                        Option 1: Opens in Chrome or Edge with full multi-account profiles support.
                      </p>
                    </div>
                  </div>

                  {/* Browser Preference for Option 1 */}
                  <div className="pt-4 border-t border-white/10 space-y-3">
                    <h4 className="text-xs font-medium text-slate-200">Browser Preference (for Option 1)</h4>
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        { id: 'ask_every_time', label: 'Ask Every Time' },
                        { id: 'edge', label: 'Microsoft Edge' },
                        { id: 'chrome', label: 'Google Chrome' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleUpdate('default_browser', item.id as any)}
                          className={`p-2.5 rounded-lg text-xs font-medium border text-center transition-all cursor-pointer ${
                            settings.default_browser === item.id
                              ? 'bg-blue-500/20 border-blue-400 text-blue-200'
                              : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-white'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Auto Pin Taskbar */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-medium text-white">Auto-Generate Taskbar Shortcut</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Automatically create <code className="text-blue-300">.lnk</code> shortcuts on your Desktop upon app creation.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleUpdate('auto_pin_taskbar', !settings.auto_pin_taskbar)}
                      className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                        settings.auto_pin_taskbar ? 'bg-blue-600' : 'bg-slate-700'
                      }`}
                    >
                      <span
                        className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                          settings.auto_pin_taskbar ? 'translate-x-6' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: Theme & Shader Animation */}
              {activeTab === 'theme' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Organic WebGL2 Ink Bleed Shader</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Tune the fluid dynamics, tendril reach, and speed of the Codemure ink bleed theme changer.
                    </p>
                  </div>

                  {/* Ink Bleed Speed */}
                  <div className="space-y-2.5">
                    <label className="block text-xs font-medium text-slate-300">Animation Spread Speed</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: 'fast', label: 'Snappy Fast', sub: '0.7s duration' },
                        { id: 'normal', label: 'Balanced', sub: '1.4s duration' },
                        { id: 'cinematic', label: 'Cinematic Flow', sub: '2.4s duration' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleUpdate('ink_speed', item.id as any)}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            settings.ink_speed === item.id
                              ? 'bg-blue-600/20 border-blue-400 text-blue-200'
                              : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-white'
                          }`}
                        >
                          <div className="text-xs font-semibold">{item.label}</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">{item.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Ink Tendril Detail */}
                  <div className="space-y-2.5 pt-4 border-t border-white/10">
                    <label className="block text-xs font-medium text-slate-300">Fluid Tendril & Paper Fibre Detail</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { id: 'minimal', label: 'Minimal Blob', sub: 'Clean droplet radius' },
                        { id: 'balanced', label: 'Natural Fibres', sub: 'Balanced branching' },
                        { id: 'intense', label: 'Intense Tendrils', sub: 'Deep curling filaments' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleUpdate('ink_tendril_level', item.id as any)}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            settings.ink_tendril_level === item.id
                              ? 'bg-blue-600/20 border-blue-400 text-blue-200'
                              : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-white'
                          }`}
                        >
                          <div className="text-xs font-semibold">{item.label}</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">{item.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Test Shader Button */}
                  <div className="p-4 rounded-xl bg-blue-950/30 border border-blue-500/20 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-semibold text-blue-200">Preview Shader Transition</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Click to test your current speed and tendril settings across the screen.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleTestShader}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-md cursor-pointer active:scale-95"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Test Ink Bleed</span>
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 3: 100 Apps & Storage Management */}
              {activeTab === 'storage' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Single User Storage & 100 Apps Quota</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Monitor capacity and create offline JSON backups of your web applications and profiles.
                    </p>
                  </div>

                  {/* Capacity Meter */}
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-3">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-slate-300">Storage Usage</span>
                      <span className="text-emerald-400 font-mono font-bold">
                        {apps.length} of {maxApps} Apps Allocated ({Math.round((apps.length / maxApps) * 100)}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 via-sky-400 to-emerald-400 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min((apps.length / maxApps) * 100, 100)}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 font-light">
                      Single user desktop quota supports up to {maxApps} apps with isolated WebView2 profile directories.
                    </p>
                  </div>

                  {/* Backup Actions */}
                  <div className="pt-2 space-y-3">
                    <h4 className="text-xs font-medium text-slate-200">Import & Export Backups</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={handleExportConfig}
                        className="p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 flex items-center justify-between transition-all cursor-pointer group text-left"
                      >
                        <div className="flex items-center gap-2.5">
                          <Download className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
                          <div>
                            <div className="text-xs font-semibold text-white">Export Config (.json)</div>
                            <div className="text-[10px] text-slate-400">Download backup file</div>
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-300" />
                      </button>

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 flex items-center justify-between transition-all cursor-pointer group text-left"
                      >
                        <div className="flex items-center gap-2.5">
                          <Upload className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                          <div>
                            <div className="text-xs font-semibold text-white">Import Config (.json)</div>
                            <div className="text-[10px] text-slate-400">Restore from backup</div>
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-300" />
                      </button>
                    </div>
                  </div>

                  {/* Reset Actions */}
                  <div className="pt-4 border-t border-white/10 space-y-3">
                    <h4 className="text-xs font-medium text-red-400/90">Danger Zone</h4>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm('Reset to default sample apps (Gmail & WhatsApp)?')) {
                            onResetApps();
                            showNotification('Reset to default sample apps');
                          }
                        }}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Reset Sample Apps</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (confirm('Clear all apps? This will remove all configured apps from this workspace.')) {
                            onClearApps();
                            showNotification('Cleared all apps');
                          }
                        }}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-xs font-medium text-red-300 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-red-400" />
                        <span>Clear All Apps</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: Security & PIN Protection */}
              {activeTab === 'security' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-white">App Security & PIN Policy</h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Configure default PIN passcode policies for newly registered web applications.
                    </p>
                  </div>

                  {/* Require PIN by default */}
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-medium text-white">Default PIN Protection</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Automatically pre-select 4-digit PIN lock when creating any new web app.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleUpdate('require_pin_by_default', !settings.require_pin_by_default)}
                      className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                        settings.require_pin_by_default ? 'bg-amber-500' : 'bg-slate-700'
                      }`}
                    >
                      <span
                        className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                          settings.require_pin_by_default ? 'translate-x-6' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {/* Active Protected Apps Summary */}
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-300 font-medium">Protected Apps in Studio</span>
                      <span className="text-amber-400 font-mono font-bold">
                        {apps.filter((a) => a.pin_enabled && a.pin_code).length} Apps Protected
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-light leading-relaxed">
                      PIN passcodes are verified on the native dial pad before opening isolated sessions or frameless taskbar popups.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* --- Modal Footer --- */}
          <div className="px-6 py-3.5 border-t border-white/10 bg-white/[0.02] flex items-center justify-between">
            <span className="text-[11px] text-slate-500 font-mono">
              Taskapp 2.0 • 100 Apps Single User Quota
            </span>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold tracking-wide transition-all shadow-md cursor-pointer"
            >
              Done
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SettingsModal;
