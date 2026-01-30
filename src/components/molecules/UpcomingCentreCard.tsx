/**
 * Harmony UpcomingCentreCard Molecule
 * 
 * Card for upcoming/coming soon centres.
 */

'use client';

import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import { DisplayHeading, BodyText, Eyebrow } from '../atoms';
import { harmonyColors } from '../../tokens';

export interface UpcomingCentreCardProps {
  name: string;
  location: string;
  status: string;
  description: string;
}

export function UpcomingCentreCard({ name, location, status, description }: UpcomingCentreCardProps) {
  return (
    <Box
      bg="white"
      p={{ base: '6', md: '8' }}
      borderRadius="2xl"
      boxShadow="sm"
      h="full"
      borderLeftWidth="4px"
      borderLeftColor={harmonyColors.teal}
    >
      <Eyebrow color="accent">{status}</Eyebrow>
      <DisplayHeading as="h3" size="xs" mb="2">
        {name}
      </DisplayHeading>
      <Text fontSize="sm" color={harmonyColors.warmGray} mb="3">
        {location}
      </Text>
      <BodyText size="sm">
        {description}
      </BodyText>
    </Box>
  );
}
