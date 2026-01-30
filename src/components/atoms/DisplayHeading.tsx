/**
 * Harmony DisplayHeading Atom
 * 
 * Large display headings with Playfair Display font.
 */

'use client';

import React from 'react';
import { Heading } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface DisplayHeadingProps {
  children: React.ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  size?: '2xl' | 'xl' | 'lg' | 'md' | 'sm' | 'xs';
  color?: 'dark' | 'light';
  align?: 'left' | 'center' | 'right';
  mb?: string | number;
}

const sizeMap = {
  '2xl': { base: '3rem', md: '3.75rem', lg: '4.5rem' },
  'xl': { base: '2.25rem', md: '3rem', lg: '3.75rem' },
  'lg': { base: '1.875rem', md: '2.25rem', lg: '3rem' },
  'md': { base: '1.5rem', md: '1.875rem', lg: '2.25rem' },
  'sm': { base: '1.25rem', md: '1.5rem', lg: '1.875rem' },
  'xs': { base: '1.125rem', md: '1.25rem', lg: '1.5rem' },
};

export function DisplayHeading({ 
  children, 
  as = 'h2', 
  size = 'lg',
  color = 'dark',
  align = 'left',
  mb,
}: DisplayHeadingProps) {
  return (
    <Heading
      as={as}
      fontFamily="var(--font-display)"
      fontSize={sizeMap[size]}
      fontWeight="400"
      fontStyle="italic"
      color={color === 'dark' ? harmonyColors.charcoal : 'white'}
      lineHeight="1.1"
      textAlign={align}
      mb={mb}
    >
      {children}
    </Heading>
  );
}
