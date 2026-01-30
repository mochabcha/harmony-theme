/**
 * Harmony OvalImageTrio Molecule
 * 
 * Three pill-shaped images in a row.
 */

'use client';

import React from 'react';
import { Box, Flex } from '@chakra-ui/react';
import { PillImage } from '../atoms';

export interface ImageContent {
  src?: string;
  alt: string;
}

export interface OvalImageTrioProps {
  images: [ImageContent, ImageContent, ImageContent];
}

export function OvalImageTrio({ images }: OvalImageTrioProps) {
  return (
    <Flex
      justify="center"
      align="center"
      gap={{ base: '4', md: '6', lg: '8' }}
      flexWrap={{ base: 'wrap', md: 'nowrap' }}
    >
      {images.map((image, index) => (
        <Box
          key={index}
          w={{ base: '280px', md: '300px', lg: '320px' }}
          transition="transform 0.3s ease"
          _hover={{ transform: 'translateY(-8px)' }}
        >
          <PillImage
            src={image.src || ''}
            alt={image.alt}
            variant="arch-top"
            height={{ base: '380px', md: '420px', lg: '460px' }}
            width="100%"
          />
        </Box>
      ))}
    </Flex>
  );
}
