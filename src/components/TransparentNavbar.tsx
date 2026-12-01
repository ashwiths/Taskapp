import React, { useState, useEffect } from 'react';
import {
  Home,
  LayoutGrid,
  PlusCircle,
  Settings,
  Sparkles,
  Compass,
  Layers,
} from 'lucide-react';
import TaskappLogo from './TaskappLogo';
import ThemeToggle from './ThemeToggle';

export interface TransparentNavbarProps {
  activeView: 'studio' | 'create' | 'features' | 'philosophy' | 'success';
  onNavigateHome: () => void;
  onNavigateCreate: () => void;
  onNavigateMyApps: () => void;
  onNavigateFeatures: () => void;
  onNavigatePhilosophy: () => void;
  onOpenSettings: () => void;
  appCount: number;
}

export const TransparentNavbar: React.FC<TransparentNavbarProps> = ({
  activeView,
  onNavigateHome,
  onNavigateCreate,
  onNavigateMyApps,
  onNavigateFeatures,
  onNavigatePhilosophy,
  onOpenSettings,
  appCount,
}) => {
  // Track vertical scroll position to dynamically highlight Home vs My Apps
  const [scrollY, setScrollY] = useState(0);
  const isCollapsed = true;

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine active item
  const isHomeActive = activeView === 'studio' && scrollY < 420;
  const isMyAppsActive = activeView === 'studio' && scrollY >= 420;
  const isFeaturesActive = activeView === 'features';
  const isCreateActive = activeView === 'create';
  const isPhilosophyActive = activeView === 'philosophy';

  return (
    <aside
      aria-label="Studio Side Navigation"
      className={`transparent-navbar fixed left-2.5 sm:left-3 top-3 bottom-3 z-40 transition-all duration-300 ease-out select-none ${
        isCollapsed ? 'is-rail w-[56px] px-2 py-4' : 'is-expanded w-[228px] px-3.5 py-4'
      } rounded-[22px] bg-[#070C18]/40 backdrop-blur-2xl border border-white/15 shadow-[0_18px_48px_-12px_rgba(0,0,0,0.75)] flex flex-col justify-between`}
    >
      {/* Top Section: Brand Logo */}
      <div className="flex flex-col">
        <div className="flex flex-col items-center pb-4 border-b border-white/10">
          <button
            type="button"
            onClick={onNavigateHome}
            title="Taskapp Studio • Click to go home"
            className="flex items-center justify-center w-10 h-10 rounded-xl group/brand cursor-pointer hover:bg-white/[0.06] transition-colors"
          >
            <TaskappLogo className="w-7 h-7 shrink-0 transition-transform group-hover/brand:scale-105" />
          </button>
        </div>

        {/* Core Navigation Items: Home, My Apps, App Creation */}
        <nav className={`flex flex-col ${isCollapsed ? 'items-center gap-3 pt-6' : 'gap-1.5 pt-4'}`}>
          {/* 1. Home */}
          <button
            type="button"
            onClick={onNavigateHome}
            title="Home • Back to main hero & studio screen"
            className={`transparent-nav-item relative flex items-center transition-all duration-200 cursor-pointer group/nav ${
              isCollapsed
                ? `justify-center w-10 h-10 rounded-full ${
                    isHomeActive
                      ? 'active bg-blue-600 text-white shadow-[0_6px_18px_-2px_rgba(37,99,235,0.65)] ring-1 ring-blue-300/40'
                      : 'text-slate-300/90 hover:text-white hover:bg-white/10'
                  }`
                : `justify-between w-full px-3 py-2.5 gap-2 rounded-xl text-xs font-medium ${
                    isHomeActive
                      ? 'active bg-blue-500/20 text-white border border-blue-400/40 shadow-sm shadow-blue-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.08] border border-transparent'
                  }`
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Home
                className={`w-[18px] h-[18px] shrink-0 transition-transform group-hover/nav:scale-110 ${
                  isHomeActive
                    ? isCollapsed
                      ? 'text-white'
                      : 'text-blue-400'
                    : 'text-slate-300 group-hover/nav:text-white'
                }`}
              />
              {!isCollapsed && <span className="truncate">Home</span>}
            </div>
            {!isCollapsed && isHomeActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_#60A5FA] shrink-0" />
            )}
            {isCollapsed && (
              <span className="transparent-nav-tooltip pointer-events-none absolute left-full ml-3.5 px-2.5 py-1 rounded-lg bg-[#0A1122]/90 backdrop-blur-xl border border-white/15 text-[11px] font-medium text-white whitespace-nowrap shadow-xl opacity-0 -translate-x-1 group-hover/nav:opacity-100 group-hover/nav:translate-x-0 transition-all duration-150">
                Home
              </span>
            )}
          </button>

          {/* 2. Dashboard / My Apps */}
          <button
            type="button"
            onClick={onNavigateMyApps}
            title={`Dashboard & My Apps • View all ${appCount} configured web apps`}
            className={`transparent-nav-item relative flex items-center transition-all duration-200 cursor-pointer group/nav ${
              isCollapsed
                ? `justify-center w-10 h-10 rounded-full ${
                    isMyAppsActive
                      ? 'active bg-blue-600 text-white shadow-[0_6px_18px_-2px_rgba(37,99,235,0.65)] ring-1 ring-blue-300/40'
                      : 'text-slate-300/90 hover:text-white hover:bg-white/10'
                  }`
                : `justify-between w-full px-3 py-2.5 gap-2 rounded-xl text-xs font-medium ${
                    isMyAppsActive
                      ? 'active bg-blue-500/20 text-white border border-blue-400/40 shadow-sm shadow-blue-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.08] border border-transparent'
                  }`
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <LayoutGrid
                className={`w-[18px] h-[18px] shrink-0 transition-transform group-hover/nav:scale-110 ${
                  isMyAppsActive
                    ? isCollapsed
                      ? 'text-white'
                      : 'text-blue-400'
                    : 'text-slate-300 group-hover/nav:text-white'
                }`}
              />
              {!isCollapsed && <span className="truncate">Dashboard</span>}
            </div>
            {isCollapsed ? (
              appCount > 0 && (
                <span className="transparent-nav-badge absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full text-[9px] font-mono font-bold flex items-center justify-center bg-blue-500/80 text-white border border-white/25 shadow-sm">
                  {appCount}
                </span>
              )
            ) : (
              <span
                className={`transparent-nav-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono font-semibold shrink-0 ${
                  isMyAppsActive
                    ? 'bg-blue-400/30 text-blue-200 border border-blue-400/40'
                    : 'bg-white/10 text-slate-300'
                }`}
              >
                {appCount}
              </span>
            )}
            {isCollapsed && (
              <span className="transparent-nav-tooltip pointer-events-none absolute left-full ml-3.5 px-2.5 py-1 rounded-lg bg-[#0A1122]/90 backdrop-blur-xl border border-white/15 text-[11px] font-medium text-white whitespace-nowrap shadow-xl opacity-0 -translate-x-1 group-hover/nav:opacity-100 group-hover/nav:translate-x-0 transition-all duration-150">
                Dashboard ({appCount})
              </span>
            )}
          </button>

          {/* 3. Features */}
          <button
            type="button"
            onClick={onNavigateFeatures}
            title="Features • Explore platform capabilities"
            className={`transparent-nav-item relative flex items-center transition-all duration-200 cursor-pointer group/nav ${
              isCollapsed
                ? `justify-center w-10 h-10 rounded-full ${
                    isFeaturesActive
                      ? 'active bg-blue-600 text-white shadow-[0_6px_18px_-2px_rgba(37,99,235,0.65)] ring-1 ring-blue-300/40'
                      : 'text-slate-300/90 hover:text-white hover:bg-white/10'
                  }`
                : `justify-between w-full px-3 py-2.5 gap-2 rounded-xl text-xs font-medium ${
                    isFeaturesActive
                      ? 'active bg-blue-500/20 text-white border border-blue-400/40 shadow-sm shadow-blue-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.08] border border-transparent'
                  }`
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Layers
                className={`w-[18px] h-[18px] shrink-0 transition-transform group-hover/nav:scale-110 ${
                  isFeaturesActive
                    ? isCollapsed
                      ? 'text-white'
                      : 'text-blue-400'
                    : 'text-slate-300 group-hover/nav:text-white'
                }`}
              />
              {!isCollapsed && <span className="truncate">Features</span>}
            </div>
            {!isCollapsed && isFeaturesActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_#60A5FA] shrink-0" />
            )}
            {isCollapsed && (
              <span className="transparent-nav-tooltip pointer-events-none absolute left-full ml-3.5 px-2.5 py-1 rounded-lg bg-[#0A1122]/90 backdrop-blur-xl border border-white/15 text-[11px] font-medium text-white whitespace-nowrap shadow-xl opacity-0 -translate-x-1 group-hover/nav:opacity-100 group-hover/nav:translate-x-0 transition-all duration-150">
                Features
              </span>
            )}
          </button>

          {/* 4. Create App */}
          <button
            type="button"
            onClick={onNavigateCreate}
            title="Create App • Launch new web app wizard"
            className={`transparent-nav-item relative flex items-center transition-all duration-200 cursor-pointer group/nav ${
              isCollapsed
                ? `justify-center w-10 h-10 rounded-full ${
                    isCreateActive
                      ? 'active active-create bg-emerald-600 text-white shadow-[0_6px_18px_-2px_rgba(16,185,129,0.6)] ring-1 ring-emerald-300/40'
                      : 'text-emerald-300/90 hover:text-emerald-200 hover:bg-emerald-500/15'
                  }`
                : `justify-between w-full px-3 py-2.5 gap-2 rounded-xl text-xs font-medium ${
                    isCreateActive
                      ? 'active active-create bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 shadow-sm shadow-emerald-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.08] border border-transparent'
                  }`
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <PlusCircle
                className={`w-[18px] h-[18px] shrink-0 transition-transform group-hover/nav:scale-110 ${
                  isCreateActive
                    ? isCollapsed
                      ? 'text-white'
                      : 'text-emerald-400'
                    : 'text-emerald-400/85 group-hover/nav:text-emerald-300'
                }`}
              />
              {!isCollapsed && <span className="truncate">Create App</span>}
            </div>
            {!isCollapsed && (
              <span className="flex items-center gap-1 text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shrink-0">
                <Sparkles className="w-2.5 h-2.5" />
                <span>New</span>
              </span>
            )}
            {isCollapsed && (
              <span className="transparent-nav-tooltip pointer-events-none absolute left-full ml-3.5 px-2.5 py-1 rounded-lg bg-[#0A1122]/90 backdrop-blur-xl border border-white/15 text-[11px] font-medium text-white whitespace-nowrap shadow-xl opacity-0 -translate-x-1 group-hover/nav:opacity-100 group-hover/nav:translate-x-0 transition-all duration-150">
                Create App
              </span>
            )}
          </button>

          {/* 5. Philosophy */}
          <button
            type="button"
            onClick={onNavigatePhilosophy}
            title="Philosophy • Studio architecture & design principles"
            className={`transparent-nav-item relative flex items-center transition-all duration-200 cursor-pointer group/nav ${
              isCollapsed
                ? `justify-center w-10 h-10 rounded-full ${
                    isPhilosophyActive
                      ? 'active bg-blue-600 text-white shadow-[0_6px_18px_-2px_rgba(37,99,235,0.65)] ring-1 ring-blue-300/40'
                      : 'text-slate-300/90 hover:text-white hover:bg-white/10'
                  }`
                : `justify-between w-full px-3 py-2.5 gap-2 rounded-xl text-xs font-medium ${
                    isPhilosophyActive
                      ? 'active bg-blue-500/20 text-white border border-blue-400/40 shadow-sm shadow-blue-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.08] border border-transparent'
                  }`
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Compass
                className={`w-[18px] h-[18px] shrink-0 transition-transform group-hover/nav:scale-110 ${
                  isPhilosophyActive
                    ? isCollapsed
                      ? 'text-white'
                      : 'text-blue-400'
                    : 'text-slate-300 group-hover/nav:text-white'
                }`}
              />
              {!isCollapsed && <span className="truncate">Philosophy</span>}
            </div>
            {!isCollapsed && isPhilosophyActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_#60A5FA] shrink-0" />
            )}
            {isCollapsed && (
              <span className="transparent-nav-tooltip pointer-events-none absolute left-full ml-3.5 px-2.5 py-1 rounded-lg bg-[#0A1122]/90 backdrop-blur-xl border border-white/15 text-[11px] font-medium text-white whitespace-nowrap shadow-xl opacity-0 -translate-x-1 group-hover/nav:opacity-100 group-hover/nav:translate-x-0 transition-all duration-150">
                Philosophy
              </span>
            )}
          </button>
        </nav>
      </div>

      {/* Bottom Section: Theme Toggle & Settings Gear (Anchored at Bottom like Image 2) */}
      <div
        className={`pt-3 border-t border-white/10 flex ${
          isCollapsed ? 'flex-col items-center gap-2.5' : 'flex-col gap-2'
        }`}
      >
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between px-1'}`}>
          <div className="flex items-center gap-2.5">
            <ThemeToggle className="w-9 h-9" />
            {!isCollapsed && (
              <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">
                Theme
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenSettings}
          title="Settings • Studio and launcher preferences"
          className={`transparent-nav-item relative flex items-center transition-all duration-200 cursor-pointer group/nav ${
            isCollapsed
              ? 'justify-center w-10 h-10 rounded-full text-slate-300/90 hover:text-white hover:bg-white/10'
              : 'justify-between w-full px-3 py-2.5 gap-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] border border-transparent'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Settings className="w-[18px] h-[18px] shrink-0 text-slate-300 group-hover/nav:text-white transition-transform group-hover/nav:rotate-45" />
            {!isCollapsed && <span className="truncate">Settings</span>}
          </div>
          {isCollapsed && (
            <span className="transparent-nav-tooltip pointer-events-none absolute left-full ml-3.5 px-2.5 py-1 rounded-lg bg-[#0A1122]/90 backdrop-blur-xl border border-white/15 text-[11px] font-medium text-white whitespace-nowrap shadow-xl opacity-0 -translate-x-1 group-hover/nav:opacity-100 group-hover/nav:translate-x-0 transition-all duration-150">
              Settings
            </span>
          )}
        </button>
      </div>
    </aside>
  );
};

export default TransparentNavbar;
