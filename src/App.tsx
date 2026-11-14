import { useState, useEffect } from 'react';
import StudioHero from './pages/StudioHero';
import { Layers, Plus, ExternalLink, ShieldCheck, MonitorCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import taskappGlassCard from './assets/taskapp_glass_card.jpg';

export function App() {
  const [isPopup, setIsPopup] = useState(false);
  const [popupAppId, setPopupAppId] = useState<string | null>(null);

  useEffect(() => {
    // Detect if this window is an account picker popup (/popup?app=xxx)
    const params = new URLSearchParams(window.location.search);
    const appParam = params.get('app');
    if (window.location.pathname.startsWith('/popup') || appParam) {
      setIsPopup(true);
      setPopupAppId(appParam);
    }
  }, []);

  const scrollToStudio = () => {
    const el = document.getElementById('studio-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // If launched as the compact frameless account picker popup
  if (isPopup) {
    return (
      <div className="w-full h-screen bg-[#070B14]/95 text-slate-100 flex flex-col p-4 rounded-xl border border-white/10 backdrop-blur-xl shadow-2xl select-none overflow-hidden">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div>
            <h2 className="text-xs font-semibold tracking-wider uppercase text-slate-400">Select Account</h2>
            <p className="text-sm font-medium text-white">{popupAppId || 'Web App'}</p>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
        <div className="flex-1 flex flex-col justify-center items-center text-center p-4">
          <Layers className="w-8 h-8 text-blue-400/80 mb-2" />
          <p className="text-xs text-slate-400">Loading profile sessions...</p>
        </div>
      </div>
    );
  }

  // Primary Main Window View: StudioHero at the top
  return (
    <div className="w-full min-h-screen bg-[#050811] text-[#F5F3ED] flex flex-col selection:bg-blue-500/30 selection:text-white">
      {/* 1. High-End Studio Hero Landing Screen with 3D Fluid Wave */}
      <StudioHero
        onExploreClick={scrollToStudio}
        onDashboardClick={scrollToStudio}
        onCreateAppClick={scrollToStudio}
      />

      {/* 2. Visual Theme & Interactive App Studio Section */}
      <section
        id="studio-section"
        className="relative z-20 w-full min-h-[50vh] bg-gradient-to-b from-[#050811] via-[#070B17] to-[#04060E] px-6 sm:px-12 lg:px-16 xl:px-20 py-20 border-t border-white/[0.08]"
      >
        <div className="w-full flex flex-col space-y-14">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-blue-400/90 uppercase mb-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Isolated Workspace Studio</span>
              </div>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl text-[#F7F5EE] tracking-tight">
                Multi-Account Desktop Web Apps
              </h2>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-200 text-xs font-medium tracking-wide transition-all duration-300 border border-blue-500/30 shadow-lg shadow-black/30 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Web App</span>
            </button>
          </div>

          {/* Theme & Visual Showcase Feature Banner */}
          <div className="relative w-full rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-r from-blue-950/20 via-slate-900/40 to-black/60 p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[11px] font-medium text-blue-300 tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Zero Browser Tab Clutter</span>
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl text-white font-normal leading-snug">
                One Click from the Windows Taskbar to Any Account
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                Launch completely isolated Edge WebView2 sessions with their own independent cookies and storage. Switch between personal and work accounts seamlessly side-by-side.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Isolated Data Directories</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Instant Frameless Popups</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>Windows .lnk Generator</span>
                </span>
              </div>
            </div>

            {/* 3D Glassmorphism UI Mockup Card Image */}
            <div className="relative group w-full sm:w-[480px] lg:w-[460px] aspect-[16/9] rounded-xl overflow-hidden border border-white/20 shadow-2xl shadow-blue-950/40 transform lg:rotate-1 hover:rotate-0 transition-all duration-500 hover:scale-[1.02]">
              <img
                src={taskappGlassCard}
                alt="3D Glassmorphism UI Mockup"
                className="w-full h-full object-cover select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Quick Preview Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Seed App Card: Gmail */}
            <div className="group relative p-6 rounded-2xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.08] hover:border-blue-500/40 transition-all duration-500 flex flex-col justify-between space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-red-500/20 via-red-500/10 to-transparent border border-red-500/30 flex items-center justify-center text-red-400 font-semibold text-lg">
                    M
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-white group-hover:text-blue-200 transition-colors">
                      Gmail
                    </h3>
                    <p className="text-xs text-slate-400 font-light truncate max-w-[180px]">
                      mail.google.com
                    </p>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">
                  2 Profiles
                </span>
              </div>

              {/* Profiles list */}
              <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                <div className="flex items-center justify-between text-xs text-slate-300 py-1.5 px-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6] shadow-sm shadow-blue-500/50" />
                    <span className="font-medium text-slate-200">Personal</span>
                  </div>
                  <span className="text-[10px] font-mono text-blue-400/80 bg-blue-500/10 px-1.5 py-0.5 rounded">#3B82F6</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-300 py-1.5 px-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shadow-sm shadow-emerald-500/50" />
                    <span className="font-medium text-slate-200">Work</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400/80 bg-emerald-500/10 px-1.5 py-0.5 rounded">#10B981</span>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-slate-400 flex items-center gap-1.5">
                  <MonitorCheck className="w-3.5 h-3.5 text-slate-500" />
                  <span>Pinned Shortcut Ready</span>
                </span>
                <span className="text-xs text-blue-400 group-hover:translate-x-1 transition-transform flex items-center gap-1 font-medium">
                  <span>Open Studio</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Seed App Card: WhatsApp Web */}
            <div className="group relative p-6 rounded-2xl bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.08] hover:border-emerald-500/40 transition-all duration-500 flex flex-col justify-between space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500/20 via-emerald-500/10 to-transparent border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-semibold text-lg">
                    W
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-white group-hover:text-emerald-200 transition-colors">
                      WhatsApp Web
                    </h3>
                    <p className="text-xs text-slate-400 font-light truncate max-w-[180px]">
                      web.whatsapp.com
                    </p>
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                  2 Profiles
                </span>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                <div className="flex items-center justify-between text-xs text-slate-300 py-1.5 px-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shadow-sm shadow-emerald-500/50" />
                    <span className="font-medium text-slate-200">Personal Number</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400/80 bg-emerald-500/10 px-1.5 py-0.5 rounded">#10B981</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-300 py-1.5 px-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] shadow-sm shadow-amber-500/50" />
                    <span className="font-medium text-slate-200">Business Hotline</span>
                  </div>
                  <span className="text-[10px] font-mono text-amber-400/80 bg-amber-500/10 px-1.5 py-0.5 rounded">#F59E0B</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-slate-400 flex items-center gap-1.5">
                  <MonitorCheck className="w-3.5 h-3.5 text-slate-500" />
                  <span>Pinned Shortcut Ready</span>
                </span>
                <span className="text-xs text-emerald-400 group-hover:translate-x-1 transition-transform flex items-center gap-1 font-medium">
                  <span>Open Studio</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Empty State / Add Card */}
            <div className="group relative p-6 rounded-2xl bg-white/[0.01] hover:bg-white/[0.03] border border-dashed border-white/15 hover:border-blue-400/40 transition-all duration-300 flex flex-col items-center justify-center text-center space-y-3 cursor-pointer min-h-[220px]">
              <div className="w-12 h-12 rounded-full bg-white/[0.05] group-hover:bg-blue-500/20 flex items-center justify-center text-slate-400 group-hover:text-blue-300 transition-colors">
                <Plus className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                  Add New Web App
                </p>
                <p className="text-xs text-slate-500 font-light mt-1 max-w-[220px]">
                  Slack, Notion, Jira, GitHub, or any custom URL
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
