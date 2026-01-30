"use client";

import { Grid, GridItem } from "@chakra-ui/react";
import { CentreCard } from "../molecules";

interface Centre {
  name: string;
  slug: string;
  address: string;
  phone: string;
  openingHours: string;
}

interface CentreGridProps {
  centres: Centre[];
}

export function CentreGrid({ centres }: CentreGridProps) {
  return (
    <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} gap="8">
      {centres.map((centre) => (
        <GridItem key={centre.slug}>
          <CentreCard {...centre} />
        </GridItem>
      ))}
    </Grid>
  );
}
