"use client";

import { Box, Stack } from "@chakra-ui/react";
import { Section } from "../atoms";
import { DisplayHeading, BodyText } from "../atoms";

interface PolicySection {
  title: string;
  content: string;
}

interface PolicyContentProps {
  title: string;
  intro: string;
  sections: PolicySection[];
  contact: {
    email: string;
    phone: string;
  };
}

export function PolicyContent({ title, intro, sections, contact }: PolicyContentProps) {
  return (
    <Box pt={{ base: "32", md: "56" }}>
      <Section bg="cream" py={{ base: "16", md: "24" }}>
        <Box maxW="3xl" mx="auto">
        <DisplayHeading as="h1" size="xl" mb="8">
          {title}
        </DisplayHeading>
        <Stack gap="6">
          <BodyText lineHeight="loose">{intro}</BodyText>
          {sections.map((section) => (
            <Box key={section.title}>
              <DisplayHeading as="h2" size="xs" mb="3">
                {section.title}
              </DisplayHeading>
              <BodyText lineHeight="loose">{section.content}</BodyText>
            </Box>
          ))}
          <Box>
            <DisplayHeading as="h2" size="xs" mb="3">
              Contact Us
            </DisplayHeading>
            <BodyText lineHeight="loose">
              If you have questions about this policy, please contact us at {contact.email} or call {contact.phone}.
            </BodyText>
          </Box>
        </Stack>
        </Box>
      </Section>
    </Box>
  );
}
