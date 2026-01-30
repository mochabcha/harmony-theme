/**
 * Harmony FormInput Atom
 * 
 * Styled text input for forms.
 */

'use client';

import React from 'react';
import { Input } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface FormInputProps {
  size?: 'sm' | 'md' | 'lg';
  placeholder?: string;
  type?: string;
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
}

const sizeStyles = {
  sm: { py: '2', fontSize: 'sm' },
  md: { py: '3', fontSize: 'md' },
  lg: { py: '4', fontSize: 'md' },
};

export function FormInput({ size = 'md', ...props }: FormInputProps) {
  return (
    <Input
      bg="white"
      borderColor={harmonyColors.lightGray}
      borderRadius="lg"
      _focus={{ 
        borderColor: harmonyColors.teal, 
        boxShadow: `0 0 0 1px ${harmonyColors.teal}` 
      }}
      _placeholder={{ color: harmonyColors.lightGray }}
      {...sizeStyles[size]}
      {...props}
    />
  );
}
