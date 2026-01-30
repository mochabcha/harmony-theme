"use client";

import { Box, Grid, GridItem } from "@chakra-ui/react";
import { Section } from "../atoms";
import { SectionHeader } from "../molecules";
import { ImageCard } from "../atoms";
import { Button } from "../atoms";

interface FlankingImagesCtaSectionProps {
  eyebrow: string;
  title: string;
  cta: {
    label: string;
    href: string;
  };
  leftImage: {
    src: string;
    alt: string;
  };
  rightImage: {
    src: string;
    alt: string;
  };
  bg?: "cream" | "sage" | "white" | "charcoal";
}

export function FlankingImagesCtaSection({
  eyebrow,
  title,
  cta,
  leftImage,
  rightImage,
  bg = "cream",
}: FlankingImagesCtaSectionProps) {
  return (
    <Section bg={bg}>
      <Grid templateColumns={{ base: "1fr", lg: "auto 1fr auto" }} gap={{ base: "8", lg: "12" }} alignItems="center">
        <GridItem display={{ base: "none", lg: "block" }}>
          <Box w="180px" h="220px" position="relative">
            <ImageCard image={leftImage} variant="rounded" aspectRatio="portrait" />
          </Box>
        </GridItem>
        <GridItem textAlign="center">
          <SectionHeader eyebrow={eyebrow} title={title} align="center" />
          <Box mt="8">
            <Button href={cta.href} variant="solid" colorScheme="teal">
              {cta.label}
            </Button>
          </Box>
        </GridItem>
        <GridItem display={{ base: "none", lg: "block" }}>
          <Box w="220px" h="280px" position="relative">
            <ImageCard image={rightImage} variant="rounded" aspectRatio="portrait" />
          </Box>
        </GridItem>
      </Grid>
    </Section>
  );
}
