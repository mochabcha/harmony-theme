"use client";

import { Box, Grid, GridItem, Stack } from "@chakra-ui/react";
import { DisplayHeading, BodyText } from "../atoms";

interface AgeGroup {
  title: string;
  description: string;
  details: string;
  keyConcepts: string[];
}

interface AgeGroupsPanelProps {
  groups: AgeGroup[];
  keyConceptsLabel: string;
}

export function AgeGroupsPanel({ groups, keyConceptsLabel }: AgeGroupsPanelProps) {
  return (
    <Stack gap="8">
      {groups.map((group, index) => (
        <Box
          key={group.title}
          bg={index % 2 === 0 ? "white" : "harmony.creamDark"}
          p={{ base: "6", md: "10" }}
          borderRadius="card"
        >
          <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap="8">
            <GridItem>
              <DisplayHeading as="h3" size="sm" mb="4">
                {group.title}
              </DisplayHeading>
              <BodyText lineHeight="relaxed" mb="4">
                {group.description}
              </BodyText>
              <BodyText lineHeight="relaxed">
                {group.details}
              </BodyText>
            </GridItem>
            <GridItem>
              <BodyText fontWeight="semibold" color="dark" mb="4">
                {keyConceptsLabel}
              </BodyText>
              <Stack gap="2">
                {group.keyConcepts.map((concept) => (
                  <BodyText key={concept} size="sm">
                    • {concept}
                  </BodyText>
                ))}
              </Stack>
            </GridItem>
          </Grid>
        </Box>
      ))}
    </Stack>
  );
}
