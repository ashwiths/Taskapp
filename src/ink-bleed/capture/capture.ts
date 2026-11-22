import type { Theme } from '../ui/theme';

export interface Snapshot {
  theme: Theme;
  canvas: HTMLCanvasElement;
  /** Texture pixels per CSS pixel. */
  scale: number;
  /** Layout this snapshot is valid for; see {@link layoutKey}. */
  key: string;
  ms: number;
}

const BACKGROUND: Record<Theme, string> = {
  light: '#f6f4ef',
  dark: '#03060e',
};

const isCoarsePointer = (): boolean => window.matchMedia('(pointer: coarse)').matches;

/** Device-pixel ratio used for both the snapshots and the overlay canvas. */
export function renderScale(): number {
  const cap = isCoarsePointer() ? 1.5 : 2;
  return Math.min(window.devicePixelRatio || 1, cap);
}

export function documentSize(): { width: number; height: number } {
  const el = document.documentElement;
  return { width: el.clientWidth || window.innerWidth, height: Math.max(el.scrollHeight, el.clientHeight, window.innerHeight) };
}

/**
 * Identifies the layout a snapshot depends on. Viewport height is deliberately
 * excluded (mobile URL-bar show/hide changes it without reflowing the document).
 */
export function layoutKey(scale: number): string {
  const { width, height } = documentSize();
  return `${width}x${height}@${scale}`;
}

export function createFallbackCanvas(theme: Theme, width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, width);
  canvas.height = Math.max(1, height);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    if (theme === 'dark') {
      // Midnight luxury dark gradient matching Taskapp aesthetic
      const grad = ctx.createRadialGradient(
        width * 0.75, height * 0.85, 30,
        width * 0.75, height * 0.85, Math.max(width, height) * 0.85
      );
      grad.addColorStop(0, '#1E3A5F');
      grad.addColorStop(0.35, '#0B1528');
      grad.addColorStop(0.7, '#050B16');
      grad.addColorStop(1, '#03060E');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Soft luminous blue ambient wave band
      ctx.strokeStyle = 'rgba(184, 208, 235, 0.22)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.75);
      ctx.bezierCurveTo(width * 0.35, height * 0.95, width * 0.65, height * 0.55, width, height * 0.8);
      ctx.stroke();
    } else {
      // Warm luxury parchment cream light gradient
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, '#F6F4EF');
      grad.addColorStop(0.5, '#EFECE4');
      grad.addColorStop(1, '#F8F6F1');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle warm horizon line
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.5);
      ctx.lineTo(width, height * 0.5);
      ctx.stroke();
    }
  }
  return canvas;
}

export async function capturePage(theme: Theme, scale: number, maxTextureSize: number): Promise<Snapshot> {
  const t0 = performance.now();
  const key = layoutKey(scale);
  const { width, height } = documentSize();

  const safeScale = Math.min(scale, maxTextureSize / width, maxTextureSize / height);

  try {
    const { default: html2canvas } = await import('html2canvas');
    const canvas = await html2canvas(document.body, {
      scale: safeScale,
      backgroundColor: BACKGROUND[theme],
      x: 0,
      y: 0,
      width,
      height,
      scrollX: 0,
      scrollY: 0,
      windowWidth: width,
      windowHeight: document.documentElement.clientHeight || window.innerHeight,
      logging: false,
      useCORS: true,
      onclone: (doc) => {
        doc.documentElement.dataset.theme = theme;
        doc.querySelectorAll<HTMLElement>('[data-ink-live]').forEach((el) => {
          el.style.visibility = 'hidden';
        });
      },
    });

    return { theme, canvas, scale: safeScale, key, ms: performance.now() - t0 };
  } catch (err) {
    console.debug(`[ink] html2canvas graceful fallback for ${theme}:`, err);
    const canvas = createFallbackCanvas(
      theme,
      Math.max(1, Math.round(width * safeScale)),
      Math.max(1, Math.round(height * safeScale))
    );
    return { theme, canvas, scale: safeScale, key, ms: performance.now() - t0 };
  }
}
