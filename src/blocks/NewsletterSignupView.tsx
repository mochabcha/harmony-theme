/**
 * Harmony Newsletter Signup Block
 */

'use client';

import React from 'react';
import { Box, Heading, Text, VStack, HStack, Container, Input } from '@chakra-ui/react';
import { Button } from '../components/atoms';
import { harmonyColors } from '../tokens';

interface NewsletterSignupViewProps {
  title?: string;
  subtitle?: string;
}

export function NewsletterSignupView({ title, subtitle }: NewsletterSignupViewProps) {
  return (
    <Box as="section" py={16} px={8} bg={harmonyColors.sage}>
      <Container maxW="container.md">
        <VStack gap={6} textAlign="center">
          {title && (
            <Heading
              as="h2"
              fontFamily="'Playfair Display', Georgia, serif"
              fontSize={{ base: '2xl', md: '3xl' }}
              fontWeight="400"
              color={harmonyColors.white}
            >
              {title}
            </Heading>
          )}
          {subtitle && (
            <Text fontSize="lg" color="rgba(255,255,255,0.9)">
              {subtitle}
            </Text>
          )}
          <HStack
            as="form"
            gap={3}
            w="100%"
            maxW="md"
            flexWrap={{ base: 'wrap', md: 'nowrap' }}
            justify="center"
          >
            <Input
              type="email"
              placeholder="Enter your email"
              bg={harmonyColors.white}
              border="none"
              borderRadius="full"
              py={6}
              flex="1"
              minW="200px"
              _placeholder={{ color: harmonyColors.warmGray }}
            />
            <Button variant="solid" colorScheme="charcoal" size="lg">
              Subscribe
            </Button>
          </HStack>
        </VStack>
      </Container>
    </Box>
  );
}
