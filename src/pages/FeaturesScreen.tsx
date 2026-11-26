import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Pin,
  Layers,
  Lock,
  Globe,
  Radio,
  Search,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Plus,
  Shield,
  Zap,
  HardDrive,
  Cpu
} from 'lucide-react';
import heroFluidWave from '../assets/hero_fluid_wave.jpg';
import lightFluidWave from '../assets/light_fluid_wave.jpg';
import ThemeToggle from '../components/ThemeToggle';
import { ChromeIcon, EdgeIcon } from '../App';

interface FeaturesScreenProps {
  onBack: () => void;
  onCreateApp: () => void;
}

export const FeaturesScreen: React.FC<FeaturesScreenProps> = ({ onBack, onCreateApp }) => {
  return (
    <div className="app-page-root relative w-full min-h-screen bg-[#050811] text-[#F5F3ED] flex flex-col justify-between overflow-x-hidden select-none">
      {/* --- Ambient Background Layer (Toggles seamlessly between Dark and Light wave) --- */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Dark Mode Wave */}
        <img
          src={heroFluidWave}
          alt="3D Dark Fluid Wave"
          loading="eager"
          decoding="async"
          className="hero-wave-dark absolute inset-0 w-full h-full object-cover object-right-bottom mix-blend-screen opacity-50 select-none pointer-events-none transform-gpu"
        />
        {/* Light Mode Wave */}
        <img
          src={lightFluidWave}
          alt="3D Light Pearlescent Wave"
          loading="eager"
          decoding="async"
          className="hero-wave-light absolute inset-0 w-full h-full object-cover object-bottom opacity-85 select-none pointer-events-none transform-gpu"
        />
        <div className="page-ambient-overlay absolute inset-0 bg-gradient-to-b from-[#050811]/92 via-[#050811]/88 to-[#03060E]/95 pointer-events-none" />
      </div>

      {/* --- Top Navigation Bar --- */}
      <header className="relative z-30 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-8 pb-4 flex items-center justify-between">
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

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={onCreateApp}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-md shadow-blue-500/25 cursor-pointer hover:scale-105 active:scale-95"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create App</span>
          </button>
        </div>
      </header>

      {/* --- Main Content Container --- */}
      <main className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-8 py-10 flex-1 flex flex-col space-y-16">
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Platform Overview & Capabilities</span>
          </div>

          <h2 className="font-serif-luxury text-4xl sm:text-6xl text-[#F7F5EE] font-normal tracking-tight leading-tight">
            Designed for Multi-Account Clarity
          </h2>

          <p className="font-editorial-italic text-lg sm:text-2xl text-slate-300 font-light max-w-2xl mx-auto">
            eliminate browser tab clutter, isolate every account completely, and launch directly from your Windows taskbar
          </p>
        </div>

        {/* --- 6 Core Pillar Features Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Feature 1: Multi-Account Profile Isolation */}
          <div className="app-form-card p-6 sm:p-7 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 shadow-sm">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-wide">
                Isolated Profile Containers
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Run personal, client, and company accounts side-by-side with independent cookie storage. No sign-outs, no account switching confusion, and zero cross-account data leakage.
              </p>
            </div>
            <div className="pt-3 border-t border-white/[0.08] flex items-center gap-2 text-[11px] text-blue-300 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>Independent Chromium sessions</span>
            </div>
          </div>

          {/* Feature 2: Native Windows Taskbar Pinning */}
          <div className="app-form-card p-6 sm:p-7 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400 shadow-sm">
                <Pin className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-wide">
                Windows Taskbar Shortcuts
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Generates authentic Windows desktop shortcuts (<code className="text-sky-300 bg-sky-950/50 px-1 py-0.5 rounded text-[10px]">.lnk</code>) with high-resolution brand icons. Pin apps directly to your Windows taskbar with one right-click.
              </p>
            </div>
            <div className="pt-3 border-t border-white/[0.08] flex items-center gap-2 text-[11px] text-sky-300 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>Direct 1-click Windows launch</span>
            </div>
          </div>

          {/* Feature 3: Safe & Secure Trusted by Google */}
          <div className="app-form-card p-6 sm:p-7 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-wide flex items-center gap-2">
                <span>Safe & Secure • Trusted</span>
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Direct integration with Google Chrome and Microsoft Edge official enterprise profiles. Uses native Google OAuth endpoints. Passwords and credentials never touch third-party servers.
              </p>
            </div>
            <div className="pt-3 border-t border-white/[0.08] flex items-center gap-2 text-[11px] text-emerald-300 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Google & Microsoft Native OAuth</span>
            </div>
          </div>

          {/* Feature 4: PIN Security Typer */}
          <div className="app-form-card p-6 sm:p-7 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-400 shadow-sm">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-wide">
                Hardware PIN Security Typer
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Protect sensitive workspaces (e.g. Gmail, Notion, WhatsApp) with a custom 4-digit or 6-digit numeric dialpad lock. Includes full physical keyboard numpad support and visual digit slots.
              </p>
            </div>
            <div className="pt-3 border-t border-white/[0.08] flex items-center gap-2 text-[11px] text-amber-300 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Offline zero-knowledge encryption</span>
            </div>
          </div>

          {/* Feature 5: Dual Launch Architecture */}
          <div className="app-form-card p-6 sm:p-7 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-indigo-400 shadow-sm">
                <Radio className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-wide">
                Dual Launch Architecture
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Choose between Option 1 (System Browser Chrome/Edge with automatic Account Chooser routing) or Option 2 (Taskapp Standalone WebView2 Shell with persistent single-account login).
              </p>
            </div>
            <div className="pt-3 border-t border-white/[0.08] flex items-center gap-2 text-[11px] text-indigo-300 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span>Browser or Frameless App Shell</span>
            </div>
          </div>

          {/* Feature 6: 100+ Offline Storage & 35+ Brand Icons */}
          <div className="app-form-card p-6 sm:p-7 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-400 shadow-sm">
                <HardDrive className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-wide">
                100 Apps Offline Capacity
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Store up to 100 custom web applications locally on your PC. Instant search, category filters, and 35+ animated authentic brand vector presets for Gmail, Slack, Figma, Claude, Notion, and more.
              </p>
            </div>
            <div className="pt-3 border-t border-white/[0.08] flex items-center gap-2 text-[11px] text-purple-300 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>Instant local search & categorization</span>
            </div>
          </div>
        </div>

        {/* --- Comparison Table: Taskapp vs Traditional Browser Tabs --- */}
        <div className="app-form-card p-6 sm:p-8 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl space-y-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" />
              <span>Why Choose Taskapp</span>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl text-white font-normal">
              Taskapp vs Traditional Browser Tabs
            </h3>
            <p className="text-xs text-slate-300">
              See how isolated desktop shortcuts compare against running dozens of open browser tabs.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-4 font-semibold">Workflow Capability</th>
                  <th className="py-3 px-4 font-semibold text-blue-400">Taskapp Studio</th>
                  <th className="py-3 px-4 font-semibold text-slate-400">Regular Browser Tabs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-slate-200">
                <tr>
                  <td className="py-3.5 px-4 font-medium text-white">Multi-Account Isolation</td>
                  <td className="py-3.5 px-4 text-emerald-400 font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Independent cookie containers</span>
                  </td>
                  <td className="py-3.5 px-4 text-red-400 flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>Cross-session cookie conflicts</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-white">Taskbar Launch Speed</td>
                  <td className="py-3.5 px-4 text-emerald-400 font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>1-click from Windows taskbar</span>
                  </td>
                  <td className="py-3.5 px-4 text-red-400 flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>Open browser, search open tabs</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-white">Account Security</td>
                  <td className="py-3.5 px-4 text-emerald-400 font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Optional 4 or 6-digit PIN lock</span>
                  </td>
                  <td className="py-3.5 px-4 text-red-400 flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>Anyone on your PC can read tabs</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-white">Google & Enterprise Trust</td>
                  <td className="py-3.5 px-4 text-emerald-400 font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Official Google OAuth endpoints</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-slate-400" />
                    <span>Native browser standard</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-white">Offline Local Storage</td>
                  <td className="py-3.5 px-4 text-emerald-400 font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>100% on your machine (zero cloud)</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-slate-400" />
                    <span>Local & synced browser history</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* --- Google Trust & Security Architecture Card --- */}
        <div className="app-form-card p-6 sm:p-8 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Safe & Secure • Trusted by Google
              </span>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl text-white font-normal leading-snug">
              Official Browser Architecture You Can Trust
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              Taskapp does not scrape, intercept, or proxy your network traffic. When launching apps via Chrome or Edge, it leverages official Google Account Chooser endpoints and Windows WebView2 runtime sandboxes for 100% compliance with Google Security & Privacy standards.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 flex flex-col items-center gap-1.5 text-center min-w-[100px]">
              <ChromeIcon className="w-6 h-6" />
              <span className="text-[11px] font-medium text-white">Google Chrome</span>
              <span className="text-[9px] text-emerald-400">Official Profiles</span>
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 flex flex-col items-center gap-1.5 text-center min-w-[100px]">
              <EdgeIcon className="w-6 h-6" />
              <span className="text-[11px] font-medium text-white">Microsoft Edge</span>
              <span className="text-[9px] text-teal-400">WebView2 Sandbox</span>
            </div>
          </div>
        </div>

        {/* --- Bottom Call to Action --- */}
        <div className="text-center pt-6 pb-12 space-y-4">
          <h3 className="font-serif-luxury text-3xl sm:text-4xl text-white font-normal">
            Ready to Build Your Workspace?
          </h3>
          <p className="text-sm text-slate-300 font-light max-w-md mx-auto">
            Create your first multi-account desktop web application in less than 30 seconds.
          </p>
          <div className="flex items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={onBack}
              className="px-6 py-2.5 rounded-xl border border-white/15 hover:border-white/30 text-slate-300 hover:text-white text-xs font-medium tracking-wider transition-colors cursor-pointer"
            >
              Back to Home Studio
            </button>
            <button
              type="button"
              onClick={onCreateApp}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-blue-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Web App</span>
            </button>
          </div>
        </div>
      </main>

      {/* Subtle footer */}
      <footer className="relative z-20 py-6 text-center text-[11px] text-slate-500 border-t border-white/[0.06]">
        Taskapp Studio • Multi-Account Desktop Isolation & Taskbar Launcher
      </footer>
    </div>
  );
};

export default FeaturesScreen;
