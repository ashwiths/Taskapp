import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { InkTransition, SPREAD, type Point } from './ui/inkTransition';
import { DemoPanel, loadSettings } from './ui/demoPanel';
import { applyTheme, getTheme } from './ui/theme';
import './ui/demoPanel.css';

export function useInkBleed() {
  const inkRef = useRef<InkTransition | null>(null);
  const panelRef = useRef<DemoPanel | null>(null);

  useEffect(() => {
    // 1. Ensure canvas exists
    let canvas = document.querySelector<HTMLCanvasElement>('canvas.ink-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.className = 'ink-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      canvas.setAttribute('data-html2canvas-ignore', '');
      document.body.append(canvas);
    }

    // 2. Query theme toggle button
    const toggle = document.querySelector<HTMLButtonElement>('#theme-toggle');
    applyTheme(getTheme(), toggle);

    // 3. Initialize InkTransition (WebGL2 with CSS fallback)
    const params = new URLSearchParams(window.location.search);
    const ink = new InkTransition(canvas, toggle, { webgl: params.get('gl') !== '0' });
    inkRef.current = ink;

    // 4. Initialize Demo Tuning Controls Panel (Toggle with 'D')
    const settings = loadSettings();
    let showMarker = settings.showMarker;
    const panel = new DemoPanel(ink, {
      showMarker,
      onMarkerChange: (show) => {
        showMarker = show;
      },
    });
    panelRef.current = panel;

    // 5. Delegated click handler so any current or future theme toggle button works
    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest<HTMLButtonElement>('#theme-toggle, .theme-toggle, [data-ink-live]');
      if (btn) {
        // Prevent double trigger if component also invoked toggle
        if (!ink.isAnimating) {
          ink.toggle(e.detail === 0 ? undefined : { x: e.clientX, y: e.clientY });
          panel.refresh();
        }
      }
    };

    document.addEventListener('click', handleDocumentClick);

    // Expose globals for console / debugging
    Object.assign(window, {
      __ink: ink,
      __gsap: gsap,
      __spread: SPREAD,
      __panel: panel,
    });

    // 6. Global Keyboard Shortcuts: T (toggle), D (demo controls), R (replay)
    const TEXT_ENTRY =
      'input:not([type="range"]):not([type="checkbox"]):not([type="button"]), textarea, select, [contenteditable="true"]';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target;
      if (target instanceof Element && target.closest(TEXT_ENTRY)) return;

      switch (e.key.toLowerCase()) {
        case 't':
          ink.toggle();
          panel.refresh();
          break;
        case 'd':
          panel.toggle();
          break;
        case 'r':
          ink.replay();
          break;
        default:
          return;
      }
      e.preventDefault();
    };

    window.addEventListener('keydown', handleKeyDown);

    if (params.get('panel') === '1') {
      panel.toggle();
    }

    return () => {
      document.removeEventListener('click', handleDocumentClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggle = (point?: Point) => {
    inkRef.current?.toggle(point);
    panelRef.current?.refresh();
  };

  const replay = () => {
    inkRef.current?.replay();
  };

  const togglePanel = () => {
    panelRef.current?.toggle();
  };

  return {
    toggle,
    replay,
    togglePanel,
    getTheme,
  };
}
