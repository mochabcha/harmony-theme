"use client";

import { Box, Grid, GridItem } from "@chakra-ui/react";
import { Section } from "../atoms";
import { DisplayHeading, BodyText, Button, Eyebrow } from "../atoms";

interface DynamicPageHeroProps {
  title: string;
  description?: string;
  eyebrow?: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  imagePlaceholder?: string;
  layout?: "centered" | "split";
  bg?: "cream" | "sage" | "white" | "charcoal";
}

export function DynamicPageHero({
  title,
  description,
  eyebrow,
  primaryCta,
  imagePlaceholder,
  layout = "split",
  bg = "cream",
}: DynamicPageHeroProps) {
  if (layout === "centered") {
    return (
      <Section bg={bg} py="8">
        <Box textAlign="center" maxW="3xl" mx="auto">
          {eyebrow && <Eyebrow color="accent">{eyebrow}</Eyebrow>}
          <DisplayHeading as="h1" size="xl" mb="6">
            {title}
          </DisplayHeading>
          {description && (
            <BodyText size="lg" lineHeight="relaxed" mb="6">
              {description}
            </BodyText>
          )}
          {primaryCta && (
            <Button href={primaryCta.href} variant="solid" colorScheme="teal">
              {primaryCta.label}
            </Button>
          )}
        </Box>
      </Section>
    );
  }

  return (
    <Section bg={bg} py="8">
      <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={{ base: "8", lg: "16" }} alignItems="center">
        <GridItem>
          {eyebrow && <Eyebrow color="accent">{eyebrow}</Eyebrow>}
          <DisplayHeading as="h1" size="xl" mb="6">
            {title}
          </DisplayHeading>
          {description && (
            <BodyText size="lg" lineHeight="relaxed" mb="6">
              {description}
            </BodyText>
          )}
          {primaryCta && (
            <Button href={primaryCta.href} variant="solid" colorScheme="teal">
              {primaryCta.label}
            </Button>
          )}
        </GridItem>
        {imagePlaceholder && (
          <GridItem>
            <Box h={{ base: "300px", md: "400px" }} bg="harmony.creamDark" borderRadius="imageRounded" display="flex" alignItems="center" justifyContent="center">
              <BodyText color="muted">{imagePlaceholder}</BodyText>
            </Box>
          </GridItem>
        )}
      </Grid>
    </Section>
  );
}
