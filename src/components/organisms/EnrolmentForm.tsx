"use client";

import { Box, Stack, Grid, GridItem } from "@chakra-ui/react";
import { FormField } from "../molecules";
import { Button, DisplayHeading } from "../atoms";
import type { FormFieldConfig } from "./ContactForm";

interface EnrolmentFormProps {
  title: string;
  fields: FormFieldConfig[];
  submitLabel: string;
}

export function EnrolmentForm({ title, fields, submitLabel }: EnrolmentFormProps) {
  const halfWidthFields = fields.filter(f => f.halfWidth);
  const fullWidthFields = fields.filter(f => !f.halfWidth);

  return (
    <Box bg="white" p={{ base: "6", md: "10" }} borderRadius="card" boxShadow="sm">
      <DisplayHeading as="h3" size="xs" mb="6">
        {title}
      </DisplayHeading>
      <Stack gap="5" as="form">
        {halfWidthFields.length > 0 && (
          <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap="4">
            {halfWidthFields.map((field) => (
              <GridItem key={field.name}>
                <FormField
                  label={field.label}
                  required={field.required}
                  type={field.type}
                  placeholder={field.placeholder}
                  rows={field.rows}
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
