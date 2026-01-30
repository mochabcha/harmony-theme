/**
 * Harmony EventCard Molecule
 * 
 * Card for displaying event information with date badge.
 */

'use client';

import React from 'react';
import { Box, Text, Heading, Flex } from '@chakra-ui/react';
import Link from 'next/link';
import { harmonyColors } from '../../tokens';

export interface EventCardProps {
  title: string;
  slug: string;
  date: string;
  time: string;
  location: string;
  category: string;
  poster?: { alt: string };
}

const categoryLabels: Record<string, string> = {
  workshop: 'Workshop',
  'open-day': 'Open Day',
  celebration: 'Celebration',
  community: 'Community',
  'parent-session': 'Parent Session',
};

export function EventCard({ title, slug, date, time, location, category, poster }: EventCardProps) {
  const parseDate = (dateStr: string) => {
    if (dateStr.includes('Every')) return null;
    try {
      return new Date(dateStr);
    } catch {
      return null;
    }
  };

  const parsedDate = parseDate(date);
  const month = parsedDate ? parsedDate.toLocaleDateString('en-US', { month: 'short' }).toUpperCase() : '';
  const day = parsedDate ? parsedDate.getDate() : '';

  return (
    <Link href={`/events/${slug}`}>
      <Box
        position="relative"
        borderRadius="2xl"
        overflow="hidden"
        bg="white"
        boxShadow="sm"
        transition="all 0.3s"
        _hover={{ transform: 'translateY(-4px)', boxShadow: 'lg' }}
        h="full"
      >
        <Box
          position="relative"
          bg={harmonyColors.creamDark}
          aspectRatio="4/3"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Text color={harmonyColors.warmGray} fontSize="sm">
            {poster?.alt || title}
          </Text>
          
          {parsedDate && (
            <Box
              position="absolute"
              top="4"
              left="4"
              bg="white"
              borderRadius="lg"
              p="3"
              textAlign="center"
              boxShadow="md"
              minW="60px"
            >
              <Text
                fontSize="xs"
                fontWeight="700"
                color={harmonyColors.teal}
                letterSpacing="0.05em"
                mb="1"
              >
                {month}
              </Text>
              <Text
                fontSize="2xl"
                fontWeight="700"
                color={harmonyColors.charcoal}
                lineHeight="1"
              >
                {day}
              </Text>
            </Box>
          )}

          <Box
            position="absolute"
            bottom="4"
            left="4"
            bg={harmonyColors.charcoal}
            color="white"
            px="3"
            py="1"
            borderRadius="full"
            fontSize="xs"
            fontWeight="600"
            textTransform="uppercase"
            letterSpacing="0.05em"
          >
            {categoryLabels[category] || category}
          </Box>
        </Box>

        <Box p="5">
          <Heading
            fontFamily="var(--font-display)"
            fontSize="lg"
            fontStyle="italic"
            fontWeight="400"
            color={harmonyColors.charcoal}
            mb="2"
            lineClamp={2}
          >
            {title}
          </Heading>
          <Flex gap="2" fontSize="sm" color={harmonyColors.warmGray} flexWrap="wrap">
            <Text>{time}</Text>
            <Text>•</Text>
            <Text>{location}</Text>
          </Flex>
        </Box>
      </Box>
    </Link>
  );
}
