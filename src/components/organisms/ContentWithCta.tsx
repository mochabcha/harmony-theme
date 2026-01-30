"use client";

import { Box } from "@chakra-ui/react";
import { SectionHeader } from "../molecules";
import { Button } from "../atoms";

interface ContentWithCtaProps {
  eyebrow?: string;
  title: string;
  description?: string;
  cta?: {
    label: string;
    href: string;
  };
  color?: "dark" | "light";
  align?: "left" | "center";
  children?: React.ReactNode;
}

export function ContentWithCta({
  eyebrow,
  title,
  description,
  cta,
  color = "dark",
  align = "left",
  children,
}: ContentWithCtaProps) {
  return (
    <>
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        titleColor={color}
        align={align}
      />
      {children}
      {cta && (
        <Box mt="8" textAlign={align}>
          <Button href={cta.href} variant="solid" colorScheme="teal">
            {cta.label}
          </Button>
        </Box>
      )}
    </>
  );
}
