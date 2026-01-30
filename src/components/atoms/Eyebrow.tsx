/**
 * Harmony Eyebrow Atom
 * 
 * Small uppercase label text, typically above headings.
 */

'use client';

import React from 'react';
import { Text } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface EyebrowProps {
  children: React.ReactNode;
  color?: 'dark' | 'light' | 'accent';
}

const colorMap = {
  dark: harmonyColors.charcoal,
  light: 'whiteAlpha.700',
  accent: harmonyColors.teal,
};

export function Eyebrow({ children, color = 'accent' }: EyebrowProps) {
  return (
    <Text
      fontSize="xs"
      fontWeight="600"
      textTransform="uppercase"
      letterSpacing="0.1em"
      color={colorMap[color]}
      mb="3"
    >
      {children}
    </Text>
  );
}
