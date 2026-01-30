/**
 * Harmony CentreCard Molecule
 * 
 * Card for displaying childcare centre information.
 */

'use client';

import React from 'react';
import { Box, Stack, Flex, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { harmonyColors } from '../../tokens';
import { DisplayHeading } from '../atoms';

export interface CentreCardProps {
  name: string;
  slug: string;
  address: string;
  phone: string;
  openingHours: string;
}

export function CentreCard({ name, slug, address, phone, openingHours }: CentreCardProps) {
  return (
    <Link href={`/our-centres/${slug}`}>
      <Box
        bg="white"
        borderRadius="2xl"
        overflow="hidden"
        boxShadow="sm"
        transition="all 0.3s"
        _hover={{ boxShadow: 'lg', transform: 'translateY(-4px)' }}
        h="full"
      >
        <Box h="200px" position="relative" bg={harmonyColors.creamDark}>
          <Box
            position="absolute"
            inset="0"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Text color={harmonyColors.warmGray} fontSize="sm">
              Centre Image
            </Text>
          </Box>
        </Box>
        <Box p="6">
          <DisplayHeading as="h3" size="xs" mb="3">
            {name}
          </DisplayHeading>
          <Stack gap="2">
            <Flex align="center" gap="2">
              <Text fontSize="sm" color={harmonyColors.warmGray}>
                📍 {address}
              </Text>
            </Flex>
            <Flex align="center" gap="2">
              <Text fontSize="sm" color={harmonyColors.warmGray}>
                📞 {phone}
              </Text>
            </Flex>
            <Flex align="center" gap="2">
              <Text fontSize="sm" color={harmonyColors.warmGray}>
                🕐 {openingHours}
              </Text>
            </Flex>
          </Stack>
          <Box mt="4">
            <Text fontSize="sm" color={harmonyColors.teal} fontWeight="500">
              View Centre →
            </Text>
          </Box>
        </Box>
      </Box>
    </Link>
  );
}
