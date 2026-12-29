const MAX_RAW_FILE_BYTES = 15 * 1024 * 1024;
const TARGET_MAX_DATA_URL_LENGTH = 160_000;
const HARD_MAX_DATA_URL_LENGTH = 215_000;
export const MAX_TOTAL_STORY_IMAGES_CHARS = 760_000;

async function loadBitmapOrImage(file: File): Promise<{
  width: number;
  height: number;
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
  cleanup: () => void;
}> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file);
      return {
        width: bitmap.width,
        height: bitmap.height,
        draw: (ctx, w, h) => ctx.drawImage(bitmap, 0, 0, w, h),
        cleanup: () => bitmap.close(),
      };
    } catch {
      // Fallback to HTMLImageElement
    }
  }

  const objectUrl = URL.createObjectURL(file);
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Could not read the selected image file.'));
    el.src = objectUrl;
  });

  return {
    width: img.naturalWidth || img.width,
    height: img.naturalHeight || img.height,
    draw: (ctx, w, h) => ctx.drawImage(img, 0, 0, w, h),
    cleanup: () => URL.revokeObjectURL(objectUrl),
  };
}

export async function compressDeviceImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose an image file (JPG, PNG, or WebP).');
  }
  if (file.size > MAX_RAW_FILE_BYTES) {
    throw new Error('Image file is too large (max 15 MB). Please choose a smaller photo.');
  }

  const source = await loadBitmapOrImage(file);
  try {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Image processing is not supported in this browser.');
    }

    const attempts = [
      { maxDim: 900, quality: 0.82 },
      { maxDim: 800, quality: 0.76 },
      { maxDim: 680, quality: 0.72 },
      { maxDim: 560, quality: 0.65 },
      { maxDim: 440, quality: 0.58 },
    ];

    let bestDataUrl = '';
    for (const attempt of attempts) {
      const scale = Math.min(1, attempt.maxDim / Math.max(source.width, source.height, 1));
      const targetW = Math.max(1, Math.round(source.width * scale));
      const targetH = Math.max(1, Math.round(source.height * scale));
      canvas.width = targetW;
      canvas.height = targetH;

      // Fill warm cream background for transparent PNGs converted to JPEG
      ctx.fillStyle = '#FFFDF9';
      ctx.fillRect(0, 0, targetW, targetH);
      source.draw(ctx, targetW, targetH);

      const candidate = canvas.toDataURL('image/jpeg', attempt.quality);
      bestDataUrl = candidate;
      if (candidate.length <= TARGET_MAX_DATA_URL_LENGTH) {
        return candidate;
      }
    }

    if (bestDataUrl.length <= HARD_MAX_DATA_URL_LENGTH) {
      return bestDataUrl;
    }
    throw new Error('Image could not be compressed small enough. Please choose a smaller image.');
  } finally {
    source.cleanup();
  }
}

export function formatImageLabel(url: string): string {
  if (!url) return 'No image selected';
  if (url.startsWith('data:image/')) {
    const approxKb = Math.max(1, Math.round((url.length * 0.75) / 1024));
    return `Device photo (${approxKb} KB)`;
  }
  return url;
}
