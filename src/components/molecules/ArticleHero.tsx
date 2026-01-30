/**
 * Harmony ArticleHero Molecule
 * 
 * Hero image for articles with optional caption.
 */

'use client';

import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface ArticleHeroProps {
  image: { src?: string; alt: string };
  caption?: string;
}

export function ArticleHero({ image, caption }: ArticleHeroProps) {
  return (
    <Box as="figure" maxW="64rem" mx="auto" mb="16">
      <Box
        bg={harmonyColors.creamDark}
        borderRadius="2xl"
        overflow="hidden"
        aspectRatio="21/9"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <Text color={harmonyColors.warmGray} fontSize="sm">{image.alt}</Text>
      </Box>
      {caption && (
        <Text
          as="figcaption"
          mt="3"
          fontSize="0.9375rem"
          color={harmonyColors.warmGray}
          textAlign="center"
          fontStyle="italic"
        >
          {caption}
        </Text>
      )}
    </Box>
  );
}
