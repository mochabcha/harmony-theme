"use client";

import { Grid, GridItem, Box, Text } from "@chakra-ui/react";
import { UpcomingCentreCard } from "../molecules";

interface UpcomingCentre {
  name: string;
  location: string;
  status: string;
  description: string;
}

interface UpcomingCentreGridProps {
  centres: UpcomingCentre[];
}

export function UpcomingCentreGrid({ centres }: UpcomingCentreGridProps) {
  if (centres.length === 0) {
    return (
      <Box textAlign="center" py="12">
        <Text color="harmony.warmGray">
          No upcoming centres announced at this time. Check back soon!
        </Text>
      </Box>
    );
  }

  return (
    <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap="8">
      {centres.map((centre) => (
        <GridItem key={centre.name}>
          <UpcomingCentreCard {...centre} />
        </GridItem>
      ))}
    </Grid>
  );
}
