import { useEffect, useState } from 'react';
import type { ViewTransform } from '../types/card';

export type ImageMetadata = {
  width: number;
  height: number;
};

export function loadImageMetadata(url: string): Promise<ImageMetadata> {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => {
      resolve({
        width: image.naturalWidth,
        height: image.naturalHeight
      });
    };

    image.onerror = () => {
      reject(new Error('Image could not be loaded.'));
    };

    image.src = url;
  });
}

export function useImageElement(url?: string): HTMLImageElement | null {
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!url) {
      setImage(null);
      return;
    }

    let isMounted = true;
    const nextImage = new Image();

    nextImage.onload = () => {
      if (isMounted) {
        setImage(nextImage);
      }
    };

    nextImage.onerror = () => {
      if (isMounted) {
        setImage(null);
      }
    };

    nextImage.src = url;

    return () => {
      isMounted = false;
    };
  }, [url]);

  return image;
}

export function getFitView(imageWidth: number, imageHeight: number, viewportWidth: number, viewportHeight: number): ViewTransform {
  const padding = 32;
  const availableWidth = Math.max(viewportWidth - padding * 2, 1);
  const availableHeight = Math.max(viewportHeight - padding * 2, 1);
  const scale = Math.min(availableWidth / imageWidth, availableHeight / imageHeight, 1);
  const x = (viewportWidth - imageWidth * scale) / 2;
  const y = (viewportHeight - imageHeight * scale) / 2;

  return { x, y, scale };
}
