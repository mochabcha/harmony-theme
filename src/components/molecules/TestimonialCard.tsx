/**
 * Harmony TestimonialCard Molecule
 * 
 * Card displaying a testimonial quote with author info.
 */

'use client';

import React from 'react';
import { Box, VStack, HStack, Text, Image } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface TestimonialCardProps {
  quote: string;
  author: string;
  role?: string;
  avatar?: string;
  rating?: number;
}

export function TestimonialCard({
  quote,
  author,
  role,
  avatar,
  rating,
}: TestimonialCardProps) {
  return (
    <Box
      bg={harmonyColors.white}
      borderRadius="2xl"
      p={8}
      boxShadow="sm"
    >
      <VStack align="flex-start" gap={6}>
        {rating && (
          <HStack gap={1}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Text key={i} color={i < rating ? harmonyColors.gold : harmonyColors.lightGray}>
                ★
              </Text>
            ))}
          </HStack>
        )}
        
        <Text
          fontFamily="var(--font-heading)"
          fontSize="lg"
          fontStyle="italic"
          color={harmonyColors.charcoal}
          lineHeight="1.7"
        >
          "{quote}"
        </Text>
        
        <HStack gap={4}>
          {avatar && (
            <Image
              src={avatar}
              alt={author}
              w="12"
              h="12"
              borderRadius="full"
              objectFit="cover"
            />
          )}
          <VStack align="flex-start" gap={0}>
            <Text fontWeight="600" color={harmonyColors.charcoal}>
              {author}
            </Text>
            {role && (
              <Text fontSize="sm" color={harmonyColors.warmGray}>
                {role}
              </Text>
            )}
          </VStack>
        </HStack>
      </VStack>
    </Box>
  );
}
