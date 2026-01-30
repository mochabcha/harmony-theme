/**
 * Harmony IconButton Atom
 * 
 * Icon-only button with multiple style variants.
 */

'use client';

import React from 'react';
import { Flex } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface IconButtonProps {
  icon: React.ComponentType<{ size?: number }>;
  href?: string;
  onClick?: () => void;
  variant?: 'solid' | 'outline' | 'ghost';
  colorScheme?: 'teal' | 'sage' | 'charcoal';
  size?: 'sm' | 'md' | 'lg';
  ariaLabel: string;
}

const sizes = {
  sm: { box: '8', icon: 14 },
  md: { box: '10', icon: 18 },
  lg: { box: '12', icon: 22 },
};

const colorMap = {
  teal: harmonyColors.accent[500],
  sage: harmonyColors.brand[400],
  charcoal: harmonyColors.neutral[800],
};

export function IconButton({ 
  icon: Icon, 
  href,
  onClick,
  variant = 'solid',
  colorScheme = 'teal',
  size = 'md',
  ariaLabel
}: IconButtonProps) {
  const currentSize = sizes[size];
  const color = colorMap[colorScheme];

  const getStyles = () => {
    const baseStyles = {
      w: currentSize.box,
      h: currentSize.box,
      borderRadius: 'full',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s',
      cursor: 'pointer',
    };

    if (variant === 'solid') {
      return {
        ...baseStyles,
        bg: color,
        color: 'white',
        _hover: { transform: 'scale(1.1)' },
      };
    }

    if (variant === 'outline') {
      return {
        ...baseStyles,
        border: '1px solid',
        borderColor: color,
        color: color,
        _hover: { bg: 'blackAlpha.50' },
      };
    }

    return {
      ...baseStyles,
      color: color,
      _hover: { bg: 'blackAlpha.50' },
    };
  };

  const Component = href ? 'a' : 'button';

  return (
    <Flex
      as={Component}
      onClick={onClick}
      aria-label={ariaLabel}
      {...getStyles()}
      {...(href ? { href } : {})}
    >
      <Icon size={currentSize.icon} />
    </Flex>
  );
}
