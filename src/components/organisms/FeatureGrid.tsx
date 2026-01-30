/**
 * Harmony FeatureGrid Organism
 * 
 * Grid of feature cards with optional header.
 */

'use client';

import React from 'react';
import { Grid, GridItem } from '@chakra-ui/react';
import { Section } from '../atoms';
import { SectionHeader, FeatureCard } from '../molecules';

export interface Feature {
  title: string;
  description: string;
}

export interface FeatureGridProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  features: Feature[];
  columns?: 2 | 3 | 4;
  bg?: 'cream' | 'sage' | 'white';
}

const columnTemplate = {
  2: { base: '1fr', md: 'repeat(2, 1fr)' },
  3: { base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
  4: { base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
};

export function FeatureGrid({ 
  eyebrow, 
  title, 
  description,
  features, 
  columns = 3,
  bg = 'cream',
}: FeatureGridProps) {
  return (
    <Section bg={bg}>
      {title && (
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
      )}
      <Grid 
        templateColumns={columnTemplate[columns]} 
        gap="8" 
        mt={title ? '12' : '0'}
      >
        {features.map((feature) => (
          <GridItem key={feature.title}>
            <FeatureCard 
              title={feature.title} 
              description={feature.description}
            />
          </GridItem>
        ))}
      </Grid>
    </Section>
  );
}
