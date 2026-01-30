"use client";

import { Box, Grid, GridItem } from "@chakra-ui/react";
import { Section } from "../atoms";

interface HeroTemplateProps {
  content: React.ReactNode;
  media?: React.ReactNode;
  layout?: "centered" | "split" | "fullwidth";
  bg?: "cream" | "sage" | "white" | "charcoal";
  mediaPosition?: "left" | "right";
  py?: string | { base: string; md: string };
}

export function HeroTemplate({
  content,
  media,
  layout = "centered",
  bg = "cream",
  mediaPosition = "right",
  py = { base: "16", md: "24" },
}: HeroTemplateProps) {
  if (layout === "centered") {
    return (
      <Section bg={bg} py={py}>
        <Box textAlign="center" maxW="3xl" mx="auto">
          {content}
        </Box>
        {media && <Box mt="12">{media}</Box>}
      </Section>
    );
  }

  if (layout === "fullwidth") {
    return (
      <Box bg={`harmony.${bg}`} py={py} position="relative">
        {media && (
          <Box position="absolute" inset="0" zIndex={0}>
            {media}
          </Box>
        )}
        <Box position="relative" zIndex={1} maxW="7xl" mx="auto" px={{ base: "4", md: "8" }}>
          {content}
        </Box>
      </Box>
    );
  }

  // Split layout
  return (
    <Section bg={bg} py={py}>
      <Grid
        templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
        gap={{ base: "8", lg: "16" }}
        alignItems="center"
      >
        <GridItem order={{ base: 1, lg: mediaPosition === "left" ? 2 : 1 }}>
          {content}
        </GridItem>
        {media && (
          <GridItem order={{ base: 2, lg: mediaPosition === "left" ? 1 : 2 }}>
            {media}
          </GridItem>
        )}
      </Grid>
    </Section>
  );
}
