"use client";

import { Box, Stack, Text } from "@chakra-ui/react";
import { DisplayHeading, BodyText } from "../atoms";

interface AboutCCSPanelProps {
  title: string;
  intro: string;
  factorsLabel: string;
  factors: string[];
  disclaimer: string;
}

export function AboutCCSPanel({ title, intro, factorsLabel, factors, disclaimer }: AboutCCSPanelProps) {
  return (
    <Box bg="harmony.sage" p="6" borderRadius="card" position="sticky" top="120px">
      <DisplayHeading as="h3" size="xs" color="light" mb="4">
        {title}
      </DisplayHeading>
      <Stack gap="4">
        <BodyText size="sm" color="light" lineHeight="relaxed">
          {intro}
        </BodyText>
        <BodyText size="sm" color="light" lineHeight="relaxed">
          {factorsLabel}
        </BodyText>
        <Stack gap="2" pl="4">
          {factors.map((factor, index) => (
            <Text key={index} color="whiteAlpha.800" fontSize="sm">
              • {factor}
            </Text>
          ))}
        </Stack>
        <Text color="whiteAlpha.700" fontSize="xs" mt="4">
          {disclaimer}
        </Text>
      </Stack>
    </Box>
  );
}
