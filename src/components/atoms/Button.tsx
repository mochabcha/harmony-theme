/**
 * Harmony Button Atom
 * 
 * Styled button with Harmony's pill shape and color scheme.
 * Uses unified design tokens from harmonyColors.
 */

'use client';

import React from 'react';
import { Button as ChakraButton } from '@chakra-ui/react';
import Link from 'next/link';
import { harmonyColors } from '../../tokens';

export interface ButtonProps {
  variant?: 'solid' | 'outline' | 'ghost';
  colorScheme?: 'teal' | 'sage' | 'charcoal' | 'white';
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
  onClick?: () => void;
  href?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
}

const colorMap = {
  teal: {
    solid: { bg: harmonyColors.accent[500], hoverBg: harmonyColors.accent[600] },
    outline: { borderColor: harmonyColors.accent[500], color: harmonyColors.accent[500], hoverBg: harmonyColors.accent[500] },
    ghost: { color: harmonyColors.accent[500], hoverBg: 'rgba(26, 155, 163, 0.1)' },
  },
  sage: {
    solid: { bg: harmonyColors.brand[400], hoverBg: harmonyColors.brand[500] },
    outline: { borderColor: harmonyColors.brand[400], color: harmonyColors.brand[400], hoverBg: harmonyColors.brand[400] },
    ghost: { color: harmonyColors.brand[400], hoverBg: 'rgba(156, 175, 147, 0.1)' },
  },
  charcoal: {
    solid: { bg: harmonyColors.neutral[800], hoverBg: harmonyColors.neutral[600] },
    outline: { borderColor: harmonyColors.neutral[800], color: harmonyColors.neutral[800], hoverBg: harmonyColors.neutral[800] },
    ghost: { color: harmonyColors.neutral[800], hoverBg: 'rgba(45, 52, 54, 0.1)' },
  },
  white: {
    solid: { bg: harmonyColors.white, hoverBg: harmonyColors.neutral[50] },
    outline: { borderColor: harmonyColors.white, color: harmonyColors.white, hoverBg: harmonyColors.white },
    ghost: { color: harmonyColors.white, hoverBg: 'rgba(255, 255, 255, 0.2)' },
  },
};

const sizeMap = {
  sm: { px: 4, py: 2, fontSize: 'sm' },
  md: { px: 6, py: 3, fontSize: 'sm' },
  lg: { px: 8, py: 4, fontSize: 'md' },
};

export function Button({
  variant = 'solid',
  colorScheme = 'teal',
  size = 'md',
  children,
  href,
  fullWidth = false,
  ...props
}: ButtonProps) {
  const colors = colorMap[colorScheme];
  const sizing = sizeMap[size];
  
  const baseStyles = {
    borderRadius: 'full',
    fontWeight: '500',
    transition: 'all 0.2s',
    cursor: 'pointer',
    w: fullWidth ? '100%' : undefined,
    ...sizing,
  };
  
  const variantStyles = {
    solid: {
      bg: colors.solid.bg,
      color: colorScheme === 'white' ? harmonyColors.brand[500] : 'white',
      _hover: {
        bg: colors.solid.hoverBg,
        transform: 'translateY(-1px)',
      },
    },
    outline: {
      bg: 'transparent',
      borderWidth: '1px',
      borderColor: colors.outline.borderColor,
      color: colors.outline.color,
      _hover: {
        bg: colors.outline.hoverBg,
        color: colorScheme === 'white' ? harmonyColors.brand[500] : 'white',
      },
    },
    ghost: {
      bg: 'transparent',
      color: colors.ghost.color,
      _hover: {
        bg: colors.ghost.hoverBg,
      },
    },
  };

  const buttonElement = (
    <ChakraButton
      {...baseStyles}
      {...variantStyles[variant]}
      {...props}
    >
      {children}
    </ChakraButton>
  );

  if (href) {
    return <Link href={href}>{buttonElement}</Link>;
  }
  
  return buttonElement;
}
