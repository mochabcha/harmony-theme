/**
 * Harmony ContactInfoMolecule
 * 
 * Contact info display with icon wrapper (molecule version).
 */

'use client';

import React from 'react';
import { Flex, Box, Text } from '@chakra-ui/react';
import { IconWrapper } from '../atoms';
import { harmonyColors } from '../../tokens';

export interface ContactInfoMoleculeProps {
  icon: React.ReactNode;
  label: string;
  value: string | string[];
}

export function ContactInfoMolecule({ icon, label, value }: ContactInfoMoleculeProps) {
  const displayValue = Array.isArray(value) ? value.join('\n') : value;
  
  return (
    <Flex align="start" gap="4">
      <IconWrapper bg="teal" size="md">
        {icon}
      </IconWrapper>
      <Box>
        <Text fontWeight="600" color={harmonyColors.charcoal} mb="1">
          {label}
        </Text>
        <Text color={harmonyColors.warmGray} whiteSpace="pre-line">
          {displayValue}
        </Text>
      </Box>
    </Flex>
  );
}
