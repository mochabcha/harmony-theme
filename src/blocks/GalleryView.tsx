/**
 * Harmony Gallery Block
 */

'use client';

import React from 'react';
import { Box, Heading, SimpleGrid, Container, AspectRatio, Image } from '@chakra-ui/react';
import { harmonyColors } from '../tokens';

interface GalleryViewProps {
  title?: string;
  images?: Array<{ url?: string; alt?: string }>;
  columns?: number;
}

export function GalleryView({ title, images = [], columns = 3 }: GalleryViewProps) {
  return (
    <Box as="section" py={16} px={8} bg={harmonyColors.cream}>
      <Container maxW="container.xl">
        {title && (
          <Heading
            as="h2"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize={{ base: '2xl', md: '4xl' }}
            fontWeight="400"
            color={harmonyColors.charcoal}
            textAlign="center"
            mb={10}
          >
            {title}
          </Heading>
        )}

        <SimpleGrid columns={{ base: 1, md: 2, lg: columns }} gap={6}>
          {images.map((image, index) => (
            <AspectRatio key={index} ratio={4 / 3}>
              <Image
                src={image.url || '/placeholder.jpg'}
                alt={image.alt || `Gallery image ${index + 1}`}
                objectFit="cover"
                borderRadius="2xl"
              />
            </AspectRatio>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
