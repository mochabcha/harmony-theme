/**
 * Harmony ArticleBlocks Molecules
 * 
 * Content blocks for article/blog layouts.
 */

'use client';

import React from 'react';
import { Box, Text, Grid, GridItem } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface ListBlockProps {
  items: string[];
  ordered?: boolean;
}

export function ListBlock({ items, ordered }: ListBlockProps) {
  return (
    <Box
      as={ordered ? 'ol' : 'ul'}
      maxW="42rem"
      mx="auto"
      mb="6"
      pl={ordered ? '6' : '5'}
      css={{
        '& li': {
          fontSize: '1.0625rem',
          lineHeight: '1.75',
          letterSpacing: '-0.01em',
          color: harmonyColors.charcoal,
          marginBottom: '0.75rem',
        },
        '& li::marker': {
          color: harmonyColors.sage,
          fontWeight: '600',
        },
      }}
    >
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </Box>
  );
}

export interface TwoColumnBlockProps {
  leftContent: string;
  rightContent: string;
}

export function TwoColumnBlock({ leftContent, rightContent }: TwoColumnBlockProps) {
  return (
    <Grid
      templateColumns={{ base: '1fr', md: '1fr 1fr' }}
      gap="8"
      maxW="48rem"
      mx="auto"
      my="12"
    >
      <GridItem>
        <Text
          fontSize="1.0625rem"
          lineHeight="1.75"
          letterSpacing="-0.01em"
          color={harmonyColors.charcoal}
        >
          {leftContent}
        </Text>
      </GridItem>
      <GridItem>
        <Text
          fontSize="1.0625rem"
          lineHeight="1.75"
          letterSpacing="-0.01em"
          color={harmonyColors.charcoal}
        >
          {rightContent}
        </Text>
      </GridItem>
    </Grid>
  );
}

export interface ImageGridBlockProps {
  images: { src: string; alt: string }[];
  layout: 'golden-2' | 'golden-3' | 'wide-feature';
}

export function ImageGridBlock({ images, layout }: ImageGridBlockProps) {
  if (layout === 'wide-feature') {
    return (
      <Box maxW="64rem" mx="auto" my="12">
        <Box
          bg={harmonyColors.creamDark}
          borderRadius="2xl"
          overflow="hidden"
          aspectRatio="21/9"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Text color={harmonyColors.warmGray} fontSize="sm">
            {images[0]?.alt || 'Wide feature image'}
          </Text>
        </Box>
      </Box>
    );
  }

  if (layout === 'golden-2') {
    return (
      <Grid
        templateColumns={{ base: '1fr', md: '1.618fr 1fr' }}
        gap="4"
        maxW="64rem"
        mx="auto"
        my="12"
      >
        <GridItem>
          <Box
            bg={harmonyColors.creamDark}
            borderRadius="lg"
            overflow="hidden"
            aspectRatio="4/3"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Text color={harmonyColors.warmGray} fontSize="sm">
              {images[0]?.alt || 'Image 1'}
            </Text>
          </Box>
        </GridItem>
        <GridItem>
          <Box
            bg={harmonyColors.creamDark}
            borderRadius="lg"
            overflow="hidden"
            aspectRatio="4/3"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Text color={harmonyColors.warmGray} fontSize="sm">
              {images[1]?.alt || 'Image 2'}
            </Text>
          </Box>
        </GridItem>
      </Grid>
    );
  }

  if (layout === 'golden-3') {
    return (
      <Grid
        templateColumns={{ base: '1fr', md: '1fr 1.618fr' }}
        templateRows={{ base: 'auto', md: 'repeat(2, 1fr)' }}
        gap="4"
        maxW="64rem"
        mx="auto"
        my="12"
      >
        <GridItem rowSpan={{ base: 1, md: 2 }}>
          <Box
            bg={harmonyColors.creamDark}
            borderRadius="lg"
            overflow="hidden"
            h="full"
            minH="300px"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Text color={harmonyColors.warmGray} fontSize="sm">
              {images[0]?.alt || 'Image 1'}
            </Text>
          </Box>
        </GridItem>
        <GridItem>
          <Box
            bg={harmonyColors.creamDark}
            borderRadius="lg"
            overflow="hidden"
            h="full"
            minH="145px"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Text color={harmonyColors.warmGray} fontSize="sm">
              {images[1]?.alt || 'Image 2'}
            </Text>
          </Box>
        </GridItem>
        <GridItem>
          <Box
            bg={harmonyColors.creamDark}
            borderRadius="lg"
            overflow="hidden"
            h="full"
            minH="145px"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Text color={harmonyColors.warmGray} fontSize="sm">
              {images[2]?.alt || 'Image 3'}
            </Text>
          </Box>
        </GridItem>
      </Grid>
    );
  }

  return null;
}
