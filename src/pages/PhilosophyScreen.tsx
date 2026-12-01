import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus } from 'lucide-react';
import heroFluidWave from '../assets/hero_fluid_wave.jpg';
import lightFluidWave from '../assets/light_fluid_wave.jpg';
import ThemeToggle from '../components/ThemeToggle';
import CreativeStudioPhilosophy from '../components/CreativeStudioPhilosophy';

interface PhilosophyScreenProps {
  onBack: () => void;
  onCreateApp: () => void;
}

export const PhilosophyScreen: React.FC<PhilosophyScreenProps> = ({ onBack, onCreateApp }) => {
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
            className="font-serif-luxury text-2xl tracking-tight text-[#F7F5EE] hover:opacity-80 transition-opacity font-normal cursor-pointer"
            title="Navigate to Home Studio"
          >
            Taskapp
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
      <main className="relative z-20 w-full max-w-6xl mx-auto pl-20 sm:pl-24 pr-4 sm:pr-8 py-8 sm:py-12 flex-1 flex flex-col space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full"
        >
          <CreativeStudioPhilosophy onBackToTop={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })} />
        </motion.div>
      </main>
    </div>
  );
};

export default PhilosophyScreen;
