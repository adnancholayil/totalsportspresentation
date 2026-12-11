/**
 * Client-Side Image Compression Utility
 * Downscales and optimizes uploaded images to crisp high-DPI WebP format
 * (preserving alpha transparency for player cutouts) while staying within LocalStorage limits.
 */

const estimateDataUrlBytes = (dataUrl) => {
  if (!dataUrl || typeof dataUrl !== 'string') return 0;
  return dataUrl.length;
};

export const compressImageDataUrl = (dataUrl, maxSize = 1200, quality = 0.92, maxDataUrlLength = 240000) => {
  return new Promise((resolve) => {
    if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image')) {
      return resolve(dataUrl);
    }

    // Preserve vector SVG images untouched
    if (dataUrl.startsWith('data:image/svg+xml')) {
      return resolve(dataUrl);
    }

    // Skip re-compressing if already a compact web-optimized WebP/PNG/JPEG
    if (dataUrl.length <= maxDataUrlLength && (dataUrl.startsWith('data:image/webp') || dataUrl.startsWith('data:image/png'))) {
      return resolve(dataUrl);
    }

    if (dataUrl.length < 80000) {
      return resolve(dataUrl);
    }

    const img = new Image();
    img.onload = () => {
      try {
        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;

        if (width > height) {
          if (width > maxSize) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          }
        } else {
          if (height > maxSize) {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }

        // Progressive 2-step downscale when shrinking > 2x to avoid aliasing/jagged edges
        let srcCanvas = img;
        let curW = img.naturalWidth || img.width;
        let curH = img.naturalHeight || img.height;

        if (curW > width * 2 || curH > height * 2) {
          const stepCanvas = document.createElement('canvas');
          stepCanvas.width = Math.max(width, Math.round(curW / 2));
          stepCanvas.height = Math.max(height, Math.round(curH / 2));
          const stepCtx = stepCanvas.getContext('2d');
          stepCtx.imageSmoothingEnabled = true;
          stepCtx.imageSmoothingQuality = 'high';
          stepCtx.drawImage(img, 0, 0, stepCanvas.width, stepCanvas.height);
          srcCanvas = stepCanvas;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(srcCanvas, 0, 0, width, height);

        // WebP preserves alpha transparency for cutouts while keeping sharp edges
        let currentQuality = quality;
        let compressed = canvas.toDataURL('image/webp', currentQuality);
        if (!compressed.startsWith('data:image/webp')) {
          compressed = canvas.toDataURL('image/png');
        }

        // Gently step down quality only if still above the storage safety budget
        while (estimateDataUrlBytes(compressed) > maxDataUrlLength && currentQuality > 0.78) {
          currentQuality = Number((currentQuality - 0.05).toFixed(2));
          const attempt = canvas.toDataURL('image/webp', currentQuality);
          if (!attempt.startsWith('data:image/webp')) break;
          compressed = attempt;
        }

        resolve(compressed);
      } catch (err) {
        console.warn('Image compression failed, returning original:', err);
        resolve(dataUrl);
      }
    };

    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
};

export const compressImageFile = (file, maxSize = 1200, quality = 0.92) => {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      return reject(new Error('Invalid image file'));
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (file.type === 'image/svg+xml') {
        return resolve(e.target.result);
      }
      compressImageDataUrl(e.target.result, maxSize, quality)
        .then(resolve)
        .catch(() => resolve(e.target.result));
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
};
