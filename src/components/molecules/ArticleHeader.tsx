/**
 * Harmony ArticleHeader Molecule
 * 
 * Header for blog articles with category, title, and metadata.
 */

'use client';

import React from 'react';
import { Box, Text, Heading, Flex } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface ArticleHeaderProps {
  title: string;
  category: string;
  publishedAt: string;
  author?: { name: string };
  readTime?: string;
}

const categoryLabels: Record<string, string> = {
  news: 'News',
  curriculum: 'Curriculum',
  wellbeing: 'Wellbeing',
  community: 'Community',
};

export function ArticleHeader({ title, category, publishedAt, author, readTime }: ArticleHeaderProps) {
  return (
    <Box as="header" maxW="42rem" mx="auto" mb="12" textAlign="center">
      <Text
        fontSize="0.8125rem"
        fontWeight="600"
        textTransform="uppercase"
        letterSpacing="0.02em"
        color={harmonyColors.teal}
        mb="4"
      >
        {categoryLabels[category] || category}
      </Text>
      
      <Heading
        as="h1"
        fontFamily="var(--font-display)"
        fontSize={{ base: '2.25rem', md: '3rem', lg: '3.75rem' }}
        fontStyle="italic"
        fontWeight="400"
        color={harmonyColors.charcoal}
        lineHeight="1.1"
        mb="6"
      >
        {title}
      </Heading>

      <Flex
        justify="center"
        align="center"
        gap="4"
        flexWrap="wrap"
        fontSize="0.9375rem"
        color={harmonyColors.warmGray}
      >
        {author && (
          <>
            <Text>By {author.name}</Text>
            <Text>•</Text>
          </>
        )}
        <Text>{publishedAt}</Text>
        {readTime && (
          <>
            <Text>•</Text>
            <Text>{readTime} read</Text>
          </>
        )}
      </Flex>
    </Box>
  );
}
