/**
 * Harmony EventMeta Molecule
 * 
 * Displays event date, time, and location with icons.
 */

'use client';

import React from 'react';
import { Stack, Flex, Text } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface EventMetaProps {
  date: string;
  time: string;
  endTime?: string;
  location: string;
  size?: 'sm' | 'md';
  color?: 'dark' | 'light';
}

export function EventMeta({ 
  date, 
  time, 
  endTime, 
  location,
  size = 'sm',
  color = 'dark',
}: EventMetaProps) {
  const textColor = color === 'dark' ? harmonyColors.warmGray : 'whiteAlpha.900';

  return (
    <Stack gap="2">
      <Flex align="center" gap="2">
        <Text>📅</Text>
        <Text fontSize={size} color={textColor}>
          {date}
        </Text>
      </Flex>
      <Flex align="center" gap="2">
        <Text>🕐</Text>
        <Text fontSize={size} color={textColor}>
          {time}{endTime && ` - ${endTime}`}
        </Text>
      </Flex>
      <Flex align="center" gap="2">
        <Text>📍</Text>
        <Text fontSize={size} color={textColor}>
          {location}
        </Text>
      </Flex>
    </Stack>
  );
}
