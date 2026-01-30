"use client";

import { Box, Stack } from "@chakra-ui/react";
import { FormField } from "../molecules";
import { Button, DisplayHeading } from "../atoms";
import type { FormFieldConfig } from "./ContactForm";

interface SubsidyCalculatorProps {
  title: string;
  fields: FormFieldConfig[];
  submitLabel: string;
}

export function SubsidyCalculator({ title, fields, submitLabel }: SubsidyCalculatorProps) {
  return (
    <Box bg="white" p={{ base: "6", md: "10" }} borderRadius="card" boxShadow="sm">
      <DisplayHeading as="h3" size="xs" mb="6">
        {title}
      </DisplayHeading>
      <Stack gap="5" as="form">
        {fields.map((field) => (
          <FormField
            key={field.name}
            label={field.label}
            required={field.required}
            type={field.type}
            placeholder={field.placeholder}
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
