import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Pin,
  Clock,
  ArrowRight,
  Sparkles,
  Layers,
  Globe,
  Radio,
  Plus,
  Lock,
  ShieldOff
} from 'lucide-react';
import heroFluidWave from '../assets/hero_fluid_wave.jpg';
import lightFluidWave from '../assets/light_fluid_wave.jpg';
import { COMPREHENSIVE_PRESET_APPS } from '../components/BrandIcons';
import TaskappLogo from '../components/TaskappLogo';
import { type NewAppPayload } from './CreateAppScreen';

interface AppCreatedSuccessScreenProps {
  app: NewAppPayload;
  onGoHome: () => void;
  onCreateAnother: () => void;
}

export const AppCreatedSuccessScreen: React.FC<AppCreatedSuccessScreenProps> = ({
  app,
  onGoHome,
  onCreateAnother,
}) => {
  const [secondsRemaining, setSecondsRemaining] = useState<number>(10);

  // 10-second automatic countdown redirect to app creation page
  useEffect(() => {
    if (secondsRemaining <= 0) {
      onCreateAnother();
      return;
    }

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onCreateAnother();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onCreateAnother]);

  // Find matching brand icon from preset library
  const matchedPreset = COMPREHENSIVE_PRESET_APPS.find(
    (p) =>
      p.id.toLowerCase() === app.id.toLowerCase() ||
      p.name.toLowerCase() === app.name.toLowerCase() ||
      p.url.toLowerCase() === app.baseUrl.toLowerCase()
  );

  const IconComponent = matchedPreset?.iconComponent;
  const brandColor = matchedPreset?.color || '#3B82F6';

  // Progress percentage (0% to 100% remaining)
  const progressPercent = ((10 - secondsRemaining) / 10) * 100;

  return (
    <div className="app-page-root relative w-full min-h-screen bg-[#050811] text-[#F5F3ED] flex flex-col justify-between overflow-x-hidden select-none">
      {/* 3D Realistic Fluid Wave Background Layer */}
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

      {/* --- Top Navigation Header --- */}
      <header className="relative z-30 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-8 pb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onGoHome}
          className="text-xs tracking-[0.2em] uppercase text-slate-400 hover:text-white transition-colors duration-300 font-medium cursor-pointer"
        >
          Taskapp Studio
        </button>

        <div className="absolute left-1/2 -translate-x-1/2">
          <div className="font-serif-luxury text-2xl tracking-tight text-[#F7F5EE] font-normal cursor-default flex items-center gap-2.5">
            <TaskappLogo className="w-6 h-6 shrink-0 shadow-md shadow-blue-500/20" />
            <span>Taskapp</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-emerald-400 font-medium bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Setup Complete</span>
        </div>
      </header>

      {/* --- Main Success Editorial Content --- */}
      <main className="relative z-20 w-full max-w-3xl mx-auto px-4 sm:px-8 py-8 flex-1 flex flex-col items-center justify-center text-center space-y-8 my-auto">
        {/* Animated Success Check Badge */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="relative"
        >
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-500/20 via-blue-500/20 to-sky-400/20 border border-emerald-400/30 flex items-center justify-center shadow-2xl shadow-emerald-500/20">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 stroke-[2.2]" />
          </div>
          {/* Ambient Glow */}
          <div className="absolute -inset-2 rounded-2xl bg-emerald-500/15 blur-xl -z-10" />
        </motion.div>

        {/* Editorial Heading */}
        <div className="space-y-3 max-w-xl">
          <span className="text-[11px] font-medium tracking-[0.3em] text-emerald-400 uppercase">
            Application Configured Successfully
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#F7F5EE] font-normal tracking-tight leading-tight">
            Assigned as an App in the Taskbar
          </h2>
          <p className="font-editorial-italic text-lg sm:text-xl text-slate-300 font-light">
            your isolated multi-account workspace is ready for Windows desktop launching
          </p>
        </div>

        {/* App Configuration Overview Glassmorphism Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="success-overview-card w-full rounded-2xl bg-[#090F1E] border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6 text-left relative overflow-hidden"
        >
          {/* Top highlight beam */}
          <div
            className="absolute top-0 left-0 right-0 h-[2px] opacity-70"
            style={{
              background: `linear-gradient(90deg, transparent, ${brandColor}, transparent)`,
            }}
          />

          {/* App Header Identity */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
            <div className="flex items-center gap-4">
              {/* App Icon */}
              <div
                className="success-icon-box w-14 h-14 rounded-xl flex items-center justify-center p-2.5 shadow-lg relative shrink-0 border"
                style={{
                  borderColor: `${brandColor}55`,
                  boxShadow: `0 0 20px -4px ${brandColor}33`,
                }}
              >
                {app.iconPath ? (
                  <img
                    src={app.iconPath}
                    alt={app.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : IconComponent ? (
                  <IconComponent className="w-8 h-8" />
                ) : (
                  <Globe className="w-7 h-7 text-blue-400" />
                )}
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white tracking-wide flex items-center gap-2">
                  <span>{app.name}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 font-medium">
                    Active
                  </span>
                </h3>
                <span className="text-xs font-mono text-slate-300 truncate block max-w-sm mt-0.5">
                  {app.baseUrl}
                </span>
              </div>
            </div>

            {/* Taskbar Assignment Badge */}
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-500/10 border border-blue-400/30 text-blue-300 self-start sm:self-auto">
              <Pin className="w-4 h-4 text-blue-400" />
              <div className="flex flex-col text-left">
                <span className="text-xs font-semibold">Assigned as App in Taskbar</span>
                <span className="text-[10px] text-slate-300">Desktop shortcut generated</span>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {/* Launch Behavior */}
            <div className="success-detail-box p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider flex items-center gap-1.5 font-medium">
                <Radio className="w-3.5 h-3.5 text-blue-400" />
                <span>Launch Policy</span>
              </span>
              <p className="text-xs font-semibold text-slate-100 truncate">
                {app.launchMode === 'system_browser'
                  ? (app.launchPolicy === 'always_launch_specific'
                    ? 'Chrome / Edge (Always Direct)'
                    : 'Chrome / Edge (Account Picker Popup)')
                  : 'Taskapp Standalone Shell (Persistent Login)'}
              </p>
            </div>

            {/* Configured Accounts Count */}
            <div className="success-detail-box p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider flex items-center gap-1.5 font-medium">
                <Layers className="w-3.5 h-3.5 text-emerald-400" />
                <span>Account Setup</span>
              </span>
              <p className="text-xs font-semibold text-slate-100">
                {app.launchMode === 'standalone_app'
                  ? 'Single-Account (Auto-Persisted)'
                  : `${app.profiles.length} Independent Profile${app.profiles.length > 1 ? 's' : ''}`}
              </p>
            </div>

            {/* PIN Security Status */}
            <div className="success-detail-box p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider flex items-center gap-1.5 font-medium">
                {app.pin_enabled ? (
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                ) : (
                  <ShieldOff className="w-3.5 h-3.5 text-slate-400" />
                )}
                <span>PIN Security</span>
              </span>
              <p className={`text-xs font-semibold ${app.pin_enabled ? 'text-amber-300' : 'text-slate-300'}`}>
                {app.pin_enabled
                  ? `${app.pin_type === '4_digit' ? '4-Digit' : '6-Digit'} PIN Protected`
                  : 'No PIN (Direct Launch)'}
              </p>
            </div>
          </div>

          {/* Profiles Pill List / Auto-Persisted notice */}
          {app.launchMode === 'standalone_app' ? (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-200 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_8px_#10B981]" />
              <span className="text-[11px] leading-relaxed">
                Log in to your account once on first launch. Taskapp will permanently remember your account for every future session.
              </span>
            </div>
          ) : (
            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
                Assigned Accounts ({app.profiles.length})
              </span>
              <div className="flex flex-wrap gap-2">
                {app.profiles.map((prof) => (
                  <div
                    key={prof.id}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-200"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                      style={{ backgroundColor: prof.color }}
                    />
                    <span className="truncate max-w-[220px] font-mono text-[11px]">
                      {prof.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* 10-Second Auto-Direct Timer Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="success-timer-card w-full max-w-md rounded-2xl bg-[#090F1E]/85 border border-white/15 backdrop-blur-md p-5 space-y-3.5 text-center shadow-xl"
        >
          <div className="flex items-center justify-between text-xs text-slate-200 font-medium">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              <span>Redirecting to App Creation in:</span>
            </span>
            <span className="font-mono text-sm font-semibold text-blue-400">
              {secondsRemaining}s
            </span>
          </div>

          {/* Visual Progress Bar (Filling to 100% over 10s) */}
          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden relative">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 via-sky-400 to-emerald-400 rounded-full"
              style={{ width: `${progressPercent}%` }}
              transition={{ ease: 'linear', duration: 1 }}
            />
          </div>

          <p className="text-[11px] text-slate-300 font-normal">
            Redirecting to the <span className="text-white font-semibold">App Creation Page</span> in{' '}
            <span className="text-white font-semibold">{secondsRemaining} seconds</span>.
          </p>

          <div className="pt-1 flex items-center justify-center gap-2 text-[10px] text-slate-400">
            <span>Want to stay on Home Studio?</span>
            <button
              type="button"
              onClick={onGoHome}
              className="text-blue-400 hover:text-blue-300 font-medium underline cursor-pointer"
            >
              Go to Home Page
            </button>
          </div>
        </motion.div>

        {/* Action Buttons: Instant Redirect / Create Another */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 w-full max-w-md">
          <button
            type="button"
            onClick={onGoHome}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-blue-500 hover:from-blue-500 hover:to-sky-400 text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <span>Go to Home Page Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onCreateAnother}
            className="btn-secondary-surface w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl border border-white/15 hover:border-white/30 text-slate-200 hover:text-white text-xs font-medium tracking-wide transition-colors cursor-pointer bg-[#090F1E]/80 hover:bg-[#0D1528]"
          >
            <Plus className="w-3.5 h-3.5 text-slate-400" />
            <span>Create Another (Now)</span>
          </button>
        </div>
      </main>

      {/* Subtle bottom note */}
      <footer className="relative z-20 py-6 text-center text-[11px] text-slate-500">
        Taskapp Studio • Multi-Account Desktop Isolation & Taskbar Launcher
      </footer>
    </div>
  );
};

export default AppCreatedSuccessScreen;
