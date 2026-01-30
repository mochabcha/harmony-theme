/**
 * Harmony TopicCard Molecule
 * 
 * Card for displaying a topic with related articles.
 */

'use client';

import React from 'react';
import { Box, Stack, Text } from '@chakra-ui/react';
import { DisplayHeading, BodyText } from '../atoms';
import { harmonyColors } from '../../tokens';

export interface TopicCardProps {
  title: string;
  description: string;
  articles: string[];
}

export function TopicCard({ title, description, articles }: TopicCardProps) {
  return (
    <Box
      bg="white"
      p={{ base: '6', md: '8' }}
      borderRadius="2xl"
      boxShadow="sm"
      h="full"
    >
      <DisplayHeading as="h3" size="xs" mb="2">
        {title}
      </DisplayHeading>
      <BodyText size="sm" mb="4">
        {description}
      </BodyText>
      <Stack gap="2">
        {articles.map((article) => (
          <Text key={article} fontSize="sm" color={harmonyColors.teal}>
            • {article}
          </Text>
        ))}
      </Stack>
    </Box>
  );
}
