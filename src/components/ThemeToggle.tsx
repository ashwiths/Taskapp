import React, { useEffect, useState } from 'react';

interface ThemeToggleProps {
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const SUN = 'M12 7a5 5 0 1 1 0 10a5 5 0 1 1 0-10z';
const MOON = 'M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a7.2 7.2 0 0 0 9.7 9.7z';

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className = '', onClick }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      setTheme(current);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    // Explicitly invoke ink transition on window.__ink
    const ink = (window as unknown as { __ink?: { toggle: (p?: { x: number; y: number }) => void; isAnimating?: boolean } }).__ink;
    if (ink) {
      ink.toggle(e.detail === 0 ? undefined : { x: e.clientX, y: e.clientY });
    }
  };

  const isDark = theme === 'dark';

  return (
    <button
      id="theme-toggle"
      className={`theme-toggle ${className}`}
      type="button"
      aria-label="Toggle dark/light theme"
      aria-pressed={isDark}
      title="Toggle dark/light theme (Press T) • Settings (Press D)"
      data-ink-live
      onClick={handleClick}
    >
      <svg
        className="theme-toggle__icon"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        aria-hidden="true"
        style={{ transform: isDark ? 'rotate(-25deg)' : 'none', transformOrigin: '50% 50%' }}
      >
        <path className="theme-toggle__body" d={isDark ? MOON : SUN} />
        <g
          className="theme-toggle__rays"
          style={{
            transform: isDark ? 'scale(0.2) rotate(-60deg)' : 'scale(1) rotate(0deg)',
            opacity: isDark ? 0 : 1,
            transformOrigin: '12px 12px',
          }}
        >
          <line x1="12" y1="1.5" x2="12" y2="3.5" />
          <line x1="12" y1="20.5" x2="12" y2="22.5" />
          <line x1="1.5" y1="12" x2="3.5" y2="12" />
          <line x1="20.5" y1="12" x2="22.5" y2="12" />
          <line x1="4.58" y1="4.58" x2="6" y2="6" />
          <line x1="18" y1="18" x2="19.42" y2="19.42" />
          <line x1="4.58" y1="19.42" x2="6" y2="18" />
          <line x1="18" y1="6" x2="19.42" y2="4.58" />
        </g>
      </svg>
    </button>
  );
};

export default ThemeToggle;
