/**
 * Harmony UpdateCard Molecule
 * 
 * Card for displaying news/update items.
 */

'use client';

import React from 'react';
import { Box, Text, Flex } from '@chakra-ui/react';
import Link from 'next/link';
import { harmonyColors } from '../../tokens';

export interface UpdateCardProps {
  publishedAt: string;
  content: string;
  centre?: string;
  image?: { alt: string };
  link?: { href: string; label: string };
}

export function UpdateCard({ publishedAt, content, centre, image, link }: UpdateCardProps) {
  return (
    <Box
      bg="white"
      borderRadius="2xl"
      p="6"
      boxShadow="sm"
      transition="all 0.3s"
      _hover={{ boxShadow: 'md' }}
      h="full"
      display="flex"
      flexDirection="column"
    >
      {image && (
        <Box
          bg={harmonyColors.creamDark}
          borderRadius="lg"
          aspectRatio="16/9"
          mb="4"
          display="flex"
          alignItems="center"
          justifyContent="center"
          overflow="hidden"
        >
          <Text color={harmonyColors.warmGray} fontSize="sm">
            {image.alt}
          </Text>
        </Box>
      )}
      
      <Flex gap="2" mb="3" fontSize="sm" flexWrap="wrap">
        <Text color={harmonyColors.warmGray}>{publishedAt}</Text>
        {centre && (
          <>
            <Text color={harmonyColors.lightGray}>•</Text>
            <Text color={harmonyColors.teal} fontWeight="500">
              {centre}
            </Text>
          </>
        )}
      </Flex>
      
      <Text
        fontSize="sm"
        lineHeight="1.6"
        color={harmonyColors.charcoal}
        mb={link ? '4' : '0'}
        flex="1"
      >
        {content}
      </Text>
      
      {link && (
        <Link href={link.href}>
          <Text
            fontSize="sm"
            color={harmonyColors.teal}
            fontWeight="500"
            _hover={{ textDecoration: 'underline' }}
          >
            {link.label} →
          </Text>
        </Link>
      )}
    </Box>
  );
}
