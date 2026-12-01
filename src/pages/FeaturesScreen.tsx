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
  Cpu,
  AlertTriangle
} from 'lucide-react';
import heroFluidWave from '../assets/hero_fluid_wave.jpg';
import lightFluidWave from '../assets/light_fluid_wave.jpg';
import ThemeToggle from '../components/ThemeToggle';
import TaskappLogo from '../components/TaskappLogo';
import { ChromeIcon, EdgeIcon } from '../components/BrowserIcons';

interface FeaturesScreenProps {
  onBack: () => void;
  onCreateApp: () => void;
}

export const FeaturesScreen: React.FC<FeaturesScreenProps> = ({ onBack, onCreateApp }) => {
  return (
    <div className="app-page-root relative w-full min-h-screen bg-[#050811] text-[#F5F3ED] flex flex-col justify-between overflow-x-hidden select-none">
      {/* --- Ambient Background Layer --- */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Dark Mode Wave */}
        <img
          src={heroFluidWave}
          alt="3D Dark Fluid Wave"
          loading="eager"
          decoding="async"
          className="hero-wave-dark absolute inset-0 w-full h-full object-cover object-right-bottom mix-blend-screen opacity-75 select-none pointer-events-none transform-gpu"
        />
        {/* Light Mode Wave */}
        <img
          src={lightFluidWave}
          alt="3D Light Pearlescent Wave"
          loading="eager"
          decoding="async"
          className="hero-wave-light absolute inset-0 w-full h-full object-cover object-right-bottom opacity-90 select-none pointer-events-none transform-gpu"
        />
        <div className="page-ambient-overlay absolute inset-0 bg-gradient-to-b from-[#050811]/70 via-[#050811]/55 to-[#03060E]/80 pointer-events-none" />
      </div>

      {/* --- Top Navigation Bar --- */}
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
      <main className="relative z-20 w-full max-w-6xl mx-auto pl-20 sm:pl-24 pr-4 sm:pr-8 py-8 sm:py-10 flex-1 flex flex-col space-y-12 sm:space-y-16">
        {/* Hero Section */}
        <div className="text-center space-y-3.5 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Platform Overview</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#F7F5EE] font-normal tracking-tight">
            Designed for Multi-Account Clarity
          </h2>

          <p className="font-editorial-italic text-base sm:text-xl text-slate-300 font-light">
            Zero tab clutter. Isolated cookie containers. 1-click Windows taskbar launch.
          </p>
        </div>

        {/* --- 6 Core Pillar Features Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Feature 1: Multi-Account Profile Isolation */}
          <div className="app-form-card p-5 sm:p-6 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col justify-between space-y-3.5">
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 shadow-sm">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-wide">
                Isolated Profile Containers
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Personal, client, and company accounts run side-by-side with segregated cookie storage. Zero session logouts.
              </p>
            </div>
            <div className="pt-2.5 border-t border-white/[0.08] flex items-center gap-2 text-[11px] text-blue-300 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>Independent sessions</span>
            </div>
          </div>

          {/* Feature 2: Native Windows Taskbar Pinning */}
          <div className="app-form-card p-5 sm:p-6 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col justify-between space-y-3.5">
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400 shadow-sm">
                <Pin className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-wide">
                Windows Taskbar Shortcuts
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Generates authentic desktop <code className="text-sky-300 bg-sky-950/50 px-1 py-0.5 rounded text-[10px]">.lnk</code> shortcuts with high-res brand icons for 1-click taskbar pinning.
              </p>
            </div>
            <div className="pt-2.5 border-t border-white/[0.08] flex items-center gap-2 text-[11px] text-sky-300 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>1-click taskbar launch</span>
            </div>
          </div>

          {/* Feature 3: Safe & Secure Trusted by Google */}
          <div className="app-form-card p-5 sm:p-6 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col justify-between space-y-3.5">
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shadow-sm">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-wide">
                Official OAuth Security
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Native integration with official Chrome and Edge profiles. Credentials never leave your device or touch external servers.
              </p>
            </div>
            <div className="pt-2.5 border-t border-white/[0.08] flex items-center gap-2 text-[11px] text-emerald-300 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Native Google & Edge OAuth</span>
            </div>
          </div>

          {/* Feature 4: PIN Security Typer */}
          <div className="app-form-card p-5 sm:p-6 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col justify-between space-y-3.5">
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-400 shadow-sm">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-wide">
                Hardware PIN Lock
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Protect sensitive workspaces (Gmail, Notion, WhatsApp) with a 4 or 6-digit PIN lock with full keyboard numpad support.
              </p>
            </div>
            <div className="pt-2.5 border-t border-white/[0.08] flex items-center gap-2 text-[11px] text-amber-300 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Zero-knowledge local lock</span>
            </div>
          </div>

          {/* Feature 5: Dual Launch Architecture */}
          <div className="app-form-card p-5 sm:p-6 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col justify-between space-y-3.5">
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-indigo-400 shadow-sm">
                <Radio className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-wide">
                Dual Launch Modes
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Choose between Option 1 (System Browser with Account Picker routing) or Option 2 (Standalone persistent app shell).
              </p>
            </div>
            <div className="pt-2.5 border-t border-white/[0.08] flex items-center gap-2 text-[11px] text-indigo-300 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span>Browser or Frameless App</span>
            </div>
          </div>

          {/* Feature 6: 100+ Offline Storage & Brand Icons */}
          <div className="app-form-card p-5 sm:p-6 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col justify-between space-y-3.5">
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-purple-400 shadow-sm">
                <HardDrive className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-wide">
                100 Apps Local Storage
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                Store up to 100 apps locally with instant search, category filters, and 35+ animated brand icon presets.
              </p>
            </div>
            <div className="pt-2.5 border-t border-white/[0.08] flex items-center gap-2 text-[11px] text-purple-300 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>100% on-device storage</span>
            </div>
          </div>
        </div>

        {/* --- Comparison Section (Pixel-Perfect Table-Fixed Matrix Alignment) --- */}
        <div className="comparison-table-wrapper rounded-2xl bg-[#090F1E] border border-white/15 shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-white/10 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 uppercase tracking-wider bg-blue-500/10 px-3 py-1 rounded-full border border-blue-400/30">
              <Zap className="w-3.5 h-3.5 text-blue-400" />
              <span>Why Choose Taskapp</span>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl text-white font-normal tracking-tight">
              Taskapp vs Traditional Browser Tabs
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light">
              See how isolated desktop shortcuts compare against running dozens of open browser tabs.
            </p>
          </div>

          {/* Matrix Table with Exact 3-Column Alignment */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse table-fixed min-w-[640px]">
              <thead>
                <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider font-semibold">
                  <th className="w-[30%] py-4 px-6 text-slate-300 bg-white/[0.02]">
                    Workflow Capability
                  </th>
                  <th className="w-[35%] py-4 px-6 text-emerald-400 bg-emerald-500/[0.06] border-x border-emerald-500/20">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Taskapp Studio</span>
                    </div>
                  </th>
                  <th className="w-[35%] py-4 px-6 text-rose-300 bg-rose-500/[0.04]">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>Regular Browser Tabs</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {/* Row 1: Multi-Account Isolation */}
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-medium text-white bg-white/[0.01] align-middle">
                    Multi-Account Isolation
                  </td>
                  <td className="py-4 px-6 bg-emerald-500/[0.03] border-x border-emerald-500/10 align-middle">
                    <div className="flex items-center gap-2.5 text-emerald-300 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Independent cookie containers</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 bg-rose-500/[0.02] align-middle">
                    <div className="flex items-center gap-2.5 text-rose-300 font-medium">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>Cross-session cookie conflicts</span>
                    </div>
                  </td>
                </tr>

                {/* Row 2: Taskbar Launch Speed */}
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-medium text-white bg-white/[0.01] align-middle">
                    Taskbar Launch Speed
                  </td>
                  <td className="py-4 px-6 bg-emerald-500/[0.03] border-x border-emerald-500/10 align-middle">
                    <div className="flex items-center gap-2.5 text-emerald-300 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>1-click from Windows taskbar</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 bg-rose-500/[0.02] align-middle">
                    <div className="flex items-center gap-2.5 text-rose-300 font-medium">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>Open browser, search open tabs</span>
                    </div>
                  </td>
                </tr>

                {/* Row 3: Account Security */}
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-medium text-white bg-white/[0.01] align-middle">
                    Account Security
                  </td>
                  <td className="py-4 px-6 bg-emerald-500/[0.03] border-x border-emerald-500/10 align-middle">
                    <div className="flex items-center gap-2.5 text-emerald-300 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Optional 4 or 6-digit PIN lock</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 bg-rose-500/[0.02] align-middle">
                    <div className="flex items-center gap-2.5 text-rose-300 font-medium">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>Anyone on your PC can read tabs</span>
                    </div>
                  </td>
                </tr>

                {/* Row 4: Google & Enterprise Trust */}
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-medium text-white bg-white/[0.01] align-middle">
                    Google & Enterprise Trust
                  </td>
                  <td className="py-4 px-6 bg-emerald-500/[0.03] border-x border-emerald-500/10 align-middle">
                    <div className="flex items-center gap-2.5 text-emerald-300 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Official Google OAuth endpoints</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 bg-rose-500/[0.02] align-middle">
                    <div className="flex items-center gap-2.5 text-rose-300 font-medium">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>Clumsy manual profile avatar switching</span>
                    </div>
                  </td>
                </tr>

                {/* Row 5: Offline Local Storage */}
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-medium text-white bg-white/[0.01] align-middle">
                    Offline Local Storage
                  </td>
                  <td className="py-4 px-6 bg-emerald-500/[0.03] border-x border-emerald-500/10 align-middle">
                    <div className="flex items-center gap-2.5 text-emerald-300 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>100% on your machine (zero cloud)</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 bg-rose-500/[0.02] align-middle">
                    <div className="flex items-center gap-2.5 text-rose-300 font-medium">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>Continuous cloud history & tab tracking</span>
                    </div>
                  </td>
                </tr>

                {/* Row 6: System Performance & RAM */}
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-medium text-white bg-white/[0.01] align-middle">
                    System Performance & RAM
                  </td>
                  <td className="py-4 px-6 bg-emerald-500/[0.03] border-x border-emerald-500/10 align-middle">
                    <div className="flex items-center gap-2.5 text-emerald-300 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Lightweight sleeping WebView2 shells</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 bg-rose-500/[0.02] align-middle">
                    <div className="flex items-center gap-2.5 text-rose-300 font-medium">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>Massive Chromium RAM & battery bleed</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* --- Google Trust & Security Architecture Card (Sleek 4-point summary) --- */}
        <div className="app-form-card p-5 sm:p-6 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="space-y-2.5 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                Official Standards • Trusted Architecture
              </span>
            </div>
            <h3 className="font-serif-luxury text-xl sm:text-2xl text-white font-normal">
              Official Browser Architecture
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Zero network traffic interception</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Official Chrome & Edge profile API</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>100% on-device encrypted storage</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Google & Edge OAuth endpoints</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex flex-col items-center gap-1 text-center min-w-[90px]">
              <ChromeIcon className="w-5 h-5" />
              <span className="text-[11px] font-medium text-white">Chrome</span>
              <span className="text-[9px] text-emerald-400">Profiles</span>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex flex-col items-center gap-1 text-center min-w-[90px]">
              <EdgeIcon className="w-5 h-5" />
              <span className="text-[11px] font-medium text-white">Edge</span>
              <span className="text-[9px] text-teal-400">WebView2</span>
            </div>
          </div>
        </div>

        {/* --- Bottom Call to Action --- */}
        <div className="text-center pt-2 pb-8 space-y-3">
          <h3 className="font-serif-luxury text-2xl sm:text-3xl text-white font-normal">
            Ready to Build Your Workspace?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 font-light max-w-sm mx-auto">
            Create your first multi-account desktop web application in under 30 seconds.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-2 rounded-xl border border-white/15 hover:border-white/30 text-slate-300 hover:text-white text-xs font-medium tracking-wider transition-colors cursor-pointer"
            >
              Back to Studio
            </button>
            <button
              type="button"
              onClick={onCreateApp}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-blue-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-md shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create Web App</span>
            </button>
          </div>
        </div>
      </main>

      {/* Subtle footer */}
      <footer className="relative z-20 py-5 text-center text-[11px] text-slate-500 border-t border-white/[0.06]">
        Taskapp Studio • Multi-Account Desktop Isolation & Taskbar Launcher
      </footer>
    </div>
  );
};

export default FeaturesScreen;
