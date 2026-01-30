"use client";

import { Grid, GridItem, Box } from "@chakra-ui/react";
import { Section } from "../atoms";

interface TwoColumnTemplateProps {
  header?: React.ReactNode;
  left: React.ReactNode;
  right: React.ReactNode;
  footer?: React.ReactNode;
  bg?: "cream" | "sage" | "white" | "charcoal";
  gap?: string | number | { base: string; lg: string };
  leftWidth?: string;
  rightWidth?: string;
  reverseOnMobile?: boolean;
  py?: string | { base: string; md: string };
}

export function TwoColumnTemplate({
  header,
  left,
  right,
  footer,
  bg = "cream",
  gap = "8",
  leftWidth = "1fr",
  rightWidth = "1fr",
  reverseOnMobile = false,
  py = { base: "16", md: "24" },
}: TwoColumnTemplateProps) {
  return (
    <Section bg={bg} py={py}>
      {header && <Box mb="12">{header}</Box>}
      <Grid
        templateColumns={{ base: "1fr", lg: `${leftWidth} ${rightWidth}` }}
        gap={gap}
        alignItems="start"
      >
        <GridItem order={{ base: reverseOnMobile ? 2 : 1, lg: 1 }}>
          {left}
        </GridItem>
        <GridItem order={{ base: reverseOnMobile ? 1 : 2, lg: 2 }}>
          {right}
        </GridItem>
      </Grid>
      {footer && <Box mt="12">{footer}</Box>}
    </Section>
  );
}
