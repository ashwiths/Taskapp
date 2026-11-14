import React from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, ArrowDown } from 'lucide-react';
import heroFluidWave from '../assets/hero_fluid_wave.jpg';

interface StudioHeroProps {
  onExploreClick?: () => void;
  onDashboardClick?: () => void;
  onCreateAppClick?: () => void;
}

export const StudioHero: React.FC<StudioHeroProps> = ({
  onExploreClick,
  onDashboardClick,
  onCreateAppClick,
}) => {
  return (
    <section className="relative w-full h-screen max-h-screen bg-[#050811] text-[#F5F3ED] flex flex-col justify-between overflow-hidden select-none px-6 sm:px-12 lg:px-16 xl:px-20 py-7 sm:py-9">
      {/* 3D Realistic Fluid Wave Image Layer (Matching reference image & Pinterest luxury aesthetic) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.img
          src={heroFluidWave}
          alt="3D Fluid Ribbon Wave"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.92, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-right-bottom mix-blend-screen opacity-92 select-none"
        />
        {/* Soft subtle ambient vignette to anchor the text */}
        <div className="absolute inset-0 bg-radial-[circle_at_25%_25%] from-transparent via-[#050811]/45 to-[#03060E]/90" />
      </div>

      {/* --- Top Navigation Bar (Full Width) --- */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-30 w-full flex items-center justify-between"
      >
        {/* Left Links */}
        <nav className="flex items-center gap-7 sm:gap-10">
          <button
            type="button"
            onClick={onDashboardClick}
            className="group text-[11px] sm:text-xs tracking-[0.22em] uppercase text-slate-400 hover:text-white transition-colors duration-300 font-medium cursor-pointer"
          >
            <span className="relative">
              Dashboard
              <span className="absolute left-0 -bottom-1 w-0 h-px bg-white/60 transition-all duration-300 group-hover:w-full" />
            </span>
          </button>
          <button
            type="button"
            onClick={onCreateAppClick}
            className="group text-[11px] sm:text-xs tracking-[0.22em] uppercase text-slate-400 hover:text-white transition-colors duration-300 font-medium cursor-pointer"
          >
            <span className="relative">
              Create App
              <span className="absolute left-0 -bottom-1 w-0 h-px bg-white/60 transition-all duration-300 group-hover:w-full" />
            </span>
          </button>
        </nav>

        {/* Center Logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <motion.h1
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif-luxury text-2xl sm:text-3xl tracking-tight text-[#F7F5EE] font-normal hover:opacity-90 transition-opacity cursor-default"
          >
            Taskapp
          </motion.h1>
        </div>

        {/* Right Action Button */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={onExploreClick}
            title="App Studio Options"
            className="w-8 h-8 rounded border border-white/20 hover:border-white/40 bg-white/[0.03] hover:bg-white/[0.08] active:scale-95 flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300 cursor-pointer shadow-sm shadow-black/40"
          >
            <LayoutGrid className="w-3.5 h-3.5 opacity-80" />
          </button>
        </div>
      </motion.header>

          {/* --- Main Hero Content Area (Clean Separation, No Overlap Bug) --- */}
          <div className="relative z-20 w-full flex-1 flex flex-col justify-center my-auto py-4">
            <div className="flex flex-col space-y-2 sm:space-y-3 lg:space-y-4">
              {/* Line 1: BUILDING YOUR */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-visible"
              >
                <h2
                  className="font-serif-luxury font-normal tracking-[-0.015em] text-[#F7F5EE] leading-[1.04] whitespace-nowrap select-text drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]"
                  style={{ fontSize: 'clamp(2.4rem, 5.8vw, 6.5rem)' }}
                >
                  BUILDING YOUR
                </h2>
              </motion.div>

              {/* Line 2: DAILY WORKSPACE */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-visible"
              >
                <h2
                  className="font-serif-luxury font-normal tracking-[-0.015em] text-[#F7F5EE] leading-[1.04] whitespace-nowrap select-text drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]"
                  style={{ fontSize: 'clamp(2.4rem, 5.8vw, 6.5rem)' }}
                >
                  DAILY WORKSPACE
                </h2>
              </motion.div>

              {/* Line 3: seamlessly across accounts (Offset italic serif signature) */}
              <motion.div
                initial={{ opacity: 0, y: 22, x: 20 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ duration: 1, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="pl-6 sm:pl-16 md:pl-28 lg:pl-40 xl:pl-52 pt-1 sm:pt-2"
              >
                <p
                  className="font-editorial-italic font-light text-[#EFECE4] tracking-normal leading-[1.05] whitespace-nowrap select-text drop-shadow-[0_4px_24px_rgba(255,255,255,0.08)]"
                  style={{ fontSize: 'clamp(1.9rem, 4.6vw, 5.25rem)' }}
                >
                  seamlessly across accounts
                </p>
              </motion.div>
            </div>
          </div>

          {/* --- Bottom Information & Action Bar (Anchored at Bottom of Viewport) --- */}
          <motion.footer
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-30 w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pt-2"
          >
            {/* Left Description (Matches bottom-left text from reference) */}
            <div className="max-w-xs sm:max-w-md">
              <p className="text-xs sm:text-[13px]/relaxed text-slate-400 font-light tracking-wide">
                Universal launcher for multiple Web & desktop apps. Customize, isolate sessions, and pin them directly to your Windows taskbar.
              </p>
            </div>

            {/* Right Exploration Hint */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={onExploreClick}
                className="group flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-white/30 bg-white/[0.03] hover:bg-white/[0.08] text-xs font-light tracking-wider text-slate-300 hover:text-white transition-all duration-300 cursor-pointer backdrop-blur-sm"
              >
                <span>Explore Studio</span>
                <ArrowDown className="w-3.5 h-3.5 opacity-60 group-hover:translate-y-0.5 transition-transform duration-300" />
              </button>
            </div>
          </motion.footer>
        </section>
        );
};

        export default StudioHero;
