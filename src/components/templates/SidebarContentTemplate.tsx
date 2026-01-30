"use client";

import { Grid, GridItem, Box } from "@chakra-ui/react";
import { Section } from "../atoms";

interface SidebarContentTemplateProps {
  header?: React.ReactNode;
  sidebar: React.ReactNode;
  content: React.ReactNode;
  footer?: React.ReactNode;
  bg?: "cream" | "sage" | "white" | "charcoal";
  sidebarPosition?: "left" | "right";
  sidebarWidth?: string;
  py?: string | { base: string; md: string };
}

export function SidebarContentTemplate({
  header,
  sidebar,
  content,
  footer,
  bg = "cream",
  sidebarPosition = "left",
  sidebarWidth = "300px",
  py = { base: "16", md: "24" },
}: SidebarContentTemplateProps) {
  const sidebarColumn = sidebarPosition === "left" 
    ? `${sidebarWidth} 1fr` 
    : `1fr ${sidebarWidth}`;

  return (
    <Section bg={bg} py={py}>
      {header && <Box mb="12">{header}</Box>}
      <Grid
        templateColumns={{ base: "1fr", lg: sidebarColumn }}
        gap={{ base: "8", lg: "12" }}
        alignItems="start"
      >
        <GridItem order={{ base: 2, lg: sidebarPosition === "left" ? 1 : 2 }}>
          {sidebar}
        </GridItem>
        <GridItem order={{ base: 1, lg: sidebarPosition === "left" ? 2 : 1 }}>
          {content}
        </GridItem>
      </Grid>
      {footer && <Box mt="12">{footer}</Box>}
    </Section>
  );
}
