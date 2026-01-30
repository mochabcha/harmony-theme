/**
 * Harmony PillImage Atom
 * 
 * @deprecated Use FramedImage instead. Maintained for backward compatibility.
 */

'use client';

import React from 'react';
import { FramedImage } from './FramedImage';

type PillVariant = 'full' | 'arch-top' | 'arch-bottom';

export interface PillImageProps {
  src: string;
  alt: string;
  variant?: PillVariant;
  aspectRatio?: string;
  width?: string | number | Record<string, string>;
  height?: string | number | Record<string, string>;
  priority?: boolean;
}

export function PillImage({
  src,
  alt,
  variant = 'full',
  aspectRatio,
  width = '100%',
  height = 'auto',
  priority = false,
}: PillImageProps) {
  const frameVariant = variant === 'full' ? 'pill' : variant;
  
  return (
    <FramedImage
      src={src}
      alt={alt}
      variant={frameVariant}
      aspectRatio={aspectRatio}
      width={width}
      height={height}
      priority={priority}
    />
  );
}
