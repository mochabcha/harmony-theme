/**
 * Harmony FAQ Block
 */

'use client';

import React, { useState } from 'react';
import { Box, Heading, Text, VStack, Container } from '@chakra-ui/react';
import { harmonyColors } from '../tokens';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQViewProps {
  title?: string;
  items?: FAQItem[];
}

export function FAQView({ title, items = [] }: FAQViewProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Box as="section" py={16} px={8} bg={harmonyColors.cream}>
      <Container maxW="container.md">
        <VStack gap={8} align="stretch">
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

          <VStack gap={4} align="stretch">
            {items.map((item, index) => (
              <Box
                key={index}
                borderWidth="1px"
                borderColor={harmonyColors.lightGray}
                borderRadius="xl"
                overflow="hidden"
                bg={harmonyColors.white}
              >
                <Box
                  as="button"
                  w="100%"
                  p={5}
                  textAlign="left"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  _hover={{ bg: harmonyColors.creamDark }}
                  transition="background 0.2s"
                >
                  <Text fontWeight="600" color={harmonyColors.charcoal}>
                    {item.question}
                  </Text>
                </Box>
                {openIndex === index && (
                  <Box px={5} pb={5}>
                    <Text color={harmonyColors.warmGray} lineHeight="1.7">
                      {item.answer}
                    </Text>
                  </Box>
                )}
              </Box>
            ))}
          </VStack>
        </VStack>
      </Container>
    </Box>
  );
}
