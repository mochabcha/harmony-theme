/**
 * Harmony TitleMarquee Molecule
 * 
 * Scrolling text marquee effect.
 */

'use client';

import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface TitleMarqueeProps {
  text: string;
  speed?: number;
  direction?: 'left' | 'right';
}

export function TitleMarquee({ 
  text, 
  speed = 30, 
  direction = 'left' 
}: TitleMarqueeProps) {
  const duplicatedText = `${text} • ${text} • ${text} • ${text} • `;
  
  return (
    <Box
      overflow="hidden"
      py="6"
      borderTopWidth="1px"
      borderBottomWidth="1px"
      borderColor={harmonyColors.lightGray}
    >
      <Box
        display="flex"
        whiteSpace="nowrap"
        animation={`marquee ${speed}s linear infinite`}
        css={{
          '@keyframes marquee': {
            '0%': { transform: direction === 'left' ? 'translateX(0)' : 'translateX(-50%)' },
            '100%': { transform: direction === 'left' ? 'translateX(-50%)' : 'translateX(0)' },
          },
        }}
      >
        <Text
          fontFamily="var(--font-display)"
          fontSize={{ base: '2xl', md: '4xl', lg: '5xl' }}
          fontStyle="italic"
          color={harmonyColors.charcoal}
          letterSpacing="-0.02em"
        >
          {duplicatedText}
        </Text>
      </Box>
    </Box>
  );
}
