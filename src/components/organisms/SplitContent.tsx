/**
 * Harmony SplitContent Organism
 * 
 * Two-column content section with optional image.
 */

'use client';

import React from 'react';
import { Box, Grid, GridItem, Text, Stack, Flex } from '@chakra-ui/react';
import { Section, ImageCard } from '../atoms';
import { SectionHeader } from '../molecules';
import { harmonyColors } from '../../tokens';

export interface SplitContentProps {
  eyebrow?: string;
  title: string;
  description?: string;
  paragraphs?: string[];
  bulletPoints?: string[];
  image?: { src?: string; alt: string };
  imagePosition?: 'left' | 'right';
  bg?: 'cream' | 'sage' | 'white';
  children?: React.ReactNode;
}

export function SplitContent({ 
  eyebrow, 
  title, 
  description,
  paragraphs,
  bulletPoints,
  image,
  imagePosition = 'right',
  bg = 'cream',
  children,
}: SplitContentProps) {
  const color = bg === 'sage' ? 'light' : 'dark';
  const textColor = bg === 'sage' ? 'whiteAlpha.900' : harmonyColors.warmGray;
  
  const contentSection = (
    <GridItem>
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        titleColor={color}
        align="left"
      />
      {paragraphs && paragraphs.length > 0 && (
        <Stack gap="4" mt="6">
          {paragraphs.map((paragraph, index) => (
            <Text key={index} color={textColor} lineHeight="1.7">
              {paragraph}
            </Text>
          ))}
        </Stack>
      )}
      {bulletPoints && bulletPoints.length > 0 && (
        <Stack gap="3" mt="6">
          {bulletPoints.map((point) => (
            <Flex key={point} align="center" gap="3">
              <Box 
                w="2" 
                h="2" 
                borderRadius="full" 
                bg={bg === 'sage' ? 'white' : harmonyColors.teal} 
              />
              <Text color={textColor}>{point}</Text>
            </Flex>
          ))}
        </Stack>
      )}
      {children}
    </GridItem>
  );

  const imageSection = image && (
    <GridItem>
      <Box h={{ base: '300px', md: '400px' }}>
        <ImageCard
          image={{ src: image.src || '', alt: image.alt }}
          variant="rounded"
          aspectRatio="auto"
        />
      </Box>
    </GridItem>
  );

  return (
    <Section bg={bg}>
      <Grid 
        templateColumns={{ base: '1fr', lg: '1fr 1fr' }} 
        gap={{ base: '8', lg: '16' }} 
        alignItems="center"
      >
        {imagePosition === 'left' ? (
          <>
            {imageSection}
            {contentSection}
          </>
        ) : (
          <>
            {contentSection}
            {imageSection}
          </>
        )}
      </Grid>
    </Section>
  );
}
