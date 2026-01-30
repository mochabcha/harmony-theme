/**
 * Harmony SectionHeader Molecule
 * 
 * Combines eyebrow, heading, and description for section intros.
 */

'use client';

import React from 'react';
import { VStack } from '@chakra-ui/react';
import { DisplayHeading, Eyebrow, BodyText } from '../atoms';

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center' | 'right';
  titleSize?: '2xl' | 'xl' | 'lg' | 'md' | 'sm' | 'xs';
  titleColor?: 'dark' | 'light';
  maxW?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  titleSize = 'lg',
  titleColor = 'dark',
  maxW = '3xl',
}: SectionHeaderProps) {
  return (
    <VStack 
      gap={4} 
      align={align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start'}
      textAlign={align}
      maxW={maxW}
      mx={align === 'center' ? 'auto' : undefined}
      mb={8}
    >
      {eyebrow && <Eyebrow color={titleColor === 'dark' ? 'accent' : 'light'}>{eyebrow}</Eyebrow>}
      <DisplayHeading as="h2" size={titleSize} color={titleColor} align={align}>
        {title}
      </DisplayHeading>
      {description && (
        <BodyText 
          size="lg" 
          color={titleColor === 'dark' ? 'muted' : 'lightMuted'} 
          align={align}
          lineHeight="relaxed"
        >
          {description}
        </BodyText>
      )}
    </VStack>
  );
}
