"use client";

import { Grid, GridItem, Box, Text } from "@chakra-ui/react";
import Link from "next/link";
import { DisplayHeading, BodyText } from "../atoms";

interface CareerLink {
  title: string;
  description: string;
  href: string;
}

interface CareerLinksGridProps {
  links: CareerLink[];
  learnMoreLabel: string;
}

export function CareerLinksGrid({ links, learnMoreLabel }: CareerLinksGridProps) {
  return (
    <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap="6">
      {links.map((link) => (
        <GridItem key={link.href}>
          <Link href={link.href}>
            <Box
              bg="white"
              p="6"
              borderRadius="card"
              boxShadow="sm"
              transition="all 0.3s"
              _hover={{ boxShadow: "lg", transform: "translateY(-2px)" }}
            >
              <DisplayHeading as="h3" size="xs" mb="2">
                {link.title}
              </DisplayHeading>
              <BodyText size="sm">
                {link.description}
              </BodyText>
              <Text fontSize="sm" color="harmony.teal" fontWeight="500" mt="4">
                {learnMoreLabel} →
              </Text>
            </Box>
          </Link>
        </GridItem>
      ))}
    </Grid>
  );
}
