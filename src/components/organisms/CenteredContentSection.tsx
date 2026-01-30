"use client";

import { Box } from "@chakra-ui/react";
import { Section } from "../atoms";
import { SectionHeader } from "../molecules";

interface CenteredContentSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  bg?: "cream" | "sage" | "white" | "charcoal";
  align?: "center" | "left";
}

export function CenteredContentSection({
  eyebrow,
  title,
  description,
  children,
  bg = "cream",
  align = "center",
}: CenteredContentSectionProps) {
  return (
    <Section bg={bg}>
      {(eyebrow || title || description) && title && (
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
          align={align}
          titleColor={bg === "sage" || bg === "charcoal" ? "light" : "dark"}
        />
      )}
      <Box mt={eyebrow || title || description ? "10" : "0"}>
        {children}
      </Box>
    </Section>
  );
}
