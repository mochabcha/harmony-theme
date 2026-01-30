"use client";

import { Box, Stack, Text } from "@chakra-ui/react";
import { Section } from "../atoms";
import { DisplayHeading, Eyebrow, BodyText } from "../atoms";

interface FoundersLetterProps {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  signature: string;
}

export function FoundersLetter({ eyebrow, title, paragraphs, signature }: FoundersLetterProps) {
  return (
    <Section bg="sage">
      <Box maxW="3xl" mx="auto" textAlign="center">
        <Eyebrow color="light">{eyebrow}</Eyebrow>
        <DisplayHeading as="h2" size="md" color="light" align="center" mb="8">
          {title}
        </DisplayHeading>
        <Stack gap="6" textAlign="left">
          {paragraphs.map((paragraph, index) => (
            <BodyText key={index} color="light" lineHeight="loose">
              {paragraph}
            </BodyText>
          ))}
          <Text color="whiteAlpha.900" lineHeight="1.8" fontStyle="italic">
            {signature}
          </Text>
        </Stack>
      </Box>
    </Section>
  );
}
