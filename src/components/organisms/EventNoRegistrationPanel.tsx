"use client";

import { Box, Text } from "@chakra-ui/react";
import { DisplayHeading } from "../atoms";

interface EventNoRegistrationPanelProps {
  title: string;
  description: string;
}

export function EventNoRegistrationPanel({ title, description }: EventNoRegistrationPanelProps) {
  return (
    <Box bg="harmony.sage" p="6" borderRadius="card">
      <DisplayHeading as="h3" size="xs" color="light" mb="3">
        {title}
      </DisplayHeading>
      <Text fontSize="sm" color="whiteAlpha.900">
        {description}
      </Text>
    </Box>
  );
}
