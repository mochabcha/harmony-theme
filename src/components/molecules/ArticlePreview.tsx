/**
 * Harmony ArticlePreview Molecule
 * 
 * Preview card for article links.
 */

'use client';

import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import Link from 'next/link';

export interface ArticlePreviewProps {
  title: string;
  category: string;
  href: string;
  variant?: 'light' | 'dark';
}

export function ArticlePreview({ title, category, href, variant = 'light' }: ArticlePreviewProps) {
  const bgColor = variant === 'light' ? 'whiteAlpha.100' : 'white';
  const hoverBg = variant === 'light' ? 'whiteAlpha.200' : 'gray.50';
  const categoryColor = variant === 'light' ? 'whiteAlpha.700' : 'var(--accent-500)';
  const titleColor = variant === 'light' ? 'white' : 'var(--text-color)';

  return (
    <Link href={href}>
      <Box
        bg={bgColor}
        p="6"
        borderRadius="lg"
        transition="all 0.3s"
        _hover={{ bg: hoverBg }}
      >
        <Text fontSize="xs" color={categoryColor} textTransform="uppercase" mb="2">
          {category}
        </Text>
        <Text color={titleColor} fontWeight="500">
          {title}
        </Text>
      </Box>
    </Link>
  );
}
