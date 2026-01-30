/**
 * Harmony ContactLink Atom
 * 
 * Clickable contact link with icon.
 */

'use client';

import React from 'react';
import { Flex, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { harmonyColors } from '../../tokens';

export interface ContactLinkProps {
  icon: React.ComponentType<{ size?: number }>;
  href: string;
  children: React.ReactNode;
  variant?: 'light' | 'dark';
  iconSize?: number;
}

export function ContactLink({ 
  icon: Icon, 
  href, 
  children, 
  variant = 'light',
  iconSize = 18 
}: ContactLinkProps) {
  const isLight = variant === 'light';
  
  return (
    <Link href={href}>
      <Flex align="center" gap="3">
        <Icon size={iconSize} />
        <Text 
          color={isLight ? 'white' : harmonyColors.charcoal}
          _hover={{ color: isLight ? harmonyColors.sage : harmonyColors.teal }} 
          transition="color 0.2s"
        >
          {children}
        </Text>
      </Flex>
    </Link>
  );
}
