/**
 * Harmony Logo Cloud Block
 */

'use client';

import React from 'react';
import { Box, Heading, HStack, Container, Image } from '@chakra-ui/react';
import { harmonyColors } from '../tokens';

interface Logo {
  url?: string;
  alt?: string;
}

interface LogoCloudViewProps {
  title?: string;
  logos?: Logo[];
}

export function LogoCloudView({ title, logos = [] }: LogoCloudViewProps) {
  return (
    <Box as="section" py={12} px={8} bg={harmonyColors.creamDark}>
      <Container maxW="container.xl">
        {title && (
          <Heading
            as="h2"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="xl"
            fontWeight="400"
            color={harmonyColors.warmGray}
            textAlign="center"
            mb={8}
          >
            {title}
          </Heading>
        )}

        <HStack justify="center" gap={12} flexWrap="wrap">
          {logos.map((logo, index) => (
            <Image
              key={index}
              src={logo.url || '/placeholder-logo.png'}
              alt={logo.alt || `Partner logo ${index + 1}`}
              maxH="48px"
              opacity={0.7}
              filter="grayscale(100%)"
              transition="all 0.2s"
              _hover={{ opacity: 1, filter: 'grayscale(0%)' }}
            />
          ))}
        </HStack>
      </Container>
    </Box>
  );
}
