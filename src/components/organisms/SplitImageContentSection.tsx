"use client";

import { Box, Grid, GridItem } from "@chakra-ui/react";
import { Section } from "../atoms";
import { SectionHeader } from "../molecules";
import { ImageCard } from "../atoms";
import { Button } from "../atoms";

interface SplitImageContentSectionProps {
  eyebrow?: string;
  title: string;
  description?: string;
  cta?: {
    label: string;
    href: string;
  };
  image: {
    src: string;
    alt: string;
  };
  imagePosition?: "left" | "right";
  bg?: "cream" | "sage" | "white" | "charcoal";
  children?: React.ReactNode;
}

export function SplitImageContentSection({
  eyebrow,
  title,
  description,
  cta,
  image,
  imagePosition = "left",
  bg = "cream",
  children,
}: SplitImageContentSectionProps) {
  const imageContent = (
    <Box position="relative" h={{ base: "350px", md: "450px" }}>
      <ImageCard image={image} variant="rounded" aspectRatio="auto" />
    </Box>
  );

  const textContent = (
    <>
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        titleColor={bg === "sage" || bg === "charcoal" ? "light" : "dark"}
      />
      {children}
      {cta && (
        <Box mt="8">
          <Button href={cta.href} variant="solid" colorScheme="teal">
            {cta.label}
          </Button>
        </Box>
      )}
    </>
  );

  return (
    <Section bg={bg}>
      <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={{ base: "8", lg: "16" }} alignItems="center">
        {imagePosition === "left" ? (
          <>
            <GridItem>{imageContent}</GridItem>
            <GridItem>{textContent}</GridItem>
          </>
        ) : (
          <>
            <GridItem>{textContent}</GridItem>
            <GridItem>{imageContent}</GridItem>
          </>
        )}
      </Grid>
    </Section>
  );
}
