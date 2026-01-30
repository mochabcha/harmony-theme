/**
 * Harmony FeatureCard Molecule
 * 
 * Card displaying a feature with icon, title, and description.
 */

'use client';

import React from 'react';
import { Box, VStack, Text } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface FeatureCardProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  href?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  href,
}: FeatureCardProps) {
  const Component = href ? 'a' : 'div';
  
  return (
    <Box
      as={Component}
      {...(href ? { href } : {})}
      bg={harmonyColors.white}
      borderRadius="2xl"
      p={6}
      transition="all 0.2s"
      _hover={href ? { transform: 'translateY(-4px)', boxShadow: 'lg' } : undefined}
      cursor={href ? 'pointer' : 'default'}
    >
      <VStack align="flex-start" gap={4}>
        {icon && (
          <Box color={harmonyColors.teal} fontSize="2xl">
            {icon}
          </Box>
        )}
        <Text
          fontFamily="var(--font-heading)"
          fontSize="lg"
          fontWeight="500"
          color={harmonyColors.charcoal}
        >
          {title}
        </Text>
        {description && (
          <Text fontSize="sm" color={harmonyColors.warmGray} lineHeight="1.6">
            {description}
          </Text>
        )}
      </VStack>
    </Box>
  );
}
