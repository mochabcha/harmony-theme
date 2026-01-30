/**
 * Harmony Section Atom
 * 
 * Semantic section wrapper with consistent spacing.
 */

'use client';

import React from 'react';
import { Box } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface SectionProps {
  children: React.ReactNode;
  bg?: 'cream' | 'white' | 'sage' | 'charcoal';
  py?: string | number | { base?: string | number; md?: string | number; lg?: string | number };
  px?: string | number | { base?: string | number; md?: string | number; lg?: string | number };
  id?: string;
}

const bgMap = {
  cream: harmonyColors.cream,
  white: harmonyColors.white,
  sage: harmonyColors.sage,
  charcoal: harmonyColors.charcoal,
};

export function Section({ 
  children, 
  bg = 'cream',
  py = { base: '12', md: '16', lg: '24' },
  px,
  id,
}: SectionProps) {
  return (
    <Box
      as="section"
      bg={bgMap[bg]}
      py={py}
      px={px}
      id={id}
    >
      {children}
    </Box>
  );
}
