"use client";

import { Box, Stack, Text } from "@chakra-ui/react";
import { DisplayHeading } from "../atoms";

interface SafetyMeasuresPanelProps {
  title: string;
  measures: string[];
}

export function SafetyMeasuresPanel({ title, measures }: SafetyMeasuresPanelProps) {
  return (
    <Box bg="white" p="6" borderRadius="card" boxShadow="sm">
      <DisplayHeading as="h3" size="xs" mb="4">
        {title}
      </DisplayHeading>
      <Stack gap="3">
        {measures.map((item, index) => (
          <Text key={index} fontSize="sm" color="harmony.warmGray">
            • {item}
          </Text>
        ))}
      </Stack>
    </Box>
  );
}
