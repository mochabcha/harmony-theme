"use client";

import { Grid, GridItem, Box, Text } from "@chakra-ui/react";
import Link from "next/link";
import { DisplayHeading, BodyText } from "../atoms";

interface ResourceCategory {
  title: string;
  description: string;
  href: string;
}

interface ResourceCategoriesGridProps {
  categories: ResourceCategory[];
  learnMoreLabel: string;
}

export function ResourceCategoriesGrid({ categories, learnMoreLabel }: ResourceCategoriesGridProps) {
  return (
    <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} gap="6">
      {categories.map((category) => (
        <GridItem key={category.href}>
          <Link href={category.href}>
            <Box
              bg="white"
              p="8"
              borderRadius="card"
              boxShadow="sm"
              transition="all 0.3s"
              _hover={{ boxShadow: "lg", transform: "translateY(-4px)" }}
              h="full"
            >
              <DisplayHeading as="h3" size="xs" mb="3">
                {category.title}
              </DisplayHeading>
              <BodyText size="sm" lineHeight="relaxed">
                {category.description}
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
