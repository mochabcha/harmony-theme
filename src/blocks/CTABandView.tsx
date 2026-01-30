/**
 * Harmony CTA Band Block
 */

'use client';

import React from 'react';
import { Box, Heading, Text, VStack, HStack, Container } from '@chakra-ui/react';
import { Button } from '../components/atoms';
import { harmonyColors } from '../tokens';

interface CTAProps {
  label: string;
  url: string;
  variant?: 'solid' | 'outline' | 'ghost';
}

interface CTABandViewProps {
  title: string;
  subtitle?: string;
  ctas?: CTAProps[];
  backgroundScheme?: string;
}

export function CTABandView({
  title,
  subtitle,
  ctas = [],
  backgroundScheme = 'brand',
}: CTABandViewProps) {
  const isBrand = backgroundScheme === 'brand';
  
  return (
    <Box
      as="section"
      py={16}
      px={8}
      bg={isBrand ? harmonyColors.sage : harmonyColors.cream}
    >
      <Container maxW="container.lg">
        <VStack gap={6} textAlign="center">
          <Heading
            as="h2"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize={{ base: '2xl', md: '4xl' }}
            fontWeight="400"
            color={isBrand ? harmonyColors.white : harmonyColors.charcoal}
          >
            {title}
          </Heading>
          
          {subtitle && (
            <Text
              fontSize="lg"
              color={isBrand ? 'rgba(255,255,255,0.9)' : harmonyColors.warmGray}
              maxW="xl"
            >
              {subtitle}
            </Text>
          )}
          
          {ctas.length > 0 && (
            <HStack gap={4} flexWrap="wrap" justify="center" pt={4}>
              {ctas.map((cta, index) => (
                <Button
                  key={index}
                  variant={index === 0 ? 'solid' : 'outline'}
                  colorScheme={isBrand ? 'charcoal' : 'teal'}
                  size="lg"
                  onClick={() => window.location.href = cta.url}
                >
                  {cta.label}
                </Button>
              ))}
            </HStack>
          )}
        </VStack>
      </Container>
    </Box>
  );
}
