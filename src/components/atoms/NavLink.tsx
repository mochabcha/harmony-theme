/**
 * Harmony NavLink Atom
 * 
 * Navigation link with multiple style variants.
 */

'use client';

import React from 'react';
import { Text } from '@chakra-ui/react';
import Link from 'next/link';
import { harmonyColors } from '../../tokens';

export interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'underlined';
  fontSize?: string;
  onClick?: () => void;
}

export function NavLink({ 
  href, 
  children, 
  variant = 'primary',
  fontSize = 'sm',
  onClick 
}: NavLinkProps) {
  const getStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          color: harmonyColors.charcoal,
          fontWeight: '500',
          _hover: { color: harmonyColors.teal },
        };
      case 'secondary':
        return {
          color: 'whiteAlpha.700',
          _hover: { color: harmonyColors.sage },
        };
      case 'underlined':
        return {
          color: harmonyColors.charcoal,
          fontWeight: '500',
          textDecoration: 'underline',
          textUnderlineOffset: '2px',
          _hover: { color: harmonyColors.teal },
        };
      default:
        return {};
    }
  };

  return (
    <Link href={href} onClick={onClick}>
      <Text
        fontSize={fontSize}
        transition="color 0.2s"
        {...getStyles()}
      >
        {children}
      </Text>
    </Link>
  );
}
