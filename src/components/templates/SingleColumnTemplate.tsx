"use client";

import { Box } from "@chakra-ui/react";
import { Section } from "../atoms";

interface SingleColumnTemplateProps {
  header?: React.ReactNode;
  content: React.ReactNode;
  footer?: React.ReactNode;
  bg?: "cream" | "sage" | "white" | "charcoal";
  maxW?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "full";
  py?: string | { base: string; md: string };
}

export function SingleColumnTemplate({
  header,
  content,
  footer,
  bg = "cream",
  maxW = "3xl",
  py = { base: "16", md: "24" },
}: SingleColumnTemplateProps) {
  return (
    <Section bg={bg} py={py}>
      <Box maxW={maxW} mx="auto">
        {header && <Box mb="8">{header}</Box>}
        <Box>{content}</Box>
        {footer && <Box mt="8">{footer}</Box>}
      </Box>
    </Section>
  );
}
