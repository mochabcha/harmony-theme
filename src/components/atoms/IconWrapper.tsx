/**
 * Harmony IconWrapper Atom
 * 
 * Wrapper for icons with background color.
 */

'use client';

import React from 'react';
import { Box } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface IconWrapperProps {
  children: React.ReactNode;
  bg?: 'teal' | 'sage' | 'cream' | 'white';
  size?: 'sm' | 'md' | 'lg';
}

const bgMap = {
  teal: harmonyColors.teal,
  sage: harmonyColors.sage,
  cream: harmonyColors.creamDark,
  white: 'white',
};

const sizeMap = {
  sm: '2',
  md: '3',
  lg: '4',
};

export function IconWrapper({ children, bg = 'teal', size = 'md' }: IconWrapperProps) {
  return (
    <Box 
      p={sizeMap[size]} 
      bg={bgMap[bg]} 
      borderRadius="lg"
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      {children}
    </Box>
  );
}
