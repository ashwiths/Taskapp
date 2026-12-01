/**
 * Converts any image URL (data: URI, PNG, JPEG, SVG, WebP, or HTTP URL) into
 * a PNG-compressed Windows .ico file encoded as base64.
 */
export async function convertImageToIcoBase64(iconUrl?: string | null): Promise<string | null> {
  if (!iconUrl || !iconUrl.trim()) return null;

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
