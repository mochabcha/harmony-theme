/**
 * Harmony FramedImage Atom
 * 
 * Image with various frame/border-radius variants.
 */

'use client';

import React from 'react';
import { Box } from '@chakra-ui/react';
import { PlaceholderImage } from './PlaceholderImage';

export type FrameVariant = 'pill' | 'arch-top' | 'arch-bottom' | 'rounded' | 'square';

export interface FramedImageProps {
  src: string;
  alt: string;
  variant?: FrameVariant;
  aspectRatio?: string;
  width?: string | number | Record<string, string>;
  height?: string | number | Record<string, string>;
  priority?: boolean;
}

const getBorderRadius = (variant: FrameVariant) => {
  switch (variant) {
    case 'pill':
      return '9999px';
    case 'arch-top':
      return '9999px 9999px 0 0';
    case 'arch-bottom':
      return '0 0 9999px 9999px';
    case 'rounded':
      return '2xl';
    case 'square':
      return '0';
    default:
      return '2xl';
  }
};

export function FramedImage({
  src,
  alt,
  variant = 'rounded',
  aspectRatio,
  width = '100%',
  height = 'auto',
  priority = false,
}: FramedImageProps) {
  return (
    <Box
      position="relative"
      width={width}
      height={height}
      aspectRatio={aspectRatio}
      overflow="hidden"
      borderRadius={getBorderRadius(variant)}
    >
      <PlaceholderImage
        src={src}
        alt={alt}
        fill
        priority={priority}
      />
    </Box>
  );
}
