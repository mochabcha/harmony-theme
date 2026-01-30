"use client";

import { Grid, GridItem, Stack } from "@chakra-ui/react";
import { Section } from "../atoms";
import { SectionHeader } from "../molecules";

interface ContactInfoSectionProps {
  eyebrow: string;
  title: string;
  contactItems: React.ReactNode;
  formComponent: React.ReactNode;
  bg?: "cream" | "sage" | "white" | "charcoal";
}

export function ContactInfoSection({
  eyebrow,
  title,
  contactItems,
  formComponent,
  bg = "cream",
}: ContactInfoSectionProps) {
  return (
    <Section bg={bg}>
      <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={{ base: "8", lg: "16" }}>
        <GridItem>
          <SectionHeader eyebrow={eyebrow} title={title} />
          <Stack gap="6" mt="8">
            {contactItems}
          </Stack>
        </GridItem>
        <GridItem>{formComponent}</GridItem>
      </Grid>
    </Section>
  );
}
