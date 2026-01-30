/**
 * Harmony PlaceholderImage Atom
 * 
 * Placeholder for images before they load or when missing.
 */

'use client';

import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface PlaceholderImageProps {
  src?: string;
  alt: string;
  aspectRatio?: string;
  fill?: boolean;
  priority?: boolean;
}

export function PlaceholderImage({ alt, aspectRatio = '4/3', fill }: PlaceholderImageProps) {
  return (
    <Box
      w={fill ? '100%' : 'full'}
      h={fill ? '100%' : 'full'}
      position={fill ? 'absolute' : 'relative'}
      top={fill ? 0 : undefined}
      left={fill ? 0 : undefined}
      right={fill ? 0 : undefined}
      bottom={fill ? 0 : undefined}
      bg={harmonyColors.creamDark}
      borderRadius="2xl"
      display="flex"
      alignItems="center"
      justifyContent="center"
      aspectRatio={!fill ? aspectRatio : undefined}
    >
      <Text color={harmonyColors.warmGray} fontSize="sm" textAlign="center" px="4">
        {alt}
      </Text>
    </Box>
  );
}
