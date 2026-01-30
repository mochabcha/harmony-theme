/**
 * Harmony Testimonial Block
 */

'use client';

import React from 'react';
import { Box, Heading, Text, VStack, Container, Avatar, HStack } from '@chakra-ui/react';
import { harmonyColors } from '../tokens';

interface TestimonialItem {
  quote: string;
  author: string;
  role?: string;
  avatar?: string;
}

interface TestimonialViewProps {
  title?: string;
  items?: TestimonialItem[];
  layout?: string;
}

export function TestimonialView({ title, items = [] }: TestimonialViewProps) {
  return (
    <Box as="section" py={16} px={8} bg={harmonyColors.creamDark}>
      <Container maxW="container.lg">
        <VStack gap={10}>
          {title && (
            <Heading
              as="h2"
              fontFamily="'Playfair Display', Georgia, serif"
              fontSize={{ base: '2xl', md: '4xl' }}
              fontWeight="400"
              color={harmonyColors.charcoal}
              textAlign="center"
            >
              {title}
            </Heading>
          )}

          <VStack gap={8} w="100%">
            {items.map((item, index) => (
              <Box
                key={index}
                bg={harmonyColors.white}
                p={8}
                borderRadius="2xl"
                w="100%"
                boxShadow="sm"
              >
                <VStack gap={6} align="start">
                  <Text
                    fontFamily="'Playfair Display', Georgia, serif"
                    fontSize={{ base: 'xl', md: '2xl' }}
                    fontStyle="italic"
                    color={harmonyColors.charcoal}
                    lineHeight="1.6"
                  >
                    "{item.quote}"
                  </Text>
                  <HStack gap={4}>
                    <Avatar.Root size="md">
                      <Avatar.Image src={item.avatar} />
                      <Avatar.Fallback>{item.author.charAt(0)}</Avatar.Fallback>
                    </Avatar.Root>
                    <Box>
                      <Text fontWeight="600" color={harmonyColors.charcoal}>
                        {item.author}
                      </Text>
                      {item.role && (
                        <Text fontSize="sm" color={harmonyColors.warmGray}>
                          {item.role}
                        </Text>
                      )}
                    </Box>
                  </HStack>
                </VStack>
              </Box>
            ))}
          </VStack>
        </VStack>
      </Container>
    </Box>
  );
}
