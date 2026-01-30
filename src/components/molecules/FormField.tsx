/**
 * Harmony FormField Molecule
 * 
 * Form field with label and input/textarea.
 */

'use client';

import React from 'react';
import { Box, Text } from '@chakra-ui/react';
import { FormInput, FormTextarea } from '../atoms';
import { harmonyColors } from '../../tokens';

export interface FormFieldProps {
  label: string;
  required?: boolean;
  type?: 'text' | 'email' | 'tel' | 'number' | 'date' | 'textarea';
  placeholder?: string;
  rows?: number;
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export function FormField({ 
  label, 
  required = false, 
  type = 'text',
  placeholder,
  rows = 4,
  name,
  value,
  onChange,
}: FormFieldProps) {
  return (
    <Box>
      <Text fontSize="sm" fontWeight="500" color={harmonyColors.charcoal} mb="2">
        {label}{required && ' *'}
      </Text>
      {type === 'textarea' ? (
        <FormTextarea 
          placeholder={placeholder} 
          rows={rows} 
          name={name}
          value={value}
          onChange={onChange as any}
        />
      ) : (
        <FormInput 
          type={type} 
          placeholder={placeholder} 
          name={name}
          value={value}
          onChange={onChange as any}
        />
      )}
    </Box>
  );
}
