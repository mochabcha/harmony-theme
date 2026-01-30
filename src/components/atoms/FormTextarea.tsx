/**
 * Harmony FormTextarea Atom
 * 
 * Styled textarea for forms.
 */

'use client';

import React from 'react';
import { Textarea } from '@chakra-ui/react';
import { harmonyColors } from '../../tokens';

export interface FormTextareaProps {
  placeholder?: string;
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
  disabled?: boolean;
  rows?: number;
}

export function FormTextarea(props: FormTextareaProps) {
  return (
    <Textarea
      bg="white"
      borderColor={harmonyColors.lightGray}
      borderRadius="lg"
      _focus={{ 
        borderColor: harmonyColors.teal, 
        boxShadow: `0 0 0 1px ${harmonyColors.teal}` 
      }}
      _placeholder={{ color: harmonyColors.lightGray }}
      {...props}
    />
  );
}
