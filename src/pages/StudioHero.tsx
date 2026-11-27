import React from 'react';
import { motion } from 'framer-motion';
import { Settings } from 'lucide-react';
import heroFluidWave from '../assets/hero_fluid_wave.jpg';
import lightFluidWave from '../assets/light_fluid_wave.jpg';
import ThemeToggle from '../components/ThemeToggle';
import TaskappLogo from '../components/TaskappLogo';

export interface StudioHeroProps {
  onNavigateDashboard?: () => void;
  onCreateApp?: () => void;
  onExploreClick?: () => void;
  onDashboardClick?: () => void;
  onCreateAppClick?: () => void;
  onOpenSettings?: () => void;
  onFeaturesClick?: () => void;
  onPhilosophyClick?: () => void;
}

export const StudioHero: React.FC<StudioHeroProps> = ({
  onNavigateDashboard,
  onCreateApp,
  onExploreClick,
  onDashboardClick,
  onCreateAppClick,
  onOpenSettings,
  onFeaturesClick,
  onPhilosophyClick,
}) => {
  const handleDashboard = onNavigateDashboard || onDashboardClick || onExploreClick;
  const handleCreate = onCreateApp || onCreateAppClick;

  return (
    <section className="hero-section-root min-h-screen w-full bg-[#03060E] text-[#EAE6DF] relative overflow-hidden flex flex-col justify-between px-6 sm:px-10 lg:px-12 py-7 select-none">
      {/* --- Ambient Smoky Organic Light Mesh & Fluid Layer (Bottom Right / Center) --- */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden [contain:paint]">
        {/* Deep navy base gradient backdrop */}
        <div className="hero-bg-gradient absolute inset-0 bg-gradient-to-b from-[#03060E] via-[#050B16] to-[#03060E]" />

        {/* Primary soft, organic glowing ambient mesh (#7BA3D1, #B8D0EB, #1E3A5F) - GPU Accelerated */}
        <div
          className="absolute -bottom-28 -right-16 md:right-4 w-[560px] md:w-[840px] h-[420px] md:h-[580px] rounded-full blur-lg opacity-60 animate-mesh-primary pointer-events-none will-change-transform transform-gpu"
          style={{
            background:
              'radial-gradient(circle at 65% 65%, rgba(184, 208, 235, 0.45) 0%, rgba(123, 163, 209, 0.32) 32%, rgba(30, 58, 95, 0.45) 68%, transparent 85%)',
          }}
        />

        {/* Secondary organic deep cobalt drift mesh - GPU Accelerated */}
        <div
          className="absolute -bottom-40 right-1/4 w-[460px] md:w-[680px] h-[360px] md:h-[480px] rounded-full blur-md opacity-50 animate-mesh-secondary pointer-events-none will-change-transform transform-gpu"
          style={{
            background:
              'radial-gradient(circle, rgba(123, 163, 209, 0.3) 0%, rgba(30, 58, 95, 0.5) 50%, transparent 80%)',
          }}
        />

        {/* 3D Fluid Wave Ribbon Texture (Screen blend over glowing mesh) - Dark Mode */}
        <img
          src={heroFluidWave}
          alt="Luminous Dark Wave"
          loading="eager"
          decoding="async"
          className="hero-wave-dark absolute inset-0 w-full h-full object-cover object-right-bottom mix-blend-screen opacity-85 select-none pointer-events-none transform-gpu"
        />

        {/* 3D Fluid Wave Ribbon Texture - Light Mode (High Definition Pearlescent Silk) */}
        <img
          src={lightFluidWave}
          alt="Luminous Light Wave"
          loading="eager"
          decoding="async"
          className="hero-wave-light absolute inset-0 w-full h-full object-cover object-right-bottom opacity-90 select-none pointer-events-none transform-gpu"
        />

        {/* Soft vignette to anchor text clarity */}
        <div className="hero-vignette absolute inset-0 bg-radial-[circle_at_25%_25%] from-transparent via-[#03060E]/40 to-[#03060E]/90 pointer-events-none" />
      </div>

      {/* --- Unified Content Container for Alignment Across Views --- */}
      <div className="relative z-30 w-full max-w-7xl mx-auto flex flex-col justify-between flex-1 min-h-[calc(100vh-3.5rem)]">
        {/* --- Top Navigation Bar --- */}
        <motion.header
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex items-center justify-between"
        >
          {/* Left Group: subtle sans-serif links */}
          <nav className="flex items-center gap-7 md:gap-10">
            <button
              type="button"
              onClick={handleDashboard}
              className="hero-nav-btn text-xs tracking-wide text-slate-400 hover:text-[#EAE6DF] transition-colors cursor-pointer font-sans"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={onFeaturesClick}
              className="hero-nav-btn text-xs tracking-wide text-slate-400 hover:text-[#EAE6DF] transition-colors cursor-pointer font-sans"
            >
              Features
            </button>
            <button
              type="button"
              onClick={handleCreate}
              className="hero-nav-btn text-xs tracking-wide text-slate-400 hover:text-[#EAE6DF] transition-colors cursor-pointer font-sans"
            >
              Create App
            </button>
            <button
              type="button"
              onClick={onPhilosophyClick}
              className="hero-nav-btn text-xs tracking-wide text-slate-400 hover:text-[#EAE6DF] transition-colors cursor-pointer font-sans"
            >
              Philosophy
            </button>
          </nav>

          {/* Center Brand Mark: "Taskapp" in refined serif (Click to scroll to top) */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })}
              className="hero-brand-title font-serif text-xl md:text-2xl tracking-tight text-[#EAE6DF] hover:opacity-80 transition-opacity cursor-pointer font-normal flex items-center gap-2.5"
              title="Navigate to top of page"
            >
              <TaskappLogo className="w-6 h-6 shrink-0 shadow-md shadow-blue-500/20" />
              <span>Taskapp</span>
            </button>
          </div>

          {/* Right Action Buttons: Theme Toggle (Ink Bleed), Settings & Grid button */}
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            {onOpenSettings && (
              <button
                type="button"
                onClick={onOpenSettings}
                title="Studio Settings"
                className="hero-settings-btn w-8 h-8 border border-white/15 hover:border-white/40 rounded-[4px] flex items-center justify-center text-slate-300 hover:text-[#EAE6DF] transition-colors cursor-pointer bg-white/[0.02]"
              >
                <Settings className="w-3.5 h-3.5 opacity-80" />
              </button>
            )}
            <button
              type="button"
              onClick={handleDashboard}
              title="Open Studio Dashboard"
              className="hero-grid-btn w-8 h-8 border border-white/15 hover:border-white/40 rounded-[4px] flex items-center justify-center text-slate-300 hover:text-[#EAE6DF] transition-colors cursor-pointer bg-white/[0.02]"
            >
              <svg
                className="w-3.5 h-3.5 opacity-80 hero-grid-icon"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect x="2" y="2" width="4.5" height="4.5" rx="0.75" stroke="currentColor" strokeWidth="1.2" />
                <rect x="9.5" y="2" width="4.5" height="4.5" rx="0.75" stroke="currentColor" strokeWidth="1.2" />
                <rect x="2" y="9.5" width="4.5" height="4.5" rx="0.75" stroke="currentColor" strokeWidth="1.2" />
                <rect x="9.5" y="9.5" width="4.5" height="4.5" rx="0.75" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
          </div>
        </motion.header>

        {/* --- Hero Typography Block (Centerpiece) --- */}
        <div className="w-full flex-1 flex flex-col justify-center my-auto py-2">
          <div className="flex flex-col items-start w-full">
            {/* Line 1: BUILDING YOUR */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-visible w-full"
            >
              <h2 className="hero-title-main font-serif font-normal uppercase text-[clamp(2.8rem,7.5vw,7.2rem)] leading-[0.9] tracking-[-0.02em] text-[#EAE6DF] whitespace-nowrap select-text [text-shadow:0_4px_20px_rgba(0,0,0,0.7)]">
                BUILDING YOUR
              </h2>
            </motion.div>

            {/* Line 2: DAILY WORKSPACE */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-visible w-full"
            >
              <h2 className="hero-title-main font-serif font-normal uppercase text-[clamp(2.8rem,7.5vw,7.2rem)] leading-[0.92] tracking-[-0.02em] text-[#EAE6DF] whitespace-nowrap select-text [text-shadow:0_4px_20px_rgba(0,0,0,0.7)]">
                DAILY WORKSPACE
              </h2>
            </motion.div>

            {/* Line 3: seamlessly across accounts (Clean left alignment, never overlapping the background wave) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.05, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-start pl-1 sm:pl-2 pt-2 sm:pt-4"
            >
              <p className="hero-subtitle-script font-serif italic font-light text-[clamp(1.6rem,4vw,3.8rem)] leading-[1.1] text-[#EAE6DF]/95 select-text [text-shadow:0_4px_20px_rgba(0,0,0,0.8)]">
                seamlessly across accounts
              </p>
            </motion.div>
          </div>
        </div>

        {/* --- Bottom Left Editorial Description & Action Hint --- */}
        <motion.footer
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pt-2"
        >
          {/* Bottom Left Editorial Description */}
          <div className="hero-footer-desc max-w-xs text-[11px] md:text-xs leading-relaxed text-slate-400/90 font-light font-sans">
            Universal launcher for multiple Web & desktop apps. Customize, isolate sessions, and pin them directly to your Windows taskbar.
          </div>

          {/* Bottom Right Scroll Indicator */}
          <button
            type="button"
            onClick={handleDashboard}
            className="hero-explore-btn group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-slate-400 hover:text-[#EAE6DF] transition-colors cursor-pointer py-1 font-sans"
          >
            <span>Explore Studio</span>
            <span className="transform transition-transform duration-300 group-hover:translate-y-0.5 text-xs">
              ↓
            </span>
          </button>
        </motion.footer>
      </div>
    </section>
  );
};

export default StudioHero;
