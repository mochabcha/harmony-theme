/**
 * Harmony Pricing Table Block
 */

'use client';

import React from 'react';
import { Box, Heading, Text, VStack, SimpleGrid, Container, List } from '@chakra-ui/react';
import { Button } from '../components/atoms';
import { harmonyColors } from '../tokens';

interface PricingPlan {
  name: string;
  price: string;
  description?: string;
  features?: string[];
  featured?: boolean;
}

interface PricingTableViewProps {
  title?: string;
  subtitle?: string;
  plans?: PricingPlan[];
}

export function PricingTableView({ title, subtitle, plans = [] }: PricingTableViewProps) {
  return (
    <Box as="section" py={16} px={8} bg={harmonyColors.cream}>
      <Container maxW="container.xl">
        <VStack gap={10}>
          {(title || subtitle) && (
            <VStack gap={4} textAlign="center">
              {title && (
                <Heading
                  as="h2"
                  fontFamily="'Playfair Display', Georgia, serif"
                  fontSize={{ base: '2xl', md: '4xl' }}
                  fontWeight="400"
                  color={harmonyColors.charcoal}
                >
                  {title}
                </Heading>
              )}
              {subtitle && (
                <Text fontSize="lg" color={harmonyColors.warmGray} maxW="xl">
                  {subtitle}
                </Text>
              )}
            </VStack>
          )}

          <SimpleGrid columns={{ base: 1, md: 2, lg: plans.length }} gap={6} w="100%">
            {plans.map((plan, index) => (
              <VStack
                key={index}
                bg={plan.featured ? harmonyColors.sage : harmonyColors.white}
                p={8}
                borderRadius="2xl"
                gap={6}
                boxShadow={plan.featured ? 'lg' : 'sm'}
                transform={plan.featured ? 'scale(1.05)' : undefined}
              >
                <VStack gap={2}>
                  <Text
                    fontSize="sm"
                    fontWeight="600"
                    textTransform="uppercase"
                    letterSpacing="wider"
                    color={plan.featured ? harmonyColors.white : harmonyColors.teal}
                  >
                    {plan.name}
                  </Text>
                  <Heading
                    as="h3"
                    fontSize="4xl"
                    fontWeight="700"
                    color={plan.featured ? harmonyColors.white : harmonyColors.charcoal}
                  >
                    {plan.price}
                  </Heading>
                  {plan.description && (
                    <Text
                      fontSize="sm"
                      color={plan.featured ? 'rgba(255,255,255,0.8)' : harmonyColors.warmGray}
                    >
                      {plan.description}
                    </Text>
                  )}
                </VStack>

                {plan.features && plan.features.length > 0 && (
                  <List.Root gap={3}>
                    {plan.features.map((feature, fIndex) => (
                      <List.Item
                        key={fIndex}
                        color={plan.featured ? harmonyColors.white : harmonyColors.charcoal}
                      >
                        {feature}
                      </List.Item>
                    ))}
                  </List.Root>
                )}

                <Button
                  variant={plan.featured ? 'solid' : 'outline'}
                  colorScheme={plan.featured ? 'charcoal' : 'teal'}
                  size="lg"
                >
                  Get Started
                </Button>
              </VStack>
            ))}
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>
  );
}
