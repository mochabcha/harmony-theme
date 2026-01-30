/**
 * Harmony ImageCard Atom
 * 
 * Card with image background and optional overlay.
 */

'use client';

import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface ImageCardProps {
  image: { src: string; alt: string };
  variant?: 'rounded' | 'oval' | 'square';
  aspectRatio?: 'square' | 'portrait' | 'landscape' | 'auto';
  overlay?: boolean;
  children?: React.ReactNode;
}

const variantStyles = {
  rounded: { borderRadius: '2xl' },
  oval: { borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%' },
  square: { borderRadius: 'lg' },
};

const aspectRatioStyles = {
  square: { aspectRatio: '1/1' },
  portrait: { aspectRatio: '3/4' },
  landscape: { aspectRatio: '4/3' },
  auto: {},
};

export function ImageCard({
  image,
  variant = 'rounded',
  aspectRatio = 'auto',
  overlay = false,
  children,
}: ImageCardProps) {
  return (
    <Box
      position="relative"
      overflow="hidden"
      {...variantStyles[variant]}
      {...aspectRatioStyles[aspectRatio]}
      boxShadow="lg"
      transition="transform 0.3s ease, box-shadow 0.3s ease"
      _hover={{
        transform: 'translateY(-4px)',
        boxShadow: 'xl',
      }}
      h="full"
      minH="200px"
    >
      <Box
        position="absolute"
        inset="0"
        bg={harmonyColors.creamDark}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <Text color={harmonyColors.warmGray} fontSize="sm" textAlign="center" px="4">
          {image.alt}
        </Text>
      </Box>
      {overlay && (
        <Box
          position="absolute"
          inset="0"
          bg="blackAlpha.300"
          transition="background 0.3s ease"
          _groupHover={{ bg: 'blackAlpha.400' }}
        />
      )}
      {children && (
        <Box position="absolute" inset="0" p="4">
          {children}
        </Box>
      )}
    </Box>
  );
}
