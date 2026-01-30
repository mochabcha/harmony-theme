"use client";

import { Box } from "@chakra-ui/react";
import { Button } from "../atoms";
import { SectionHeader, HorizontalCarousel } from "../molecules";

interface CarouselWithHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  cta?: {
    label: string;
    href: string;
  };
  color?: "dark" | "light";
}

export function CarouselWithHeader({
  eyebrow,
  title,
  description,
  children,
  cta,
  color = "dark",
}: CarouselWithHeaderProps) {
  return (
    <>
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        titleColor={color}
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
    </>
  );
}
