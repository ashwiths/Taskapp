import React, { useState, useEffect } from 'react';
import {
  Home,
  LayoutGrid,
  PlusCircle,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import TaskappLogo from './TaskappLogo';
import ThemeToggle from './ThemeToggle';

export interface TransparentNavbarProps {
  activeView: 'studio' | 'create' | 'features' | 'philosophy' | 'success';
  onNavigateHome: () => void;
  onNavigateCreate: () => void;
  onNavigateMyApps: () => void;
  onOpenSettings: () => void;
  appCount: number;
}

export const TransparentNavbar: React.FC<TransparentNavbarProps> = ({
  activeView,
  onNavigateHome,
  onNavigateCreate,
  onNavigateMyApps,
  onOpenSettings,
  appCount,
}) => {
  // Track vertical scroll position to dynamically highlight Home vs My Apps
  const [scrollY, setScrollY] = useState(0);
  const [isCollapsed, setIsCollapsed] = useState(false);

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
  const isCreateActive = activeView === 'create';

  return (
    <aside
      aria-label="Studio Side Navigation"
      className={`transparent-navbar fixed left-3 sm:left-5 lg:left-8 top-1/2 -translate-y-1/2 z-40 transition-all duration-300 ease-out select-none ${
        isCollapsed ? 'w-[58px] p-2' : 'w-[195px] p-3'
      } rounded-2xl bg-[#070C18]/55 backdrop-blur-2xl border border-white/15 shadow-[0_16px_45px_-8px_rgba(0,0,0,0.7)] flex flex-col justify-between`}
    >
      {/* Top Section: Brand Header & Collapse Toggle */}
      <div className="flex flex-col space-y-2">
        <div className="flex items-center justify-between pb-2 border-b border-white/10 px-1">
          <button
            type="button"
            onClick={onNavigateHome}
            title="Taskapp Studio • Click to go home"
            className="flex items-center gap-2.5 text-left group/brand cursor-pointer overflow-hidden"
          >
            <TaskappLogo className="w-6 h-6 shrink-0 transition-transform group-hover/brand:scale-105" />
            {!isCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-serif-luxury text-sm font-semibold text-white tracking-tight leading-none group-hover/brand:text-blue-300 transition-colors truncate">
                  Taskapp
                </span>
                <span className="text-[9px] uppercase tracking-widest font-mono text-slate-400 leading-none mt-1">
                  Studio
                </span>
              </div>
            )}
          </button>

          {/* Collapse/Expand Toggle */}
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            title={isCollapsed ? 'Expand Navigation Menu' : 'Collapse Navigation Menu'}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            {isCollapsed ? (
              <ChevronRight className="w-3.5 h-3.5" />
            ) : (
              <ChevronLeft className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* --- Core Navigation Items Requested by User --- */}
        {/* 1. Home */}
        {/* 2. My Apps */}
        {/* 3. App Creation */}
        {/* 4. Settings */}
        <nav className="flex flex-col space-y-1.5 pt-1">
          {/* 1. Home Button */}
          <button
            type="button"
            onClick={onNavigateHome}
            title="Home • Back to main hero & studio screen"
            className={`transparent-nav-item relative flex items-center ${
              isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2.5'
            } rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer group/nav ${
              isHomeActive
                ? 'active bg-blue-500/20 text-white border border-blue-400/40 shadow-sm shadow-blue-500/20'
                : 'text-slate-300 hover:text-white hover:bg-white/[0.08] border border-transparent'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Home
                className={`w-4 h-4 shrink-0 transition-transform group-hover/nav:scale-110 ${
                  isHomeActive ? 'text-blue-400' : 'text-slate-400 group-hover/nav:text-white'
                }`}
              />
              {!isCollapsed && <span className="truncate">Home</span>}
            </div>
            {!isCollapsed && isHomeActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_#60A5FA]" />
            )}
          </button>

          {/* 2. My Apps Button */}
          <button
            type="button"
            onClick={onNavigateMyApps}
            title={`My Apps • View all ${appCount} configured web apps`}
            className={`transparent-nav-item relative flex items-center ${
              isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2.5'
            } rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer group/nav ${
              isMyAppsActive
                ? 'active bg-blue-500/20 text-white border border-blue-400/40 shadow-sm shadow-blue-500/20'
                : 'text-slate-300 hover:text-white hover:bg-white/[0.08] border border-transparent'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <LayoutGrid
                className={`w-4 h-4 shrink-0 transition-transform group-hover/nav:scale-110 ${
                  isMyAppsActive ? 'text-blue-400' : 'text-slate-400 group-hover/nav:text-white'
                }`}
              />
              {!isCollapsed && <span className="truncate">My Apps</span>}
            </div>
            {!isCollapsed && (
              <span
                className={`transparent-nav-badge px-1.5 py-0.5 rounded-full text-[10px] font-mono font-semibold ${
                  isMyAppsActive
                    ? 'bg-blue-400/30 text-blue-200 border border-blue-400/40'
                    : 'bg-white/10 text-slate-300'
                }`}
              >
                {appCount}
              </span>
            )}
          </button>

          {/* 3. App Creation Button */}
          <button
            type="button"
            onClick={onNavigateCreate}
            title="App Creation • Launch new web app wizard"
            className={`transparent-nav-item relative flex items-center ${
              isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2.5'
            } rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer group/nav ${
              isCreateActive
                ? 'active bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 shadow-sm shadow-emerald-500/20'
                : 'text-slate-300 hover:text-white hover:bg-white/[0.08] border border-transparent'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <PlusCircle
                className={`w-4 h-4 shrink-0 transition-transform group-hover/nav:scale-110 ${
                  isCreateActive ? 'text-emerald-400' : 'text-emerald-400/80 group-hover/nav:text-emerald-300'
                }`}
              />
              {!isCollapsed && <span className="truncate">App Creation</span>}
            </div>
            {!isCollapsed && (
              <span className="flex items-center gap-1 text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                <Sparkles className="w-2.5 h-2.5" />
                <span>New</span>
              </span>
            )}
          </button>

          {/* 4. Settings Button */}
          <button
            type="button"
            onClick={onOpenSettings}
            title="Settings • Studio and launcher preferences"
            className={`transparent-nav-item relative flex items-center ${
              isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-between px-3 py-2.5'
            } rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer group/nav text-slate-300 hover:text-white hover:bg-white/[0.08] border border-transparent`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Settings className="w-4 h-4 shrink-0 text-slate-400 group-hover/nav:text-white transition-transform group-hover/nav:rotate-45" />
              {!isCollapsed && <span className="truncate">Settings</span>}
            </div>
          </button>
        </nav>
      </div>

      {/* Bottom Section: Theme Switcher & Utility */}
      <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <ThemeToggle className="w-7 h-7" />
          {!isCollapsed && (
            <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">
              Theme
            </span>
          )}
        </div>
      </div>
    </aside>
  );
};

export default TransparentNavbar;
