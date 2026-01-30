"use client";

import { Grid, GridItem, Box } from "@chakra-ui/react";
import { BodyText } from "../atoms";

interface SkillSetsGridProps {
  skills: string[];
}

export function SkillSetsGrid({ skills }: SkillSetsGridProps) {
  return (
    <Grid templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)", lg: "repeat(8, 1fr)" }} gap="4">
      {skills.map((skill) => (
        <GridItem key={skill}>
          <Box
            bg="white"
            p="4"
            borderRadius="lg"
            textAlign="center"
            boxShadow="sm"
            h="full"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <BodyText size="sm" color="dark" fontWeight="medium">
              {skill}
            </BodyText>
          </Box>
        </GridItem>
      ))}
    </Grid>
  );
}
