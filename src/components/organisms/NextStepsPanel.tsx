"use client";

import { Box, Stack, Text } from "@chakra-ui/react";
import { DisplayHeading, Button } from "../atoms";

interface NextStepsPanelProps {
  stepsTitle: string;
  steps: string[];
  helpTitle: string;
  helpDescription: string;
  helpCta: {
    label: string;
    href: string;
  };
}

export function NextStepsPanel({ stepsTitle, steps, helpTitle, helpDescription, helpCta }: NextStepsPanelProps) {
  return (
    <Stack gap="6" position="sticky" top="120px">
      <Box bg="harmony.sage" p="6" borderRadius="card">
        <DisplayHeading as="h3" size="xs" color="light" mb="4">
          {stepsTitle}
        </DisplayHeading>
        <Stack gap="3">
          {steps.map((step, index) => (
            <Text key={index} color="whiteAlpha.900" fontSize="sm">
              {index + 1}. {step}
            </Text>
          ))}
        </Stack>
      </Box>
      <Box bg="white" p="6" borderRadius="card" boxShadow="sm">
        <Text fontFamily="body" fontSize="md" fontWeight="600" color="harmony.charcoal" mb="3">
          {helpTitle}
        </Text>
        <Text fontSize="sm" color="harmony.warmGray" mb="4">
          {helpDescription}
        </Text>
        <Button href={helpCta.href} variant="outline" colorScheme="teal" size="sm">
          {helpCta.label}
        </Button>
      </Box>
    </Stack>
  );
}
