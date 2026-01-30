/**
 * Harmony BodyText Atom
 * 
 * Body text with semantic size and color variants.
 */

'use client';

import React from 'react';
import { Text } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface BodyTextProps {
  children: React.ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  color?: 'dark' | 'muted' | 'light' | 'lightMuted';
  align?: 'left' | 'center' | 'right';
  lineHeight?: 'normal' | 'relaxed' | 'loose';
  fontWeight?: 'normal' | 'medium' | 'semibold';
  mb?: string | number;
}

const colorMap = {
  dark: harmonyColors.charcoal,
  muted: harmonyColors.warmGray,
  light: 'white',
  lightMuted: 'whiteAlpha.800',
};

const lineHeightMap = {
  normal: '1.5',
  relaxed: '1.7',
  loose: '1.8',
};

const fontWeightMap = {
  normal: '400',
  medium: '500',
  semibold: '600',
};

export function BodyText({ 
  children, 
  size = 'md',
  color = 'muted',
  align = 'left',
  lineHeight = 'relaxed',
  fontWeight = 'normal',
  mb,
}: BodyTextProps) {
  return (
    <Text
      fontSize={size}
      color={colorMap[color]}
      textAlign={align}
      lineHeight={lineHeightMap[lineHeight]}
      fontWeight={fontWeightMap[fontWeight]}
      mb={mb}
    >
      {children}
    </Text>
  );
}
