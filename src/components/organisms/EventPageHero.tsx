"use client";

import { Box, Grid, GridItem } from "@chakra-ui/react";
import { Section } from "../atoms";
import { DisplayHeading, BodyText, Eyebrow } from "../atoms";

interface EventPageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  poster?: {
    src: string;
    alt: string;
  };
}

export function EventPageHero({
  eyebrow,
  title,
  description,
  poster,
}: EventPageHeroProps) {
  return (
    <Section bg="cream" py="8">
      <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap={{ base: "8", lg: "12" }}>
        <GridItem>
          <Eyebrow color="accent">
            {eyebrow}
          </Eyebrow>
          <DisplayHeading as="h1" size="lg" mb="6">
            {title}
          </DisplayHeading>
          
          {poster && (
            <Box
              bg="harmony.creamDark"
              borderRadius="imageRounded"
              aspectRatio="16/9"
              mb="8"
              display="flex"
              alignItems="center"
              justifyContent="center"
            >
              <BodyText size="sm" color="muted">
                {poster.alt}
              </BodyText>
            </Box>
          )}

          <BodyText size="lg" lineHeight="relaxed" mb="8">
            {description}
          </BodyText>
        </GridItem>
      </Grid>
    </Section>
  );
}
