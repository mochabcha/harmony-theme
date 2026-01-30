/**
 * Harmony EventsList Organism
 * 
 * List of events with metadata.
 */

'use client';

import React from 'react';
import { Stack, Box, Grid, GridItem, Flex, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { DisplayHeading } from '../atoms';
import { harmonyColors } from '../../tokens';

export interface EventListItem {
  slug: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
}

export interface EventsListProps {
  events: EventListItem[];
  categoryLabels?: Record<string, string>;
}

export function EventsList({ events, categoryLabels = {} }: EventsListProps) {
  return (
    <Stack gap="4">
      {events.map((event) => (
        <Link key={event.slug} href={`/events/${event.slug}`}>
          <Box
            bg="white"
            p="6"
            borderRadius="2xl"
            boxShadow="sm"
            transition="all 0.2s"
            _hover={{ boxShadow: 'md' }}
          >
            <Grid templateColumns={{ base: '1fr', md: 'auto 1fr auto' }} gap="6" alignItems="center">
              <GridItem>
                <Box
                  bg={harmonyColors.creamDark}
                  p="4"
                  borderRadius="lg"
                  textAlign="center"
                  minW="80px"
                >
                  <Text fontSize="xs" color={harmonyColors.teal} fontWeight="600" textTransform="uppercase">
                    {categoryLabels[event.category] || event.category}
                  </Text>
                </Box>
              </GridItem>
              <GridItem>
                <DisplayHeading as="h3" size="xs" mb="2">
                  {event.title}
                </DisplayHeading>
                <Flex gap="4" flexWrap="wrap" fontSize="sm" color={harmonyColors.warmGray}>
                  <Flex align="center" gap="1">
                    <Text>📅 {event.date}</Text>
                  </Flex>
                  <Flex align="center" gap="1">
                    <Text>🕐 {event.time}</Text>
                  </Flex>
                  <Flex align="center" gap="1">
                    <Text>📍 {event.location}</Text>
                  </Flex>
                </Flex>
              </GridItem>
              <GridItem display={{ base: 'none', md: 'block' }}>
                <Text fontSize="sm" color={harmonyColors.teal} fontWeight="500">
                  View →
                </Text>
              </GridItem>
            </Grid>
          </Box>
        </Link>
      ))}
    </Stack>
  );
}
