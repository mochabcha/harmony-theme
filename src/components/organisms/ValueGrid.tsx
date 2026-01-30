/**
 * Harmony ValueGrid Organism
 * 
 * Grid of value/principle cards.
 */

'use client';

import React from 'react';
import { Grid, GridItem } from '@chakra-ui/react';
import { Section } from '../atoms';
import { SectionHeader, ValueCard } from '../molecules';

export interface Value {
  title: string;
  description: string;
}

export interface ValueGridProps {
  eyebrow?: string;
  title?: string;
  values: Value[];
  columns?: 2 | 3 | 4;
  bg?: 'cream' | 'sage' | 'white';
  align?: 'left' | 'center';
}

const columnTemplate = {
  2: { base: '1fr', md: 'repeat(2, 1fr)' },
  3: { base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
  4: { base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
};

export function ValueGrid({ 
  eyebrow, 
  title, 
  values, 
  columns = 4,
  bg = 'cream',
  align = 'center',
}: ValueGridProps) {
  return (
    <Section bg={bg}>
      {title && (
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          align={align}
        />
      )}
      <Grid 
        templateColumns={columnTemplate[columns]} 
        gap="8" 
        mt={title ? '12' : '0'}
      >
        {values.map((value) => (
          <GridItem key={value.title}>
            <ValueCard 
              title={value.title} 
              description={value.description}
              align={align}
            />
          </GridItem>
        ))}
      </Grid>
    </Section>
  );
}
