/**
 * Harmony ValueCard Molecule
 * 
 * Simple card for displaying a value/principle.
 */

'use client';

import React from 'react';
import { Box } from '@chakra-ui/react';
import { DisplayHeading, BodyText } from '../atoms';

export interface ValueCardProps {
  title: string;
  description: string;
  align?: 'left' | 'center';
}

export function ValueCard({ title, description, align = 'center' }: ValueCardProps) {
  return (
    <Box textAlign={align}>
      <DisplayHeading as="h3" size="xs" align={align} mb="4">
        {title}
      </DisplayHeading>
      <BodyText size="sm" align={align}>
        {description}
      </BodyText>
    </Box>
  );
}
