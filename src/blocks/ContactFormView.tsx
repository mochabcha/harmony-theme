/**
 * Harmony Contact Form Block
 */

'use client';

import React from 'react';
import { Box, Heading, Text, VStack, Container, Input, Textarea } from '@chakra-ui/react';
import { Button } from '../components/atoms';
import { harmonyColors } from '../tokens';

interface ContactFormViewProps {
  title?: string;
  subtitle?: string;
}

export function ContactFormView({ title, subtitle }: ContactFormViewProps) {
  return (
    <Box as="section" py={16} px={8} bg={harmonyColors.cream}>
      <Container maxW="container.md">
        <VStack gap={8}>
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

          <Box
            as="form"
            w="100%"
            bg={harmonyColors.white}
            p={8}
            borderRadius="2xl"
            boxShadow="sm"
          >
            <VStack gap={5}>
              <Input
                placeholder="Your Name"
                bg={harmonyColors.creamDark}
                border="none"
                borderRadius="xl"
                py={6}
                _placeholder={{ color: harmonyColors.warmGray }}
              />
              <Input
                type="email"
                placeholder="Your Email"
                bg={harmonyColors.creamDark}
                border="none"
                borderRadius="xl"
                py={6}
                _placeholder={{ color: harmonyColors.warmGray }}
              />
              <Textarea
                placeholder="Your Message"
                bg={harmonyColors.creamDark}
                border="none"
                borderRadius="xl"
                rows={5}
                _placeholder={{ color: harmonyColors.warmGray }}
              />
              <Button variant="solid" colorScheme="teal" size="lg">
                Send Message
              </Button>
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}
