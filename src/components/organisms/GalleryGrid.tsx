/**
 * Harmony GalleryGrid Organism
 * 
 * Grid of gallery images.
 */

'use client';

import React from 'react';
import { Grid, GridItem, Box } from '@chakra-ui/react';
import { ImageCard } from '../atoms';

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface GalleryGridProps {
  images: GalleryImage[];
  columns?: 2 | 3 | 4;
}

export function GalleryGrid({ images, columns = 3 }: GalleryGridProps) {
  const columnTemplate = {
    2: { base: '1fr', md: 'repeat(2, 1fr)' },
    3: { base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
    4: { base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
  };

  return (
    <Grid templateColumns={columnTemplate[columns]} gap="6">
      {images.map((image, index) => (
        <GridItem key={index}>
          <Box h={{ base: '250px', md: '300px' }}>
            <ImageCard
              image={image}
              variant="rounded"
              aspectRatio="auto"
            />
          </Box>
        </GridItem>
      ))}
    </Grid>
  );
}
