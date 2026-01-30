/**
 * Harmony Hero Block
 * 
 * Hero section with Harmony's warm, pastoral styling.
 */

'use client';

import React from 'react';
import { Box, Heading, Text, VStack, HStack } from '@chakra-ui/react';
import { Button } from '../components/atoms';
import { harmonyColors } from '../tokens';

interface CTAProps {
  label: string;
  url: string;
  variant?: 'solid' | 'outline' | 'ghost';
  openInNewTab?: boolean;
}

interface HeroViewProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  ctas?: CTAProps[];
  layout?: string;
  media?: any;
  minHeight?: string;
  backgroundScheme?: string;
}

export function HeroView({
  eyebrow,
  title,
  subtitle,
  ctas = [],
  layout = 'centered',
  minHeight = 'md',
}: HeroViewProps) {
  const minHeightMap: Record<string, string> = {
    auto: 'auto',
    sm: '400px',
    md: '600px',
    lg: '800px',
    full: '100vh',
  };

  const isCentered = layout === 'centered';

  return (
    <Box
      as="section"
      minH={minHeightMap[minHeight] || '600px'}
      bg={harmonyColors.cream}
      display="flex"
      alignItems="center"
      justifyContent="center"
      py={16}
      px={8}
    >
      <VStack
        align={isCentered ? 'center' : 'flex-start'}
        textAlign={isCentered ? 'center' : 'left'}
        gap={6}
        maxW="4xl"
      >
        {/* Eyebrow */}
        {eyebrow && (
          <Text
            fontSize="sm"
            fontWeight="600"
            textTransform="uppercase"
            letterSpacing="wider"
            color={harmonyColors.teal}
          >
            {eyebrow}
          </Text>
        )}

        {/* Title - Playfair Display */}
        <Heading
          as="h1"
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize={{ base: '3xl', md: '5xl', lg: '6xl' }}
          fontWeight="400"
          lineHeight="1.1"
          color={harmonyColors.charcoal}
        >
          {title}
        </Heading>

        {/* Subtitle */}
        {subtitle && (
          <Text
            fontSize={{ base: 'lg', md: 'xl' }}
            color={harmonyColors.warmGray}
            maxW="2xl"
            lineHeight="1.7"
          >
            {subtitle}
          </Text>
        )}

        {/* CTAs */}
        {ctas.length > 0 && (
          <HStack gap={4} flexWrap="wrap" justify={isCentered ? 'center' : 'flex-start'}>
            {ctas.map((cta, index) => (
              <Button
                key={index}
                variant={index === 0 ? 'solid' : 'outline'}
                colorScheme="teal"
                size="lg"
                onClick={() => {
                  if (cta.openInNewTab) {
                    window.open(cta.url, '_blank');
                  } else {
                    window.location.href = cta.url;
                  }
                }}
              >
                {cta.label}
              </Button>
            ))}
          </HStack>
        )}
      </VStack>
    </Box>
  );
}
