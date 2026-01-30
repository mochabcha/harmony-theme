/**
 * Harmony ContactInfo Atom
 * 
 * Displays contact information with an icon.
 */

'use client';

import React from 'react';
import { Flex, Text } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface ContactInfoProps {
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  children: React.ReactNode;
  variant?: 'light' | 'dark';
  iconSize?: number;
  align?: 'center' | 'start';
}

export function ContactInfo({ 
  icon: Icon, 
  children, 
  variant = 'light',
  iconSize = 18,
  align = 'center'
}: ContactInfoProps) {
  const isLight = variant === 'light';
  
  return (
    <Flex align={align} gap="3">
      <Icon 
        size={iconSize} 
        style={{ marginTop: align === 'start' ? 4 : 0, flexShrink: 0 }} 
      />
      <Text 
        fontSize="sm" 
        color={isLight ? 'whiteAlpha.800' : harmonyColors.warmGray}
      >
        {children}
      </Text>
    </Flex>
  );
}
