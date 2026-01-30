/**
 * Harmony Logo Atom
 * 
 * Brand logo with multiple variants.
 */

'use client';

import React from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { harmonyColors } from '../../tokens';

export interface LogoProps {
  variant?: 'default' | 'circle' | 'text-only';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
}

const sizes = {
  sm: { circle: '80px', fontSize: 'lg', subFontSize: '5px' },
  md: { circle: '120px', fontSize: '2xl', subFontSize: '8px' },
  lg: { circle: '160px', fontSize: '3xl', subFontSize: '10px' },
};

export function Logo({ variant = 'text-only', size = 'md', href = '/' }: LogoProps) {
  const currentSize = sizes[size];

  if (variant === 'circle') {
    return (
      <Link href={href}>
        <Flex
          w={currentSize.circle}
          h={currentSize.circle}
          borderRadius="full"
          bg={harmonyColors.accent[500]}
          align="center"
          justify="center"
          _hover={{ transform: 'scale(1.03)' }}
          transition="transform 0.2s"
        >
          <Box textAlign="center">
            <Text
              fontFamily="var(--font-display)"
              fontSize={currentSize.fontSize}
              fontWeight="600"
              color="white"
              lineHeight="1.1"
            >
              harmony
            </Text>
            <Text
              fontSize={currentSize.subFontSize}
              color="whiteAlpha.900"
              fontWeight="500"
              textTransform="uppercase"
              letterSpacing="0.1em"
            >
              Early Education
            </Text>
          </Box>
        </Flex>
      </Link>
    );
  }

  return (
    <Link href={href}>
      <Text 
        fontFamily="var(--font-display)" 
        fontSize="xl" 
        fontWeight="500" 
        color={harmonyColors.charcoal}
        _hover={{ color: harmonyColors.teal }}
        transition="color 0.2s"
      >
        Harmony
      </Text>
    </Link>
  );
}
