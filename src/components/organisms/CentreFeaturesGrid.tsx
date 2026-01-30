"use client";

import { Grid, GridItem, Flex, Box, Text } from "@chakra-ui/react";

interface CentreFeaturesGridProps {
  features: string[];
}

export function CentreFeaturesGrid({ features }: CentreFeaturesGridProps) {
  return (
    <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap="4">
      {features.map((feature, index) => (
        <GridItem key={index}>
          <Flex align="start" gap="3">
            <Box w="6" h="6" borderRadius="full" bg="whiteAlpha.200" display="flex" alignItems="center" justifyContent="center" flexShrink={0} mt="0.5">
              <Text color="white" fontSize="xs">✓</Text>
            </Box>
            <Text color="whiteAlpha.900" lineHeight="1.6">
              {feature}
            </Text>
          </Flex>
        </GridItem>
      ))}
    </Grid>
  );
}
