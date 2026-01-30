"use client";

import { Box, Stack, Text } from "@chakra-ui/react";
import { FormField } from "../molecules";
import { DisplayHeading, Button } from "../atoms";

interface EventRegistrationPanelProps {
  title: string;
  fields: Array<{
    name: string;
    label: string;
    type?: "text" | "email" | "tel";
    placeholder: string;
  }>;
  submitLabel: string;
  deadlineLabel?: string;
  deadline?: string;
}

export function EventRegistrationPanel({
  title,
  fields,
  submitLabel,
  deadlineLabel,
  deadline,
}: EventRegistrationPanelProps) {
  return (
    <Box bg="white" p="6" borderRadius="card" boxShadow="sm">
      <DisplayHeading as="h3" size="xs" mb="4">
        {title}
      </DisplayHeading>
      <Stack gap="4" as="form">
        {fields.map((field) => (
          <FormField
            key={field.name}
            label={field.label}
            type={field.type}
            placeholder={field.placeholder}
          />
        ))}
        <Button type="submit" variant="solid" colorScheme="teal">
          {submitLabel}
        </Button>
      </Stack>
      {deadline && deadlineLabel && (
        <Text fontSize="xs" color="harmony.warmGray" mt="4" textAlign="center">
          {deadlineLabel} {deadline}
        </Text>
      )}
    </Box>
  );
}
