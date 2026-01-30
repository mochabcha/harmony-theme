/**
 * Harmony TwoColumnSection Organism
 * 
 * Two-column layout section.
 */

'use client';

import React from 'react';
import { Grid, GridItem } from '@chakra-ui/react';
import { Section } from '../atoms';

export interface TwoColumnSectionProps {
  leftColumn: React.ReactNode;
  rightColumn: React.ReactNode;
  bg?: 'cream' | 'sage' | 'white' | 'charcoal';
  gap?: string | number;
  ratio?: '1:1' | '2:1' | '1:2';
}

export function TwoColumnSection({
  leftColumn,
  rightColumn,
  bg = 'cream',
  gap = '12',
  ratio = '2:1',
}: TwoColumnSectionProps) {
  const ratioMap = {
    '1:1': { base: '1fr', lg: '1fr 1fr' },
    '2:1': { base: '1fr', lg: '2fr 1fr' },
    '1:2': { base: '1fr', lg: '1fr 2fr' },
  };

  return (
    <Section bg={bg}>
      <Grid templateColumns={ratioMap[ratio]} gap={gap}>
        <GridItem>{leftColumn}</GridItem>
        <GridItem>{rightColumn}</GridItem>
      </Grid>
    </Section>
  );
}
