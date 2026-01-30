"use client";

import { Box, Stack, Grid, GridItem } from "@chakra-ui/react";
import { FormField } from "../molecules";
import { Button } from "../atoms";
import type { FormFieldConfig } from "./ContactForm";

interface TourFormProps {
  fields: FormFieldConfig[];
  submitLabel: string;
}

export function TourForm({ fields, submitLabel }: TourFormProps) {
  const halfWidthFields = fields.filter(f => f.halfWidth);
  const fullWidthFields = fields.filter(f => !f.halfWidth);

  return (
    <Stack gap="4" as="form">
      {halfWidthFields.length > 0 && (
        <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap="4">
          {halfWidthFields.map((field) => (
            <GridItem key={field.name}>
              <FormField
                label={field.label}
                required={field.required}
                type={field.type}
                placeholder={field.placeholder}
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
        />
      ))}
      <Box mt="4">
        <Button type="submit" variant="solid" colorScheme="teal">
          {submitLabel}
        </Button>
      </Box>
    </Stack>
  );
}
