import React from 'react';
import { ArrowUp, ArrowUpRight, Check, Sparkles } from 'lucide-react';

export interface CreativeStudioPhilosophyProps {
  onBackToTop?: () => void;
  className?: string;
}

export const CreativeStudioPhilosophy: React.FC<CreativeStudioPhilosophyProps> = ({
  onBackToTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' }),
  className = '',
}) => {
  return (
    <section className={`philosophy-section-root w-full space-y-8 ${className}`}>
      {/* --- Top Philosophy Hero Card --- */}
      <div className="philosophy-hero-card p-6 sm:p-10 rounded-3xl bg-[#090F1E] border border-white/15 shadow-2xl backdrop-blur-xl relative overflow-hidden transition-all duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Eyebrow, Title, Body & Badges */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold tracking-[0.25em] text-blue-400 uppercase">
                Creative Studio Philosophy
              </span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="https://www.savee.space/"
                target="_blank"
                rel="noopener noreferrer"
                title="Visit AAA isolutions (https://www.savee.space/)"
                className="group/title inline-flex items-center hover:opacity-95 transition-opacity"
              >
                <h3 className="font-serif-luxury text-3xl sm:text-4xl text-[#F7F5EE] group-hover/title:text-blue-200 transition-colors font-normal tracking-tight flex items-center">
                  <span>AAA isolutions</span>
                  {/* Red signature accent dot from design */}
                  <span className="inline-block w-2 h-2 rounded-[2px] bg-rose-500 ml-1.5 align-middle shadow-sm shadow-rose-500/50" />
                </h3>
                <ArrowUpRight className="w-5 h-5 ml-2 text-slate-400 group-hover/title:text-blue-400 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-all" />
              </a>
            </div>

            <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
              We build minimalist, privacy-first software products that simplify daily digital workflows. RemoteDesk Stream reflects our dedication to pure performance, clean aesthetics, and complete user ownership.
            </p>

            {/* Badges: Direct Link Architecture & Anti-Telemetry Policy */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="philosophy-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-medium">
                <Check className="w-3.5 h-3.5 text-blue-400 stroke-[2.5]" />
                <span>Direct Link Architecture</span>
              </div>

              <div className="philosophy-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-medium">
                <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[2.5]" />
                <span>Anti-Telemetry Policy</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-End Editorial Quote Box */}
          <div className="lg:col-span-5 philosophy-quote-box p-6 sm:p-7 rounded-2xl bg-black/40 border border-white/10 flex flex-col justify-between space-y-4 lg:border-l lg:border-white/15">
            <blockquote className="font-editorial-italic text-base sm:text-lg text-slate-200 font-light italic leading-relaxed">
              "Your PC should obey you instantly from anywhere, without an invisible company standing between your fingers and your screen."
            </blockquote>

            <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] tracking-wider uppercase font-semibold text-slate-400">
              <a
                href="https://www.savee.space/"
                target="_blank"
                rel="noopener noreferrer"
                title="Visit AAA isolutions (https://www.savee.space/)"
                className="text-blue-400 hover:text-blue-300 hover:underline flex items-center gap-1 transition-colors"
              >
                <span>AAA ISOLUTIONS ENGINEERING TEAM</span>
                <ArrowUpRight className="w-3 h-3 text-blue-400" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* --- Three Pillars: Mission, Vision, Values Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Our Mission */}
        <div className="philosophy-card p-6 sm:p-7 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex items-start gap-4 hover:border-blue-400/40 transition-all duration-300 hover:scale-[1.01]">
          {/* Target / Bullseye Icon Tile */}
          <div className="philosophy-icon-box w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-400/25 flex items-center justify-center shrink-0 shadow-inner">
            <svg
              className="w-6 h-6 text-rose-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" stroke="#3B82F6" strokeOpacity="0.4" />
              <circle cx="12" cy="12" r="6" stroke="#F43F5E" />
              <circle cx="12" cy="12" r="2" fill="#F43F5E" />
            </svg>
          </div>

          <div className="space-y-1.5 min-w-0">
            <h4 className="text-base font-semibold text-white tracking-wide">
              Our Mission
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              Deliver instant, frictionless remote desktop mirroring with zero lag and zero corporate middleman.
            </p>
          </div>
        </div>

        {/* Card 2: Our Vision */}
        <div className="philosophy-card p-6 sm:p-7 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex items-start gap-4 hover:border-emerald-400/40 transition-all duration-300 hover:scale-[1.01]">
          {/* Telescope Icon Tile */}
          <div className="philosophy-icon-box w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-400/25 flex items-center justify-center shrink-0 shadow-inner">
            <svg
              className="w-6 h-6 text-emerald-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m10 10 3 3" />
              <path d="m14 6 5 5-2.5 2.5-5-5L14 6z" />
              <path d="M5.5 14.5 9 11l4 4-3.5 3.5a2.12 2.12 0 0 1-3 0l-1-1a2.12 2.12 0 0 1 0-3z" />
              <path d="m3 21 6-6" />
              <path d="M14 13l3 8" />
              <path d="M12 17l-4 4" />
            </svg>
          </div>

          <div className="space-y-1.5 min-w-0">
            <h4 className="text-base font-semibold text-white tracking-wide">
              Our Vision
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              Turn any mobile phone, iPad, or tablet into an intuitive, high-speed extension of your desktop workstation.
            </p>
          </div>
        </div>

        {/* Card 3: Our Values */}
        <div className="philosophy-card p-6 sm:p-7 rounded-2xl bg-[#090F1E] border border-white/15 shadow-xl flex items-start gap-4 hover:border-indigo-400/40 transition-all duration-300 hover:scale-[1.01]">
          {/* Diamond Gem Icon Tile */}
          <div className="philosophy-icon-box w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-400/25 flex items-center justify-center shrink-0 shadow-inner">
            <svg
              className="w-6 h-6 text-sky-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 3h12l4 6-10 12L2 9z" stroke="#38BDF8" />
              <path d="M11 3 8 9l4 12 4-12-3-6" stroke="#818CF8" />
              <path d="M2 9h20" stroke="#38BDF8" strokeOpacity="0.5" />
            </svg>
          </div>

          <div className="space-y-1.5 min-w-0">
            <h4 className="text-base font-semibold text-white tracking-wide">
              Our Values
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              Client-side encryption, extreme lightweight binaries, and absolute privacy for your personal screen.
            </p>
          </div>
        </div>
      </div>

      {/* --- Philosophy Signature Footer Bar --- */}
      <div className="philosophy-footer pt-6 pb-2 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        {/* Left: Product & Production Version */}
        <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
          <span className="text-slate-300 font-medium">RemoteDesk Stream</span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-400">v2.4 Production</span>
        </div>

        {/* Center: Conceived & Engineered Signature */}
        <div className="flex items-center gap-1.5 text-xs text-slate-300 tracking-wide">
          <span>CONCEIVED & ENGINEERED BY</span>
          <a
            href="https://www.savee.space/"
            target="_blank"
            rel="noopener noreferrer"
            title="Visit AAA isolutions (https://www.savee.space/)"
            className="font-semibold text-blue-400 hover:text-blue-300 hover:underline flex items-center gap-0.5 transition-colors cursor-pointer group"
          >
            <span>AAA ISOLUTIONS.</span>
            <ArrowUpRight className="w-3.5 h-3.5 inline text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Right: Back to Top Button */}
        <button
          type="button"
          onClick={onBackToTop}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 hover:text-white transition-all cursor-pointer font-medium text-xs shadow-sm hover:scale-105 active:scale-95 group"
          title="Scroll back to top"
        >
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-blue-400" />
          <span>Back to Top</span>
        </button>
      </div>
    </section>
  );
};

export default CreativeStudioPhilosophy;
