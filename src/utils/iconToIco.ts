import React from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';

/**
 * Renders a React SVG icon component (e.g. from BrandIcons.tsx) into a crisp
 * 128x128 PNG data URI so it can be persisted and converted to a Windows .ico.
 */
export async function renderIconComponentToPngDataUrl(
  IconComp: React.FC<{ className?: string }>,
  bgColor = '#0E172A'
): Promise<string | null> {
  try {
    const host = document.createElement('div');
    host.style.position = 'fixed';
    host.style.left = '-9999px';
    host.style.top = '-9999px';
    document.body.appendChild(host);

    const root = createRoot(host);
    flushSync(() => {
      root.render(React.createElement(IconComp, { className: 'w-24 h-24' }));
    });

    const svgEl = host.querySelector('svg');
    if (!svgEl) {
      root.unmount();
      host.remove();
      return null;
    }

    if (!svgEl.getAttribute('xmlns')) {
      svgEl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    }
    svgEl.setAttribute('width', '96');
    svgEl.setAttribute('height', '96');

    const svgMarkup = new XMLSerializer().serializeToString(svgEl);
    root.unmount();
    host.remove();

    const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);

    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = (err) => reject(err);
        image.src = svgUrl;
      });

      const size = 128;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      // Dark luxury squircle backdrop matching Taskapp icons
      const radius = 28;
      ctx.beginPath();
      ctx.moveTo(radius, 0);
      ctx.lineTo(size - radius, 0);
      ctx.quadraticCurveTo(size, 0, size, radius);
      ctx.lineTo(size, size - radius);
      ctx.quadraticCurveTo(size, size, size - radius, size);
      ctx.lineTo(radius, size);
      ctx.quadraticCurveTo(0, size, 0, size - radius);
      ctx.lineTo(0, radius);
      ctx.quadraticCurveTo(0, 0, radius, 0);
      ctx.closePath();
      ctx.fillStyle = bgColor;
      ctx.fill();

      const pad = 20;
      ctx.drawImage(img, pad, pad, size - pad * 2, size - pad * 2);

      return canvas.toDataURL('image/png');
    } finally {
      URL.revokeObjectURL(svgUrl);
    }
  } catch {
    return null;
  }
}

/**
 * Converts any image URL (data: URI, PNG, JPEG, SVG, WebP, or HTTP URL) into
 * a PNG-compressed Windows .ico file encoded as base64.
 */
export async function convertImageToIcoBase64(iconUrl?: string | null): Promise<string | null> {
  if (!iconUrl || !iconUrl.trim()) return null;

  const icoDataPrefix = /^data:image\/(?:x-icon|vnd\.microsoft\.icon);base64,/i;
  if (icoDataPrefix.test(iconUrl)) {
    return iconUrl.replace(icoDataPrefix, '');
  }

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      if (!iconUrl.startsWith('data:')) {
        image.crossOrigin = 'anonymous';
      }
      image.onload = () => resolve(image);
      image.onerror = (err) => reject(err);
      image.src = iconUrl;
    });

    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Draw with subtle rounded-square clip for crisp Windows desktop/taskbar appearance
    const radius = 24;
    ctx.beginPath();
    ctx.moveTo(radius, 0);
    ctx.lineTo(size - radius, 0);
    ctx.quadraticCurveTo(size, 0, size, radius);
    ctx.lineTo(size, size - radius);
    ctx.quadraticCurveTo(size, size, size - radius, size);
    ctx.lineTo(radius, size);
    ctx.quadraticCurveTo(0, size, 0, size - radius);
    ctx.lineTo(0, radius);
    ctx.quadraticCurveTo(0, 0, radius, 0);
    ctx.closePath();
    ctx.clip();

    ctx.drawImage(img, 0, 0, size, size);

    const pngBlob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((blob) => resolve(blob), 'image/png')
    );
    if (!pngBlob) return null;

    const pngBuffer = new Uint8Array(await pngBlob.arrayBuffer());
    const icoHeaderSize = 6 + 16; // ICONDIR (6) + ICONDIRENTRY (16)
    const icoBytes = new Uint8Array(icoHeaderSize + pngBuffer.length);
    const view = new DataView(icoBytes.buffer);

    // ICONDIR
    view.setUint16(0, 0, true); // Reserved
    view.setUint16(2, 1, true); // Type: 1 = ICO
    view.setUint16(4, 1, true); // Count: 1 image

    // ICONDIRENTRY
    icoBytes[6] = size; // Width (128)
    icoBytes[7] = size; // Height (128)
    icoBytes[8] = 0; // Color palette
    icoBytes[9] = 0; // Reserved
    view.setUint16(10, 1, true); // Color planes
    view.setUint16(12, 32, true); // Bits per pixel
    view.setUint32(14, pngBuffer.length, true); // Image data size
    view.setUint32(18, icoHeaderSize, true); // Offset of image data

    icoBytes.set(pngBuffer, icoHeaderSize);

    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < icoBytes.length; i += chunkSize) {
      binary += String.fromCharCode(...icoBytes.subarray(i, i + chunkSize));
    }
    return btoa(binary);
  } catch {
    return null;
  }
}
