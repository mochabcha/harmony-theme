"use client";

import { Stack, Box, Grid, GridItem, Flex } from "@chakra-ui/react";
import { DisplayHeading, BodyText, Button } from "../atoms";
import { MapPin, Briefcase } from "lucide-react";

interface Position {
  title: string;
  location: string;
  type: string;
  description: string;
}

interface PositionsListProps {
  positions: Position[];
  applyButtonLabel: string;
  applyButtonHref: string;
}

export function PositionsList({ positions, applyButtonLabel, applyButtonHref }: PositionsListProps) {
  return (
    <Stack gap="6">
      {positions.map((position) => (
        <Box
          key={position.title}
          bg="white"
          p={{ base: "6", md: "8" }}
          borderRadius="card"
          boxShadow="sm"
          transition="all 0.3s"
          _hover={{ boxShadow: "lg" }}
        >
          <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap="6" alignItems="center">
            <GridItem>
              <DisplayHeading as="h3" size="xs" mb="2">
                {position.title}
              </DisplayHeading>
              <Flex gap="4" flexWrap="wrap" mb="3">
                <Flex align="center" gap="2">
                  <MapPin size={14} color="#636E72" />
                  <BodyText size="sm">{position.location}</BodyText>
                </Flex>
                <Flex align="center" gap="2">
                  <Briefcase size={14} color="#636E72" />
                  <BodyText size="sm">{position.type}</BodyText>
                </Flex>
              </Flex>
              <BodyText size="sm" lineHeight="relaxed">
                {position.description}
              </BodyText>
            </GridItem>
            <GridItem textAlign={{ base: "left", lg: "right" }}>
              <Button href={applyButtonHref} variant="solid" colorScheme="teal">
                {applyButtonLabel}
              </Button>
            </GridItem>
          </Grid>
        </Box>
      ))}
    </Stack>
  );
}
