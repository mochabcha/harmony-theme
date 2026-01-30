"use client";

import { Grid, GridItem, Box } from "@chakra-ui/react";
import { DisplayHeading, BodyText } from "../atoms";

interface LearningApproach {
  title: string;
  description: string;
}

interface LearningApproachesGridProps {
  approaches: LearningApproach[];
}

export function LearningApproachesGrid({ approaches }: LearningApproachesGridProps) {
  return (
    <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap="8">
      {approaches.map((approach) => (
        <GridItem key={approach.title}>
          <Box bg="white" p="6" borderRadius="card" h="full">
            <DisplayHeading as="h3" size="xs" mb="3">
              {approach.title}
            </DisplayHeading>
            <BodyText size="sm" lineHeight="relaxed">
              {approach.description}
            </BodyText>
          </Box>
        </GridItem>
      ))}
    </Grid>
  );
}
