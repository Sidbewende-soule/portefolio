import { Injectable } from '@angular/core';

export type OutputImageFormat = 'image/webp' | 'image/jpeg' | 'image/png';

export interface ConvertImageOptions {
  format: OutputImageFormat;
  /** Qualité entre 0.1 et 1 (utilisée pour WebP et JPEG). */
  quality: number;
  /** Largeur maximale en pixels (0 = conserver la taille d’origine). */
  maxWidth: number;
}

export interface ConvertedImageResult {
  blob: Blob;
  outputUrl: string;
  outputName: string;
  originalWidth: number;
  originalHeight: number;
  outputWidth: number;
  outputHeight: number;
  outputSize: number;
}

export const MAX_IMAGE_FILE_BYTES = 25 * 1024 * 1024; // 25 Mo

const FORMAT_EXTENSION: Record<OutputImageFormat, string> = {
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/png': 'png',
};

const ALLOWED_IMAGE_EXTENSIONS = /\.(png|jpe?g|webp|gif|bmp|avif)$/i;

@Injectable({ providedIn: 'root' })
export class ImageConverterService {
  validateFile(file: File): string | null {
    if (file.type === 'image/svg+xml' || /\.svg$/i.test(file.name)) {
      return `« ${file.name} » : le format SVG n’est pas autorisé (utilisez PNG, JPG, WebP, GIF ou AVIF).`;
    }

    const looksLikeImage =
      file.type.startsWith('image/') || ALLOWED_IMAGE_EXTENSIONS.test(file.name);

    if (!looksLikeImage) {
      return `« ${file.name} » n’est pas une image reconnue (PNG, JPG, WebP, GIF, AVIF).`;
    }

    if (file.size > MAX_IMAGE_FILE_BYTES) {
      return `« ${file.name} » dépasse la limite de 25 Mo (${this.formatBytes(file.size)}).`;
    }

    return null;
  }

  buildOutputName(originalName: string, format: OutputImageFormat): string {
    const ext = FORMAT_EXTENSION[format];
    const dotIndex = originalName.lastIndexOf('.');
    const rawBase = dotIndex > 0 ? originalName.slice(0, dotIndex) : originalName;
    const cleanBase = rawBase.trim().replace(/[^\w.-]+/g, '-') || 'image';
    return `${cleanBase}.${ext}`;
  }

  computeTargetDimensions(
    width: number,
    height: number,
    maxWidth: number
  ): { width: number; height: number } {
    if (!maxWidth || maxWidth <= 0 || width <= maxWidth) {
      return { width, height };
    }

    const ratio = maxWidth / width;
    return {
      width: Math.max(1, Math.round(maxWidth)),
      height: Math.max(1, Math.round(height * ratio)),
    };
  }

  async convertImage(
    file: File,
    options: ConvertImageOptions
  ): Promise<ConvertedImageResult> {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      throw new Error('La conversion d’images fonctionne uniquement dans le navigateur.');
    }

    const img = await this.loadImage(file);
    const originalWidth = img.naturalWidth || img.width;
    const originalHeight = img.naturalHeight || img.height;

    if (!originalWidth || !originalHeight) {
      throw new Error('Impossible de lire les dimensions de cette image.');
    }

    const target = this.computeTargetDimensions(
      originalWidth,
      originalHeight,
      options.maxWidth
    );

    const canvas = document.createElement('canvas');
    canvas.width = target.width;
    canvas.height = target.height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Contexte graphique indisponible dans ce navigateur.');
    }

    // Fond blanc propre pour JPEG (évite un fond noir sur les PNG transparents)
    if (options.format === 'image/jpeg') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, target.width, target.height);
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, target.width, target.height);

    const clampedQuality = Math.min(1, Math.max(0.1, options.quality));
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) => {
          if (result) {
            resolve(result);
          } else {
            reject(new Error('Échec de la compression de l’image.'));
          }
        },
        options.format,
        options.format === 'image/png' ? undefined : clampedQuality
      );
    });

    return {
      blob,
      outputUrl: URL.createObjectURL(blob),
      outputName: this.buildOutputName(file.name, options.format),
      originalWidth,
      originalHeight,
      outputWidth: target.width,
      outputHeight: target.height,
      outputSize: blob.size,
    };
  }

  formatBytes(bytes: number): string {
    if (bytes <= 0) return '0 o';
    if (bytes < 1024) return `${bytes} o`;
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb < 10 ? kb.toFixed(1).replace('.', ',') : Math.round(kb)} Ko`;
    const mb = kb / 1024;
    return `${mb.toFixed(2).replace('.', ',')} Mo`;
  }

  computeSavingsPercent(originalSize: number, outputSize: number): number {
    if (originalSize <= 0) return 0;
    return Math.round(((originalSize - outputSize) / originalSize) * 100);
  }

  private loadImage(file: File): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const objectUrl = URL.createObjectURL(file);
      const image = new Image();

      image.onload = () => {
        URL.revokeObjectURL(objectUrl);
        resolve(image);
      };

      image.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error(`Impossible d’ouvrir « ${file.name} » comme image.`));
      };

      image.src = objectUrl;
    });
  }
}
