"use client";

import { Box } from "@chakra-ui/react";
import { Section, Button } from "../atoms";
import { SectionHeader, HorizontalCarousel } from "../molecules";

interface CarouselSectionProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  cta?: {
    label: string;
    href: string;
  };
  bg?: "cream" | "sage" | "white" | "charcoal";
}

export function CarouselSection({
  eyebrow,
  title,
  description,
  children,
  cta,
  bg = "white",
}: CarouselSectionProps) {
  return (
    <Section bg={bg}>
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      <Box mt="10">
        <HorizontalCarousel>
          {children}
        </HorizontalCarousel>
      </Box>
      {cta && (
        <Box textAlign="center" mt="10">
          <Button href={cta.href} variant="outline" colorScheme="teal">
            {cta.label}
          </Button>
        </Box>
      )}
    </Section>
  );
}
