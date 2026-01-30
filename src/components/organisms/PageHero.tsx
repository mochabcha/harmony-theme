/**
 * Harmony PageHero Organism
 * 
 * Hero section for pages with optional split layout.
 */

'use client';

import React from 'react';
import { Box, Grid, GridItem } from '@chakra-ui/react';
import { Section, DisplayHeading, BodyText, Button, ImageCard } from '../atoms';

export interface HeroContent {
  title: string;
  description?: string;
  image?: { src?: string; alt: string };
  primaryCta?: { label: string; href: string };
}

export interface PageHeroProps {
  content: HeroContent;
  align?: 'left' | 'center';
  layout?: 'centered' | 'split';
  bg?: 'cream' | 'sage' | 'white';
}

export function PageHero({ 
  content, 
  align = 'center',
  layout = 'centered',
  bg = 'cream'
}: PageHeroProps) {
  if (layout === 'split' && content.image) {
    return (
      <Section bg={bg} py="8">
        <Grid 
          templateColumns={{ base: '1fr', lg: '1fr 1fr' }} 
          gap={{ base: '8', lg: '16' }} 
          alignItems="center"
        >
          <GridItem>
            <DisplayHeading as="h1" size="xl" mb="6">
              {content.title}
            </DisplayHeading>
            {content.description && (
              <BodyText size="lg">
                {content.description}
              </BodyText>
            )}
            {content.primaryCta && (
              <Box mt="8">
                <Button href={content.primaryCta.href} variant="solid" colorScheme="teal">
                  {content.primaryCta.label}
                </Button>
              </Box>
            )}
          </GridItem>
          <GridItem>
            <Box h={{ base: '300px', md: '450px' }}>
              <ImageCard
                image={{ src: content.image.src || '', alt: content.image.alt }}
                variant="rounded"
                aspectRatio="auto"
              />
            </Box>
          </GridItem>
        </Grid>
      </Section>
    );
  }

  return (
    <Section bg={bg} py="8">
      <Box 
        textAlign={align} 
        maxW={align === 'center' ? '3xl' : 'none'} 
        mx={align === 'center' ? 'auto' : 0}
      >
        <DisplayHeading as="h1" size="xl" align={align} mb="6">
          {content.title}
        </DisplayHeading>
        {content.description && (
          <BodyText size="lg" align={align}>
            {content.description}
          </BodyText>
        )}
        {content.primaryCta && (
          <Box mt="8">
            <Button href={content.primaryCta.href} variant="solid" colorScheme="teal">
              {content.primaryCta.label}
            </Button>
          </Box>
        )}
      </Box>
    </Section>
  );
}
