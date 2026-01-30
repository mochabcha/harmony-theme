"use client";

import { Grid, GridItem, Box } from "@chakra-ui/react";
import { Section } from "../atoms";

interface GridSlot {
  content: React.ReactNode;
  colSpan?: number | { base?: number; md?: number; lg?: number };
  rowSpan?: number;
}

interface GridTemplateProps {
  header?: React.ReactNode;
  slots: GridSlot[];
  footer?: React.ReactNode;
  bg?: "cream" | "sage" | "white" | "charcoal";
  columns?: number | { base: number; md: number; lg: number };
  gap?: string | number | { base: string; md: string };
  py?: string | { base: string; md: string };
}

export function GridTemplate({
  header,
  slots,
  footer,
  bg = "cream",
  columns = { base: 1, md: 2, lg: 3 },
  gap = { base: "6", md: "8" },
  py = { base: "16", md: "24" },
}: GridTemplateProps) {
  const templateColumns = typeof columns === "number"
    ? `repeat(${columns}, 1fr)`
    : {
        base: `repeat(${columns.base}, 1fr)`,
        md: `repeat(${columns.md}, 1fr)`,
        lg: `repeat(${columns.lg}, 1fr)`,
      };

  return (
    <Section bg={bg} py={py}>
      {header && <Box mb="12">{header}</Box>}
      <Grid templateColumns={templateColumns} gap={gap}>
        {slots.map((slot, index) => (
          <GridItem
            key={index}
            colSpan={slot.colSpan}
            rowSpan={slot.rowSpan}
          >
            {slot.content}
          </GridItem>
        ))}
      </Grid>
      {footer && <Box mt="12">{footer}</Box>}
    </Section>
  );
}
