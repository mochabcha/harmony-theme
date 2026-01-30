/**
 * Harmony ContactForm Organism
 * 
 * Contact form with configurable fields.
 */

'use client';

import React from 'react';
import { Box, Stack, Grid, GridItem } from '@chakra-ui/react';
import { FormField } from '../molecules';
import { Button, DisplayHeading } from '../atoms';

export interface FormFieldConfig {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'number' | 'date' | 'textarea';
  placeholder?: string;
  required?: boolean;
  rows?: number;
  halfWidth?: boolean;
}

export interface ContactFormProps {
  title: string;
  fields: FormFieldConfig[];
  submitLabel: string;
  onSubmit?: (e: React.FormEvent) => void;
}

export function ContactForm({ title, fields, submitLabel, onSubmit }: ContactFormProps) {
  const halfWidthFields = fields.filter(f => f.halfWidth);
  const fullWidthFields = fields.filter(f => !f.halfWidth);

  return (
    <Box bg="white" p={{ base: '6', md: '10' }} borderRadius="2xl" boxShadow="sm">
      <DisplayHeading as="h3" size="xs" mb="6">
        {title}
      </DisplayHeading>
      <Stack gap="4" as="form" onSubmit={onSubmit}>
        {halfWidthFields.length > 0 && (
          <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap="4">
            {halfWidthFields.map((field) => (
              <GridItem key={field.name}>
                <FormField
                  label={field.label}
                  required={field.required}
                  type={field.type}
                  placeholder={field.placeholder}
                  rows={field.rows}
                  name={field.name}
                />
              </GridItem>
            ))}
          </Grid>
        )}
        {fullWidthFields.map((field) => (
          <FormField
            key={field.name}
            label={field.label}
            required={field.required}
            type={field.type}
            placeholder={field.placeholder}
            rows={field.rows}
            name={field.name}
          />
        ))}
        <Box mt="2">
          <Button type="submit" variant="solid" colorScheme="teal">
            {submitLabel}
          </Button>
        </Box>
      </Stack>
    </Box>
  );
}
