"use client";

import { Box } from "@chakra-ui/react";
import { Section } from "../atoms";

interface FullWidthTemplateProps {
  header?: React.ReactNode;
  content: React.ReactNode;
  footer?: React.ReactNode;
  bg?: "cream" | "sage" | "white" | "charcoal";
  py?: string | { base: string; md: string };
  contained?: boolean;
}

export function FullWidthTemplate({
  header,
  content,
  footer,
  bg = "cream",
  py = { base: "16", md: "24" },
  contained = true,
}: FullWidthTemplateProps) {
  if (!contained) {
    return (
      <Box bg={`harmony.${bg}`} py={py}>
        {header && <Box mb="8">{header}</Box>}
        <Box>{content}</Box>
        {footer && <Box mt="8">{footer}</Box>}
      </Box>
    );
  }

  return (
    <Section bg={bg} py={py}>
      {header && <Box mb="8">{header}</Box>}
      <Box>{content}</Box>
      {footer && <Box mt="8">{footer}</Box>}
    </Section>
  );
}
