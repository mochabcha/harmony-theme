/**
 * Harmony Content Grid Block
 */

'use client';

import React from 'react';
import { Box, Heading, Text, VStack, SimpleGrid, Container, Image, AspectRatio } from '@chakra-ui/react';
import { harmonyColors } from '../tokens';

interface ContentItem {
  title: string;
  description?: string;
  image?: { url?: string };
  href?: string;
}

interface ContentGridViewProps {
  title?: string;
  subtitle?: string;
  items?: ContentItem[];
  columns?: number;
}

export function ContentGridView({ title, subtitle, items = [], columns = 3 }: ContentGridViewProps) {
  return (
    <Box as="section" py={16} px={8} bg={harmonyColors.cream}>
      <Container maxW="container.xl">
        <VStack gap={10}>
          {(title || subtitle) && (
            <VStack gap={4} textAlign="center">
              {title && (
                <Heading
                  as="h2"
                  fontFamily="'Playfair Display', Georgia, serif"
                  fontSize={{ base: '2xl', md: '4xl' }}
                  fontWeight="400"
                  color={harmonyColors.charcoal}
                >
                  {title}
                </Heading>
              )}
              {subtitle && (
                <Text fontSize="lg" color={harmonyColors.warmGray} maxW="xl">
                  {subtitle}
                </Text>
              )}
            </VStack>
          )}

          <SimpleGrid columns={{ base: 1, md: 2, lg: columns }} gap={6} w="100%">
            {items.map((item, index) => (
              <Box
                key={index}
                as={item.href ? 'a' : 'div'}
                {...(item.href ? { href: item.href } : {})}
                bg={harmonyColors.white}
                borderRadius="2xl"
                overflow="hidden"
                boxShadow="sm"
                transition="all 0.2s"
                _hover={item.href ? { transform: 'translateY(-4px)', boxShadow: 'md' } : undefined}
              >
                {item.image?.url && (
                  <AspectRatio ratio={16 / 9}>
                    <Image
                      src={item.image.url}
                      alt={item.title}
                      objectFit="cover"
                    />
                  </AspectRatio>
                )}
                <VStack p={6} align="start" gap={2}>
                  <Heading
                    as="h3"
                    fontSize="xl"
                    fontWeight="600"
                    color={harmonyColors.charcoal}
                  >
                    {item.title}
                  </Heading>
                  {item.description && (
                    <Text fontSize="sm" color={harmonyColors.warmGray} lineHeight="1.6">
                      {item.description}
                    </Text>
                  )}
                </VStack>
              </Box>
            ))}
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>
  );
}
